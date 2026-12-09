// Builds ../hero-lab/index.html: every hero recipe in the catalog, rendered live and grouped by family,
// with its full recipe (layers, type, colour, image, satellites, phone, motion) one click away.
// Data comes from dist/data/heroes.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { HEROES, HERO_FAMILIES } from "../dist/data/heroes.js";
import { BASE_CSS, LAB_FONTS, RENDERS } from "./hero-renders.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../hero-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 29: "Twenty-nine", 30: "Thirty", 31: "Thirty-one", 32: "Thirty-two" };

const DEPTH = {
  "type-only": ["Type only", "No image. The letters are the picture, so the type has to carry the whole screen."],
  "text-over-image": ["Text over the image", "One photo fills the frame and the words sit in its quiet corner, on a scrim only where needed."],
  "subject-over-type": ["Subject over the type", "The words go behind; a cut-out subject stands in front and hides part of them. The strongest depth."],
  "type-wraps-subject": ["Type wraps the subject", "Words are placed around the subject like a poster: some behind, one in front, one see-through."],
  "side-by-side": ["Side by side", "Type and image share the screen without touching. Calm, clear, and the easiest to make responsive."],
  "floating-layers": ["Floating layers", "Cards, numbers and interface pieces float over a base, each casting its own small shadow."],
};
const ASSETS = { photo: "Photo", cutout: "Cut-out", render: "Render", ui: "Interface", none: "No image" };

const depthFig = (d) => ({
  "type-only": `<b class="df-t" style="left:12%;top:22%;font-size:64px">Aa</b><i class="df-l" style="left:12%;top:72%;width:44%"></i>`,
  "text-over-image": `<span class="df-img" style="inset:0"></span><b class="df-t df-on" style="left:10%;top:54%">Words</b>`,
  "subject-over-type": `<b class="df-t" style="left:6%;top:30%;font-size:58px;letter-spacing:-.04em">NAME</b><span class="df-fig" style="left:38%;top:14%"></span>`,
  "type-wraps-subject": `<b class="df-t" style="left:8%;top:12%">Every</b><span class="df-fig" style="left:40%;top:18%"></span><b class="df-t df-ghost" style="left:26%;top:46%">holds</b><b class="df-t" style="right:8%;top:70%">told</b>`,
  "side-by-side": `<i class="df-l" style="left:9%;top:28%;width:36%;height:12px"></i><i class="df-l" style="left:9%;top:44%;width:28%;height:12px"></i><i class="df-l" style="left:9%;top:66%;width:20%"></i><span class="df-img" style="left:56%;top:14%;right:9%;bottom:14%;border-radius:60px 60px 0 0"></span>`,
  "floating-layers": `<span class="df-card" style="left:24%;top:16%;right:24%;bottom:16%"></span><span class="df-card df-c2" style="left:8%;top:56%;width:30%;height:26%"></span><span class="df-card df-c2" style="right:8%;top:22%;width:28%;height:24%"></span>`,
})[d];

const DEPTHS = Object.keys(DEPTH).filter((d) => HEROES.some((h) => h.depth === d));
const niches = [...new Set(HEROES.flatMap((h) => h.bestFor))].sort();
const nice = (s) => s.replace(/-/g, " ");

let n = 0;
const renders = [];
const card = (h) => {
  n += 1;
  const r = RENDERS[h.id]?.();
  if (r) renders.push(r.css);
  const row = (k, v) => (v ? `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>` : "");
  return `<article class="hl-card" id="${h.id}" data-depth="${h.depth}" data-assets="${h.assets}" data-niches="${esc(h.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot>${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><button class="hl-copy" type="button" data-copy='hero: "${h.id}"' aria-label="Copy hero id ${h.id}">${h.id}<span aria-hidden="true">⧉</span></button></div>
        <h3 class="hl-name">${esc(h.name)}</h3>
        <p class="hl-sum">${esc(h.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(DEPTH[h.depth][0])}</li><li>${esc(ASSETS[h.assets])}</li><li>${esc(nice(h.composition))}</li><li>${h.images ? `${h.images} image${h.images > 1 ? "s" : ""}` : "no photos"}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${h.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${h.id}">View large <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${h.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Type", `${esc(h.type.face)}<br><span class="mono">${esc(h.type.size)} · lh ${esc(h.type.leading)} · ${esc(h.type.tracking)} · ${h.type.case === "upper" ? "caps" : "sentence"}</span>`)}
            ${row("Emphasis", esc(h.type.emphasis))}
            ${row("Placement", esc(h.type.placement))}
            ${row("Colour", esc(h.colour))}
            ${row("Image", `${esc(h.image.focal)}. ${esc(h.image.safeZone)}.<br><em>No asset?</em> ${esc(h.image.fallback)}`)}
            ${row("Around it", `<ul>${h.satellites.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`)}
            ${row("Action", esc(h.cta))}
            ${row("Phone", esc(h.mobile))}
            ${row("Motion", esc(h.motion))}
            ${row("Access", esc(h.a11y))}
            ${row("Avoid when", esc(h.avoidWhen))}
            ${row("Sketch", `<pre>${esc(h.wireframe)}</pre>`)}
            ${row("Studied", esc(h.studiedFrom))}
          </dl>
        </details></div>
      </div>
    </article>`;
};

const families = HERO_FAMILIES.map((f, i) => {
  const list = HEROES.filter((h) => h.family === f.id);
  if (!list.length) return "";
  return `<section class="hl-fam" id="f-${f.id}" aria-labelledby="t-${f.id}">
    <header class="hl-fam-head rv">
      <p class="mono">F${pad(i + 1)} · ${list.length} recipe${list.length > 1 ? "s" : ""}</p>
      <h2 id="t-${f.id}">${esc(f.name)}</h2>
      <p>${esc(f.idea)}</p>
      <p class="mono hl-fam-depth">${esc(DEPTH[f.depth][0])}</p>
    </header>
    <div class="hl-grid">
    ${list.map(card).join("\n    ")}
    </div>
  </section>`;
}).join("\n");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hero Lab · TasteKit</title>
<meta name="description" content="${HEROES.length} hero recipes in ${HERO_FAMILIES.length} families, rendered live: what sits in front of what, how the type is tuned to the image, and what surrounds the headline.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<style>
${SHELL_CSS}
.hl-intro { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0 24px; padding: clamp(48px, 9vh, 120px) var(--gutter) clamp(48px, 7vh, 88px); }
.hl-k { grid-column: 1 / -1; display: flex; justify-content: space-between; color: var(--muted); padding-bottom: 22px; margin: 0 0 clamp(32px, 6vh, 72px); border-bottom: 1px solid var(--rule); }
.hl-intro h1 { grid-column: 1 / span 9; margin: 0; font: 400 clamp(50px, 8vw, 140px)/.92 var(--serif); letter-spacing: -.035em; }
.hl-intro h1 span, .hl-intro h1 em { display: block; } .hl-intro h1 em { color: var(--muted); }
.hl-side { grid-column: 10 / -1; align-self: end; margin: 0; padding-bottom: .5em; color: var(--ink-2); max-width: 34ch; }
@media (max-width: 860px) { .hl-intro h1, .hl-side { grid-column: 1 / -1; } .hl-side { padding-top: 28px; } }

.hl-depths { padding: 0 var(--gutter) clamp(72px, 10vw, 140px); }
.hl-depths-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; border-top: 1px solid var(--ink); padding-top: 22px; margin-bottom: 36px; }
.hl-depths-head .mono { grid-column: 1 / span 3; color: var(--muted); margin: 0; }
.hl-depths-head h2 { grid-column: 4 / span 6; margin: 0; font: 400 clamp(34px, 3.6vw, 56px)/1 var(--serif); letter-spacing: -.02em; }
.hl-depths-head h2 em { color: var(--muted); }
.hl-dlist { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0; border-left: 1px solid var(--rule); }
.hl-dlist li { padding: 0 18px 0; border-right: 1px solid var(--rule); }
.hl-dlist button { all: unset; cursor: pointer; display: block; width: 100%; }
.hl-dlist button:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 6px; }
.df { position: relative; height: 140px; margin-bottom: 18px; background: var(--paper-2); border-radius: 6px; overflow: hidden; transition: background .5s var(--ease); }
.hl-dlist button:hover .df, .hl-dlist button[aria-pressed="true"] .df { background: var(--paper-3); }
.df > * { position: absolute; }
.df-t { font: 400 30px/1 var(--serif); color: var(--ink); z-index: 1; }
.df-on { color: var(--paper); z-index: 2; }
.df-ghost { color: rgba(241, 238, 231, .75); z-index: 3; }
.df-l { display: block; height: 6px; border-radius: 3px; background: var(--ink); opacity: .7; }
.df-img { background: linear-gradient(150deg, #c07a4f, #5a3a2b); }
.df-fig { width: 64px; height: 112px; border-radius: 32px 32px 6px 6px; background: var(--accent); z-index: 2; box-shadow: 0 0 0 3px var(--paper-2); }
.df-fig::before { content: ""; position: absolute; left: 16px; top: -30px; width: 32px; height: 32px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 3px var(--paper-2); }
.df-card { background: var(--paper); border-radius: 6px; box-shadow: 0 10px 22px -12px rgba(21, 19, 15, .5); }
.df-c2 { background: var(--ink); }
.hl-dlist h3 { font: 500 15px/1.25 var(--sans); margin: 0 0 6px; display: flex; justify-content: space-between; gap: 8px; }
.hl-dlist h3 span { color: var(--muted); font: 500 11px/1.4 var(--mono); }
.hl-dlist p { margin: 0; font-size: 14px; line-height: 1.45; color: var(--muted); }
@media (max-width: 1100px) { .hl-dlist { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 36px; } }
@media (max-width: 860px) { .hl-depths-head .mono, .hl-depths-head h2 { grid-column: 1 / -1; } }
@media (max-width: 560px) { .hl-dlist { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

.hl-filter { position: sticky; top: 72px; z-index: 40; display: flex; flex-wrap: wrap; gap: 10px 28px; align-items: center; padding: 14px var(--gutter); background: color-mix(in srgb, var(--paper) 90%, transparent); backdrop-filter: blur(14px); border-block: 1px solid var(--rule); }
.hl-fg { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.hl-fg > .mono { color: var(--muted); margin-right: 6px; }
.chip { min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--rule-strong); background: transparent; font-size: 13.5px; cursor: pointer; transition: background .3s var(--ease), color .3s var(--ease), border-color .3s var(--ease); }
.chip:hover { border-color: var(--ink); }
.chip[aria-pressed="true"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.hl-select { min-height: 36px; padding: 0 34px 0 14px; border-radius: 999px; border: 1px solid var(--rule-strong); background: transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%2315130f' fill='none'/%3E%3C/svg%3E") no-repeat right 14px center; appearance: none; font: inherit; font-size: 13.5px; cursor: pointer; }
.hl-count { margin-left: auto; color: var(--muted); }
@media (max-width: 860px) { .hl-filter { position: static; } .hl-count { margin-left: 0; } }

.hl-fam { padding: clamp(64px, 8vw, 120px) var(--gutter) 0; }
.hl-fam[hidden] { display: none; }
.hl-fam-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 24px; align-items: baseline; border-top: 1px solid var(--ink); padding-top: 22px; margin-bottom: clamp(32px, 4vw, 56px); }
.hl-fam-head .mono { grid-column: 1 / span 3; color: var(--muted); margin: 0; }
.hl-fam-head h2 { grid-column: 4 / span 5; margin: 0; font: 400 clamp(36px, 4vw, 64px)/1 var(--serif); letter-spacing: -.025em; }
.hl-fam-head p:not(.mono) { grid-column: 9 / span 3; margin: 0; color: var(--ink-2); font-size: 15px; }
.hl-fam-head .hl-fam-depth { grid-column: 12; text-align: right; }
@media (max-width: 1100px) { .hl-fam-head h2 { grid-column: 4 / -1; } .hl-fam-head p:not(.mono) { grid-column: 4 / -1; } .hl-fam-head .hl-fam-depth { grid-column: 1 / span 3; grid-row: 2; text-align: left; } }
@media (max-width: 860px) { .hl-fam-head > * { grid-column: 1 / -1 !important; grid-row: auto !important; } }
.hl-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(48px, 6vw, 96px) clamp(24px, 3vw, 48px); }
.hl-card { min-width: 0; }
.hl-card[hidden] { display: none; }
.hl-card:only-child, .hl-grid .hl-card:last-child:nth-child(odd) { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 32px; align-items: end; }
.hl-shot { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 12px; background: var(--paper-2); box-shadow: 0 0 0 1px var(--rule), 0 30px 60px -44px rgba(21, 19, 15, .5); }
.hl-meta { padding-top: 22px; }
.hl-row { display: flex; justify-content: space-between; align-items: center; color: var(--muted); }
.hl-copy { all: unset; cursor: pointer; display: inline-flex; gap: 8px; align-items: center; padding: 8px 0; text-transform: none; letter-spacing: .02em; color: var(--ink-2); }
.hl-copy:hover { color: var(--accent); } .hl-copy:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 4px; }
.hl-copy.is-done { color: var(--accent); }
.hl-name { font: 400 clamp(30px, 2.8vw, 44px)/1.02 var(--serif); letter-spacing: -.02em; margin: 6px 0 10px; }
.hl-sum { margin: 0; color: var(--ink-2); max-width: 58ch; }
.hl-tags { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 18px 0 0; padding: 0; }
.hl-tags li { border: 1px solid var(--rule); border-radius: 999px; padding: 5px 10px; color: var(--ink-2); }
.hl-for { margin: 14px 0 0; font-size: 14px; color: var(--ink-2); } .hl-for .mono { color: var(--muted); margin-right: 8px; }
.hl-actions { margin-top: 18px; border-top: 1px solid var(--rule); }
.hl-btn { all: unset; cursor: pointer; float: right; padding: 13px 0; font-size: 14px; font-weight: 500; }
.hl-btn:hover { color: var(--accent); } .hl-btn:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 4px; }
.hl-rec summary { cursor: pointer; list-style: none; padding: 13px 0; font-size: 14px; font-weight: 500; display: inline-flex; gap: 10px; align-items: center; }
.hl-rec summary::-webkit-details-marker { display: none; }
.hl-rec summary::before { content: "+"; font: 400 18px/1 var(--mono); width: 14px; transition: transform .4s var(--ease); }
.hl-rec[open] summary::before { transform: rotate(45deg); }
.hl-rec dl { clear: both; margin: 4px 0 0; font-size: 14px; line-height: 1.5; }
.hl-rec dl > div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 16px; padding: 11px 0; border-top: 1px solid var(--rule); }
.hl-rec dt { color: var(--muted); padding-top: 3px; } .hl-rec dd { margin: 0; color: var(--ink-2); }
.hl-rec ol, .hl-rec ul { margin: 0; padding-left: 18px; } .hl-rec small { color: var(--muted); }
.hl-rec pre { margin: 0; font: 400 11.5px/1.45 var(--mono); white-space: pre; overflow-x: auto; background: var(--paper-2); padding: 12px 14px; border-radius: 6px; }
@media (max-width: 860px) { .hl-grid { grid-template-columns: minmax(0, 1fr); } .hl-card:only-child, .hl-grid .hl-card:last-child:nth-child(odd) { display: block; } .hl-rec dl > div { grid-template-columns: minmax(0, 1fr); gap: 4px; } }

.hl-use { margin-top: clamp(96px, 12vw, 180px); background: var(--night); color: var(--paper); padding: clamp(72px, 10vw, 140px) var(--gutter); display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; }
.hl-use .mono { grid-column: 1 / span 3; color: var(--night-muted); margin: 0; }
.hl-use h2 { grid-column: 4 / span 5; margin: 0; font: 400 clamp(38px, 4.6vw, 72px)/1 var(--serif); letter-spacing: -.025em; }
.hl-use h2 em { display: block; color: var(--night-muted); }
.hl-use-body { grid-column: 4 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 40px; }
.hl-use-body div { border-top: 1px solid var(--night-rule); padding-top: 18px; }
.hl-use-body p { margin: 0 0 14px; color: var(--night-muted); font-size: 15px; }
.hl-use-body code { display: block; font: 400 12.5px/1.6 var(--mono); color: var(--paper); background: var(--night-2); padding: 14px 16px; border-radius: 6px; overflow-x: auto; white-space: pre; }
@media (max-width: 860px) { .hl-use > * { grid-column: 1 / -1 !important; } .hl-use-body { grid-template-columns: 1fr; } }

.hl-dialog { width: 100vw; max-width: 100vw; height: 100dvh; max-height: 100dvh; margin: 0; padding: 0; border: 0; background: rgba(18, 17, 16, .94); color: var(--paper); }
.hl-dialog::backdrop { background: transparent; }
.hl-dialog[open] { display: grid; grid-template-rows: auto 1fr; animation: hlIn .5s var(--ease); }
@keyframes hlIn { from { opacity: 0; } }
.hl-dhead { display: flex; justify-content: space-between; align-items: center; padding: 16px var(--gutter); border-bottom: 1px solid var(--night-rule); }
.hl-dhead b { font: 400 26px/1 var(--serif); font-weight: 400; } .hl-dhead .mono { color: var(--night-muted); margin-left: 14px; }
.hl-close { all: unset; cursor: pointer; padding: 10px 0 10px 20px; font-size: 14px; } .hl-close:focus-visible { outline: 1.5px solid var(--accent); }
.hl-dbody { display: grid; place-items: center; padding: 20px; min-height: 0; }
.hl-dshot { position: relative; overflow: hidden; border-radius: 10px; box-shadow: 0 40px 80px -30px rgba(0, 0, 0, .8); }
@media (prefers-reduced-motion: reduce) { .hl-dialog[open] { animation: none; } }

${BASE_CSS}
${renders.join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("heroes", "..")}
<main>
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Lab 01 · Hero Lab</span><span>${HEROES.length} recipes · ${HERO_FAMILIES.length} families · ${DEPTHS.length} depth orders</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[HEROES.length] ?? HEROES.length} ways</span><em>to open a page.</em></h1>
    <p class="hl-side rv" style="--d:.15s">Each hero is a recipe, not a picture: which layer sits in front, how big the type runs and where its baseline falls, what the image must leave free, and the small objects that surround the headline. TasteKit picks one for every brief; you can also ask for one by name.</p>
  </section>

  <section class="hl-depths" aria-labelledby="hl-depth-title">
    <div class="hl-depths-head rv"><p class="mono">What sits in front</p><h2 id="hl-depth-title">Six depth orders, <em>from flat to layered.</em></h2></div>
    <ul class="hl-dlist">
      ${DEPTHS.map((d, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-depth-pick="${d}" aria-pressed="false"><div class="df" aria-hidden="true">${depthFig(d)}</div><h3>${DEPTH[d][0]}<span>${pad(HEROES.filter((h) => h.depth === d).length)}</span></h3><p>${DEPTH[d][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Depth</span><button class="chip" type="button" data-f="depth" data-v="" aria-pressed="true">All</button>${DEPTHS.map((d) => `<button class="chip" type="button" data-f="depth" data-v="${d}" aria-pressed="false">${DEPTH[d][0]}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Needs</span><button class="chip" type="button" data-f="assets" data-v="" aria-pressed="true">Any</button>${Object.keys(ASSETS).filter((a) => HEROES.some((h) => h.assets === a)).map((a) => `<button class="chip" type="button" data-f="assets" data-v="${a}" aria-pressed="false">${ASSETS[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${HEROES.length}</span> of ${HEROES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <div><p>Every brief gets a hero picked for its niche, feel and fonts, plus two alternatives from other families.</p><code>decide_design({
  request: "dental clinic in Karachi"
})</code></div>
      <div><p>Ask for a recipe or a whole family by id. The spec then carries its full Hero block.</p><code>decide_design({
  request: "…",
  hero: "photo-annotation-pin"
})</code></div>
      <div><p>Browse the catalog from the tool or the bundled engine, filtered by recipe, family or niche.</p><code>get_hero_catalog({ id: "dental" })
node engine/cli.js heroes dental</code></div>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div></div>
</dialog>

${foot("..")}
<script>
${SHELL_JS}
(() => {
  // Fit every 1440x900 stage to its frame.
  const fit = (box) => { const s = box.querySelector('.stage'); if (s) s.style.transform = 'scale(' + box.clientWidth / 1440 + ')'; };
  const shots = document.querySelectorAll('[data-shot]');
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));
  shots.forEach((b) => { fit(b); ro.observe(b); });

  // Filters.
  const state = { depth: '', assets: '', niche: '' };
  const cards = [...document.querySelectorAll('.hl-card')];
  const count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.depth || c.dataset.depth === state.depth) && (!state.assets || c.dataset.assets === state.assets) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
      c.hidden = !ok; if (ok) { shown++; c.querySelector('.rv-clip')?.classList.add('in'); }
    });
    document.querySelectorAll('.hl-fam').forEach((f) => { f.hidden = !f.querySelector('.hl-card:not([hidden])'); });
    count.textContent = shown;
    document.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v)));
    document.querySelectorAll('[data-depth-pick]').forEach((b) => b.setAttribute('aria-pressed', String(state.depth === b.dataset.depthPick)));
    shots.forEach(fit);
  };
  document.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { state[b.dataset.f] = b.dataset.v; apply(); }));
  document.getElementById('hl-niche').addEventListener('change', (e) => { state.niche = e.target.value; apply(); });
  document.querySelectorAll('[data-depth-pick]').forEach((b) => b.addEventListener('click', () => {
    state.depth = state.depth === b.dataset.depthPick ? '' : b.dataset.depthPick; apply();
    document.querySelector('.hl-filter').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  // Copy the hero id as it goes into a brief.
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.classList.add('is-done'); setTimeout(() => b.classList.remove('is-done'), 1400); } catch {}
  }));

  // Large view.
  const dlg = document.getElementById('hl-dialog'), dshot = document.getElementById('hl-dshot');
  const size = () => { const k = Math.min((innerWidth - 40) / 1440, (innerHeight - 110) / 900); dshot.style.width = 1440 * k + 'px'; dshot.style.height = 900 * k + 'px'; const s = dshot.querySelector('.stage'); if (s) s.style.transform = 'scale(' + k + ')'; };
  let opener = null;
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const c = document.getElementById(b.dataset.open);
    opener = b;
    dshot.innerHTML = c.querySelector('[data-shot]').innerHTML;
    document.getElementById('hl-dname').textContent = c.querySelector('.hl-name').textContent;
    document.getElementById('hl-did').textContent = b.dataset.open;
    dlg.showModal(); size();
  }));
  addEventListener('resize', () => dlg.open && size());
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]') || e.target.classList.contains('hl-dbody')) dlg.close(); });
  dlg.addEventListener('close', () => { dshot.innerHTML = ''; opener && opener.focus(); });
})();
</script>
</body>
</html>
`);
console.log(`hero lab: ${HEROES.length} recipes in ${HERO_FAMILIES.length} families → ${OUT}`);
