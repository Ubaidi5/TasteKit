// Builds ../stats-lab/index.html: every stats recipe in the catalog, rendered live on desktop and on a phone,
// grouped by family, with its full recipe (head, each figure, arrangement, honesty, phone plan) one click away.
// Data comes from dist/data/stats.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { STATS_FAMILIES as FAMILIES, STATS_HONESTY_RULES as HONESTY_RULES, STATS_PHONE_LAYOUTS as PHONE_LAYOUTS, STATS_PHONE_RULES as PHONE_RULES, STATS_RECIPES as RECIPES } from "../dist/data/stats.js";
import { NUM_PHONE_CSS, PHONES } from "./stats-phone-renders.mjs";
import { NUM_BASE_CSS, RENDERS, STATS_FONTS } from "./stats-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../stats-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 23: "Twenty-three", 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 24: "Twenty-four" };

const CARRIER = {
  type: ["Type and rules", "Numbers set as type and held by hairlines: ruled numerals, a head beside a 2×2, one number set huge, figures in a paragraph, a ticking total."],
  cards: ["A panel or tiles", "A bar docked on the hero, a client's logo with its one result, review scores side by side."],
  chart: ["A chart", "A growth line with its moments, bars against the alternatives, where the money goes, how close the goal is."],
  photo: ["A photo beside it", "The number on or beside the thing it counts: photo tiles, numbers down a portrait, the founding year, a spec strip."],
  drawing: ["A drawing", "A line of years, a dot map of places, drawn units that fill up."],
  table: ["A table", "A statement of figures like an annual report, a report card of outside grades."],
  ui: ["The product's own UI", "A live status board read from the product, with its day bars and read time."],
};
const INTER = { static: "Still", count: "Counts once", switch: "Click to switch", scroll: "Draws on scroll", hover: "Hover", live: "Live" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo" };
const NEEDS = { numbers: "real figures with unit, period, source", series: "the figure at regular dates", change: "a before and an after", logos: "named clients and their numbers", benchmark: "a comparison with its method", breakdown: "an audited split", goal: "a goal, live total, end date", milestones: "years with a count each", places: "every place and its count", photos: "real photos of what's counted", drawings: "drawings in one style", specs: "specs with their test", live: "a live source with a timestamp", ratings: "platform scores and counts", grades: "current outside grades", segments: "the same figures per year or place", one: "the one figure that says it all" };
const PHONE_NAME = { stack: "One column", "grid-2": "Two by two", "swipe-row": "Swipe row", rows: "Label and number rows", tabs: "Tabs above the set", "chart-first": "Chart redrawn first" };

const carryFig = (c) => ({
  type: `<b class="df-t" style="left:9%;top:22%;font-size:44px">12,4</b>${[0, 1, 2].map((i) => `<i class="df-rule2" style="top:${18 + i * 0}%;left:${8 + i * 30}%;right:auto;width:1px;height:62%;top:18%"></i>`).join("")}<i class="df-rule2" style="top:82%"></i><i class="df-l" style="left:9%;top:62%;width:30%"></i>`,
  cards: `<span class="df-img" style="left:0;top:0;right:0;height:54%;border-radius:0"></span><span class="df-card" style="left:10%;top:40%;width:80%;height:34%"></span>${[0, 1, 2].map((i) => `<i class="df-l" style="left:${16 + i * 26}%;top:52%;width:16%;z-index:2"></i>`).join("")}`,
  chart: `<svg viewBox="0 0 100 60" style="left:8%;top:14%;width:84%;height:70%" preserveAspectRatio="none" aria-hidden="true"><path d="M0 56 L18 50 L36 44 L54 30 L72 22 L100 6 L100 60 L0 60Z" fill="var(--accent)" opacity=".22"/><path d="M0 56 L18 50 L36 44 L54 30 L72 22 L100 6" fill="none" stroke="var(--accent)" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg><i class="df-rule2" style="top:84%"></i>`,
  photo: `<span class="df-img" style="left:8%;top:12%;width:36%;height:76%;border-radius:3px"></span>${[0, 1, 2].map((i) => `<i class="df-rule2" style="left:52%;right:8%;top:${30 + i * 22}%"></i><b class="df-t" style="left:52%;top:${12 + i * 22}%;font-size:24px">${["10", "15", "520"][i]}</b>`).join("")}`,
  drawing: `<svg viewBox="0 0 100 60" style="left:10%;top:12%;width:80%;height:76%" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<circle cx="${6 + (i % 10) * 9.8}" cy="${8 + Math.floor(i / 10) * 14}" r="3.4" fill="${i < 13 ? "var(--accent)" : "none"}" stroke="var(--ink)" stroke-opacity=".4"/>`).join("")}</svg>`,
  table: `${[24, 42, 60, 78].map((t) => `<i class="df-rule2" style="top:${t}%"></i><i class="df-l" style="left:10%;top:${t - 10}%;width:34%"></i><i class="df-l" style="left:72%;top:${t - 11}%;width:18%;height:8px"></i>`).join("")}`,
  ui: `<span class="df-card" style="left:8%;top:14%;right:8%;bottom:14%;background:var(--ink)"></span>${Array.from({ length: 22 }, (_, i) => `<i style="position:absolute;left:${13 + i * 3.4}%;top:44%;width:2.2%;height:18%;border-radius:1px;background:${i === 14 ? "#f5a524" : "#3ecf8e"}"></i>`).join("")}<i class="df-l" style="left:13%;top:26%;width:30%;background:var(--paper);opacity:.9"></i>`,
})[c];
const phoneFig = (l) => ({
  stack: `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 46, 68].map((t) => `<i class="pf-l" style="top:${t}%;width:44%;height:9%;opacity:.8"></i><i class="pf-acc" style="top:${t + 6}%"></i>`).join("")}`,
  "grid-2": `<i class="pf-l" style="top:10%;width:60%"></i><span class="pf-img" style="top:24%;height:58%;left:8%;right:8%;border-radius:8px;opacity:.2"></span><i style="position:absolute;left:50%;top:24%;height:58%;width:1.5px;background:var(--ink);opacity:.5"></i><i style="position:absolute;left:8%;right:8%;top:53%;height:1.5px;background:var(--ink);opacity:.5"></i>${[[14, 32], [56, 32], [14, 62], [56, 62]].map(([l, t]) => `<i class="pf-l" style="left:${l}%;top:${t}%;width:24%;height:7%"></i>`).join("")}`,
  "swipe-row": `<i class="pf-l" style="top:12%;width:60%"></i><span class="pf-img" style="top:26%;height:46%;left:8%;width:70%;border-radius:8px"></span><span class="pf-img" style="top:26%;height:46%;left:82%;width:30%;border-radius:8px;opacity:.5"></span><i class="pf-l" style="top:80%;width:16%"></i>`,
  rows: `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 38, 52, 66].map((t) => `<i class="pf-acc" style="top:${t}%"></i><i class="pf-l" style="left:10%;top:${t + 3}%;width:36%"></i><i class="pf-l" style="left:66%;top:${t + 2}%;width:24%;height:6%"></i>`).join("")}`,
  tabs: `<i class="pf-l" style="top:10%;width:50%"></i>${[0, 1, 2].map((i) => `<span class="pf-img" style="top:20%;left:${10 + i * 27}%;width:24%;height:7%;border-radius:20px;opacity:${i === 2 ? 1 : 0.35}"></span>`).join("")}${[36, 56, 76].map((t) => `<i class="pf-l" style="top:${t}%;width:46%;height:8%;opacity:.8"></i>`).join("")}`,
  "chart-first": `<i class="pf-l" style="top:10%;width:50%"></i><svg viewBox="0 0 100 60" style="position:absolute;left:10%;top:22%;width:80%;height:30%" preserveAspectRatio="none" aria-hidden="true"><path d="M0 56 L25 46 L50 34 L75 20 L100 6 L100 60 L0 60Z" fill="var(--accent)" opacity=".3"/><path d="M0 56 L25 46 L50 34 L75 20 L100 6" fill="none" stroke="var(--accent)" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg>${[62, 72, 82].map((t) => `<i class="pf-l" style="top:${t}%;width:64%;opacity:.6"></i>`).join("")}`,
})[l];

const CARRIERS = Object.keys(CARRIER).filter((c) => RECIPES.some((f) => f.show === c));
const LAYOUTS = Object.keys(PHONE_LAYOUTS).filter((l) => RECIPES.some((f) => f.mobile.layout === l));
const niches = [...new Set(RECIPES.flatMap((f) => f.bestFor))].sort();
const nice = (s) => s.replace(/-/g, " ");
let n = 0;
const renders = [];
const card = (f) => {
  n += 1;
  const r = RENDERS[f.id]?.();
  if (r) renders.push(r.css);
  const p = PHONES[f.id]?.();
  if (p) renders.push(p.css);
  const m = f.mobile;
  const row = (k, v) => (v ? `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>` : "");
  return `<article class="hl-card" id="${f.id}" data-carrier="${f.show}" data-inter="${f.interaction}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.show][0])}</li><li>${esc(INTER[f.interaction])}</li><li>${esc(STAGE[f.stage])}</li><li>${f.holds[0] === f.holds[1] ? f.holds[0] : `${f.holds[0]}–${f.holds[1]}`} figure${f.holds[1] > 1 ? "s" : ""}</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("stats section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Each figure", esc(f.figure))}
            ${row("Arrangement", esc(f.grid))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x]).join("; ")))}
            ${row("Honesty", esc(f.honesty))}
            ${row("Images", f.images ? String(f.images) : "None")}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone figures", esc(m.items))}
            ${row("Phone picture", esc(m.visual))}
            ${row("Keeps", esc(m.keep.join("; ")))}
            ${row("Drops", m.drop.length ? esc(m.drop.join("; ")) : "Nothing; it all fits.")}
            ${row("Taps", esc(m.tap))}
            ${row("Tablet", esc(m.tablet))}
            ${row("Watch for", esc(m.watch))}
            ${row("Motion", esc(f.motion))}
            ${row("Access", esc(f.a11y))}
            ${row("Avoid when", esc(f.avoidWhen))}
            ${row("Sketch", `<pre>${esc(f.wireframe)}</pre>`)}
            ${row("Studied", esc(f.studiedFrom))}
          </dl>
        </details></div>
      </div>
    </article>`;
};

const families = FAMILIES.map((fam, i) => {
  const list = RECIPES.filter((f) => f.family === fam.id);
  if (!list.length) return "";
  return `<section class="hl-fam" id="f-${fam.id}" aria-labelledby="t-${fam.id}">
    <header class="hl-fam-head rv">
      <p class="mono">G${pad(i + 1)} · ${list.length} recipe${list.length > 1 ? "s" : ""}</p>
      <h2 id="t-${fam.id}">${esc(fam.name)}</h2>
      <p>${esc(fam.idea)}</p>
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
<title>Stats Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} stats recipes in ${FAMILIES.length} families, rendered live on desktop and on a phone: what carries the numbers, how they are arranged, what each owes to stay honest, and how it rebuilds at 375px.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<link rel="stylesheet" href="${STATS_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
${ASK_CSS}
.hl-dlist.fl-closings { grid-template-columns: repeat(${CARRIERS.length}, minmax(0, 1fr)); }
.df-bar { left: 10%; height: 7%; border-radius: 3px; background: var(--accent); }
.df-rule2 { left: 10%; right: 10%; height: 1px; background: var(--ink); opacity: .25; }
.df-dot { width: 22px; height: 22px; border-radius: 50%; background: var(--paper); box-shadow: 0 0 0 2px var(--ink); }
.pf-acc { left: 10%; right: 10%; height: 9%; border-bottom: 1.5px solid var(--ink); opacity: .55; }
.pf-rl { position: absolute; left: 16%; top: 22%; bottom: 14%; width: 2px; background: var(--ink); opacity: .35; }
.pf-nd { position: absolute; left: 12%; width: 16px; height: 16px; margin-top: -4px; border-radius: 50%; background: var(--accent); }
.pf-acc::after { content: "+"; position: absolute; right: 0; bottom: 2px; font: 500 11px/1 var(--mono); }
.fl-pshot { aspect-ratio: 375 / 760; }
.fl-pshot::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 90px; background: linear-gradient(rgba(241, 238, 231, 0), var(--paper)); pointer-events: none; }
.hl-dphone .ph { min-height: 100%; }
@media (max-width: 1100px) { .hl-dlist.fl-closings { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 36px; } }
@media (max-width: 560px) { .hl-dlist.fl-closings { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
${BASE_CSS}
${NUM_BASE_CSS}
${PHONE_CSS}
${NUM_PHONE_CSS}
${renders.join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("stats", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Stats Lab</span><span>${RECIPES.length} recipes · ${FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} ways</span><em>to prove it with a number.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A stats section is not four icon cards of '10K+ Happy Customers' counting up from zero. Each recipe here was studied from 838 Dribbble shots (about 180 looked at closely) and shaped by what the number is: a total, a change, a trend, a share, a place, a grade, a live reading. Each names what it needs from the client, what it owes to stay honest (unit, period, source), and how it is rebuilt for a thumb at 375px. TasteKit only adds the section when the brief has real figures, and picks one; you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries the numbers</p><h2 id="hl-close-title">${CARRIERS.length} ways to show a figure, <em>never four icon cards.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(RECIPES.filter((f) => f.show === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>with every number on one line.</em></h2></div>
    <ul class="hl-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(RECIPES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${PHONE_RULES.length} rules every stats section keeps on a phone</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${HONESTY_RULES.length} rules every stats section keeps to stay honest</summary><ol>${HONESTY_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CARRIER[c][0].replace(/^(A|An|The) /, "").replace(/ beside it| and rules| or tiles|product's own /, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Moves</span><button class="chip" type="button" data-f="inter" data-v="" aria-pressed="true">Any</button>${Object.keys(INTER).filter((a) => RECIPES.some((f) => f.interaction === a)).map((a) => `<button class="chip" type="button" data-f="inter" data-v="${a}" aria-pressed="false">${INTER[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>A brief with real figures (years, patients, homes, uptime, money raised) gets a stats section, with a recipe picked for its niche, its feel and what the numbers are, plus two alternatives. No figures, no section.</p><code>decide_design({
  request: "clinic, 12,000 patients"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its Stats block.</p><code>decide_design({
  request: "…",
  stats: "ruled-row"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_stats_catalog({
  id: "goal-progress"
})
node engine/cli.js \
  stats goal-progress</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>rows swipe,<br>tabs switch</span></div></div>
</dialog>

${foot("..", "stats")}
<script>
${SHELL_JS}
${ASK_JS}
(() => {
  const fit = (box) => { const s = box.querySelector('.stage'); if (s) s.style.transform = 'scale(' + box.clientWidth / 1440 + ')'; };
${PREVIEW_JS}
  const shots = document.querySelectorAll('[data-shot]');
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));
  shots.forEach((b) => { fit(b); ro.observe(b); });
  const fitP = (box) => { const s = box.querySelector('.ph'); if (s && box.clientWidth) s.style.zoom = box.clientWidth / 375; };
  const pshots = document.querySelectorAll('[data-pshot]');
  const rp = new ResizeObserver((es) => es.forEach((e) => fitP(e.target)));
  pshots.forEach((b) => { fitP(b); rp.observe(b); });

  const state = { carrier: '', inter: '', niche: '' };
  const cards = [...document.querySelectorAll('.hl-card')];
  const count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.carrier || c.dataset.carrier === state.carrier) && (!state.inter || c.dataset.inter === state.inter) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
      c.hidden = !ok; if (ok) { shown++; c.querySelector('.rv-clip')?.classList.add('in'); }
    });
    document.querySelectorAll('.hl-fam').forEach((f) => { f.hidden = !f.querySelector('.hl-card:not([hidden])'); });
    count.textContent = shown;
    document.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v)));
    document.querySelectorAll('[data-close-pick]').forEach((b) => b.setAttribute('aria-pressed', String(state.carrier === b.dataset.closePick)));
    shots.forEach(fit); pshots.forEach(fitP);
  };
  document.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { state[b.dataset.f] = b.dataset.v; apply(); }));
  document.getElementById('hl-niche').addEventListener('change', (e) => { state.niche = e.target.value; apply(); });
  document.querySelectorAll('[data-close-pick]').forEach((b) => b.addEventListener('click', () => {
    state.carrier = state.carrier === b.dataset.closePick ? '' : b.dataset.closePick; apply();
    document.querySelector('.hl-filter').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));


  const dlg = document.getElementById('hl-dialog'), dshot = document.getElementById('hl-dshot'), dphone = document.getElementById('hl-dphone'), fold = document.getElementById('hl-fold');
  let pick = 'phone';
  const size = () => {
    const narrow = innerWidth < 900, view = narrow ? pick : 'both', H = innerHeight - 110;
    dlg.dataset.view = view;
    const pk = view === 'phone' ? Math.min(1, H / 760, (innerWidth - 40) / 375) : Math.min(1, H / 760);
    const room = innerWidth - 40 - (view === 'both' ? 375 * pk + 40 + 130 : 0);
    const k = Math.min(room / 1440, H / 900);
    dshot.style.width = 1440 * k + 'px'; dshot.style.height = 900 * k + 'px';
    const s = dshot.querySelector('.stage'); if (s) s.style.transform = 'scale(' + k + ')';
    dphone.style.width = 375 * pk + 'px'; dphone.style.height = 760 * pk + 'px';
    const p = dphone.querySelector('.ph'); if (p) p.style.zoom = pk;
    fold.style.top = 24 * pk + 'px';
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === pick)));
  };
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { pick = b.dataset.view; size(); }));
  let opener = null;
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const c = document.getElementById(b.dataset.open);
    opener = b;
    dshot.innerHTML = c.querySelector('[data-shot]').innerHTML;
    dphone.innerHTML = c.querySelector('[data-pshot]').innerHTML; dphone.scrollTop = 0; tkRetab(dshot); tkRetab(dphone);
    document.getElementById('hl-dname').textContent = c.querySelector('.hl-name').textContent;
    document.getElementById('hl-did').textContent = b.dataset.open;
    dlg.showModal(); size();
  }));
  addEventListener('resize', () => dlg.open && size());
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]') || e.target.classList.contains('hl-dbody')) dlg.close(); });
  dlg.addEventListener('close', () => { dshot.innerHTML = ''; dphone.innerHTML = ''; opener && opener.focus(); });
})();
</script>
</body>
</html>
`);
console.log(`stats lab: ${RECIPES.length} recipes in ${FAMILIES.length} families → ${OUT}`);
