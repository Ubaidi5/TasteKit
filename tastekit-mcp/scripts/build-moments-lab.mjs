// Builds ../moments-lab/index.html: every signature moment on one page, with the exact
// CSS/JS from src/data/moments.ts, so they can be tried (and tested) in a real browser.
//   node scripts/build-moments-lab.mjs        (run after `tsc`)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "..", "moments-lab");
const { MOMENTS } = await import(pathToFileURL(join(ROOT, "dist/data/moments.js")).href);

// Offline-safe placeholder photos: layered SVG gradients, one hue each.
const photo = (h, label = "", ratio = [4, 5]) => {
  const [w, hh] = [ratio[0] * 200, ratio[1] * 200];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${hh}' viewBox='0 0 ${w} ${hh}'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${h} 45% 62%)'/><stop offset='1' stop-color='hsl(${(h + 40) % 360} 40% 24%)'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><circle cx='${w * 0.7}' cy='${hh * 0.35}' r='${w * 0.22}' fill='hsl(${(h + 180) % 360} 60% 80% / .35)'/><rect x='${w * 0.08}' y='${hh * 0.62}' width='${w * 0.5}' height='${hh * 0.3}' fill='hsl(${h} 30% 12% / .35)'/><text x='${w * 0.08}' y='${hh * 0.12}' font-family='monospace' font-size='${w * 0.05}' fill='white' opacity='.8'>${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const demos = {
  "horizontal-rail": `<section class="rail" aria-labelledby="rail-title">
  <div class="rail-pin">
    <header class="rail-head"><h2 id="rail-title">The menu</h2><p class="rail-count" aria-hidden="true"><span class="rail-now">01</span> / 06</p></header>
    <ul class="rail-track">${[20, 50, 80, 110, 140, 170].map((h, i) => `<li class="rail-item"><img src="${photo(h, "dish 0" + (i + 1), [4, 3])}" alt="" style="width:100%;display:block"><p><strong>Dish ${i + 1}</strong> · Rs ${450 + i * 120}</p></li>`).join("")}</ul>
  </div>
</section>`,
  "pinned-image-sequence": `<section class="seq" aria-label="Photo stack" style="--seq-pace: 1">
  <div class="seq-stage">${[200, 30, 260, 120, 340].map((h, i) => `
    <figure class="seq-frame"><img src="${photo(h, "photo 0" + (i + 1), [3, 2])}" alt="Placeholder photo ${i + 1}"><figcaption><span class="seq-n">0${i + 1}</span>Hunza — apricot trees above the river at ${6 + i} am.</figcaption></figure>`).join("")}
    <p class="seq-count" aria-hidden="true"><span class="seq-now">01</span> / 05</p>
    <div class="seq-bar" aria-hidden="true"><span></span></div>
  </div>
</section>`,
  "zoom-through-hero": `<section class="zoom" aria-labelledby="zoom-title">
  <div class="zoom-stage">
    <div class="zoom-copy"><h1 id="zoom-title" style="font-size:clamp(2.5rem,7vw,6rem);max-width:14ch">Zoom-through hero</h1></div>
    <div class="zoom-frame"><img src="${photo(190, "hero", [16, 9])}" alt="Placeholder hero"></div>
  </div>
</section>`,
  "stacked-sticky-sections": `<div class="stack">${["Brief", "Sketch", "Build", "Ship"].map((t, i) => `
  <section class="stack-panel" aria-labelledby="s${i}"><div class="stack-inner"><p class="lab">0${i + 1}</p><h2 id="s${i}" style="font-size:clamp(2rem,6vw,5rem)">${t}</h2><p>Each panel slides over the last one like a card.</p></div></section>`).join("")}
</div>`,
  "layered-rise": `<section class="rise" aria-labelledby="rise-title">
  <div class="rise-copy"><p class="lab">Case study · 2026</p><h2 id="rise-title" style="font-size:clamp(2rem,5vw,4.5rem)">Layered rise</h2><p>The photo rises from below and lands on two colour blocks that arrive a beat earlier. Scroll back up and it plays in reverse.</p></div>
  <div class="rise-stage"><span class="rise-block rise-block--a" aria-hidden="true"></span><span class="rise-block rise-block--b" aria-hidden="true"></span><figure class="rise-media"><img src="${photo(15, "project")}" alt="Placeholder project photo"></figure></div>
</section>
<section class="rise rise--flip" aria-labelledby="rise-title-2">
  <div class="rise-copy"><p class="lab">Flipped</p><h2 id="rise-title-2" style="font-size:clamp(2rem,5vw,4.5rem)">Second rise, mirrored</h2><p>Use <code>.rise--flip</code> when two sit on one page.</p></div>
  <div class="rise-stage"><span class="rise-block rise-block--a" aria-hidden="true"></span><span class="rise-block rise-block--b" aria-hidden="true"></span><figure class="rise-media"><img src="${photo(280, "project 2")}" alt="Placeholder project photo"></figure></div>
</section>`,
  "counter-columns": `<section class="drift" aria-label="Counter-scrolling gallery">${[[10, 60, 110, 160], [210, 260, 310, 350], [90, 140, 240, 300]].map((col, c) => `
  <div class="drift-col${c === 1 ? " drift-col--up" : ""}">${col.map((h, i) => `<figure><img src="${photo(h, "", [[4, 5], [1, 1], [3, 4]][(i + c) % 3])}" alt=""></figure>`).join("")}</div>`).join("")}
</section>`,
  "scrubbed-statement": `<section class="scrub" aria-labelledby="scrub-label">
  <div class="scrub-stage"><p class="scrub-label" id="scrub-label">What we believe</p>
  <p class="scrub-text">We design small, slow websites for people who make things by hand, and we only take four projects a year so each one gets our full attention.</p></div>
</section>`,
  "hover-preview-index": `<section class="index" aria-labelledby="index-title">
  <h2 id="index-title" style="font-size:clamp(2rem,5vw,4rem)">Selected work</h2>
  <ol class="index-list">${["Kaarvan", "Dera 71", "Muskaan", "Jugaad Lab", "Safar"].map((n, i) => `
    <li class="index-row"><a href="#index-title"><span class="index-n">0${i + 1}</span><span class="index-name">${n}</span><span class="index-meta">Identity · 202${i + 1}</span><img class="index-thumb" src="${photo(30 + i * 60, n)}" alt=""></a></li>`).join("")}
  </ol>
  <figure class="index-float" aria-hidden="true"><img alt=""></figure>
</section>`,
};

const missing = MOMENTS.filter((m) => !demos[m.id]).map((m) => m.id);
if (missing.length) throw new Error(`moments-lab: add demo markup for ${missing.join(", ")}`);

const intro = (m) => `<header class="lab-head" id="${m.id}"><p class="lab">${m.pins ? "Pins the screen" : "No pinning"} · from ${m.minLevel}</p><h2>${m.name}</h2><p>${m.what}</p></header>`;
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TasteKit · Moments Lab</title>
<meta name="description" content="Every TasteKit signature scroll moment on one page, using the exact recipe code.">
<style>
:root { --bg: #f4f1ea; --surface: #e9e3d6; --text: #1d1b17; --muted: #6b655a; --border: #d3ccbd; --accent: #d9542b; --primary-200: #c9d6cf;
  --neutral-50: #f7f5f0; --neutral-950: #141310; --ease: cubic-bezier(.22, 1, .36, 1); --radius-image: 4px; color-scheme: light; }
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--bg); color: var(--text); font: 17px/1.55 ui-sans-serif, system-ui, sans-serif; overflow-x: clip; }
h1, h2, h3 { line-height: 1.05; letter-spacing: -.02em; margin: 0 0 .5em; font-weight: 600; }
img { max-width: 100%; }
a { color: inherit; }
.lab { font: 12px/1.4 ui-monospace, monospace; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); margin: 0 0 1rem; }
.top { padding: 14vh 6vw 8vh; max-width: 70rem; }
.top h1 { font-size: clamp(2.6rem, 8vw, 7rem); }
.toc { display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; padding: 0; list-style: none; }
.lab-head { padding: 16vh 6vw 6vh; max-width: 52rem; border-top: 1px solid var(--border); }
.lab-head h2 { font-size: clamp(1.8rem, 4vw, 3rem); }
.spacer { height: 40vh; }
footer { padding: 10vh 6vw; color: var(--muted); border-top: 1px solid var(--border); }
${MOMENTS.map((m) => `/* ---- ${m.id} ---- */\n${m.css}`).join("\n")}
</style>
</head>
<body>
<main>
<section class="top">
  <p class="lab">TasteKit · generated from src/data/moments.ts</p>
  <h1>Moments Lab</h1>
  <p>Every signature moment TasteKit can give a page, running the exact recipe code it hands to the AI. Scroll slowly, then fast, then back up. Try a phone width and reduced motion too.</p>
  <ul class="toc">${MOMENTS.map((m) => `<li><a href="#${m.id}">${m.name}</a></li>`).join("")}</ul>
</section>
${MOMENTS.map((m) => `${intro(m)}\n${demos[m.id]}\n<div class="spacer"></div>`).join("\n")}
</main>
<footer>Built by scripts/build-moments-lab.mjs. Regenerate after changing a moment.</footer>
${MOMENTS.map((m) => `<script>\n/* ${m.id} */\n${m.js}\n</script>`).join("\n")}
</body>
</html>
`;
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "index.html"), html);
console.log(`moments-lab: ${MOMENTS.length} moments → ${OUT}/index.html`);
