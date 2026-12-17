// Builds ../backgrounds-lab/index.html: every background recipe in the catalog running live and full-bleed, in the
// recipe's own HTML, CSS and JS (scripts/bg-demo.mjs only swaps the photo and film placeholders for sample media).
// A palette switcher recolours every tile from five real directions' tokens, "text on top" shows copy over each
// surface with the contrast ratio the engine checked for that palette, a reduced-motion toggle shows each still
// frame, and living tiles report their frame rate and cost. Tiles start only near the screen, pause when they leave
// it or the tab hides, and at most two WebGL contexts run at once (the shared runtime's cap). The dialog runs one
// background in a real page at desktop and phone size. Data comes from dist/, so the lab matches what the engine hands
// to the builder. CSS prefix: bk- (plus the shared hl- lab chrome and the catalog's own bg- classes).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { BG_FAMILIES as FAMILIES, BG_PHONE_RULES as PHONE_RULES, BG_PLACEMENTS as PLACEMENTS, BG_RECIPES as RECIPES, BG_RULES as RULES } from "../dist/data/backgrounds.js";
import { DIRECTIONS } from "../dist/data/directions.js";
import { composeDNA } from "../dist/lib/compose.js";
import { checkContrast, paletteVars } from "../dist/lib/backgrounds.js";
import { BG_BASE, BG_DOC_SRC, BG_RUNTIME, CONTENT_SLOT, DEMO_MEDIA, DEMO_PARTS } from "./bg-demo.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../backgrounds-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 23: "Twenty-three", 24: "Twenty-four" };
const nice = (s) => s.replace(/-/g, " ");
const code = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

// Five palettes, each the engine's own answer for a real brief in a real direction.
const PALETTES = [
  ["quiet-luxury", "Noor, a fine jewellery atelier"],
  ["warm-organic", "GoofyJin, an organic coffee shop"],
  ["soft-product", "Ledgerly, B2B accounting software"],
  ["dev-noir", "Pipeline, CI for monorepos (a developer tool)"],
  ["retro-future", "Neon Mela, a music festival"],
].map(([dir, product]) => {
  const d = DIRECTIONS.find((x) => x.id === dir);
  if (!d) throw new Error(`no direction ${dir}`);
  const dna = composeDNA({ product }, d, 0);
  const theme = d.defaultTheme === "dark" ? "dark" : "light";
  return { id: dir, name: d.name, product, mood: dna.color.mood.name, theme, vars: paletteVars(dna.color, theme) };
});

// The worst checked ratio of each recipe in each palette (the engine's own check: every stop, scrim composited).
const ratios = (r) => Object.fromEntries(PALETTES.map((p) => {
  let worst = { ratio: Infinity, label: "" };
  for (const c of r.checks) { const w = checkContrast(c, p.vars); if (w.ratio < worst.ratio) worst = { ratio: w.ratio, label: c.label }; }
  return [p.id, [Math.round(worst.ratio * 10) / 10, worst.label]];
}));
const allRatios = RECIPES.flatMap((r) => Object.values(ratios(r)).map((x) => x[0]));
const minRatio = Math.min(...allRatios);
if (minRatio < 4.5) throw new Error(`a background fails AA in a lab palette: ${minRatio}`);

const KIND = { static: "Still", reactive: "Answers the pointer", living: "Living" };
const ENGINE = { css: "CSS", svg: "SVG", webgl: "WebGL", canvas: "Canvas 2D", video: "Video", photo: "Photo" };
const OFFER = { default: "Offered by default", fit: "Offered when it fits", living: "Living: expressive and up", ask: "Only when asked" };
const COST = { none: "No cost", low: "Low cost", medium: "Medium cost", high: "High cost" };
const EXTRAS = {
  "sky-time": `<span class="bk-x" role="group" aria-label="Time of day">${["dawn", "day", "dusk", "night"].map((s) => `<button class="chip" type="button" data-sky="${s}" aria-pressed="${s === "day"}">${s[0].toUpperCase() + s.slice(1)}</button>`).join("")}</span>`,
  "silk-folds": `<span class="bk-x"><button class="chip" type="button" data-toggle="is-metal" aria-pressed="false">Brushed metal</button></span>`,
  "light-rays": `<span class="bk-x"><button class="chip" type="button" data-toggle="is-swaying" aria-pressed="false">Slow sway</button></span>`,
};

// Where the copy sits on a phone, from each recipe's phone plan: the top for these, the lower half for the rest.
const PHONE_TOP = new Set(["halftone-ramp", "tonal-wash", "dot-grid", "spotlight-cursor", "liquid-gradient", "dither-field"]);
const copyHtml = (r) => `<div class="bk-copy"><p class="bk-eye">${esc(FAMILIES.find((f) => f.id === r.family).name)}</p><p class="bk-h">${esc(r.name)}</p><p class="bk-p">A real paragraph sits on this surface: the colours come from the palette's tokens.</p><span class="bk-btn">Start here</span></div>`;
const tile = (r) => DEMO_PARTS[r.id].html.replace('class="bg bg-', 'class="bg bk-tile bg-').replace(CONTENT_SLOT, copyHtml(r));
const recipeCode = (r) => `<!-- ${r.name} (${r.id}): a TasteKit background. Needs the base CSS${r.js && r.js.includes("BG.") ? " and the shared runtime" : ""}. -->\n${r.html}\n\n<style>\n${r.css}\n</style>${r.js ? `\n\n<script>\n${r.js}\n</script>` : ""}`;

let n = 0;
const card = (r) => {
  n += 1;
  const row = (k, v) => (v ? `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>` : "");
  const media = DEMO_MEDIA[r.id];
  return `<article class="bk-card" id="${r.id}" data-card data-family="${r.family}" data-kind="${r.kind}" data-niches="${esc(r.bestFor.join(" "))}">
      <div class="bk-frame${PHONE_TOP.has(r.id) ? " bk-ptop" : ""}" data-ratios='${esc(JSON.stringify(ratios(r)))}' data-cost="${r.cost}" data-kind="${r.kind}" data-engine="${r.engine}">
        ${tile(r)}
        <p class="bk-meter mono" data-meter aria-live="off">${r.kind === "static" ? `Still · ${esc(COST[r.cost])}` : "Starts near the screen"}</p>
        <p class="bk-ratio mono" data-ratio></p>
      </div>
      <div class="bk-meta">
        <div>
          <div class="hl-row mono"><span>B${pad(n)}</span><code class="hl-id">${r.id}</code></div>
          <h3 class="hl-name">${esc(r.name)}</h3>
          <p class="hl-sum">${esc(r.summary)}</p>
          <ul class="hl-tags mono" aria-label="Traits"><li>${esc(KIND[r.kind])}</li><li>${esc(ENGINE[r.engine] ?? r.engine)}</li><li>${esc(COST[r.cost])}</li><li>${esc(OFFER[r.offer])}</li><li>${esc(r.where.map((w) => w[0].toUpperCase() + w.slice(1)).join(" · "))}</li></ul>
          ${EXTRAS[r.id] ?? ""}
          <p class="hl-for"><span class="mono">Fits</span> ${esc(r.fits)}</p>
          <p class="hl-for"><span class="mono">Wrong</span> ${esc(r.wrong)}</p>
          ${askButton("background", r.id, r.name, "background")}
          ${media ? `<p class="hl-for bk-credit"><span class="mono">Sample</span> ${esc(media.credit)}: in a build, the client's own.</p>` : ""}
        </div>
        <div class="bk-side">
          <details class="hl-rec"><summary>Full recipe</summary>
            <dl>
              ${row("Tokens", r.tokens.map((t) => `<code>${esc(t)}</code>`).join(" "))}
              ${row("Contrast", esc(r.contrast))}
              ${row("Budget", esc(r.perf))}
              ${row("Reduced", esc(r.reduced))}
              ${row("Phone", esc(r.phone))}
              ${row("Don't", `<ul>${r.donts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`)}
              ${row("Best for", esc(r.bestFor.map(nice).join(", ")))}
              ${row("Never for", esc(r.avoidNiches.map(nice).join(", ")))}
              ${row("Studied", esc(r.seenOn))}
            </dl>
          </details>
          <details class="hl-rec bk-code"><summary>The code</summary>
            <div class="bk-pre"><button class="bk-cp" type="button" data-copy-code>Copy with base${r.js && r.js.includes("BG.") ? " + runtime" : ""} <span aria-hidden="true">⧉</span></button><pre tabindex="0" data-runtime="${r.js && r.js.includes("BG.") ? 1 : 0}">${esc(recipeCode(r))}</pre></div>
          </details>
          <button class="hl-btn bk-open" type="button" data-open="${r.id}">Open at desktop and phone size <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>`;
};

const families = FAMILIES.map((fam, i) => {
  const list = RECIPES.filter((r) => r.family === fam.id);
  if (!list.length) return "";
  return `<section class="hl-fam" id="f-${fam.id}" aria-labelledby="t-${fam.id}">
    <header class="hl-fam-head rv">
      <p class="mono">F${pad(i + 1)} · ${list.length} surface${list.length > 1 ? "s" : ""}</p>
      <h2 id="t-${fam.id}">${esc(fam.name)}</h2>
      <p>${esc(fam.idea)}</p>
    </header>
    <div class="bk-grid">
    ${list.map(card).join("\n    ")}
    </div>
  </section>`;
}).join("\n");

const palCss = PALETTES.map((p) => `.bk-tiles[data-pal="${p.id}"] { ${Object.entries(p.vars).map(([k, v]) => `${k}: ${v};`).join(" ")} }`).join("\n");
const palChips = PALETTES.map((p, i) => `<button class="bk-pal" type="button" data-pal="${p.id}" aria-pressed="${i === 0}"><span class="bk-sw" aria-hidden="true">${["--bg", "--accent", "--secondary", "--text"].map((k) => `<i style="background:${p.vars[k]}"></i>`).join("")}</span><span><b>${esc(p.name)}</b><small>${esc(p.mood)} · ${p.theme}</small></span></button>`).join("");
const living = RECIPES.filter((r) => r.kind === "living").length;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Backgrounds Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} backgrounds in ${FAMILIES.length} families, each running live in a brand's own tokens: paper grain, halftone, a tonal wash, a sky that follows the clock, dot grids, contours, light and glow, a liquid gradient and silk on the GPU, stars, dither and ASCII, photo and film with their scrim, frosted glass, terrazzo and marble. With five palettes, the checked contrast of text on each, a still frame for reduced motion and a frame budget for every living one.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<style>
${SHELL_CSS}
${LAB_CSS}
${ASK_CSS}
.hl-k { flex-wrap: wrap; gap: 6px 24px; }
.bk-law { padding: 0 var(--gutter) clamp(56px, 8vw, 110px); }
.bk-law ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-left: 1px solid var(--rule); counter-reset: l; }
.bk-law li { counter-increment: l; padding: 0 18px 0; border-right: 1px solid var(--rule); font-size: 14.5px; color: var(--ink-2); }
.bk-law li::before { content: counter(l, decimal-leading-zero); display: block; font: 500 11px/1 var(--mono); color: var(--muted); margin-bottom: 10px; }
.bk-law li b { display: block; font: 500 15px/1.3 var(--sans); color: var(--ink); margin-bottom: 6px; }
.bk-place { padding: 0 var(--gutter) clamp(56px, 8vw, 110px); }
.bk-place ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-left: 1px solid var(--rule); }
.bk-place li { padding: 0 18px; border-right: 1px solid var(--rule); font-size: 14px; color: var(--muted); }
.bk-place li b { display: block; color: var(--ink); font: 500 15px/1.3 var(--sans); margin-bottom: 6px; }
@media (max-width: 1100px) { .bk-law ol, .bk-place ul { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 28px; } }
@media (max-width: 560px) { .bk-law ol, .bk-place ul { grid-template-columns: minmax(0, 1fr); } }

.bk-bar { position: sticky; top: 72px; z-index: 40; display: grid; gap: 10px; padding: 12px var(--gutter); background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-block: 1px solid var(--rule); }
@media (prefers-reduced-transparency: reduce) { .bk-bar { background: var(--paper); backdrop-filter: none; -webkit-backdrop-filter: none; } }
.bk-pals { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }
.bk-pals::-webkit-scrollbar { display: none; }
.bk-pal { flex: none; display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 4px 14px 4px 6px; border-radius: 999px; border: 1px solid var(--rule-strong); background: transparent; cursor: pointer; text-align: left; }
.bk-pal[aria-pressed="true"] { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.bk-sw { display: inline-grid; grid-template-columns: repeat(2, 13px); gap: 2px; }
.bk-sw i { width: 13px; height: 13px; border-radius: 3px; box-shadow: inset 0 0 0 1px rgba(21, 19, 15, .15); }
.bk-pal b { display: block; font: 500 13.5px/1.2 var(--sans); }
.bk-pal small { display: block; font: 400 11px/1.3 var(--mono); color: var(--muted); }
.bk-tools { display: flex; flex-wrap: wrap; gap: 8px 22px; align-items: center; }
.bk-tools .hl-fg { gap: 6px; }
.bk-tools .hl-count { margin-left: auto; }
@media (max-width: 860px) { .bk-bar { position: static; } .bk-tools .hl-count { margin-left: 0; } }

.bk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(56px, 6vw, 96px) clamp(24px, 3vw, 48px); }
.bk-card { min-width: 0; }
.bk-card[hidden] { display: none; }
.bk-grid > .bk-card:last-child:nth-child(odd) { grid-column: 1 / -1; }
.bk-grid > .bk-card:last-child:nth-child(odd) .bk-frame { aspect-ratio: 21 / 9; }
.bk-frame { position: relative; aspect-ratio: 16 / 10; border-radius: 12px; overflow: hidden; contain: layout paint; box-shadow: 0 0 0 1px var(--rule), 0 30px 60px -44px rgba(21, 19, 15, .5); }
.bk-tile.bg { position: absolute; inset: 0; min-height: 0; display: grid; align-items: end; font-family: var(--sans); }
.bk-tile > .bg-content { padding: clamp(18px, 3.4vw, 40px); }
.bk-copy { max-width: 34ch; display: grid; gap: 8px; justify-items: start; opacity: 0; transform: translateY(6px); transition: opacity .4s var(--ease), transform .4s var(--ease); }
.bk-tiles.is-text .bk-copy { opacity: 1; transform: none; }
.bk-eye { margin: 0; font: 500 11px/1.2 var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.bk-h { margin: 0; font: 400 clamp(26px, 2.6vw, 40px)/1 var(--serif); letter-spacing: -.02em; }
.bk-p { margin: 0; font-size: 15px; line-height: 1.45; }
.bk-btn { margin-top: 6px; display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; border-radius: 999px; border: 1.5px solid currentColor; font-size: 14px; font-weight: 500; }
.bk-tile .bg-panel, .bk-tile .bg-card { padding: clamp(18px, 2.4vw, 30px); max-width: 26rem; }
.bk-tile .bg-panel .bk-copy, .bk-tile .bg-card .bk-copy { max-width: none; }
.bg-product-glow .bk-copy { max-width: 26ch; }
.bk-meter, .bk-ratio { position: absolute; z-index: 2; margin: 0; padding: 5px 9px; border-radius: 999px; background: rgba(18, 17, 16, .78); color: #f1eee7; font-size: 10.5px; pointer-events: none; }
.bk-meter { left: 12px; top: 12px; }
.bk-ratio { right: 12px; top: 12px; display: none; }
.bk-tiles.is-text .bk-ratio { display: block; }
.bk-ratio b { color: #9be3b0; font-weight: 500; }
.bk-meta { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; padding-top: 20px; }
.bk-x { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px; }
.bk-credit { color: var(--muted); }
.bk-side { margin-top: 14px; border-top: 1px solid var(--rule); }
.bk-side > details { border-bottom: 1px solid var(--rule); }
.bk-side .hl-rec code { font: 400 12px/1.4 var(--mono); background: var(--paper-2); padding: 1px 5px; border-radius: 4px; }
.bk-pre { position: relative; margin-bottom: 14px; }
.bk-pre pre { margin: 0; max-height: 420px; overflow: auto; font: 400 11.5px/1.55 var(--mono); white-space: pre; background: var(--night); color: var(--paper); padding: 50px 18px 18px; border-radius: 8px; }
.bk-cp { position: absolute; right: 10px; top: 10px; min-height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--night-rule); background: var(--night-2); color: var(--paper); font-size: 12.5px; cursor: pointer; }
.bk-cp.is-done { background: var(--accent); border-color: var(--accent); }
@media (max-width: 860px) { .bk-cp { min-height: 44px; top: 6px; right: 6px; } .bk-pre pre { padding-top: 58px; } }
.bk-open { float: none; display: block; }
.bk-runtime { padding: 0 var(--gutter) clamp(40px, 6vw, 80px); }
.bk-runtime pre { margin: 0 0 14px; font: 400 12px/1.55 var(--mono); white-space: pre; overflow-x: auto; background: var(--paper-2); padding: 14px 16px; border-radius: 6px; max-height: 520px; }
@media (max-width: 860px) { .bk-grid { grid-template-columns: minmax(0, 1fr); } .bk-grid > .bk-card:last-child:nth-child(odd) .bk-frame { aspect-ratio: 16 / 10; } }
@media (max-width: 600px) { .bk-ptop .bk-tile.bg { align-items: start; } .bk-frame { aspect-ratio: 4 / 5; } .bk-grid > .bk-card:last-child:nth-child(odd) .bk-frame { aspect-ratio: 4 / 5; } .bk-tile > .bg-content { padding: 18px; } }

.bk-dbody { display: flex; gap: 40px; align-items: center; justify-content: center; padding: 20px; min-height: 0; }
.bk-dbody iframe { border: 0; display: block; background: #000; }
.bk-dd { flex: none; overflow: hidden; border-radius: 10px; box-shadow: 0 40px 80px -30px rgba(0, 0, 0, .8); }
.bk-dd iframe { transform-origin: 0 0; }
.bk-dp { flex: none; overflow: hidden; border-radius: 26px; box-shadow: 0 0 0 7px #2b2926, 0 40px 80px -30px rgba(0, 0, 0, .8); }
.bk-dp iframe { transform-origin: 0 0; }
.bk-dialog .hl-dview { display: inline-flex; }
.bk-dialog[data-view="desk"] .bk-dp, .bk-dialog[data-view="phone"] .bk-dd { display: none; }
.bk-dfoot { padding: 0 var(--gutter) 14px; color: var(--night-muted); text-align: center; margin: 0; }
@media (max-width: 899px) { .bk-dialog [data-view="both"] { display: none; } }
@media (max-width: 600px) { .bk-dialog .hl-dhead > span:first-child .mono { display: none; } }

${palCss}
${BG_BASE.css}
${RECIPES.map((r) => r.css).join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("backgrounds", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Backgrounds Lab</span><span>${RECIPES.length} surfaces · ${FAMILIES.length} families · ${living} living</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} surfaces</span><em>a section sits on.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("The background is the surface under the content: a grain you only notice when it is gone, a wash of light, a grid, a sky that follows the clock, or colour that moves on the GPU. Every tile below runs the recipe's own code, coloured only by the palette's tokens: switch the palette and every surface follows. Studied from 731 Dribbble shots in 25 searches (175 looked at closely), then rebuilt in CSS, SVG, canvas and plain WebGL with no library. TasteKit picks a quiet one by default, offers a living one only at expressive or cinematic motion or when the brief asks, puts at most one on a page, and never under a motion story or a pinned moment.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="bk-law" aria-labelledby="bk-law-title">
    <div class="hl-depths-head rv"><p class="mono">Who wins</p><h2 id="bk-law-title">One surface, <em>decided in this order.</em></h2></div>
    <ol>
      <li><b>Your words</b>The brief's background field, then background words in the brief ("aurora", "starfield", "no background").</li>
      <li><b>An asked style</b>Aurora UI brings its fields; glassmorphism and liquid glass bring frosted glass over colour. The style keeps its components.</li>
      <li><b>The motion layer</b>A WebGL surface the motion layer picked (a mesh gradient, a grain field, flowing lines) becomes this page's one living background, so nothing else draws on the GPU.</li>
      <li><b>The motif</b>A texture motif (grain, dot grid, halftone, contour lines) becomes the surface, written once.</li>
      <li><b>The quiet default</b>Otherwise a still surface scored by the niche, the feel, the direction and the theme.</li>
      <li><b>Motion decides if it moves</b>Motion none or reduced, a hero that already moves, or a WebGL signature elsewhere: the living surface shows its still frame.</li>
    </ol>
  </section>

  <section class="bk-place" aria-labelledby="bk-place-title">
    <div class="hl-depths-head rv"><p class="mono">Where it goes</p><h2 id="bk-place-title">${Object.keys(PLACEMENTS).length} places, <em>never two living.</em></h2></div>
    <ul>${Object.entries(PLACEMENTS).map(([k, v]) => `<li><b>${esc(k[0].toUpperCase() + k.slice(1))}</b>${code(v)}</li>`).join("")}</ul>
    <details class="hl-prules"><summary>${RULES.length} rules every background keeps</summary><ol>${RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules"><summary>${PHONE_RULES.length} rules on a phone (375px)</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <section class="bk-runtime" aria-label="The shared code">
    <details class="hl-prules"><summary>The shared code: the base CSS and the 3 KB runtime every living surface uses</summary>
      <h3 class="mono">Base CSS</h3><pre id="bk-base">${esc(BG_BASE.css)}</pre><h3 class="mono">Runtime</h3><pre id="bk-rt">${esc(BG_RUNTIME)}</pre>
    </details>
  </section>

  <div class="bk-bar" role="group" aria-label="Palette and filters">
    <div class="bk-pals" role="group" aria-label="Palette">${palChips}</div>
    <div class="bk-tools">
      <div class="hl-fg"><span class="mono">Family</span><select id="bk-fam" class="hl-select" aria-label="Family"><option value="">Every family</option>${FAMILIES.map((f) => `<option value="${f.id}">${esc(f.name)}</option>`).join("")}</select></div>
      <div class="hl-fg"><button class="chip" type="button" data-kind="" aria-pressed="true">All</button><button class="chip" type="button" data-kind="static" aria-pressed="false">Still</button><button class="chip" type="button" data-kind="living" aria-pressed="false">Living</button></div>
      <div class="hl-fg"><button class="chip" type="button" data-text aria-pressed="false">Text on top</button><button class="chip" type="button" data-rm aria-pressed="false">Reduced motion</button></div>
      <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
    </div>
  </div>

  <div class="bk-tiles" id="bk-tiles" data-pal="${PALETTES[0].id}">
${families}
  </div>

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a background</p>
    <h2 id="hl-use-title">Let TasteKit pick one, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>Every brief gets a surface: quiet by default, living only at expressive or cinematic motion. The spec carries a short Background block with where it goes, what it reads and its still frame.</p><code>decide_design({
  request: "law firm in Karachi"
})  →  Tonal wash, whole page</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Name one by id or family, or say "no background". Words in the brief work too: "aurora", "starfield", "gradient mesh".</p><code>decide_design({
  request: "…",
  background: "liquid-gradient"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the whole recipe, with its code, contrast rule, budget and phone plan, from the tool or the bundled engine.</p><code>get_background_catalog({
  id: "silk-folds"
})
node engine/cli.js \\
  background silk-folds</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog bk-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="both" aria-pressed="true">Both</button><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="false">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="bk-dbody"><div class="bk-dd"><iframe id="bk-fd" title="Desktop, 1280 by 720" sandbox="allow-scripts" width="1280" height="720"></iframe></div><div class="bk-dp"><iframe id="bk-fp" title="Phone, 375 by 667" sandbox="allow-scripts" width="375" height="667"></iframe></div></div>
  <p class="bk-dfoot mono">The recipe's own code in a page, in the palette and motion setting chosen above. The tiles behind pause while this is open.</p>
</dialog>

${foot("..", "backgrounds")}
<script>
${SHELL_JS}
${ASK_JS}
${BG_RUNTIME}
${RECIPES.filter((r) => r.js).map((r) => `try {\n${r.js}\n} catch (e) { console.error(${JSON.stringify(r.id)}, e); }`).join("\n")}
${BG_DOC_SRC}
(() => {
  const PARTS = ${JSON.stringify(Object.fromEntries(RECIPES.map((r) => [r.id, DEMO_PARTS[r.id]])))};
  const PHONE_TOP = ${JSON.stringify([...PHONE_TOP])};
  const COPY = ${JSON.stringify(Object.fromEntries(RECIPES.map((r) => [r.id, copyHtml(r)])))};
  const VARS = ${JSON.stringify(Object.fromEntries(PALETTES.map((p) => [p.id, p.vars])))};
  const BASE = document.getElementById('bk-base').textContent, RT = document.getElementById('bk-rt').textContent;
  const root = document.documentElement, tiles = document.getElementById('bk-tiles');
  const frames = [...document.querySelectorAll('.bk-frame')];
  const state = { pal: tiles.dataset.pal, family: '', kind: '' };

  // the measured cost of each living tile, once a second, only for tiles on screen
  const COST = { none: 'no cost', low: 'low cost', medium: 'medium cost', high: 'high cost' };
  const seen = new Set();
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))));
  frames.forEach((f) => io.observe(f));
  const meter = () => seen.forEach((f) => {
    const el = f.querySelector('.bk-tile'), m = f.querySelector('[data-meter]'), r = el.__bg, cost = COST[f.dataset.cost];
    let t;
    if (f.dataset.kind === 'static') t = 'Still · ' + cost;
    else if (f.dataset.kind === 'reactive') t = (root.dataset.motion === 'reduce' ? 'Resting' : 'Follows the pointer') + ' · ' + cost;
    else if (!r) t = f.dataset.engine === 'video' ? (el.querySelector('video').paused ? 'Film paused' : 'Film playing') + ' · ' + cost : 'Waiting';
    else {
      const s = el.dataset.bg;
      t = s === 'live' ? (r.kind === 'css' ? 'Live · compositor only · ' + cost : 'Live · ' + (r.fps || '…') + ' fps · ' + (r.c ? r.c.width + '×' + r.c.height + 'px' : '') + ' · ' + cost)
        : s === 'still' ? 'Still frame (reduced motion)' : s === 'waiting' ? 'Waiting: ' + BG.max + ' WebGL contexts already running'
        : s === 'poster' ? 'Poster (CSS fallback)' : s === 'paused' ? 'Paused' : 'Starts near the screen';
    }
    if (m.textContent !== t) m.textContent = t;
  });
  setInterval(meter, 1000);

  // palette: every tile reads the tokens; canvas and WebGL tiles re-read them
  const ratio = () => frames.forEach((f) => {
    const [v, label] = JSON.parse(f.dataset.ratios)[state.pal];
    f.querySelector('[data-ratio]').innerHTML = 'Text ' + v.toFixed(1) + ':1 · <b>' + (v >= 7 ? 'AAA' : 'AA') + '</b>';
    f.querySelector('[data-ratio]').title = 'Worst case, ' + label;
  });
  document.querySelectorAll('[data-pal]').forEach((b) => b.tagName === 'BUTTON' && b.addEventListener('click', () => {
    state.pal = b.dataset.pal; tiles.dataset.pal = state.pal;
    document.querySelectorAll('button[data-pal]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    BG.refresh(); ratio();
  }));
  ratio();

  const toggle = (btn, on) => btn.setAttribute('aria-pressed', String(on));
  const text = document.querySelector('[data-text]');
  text.addEventListener('click', () => { const on = !tiles.classList.contains('is-text'); tiles.classList.toggle('is-text', on); toggle(text, on); });
  const rm = document.querySelector('[data-rm]');
  rm.addEventListener('click', () => { const on = root.dataset.motion !== 'reduce'; if (on) root.dataset.motion = 'reduce'; else delete root.dataset.motion; toggle(rm, on); meter(); });

  // per-recipe extras: the sky's time of day, silk as metal, the rays' sway
  document.querySelectorAll('[data-sky]').forEach((b) => b.tagName === 'BUTTON' && b.addEventListener('click', () => {
    const c = b.closest('[data-card]'); c.querySelector('.bk-tile').dataset.sky = b.dataset.sky;
    c.querySelectorAll('button[data-sky]').forEach((x) => toggle(x, x === b));
  }));
  document.querySelectorAll('.bg-sky-time.bk-tile').forEach((el) => el.closest('[data-card]').querySelectorAll('button[data-sky]').forEach((x) => toggle(x, x.dataset.sky === el.dataset.sky)));
  document.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', () => {
    const el = b.closest('[data-card]').querySelector('.bk-tile'), on = !el.classList.contains(b.dataset.toggle);
    el.classList.toggle(b.dataset.toggle, on); toggle(b, on); BG.refresh();
  }));

  // filters
  const cards = [...document.querySelectorAll('[data-card]')], count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => { const ok = (!state.family || c.dataset.family === state.family) && (!state.kind || (state.kind === 'static' ? c.dataset.kind !== 'living' : c.dataset.kind === state.kind)); c.hidden = !ok; if (ok) shown++; });
    document.querySelectorAll('.hl-fam').forEach((f) => { f.hidden = !f.querySelector('[data-card]:not([hidden])'); });
    count.textContent = shown;
    document.querySelectorAll('button[data-kind]').forEach((b) => toggle(b, b.dataset.kind === state.kind));
  };
  document.getElementById('bk-fam').addEventListener('change', (e) => { state.family = e.target.value; apply(); });
  document.querySelectorAll('button[data-kind]').forEach((b) => b.addEventListener('click', () => { state.kind = b.dataset.kind; apply(); }));

  // copy
  const copy = async (b, t) => { try { await navigator.clipboard.writeText(t); b.classList.add('is-done'); setTimeout(() => b.classList.remove('is-done'), 1400); } catch {} };
  document.querySelectorAll('[data-copy-code]').forEach((b) => b.addEventListener('click', () => {
    const pre = b.nextElementSibling;
    let t = pre.textContent.replace('<style>\\n', '<style>\\n' + BASE + '\\n\\n');
    if (pre.dataset.runtime === '1') t = t.replace('<script>\\n', '<script>\\n' + RT + '\\n\\n');
    copy(b, t);
  }));

  // dialog: one background in a real page at desktop and phone size, in the chosen palette and motion setting
  const dlg = document.getElementById('hl-dialog'), fd = document.getElementById('bk-fd'), fp = document.getElementById('bk-fp');
  let view = 'both', opener = null;
  const size = () => {
    const narrow = innerWidth < 900, v = narrow && view === 'both' ? 'phone' : view, H = innerHeight - (narrow ? 110 : 150);
    dlg.dataset.view = v;
    const pk = Math.min(1, H / 667, (innerWidth - 40) / 375), room = innerWidth - 60 - (v === 'both' ? 375 * pk + 40 : 0);
    const k = Math.min(room / 1280, H / 720);
    fd.style.transform = 'scale(' + k + ')'; fd.parentNode.style.width = 1280 * k + 'px'; fd.parentNode.style.height = 720 * k + 'px';
    fp.style.transform = 'scale(' + pk + ')'; fp.parentNode.style.width = 375 * pk + 'px'; fp.parentNode.style.height = 667 * pk + 'px';
    document.querySelectorAll('[data-view]').forEach((b) => toggle(b, b.dataset.view === v));
  };
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; size(); }));
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.open, el = document.getElementById(id).querySelector('.bk-tile'); opener = b;
    const cls = [...el.classList].filter((c) => c === 'is-metal' || c === 'is-swaying').join(' ');
    const o = { reduced: root.dataset.motion === 'reduce', content: COPY[id], cls, extraCss: '.bg{font-family:system-ui,sans-serif}.bg-panel,.bg-card{padding:clamp(20px,3vw,36px);max-width:30rem}.bg-content{padding:clamp(20px,5vw,72px)}.bk-copy{max-width:34ch;display:grid;gap:10px;justify-items:start}.bk-eye{margin:0;font:500 12px/1.2 ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase}.bk-h{margin:0;font:400 clamp(34px,6vw,64px)/1 Georgia,serif;letter-spacing:-.02em}.bk-p{margin:0;font-size:17px}.bk-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid currentColor;font-weight:500}@media (max-width:600px){.bg{align-items:' + (PHONE_TOP.includes(id) ? 'start' : 'end') + '}}' };
    const html = (d) => el.dataset.sky ? d.replace('data-sky="day"', 'data-sky="' + el.dataset.sky + '"') : d;
    fd.srcdoc = html(bgDoc(PARTS[id], BASE, RT, VARS[state.pal], o)); fp.srcdoc = html(bgDoc(PARTS[id], BASE, RT, VARS[state.pal], o));
    document.getElementById('hl-dname').textContent = document.getElementById(id).querySelector('.hl-name').textContent;
    document.getElementById('hl-did').textContent = id;
    BG.hold(true); dlg.showModal(); size();
  }));
  addEventListener('resize', () => dlg.open && size());
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]') || e.target.classList.contains('bk-dbody')) dlg.close(); });
  dlg.addEventListener('close', () => { fd.srcdoc = ''; fp.srcdoc = ''; BG.hold(false); opener && opener.focus(); });
})();
</script>
</body>
</html>
`);
console.log(`backgrounds lab: ${RECIPES.length} surfaces in ${FAMILIES.length} families, ${PALETTES.length} palettes (lowest checked ratio ${minRatio.toFixed(2)}) → ${OUT}`);
