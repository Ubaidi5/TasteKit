// Builds ../motion-stories-lab/index.html: every motion story recipe in the catalog as a working, scroll-driven demo
// on a desktop stage and a phone stage, grouped by family, with its asset prompts in a copyable block and the full
// recipe one click away. The dialog runs each demo in a real scrolling page (pinned, then released) at desktop and
// phone size. Demos start only when they come near the viewport and stop updating when they leave it.
// Data comes from dist/data/stories.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { STORY_ASSET_RULES as ASSET_RULES, STORY_CODE as CODE, STORY_FAMILIES as FAMILIES, STORY_PHONE_LAYOUTS as PHONE_LAYOUTS, STORY_PHONE_RULES as PHONE_RULES, STORY_RECIPES as RECIPES, STORY_RULES as RULES } from "../dist/data/stories.js";
import { LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, askButton, askNote, introText } from "./lab-shared.mjs";
import { DEMOS, SX_BASE_CSS, SX_RUNTIME } from "./story-demos.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../motion-stories-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two" };

const ENGINE = {
  "css-scroll": ["CSS on the scroll", "Cut-outs and shapes move with one --p variable: a CSS scroll timeline where it exists, a few lines of JS everywhere else."],
  "canvas-frames": ["Frames on a canvas", "A short clip sliced into 36–72 WebP frames, drawn to a canvas as the page moves. Loaded first, last, every 8th, then the rest."],
  "image-swap": ["Photo swaps", "Real photos crossfade, zoom or open like a door from one to the next: the cheapest story when the client has good photography."],
  "svg-path": ["An SVG path", "A line drawn by the scroll joins the chapters, or a liquid rises inside an SVG shape."],
  "tap-steps": ["Tap steps", "The visitor chooses: buttons, swatches and Back / Next step through it, with no pin at all."],
};
const OBJECT = { food: "Food", drink: "Drinks", beauty: "Beauty", shoe: "Shoes", wearable: "Wearables", gadget: "Gadgets", vehicle: "Vehicles", space: "Spaces", furniture: "Furniture" };
const PHONE_NAME = { "short-pin": "Short pin", "tap-steps": "Tap steps", "frames-lite": "Frames, lighter", "swipe-row": "Swipe row", "inline-stack": "Stacked stills" };
const LEVEL = { subtle: "Subtle and up", expressive: "Expressive and up", cinematic: "Cinematic only" };

const ENGINES = Object.keys(ENGINE).filter((e) => RECIPES.some((r) => r.engine === e));
const LAYOUTS = Object.keys(PHONE_LAYOUTS).filter((l) => RECIPES.some((r) => r.mobile.layout === l));
const OBJECTS = Object.keys(OBJECT).filter((o) => RECIPES.some((r) => r.objects.includes(o)));
const niches = [...new Set(RECIPES.flatMap((r) => r.bestFor))].sort();
const nice = (s) => s.replace(/-/g, " ");
const missing = RECIPES.filter((r) => !DEMOS[r.id]).map((r) => r.id);
if (missing.length) throw new Error(`no demo for: ${missing.join(", ")}`);

// Phone pin length in screens: short pins and lighter frames pin for about 1.5–2 screens; the rest run unpinned.
const phonePin = (r) => (["short-pin", "frames-lite"].includes(r.mobile.layout) ? (r.screens >= 4 ? 2 : 1.5) : 0);
let uid = 0;
const demo = (r, phone) => {
  const d = DEMOS[r.id];
  uid += 1;
  const html = d.html().replaceAll("-ID", `-${uid}`);
  return `<div class="sx-demo sx-${r.id}${phone ? " is-phone" : ""}" data-id="${r.id}" data-n="${d.n}" data-pin="${r.pins ? r.screens : 0}" data-ppin="${phonePin(r)}" data-still="${d.still}"><div class="sx-sec"><div class="sx-pin">${html}</div></div></div>`;
};

const promptText = (r) => [
  `${r.name} (${r.id}): asset prompts. TasteKit plans these; run them in your own tool, or shoot the real product the same way.`,
  ...r.prompts.map((p, i) => `\n${pad(i + 1)} · ${p.asset}\nTool: ${p.tool}\nSize: ${p.size}\n${p.prompt}`),
  ...(r.slice ? [`\nSlicing: ${r.slice.replace(/`/g, "")}`] : []),
  `\nNo AI: ${r.noAi}`,
].join("\n");

let n = 0;
const card = (r) => {
  n += 1;
  const m = r.mobile;
  const row = (k, v) => (v ? `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>` : "");
  const code = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  return `<article class="ms-card" id="${r.id}" data-card data-family="${r.family}" data-engine="${r.engine}" data-objects="${r.objects.join(" ")}" data-niches="${esc(r.bestFor.join(" "))}">
      <div class="ms-stages">
        <div class="ms-desk"><div class="sx-fit" data-w="1280" data-demo>${demo(r, false)}</div></div>
        <div class="ms-phone"><div class="sx-fit" data-w="375" data-demo>${demo(r, true)}</div><p class="mono">375px · ${esc(PHONE_NAME[m.layout])}</p></div>
      </div>
      <div class="ms-scrub"><button class="ms-play" type="button" data-play aria-label="Play ${esc(r.name)}"><span aria-hidden="true">▶</span> Play</button><label class="ms-range"><span class="mono">Scrub</span><input type="range" min="0" max="1000" value="0" data-scrub aria-label="Scrub ${esc(r.name)}"></label><span class="mono ms-hint">${DEMOS[r.id].tap ? "Tap the buttons inside the stage" : "Scroll the page, drag the scrub, or press Play"}</span></div>
      <div class="ms-meta">
        <div>
          <div class="hl-row mono"><span>S${pad(n)}</span><code class="hl-id">${r.id}</code></div>
          <h3 class="hl-name">${esc(r.name)}</h3>
          <p class="hl-sum">${esc(r.summary)}</p>
          <ul class="hl-tags mono" aria-label="Traits"><li>${esc(ENGINE[r.engine][0])}</li><li>${r.pins ? `Pins ${r.screens} screens` : "No pin"}</li><li>${esc(LEVEL[r.level])}</li><li>${esc(r.objects.map((o) => OBJECT[o]).join(" · "))}</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
          <p class="hl-for"><span class="mono">Best for</span> ${r.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
          <p class="hl-for"><span class="mono">Not for</span> ${esc(r.avoidWhen)}</p>
          ${askButton("motion story", r.id, r.name, "story")}
        </div>
        <div class="ms-side">
          <details class="ms-prompts"><summary>Asset prompts <span class="mono">${r.prompts.length}${r.slice ? " + slicing" : ""}</span></summary>
            <p class="ms-note">TasteKit plans the assets; it never makes them. Run these in your own image or video tool, or shoot the client's real product the same way.</p>
            <div class="ms-pre"><button class="ms-cp" type="button" data-copy-pre>Copy all <span aria-hidden="true">⧉</span></button><pre tabindex="0">${esc(promptText(r))}</pre></div>
            <ul class="ms-assets">${r.assets.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
          </details>
          <details class="hl-rec"><summary>Full recipe</summary>
            <dl>
              ${row("Chapters", esc(r.chapters))}
              ${row("Stage", esc(r.stage))}
              ${row("Build", code(r.build))}
              ${row("Budget", esc(r.perf))}
              ${row("Gentle", esc(r.gentle))}
              ${row("No AI", esc(r.noAi))}
              ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
              ${row("Phone pin", esc(m.pin))}
              ${row("Phone load", esc(m.load))}
              ${row("Controls", esc(m.controls))}
              ${row("Reduced", esc(r.reduced))}
              ${row("Access", esc(r.a11y))}
              ${row("Don't", `<ul>${r.donts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`)}
              ${row("Briefs", esc(r.briefs))}
              ${row("Sketch", `<pre>${esc(r.wireframe)}</pre>`)}
              ${row("Studied", esc(r.studiedFrom))}
            </dl>
          </details>
          <button class="hl-btn ms-open" type="button" data-open="${r.id}">Play it in a page <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>`;
};

const families = FAMILIES.map((fam, i) => {
  const list = RECIPES.filter((r) => r.family === fam.id);
  if (!list.length) return "";
  return `<section class="hl-fam" id="f-${fam.id}" aria-labelledby="t-${fam.id}">
    <header class="hl-fam-head rv">
      <p class="mono">G${pad(i + 1)} · ${list.length} stor${list.length > 1 ? "ies" : "y"}</p>
      <h2 id="t-${fam.id}">${esc(fam.name)}</h2>
      <p>${esc(fam.idea)}</p>
    </header>
    <div class="ms-list">
    ${list.map(card).join("\n    ")}
    </div>
  </section>`;
}).join("\n");

const engFig = (e) => ({
  "css-scroll": `<i class="mf-bowl"></i><i class="mf-drop" style="left:38%;top:18%"></i><i class="mf-drop" style="left:54%;top:6%;opacity:.6"></i>`,
  "canvas-frames": [0, 1, 2, 3, 4, 5].map((i) => `<i class="mf-frame" style="left:${8 + i * 14}%;opacity:${0.25 + i * 0.15}"><b style="transform:scaleX(${Math.cos(i * 0.5).toFixed(2)})"></b></i>`).join(""),
  "image-swap": `<i class="mf-ph" style="left:10%;top:16%"></i><i class="mf-ph mf-door" style="left:30%;top:24%"></i>`,
  "svg-path": `<svg viewBox="0 0 100 60" preserveAspectRatio="none" style="position:absolute;inset:10% 8%;width:84%;height:80%"><path d="M5 50 C 30 0, 50 60, 95 10" fill="none" stroke="var(--accent)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`,
  "tap-steps": `<i class="mf-chip" style="left:10%"></i><i class="mf-chip on" style="left:38%"></i><i class="mf-chip" style="left:66%"></i><i class="mf-ph" style="left:30%;top:14%;width:40%;height:44%"></i>`,
})[e];

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Motion Stories Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} scroll-driven product stories in ${FAMILIES.length} families, each a working demo on desktop and on a phone: ingredients falling into a bowl, a burger building itself, a can turning through its flavours, a colourway slider, a film scrubbed on a canvas, a villa walked room by room. With the asset prompts to make each one, a no-AI version, a phone plan and a reduced-motion plan.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
${ASK_CSS}
.hl-k { flex-wrap: wrap; gap: 6px 24px; }
.hl-dlist.ms-engines { grid-template-columns: repeat(${ENGINES.length}, minmax(0, 1fr)); }
.hl-plist.ms-plist { grid-template-columns: repeat(${LAYOUTS.length}, minmax(0, 1fr)); }
@media (max-width: 1100px) { .hl-dlist.ms-engines, .hl-plist.ms-plist { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 36px; } }
@media (max-width: 560px) { .hl-dlist.ms-engines, .hl-plist.ms-plist { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.mf-bowl { left: 26%; bottom: 14%; width: 48%; height: 30%; border-radius: 0 0 999px 999px; background: var(--ink); }
.mf-drop { width: 22px; height: 22px; border-radius: 6px; background: var(--accent); }
.mf-frame { top: 24%; width: 12%; height: 52%; border-radius: 3px; background: var(--paper-3); display: grid; place-items: center; }
.mf-frame b { width: 50%; height: 70%; border-radius: 3px; background: var(--ink); }
.mf-ph { width: 50%; height: 58%; border-radius: 4px; background: linear-gradient(150deg, #c07a4f, #5a3a2b); }
.mf-door { clip-path: inset(10% 26% 0 26% round 40px 40px 0 0); background: linear-gradient(150deg, #8aa1b1, #2f3e4a); }
.mf-chip { bottom: 14%; width: 24%; height: 16%; border-radius: 999px; border: 1.5px solid var(--ink); }
.mf-chip.on { background: var(--ink); }
.ms-rm { margin-left: auto; display: inline-flex; gap: 8px; align-items: center; }
.ms-rm + .hl-count { margin-left: 0; }
.ms-runtime { padding: 0 var(--gutter) clamp(40px, 6vw, 80px); }
.ms-runtime .hl-prules pre { margin: 0 0 14px; font: 400 12px/1.55 var(--mono); white-space: pre; overflow-x: auto; background: var(--paper-2); padding: 14px 16px; border-radius: 6px; }
.ms-runtime h3 { font: 500 13px/1 var(--mono); text-transform: uppercase; letter-spacing: .06em; color: var(--muted); margin: 18px 0 10px; }

.ms-list { display: grid; gap: clamp(72px, 9vw, 140px); }
.ms-card { min-width: 0; }
.ms-card[hidden] { display: none; }
.ms-stages { display: grid; grid-template-columns: minmax(0, 3.413fr) minmax(0, 1fr); gap: clamp(14px, 2vw, 28px); align-items: start; }
.sx-fit { position: relative; overflow: hidden; border-radius: 12px; background: var(--paper-2); box-shadow: 0 0 0 1px var(--rule), 0 30px 60px -44px rgba(21, 19, 15, .5); }
.ms-desk .sx-fit { aspect-ratio: 1280 / 720; }
.ms-phone .sx-fit { aspect-ratio: 375 / 667; border-radius: 20px; box-shadow: 0 0 0 5px #2b2926, 0 30px 60px -40px rgba(21, 19, 15, .6); }
.ms-phone > .mono { margin: 14px 0 0; color: var(--muted); text-align: center; }
.sx-fit .sx-demo { position: absolute; left: 0; top: 0; }
.ms-scrub { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px; margin-top: 18px; padding-bottom: 14px; border-bottom: 1px solid var(--rule); }
.ms-play { min-height: 40px; padding: 0 18px; border-radius: 999px; border: 1px solid var(--ink); background: var(--ink); color: var(--paper); font-size: 14px; cursor: pointer; display: inline-flex; gap: 8px; align-items: center; }
.ms-play[aria-pressed="true"] { background: transparent; color: var(--ink); }
.ms-range { display: inline-flex; align-items: center; gap: 12px; flex: 1 1 260px; max-width: 520px; }
.ms-range .mono { color: var(--muted); }
.ms-range input { flex: 1; accent-color: var(--accent); min-height: 40px; }
.ms-hint { color: var(--muted); margin-left: auto; }
.ms-meta { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px clamp(32px, 5vw, 80px); padding-top: 22px; }
.ms-side { border-top: 1px solid var(--rule); align-self: start; }
.ms-side > details { border-bottom: 1px solid var(--rule); }
.ms-prompts summary { cursor: pointer; list-style: none; padding: 13px 0; font-size: 14px; font-weight: 500; display: flex; gap: 10px; align-items: center; }
.ms-prompts summary::-webkit-details-marker { display: none; }
.ms-prompts summary::before { content: "+"; font: 400 18px/1 var(--mono); width: 14px; transition: transform .4s var(--ease); }
.ms-prompts[open] summary::before { transform: rotate(45deg); }
.ms-prompts summary .mono { color: var(--muted); margin-left: auto; }
.ms-note { margin: 0 0 12px; font-size: 14px; color: var(--ink-2); }
.ms-pre { position: relative; }
.ms-pre pre { margin: 0; max-height: 360px; overflow: auto; font: 400 12px/1.6 var(--mono); white-space: pre-wrap; background: var(--night); color: var(--paper); padding: 46px 18px 18px; border-radius: 8px; }
.ms-cp { position: absolute; right: 10px; top: 10px; min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--night-rule); background: var(--night-2); color: var(--paper); font-size: 12.5px; cursor: pointer; }
@media (max-width: 860px) { .ms-play, .ms-range input { min-height: 44px; } .ms-cp { min-height: 44px; top: 6px; right: 6px; } .ms-pre pre { padding-top: 58px; } }
.ms-cp.is-done { background: var(--accent); border-color: var(--accent); }
.ms-assets { margin: 14px 0 16px; padding-left: 18px; font-size: 14px; color: var(--ink-2); }
.ms-assets li { margin-bottom: 4px; }
.ms-side .hl-rec dl { margin-bottom: 10px; }
.ms-side .hl-rec code { font: 400 12px/1.4 var(--mono); background: var(--paper-2); padding: 1px 5px; border-radius: 4px; }
.ms-open { float: none; display: block; }
@media (max-width: 860px) { .ms-meta { grid-template-columns: minmax(0, 1fr); } .ms-hint { margin-left: 0; } }
@media (max-width: 640px) {
  .ms-stages { grid-template-columns: minmax(0, 1fr); }
  .ms-desk { display: none; }
  .ms-phone .sx-fit { max-width: 320px; margin: 0 auto; }
}

.ms-dbody { display: flex; gap: 40px; align-items: center; justify-content: center; padding: 20px; min-height: 0; }
.ms-sc { position: relative; flex: none; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; background: #f1eee7; color: #15130f; border-radius: 10px; box-shadow: 0 40px 80px -30px rgba(0, 0, 0, .8); }
.ms-sc.ms-psc { border-radius: 26px; scrollbar-width: none; box-shadow: 0 0 0 7px #2b2926, 0 40px 80px -30px rgba(0, 0, 0, .8); }
.ms-sc.ms-psc::-webkit-scrollbar { display: none; }
.ms-pg { position: relative; }
.ms-fake { display: grid; align-content: center; gap: 14px; padding: 0 80px; font-family: var(--sans); }
.ms-fake b { font: 400 64px/1 var(--serif); letter-spacing: -.02em; }
.ms-fake p { margin: 0; max-width: 46ch; color: var(--muted); font-size: 18px; }
.ms-fake .mono { color: var(--muted); }
.is-p .ms-fake { padding: 0 22px; } .is-p .ms-fake b { font-size: 36px; } .is-p .ms-fake p { font-size: 15px; }
.ms-pw { display: flex; gap: 14px; align-items: flex-start; }
.ms-dialog[data-view="desk"] .ms-pw, .ms-dialog[data-view="phone"] .ms-dsc { display: none; }
.ms-dialog .hl-dview { display: inline-flex; }
.ms-dialog .ms-dfoot { padding: 0 var(--gutter) 14px; color: var(--night-muted); text-align: center; margin: 0; }
@media (max-width: 899px) { .ms-dialog [data-view="both"], .ms-dialog .ms-dfoot { display: none; } }
@media (max-width: 600px) { .ms-dialog .hl-dhead > span:first-child { display: none; } }
html.sx-rm .ms-play, html.sx-rm .ms-range { opacity: .4; pointer-events: none; }
${SX_BASE_CSS}
${RECIPES.map((r) => DEMOS[r.id].css).join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("stories", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Motion Stories Lab</span><span>${RECIPES.length} stories · ${FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} stories</span><em>the scroll tells.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A motion story is a full section where scrolling shows the product: ingredients fall into a bowl, a burger builds itself, a can turns through its flavours, a villa is walked room by room. Every demo below is working, live, on a desktop stage and a phone stage: scroll past it, drag the scrub, or open it in a page. Each was studied from 790 Dribbble shots in 25 searches (120 looked at closely) and the patterns sold as premium scroll prompts, then rebuilt in plain HTML, CSS and a few lines of JS. TasteKit offers one only when the brief has a real product, dish or place to stage and a niche it suits, puts it right after the hero, keeps it the page's only pin, and plans the assets with prompts you run in your own tools. It never makes them, and every recipe has a version with no AI at all.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="ms-eng-title">
    <div class="hl-depths-head rv"><p class="mono">What drives it</p><h2 id="ms-eng-title">${ENGINES.length} engines, <em>all plain web code.</em></h2></div>
    <ul class="hl-dlist ms-engines">
      ${ENGINES.map((e, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-engine-pick="${e}" aria-pressed="false"><div class="df" aria-hidden="true">${engFig(e)}</div><h3>${ENGINE[e][0]}<span>${pad(RECIPES.filter((r) => r.engine === e).length)}</span></h3><p>${ENGINE[e][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">At 375px <em>two screens at most, never sideways.</em></h2></div>
    <ul class="hl-plist ms-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><h3>${PHONE_NAME[l]}<span>${pad(RECIPES.filter((r) => r.mobile.layout === l).length)}</span></h3><p>${esc(PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${RULES.length} rules every story keeps</summary><ol>${RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${PHONE_RULES.length} rules on a phone</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${ASSET_RULES.length} rules for the assets (TasteKit plans them; you make them)</summary><ol>${ASSET_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <section class="ms-runtime" aria-label="The shared runtime">
    <details class="hl-prules"><summary>The shared runtime: a CSS scroll timeline, a 20-line fallback and a frame loader</summary>
      <h3>HTML</h3><pre>${esc(CODE.html)}</pre><h3>CSS</h3><pre>${esc(CODE.css)}</pre><h3>JS fallback</h3><pre>${esc(CODE.js)}</pre><h3>Frame sequence</h3><pre>${esc(CODE.frames)}</pre>
    </details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter stories">
    <div class="hl-fg"><span class="mono">Family</span><button class="chip" type="button" data-f="family" data-v="" aria-pressed="true">All</button>${FAMILIES.map((f) => `<button class="chip" type="button" data-f="family" data-v="${f.id}" aria-pressed="false">${esc(f.name)}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="ms-object">Product</label><select id="ms-object" class="hl-select"><option value="">Any product</option>${OBJECTS.map((o) => `<option value="${o}">${OBJECT[o]}</option>`).join("")}</select></div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <button class="chip ms-rm" type="button" data-rm aria-pressed="false">Reduced motion preview</button>
    <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a story</p>
    <h2 id="hl-use-title">Let TasteKit offer one, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>A story is offered only when the brief has a product, dish or place to stage, the niche suits one, and the motion level is expressive or cinematic. A subtle brief gets its gentle, unpinned version; a clinic, a law firm or a SaaS with nothing physical gets none, and asking anyway is answered with the reason.</p><code>decide_design({
  request: "bakery in Gulberg, croissants
    with desi butter, scroll animation"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a story or a whole family by id. The spec then carries its Motion story block, right after the hero; 'none' leaves it out.</p><code>decide_design({
  request: "…",
  story: "flavour-spin"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its build, budget, phone plan and every asset prompt, from the tool or the bundled engine.</p><code>get_story_catalog({
  id: "layer-stack"
})
node engine/cli.js \\
  story layer-stack</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog ms-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="both" aria-pressed="true">Both</button><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="false">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="ms-dbody"><div class="ms-sc ms-dsc" id="ms-dsc" tabindex="0" aria-label="Desktop page, scrolls"></div><div class="ms-pw"><div class="ms-sc ms-psc" id="ms-psc" tabindex="0" aria-label="Phone page, scrolls"></div></div></div>
  <p class="ms-dfoot mono">Scroll inside each page: the story pins, plays, then lets go into the next section.</p>
</dialog>

${foot("..", "stories")}
<script>
${SHELL_JS}
${ASK_JS}
${SX_RUNTIME}
${RECIPES.filter((r) => DEMOS[r.id].js).map((r) => `SX.hooks[${JSON.stringify(r.id)}] = ${DEMOS[r.id].js};`).join("\n")}
(() => {
  const fit = (box) => { const d = box.querySelector('.sx-demo'); if (d && box.clientWidth) d.style.zoom = box.clientWidth / +box.dataset.w; };
  const boxes = [...document.querySelectorAll('[data-demo]')];
  const ro = new ResizeObserver((es) => es.forEach((e) => { fit(e.target); SX.kick(); }));
  boxes.forEach((b) => { fit(b); ro.observe(b); SX.observe(b); });

  // scrub + play, per card (drives the desktop and the phone demo together)
  document.querySelectorAll('[data-card]').forEach((c) => {
    const s = c.querySelector('[data-scrub]'), play = c.querySelector('[data-play]'); let anim = 0;
    const set = (v) => (s.__runs || []).forEach((r) => r.manualSet(v));
    s.addEventListener('input', () => { cancelAnimationFrame(anim); play.setAttribute('aria-pressed', 'false'); set(s.value / 1000); });
    play.addEventListener('click', () => {
      if (play.getAttribute('aria-pressed') === 'true') { cancelAnimationFrame(anim); play.setAttribute('aria-pressed', 'false'); return; }
      const runs = s.__runs || []; if (!runs.length) return;
      const n = +runs[0].root.dataset.n || 3, dur = 1400 + n * 1300, t0 = performance.now();
      play.setAttribute('aria-pressed', 'true');
      const step = (t) => { const v = Math.min(1, (t - t0) / dur); set(v); s.value = Math.round(v * 1000); if (v < 1) anim = requestAnimationFrame(step); else play.setAttribute('aria-pressed', 'false'); };
      anim = requestAnimationFrame(step);
    });
  });

  // reduced-motion preview
  const rm = document.querySelector('[data-rm]');
  rm.addEventListener('click', () => { const on = !document.documentElement.classList.contains('sx-rm'); document.documentElement.classList.toggle('sx-rm', on); rm.setAttribute('aria-pressed', String(on)); SX.restill(); });

  // filters
  const state = { family: '', engine: '', object: '', niche: '' };
  const cards = [...document.querySelectorAll('.ms-card')], count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.family || c.dataset.family === state.family) && (!state.engine || c.dataset.engine === state.engine) && (!state.object || c.dataset.objects.split(' ').includes(state.object)) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
      c.hidden = !ok; if (ok) shown++;
    });
    document.querySelectorAll('.hl-fam').forEach((f) => { f.hidden = !f.querySelector('.ms-card:not([hidden])'); });
    count.textContent = shown;
    document.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v)));
    document.querySelectorAll('[data-engine-pick]').forEach((b) => b.setAttribute('aria-pressed', String(state.engine === b.dataset.enginePick)));
    boxes.forEach(fit); SX.kick();
  };
  document.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { state[b.dataset.f] = b.dataset.v; apply(); }));
  document.getElementById('hl-niche').addEventListener('change', (e) => { state.niche = e.target.value; apply(); });
  document.getElementById('ms-object').addEventListener('change', (e) => { state.object = e.target.value; apply(); });
  document.querySelectorAll('[data-engine-pick]').forEach((b) => b.addEventListener('click', () => {
    state.engine = state.engine === b.dataset.enginePick ? '' : b.dataset.enginePick; apply();
    document.querySelector('.hl-filter').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  const copy = async (b, text) => { try { await navigator.clipboard.writeText(text); b.classList.add('is-done'); setTimeout(() => b.classList.remove('is-done'), 1400); } catch {} };
  document.querySelectorAll('[data-copy-pre]').forEach((b) => b.addEventListener('click', () => copy(b, b.nextElementSibling.textContent)));

  // dialog: each demo in a real scrolling page, desktop and phone
  const dlg = document.getElementById('hl-dialog'), dsc = document.getElementById('ms-dsc'), psc = document.getElementById('ms-psc');
  let view = 'both', live = [];
  const fake = (top, phone) => '<div class="ms-fake" style="height:' + (phone ? 667 : 720) * (top ? .62 : .8) + 'px">' + (top
    ? '<p class="mono">The hero above · scroll down</p><b>The story starts below.</b><p>Scroll inside this page: the story pins, plays its chapters, then lets go.</p>'
    : '<p class="mono">The next section</p><b>And the page moves on.</b><p>Nothing else pins on a page with a story.</p>') + '</div>';
  const page = (sc, html, phone) => { sc.innerHTML = '<div class="ms-pg' + (phone ? ' is-p' : '') + '">' + fake(true, phone) + html + fake(false, phone) + '</div>'; sc.scrollTop = 0; };
  const size = () => {
    const narrow = innerWidth < 900, v = narrow && view === 'both' ? 'phone' : view, H = innerHeight - (narrow ? 110 : 150);
    dlg.dataset.view = v;
    const pk = Math.min(1, H / 667, (innerWidth - 40) / 375), room = innerWidth - 60 - (v === 'both' ? 375 * pk + 40 : 0);
    const k = Math.min(room / 1280, H / 720);
    dsc.style.width = 1280 * k + 'px'; dsc.style.height = 720 * k + 'px'; dsc.firstChild && (dsc.firstChild.style.zoom = k);
    psc.style.width = 375 * pk + 'px'; psc.style.height = 667 * pk + 'px'; psc.firstChild && (psc.firstChild.style.zoom = pk);
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
    live.forEach((r) => r.measure()); SX.kick();
  };
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; size(); }));
  [dsc, psc].forEach((sc) => sc.addEventListener('scroll', SX.kick, { passive: true }));
  let opener = null;
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const c = document.getElementById(b.dataset.open); opener = b;
    const [dd, pd] = c.querySelectorAll('.sx-demo');
    page(dsc, dd.outerHTML, false); page(psc, pd.outerHTML, true);
    document.getElementById('hl-dname').textContent = c.querySelector('.hl-name').textContent;
    document.getElementById('hl-did').textContent = b.dataset.open;
    dlg.showModal();
    live = [[dsc, false], [psc, true]].map(([sc]) => { const root = sc.querySelector('.sx-demo'); root.style.zoom = ''; root.classList.add('sx-live'); const r = new SX.Run(root, sc); r.visible = true; r.p = -1; SX.runs.add(r); return r; });
    size();
  }));
  addEventListener('resize', () => dlg.open && size());
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]') || e.target.classList.contains('ms-dbody')) dlg.close(); });
  dlg.addEventListener('close', () => { live.forEach((r) => SX.runs.delete(r)); live = []; dsc.innerHTML = ''; psc.innerHTML = ''; opener && opener.focus(); });
})();
</script>
</body>
</html>
`);
console.log(`motion stories lab: ${RECIPES.length} stories in ${FAMILIES.length} families → ${OUT}`);
