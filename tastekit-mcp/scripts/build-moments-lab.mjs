// Builds ../moments-lab/index.html: every signature moment on one page, with the exact
// CSS/JS from src/data/moments.ts, so they can be tried (and tested) in a real browser. Uses the shared
// chrome from scripts/shell.mjs and real photos, so it reads as one site with the gallery and Hero Lab.
//   node scripts/build-moments-lab.mjs        (run after `tsc`)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { ASK_CSS, ASK_JS, askButton, askNote } from "./lab-shared.mjs";
import { PHOTO } from "./hero-renders.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "..", "moments-lab");
const { MOMENTS } = await import(pathToFileURL(join(ROOT, "dist/data/moments.js")).href);

// Real photos (the same Unsplash set the demo sites use), cropped to the ratio each moment wants.
const photo = (k, label = "", ratio = [4, 5]) => PHOTO(k, 900, `&h=${Math.round((900 * ratio[1]) / ratio[0])}`);

const demos = {
  "horizontal-rail": `<section class="rail" aria-labelledby="rail-title">
  <div class="rail-pin">
    <header class="rail-head"><h2 id="rail-title">The menu</h2><p class="rail-count" aria-hidden="true"><span class="rail-now">01</span> / 06</p></header>
    <ul class="rail-track">${[["latte", "Oat flat white"], ["pour", "Chitral pour-over"], ["beans", "House beans, 250 g"], ["barista", "Barista class"], ["cafe", "Late table"], ["candle", "Saffron cake"]].map(([k, n], i) => `<li class="rail-item"><img src="${photo(k, "", [4, 3])}" alt="" style="width:100%;display:block"><p><strong>${n}</strong> · Rs ${450 + i * 120}</p></li>`).join("")}</ul>
  </div>
</section>`,
  "pinned-image-sequence": `<section class="seq" aria-label="Photo stack" style="--seq-pace: 1">
  <div class="seq-stage">${["peaks", "lake", "ridge", "river", "trees"].map((h, i) => `
    <figure class="seq-frame"><img src="${photo(h, "", [3, 2])}" alt="Northern valley, photo ${i + 1}"><figcaption><span class="seq-n">0${i + 1}</span>Hunza — apricot trees above the river at ${6 + i} am.</figcaption></figure>`).join("")}
    <p class="seq-count" aria-hidden="true"><span class="seq-now">01</span> / 05</p>
    <div class="seq-bar" aria-hidden="true"><span></span></div>
  </div>
</section>`,
  "zoom-through-hero": `<section class="zoom" aria-labelledby="zoom-title">
  <div class="zoom-stage">
    <div class="zoom-copy"><h2 id="zoom-title" style="font-size:clamp(2.5rem,7vw,6rem);max-width:14ch;margin:0">Zoom-through hero</h2></div>
    <div class="zoom-frame"><img src="${photo("haveli", "", [16, 9])}" alt="A haveli courtyard at dusk"></div>
  </div>
</section>`,
  "stacked-sticky-sections": `<div class="stack">${["Brief", "Sketch", "Build", "Ship"].map((t, i) => `
  <section class="stack-panel" aria-labelledby="s${i}"><div class="stack-inner"><p class="lab">0${i + 1}</p><h2 id="s${i}" style="font-size:clamp(2rem,6vw,5rem)">${t}</h2><p>Each panel slides over the last one like a card.</p></div></section>`).join("")}
</div>`,
  "layered-rise": `<section class="rise" aria-labelledby="rise-title">
  <div class="rise-copy"><p class="lab">Case study · 2026</p><h2 id="rise-title" style="font-size:clamp(2rem,5vw,4.5rem)">Layered rise</h2><p>The photo rises from below and lands on two colour blocks that arrive a beat earlier. Scroll back up and it plays in reverse.</p></div>
  <div class="rise-stage"><span class="rise-block rise-block--a" aria-hidden="true"></span><span class="rise-block rise-block--b" aria-hidden="true"></span><figure class="rise-media"><img src="${photo("courtyard")}" alt="Courtyard house, project photo"></figure></div>
</section>
<section class="rise rise--flip" aria-labelledby="rise-title-2">
  <div class="rise-copy"><p class="lab">Flipped</p><h2 id="rise-title-2" style="font-size:clamp(2rem,5vw,4.5rem)">Second rise, mirrored</h2><p>Use <code>.rise--flip</code> when two sit on one page.</p></div>
  <div class="rise-stage"><span class="rise-block rise-block--a" aria-hidden="true"></span><span class="rise-block rise-block--b" aria-hidden="true"></span><figure class="rise-media"><img src="${photo("niches")}" alt="Living room with arched niches"></figure></div>
</section>`,
  "counter-columns": `<section class="drift" aria-label="Counter-scrolling gallery">${[["haveli", "bride", "river", "veil"], ["canopy", "face", "candle", "window"], ["trees", "nath", "coat", "rose"]].map((col, c) => `
  <div class="drift-col${c === 1 ? " drift-col--up" : ""}">${col.map((h, i) => `<figure><img src="${photo(h, "", [[4, 5], [1, 1], [3, 4]][(i + c) % 3])}" alt=""></figure>`).join("")}</div>`).join("")}
</section>`,
  "scrubbed-statement": `<section class="scrub" aria-labelledby="scrub-label">
  <div class="scrub-stage"><p class="scrub-label" id="scrub-label">What we believe</p>
  <p class="scrub-text">We design small, slow websites for people who make things by hand, and we only take four projects a year so each one gets our full attention.</p></div>
</section>`,
  "hover-preview-index": `<section class="index" aria-labelledby="index-title">
  <h2 id="index-title" style="font-size:clamp(2rem,5vw,4rem)">Selected work</h2>
  <ol class="index-list">${["Kaarvan", "Dera 71", "Muskaan", "Jugaad Lab", "Safar"].map((n, i) => `
    <li class="index-row"><a href="#index-title"><span class="index-n">0${i + 1}</span><span class="index-name">${n}</span><span class="index-meta">Identity · 202${i + 1}</span><img class="index-thumb" src="${photo(["rose", "cafe", "clinic", "boy", "peaks"][i])}" alt=""></a></li>`).join("")}
  </ol>
  <figure class="index-float" aria-hidden="true"><img alt=""></figure>
</section>`,
};

const missing = MOMENTS.filter((m) => !demos[m.id]).map((m) => m.id);
if (missing.length) throw new Error(`moments-lab: add demo markup for ${missing.join(", ")}`);

const pad = (n) => String(n).padStart(2, "0");
const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const LEVEL = { subtle: "Subtle and up", expressive: "Expressive and up", cinematic: "Cinematic only" };
const needs = (m) => (m.minImages ? `${m.minImages} photo${m.minImages > 1 ? "s" : ""}` : "Type only");
const nice = (s) => s.replace(/-/g, " ");
const pinned = MOMENTS.filter((m) => m.pins).length;

const intro = (m, i) => `<header class="ml-head" id="${m.id}">
  <p class="mono ml-head-k rv">M${pad(i + 1)} · ${m.pins ? "Pins the screen" : "Scrolls freely"}</p>
  <h2 class="rv">${esc(m.name)}</h2>
  <p class="ml-what rv">${esc(m.what)}</p>
  <dl class="ml-facts rv">
    <div><dt class="mono">Motion</dt><dd>${LEVEL[m.minLevel] ?? esc(m.minLevel)}</dd></div>
    <div><dt class="mono">Needs</dt><dd>${needs(m)}</dd></div>
    <div><dt class="mono">Phone</dt><dd>${esc(m.mobile)}</dd></div>
    <div><dt class="mono">Best for</dt><dd>${m.bestFor.slice(0, 5).map((b) => esc(nice(b))).join(", ")}</dd></div>
  </dl>
  ${askButton("scroll moment", m.id, m.name, "moment")}
</header>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moments Lab · TasteKit by KarachiSol</title>
<meta name="description" content="Every TasteKit signature scroll moment on one page, running the exact recipe code the engine hands to the builder.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<style>
${SHELL_CSS}
${ASK_CSS}
:root { --bg: var(--paper); --surface: var(--paper-2); --text: var(--ink); --border: #d3ccbd; --primary-200: #d9cbb8;
  --neutral-50: #f7f5f0; --neutral-950: var(--night); --radius-image: 4px; }
/* the bar steps aside while a moment pins the screen, and comes back on the way up */
.bar { transition: border-color .4s var(--ease), transform .5s var(--ease); }
.bar.is-away { transform: translateY(-101%); }
main h1, main h2, main h3 { font-family: var(--serif); font-weight: 400; letter-spacing: -.025em; line-height: 1; margin: 0 0 .5em; }
.lab { font: 500 11px/1.4 var(--mono); text-transform: uppercase; letter-spacing: .06em; color: var(--muted); margin: 0 0 1rem; }
code { font: 13px var(--mono); }

.ml-intro { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0 24px; padding: clamp(48px, 9vh, 120px) var(--gutter) clamp(48px, 7vh, 88px); }
.ml-k { grid-column: 1 / -1; display: flex; justify-content: space-between; color: var(--muted); padding-bottom: 22px; margin: 0 0 clamp(32px, 6vh, 72px); border-bottom: 1px solid var(--rule); }
.ml-intro h1 { grid-column: 1 / span 9; margin: 0; font: 400 clamp(50px, 8vw, 140px)/.92 var(--serif); letter-spacing: -.035em; }
.ml-intro h1 span, .ml-intro h1 em { display: block; } .ml-intro h1 em { color: var(--muted); }
.ml-side { grid-column: 10 / -1; align-self: end; margin: 0; padding-bottom: .5em; color: var(--ink-2); max-width: 34ch; }

.ml-index { padding: 0 var(--gutter) clamp(72px, 10vw, 140px); }
.ml-index ol { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--ink); }
.ml-index a { display: grid; grid-template-columns: 70px minmax(0, 1fr) 190px 150px 110px 40px; gap: 16px; align-items: baseline; padding: 20px 0; border-bottom: 1px solid var(--rule); transition: padding .5s var(--ease), color .3s var(--ease); }
.ml-index a:hover, .ml-index a:focus-visible { padding-left: 14px; }
.ml-index a:hover .ml-go { transform: translateY(4px); color: var(--accent); }
.ml-index .mono { color: var(--muted); }
.ml-name { font: 400 clamp(28px, 3vw, 44px)/1 var(--serif); letter-spacing: -.02em; }
.ml-go { justify-self: end; transition: transform .4s var(--ease), color .3s; }
.ml-th { display: grid; grid-template-columns: 70px minmax(0, 1fr) 190px 150px 110px 40px; gap: 16px; color: var(--muted); padding: 12px 0; }
.ml-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); margin-right: 8px; vertical-align: 1px; }
.ml-dot.off { background: transparent; box-shadow: inset 0 0 0 1px var(--rule-strong); }

.ml-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 24px; padding: clamp(96px, 16vh, 180px) var(--gutter) clamp(40px, 6vh, 72px); border-top: 1px solid var(--rule); }
.ml-head-k { grid-column: 1 / span 3; color: var(--muted); margin: 0; padding-top: .9em; }
.ml-head h2 { grid-column: 4 / span 7; margin: 0; font-size: clamp(42px, 5.6vw, 96px); line-height: .96; letter-spacing: -.03em; }
.ml-what { grid-column: 4 / span 6; margin: 10px 0 0; font-size: 18px; color: var(--ink-2); }
.ml-facts { grid-column: 4 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin: 26px 0 0; }
.ml-facts div { border-top: 1px solid var(--rule); padding-top: 12px; }
.ml-facts dt { color: var(--muted); margin-bottom: 6px; } .ml-facts dd { margin: 0; font-size: 14px; line-height: 1.5; color: var(--ink-2); }
.spacer { height: 40vh; }
@media (max-width: 860px) {
  .ml-intro h1, .ml-side { grid-column: 1 / -1; } .ml-side { padding-top: 28px; }
  .ml-th { display: none; }
  .ml-index a { grid-template-columns: 44px minmax(0, 1fr) 30px; } .ml-index a > :nth-child(3), .ml-index a > :nth-child(4), .ml-index a > :nth-child(5) { display: none; }
  .ml-head > * { grid-column: 1 / -1 !important; } .ml-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
${MOMENTS.map((m) => `/* ---- ${m.id} ---- */\n${m.css}`).join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("moments", "..")}
<main id="main">
  <section class="ml-intro" aria-labelledby="ml-title">
    <p class="ml-k mono rv"><span>Moments Lab</span><span>${MOMENTS.length} moments · ${pinned} pin the screen</span></p>
    <h1 id="ml-title" class="rv"><span>${WORDS[MOMENTS.length] ?? MOMENTS.length} moments</span><em>worth scrolling for.</em></h1>
    <p class="ml-side rv" style="--d:.15s">The memorable part of a page, running on the exact code TasteKit hands to the builder. Scroll slowly, then fast, then back up. Try a phone width and reduced motion too.</p>
    ${askNote("moment")}
  </section>
  <nav class="ml-index" aria-label="Moments">
    <div class="ml-th mono" aria-hidden="true"><span>No.</span><span>Moment</span><span>Screen</span><span>Motion</span><span>Needs</span><span></span></div>
    <ol>${MOMENTS.map((m, i) => `
      <li class="rv" style="--d:${(i * 0.04).toFixed(2)}s"><a href="#${m.id}"><span class="mono">M${pad(i + 1)}</span><span class="ml-name">${esc(m.name)}</span><span class="mono"><i class="ml-dot${m.pins ? "" : " off"}"></i>${m.pins ? "Pins" : "Scrolls freely"}</span><span class="mono">${esc(m.minLevel)}</span><span class="mono">${needs(m)}</span><span class="ml-go" aria-hidden="true">↓</span></a></li>`).join("")}
    </ol>
  </nav>
${MOMENTS.map((m, i) => `${intro(m, i)}\n${demos[m.id].replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy"')}\n<div class="spacer"></div>`).join("\n")}
</main>
${foot("..", "moments")}
<script>
${SHELL_JS}
${ASK_JS}
(() => {
  const bar = document.getElementById('bar'); let last = scrollY;
  addEventListener('scroll', () => { const y = scrollY; bar.classList.toggle('is-away', y > last && y > 400); last = y; }, { passive: true });
  bar.addEventListener('focusin', () => bar.classList.remove('is-away'));
})();
</script>
${MOMENTS.map((m) => `<script>\n/* ${m.id} */\n${m.js}\n</script>`).join("\n")}
</body>
</html>
`;
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "index.html"), html);
console.log(`moments-lab: ${MOMENTS.length} moments → ${OUT}/index.html`);
