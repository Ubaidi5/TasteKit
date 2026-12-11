// Builds the GitHub Pages site: every top-level folder with an index.html is a site, copied as-is,
// plus an index page that presents them all as full-page previews, with each site's real fonts and colours.
//   node scripts/build-gallery.mjs [outDir=_site]
// Adding a new site = adding a folder with an index.html. Nothing else to register.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "./shell.mjs";
import { LABS, PLAYGROUND, siteDirs } from "./sites.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, process.argv[2] ?? "_site");
const meta = (html, re) => (html.match(re)?.[1] ?? "").replace(/\s+/g, " ").trim();
const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];

/** Fonts the site loads (Google Fonts + Fontshare), in order. */
function fontsOf(html) {
  const out = [];
  for (const m of html.matchAll(/fonts\.googleapis\.com\/css2?\?([^"'\s>]+)/g))
    for (const f of m[1].replace(/&amp;/g, "&").split("&").filter((p) => p.startsWith("family="))) out.push(decodeURIComponent(f.slice(7).split(":")[0]).replace(/\+/g, " "));
  for (const m of html.matchAll(/api\.fontshare\.com\/v2\/css\?([^"'\s>]+)/g))
    for (const f of m[1].replace(/&amp;/g, "&").split("&").filter((p) => /^f(?:\[\]|%5B%5D)=/.test(p))) {
      const id = decodeURIComponent(f.split("=")[1]).split("@")[0];
      out.push(id.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "));
    }
  return [...new Set(out)].slice(0, 3);
}
const fontLinks = (html) => [...html.matchAll(/<link[^>]+href=["']([^"']*(?:fonts\.googleapis\.com\/css2?|api\.fontshare\.com\/v2\/css)[^"']*)["']/g)].map((m) => m[1].replace(/&amp;/g, "&"));

/** The site's colour tokens from :root, distinct, in the order the site declares them. */
function paletteOf(html) {
  const root = [...html.matchAll(/:root\s*\{([^}]*)\}/g)].map((m) => m[1]).join(";");
  const seen = [];
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const near = (a, b) => { const [x, y] = [rgb(a), rgb(b)]; return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 28; };
  for (const m of root.matchAll(/--[\w-]+\s*:\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\b/gi)) {
    let h = m[1].toLowerCase();
    if (h.length === 4) h = "#" + [...h.slice(1)].map((c) => c + c).join("");
    if (!seen.some((s) => near(s, h))) seen.push(h);
  }
  return seen.slice(0, 6);
}

const sites = siteDirs(ROOT)
  .map((d) => {
    const html = readFileSync(join(ROOT, d, "index.html"), "utf8");
    const title = meta(html, /<title>([^<]*)<\/title>/i) || d;
    const [name, ...rest] = title.split(/\s+[·—–|]\s+|,\s+/);
    return {
      dir: d, title, name: name.trim(), line: rest.join(", ").trim(),
      older: readdirSync(join(ROOT, d)).filter((f) => /^index-.*\.html$/.test(f)).sort(),
      fonts: fontsOf(html), links: fontLinks(html), palette: paletteOf(html), lab: LABS[d] ?? 0,
    };
  });
// The Brief Playground is a page of the site, not a piece of work: it gets its own band, under the intro.
const work = sites.filter((s) => !s.lab && s.dir !== PLAYGROUND);
const playground = sites.some((s) => s.dir === PLAYGROUND);
const { EXAMPLES } = playground ? await import(pathToFileURL(join(ROOT, "tastekit-mcp/scripts/playground-page.mjs")).href) : { EXAMPLES: [] };
const labs = sites.filter((s) => s.lab).sort((a, b) => a.lab - b.lab);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const s of sites) cpSync(join(ROOT, s.dir), join(OUT, s.dir), { recursive: true });
// Still previews of the site cards, taken by scripts/build-previews.mjs.
const PREVIEWS = join(ROOT, "previews");
if (existsSync(PREVIEWS)) cpSync(PREVIEWS, join(OUT, "previews"), { recursive: true });
writeFileSync(join(OUT, ".nojekyll"), "");

// Counts for the intro, read from the engine when it is built.
let heroCount = 0, familyCount = 0, momentCount = 0, footerCount = 0, footerFamilyCount = 0, featureCount = 0, featureFamilyCount = 0, testiCount = 0, testiFamilyCount = 0, procCount = 0, procFamilyCount = 0, priceCount = 0, priceFamilyCount = 0, statCount = 0, statFamilyCount = 0, faqCount = 0, faqFamilyCount = 0, navCount = 0, navFamilyCount = 0, teamCount = 0, teamFamilyCount = 0, workCount = 0, workFamilyCount = 0, contactCount = 0, contactFamilyCount = 0, storyCount = 0, storyFamilyCount = 0, bgCount = 0, bgFamilyCount = 0;
try {
  const h = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/heroes.js")).href);
  heroCount = h.HEROES.length; familyCount = h.HERO_FAMILIES.length;
  momentCount = (await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/moments.js")).href)).MOMENTS.length;
  const f = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/footers.js")).href);
  footerCount = f.FOOTERS.length; footerFamilyCount = f.FOOTER_FAMILIES.length;
  const x = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/features.js")).href);
  featureCount = x.FEATURES.length; featureFamilyCount = x.FEATURE_FAMILIES.length;
  const t = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/testimonials.js")).href);
  testiCount = t.TESTIMONIALS.length; testiFamilyCount = t.TESTIMONIAL_FAMILIES.length;
  const pr = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/process.js")).href);
  procCount = pr.PROCESS_RECIPES.length; procFamilyCount = pr.PROCESS_FAMILIES.length;
  const pc = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/pricing.js")).href);
  priceCount = pc.PRICING_RECIPES.length; priceFamilyCount = pc.PRICING_FAMILIES.length;
  const sc = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/stats.js")).href);
  statCount = sc.STATS_RECIPES.length; statFamilyCount = sc.STATS_FAMILIES.length;
  const fq = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/faq.js")).href);
  faqCount = fq.FAQ_RECIPES.length; faqFamilyCount = fq.FAQ_FAMILIES.length;
  const ct = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/contact.js")).href);
  contactCount = ct.CONTACT_RECIPES.length; contactFamilyCount = ct.CONTACT_FAMILIES.length;
  const st = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/stories.js")).href);
  storyCount = st.STORY_RECIPES.length; storyFamilyCount = st.STORY_FAMILIES.length;
  const bk = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/backgrounds.js")).href);
  bgCount = bk.BG_RECIPES.length; bgFamilyCount = bk.BG_FAMILIES.length;
  const nv = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/nav.js")).href);
  navCount = nv.NAV_RECIPES.length; navFamilyCount = nv.NAV_FAMILIES.length;
  const tm = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/team.js")).href);
  teamCount = tm.TEAM_RECIPES.length; teamFamilyCount = tm.TEAM_FAMILIES.length;
  const wk = await import(pathToFileURL(join(ROOT, "tastekit-mcp/skills/tastekit-design/engine/data/work.js")).href);
  workCount = wk.WORK_RECIPES.length; workFamilyCount = wk.WORK_FAMILIES.length;
} catch { /* engine not built here: the labs still link */ }
const nicheCount = existsSync(join(ROOT, "tastekit-mcp/library/niches")) ? readdirSync(join(ROOT, "tastekit-mcp/library/niches")).length : 26;

const pad = (n) => String(n).padStart(2, "0");
const allFontLinks = [...new Set(work.flatMap((s) => s.links))];

// A site with a still preview (previews/<dir>.jpg) shows it; anything else (a new site or lab) runs live in a lazy iframe.
const shot = (s) => existsSync(join(PREVIEWS, `${s.dir}.jpg`))
  ? `<img src="previews/${s.dir}.jpg" width="1440" height="3200" loading="lazy" decoding="async" alt="">`
  : `<iframe data-src="${s.dir}/index.html" title="${esc(s.name)}, live preview" scrolling="no" tabindex="-1" aria-hidden="true" sandbox="allow-scripts allow-same-origin"></iframe>`;
const frame = (s, cls = "") => `<a class="frame rv-clip ${cls}" href="${s.dir}/index.html" aria-label="Open ${esc(s.name)}">
      <span class="frame-bar mono"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="url">tastekit / ${esc(s.dir)}</span><span class="frame-go" aria-hidden="true">Open ↗</span></span>
      <span class="shot">${shot(s)}</span>
    </a>`;

const card = (s, i) => `<li class="work${i % 3 === 0 ? " work--wide" : ""}">
    ${frame(s)}
    <div class="work-meta rv">
      <p class="work-n mono">${pad(i + 1)} <span>/ ${pad(work.length)}</span></p>
      <h3 class="work-name"><a class="u" href="${s.dir}/index.html">${esc(s.name)}</a></h3>
      ${s.line ? `<p class="work-line">${esc(s.line)}</p>` : ""}
      <dl class="specs">
        ${s.fonts.length ? `<div><dt class="mono">Type</dt><dd>${s.fonts.map((f) => `<span class="font" style="font-family:'${esc(f)}', var(--sans)">${esc(f)}</span>`).join('<span class="sep" aria-hidden="true">/</span>')}</dd></div>` : ""}
        ${s.palette.length ? `<div><dt class="mono">Colour</dt><dd class="sw">${s.palette.map((c) => `<span class="swatch" style="--c:${c}" title="${c}"></span>`).join("")}<span class="mono hex">${s.palette.join(" ")}</span></dd></div>` : ""}
        ${s.older.length ? `<div><dt class="mono">Earlier</dt><dd>${s.older.map((f) => `<a class="u" href="${s.dir}/${f}">${esc(f.replace(/^index-|\.html$/g, ""))}</a>`).join(", ")}</dd></div>` : ""}
      </dl>
    </div>
  </li>`;

const LAB_COPY = {
  "nav-lab": () => ["Nav Lab", `${navCount || "Every"} header recipes in ${navFamilyCount || 8} families, on desktop over a bit of the hero and on a phone with the menu closed and open: one bar done right, floating and over the photo, the facts in the bar, mega menus, the menu as a moment, vertical navigation, search first and menus for the thumb, each with a menu that works for keyboard and screen readers.`],
  "hero-lab": () => ["Hero Lab", `${heroCount || "Every"} hero recipes in ${familyCount || 14} families, each rendered live: what sits in front of what, how the type is tuned to the image, and the small objects around the headline.`],
  "motion-stories-lab": () => ["Motion Stories Lab", `${storyCount || "Every"} scroll-driven product stories in ${storyFamilyCount || 8} families, each a working demo on desktop and on a phone: ingredients into the bowl, a burger built layer by layer, a can turning through its flavours, a film scrubbed on a canvas, a villa walked room by room, with the asset prompts to make them.`],
  "backgrounds-lab": () => ["Backgrounds Lab", `${bgCount || "Every"} surfaces in ${bgFamilyCount || 8} families, each running live in the brand's own tokens: paper grain and halftone, quiet gradients and a sky that follows the clock, dot grids and contours, light and glow, a liquid gradient and silk on the GPU, stars, dither and ASCII, photo and film with their scrim, frosted glass and terrazzo, each with its contrast ratio, its frame budget and its still frame.`],
  "stats-lab": () => ["Stats Lab", `${statCount || "Every"} stats recipes in ${statFamilyCount || 8} families, on desktop and on a phone: ruled numerals, one number set huge, was and now, a growth line, where the money goes, a line of years, a map, a status board and scores with their source, each honest about where its numbers come from and rebuilt for a thumb.`],
  "gallery-lab": () => ["Gallery Lab", `${workCount || "Every"} work and gallery recipes in ${workFamilyCount || 8} families, on desktop and on a phone: project rows with a preview, case cards with the client's own figures, filterable grids and masonry, contained sideways strips, listings and collections with real prices, before and after with consent, dishes, a map of projects and a logo wall, each honest about whose work it is and rebuilt for a thumb.`],
  "features-lab": () => ["Features Lab", `${featureCount || "Every"} features recipes in ${featureFamilyCount || 7} families, on desktop and on a phone: what proves each feature (a crop of the product, a photo, a number), how the list is laid out, and how it rebuilds for a thumb.`],
  "how-it-works-lab": () => ["How It Works Lab", `${procCount || "Every"} how-it-works recipes in ${procFamilyCount || 7} families, on desktop and on a phone: numbers set large, a line to follow, the product at each step, the clock and the calendar, diagrams, photos and trackers, each rebuilt for a thumb.`],
  "team-lab": () => ["Team Lab", `${teamCount || "Every"} team recipes in ${teamFamilyCount || 7} families, on desktop and on a phone: portraits whose bios open in a sheet, doctors and lawyers with their real credentials, a founder's letter, one group photo with every name, the chef at work, the years of a family business, a roster with no faces at all, backers and open roles, each honest about who is real and rebuilt for a thumb.`],
  "pricing-lab": () => ["Pricing Lab", `${priceCount || "Every"} pricing recipes in ${priceFamilyCount || 7} families, on desktop and on a phone: the unit as the headline, a slider or a quote, a price list like a menu, a size grid, packages you can picture, one price set large, passes and tickets, each rebuilt for a thumb.`],
  "testimonials-lab": () => ["Testimonials Lab", `${testiCount || "Every"} testimonials recipes in ${testiFamilyCount || 8} families, on desktop and on a phone: one quote set huge, walls of many, results, faces and videos, letters and scores with their source, each rebuilt for a thumb.`],
  "faq-lab": () => ["FAQ Lab", `${faqCount || "Every"} FAQ recipes in ${faqFamilyCount || 8} families, on desktop and on a phone: a ruled accordion, answers left open, topics, search first, answers from a named person, doubts under the prices, a checklist for the visit and a policy table, each with a disclosure that works for keyboard and screen readers and rebuilt for a thumb.`],
  "contact-lab": () => ["Contact Lab", `${contactCount || "Every"} contact and booking recipes in ${contactFamilyCount || 8} families, on desktop and on a phone: honest forms, WhatsApp first, slot pickers, reservations, listing enquiries, branch finders, RSVPs and donations, using only the channels the business has.`],
  "footer-lab": () => ["Footer Lab", `${footerCount || "Every"} footer recipes in ${footerFamilyCount || 8} families, on desktop and on a phone: what the page asks for last, how the links are grouped, and how it all rebuilds for a thumb.`],
  "moments-lab": () => ["Moments Lab", `${momentCount || "Every"} signature scroll moments, running on the exact code the engine hands to the builder: the photo stack, the layered rise, counter-scrolling columns and more.`],
};
const labCard = (s) => {
  const [name, text] = (LAB_COPY[s.dir] ?? LAB_COPY["moments-lab"])();
  return `<article class="lab">
    <div class="lab-copy rv">
      <p class="mono lab-k">Lab</p>
      <h3 class="lab-name">${name}</h3>
      <p class="lab-text">${text}</p>
      <a class="lab-go u" href="${s.dir}/index.html">Enter the lab&nbsp;→</a>
    </div>
    ${frame(s, "frame--night")}
  </article>`;
};

writeFileSync(join(OUT, "index.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TasteKit · Index of work</title>
<meta name="description" content="Every site designed with TasteKit, shown full page with its real fonts and colours, plus the Nav Lab, Hero Lab, Motion Stories Lab, Backgrounds Lab, Stats Lab, Gallery Lab, Features Lab, How It Works Lab, Team Lab, Pricing Lab, Testimonials Lab, FAQ Lab, Contact Lab, Footer Lab and Moments Lab.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS_HREF}">
${allFontLinks.map((h) => `<link rel="stylesheet" href="${esc(h)}" media="print" onload="this.media='all'">`).join("\n")}
<style>
${SHELL_CSS}
.intro { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0 24px; padding: clamp(48px, 9vh, 120px) var(--gutter) clamp(56px, 9vh, 110px); }
.intro-k { grid-column: 1 / -1; display: flex; justify-content: space-between; color: var(--muted); padding-bottom: 22px; margin: 0 0 clamp(32px, 6vh, 72px); border-bottom: 1px solid var(--rule); }
.intro h1 { grid-column: 1 / span 9; margin: 0; font: 400 clamp(50px, 8.2vw, 144px)/.92 var(--serif); letter-spacing: -.035em; }
.intro h1 span, .intro h1 em { display: block; }
.intro h1 em { color: var(--muted); }
.intro-side { grid-column: 10 / -1; align-self: end; padding-bottom: .5em; }
.intro-side p { margin: 0; color: var(--ink-2); max-width: 34ch; }
.counts { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: clamp(56px, 9vh, 110px); border-top: 1px solid var(--rule); }
.counts div { padding: 22px 24px 0 0; border-right: 1px solid var(--rule); }
.counts div + div { padding-left: 24px; }
.counts div:last-child { border-right: 0; }
.counts b { display: block; font: 400 clamp(46px, 5.6vw, 88px)/1 var(--serif); letter-spacing: -.03em; margin-bottom: 8px; }
.counts span { color: var(--muted); }
@media (max-width: 860px) {
  .intro h1, .intro-side { grid-column: 1 / -1; }
  .intro-side { padding-top: 28px; }
  .counts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .counts div:nth-child(2) { border-right: 0; }
  .counts div:nth-child(3) { padding-left: 0; }
  .counts div:nth-child(n+3) { margin-top: 24px; border-top: 1px solid var(--rule); }
}

.frame { display: block; border-radius: 12px; overflow: hidden; background: var(--paper-2); box-shadow: 0 0 0 1px var(--rule), 0 30px 60px -40px rgba(21, 19, 15, .45); transition: box-shadow .6s var(--ease), transform .8s var(--ease), clip-path 1.3s var(--ease); }
.frame:hover { transform: translateY(-4px); box-shadow: 0 0 0 1px var(--rule-strong), 0 50px 80px -46px rgba(21, 19, 15, .55); }
.frame-bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 14px; height: 36px; padding: 0 14px; background: var(--paper); border-bottom: 1px solid var(--rule); color: var(--muted); }
.dots { display: flex; gap: 6px; } .dots i { width: 8px; height: 8px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--rule-strong); }
.url { text-transform: none; letter-spacing: .02em; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.frame-go { justify-self: end; color: var(--ink); opacity: 0; transform: translateX(-6px); transition: opacity .4s var(--ease), transform .4s var(--ease); }
.frame:hover .frame-go, .frame:focus-visible .frame-go { opacity: 1; transform: none; }
.shot { display: block; position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: var(--paper-2); }
.shot img { position: absolute; top: 0; left: 0; width: 100%; height: auto; max-width: none; background: #fff; }
.shot iframe { position: absolute; top: 0; left: 0; width: 1440px; height: 3200px; border: 0; transform-origin: 0 0; pointer-events: none; background: #fff; }
.frame--night { background: var(--night-2); box-shadow: 0 0 0 1px var(--night-rule), 0 40px 80px -40px rgba(0, 0, 0, .8); }
.frame--night .frame-bar { background: var(--night-2); border-color: var(--night-rule); color: var(--night-muted); }
.frame--night .dots i { box-shadow: inset 0 0 0 1px var(--night-rule); }
.frame--night .frame-go { color: var(--paper); }

.try-band { padding: 0 var(--gutter) clamp(72px, 10vw, 140px); }
.try-in { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 28px 24px; padding-top: clamp(40px, 5vw, 72px); border-top: 1px solid var(--ink); }
.try-in > .mono { grid-column: 1 / span 3; color: var(--accent); margin: 0; padding-top: 1.1em; }
.try-in h2 { grid-column: 4 / span 9; margin: 0; font: 400 clamp(40px, 5.2vw, 84px)/.98 var(--serif); letter-spacing: -.03em; }
.try-in h2 em { color: var(--muted); }
.try-form { grid-column: 4 / -1; }
.try-form label { display: block; color: var(--muted); margin-bottom: 12px; }
.try-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; border: 1px solid var(--ink); border-radius: 18px; background: var(--paper); }
.try-row:focus-within { box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent); }
.try-row input { min-width: 0; border: 0; background: transparent; color: var(--ink); font: 400 clamp(22px, 2.4vw, 34px)/1.2 var(--serif); padding: 16px 20px 16px 24px; min-height: 68px; border-radius: 18px 0 0 18px; }
.try-row input:focus { outline: none; }
.try-row button { margin: 8px; padding: 0 24px; min-height: 52px; border: 0; border-radius: 12px; background: var(--ink); color: var(--paper); font-weight: 500; font-size: 16px; cursor: pointer; transition: background .3s var(--ease); }
.try-row button:hover { background: var(--accent); }
.try-chips { list-style: none; margin: 18px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px 22px; }
.try-chips a { display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; }
.try-chips a span { color: var(--muted); font: 500 10px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; margin-right: 8px; }
@media (max-width: 860px) { .try-in > .mono, .try-in h2, .try-form { grid-column: 1 / -1; } .try-row { grid-template-columns: minmax(0, 1fr); } .try-row input { border-radius: 18px 18px 0 0; } }

.labs { background: var(--night); color: var(--paper); padding: clamp(72px, 11vw, 150px) var(--gutter) clamp(40px, 6vw, 80px); }
.sec-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; align-items: end; margin-bottom: clamp(40px, 6vw, 80px); }
.sec-head .mono { grid-column: 1 / span 3; color: var(--muted); align-self: start; margin: 0; padding-top: 1.1em; }
.sec-head h2 { grid-column: 4 / span 6; margin: 0; font: 400 clamp(40px, 5.2vw, 84px)/.98 var(--serif); letter-spacing: -.03em; }
.sec-head h2 em { display: block; color: var(--muted); }
.sec-head p:last-child { grid-column: 10 / -1; margin: 0; color: var(--muted); max-width: 30ch; }
.labs .sec-head .mono, .labs .sec-head p:last-child, .labs .sec-head h2 em { color: var(--night-muted); }
.lab { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; align-items: center; padding-block: clamp(36px, 5vw, 72px); border-top: 1px solid var(--night-rule); }
.lab-copy { grid-column: 1 / span 4; }
.lab .frame { grid-column: 5 / -1; }
.lab:nth-of-type(even) .lab-copy { grid-column: 9 / -1; order: 2; }
.lab:nth-of-type(even) .frame { grid-column: 1 / span 8; }
.lab-k { color: var(--accent); margin: 0 0 18px; }
.lab-name { font: 400 clamp(42px, 4.8vw, 76px)/1 var(--serif); letter-spacing: -.03em; margin: 0 0 18px; }
.lab-text { color: var(--night-muted); margin: 0 0 26px; max-width: 36ch; }
.lab-go { font-weight: 500; display: inline-block; padding-block: 10px; }
@media (max-width: 860px) {
  .lab-copy, .lab .frame, .lab:nth-of-type(even) .lab-copy, .lab:nth-of-type(even) .frame { grid-column: 1 / -1; order: 0; }
  .sec-head .mono, .sec-head h2, .sec-head p:last-child { grid-column: 1 / -1; }
}

.work-sec { padding: clamp(80px, 12vw, 160px) var(--gutter); }
.works { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(64px, 8vw, 120px) clamp(24px, 3vw, 48px); }
.work { display: grid; gap: 26px; align-content: start; min-width: 0; }
.work--wide { grid-column: 1 / -1; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; align-items: end; }
.work--wide .frame { grid-column: 1 / span 8; }
.work--wide .work-meta { grid-column: 9 / -1; }
.work-n { color: var(--muted); margin: 0 0 14px; } .work-n span { opacity: .55; }
.work-name { font: 400 clamp(36px, 3.6vw, 58px)/1 var(--serif); letter-spacing: -.025em; margin: 0; }
.work-line { color: var(--ink-2); margin: 12px 0 0; max-width: 42ch; }
.specs { margin: 24px 0 0; border-top: 1px solid var(--rule); }
.specs div { display: grid; grid-template-columns: 78px minmax(0, 1fr); gap: 12px; align-items: center; min-height: 46px; padding: 8px 0; border-bottom: 1px solid var(--rule); }
.specs dt { color: var(--muted); } .specs dd { margin: 0; font-size: 15px; min-width: 0; overflow-wrap: anywhere; }
.specs dd a { position: relative; } .specs dd a::after { content: ""; position: absolute; inset: -12px -2px; }
.font { font-size: 18px; } .sep { color: var(--muted); margin: 0 9px; }
.sw { display: flex; align-items: center; min-width: 0; }
.swatch { flex: none; width: 22px; height: 22px; border-radius: 50%; background: var(--c); box-shadow: inset 0 0 0 1px rgba(21, 19, 15, .16), 0 0 0 2px var(--paper); margin-right: -5px; transition: margin .5s var(--ease); }
.work:hover .swatch, .work:focus-within .swatch { margin-right: 4px; }
.hex { margin-left: 18px; color: var(--muted); text-transform: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
@media (max-width: 860px) { .works { grid-template-columns: minmax(0, 1fr); } .work--wide { grid-template-columns: minmax(0, 1fr); } .work--wide .frame, .work--wide .work-meta { grid-column: 1 / -1; } }
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("work")}
<main id="main">
  <section class="intro" aria-labelledby="intro-title">
    <p class="intro-k mono rv"><span>Index of work</span><span>${new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span></p>
    <h1 id="intro-title" class="rv"><span>${WORDS[work.length] ?? work.length} websites,</span><span>each designed</span><em>from a single sentence.</em></h1>
    <div class="intro-side rv" style="--d:.15s"><p>TasteKit reads a one-line brief, studies the niche, and decides the type, colour, layout, hero and motion. Every page below is the real site, captured full length; open one to see it running live.</p></div>
    <div class="counts rv" style="--d:.25s">
      <div><b>${pad(work.length)}</b><span class="mono">Live sites</span></div>
      <div><b>${heroCount || "—"}</b><span class="mono">Hero recipes</span></div>
      <div><b>${pad(momentCount || 8)}</b><span class="mono">Scroll moments</span></div>
      <div><b>${nicheCount}</b><span class="mono">Niches researched</span></div>
    </div>
  </section>
${playground ? `
  <section class="try-band" aria-labelledby="try-title">
    <div class="try-in">
      <p class="mono rv">Brief Playground</p>
      <h2 id="try-title" class="rv">Type one line, <em>watch it decide.</em></h2>
      <form class="try-form rv" action="${PLAYGROUND}/index.html" method="get">
        <label class="mono" for="try-q">Your brief: the engine runs in your browser and shows every pick, with its reasons</label>
        <div class="try-row"><input id="try-q" name="q" type="text" autocomplete="off" maxlength="300" placeholder="${esc(EXAMPLES[0]?.[1] ?? "")}" required><button type="submit">Decide →</button></div>
        <ul class="try-chips" aria-label="Example briefs">${EXAMPLES.slice(0, 6).map(([tag, q]) => `<li><a class="u" href="${PLAYGROUND}/index.html?q=${encodeURIComponent(q)}"><span>${esc(tag)}</span>${esc(q)}</a></li>`).join("")}</ul>
      </form>
    </div>
  </section>` : ""}
${labs.length ? `
  <section class="labs" aria-labelledby="labs-title">
    <div class="sec-head"><p class="mono rv">Laboratory</p><h2 id="labs-title" class="rv">The parts, <em>taken apart.</em></h2><p class="rv">${WORDS[labs.length] ?? labs.length} working rooms where every header and its phone menu, every hero, every scroll-driven product story, every stats section, every work and gallery section, every features section, every how-it-works section, every team section, every pricing section, every testimonials section, every FAQ, every contact and booking section, every footer and every scroll moment can be seen on its own before it goes into a site.</p></div>
    ${labs.map(labCard).join("\n    ")}
  </section>` : ""}

  <section class="work-sec" id="work" aria-labelledby="work-title">
    <div class="sec-head"><p class="mono rv">Work · ${pad(work.length)}</p><h2 id="work-title" class="rv">Selected sites, <em>shown in full.</em></h2><p class="rv">Hover a preview to scroll through the page, open it for the live site. Fonts and colours are read from each site's own code.</p></div>
    <ol class="works">
${work.map(card).join("\n")}
    </ol>
  </section>
</main>
${foot(".", "work")}
<script>
${SHELL_JS}
// Previews: a still image of the 1440px page fitted to the frame, or a live iframe loaded when near and scaled to fit.
// On hover, either one travels down the page.
(() => {
  const shots = [...document.querySelectorAll('.shot')];
  const H = 3200;
  const base = (s) => (s.firstElementChild.tagName === 'IFRAME' ? 'scale(' + s._k + ')' : '');
  const fit = (s) => { s._k = s.clientWidth / 1440; s.firstElementChild.style.transform = base(s); };
  const load = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const f = e.target.querySelector('iframe'); if (!f.src) f.src = f.dataset.src; load.unobserve(e.target); }), { rootMargin: '700px 0px' });
  shots.forEach((s) => { fit(s); if (s.querySelector('iframe')) load.observe(s); });
  addEventListener('resize', () => shots.forEach(fit));
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.frame').forEach((a) => {
    const s = a.querySelector('.shot'), m = s.firstElementChild;
    a.addEventListener('mouseenter', () => { if (still.matches) return; const travel = H * s._k - s.clientHeight; m.style.transition = 'transform 9s cubic-bezier(.45,0,.3,1)'; m.style.transform = 'translate3d(0,' + (-travel) + 'px,0) ' + base(s); });
    a.addEventListener('mouseleave', () => { m.style.transition = 'transform 1s cubic-bezier(.22,1,.36,1)'; m.style.transform = base(s); });
  });
})();
</script>
</body>
</html>
`);
console.log(`gallery: ${work.length} sites + ${labs.length} labs → ${OUT}`);
