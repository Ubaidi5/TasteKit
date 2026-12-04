// Turns a checkout of VoltAgent/awesome-design-md into TasteKit study data.
//   git clone --depth 1 https://github.com/VoltAgent/awesome-design-md <dir>
//   node scripts/extract-design-md.mjs <dir> [--out ../research/design-md] [--include-pro]
//
// We do NOT copy any design. Each DESIGN.md is reduced to measurements (sizes, ratios, radii,
// colour structure, rule themes), and research/design-md/systems.json keeps only distributions
// across all sites, so the engine learns how real sites are built without cloning one.
//
// Licensing: files without a `license:` line ship under the repo's MIT licence. Files marked
// "getdesign.md License" forbid use in datasets, public repositories, ML training and competing
// generators, so they are skipped unless --include-pro is passed (and then nothing textual from
// them is kept, only numbers). Decide that before committing the output to a public repo.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const SRC = args.find((a) => !a.startsWith("--"));
const OUT = args.includes("--out") ? args[args.indexOf("--out") + 1] : join(ROOT, "..", "research", "design-md");
const INCLUDE_PRO = args.includes("--include-pro");
if (!SRC || !existsSync(join(SRC, "design-md"))) {
  console.error("usage: node scripts/extract-design-md.mjs <awesome-design-md checkout> [--out dir] [--include-pro]");
  process.exit(1);
}

// ---------- tiny YAML subset (maps of scalars, nesting by indent, `key: |` blocks) ----------
function parseYaml(src) {
  const root = {};
  const stack = [{ indent: -1, obj: root }];
  const lines = src.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    const indent = raw.match(/^ */)[0].length;
    const m = raw.trim().match(/^("?)([^":]+)\1:\s?(.*)$/);
    if (!m) continue;
    const key = m[2].trim();
    let val = m[3];
    while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
    const parent = stack[stack.length - 1].obj;
    if (/^[|>]-?$/.test(val.trim())) {
      const block = [];
      while (i + 1 < lines.length && (lines[i + 1].trim() === "" || lines[i + 1].match(/^ */)[0].length > indent)) block.push(lines[++i].trim());
      parent[key] = block.join(" ").trim();
    } else if (val.trim() === "") {
      parent[key] = {};
      stack.push({ indent, obj: parent[key] });
    } else {
      val = val.replace(/\s+#.*$/, "").trim();
      if (/^".*"$/.test(val) || /^'.*'$/.test(val)) val = val.slice(1, -1);
      parent[key] = val;
    }
  }
  return root;
}

// ---------- helpers ----------
const num = (x) => {
  const m = String(x ?? "").match(/-?\d*\.?\d+/);
  return m ? parseFloat(m[0]) : null;
};
const px = (x, base = 16) => {
  if (x == null) return null;
  const s = String(x).trim();
  if (/^(full|pill|9999)/.test(s)) return 9999;
  const n = num(s);
  if (n == null) return null;
  if (/rem/.test(s)) return n * 16;
  if (/em/.test(s)) return n * base;
  return n;
};
const round = (n, d = 2) => (n == null || Number.isNaN(n) ? null : Math.round(n * 10 ** d) / 10 ** d);
const quantiles = (xs) => {
  const v = xs.filter((x) => typeof x === "number" && !Number.isNaN(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  const q = (p) => v[Math.min(v.length - 1, Math.round(p * (v.length - 1)))];
  return { n: v.length, min: v[0], p25: q(0.25), median: q(0.5), p75: q(0.75), max: v[v.length - 1] };
};
const share = (xs) => {
  const v = xs.filter((x) => x != null && x !== "");
  const c = {};
  for (const x of v) c[x] = (c[x] ?? 0) + 1;
  return Object.fromEntries(Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, n]) => [k, `${Math.round((n / v.length) * 100)}% (${n})`]));
};

// sRGB hex -> OKLCH
function oklch(hex) {
  const m = String(hex).match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/i);
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const mm = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * mm - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * mm + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * mm - 0.808675766 * s;
  const C = Math.sqrt(A * A + B * B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, H, hex: "#" + h.toLowerCase() };
}
const hueFamily = (H) =>
  H < 20 || H >= 350 ? "pink-red" : H < 45 ? "red" : H < 75 ? "orange" : H < 110 ? "yellow" : H < 165 ? "green" : H < 215 ? "teal-cyan" : H < 275 ? "blue" : H < 315 ? "violet" : "magenta";
const tint = (c) => (!c ? null : c.C < 0.006 ? "neutral" : c.H < 120 || c.H >= 330 ? "warm" : c.H >= 180 && c.H < 300 ? "cool" : "green-ish");
const SEMANTIC = /error|danger|warning|warn|success|info|positive|negative|critical|alert|destructive|caution|semantic|status/i;

// ---------- README: categories ----------
const readme = readFileSync(join(SRC, "README.md"), "utf8");
const category = {};
const brand = {};
let cat = null;
for (const line of readme.split("\n")) {
  const h = line.match(/^### (.+)/);
  if (h) {
    cat = /how to use|what's inside/i.test(h[1]) ? null : h[1].replace(/·.*$/, "").trim();
    continue;
  }
  const m = cat && line.match(/^- \[\*\*(.+?)\*\*\]\((?:design-md\/([^/]+)\/DESIGN\.md|https:\/\/getdesign\.md\/([^/]+)\/design-md)\)/);
  if (m) {
    const slug = m[2] ?? m[3];
    category[slug] = cat;
    brand[slug] = m[1];
  }
}
// Rough map from the collection's categories to TasteKit niches (used only to group stats).
const CATEGORY_NICHES = {
  "AI & LLM Platforms": ["ai-product"],
  "Developer Tools & IDEs": ["developer-tool"],
  "Backend, Database & DevOps": ["developer-tool", "saas"],
  "Productivity & SaaS": ["saas"],
  "Design & Creative Tools": ["saas", "creative-agency"],
  "Fintech & Crypto": ["fintech"],
  "E-commerce & Retail": ["fashion-ecommerce"],
  "Media & Consumer Tech": ["editorial-media"],
  "Enterprise & Consulting": ["law-consulting", "saas"],
  Automotive: ["automotive"],
  "Retro Web": [],
};

// ---------- prose ----------
function sections(md) {
  const out = {};
  let cur = null;
  for (const line of md.split("\n")) {
    const h = line.match(/^## (?:\d+\.\s*)?(.+)/);
    if (h) {
      cur = h[1].trim().toLowerCase();
      out[cur] = [];
    } else if (cur) out[cur].push(line);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join("\n")]));
}
const pick = (secs, re) => Object.entries(secs).find(([k]) => re.test(k))?.[1] ?? "";
function bulletsUnder(text, re) {
  const lines = text.split("\n");
  const out = [];
  let on = false;
  for (const l of lines) {
    if (/^#{3,4} /.test(l)) on = re.test(l);
    else if (on && /^\s*[-*] /.test(l)) out.push(l.replace(/^\s*[-*] /, "").trim());
  }
  return out;
}

// Themes we look for in Do / Don't rules. Counted, never copied into the library.
const RULE_THEMES = {
  "no-shadows": /shadow/i,
  "no-gradients": /gradient/i,
  "one-accent-only": /(second|extra|another|additional|new|more) (accent|brand|chromatic|hue|colou?r)|single accent|only (chromatic|accent)|one accent|reserve[sd]? .*primary|primary .*(only|reserved|exclusively)/i,
  "accent-not-for-text-or-large-areas": /(primary|accent|brand).{0,60}(text|large|background|area|body)/i,
  "weight-restraint": /\bbold\b|weight|heavier|700|600/i,
  "one-or-two-typefaces": /typeface|font famil|second (font|face)|third (font|face)|mix(ing)? (in )?(fonts|faces|typefaces)/i,
  "radius-discipline": /radius|rounded|pill|corner|square/i,
  "no-pure-black-white": /pure (black|white)|#000\b|#fff\b|#000000|#ffffff/i,
  "tracking-rules": /tracking|letter-?spacing/i,
  "uppercase-restraint": /uppercase|all caps|all-caps/i,
  "border-hairline-discipline": /border|hairline|outline|rule/i,
  "no-decoration-or-illustration": /decorat|illustrat|emoji|icon|ornament|pattern|texture/i,
  "imagery-rules": /photo|image|imagery|screenshot|mockup/i,
  "spacing-rhythm": /spacing|padding|whitespace|gap|margin|density|dense|crowd/i,
  "motion-restraint": /animat|motion|transition|parallax/i,
  "contrast-accessibility": /contrast|accessib|wcag|legib|readab/i,
  "dark-light-mode-discipline": /dark (mode|theme|section|band)|light (mode|theme)|invert/i,
};

// Headline / typography techniques named in the prose.
const TYPE_TECHNIQUES = {
  "two-tone-headline": /two-tone|muted (continuation|second|clause)|second (clause|line|half) .{0,40}(muted|grey|gray)/i,
  "negative-display-tracking": /negative (tracking|letter)|tight(ly)? track|tracked tight/i,
  "light-display-weight": /(weight|wght)\s*(300|200|100)|light (weight|headline|display)|ultra-?light|thin headline/i,
  "single-weight-system": /(one|single) weight|never (bold|changes)|no bold/i,
  "serif-display-sans-body": /serif (display|headline|heading).{0,80}sans|sans.{0,40}body.{0,80}serif (display|headline)/i,
  "mono-labels": /mono(space|spaced)? (label|eyebrow|caption|kicker|ui|tag)|eyebrow.{0,40}mono/i,
  "uppercase-eyebrows": /uppercase (eyebrow|label|kicker|caption|overline)|eyebrow.{0,30}uppercase/i,
  "italic-accent": /italic/i,
  "tabular-numerals": /tabular|tnum|lining (figures|numerals)/i,
  "highlight-marker": /highlight(er)?|marker/i,
};

// ---------- per site ----------
const sites = [];
const skipped = [];
for (const slug of readdirSync(join(SRC, "design-md")).sort()) {
  const p = join(SRC, "design-md", slug, "DESIGN.md");
  if (!existsSync(p)) continue;
  const md = readFileSync(p, "utf8");
  const isPro = /getdesign\.md License/.test(md);
  if (isPro && !INCLUDE_PRO) {
    skipped.push(slug);
    continue;
  }
  const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
  const y = fm ? parseYaml(fm[1]) : null;
  const body = fm ? md.slice(fm[0].length) : md;
  const secs = sections(body);
  const site = {
    slug,
    brand: brand[slug] ?? slug,
    category: category[slug] ?? "Uncategorised",
    niches: CATEGORY_NICHES[category[slug]] ?? [],
    format: isPro ? "pro" : y ? "tokens" : "legacy-prose",
    retro: /retro/i.test(category[slug] ?? "") || /\d{4}$/.test(slug),
    licence: isPro ? "getdesign.md License (numbers only)" : "MIT — VoltAgent/awesome-design-md",
  };

  // colours
  const colors = {};
  if (y?.colors) for (const [k, v] of Object.entries(y.colors)) colors[k] = String(v);
  else
    for (const m of md.matchAll(/\*\*([^*]+)\*\*\s*\(`(#[0-9a-fA-F]{3,6})`\)/g))
      colors[m[1].toLowerCase().replace(/\s+/g, "-")] = m[2];
  const resolve = (v, depth = 0) => {
    const r = String(v ?? "").match(/^\{(\w+)\.([\w-]+)\}$/);
    if (!r || depth > 4) return v;
    return resolve(y?.[r[1]]?.[r[2]], depth + 1);
  };
  const findColor = (res) => {
    for (const re of res) {
      const k = Object.keys(colors).find((n) => re.test(n));
      if (k && oklch(resolve(colors[k]))) return oklch(resolve(colors[k]));
    }
    return null;
  };
  const canvas = findColor([/^canvas$/, /^background$/, /^bg$/, /^(page|base)$/, /^surface$/, /canvas|background/]);
  const ink = findColor([/^ink$/, /^(text|foreground|fg)$/, /^(text|ink)-primary$/, /^body$/, /ink|text|foreground/]);
  const primary = findColor([/^primary$/, /^(brand|accent)$/, /primary|brand|accent|cta/]);
  const chroma = Object.entries(colors)
    .filter(([k]) => !SEMANTIC.test(k))
    .map(([, v]) => oklch(resolve(v)))
    .filter((c) => c && c.C >= 0.05);
  const hues = [];
  for (const c of chroma.sort((a, b) => b.C - a.C)) if (!hues.some((h) => Math.min(Math.abs(h - c.H), 360 - Math.abs(h - c.H)) < 25)) hues.push(c.H);
  site.color = {
    theme: canvas ? (canvas.L > 0.6 ? "light" : "dark") : null,
    canvas: canvas?.hex ?? null,
    canvasPure: canvas ? ["#ffffff", "#000000"].includes(canvas.hex) : null,
    canvasTint: tint(canvas),
    ink: ink?.hex ?? null,
    inkPure: ink ? ["#000000", "#ffffff"].includes(ink.hex) : null,
    inkTint: tint(ink),
    primary: primary?.hex ?? null,
    primaryIsNeutral: primary ? primary.C < 0.05 : null,
    primaryFamily: primary && primary.C >= 0.05 ? hueFamily(primary.H) : primary ? "neutral" : null,
    primaryChroma: round(primary?.C, 3),
    chromaticHues: hues.length,
    tokenCount: Object.keys(colors).length,
  };

  // typography
  const roles = [];
  for (const [name, r] of Object.entries(y?.typography ?? {})) {
    if (typeof r !== "object") continue;
    const size = px(r.fontSize);
    if (!size) continue;
    const lhRaw = String(r.lineHeight ?? "");
    const lh = /px|rem/.test(lhRaw) ? px(lhRaw) / size : /%/.test(lhRaw) ? num(lhRaw) / 100 : num(lhRaw);
    const lsRaw = String(r.letterSpacing ?? "0");
    const ls = /em/.test(lsRaw) && !/rem/.test(lsRaw) ? num(lsRaw) : /%/.test(lsRaw) ? num(lsRaw) / 100 : (px(lsRaw) ?? 0) / size;
    roles.push({
      name,
      family: String(r.fontFamily ?? "").split(",")[0].replace(/["']/g, "").trim(),
      size,
      weight: num(r.fontWeight),
      lh: round(lh, 3),
      trackingEm: round(ls, 4),
      upper: /upper/i.test(String(r.textTransform ?? "")) || /upper|caps|eyebrow|overline|kicker/i.test(name),
    });
  }
  if (roles.length) {
    const display = [...roles].sort((a, b) => b.size - a.size)[0];
    const body =
      roles.find((r) => /^body(-md|-base|-m|-regular)?$/.test(r.name)) ??
      [...roles].filter((r) => /body|paragraph|text/.test(r.name)).sort((a, b) => Math.abs(a.size - 16) - Math.abs(b.size - 16))[0] ??
      [...roles].sort((a, b) => Math.abs(a.size - 16) - Math.abs(b.size - 16))[0];
    const families = [...new Set(roles.map((r) => r.family).filter(Boolean))];
    const headings = roles.filter((r) => r.size >= 24);
    site.type = {
      families,
      familyCount: families.length,
      displayFamilyIsBodyFamily: display.family === body.family,
      display: { size: display.size, weight: display.weight, lh: display.lh, trackingEm: display.trackingEm },
      body: { size: body.size, weight: body.weight, lh: body.lh },
      scaleRatio: round(display.size / body.size, 2),
      roleCount: roles.length,
      headingWeights: [...new Set(headings.map((r) => r.weight))].sort(),
      weightsUsed: [...new Set(roles.map((r) => r.weight))].sort(),
      uppercaseRoles: roles.filter((r) => r.upper).length,
      // (size, line-height, tracking) for every heading-sized role: used for the size curves
      curve: headings.map((r) => [r.size, r.lh, r.trackingEm, r.weight]),
    };
  }
  site.type = site.type ?? null;
  const typeText = pick(secs, /typograph/);
  site.typeTechniques = Object.entries(TYPE_TECHNIQUES).filter(([, re]) => re.test(typeText)).map(([k]) => k);
  const subs = typeText.match(/### Note on Font Substitutes\n([\s\S]*?)(?=\n###|\n## |$)/);
  site.fontSubstituteNote = subs && !isPro ? subs[1].trim().slice(0, 400) : null;

  // shape
  const rounded = Object.fromEntries(Object.entries(y?.rounded ?? {}).map(([k, v]) => [k, px(v)]));
  const comps = y?.components ?? {};
  const compKey = (res) => {
    for (const re of res) {
      const k = Object.keys(comps).find((n) => re.test(n) && typeof comps[n] === "object");
      if (k) return comps[k];
    }
    return null;
  };
  const rpx = (v) => {
    const r = resolve(v);
    return px(r);
  };
  const btn = compKey([/^button-primary$/, /^button-primary-(md|default)$/, /^(ex-)?button-primary/, /^button$/, /button/]);
  const input = compKey([/^text-input$/, /^(ex-)?text-input/, /^input/, /input/]);
  const card = compKey([/^feature-card$/, /^product-card$/, /^(content|info|card)$/, /-card$/, /card/]);
  const pad = (p) => {
    const parts = String(resolve(p) ?? "").split(/\s+/).map((x) => rpx(x));
    return parts.length ? { y: parts[0], x: parts[1] ?? parts[0] } : null;
  };
  const btnRadius = btn ? rpx(btn.rounded) : null;
  let btnHeight = btn ? px(btn.height) : null;
  let btnHeightFrom = btnHeight ? "token" : null;
  if (btn && !btnHeight) {
    const t = resolve(btn.typography);
    const tp = pad(btn.padding);
    if (t && typeof t === "object" && tp?.y != null) {
      const size = px(t.fontSize);
      const lhRaw = String(t.lineHeight ?? "1.2");
      const lhPx = /px|rem/.test(lhRaw) ? px(lhRaw) : size * (num(lhRaw) ?? 1.2);
      if (size && lhPx) {
        btnHeight = Math.round(lhPx + 2 * tp.y);
        btnHeightFrom = "padding+line-height";
      }
    }
  }
  site.shape = {
    radiusScale: [...new Set(Object.values(rounded).filter((v) => v != null && v < 9999))].sort((a, b) => a - b),
    hasPillToken: Object.values(rounded).some((v) => v >= 999),
    buttonRadius: btnRadius,
    buttonShape: btnRadius == null ? null : btnRadius === 0 ? "square" : btnRadius >= 999 || (btnHeight && btnRadius >= btnHeight / 2) ? "pill" : btnRadius <= 4 ? "near-square" : "rounded",
    cardRadius: card ? rpx(card.rounded) : null,
    inputRadius: input ? rpx(input.rounded) : null,
  };
  site.components = {
    count: Object.keys(comps).length,
    kinds: Object.keys(comps).map((k) => k.replace(/^ex-/, "")),
    button: btn ? { height: btnHeight, heightFrom: btnHeightFrom, padX: pad(btn.padding)?.x ?? null, padY: pad(btn.padding)?.y ?? null } : null,
    inputHeight: input ? px(input.height) : null,
  };

  // spacing
  const sp = [...new Set(Object.values(y?.spacing ?? {}).map((v) => px(resolve(v))).filter((v) => v != null && v > 0))].sort((a, b) => a - b);
  const gcd = (a, b) => (b < 0.5 ? a : gcd(b, a % b));
  const steps = sp.filter((v) => v >= 4 && Number.isInteger(v));
  site.spacing = sp.length
    ? { scale: sp, base: steps.length ? steps.reduce((a, b) => gcd(a, b)) : null, max: sp[sp.length - 1], steps: sp.length }
    : null;

  // elevation
  const elev = pick(secs, /elevation|depth/);
  const shadowValues = (elev.match(/-?\d+px -?\d+px \d+px|rgba?\([^)]*\)\s*0|box-shadow:/gi) ?? []).length + Object.values(comps).filter((c) => c?.shadow).length;
  const saysNoShadow = /\bno (drop |box )?shadows?\b|without (drop )?shadows?|never (uses? )?(a )?(drop )?shadow|shadows? (are|is) (absent|not used|rare)|zero shadow|shadowless|flat/i.test(elev);
  const hairline = /hairline|1px (solid )?(border|outline)|outline/i.test(elev);
  site.elevation = {
    strategy: shadowValues === 0 ? (hairline ? "hairline" : "flat-fill") : saysNoShadow ? "overlays-only" : "shadow",
    shadowValues,
    hairline,
  };

  // responsive
  const resp = pick(secs, /responsive/);
  const bpText = resp.match(/### Breakpoints([\s\S]*?)(?=\n### |$)/)?.[1] ?? resp;
  const bps = [...new Set([...bpText.matchAll(/(\d{3,4})\s*px/g)].map((m) => +m[1]).filter((n) => n >= 320 && n <= 2560).map((n) => (n % 16 === 15 || n % 10 === 9 ? n + 1 : n)))].sort((a, b) => a - b);
  const touch = resp.match(/### Touch Targets([\s\S]*?)(?=\n### |$)/)?.[1] ?? "";
  const tt = touch.match(/(\d{2})\s*[×x]\s*\d{2}/) ?? touch.match(/(?:minimum|min\.?|at least)\D{0,20}(\d{2})\s*px/i) ?? touch.match(/(\d{2})\s*px (?:tall|high|minimum|min)/i);
  site.responsive = {
    breakpoints: bps,
    touchTargetPx: tt && +tt[1] >= 24 && +tt[1] <= 64 ? +tt[1] : null,
    collapse: {
      hamburger: /hamburger|menu (button|icon)|collapses? (in)?to a menu|drawer/i.test(resp),
      ctaStaysVisible: /(cta|button)[^.]{0,60}(stays|remains|kept) visible|keeps? (the )?(primary )?(cta|button)/i.test(resp),
      horizontalScroll: /horizontal(ly)? scroll|swipe|carousel/i.test(resp),
      typeScalesDown: /(display|headline|hero)[^.]{0,80}(scale|step|drop|shrink|reduce)s? (down|to)/i.test(resp),
    },
  };

  // rules
  const dd = pick(secs, /do's and don|dos and don/);
  const dos = bulletsUnder(dd, /#{3,4} Do\b(?!n)/i);
  const donts = bulletsUnder(dd, /#{3,4} Don/i);
  const themeHits = (xs) => Object.entries(RULE_THEMES).filter(([, re]) => xs.some((x) => re.test(x))).map(([k]) => k);
  site.rules = { doCount: dos.length, dontCount: donts.length, doThemes: themeHits(dos), dontThemes: themeHits(donts) };
  if (!isPro) site.rules.text = { do: dos, dont: donts };
  sites.push(site);
}

// ---------- aggregate ----------
// Period pieces (1990s/2000s web) are kept in sites.json but left out of the modern distributions.
const S = sites.filter((s) => !s.retro);
const typed = S.filter((s) => s.type);
const pickN = (f) => S.map(f).filter((x) => typeof x === "number");
const bucket = (size) => (size < 24 ? "<24" : size < 32 ? "24-31" : size < 48 ? "32-47" : size < 64 ? "48-63" : size < 80 ? "64-79" : size < 112 ? "80-111" : "112+");
const curves = {};
for (const s of typed)
  for (const [size, lh, tr, w] of s.type.curve) {
    const b = bucket(size);
    curves[b] ??= { lh: [], trackingEm: [], weight: [] };
    if (lh) curves[b].lh.push(lh);
    if (tr != null) curves[b].trackingEm.push(tr);
    if (w) curves[b].weight.push(w);
  }
const order = ["24-31", "32-47", "48-63", "64-79", "80-111", "112+"];
const sizeCurves = order.filter((b) => curves[b]).map((b) => ({
  size: b,
  n: curves[b].lh.length,
  lineHeight: quantiles(curves[b].lh),
  trackingEm: quantiles(curves[b].trackingEm),
  weight: share(curves[b].weight.map(String)),
}));
const countThemes = (key) => {
  const c = {};
  for (const s of S) for (const t of s.rules[key]) c[t] = (c[t] ?? 0) + 1;
  return Object.fromEntries(Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, n]) => [k, `${Math.round((n / S.length) * 100)}% (${n})`]));
};
const compFreq = {};
for (const s of S) for (const k of new Set(s.components.kinds.map((k) => k.replace(/-(sm|md|lg|xl|active|pressed|hover|focus|focused|disabled|dark|light|featured|inverse|secondary)$/g, "")))) compFreq[k] = (compFreq[k] ?? 0) + 1;
const fontFreq = {};
for (const s of typed) for (const f of s.type.families) fontFreq[f] = (fontFreq[f] ?? 0) + 1;
const groupBy = (f) => {
  const g = {};
  for (const s of S) (g[f(s)] ??= []).push(s);
  return g;
};
const summary = (list) => ({
  sites: list.length,
  theme: share(list.map((s) => s.color.theme)),
  primaryFamily: share(list.map((s) => s.color.primaryFamily)),
  chromaticHues: quantiles(list.map((s) => s.color.chromaticHues)),
  displaySize: quantiles(list.map((s) => s.type?.display.size)),
  displayWeight: share(list.map((s) => s.type?.display.weight).filter(Boolean).map(String)),
  scaleRatio: quantiles(list.map((s) => s.type?.scaleRatio)),
  buttonShape: share(list.map((s) => s.shape.buttonShape)),
  cardRadius: quantiles(list.map((s) => s.shape.cardRadius)),
  elevation: share(list.map((s) => s.elevation.strategy)),
});

const systems = {
  about:
    "Measurements distilled from DESIGN.md analyses of real, shipped websites (VoltAgent/awesome-design-md). Study data only: distributions and rule frequencies across many sites, never one site's design. Use it to calibrate TasteKit's type, shape, component, elevation and responsive defaults.",
  excludedRetro: sites.filter((s) => s.retro).map((s) => s.slug),
  source: { repo: "https://github.com/VoltAgent/awesome-design-md", licence: "MIT (files without a getdesign.md licence line)", proIncluded: INCLUDE_PRO, sites: S.length, skippedPro: skipped.length },
  formats: share(S.map((s) => s.format)),
  categories: share(S.map((s) => s.category)),
  colour: {
    theme: share(S.map((s) => s.color.theme)),
    canvasPureWhiteOrBlack: share(S.map((s) => s.color.canvasPure).filter((x) => x != null).map(String)),
    canvasTint: share(S.map((s) => s.color.canvasTint)),
    inkPureBlackOrWhite: share(S.map((s) => s.color.inkPure).filter((x) => x != null).map(String)),
    inkTint: share(S.map((s) => s.color.inkTint)),
    primaryIsNeutral: share(S.map((s) => s.color.primaryIsNeutral).filter((x) => x != null).map(String)),
    primaryFamily: share(S.map((s) => s.color.primaryFamily)),
    primaryChroma: quantiles(pickN((s) => s.color.primaryChroma)),
    chromaticHues: { ...quantiles(pickN((s) => s.color.chromaticHues)), histogram: share(S.map((s) => String(s.color.chromaticHues))) },
    tokenCount: quantiles(pickN((s) => s.color.tokenCount)),
  },
  typography: {
    familyCount: share(typed.map((s) => String(s.type.familyCount))),
    displaySharesBodyFamily: share(typed.map((s) => String(s.type.displayFamilyIsBodyFamily))),
    displaySizePx: quantiles(typed.map((s) => s.type.display.size)),
    displayWeight: share(typed.map((s) => String(s.type.display.weight))),
    displayLineHeight: quantiles(typed.map((s) => s.type.display.lh)),
    displayTrackingEm: quantiles(typed.map((s) => s.type.display.trackingEm)),
    bodySizePx: quantiles(typed.map((s) => s.type.body.size)),
    bodyLineHeight: quantiles(typed.map((s) => s.type.body.lh)),
    scaleRatio: quantiles(typed.map((s) => s.type.scaleRatio)),
    roleCount: quantiles(typed.map((s) => s.type.roleCount)),
    distinctHeadingWeights: share(typed.map((s) => String(s.type.headingWeights.length))),
    sizeCurves,
    techniques: share(S.flatMap((s) => s.typeTechniques)),
    topFamilies: Object.entries(fontFreq).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([f, n]) => `${f} (${n})`),
  },
  shape: {
    buttonShape: share(S.map((s) => s.shape.buttonShape)),
    buttonRadiusPx: quantiles(pickN((s) => (s.shape.buttonShape !== "pill" ? s.shape.buttonRadius : null))),
    cardRadiusPx: quantiles(pickN((s) => (s.shape.cardRadius < 999 ? s.shape.cardRadius : null))),
    inputRadiusPx: quantiles(pickN((s) => (s.shape.inputRadius < 999 ? s.shape.inputRadius : null))),
    radiusSteps: quantiles(S.map((s) => s.shape.radiusScale.length).filter((n) => n > 0)),
    hasPillToken: share(S.map((s) => String(s.shape.hasPillToken))),
    cardVsButtonRadius: share(
      S.filter((s) => s.shape.cardRadius != null && s.shape.buttonRadius != null).map((s) =>
        s.shape.buttonShape === "pill" ? "pill buttons" : s.shape.cardRadius > s.shape.buttonRadius ? "card rounder than button" : s.shape.cardRadius === s.shape.buttonRadius ? "same radius" : "button rounder than card",
      ),
    ),
  },
  components: {
    buttonHeightPx: quantiles(pickN((s) => s.components.button?.height)),
    buttonPadXPx: quantiles(pickN((s) => s.components.button?.padX)),
    inputHeightPx: quantiles(pickN((s) => s.components.inputHeight)),
    componentCount: quantiles(pickN((s) => s.components.count)),
    mostDefined: Object.entries(compFreq).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, n]) => `${k} (${n})`),
  },
  spacing: {
    base: share(S.map((s) => s.spacing?.base).filter(Boolean).map(String)),
    maxStepPx: quantiles(pickN((s) => s.spacing?.max)),
    steps: quantiles(pickN((s) => s.spacing?.steps)),
  },
  elevation: { strategy: share(S.map((s) => s.elevation.strategy)) },
  responsive: {
    // share of sites (with a breakpoint table) that use each width
    breakpointsPx: (() => {
      const withBp = S.filter((s) => s.responsive.breakpoints.length);
      const c = {};
      for (const s of withBp) for (const b of s.responsive.breakpoints) c[b] = (c[b] ?? 0) + 1;
      return Object.fromEntries(Object.entries(c).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).map(([k, n]) => [k + "px", `${Math.round((n / withBp.length) * 100)}% (${n}/${withBp.length})`]));
    })(),
    breakpointCount: quantiles(S.map((s) => s.responsive.breakpoints.length).filter((n) => n > 0)),
    touchTargetPx: quantiles(pickN((s) => s.responsive.touchTargetPx)),
    collapse: Object.fromEntries(["hamburger", "ctaStaysVisible", "horizontalScroll", "typeScalesDown"].map((k) => [k, share(S.map((s) => String(s.responsive.collapse[k])))])),
  },
  rules: { doThemes: countThemes("doThemes"), dontThemes: countThemes("dontThemes") },
  byCategory: Object.fromEntries(Object.entries(groupBy((s) => s.category)).sort((a, b) => b[1].length - a[1].length).map(([k, v]) => [k, summary(v)])),
  byTheme: Object.fromEntries(Object.entries(groupBy((s) => s.color.theme ?? "unknown")).map(([k, v]) => [k, summary(v)])),
};

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "sites.json"), JSON.stringify({ about: "Per-site measurements. Research input only; the library uses systems.json.", sites: S }, null, 1) + "\n");
// systems.json keeps any hand-written "findings" from a previous run.
const prev = existsSync(join(OUT, "systems.json")) ? JSON.parse(readFileSync(join(OUT, "systems.json"), "utf8")) : {};
writeFileSync(join(OUT, "systems.json"), JSON.stringify({ ...systems, findings: prev.findings ?? [] }, null, 1) + "\n");
console.log(`design-md: ${S.length} sites measured (${skipped.length} getdesign.md-licensed files skipped${INCLUDE_PRO ? "" : "; pass --include-pro to include"}) → ${OUT}`);
