// Builds ../how-it-works-lab/index.html: every how-it-works recipe in the catalog, rendered live on desktop and on a
// phone, grouped by family, with its full recipe (head, step, arrangement, phone plan) one click away.
// Data comes from dist/data/process.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { PROCESS_FAMILIES as FEATURE_FAMILIES, PROCESS_PHONE_LAYOUTS as FEATURE_PHONE_LAYOUTS, PROCESS_PHONE_RULES as FEATURE_PHONE_RULES, PROCESS_RECIPES as FEATURES } from "../dist/data/process.js";
import { PROC_PHONE_CSS as FEAT_PHONE_CSS, PHONES } from "./process-phone-renders.mjs";
import { PROC_BASE_CSS as FEAT_BASE_CSS, RENDERS } from "./process-renders.mjs";
import { TESTI_FONTS } from "./testimonials-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../how-it-works-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 23: "Twenty-three", 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 24: "Twenty-four" };

const CARRIER = {
  type: ["The number, set large", "Numerals, rows and hairlines carry the steps: an index, one huge digit at a time, a ruled table."],
  photo: ["A photo of each step", "The place or the person at that moment: the chair, the pass, the guest room."],
  drawing: ["A drawing", "A drawn path, chapters in line drawings, a technical drawing with numbered tags."],
  ui: ["The real screen", "The product at that step: the form, the import, the terminal, the tracker you'll see."],
  object: ["The thing as it changes", "The same object at each stage, or the steps pinned as paper notes."],
  diagram: ["A diagram or a calendar", "A flowchart with branches, who hands what to whom, weeks as bars, the year as a ribbon."],
};
const INTER = { static: "Still", switch: "Click to switch", scroll: "Moves on scroll", hover: "Hover" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo" };
const NEEDS = { words: "the real steps, who and how long", ui: "a screen per step", photos: "a photo per step", object: "the object at each stage", drawings: "drawings in one style", day: "the times of the day", weeks: "week ranges", code: "commands that work" };
const PHONE_NAME = { stack: "One column", rail: "A rail down the left", "swipe-row": "Swipe row", accordion: "Accordion", "one-at-a-time": "One at a time" };

const carryFig = (c) => ({
  type: `<b class="df-t" style="left:9%;top:12%;font-size:38px">01</b><i class="df-rule2" style="top:44%"></i><b class="df-t" style="left:9%;top:52%;font-size:38px;opacity:.45">02</b>${[20, 60].map((t) => `<i class="df-l" style="left:46%;top:${t + 4}%;width:42%"></i>`).join("")}`,
  photo: `${[0, 1, 2].map((i) => `<span class="df-img" style="left:${7 + i * 30}%;top:14%;width:26%;height:58%;border-radius:3px"></span><i class="df-l" style="left:${7 + i * 30}%;top:78%;width:20%"></i>`).join("")}`,
  drawing: `<svg viewBox="0 0 100 60" style="position:absolute;inset:8% 6%;width:88%;height:84%" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="1 4" stroke-linecap="round"><path d="M2 46 C 20 46 18 16 34 16 S 58 44 70 34 S 88 12 98 14"/></svg>${[[14, 50], [46, 22], [78, 46]].map(([l, t]) => `<i class="df-dot" style="left:${l}%;top:${t}%"></i>`).join("")}`,
  ui: `<span class="df-card" style="left:10%;top:14%;width:80%;height:72%"></span>${[26, 40, 54].map((t, i) => `<i class="df-l" style="left:18%;top:${t}%;width:${[50, 60, 40][i]}%"></i>`).join("")}<i class="df-bar" style="left:18%;top:68%;width:34%"></i>`,
  object: `<span class="df-card" style="left:8%;top:18%;width:26%;height:56%;transform:rotate(-6deg)"></span><span class="df-card" style="left:37%;top:14%;width:26%;height:56%"></span><span class="df-card" style="left:66%;top:18%;width:26%;height:56%;transform:rotate(6deg);background:var(--accent)"></span>`,
  diagram: `${[0, 1, 2, 3].map((i) => `<i class="df-bar" style="left:${10 + i * 18}%;top:${18 + i * 17}%;width:${[30, 40, 34, 20][i]}%"></i>`).join("")}`,
})[c];
const phoneFig = (l) => ({
  stack: `<i class="pf-l" style="top:10%;width:60%"></i>${[22, 44, 66].map((t) => `<i class="pf-l" style="top:${t}%;width:30%;height:6px"></i><i class="pf-l" style="top:${t + 7}%;width:70%"></i>`).join("")}`,
  rail: `<i class="pf-l" style="top:10%;width:60%"></i><i class="pf-rl"></i>${[24, 46, 68].map((t) => `<i class="pf-nd" style="top:${t}%"></i><i class="pf-l" style="top:${t}%;left:30%;width:52%"></i><i class="pf-l" style="top:${t + 6}%;left:30%;width:40%"></i>`).join("")}`,
  "swipe-row": `<i class="pf-l" style="top:12%;width:60%"></i><span class="pf-img" style="top:26%;height:46%;left:8%;width:70%;border-radius:8px"></span><span class="pf-img" style="top:26%;height:46%;left:82%;width:30%;border-radius:8px;opacity:.5"></span><i class="pf-l" style="top:80%;width:16%"></i>`,
  accordion: `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 50, 60, 70].map((t, i) => `<i class="pf-acc" style="top:${t}%"></i>${i === 0 ? `<i class="pf-l" style="top:${t + 12}%;width:70%"></i><i class="pf-l" style="top:${t + 18}%;width:54%"></i>` : ""}`).join("")}`,
  "one-at-a-time": `<i class="pf-l" style="top:10%;width:50%"></i><span class="pf-img" style="top:20%;height:36%;left:8%;right:8%;border-radius:8px"></span>${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="top:62%;left:${10 + i * 22}%;width:12%;height:6%;border-radius:50%;opacity:${i === 1 ? 1 : 0.4}"></span>`).join("")}<i class="pf-l" style="top:74%;width:70%"></i>`,
})[l];

const CARRIERS = Object.keys(CARRIER).filter((c) => FEATURES.some((f) => f.visual === c));
const LAYOUTS = Object.keys(FEATURE_PHONE_LAYOUTS).filter((l) => FEATURES.some((f) => f.mobile.layout === l));
const niches = [...new Set(FEATURES.flatMap((f) => f.bestFor))].sort();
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
  return `<article class="hl-card" id="${f.id}" data-carrier="${f.visual}" data-inter="${f.interaction}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>P${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.visual][0])}</li><li>${esc(INTER[f.interaction])}${f.pins ? " · pins" : ""}</li><li>${esc(STAGE[f.stage])}</li><li>${f.steps[0]}–${f.steps[1]} steps</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("how-it-works section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Each step", esc(f.step))}
            ${row("Arrangement", esc(f.grid))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x]).join("; ")))}
            ${row("Images", f.images ? String(f.images) : "None")}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(FEATURE_PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone steps", esc(m.items))}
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

const families = FEATURE_FAMILIES.map((fam, i) => {
  const list = FEATURES.filter((f) => f.family === fam.id);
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
<title>How It Works Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${FEATURES.length} how-it-works recipes in ${FEATURE_FAMILIES.length} families, rendered live on desktop and on a phone: what carries each step, how the steps are arranged, and how it rebuilds at 375px.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<link rel="stylesheet" href="${TESTI_FONTS}">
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
${FEAT_BASE_CSS}
${PHONE_CSS}
${FEAT_PHONE_CSS}
${renders.join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("process", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>How It Works Lab</span><span>${FEATURES.length} recipes · ${FEATURE_FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[FEATURES.length] ?? FEATURES.length} ways</span><em>to show what happens next.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A how-it-works section is not three icon circles joined by a dotted line. Each recipe here was studied from 813 Dribbble shots (about 310 looked at closely): what carries each step (the number set large, a line to follow, the product at that step, the clock or the calendar, a diagram, photos or drawings, a tracker), what it needs from the client, and how it is rebuilt for a thumb at 375px. TasteKit picks one for every brief that has the section; you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries each step</p><h2 id="hl-close-title">${CARRIERS.length} ways to make steps feel real, <em>never three icon circles.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(FEATURES.filter((f) => f.visual === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>with every line turned into a rail.</em></h2></div>
    <ul class="hl-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(FEATURES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(FEATURE_PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${FEATURE_PHONE_RULES.length} rules every how-it-works section keeps on a phone</summary><ol>${FEATURE_PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CARRIER[c][0].replace(/^(A|An|The) /, "").replace(/, set large| of each step| as it changes| or a calendar/, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Moves</span><button class="chip" type="button" data-f="inter" data-v="" aria-pressed="true">Any</button>${Object.keys(INTER).filter((a) => FEATURES.some((f) => f.interaction === a)).map((a) => `<button class="chip" type="button" data-f="inter" data-v="${a}" aria-pressed="false">${INTER[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${FEATURES.length}</span> of ${FEATURES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>Every brief whose page has a how-it-works slot gets a recipe picked for its niche, its feel and what the brand can honestly supply (screens, photos, real times, a CLI), plus two alternatives.</p><code>decide_design({
  request: "a dental clinic in Lahore"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its How it works block.</p><code>decide_design({
  request: "…",
  process: "day-schedule"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_process_catalog({
  id: "status-tracker"
})
node engine/cli.js \
  process status-tracker</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>rows swipe,<br>rows open</span></div></div>
</dialog>

${foot("..", "process")}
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
console.log(`how it works lab: ${FEATURES.length} recipes in ${FEATURE_FAMILIES.length} families → ${OUT}`);
