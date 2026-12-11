// Validates + normalises raw research (../research) into library/.
//   node scripts/import-research.mjs [researchDir]
// Fails loudly on structural problems; drops (and reports) bad entries.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RES = process.argv[2] ?? join(ROOT, "..", "research");
const LIB = join(ROOT, "library");
if (!existsSync(RES)) {
  console.error(`research dir not found: ${RES}`);
  process.exit(1);
}
const report = [];
const warn = (m) => report.push(m);
const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const out = (rel, data) => {
  const p = join(LIB, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, JSON.stringify(data, null, 1) + "\n");
};
const arr = (x) => (Array.isArray(x) ? x.filter((v) => v !== null && v !== undefined && v !== "") : x ? [x] : []);
const str = (x) => (typeof x === "string" ? x.trim() : x == null ? "" : String(x));
const BANNED_TREATMENTS = new Set(existsSync(join(RES, "webflow/systems.json")) ? JSON.parse(readFileSync(join(RES, "webflow/systems.json"), "utf8")).bannedTreatments ?? [] : []);
const lc = (xs) => arr(xs).map((x) => str(x).toLowerCase());

export const NICHE_IDS = [
  "coffee-cafe", "restaurant", "hotel-travel", "wedding", "event-conference",
  "fashion-ecommerce", "beauty-skincare", "jewelry", "furniture-home", "kids-toys",
  "saas", "ai-product", "developer-tool", "fintech", "automotive",
  "health-clinic", "fitness-gym", "real-estate", "law-consulting", "nonprofit", "edtech",
  "architecture-studio", "photographer-portfolio", "designer-portfolio", "creative-agency", "music-artist",
];
const nicheSet = new Set([...NICHE_IDS, "editorial-media"]);
// The typography agent used its own (coarser) niche ids; map them onto ours.
const NICHE_ALIASES = {
  "food-beverage-brand": ["restaurant", "coffee-cafe"],
  "dev-tools": ["developer-tool"],
  "luxury-jewelry": ["jewelry"],
  "home-furniture": ["furniture-home"],
  portfolio: ["designer-portfolio"],
  "photography-film": ["photographer-portfolio"],
  "architecture-interior": ["architecture-studio"],
  "wellness-spa": ["beauty-skincare", "health-clinic"],
  "fitness-sports": ["fitness-gym"],
  "healthcare-clinic": ["health-clinic"],
  "professional-services": ["law-consulting"],
  "education-courses": ["edtech"],
  "nonprofit-community": ["nonprofit"],
  "music-events-nightlife": ["music-artist", "event-conference"],
  "crypto-web3": ["fintech"],
};
// Everyday words people use that the researchers' aliases missed.
const EXTRA_ALIASES = {
  "coffee-cafe": ["coffee", "café", "cafe", "espresso bar", "tea shop", "chai", "dhaba", "coffee roaster", "roastery", "tea room", "boba", "bubble tea", "juice bar", "dessert cafe"],
  restaurant: ["restaurant", "bakery", "bar", "bistro", "food truck", "pizzeria", "pizza", "burger", "catering", "cloud kitchen", "dessert", "ice cream", "eatery", "diner", "steakhouse", "sushi", "bbq", "karahi", "biryani", "patisserie", "food delivery", "home chef", "tiffin"],
  "hotel-travel": ["hotel", "resort", "airbnb", "guesthouse", "travel agency", "tour", "hostel", "villa rental", "travel", "trip", "tours", "tour operator", "bnb", "b&b", "lodge", "glamping", "camping", "holiday", "vacation", "homestay", "farm stay", "home stay"],
  wedding: ["wedding", "bridal", "nikah", "mehndi", "event planner", "shaadi", "baraat", "walima", "bride", "wedding planner", "wedding venue", "marquee", "banquet"],
  "event-conference": ["conference", "festival", "summit", "meetup", "hackathon", "concert", "expo", "event", "workshop", "webinar", "exhibition", "gig", "launch event", "ticketing", "birthday party", "party planner"],
  "fashion-ecommerce": ["clothing", "apparel", "streetwear", "sneaker", "shoes", "boutique", "fashion", "tailor", "lawn collection", "modest wear", "clothing brand", "sneakers", "footwear", "handbags", "bags", "kurta", "abaya", "lawn", "pret", "unstitched", "tailoring", "menswear", "womenswear", "activewear", "online store", "ecommerce", "e-commerce", "d2c"],
  "beauty-skincare": ["skincare", "cosmetics", "makeup", "salon", "barber", "barbershop", "spa", "perfume", "fragrance", "haircare", "nail", "skin care", "beauty brand", "nail salon", "hair salon", "attar", "grooming"],
  jewelry: ["jewelry", "jewellery", "watch", "watches", "rings", "accessories", "gold", "silver", "earrings", "necklace", "bangles", "diamond"],
  "furniture-home": ["furniture", "home decor", "interior shop", "lighting", "ceramics", "rugs", "bedding", "homeware", "decor", "lamps", "pottery", "carpets", "kitchenware", "interior store", "ceramics studio"],
  "kids-toys": ["toys", "kids", "baby", "children", "nursery", "toddler", "toy store", "babies", "school supplies", "kids clothing"],
  saas: ["saas", "software", "platform", "b2b", "crm", "dashboard", "productivity app", "startup", "erp", "hr software", "project management", "productivity", "analytics", "tool for teams", "subscription software", "invoicing", "scheduling app", "app", "invoice", "accounting software", "accounting app", "bookkeeping app", "bookkeeping software", "tax app", "invoicing app", "subscription app"],
  "ai-product": ["ai", "llm", "chatbot", "agent", "machine learning", "gpt", "copilot", "artificial intelligence", "ai agent", "agents", "ai assistant", "genai", "ai-powered", "ai powered", "ai tool"],
  "developer-tool": ["developer", "api", "sdk", "cli", "devtool", "open source", "database", "framework", "hosting", "developers", "dev tool", "deployment", "infrastructure", "devops", "observability", "code editor"],
  fintech: ["bank", "banking", "payments", "wallet", "crypto", "trading", "investing", "insurance", "loan", "fintech", "neobank", "payment app", "digital wallet", "savings", "saving", "savings app", "budget", "budgeting", "investment", "investments", "invest", "stocks", "exchange", "remittance", "money transfer", "loans", "lending", "credit card", "personal finance", "expense tracker", "expenses", "money app", "salary advance", "pension", "zakat", "halal investing", "islamic finance", "bnpl"],
  automotive: ["car", "cars", "ev", "dealership", "motorcycle", "bike rental", "car rental", "garage", "electric vehicle", "car dealer", "bikes", "rent a car", "auto repair", "car wash", "ride hailing"],
  "health-clinic": ["clinic", "dentist", "doctor", "hospital", "therapy", "therapist", "pharmacy", "telehealth", "physio", "dental", "mental health", "telemedicine", "physiotherapy", "dermatologist", "diagnostic lab", "lab tests", "nutritionist", "fertility", "home nursing", "home care", "elderly care"],
  "fitness-gym": ["gym", "fitness", "yoga", "pilates", "crossfit", "personal trainer", "boxing", "martial arts", "sports club", "mma", "running club", "fitness app", "workout app", "dance studio", "swimming"],
  "real-estate": ["real estate", "property", "apartments", "realtor", "housing society", "rental", "estate agent", "properties", "flats", "housing", "rentals", "plots", "construction", "builder", "developer project"],
  "law-consulting": ["law firm", "lawyer", "consulting", "consultancy", "accountant", "tax", "advisory", "agency for finance", "lawyers", "legal", "consultant", "accounting", "audit firm", "financial advisor", "management consulting", "recruitment agency"],
  nonprofit: ["charity", "ngo", "nonprofit", "non-profit", "foundation", "donation", "volunteer", "trust", "donations", "donate", "fundraising", "welfare", "relief", "cause"],
  edtech: ["course", "courses", "school", "academy", "tutor", "tuition", "learning", "university", "bootcamp", "edtech", "online course", "tutoring", "e-learning", "elearning", "college", "education", "training", "language learning", "test prep", "classes", "lessons"],
  "architecture-studio": ["architect", "architecture", "interior designer", "interior design studio", "architects", "interior design", "landscape architect", "urban design"],
  "photographer-portfolio": ["photographer", "photography", "videographer", "filmmaker", "cinematographer", "photo studio"],
  "designer-portfolio": ["portfolio", "designer", "developer portfolio", "illustrator", "freelancer", "personal site", "resume", "personal portfolio", "personal website", "cv", "writer portfolio"],
  "creative-agency": ["agency", "studio", "branding", "marketing agency", "design agency", "production house", "creative agency", "branding agency", "digital agency", "advertising agency", "content studio"],
  "music-artist": ["band", "musician", "singer", "rapper", "dj", "record label", "music", "podcast", "artist", "producer", "album", "qawwali"],
};
const normNiches = (xs, where) =>
  [...new Set(lc(xs).map((x) => x.replace(/\s+/g, "-")).flatMap((x) => NICHE_ALIASES[x] ?? [x]))].filter((x) => {
    if (nicheSet.has(x) || x === "general") return true;
    warn(`${where}: unknown niche id "${x}" dropped`);
    return false;
  });

// ---------- niches ----------
const nicheDir = join(RES, "niches");
const niches = [];
if (existsSync(nicheDir)) {
  for (const f of readdirSync(nicheDir).filter((x) => x.endsWith(".json")).sort()) {
    let n;
    try {
      n = read(join(nicheDir, f));
    } catch (e) {
      warn(`niches/${f}: invalid JSON (${e.message}) — skipped`);
      continue;
    }
    const id = str(n.id) || f.replace(/\.json$/, "");
    if (!nicheSet.has(id)) warn(`niches/${f}: id "${id}" not in the niche list (kept)`);
    const refs = arr(n.references)
      .filter((r) => r && r.url && r.name)
      .map((r) => ({
        name: str(r.name),
        url: str(r.url),
        source: str(r.source),
        fonts: r.fonts ? { display: str(r.fonts.display) || undefined, body: str(r.fonts.body) || undefined, other: arr(r.fonts.other), verified: !!r.fonts.verified } : undefined,
        palette: arr(r.palette).filter((h) => /^#[0-9a-f]{3,8}$/i.test(str(h))),
        whatMakesItDistinct: str(r.whatMakesItDistinct),
        layoutNotes: str(r.layoutNotes),
      }));
    const ty = n.typography ?? {};
    const col = n.color ?? {};
    const cv = n.copyVoice ?? {};
    niches.push({
      id,
      name: str(n.name) || id,
      aliases: [...new Set([...lc(n.aliases), ...(EXTRA_ALIASES[id] ?? [])])],
      audienceExpectations: str(n.audienceExpectations),
      references: refs,
      sections: { mustHave: arr(n.sections?.mustHave).map(str), niceToHave: arr(n.sections?.niceToHave).map(str), typicalOrder: arr(n.sections?.typicalOrder).map(str) },
      layoutPatterns: arr(n.layoutPatterns).filter((p) => p && p.name).map((p) => ({ id: str(p.id), name: str(p.name), description: str(p.description), seenOn: arr(p.seenOn).map(str) })),
      typography: {
        observed: arr(ty.observed).map((o) => ({ display: str(o.display), body: str(o.body), site: str(o.site) })),
        trends: arr(ty.trends).map(str),
        recommendedPairings: arr(ty.recommendedPairings).filter((p) => p && p.display && p.body).map((p) => ({ display: str(p.display), body: str(p.body), source: str(p.source), why: str(p.why), personality: lc(p.personality) })),
        avoid: arr(ty.avoid).map(str),
      },
      color: {
        observedPalettes: arr(col.observedPalettes).map((p) => ({ site: str(p.site), colors: arr(p.colors).map(str), mood: str(p.mood) })),
        principles: arr(col.principles).map(str),
        avoid: arr(col.avoid).map(str),
      },
      imagery: arr(n.imagery).map(str),
      motion: { typicalLevel: str(n.motion?.typicalLevel) || "subtle", patterns: arr(n.motion?.patterns).map(str) },
      copyVoice: { tones: lc(cv.tones), patterns: arr(cv.patterns).map(str), avoid: arr(cv.avoid).map(str) },
      components: arr(n.components).map(str),
      cliches: arr(n.cliches).map(str),
      conversion: arr(n.conversion).map(str),
      sources: arr(n.sources).map(str),
    });
    const verified = refs.filter((r) => r.fonts?.verified).length;
    if (refs.length < 6) warn(`niches/${f}: only ${refs.length} references`);
    if (verified < 3) warn(`niches/${f}: only ${verified} references with verified fonts`);
  }
  // Replace the niche set wholesale so renamed/removed niches don't linger in library/.
  rmSync(join(LIB, "niches"), { recursive: true, force: true });
  for (const n of niches) out(`niches/${n.id}.json`, n);
}
const missingNiches = NICHE_IDS.filter((id) => !niches.some((n) => n.id === id));
if (missingNiches.length) warn(`missing niches: ${missingNiches.join(", ")}`);

// ---------- typography ----------
const tDir = join(RES, "typography");
let fontCount = 0, pairCount = 0;
if (existsSync(join(tDir, "fonts.json"))) {
  const raw = read(join(tDir, "fonts.json"));
  const seen = new Set();
  const fonts = arr(Array.isArray(raw) ? raw : raw.fonts)
    .filter((f) => {
      if (!f?.family) return false;
      const k = str(f.family).toLowerCase();
      if (seen.has(k)) return warn(`font duplicate "${f.family}" dropped`), false;
      seen.add(k);
      if (f.verified === false) return warn(`font "${f.family}" unverified — dropped`), false;
      if (!f.cssUrl && !f.downloadUrl) return warn(`font "${f.family}" has no cssUrl/downloadUrl — dropped`), false;
      return true;
    })
    .map((f) => ({
      family: str(f.family),
      source: ["google", "fontshare"].includes(str(f.source).toLowerCase()) ? str(f.source).toLowerCase() : "other",
      license: str(f.license),
      cssUrl: f.cssUrl ? str(f.cssUrl) : null,
      downloadUrl: f.downloadUrl ? str(f.downloadUrl) : undefined,
      category: ["serif", "sans", "mono", "display", "script"].includes(str(f.category).toLowerCase()) ? str(f.category).toLowerCase() : "display",
      classification: str(f.classification),
      variable: !!f.variable,
      weights: arr(f.weights).map(Number).filter((w) => w >= 100 && w <= 1000).sort((a, b) => a - b),
      italics: !!f.italics,
      personality: lc(f.personality),
      roles: lc(f.roles),
      bestFor: normNiches(f.bestFor, `font ${f.family}`),
      overuse: ["high", "medium", "low"].includes(str(f.overuse).toLowerCase()) ? str(f.overuse).toLowerCase() : "medium",
      notes: str(f.notes),
      ...(f.capsCaution ? { capsCaution: str(f.capsCaution) } : {}),
      verified: f.verified !== false,
    }));
  for (const f of fonts) if (!f.weights.length) f.weights = [400];
  out("typography/fonts.json", fonts);
  fontCount = fonts.length;

  const fam = new Set(fonts.map((f) => f.family.toLowerCase()));
  const canon = (name) => fonts.find((f) => f.family.toLowerCase() === str(name).toLowerCase())?.family;
  if (existsSync(join(tDir, "pairings.json"))) {
    const rp = read(join(tDir, "pairings.json"));
    const ids = new Set();
    const pairings = arr(Array.isArray(rp) ? rp : rp.pairings)
      .filter((p) => {
        if (!p?.display || !p?.body) return false;
        const missing = [p.display, p.body, p.accent].filter((x) => x && !fam.has(str(x).toLowerCase()));
        if (missing.length) return warn(`pairing ${p.id}: fonts not in library (${missing.join(", ")}) — dropped`), false;
        return true;
      })
      .map((p, i) => {
        let id = str(p.id) || `pair-${i}`;
        while (ids.has(id)) id += "-b";
        ids.add(id);
        return {
          id,
          display: canon(p.display),
          body: canon(p.body),
          accent: p.accent ? canon(p.accent) : null,
          personality: lc(p.personality),
          bestFor: normNiches(p.bestFor, `pairing ${id}`),
          contrast: str(p.contrast),
          setting: p.setting ?? {},
          seenOn: arr(p.seenOn).map(str),
        };
      });
    // Promote niche researchers' recommended free pairings (when both fonts are in the library).
    let promoted = 0;
    for (const n of niches) {
      for (const rp of n.typography.recommendedPairings) {
        const d = canon(rp.display), b = canon(rp.body);
        if (!d || !b) continue;
        const existing = pairings.find((p) => p.display === d && p.body === b);
        if (existing) {
          if (!existing.bestFor.includes(n.id)) existing.bestFor.push(n.id);
          continue;
        }
        const df = fonts.find((f) => f.family === d), bf = fonts.find((f) => f.family === b);
        if (df.overuse === "high" && bf.overuse === "high") continue;
        let id = `${n.id}-${d}-${b}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        while (ids.has(id)) id += "-b";
        ids.add(id);
        pairings.push({
          id, display: d, body: b, accent: null,
          personality: rp.personality.length ? rp.personality : [...new Set([...df.personality.slice(0, 2), ...bf.personality.slice(0, 1)])],
          bestFor: [n.id],
          contrast: rp.why || `${df.classification} display over ${bf.classification} text.`,
          setting: {}, seenOn: [], from: "niche-research",
        });
        promoted++;
      }
    }
    if (promoted) warn(`promoted ${promoted} niche-recommended pairings`);
    out("typography/pairings.json", pairings);
    pairCount = pairings.length;
    const uncovered = NICHE_IDS.filter((n) => pairings.filter((p) => p.bestFor.includes(n)).length < 3);
    if (uncovered.length) warn(`niches with <3 pairings: ${uncovered.join(", ")}`);
  }
  if (existsSync(join(tDir, "rules.json"))) {
    const r = read(join(tDir, "rules.json"));
    out("typography/rules.json", {
      overused: arr(r.overused).filter((o) => o?.family).map((o) => ({ family: str(o.family), why: str(o.why), useInstead: arr(o.useInstead).map(str).filter((x) => fam.has(x.toLowerCase())) })),
      principles: arr(r.principles).map(str),
      scales: arr(r.scales).filter((s) => s?.id && Number(s.ratio) > 1).map((s) => ({ id: str(s.id), ratio: Number(s.ratio), use: str(s.use) })),
      treatments: arr(r.treatments).filter((t) => t?.id && t?.description && !BANNED_TREATMENTS.has(str(t.id))).map((t) => ({ id: str(t.id), name: str(t.name) || str(t.id), description: str(t.description), personality: lc(t.personality) })),
    });
  }
}

// ---------- webflow systems (round 2 research) ----------
let sysCount = 0;
{
  const wDir = join(RES, "webflow");
  const sp = join(wDir, "systems.json");
  if (existsSync(sp)) {
    const S = read(sp);
    const need = { typeSystems: ["id", "name", "h1", "h2", "body", "headlineCopy", "personality", "needs"], labelSystems: ["id", "name", "css", "personality"], emphasisDevices: ["id", "name", "how", "personality"], colorSystems: ["id", "name", "rules", "personality", "accentMode"] };
    const clean = {};
    for (const [k, fields] of Object.entries(need)) {
      clean[k] = arr(S[k]).filter((x) => {
        const miss = fields.filter((f) => x?.[f] === undefined || x?.[f] === "");
        if (miss.length) warn(`webflow ${k}/${x?.id ?? "?"}: missing ${miss.join(", ")}`);
        return !miss.length;
      }).map((x) => ({ ...x, personality: lc(x.personality) }));
      sysCount += clean[k].length;
      if (!clean[k].length) { console.error(`webflow systems: no valid ${k}`); process.exit(1); }
    }
    out("webflow/systems.json", { about: str(S.about), findings: arr(S.findings).map(str), ...clean, bannedTreatments: arr(S.bannedTreatments).map(str), antiSlop: arr(S.antiSlop).map(str) });
    // Raw per-category template measurements, kept for the skills' reference docs.
    rmSync(join(LIB, "webflow/templates"), { recursive: true, force: true });
    for (const f of readdirSync(wDir).filter((f) => f.endsWith(".json") && f !== "systems.json")) {
      const c = read(join(wDir, f));
      if (!arr(c.templates).length) { warn(`webflow ${f}: no templates`); continue; }
      out(`webflow/templates/${f}`, c);
    }
  }
}

// ---------- motion (phase 2 research) ----------
let motionCount = 0;
{
  const mDir = join(RES, "motion");
  const P = existsSync(join(mDir, "patterns.json")) ? read(join(mDir, "patterns.json")) : null;
  if (P) {
    const LEVELS = new Set(["subtle", "expressive", "cinematic"]);
    const normPattern = (x, group) => ({
      id: str(x.id), name: str(x.name) || str(x.id), group: str(x.group ?? group), level: LEVELS.has(str(x.level)) ? str(x.level) : "expressive",
      trigger: str(x.trigger), personality: lc(x.personality), bestFor: normNiches(x.bestFor, `motion ${x.id}`),
      seenOn: arr(x.seenOn).map((o) => (typeof o === "string" ? o : [o.site, o.detail].filter(Boolean).join(": "))).slice(0, 4),
      params: x.params ?? {}, library: str(x.library) || "none", cost: str(x.cost) || "small",
      html: str(x.html), css: str(x.css), js: str(x.js), fallback: str(x.fallback), perf: str(x.perf), reducedMotion: str(x.reducedMotion), avoidWhen: str(x.avoidWhen),
    });
    const ok = (x) => x?.id && (x.css || x.js);
    const patterns = arr(P.patterns).filter((x) => { if (!ok(x)) warn(`motion pattern ${x?.id ?? "?"}: no code`); return ok(x); }).map((x) => normPattern(x));
    let webgl = [], webglLibs = [], webglRules = [];
    if (existsSync(join(mDir, "webgl.json"))) {
      const W = read(join(mDir, "webgl.json"));
      webgl = arr(W.recipes).filter(ok).map((x) => normPattern({ ...x, group: "webgl" }, "webgl"));
      webglLibs = arr(W.libraries);
      webglRules = arr(W.rules).map(str);
    }
    const ids = new Set();
    for (const x of [...patterns, ...webgl]) { if (ids.has(x.id)) warn(`motion: duplicate id ${x.id}`); ids.add(x.id); }
    const systems = arr(P.motionSystems).filter((m) => m?.id).map((m) => ({ id: str(m.id), name: str(m.name), personality: lc(m.personality), description: str(m.description), patternIds: arr(m.patternIds).map(str).filter((id) => { if (!ids.has(id)) warn(`motion system ${m.id}: unknown pattern ${id}`); return ids.has(id); }), seenOn: arr(m.seenOn).map(str) }));
    out("motion/patterns.json", [...patterns, ...webgl]);
    let measured = {};
    if (existsSync(join(mDir, "webflow-ix2.json"))) {
      const X = read(join(mDir, "webflow-ix2.json"));
      const st = X.stats ?? {};
      measured = { source: "631 interactions from 30 Webflow templates", durations: st.durations_ms, easings: arr(st.commonEasings).slice(0, 8), distances: arr(st.translateDistances).slice(0, 6).map((d) => ({ distance: d.distance, count: d.count })), hoverScaleTo: arr(st.hoverScaleTo).slice(0, 6), triggers: arr(st.mostCommonTriggers), hoverPatterns: arr(st.hoverPatterns), findings: arr(X.findings).map(str) };
    }
    out("motion/systems.json", { systems, easings: arr(P.easings), aiSlop: arr(P.aiSlop).map(str), findings: arr(P.findings).map(str), conventions: str(P.conventions), measured, webglLibraries: webglLibs, webglRules });
    if (existsSync(join(mDir, "tools.json"))) {
      const T = read(join(mDir, "tools.json"));
      out("motion/tools.json", { libraries: arr(T.libraries), native: arr(T.native), decisions: arr(T.decisions), findings: arr(T.findings).map(str) });
    }
    motionCount = patterns.length + webgl.length;
    if (systems.length < 5) { console.error("motion: fewer than 5 motion systems"); process.exit(1); }
  }
}

// ---------- layout ----------
let patCount = 0;
if (existsSync(join(RES, "layout/patterns.json"))) {
  const L = read(join(RES, "layout/patterns.json"));
  // Manual corrections found in testing (pattern id → niches it does NOT suit).
  const BESTFOR_REMOVE = {
    "nav-icon-label-tabs": ["fitness-gym", "furniture-home", "fashion-ecommerce"], // hand-drawn icon tabs: kids/café only
    "team-text-list-of-countries": ["event-conference"],
  };
  const sections = {};
  for (const [k, ps] of Object.entries(L.sections ?? {})) {
    const ids = new Set();
    sections[k] = arr(ps)
      .filter((p) => p?.id && p?.description)
      .map((p) => {
        let id = str(p.id);
        while (ids.has(id)) id += "-b";
        ids.add(id);
        return { id, name: str(p.name) || id, wireframe: str(p.wireframe), description: str(p.description), personality: lc(p.personality), bestFor: normNiches(p.bestFor, `layout ${k}/${id}`).filter((nid) => !(BESTFOR_REMOVE[id] ?? []).includes(nid)), generic: !!p.generic, seenOn: arr(p.seenOn).map(str) };
      });
    if (sections[k].filter((p) => p.generic).length !== 1) warn(`layout ${k}: ${sections[k].filter((p) => p.generic).length} generic patterns (expected 1)`);
    patCount += sections[k].length;
  }
  // Broaden the thin personality tags on grids/rhythms so selection isn't decided by one word.
  const EXTRA_TAGS = {
    "rhythm-alternating-dense-airy": ["calm", "luxurious", "premium", "modern"],
    "rhythm-colour-chapters": ["gen-z", "loud", "creative", "fun"],
    "rhythm-sticky-stack": ["premium", "product", "dramatic"],
    "rhythm-single-long-scroll-story": ["luxurious", "premium", "story", "slow", "immersive"],
    "rhythm-index-then-depth": ["precise", "minimal", "portfolio"],
    "rhythm-contrast-widths": ["luxurious", "premium", "spacious", "slow"],
    "rhythm-dark-light-switch": ["dramatic", "premium", "night", "moody"],
    "rhythm-compact-utility": ["practical", "local", "fast", "clinical", "trustworthy"],
    "rhythm-horizontal-chapters": ["creative", "expressive", "immersive"],
    "rhythm-numbered-chapters": ["precise", "serious", "professional"],
    "rhythm-text-index-then-stories": ["minimal", "rebellious", "portfolio"],
    "grid-12col-offset-text": ["luxurious", "premium", "spacious", "timeless"],
    "grid-asymmetric-7-5": ["modern", "confident", "premium"],
    "grid-visible-hairlines": ["swiss", "precise", "graphic"],
    "grid-fluid-vw-units": ["expressive", "cinematic", "loud"],
    "grid-bento-4col": ["product", "friendly", "saas"],
    "grid-narrow-single-column": ["minimal", "literary", "quiet"],
    "grid-sidebar-fixed": ["documentation", "precise", "developer"],
    "grid-broken-overlap": ["creative", "gen-z", "rebellious", "handmade"],
    "grid-modular-8col-dense": ["dense", "data", "commerce"],
    "grid-full-bleed-stripes": ["cinematic", "dramatic", "immersive", "loud"],
    "grid-baseline-4px": ["precise", "clean", "professional"],
    "grid-single-column-plain-list": ["raw", "developer", "text-only"],
    "grid-staggered-uneven-columns": ["luxurious", "premium", "artistic", "fashion"],
  };
  const simple = (xs) => arr(xs).filter((g) => g?.id).map((g) => ({ id: str(g.id), name: str(g.name) || str(g.id), description: str(g.description), personality: [...new Set([...lc(g.personality), ...(EXTRA_TAGS[str(g.id)] ?? [])])] }));
  out("layout/patterns.json", { grids: simple(L.grids), sections, pageRhythms: simple(L.pageRhythms) });
}

// ---------- visual styles (phase 3 research) ----------
let styleCount = 0;
{
  const sDir = join(RES, "styles");
  if (existsSync(sDir)) {
    // Words that name a style outright. Generic vibe words (clean, bold, minimal, glossy…) never trigger one.
    const EXPLICIT = /morph|bento|brutal|aurora|mesh gradient|frosted|glass ui|liquid glass|skeuo|material (?:design|3|you)|\bmd3\b|\bm3 expressive|flat (?:design|ui|2\.0)|soft ui|clay ui|apple liquid|ios 26|minimalis(?:m|t) (?:style|design|ui)/i;
    // Real-world words too: "bento box" restaurants, "frosted" cakes, "Aurora" brands, brutalist architecture.
    const AMBIGUOUS = new Set(["bento", "bento box", "bento boxes", "frosted", "aurora", "brutalist"]);
    const DEFAULT_ACCENT = new Set(["glassmorphism", "liquid-glass", "neumorphism", "claymorphism", "skeuomorphism"]);
    const styles = [];
    for (const f of readdirSync(sDir).filter((x) => x.endsWith(".json")).sort()) {
      const x = read(join(sDir, f));
      const missing = ["id", "name", "summary", "promptKeywords", "recipe", "intensity", "color"].filter((k) => !x[k]);
      if (missing.length || !str(x.recipe?.css)) { warn(`style ${f}: missing ${missing.join(", ") || "recipe.css"} — skipped`); continue; }
      const words = [...new Set([str(x.id).replace(/-/g, " "), str(x.name).toLowerCase(), ...lc(x.promptKeywords), ...lc(x.aliases)])];
      styles.push({
        id: str(x.id), name: str(x.name), summary: str(x.summary), era: str(x.era),
        keywords: words, triggers: words.filter((w) => EXPLICIT.test(w) && !w.includes("(") && !AMBIGUOUS.has(w)),
        fitsNiches: normNiches(x.fitsNiches, `style ${x.id}`), avoidNiches: normNiches(x.avoidNiches, `style ${x.id}`), fitsVibes: lc(x.fitsVibes),
        defaultIntensity: DEFAULT_ACCENT.has(str(x.id)) ? "accent" : "full",
        intensity: { accent: str(x.intensity.accent), full: str(x.intensity.full) },
        recipe: { tokens: x.recipe.tokens ?? {}, css: str(x.recipe.css), rules: arr(x.recipe.rules).map(str) },
        color: { light: str(x.color.light), dark: str(x.color.dark), principles: arr(x.color.principles).map(str), hueCount: str(x.color.hueCount), avoid: arr(x.color.avoid).map(str) },
        typography: arr(x.typography).map(str), components: arr(x.components).map(str), motion: arr(x.motion).map(str),
        accessibility: arr(x.accessibility).map(str), performance: arr(x.performance).map(str), browserSupport: str(x.browserSupport),
        combinesWith: lc(x.combinesWith), clashesWith: lc(x.clashesWith), sloppyVersion: arr(x.sloppyVersion).map(str),
        references: arr(x.references).filter((r) => r?.name).map((r) => ({ name: str(r.name), url: str(r.url), verified: !!r.verified, notes: str(r.notes) })),
      });
      if (!styles.at(-1).triggers.length && x.id !== "minimalism") warn(`style ${x.id}: no explicit trigger words`);
    }
    const ids = new Set(styles.map((s) => s.id));
    for (const s of styles) for (const k of ["combinesWith", "clashesWith"]) s[k] = s[k].filter((id) => ids.has(id) || (warn(`style ${s.id}: unknown ${k} ${id}`), false));
    out("styles/styles.json", styles);
    styleCount = styles.length;
  }
}

// ---------- copy (phase 3 research) ----------
let copyCount = 0;
{
  const cDir = join(RES, "copy");
  if (existsSync(join(cDir, "tells.json")) && existsSync(join(cDir, "patterns.json"))) {
    const T = read(join(cDir, "tells.json"));
    const P = read(join(cDir, "patterns.json"));
    const tells = arr(T.tells).filter((t) => t?.id && t?.fix).map((t) => ({
      id: str(t.id), name: str(t.name), description: str(t.description), detection: str(t.detection), fix: str(t.fix), verdict: str(t.verdict),
      realShare: Number(t.real?.pageShare ?? 0), aiShare: Number(t.ai?.pageShare ?? 0),
      examples: arr(t.ai?.examples).map(str).slice(0, 3),
    }));
    const patterns = arr(P.patterns ?? P).filter((x) => x?.id && x?.template).map((x) => ({
      id: str(x.id), description: str(x.description), niches: normNiches(x.niches?.map((n) => (n === "all" ? "general" : n)), `copy pattern ${x.id}`), seenOn: arr(x.seenOn).map((s) => (typeof s === "string" ? s : str(s.site ?? s.name))).filter(Boolean), template: str(x.template), avoids: str(x.avoids),
    }));
    out("copy/copy.json", { composite: { tells: arr(T.compositeLinter?.tellsUsed).map(str), threshold: Number(T.compositeLinter?.threshold ?? 3) }, measured: T.aggregateComparison ?? {}, tells, patterns });
    copyCount = tells.length + patterns.length;
  }
}

// ---------- design-md calibration (round 3 study set) ----------
// Distributions measured across real sites' DESIGN.md files. Shares ("51% (38)") become fractions.
let calSites = 0;
{
  const cp = join(RES, "design-md/systems.json");
  if (existsSync(cp)) {
    const C = read(cp);
    const frac = (o) => Object.fromEntries(Object.entries(o ?? {}).map(([k, v]) => [k, Number(String(v).match(/^([\d.]+)%/)?.[1] ?? 0) / 100]).filter(([, v]) => v > 0));
    const curves = arr(C.typography?.sizeCurves).map((c) => ({ size: str(c.size), n: Number(c.n), lineHeight: Number(c.lineHeight?.median), trackingEm: Number(c.trackingEm?.median) })).filter((c) => c.lineHeight > 0);
    if (curves.length < 4) warn("design-md: fewer than 4 size curves");
    const cats = Object.fromEntries(Object.entries(C.byCategory ?? {}).map(([k, v]) => [k, { sites: Number(v.sites), buttonShape: frac(v.buttonShape), elevation: frac(v.elevation), cardRadius: v.cardRadius ?? null, displaySize: v.displaySize ?? null }]));
    out("calibration/design-md.json", {
      about: str(C.about),
      source: C.source ?? {},
      findings: arr(C.findings).map(str),
      sizeCurves: curves,
      typography: { scaleRatio: C.typography?.scaleRatio ?? null, displaySizePx: C.typography?.displaySizePx ?? null, displayWeight: frac(C.typography?.displayWeight), distinctHeadingWeights: frac(C.typography?.distinctHeadingWeights), familyCount: frac(C.typography?.familyCount) },
      shape: { buttonShape: frac(C.shape?.buttonShape), buttonRadiusPx: C.shape?.buttonRadiusPx ?? null, cardRadiusPx: C.shape?.cardRadiusPx ?? null, inputRadiusPx: C.shape?.inputRadiusPx ?? null, cardVsButtonRadius: frac(C.shape?.cardVsButtonRadius) },
      components: { buttonHeightPx: C.components?.buttonHeightPx ?? null, buttonPadXPx: C.components?.buttonPadXPx ?? null, inputHeightPx: C.components?.inputHeightPx ?? null },
      spacing: { base: frac(C.spacing?.base), maxStepPx: C.spacing?.maxStepPx ?? null },
      elevation: frac(C.elevation?.strategy),
      responsive: { breakpointsPx: frac(C.responsive?.breakpointsPx), touchTargetPx: C.responsive?.touchTargetPx ?? null },
      byCategory: cats,
    });
    calSites = Number(C.source?.sites ?? 0);
  }
}

console.log(`library: ${niches.length} niches, ${fontCount} fonts, ${pairCount} pairings, ${patCount} layout patterns, ${sysCount} webflow systems, ${motionCount} motion patterns, ${styleCount} visual styles, ${copyCount} copy tells+patterns, ${calSites} calibration sites`);
if (report.length) console.log(`\n${report.length} notes:\n- ${report.join("\n- ")}`);
// Structural failures (no niches / no fonts) fail the import.
if (!niches.length || !fontCount) {
  console.error("import failed: library would be empty");
  process.exit(1);
}
