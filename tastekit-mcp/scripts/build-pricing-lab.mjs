// Builds ../pricing-lab/index.html: every pricing recipe in the catalog, rendered live on desktop and on a phone,
// grouped by family, with its full recipe (head, each price, arrangement, phone plan) one click away.
// Data comes from dist/data/pricing.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { PRICING_FAMILIES as FEATURE_FAMILIES, PRICING_PHONE_LAYOUTS as FEATURE_PHONE_LAYOUTS, PRICING_PHONE_RULES as FEATURE_PHONE_RULES, PRICING_RECIPES as FEATURES } from "../dist/data/pricing.js";
import { PRICE_PHONE_CSS as FEAT_PHONE_CSS, PHONES } from "./pricing-phone-renders.mjs";
import { PRICE_BASE_CSS as FEAT_BASE_CSS, RENDERS } from "./pricing-renders.mjs";
import { TESTI_FONTS } from "./testimonials-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../pricing-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 23: "Twenty-three", 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 24: "Twenty-four" };

const CARRIER = {
  type: ["Type and rules", "Prices set in type held by hairlines: the unit as the headline, ruled columns, a menu, a fee schedule, one price set huge."],
  cards: ["Two cards", "Two plans as the two halves of the section, one light and one dark."],
  control: ["A control you set", "Radio rows, billing cards, a slider, a quote builder, a bill preview, amounts: the visitor sets it and the price answers."],
  photo: ["A photo of each package", "The session, the day or the room, with its price over the picture."],
  drawing: ["A drawing", "Bags that grow, a range bar with the typical case, ticket windows on a timeline."],
  table: ["A table", "Tinted plan columns running into the comparison, or a grid of services by size."],
};
const INTER = { static: "Still", switch: "Click to choose", slider: "Drag or step", hover: "Hover" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo" };
const NEEDS = { prices: "real prices, period and what's in", photos: "a photo per package", drawings: "drawings in one style", usage: "the unit you charge by", compare: "feature-by-plan values", many: "every service with its price", sizes: "a price per size", dates: "real sale windows", finance: "real finance terms", rival: "honest fees for the usual way", donate: "what each amount pays for", project: "real project ranges", single: "the one plan and all it includes" };
const PHONE_NAME = { stack: "One column", "swipe-row": "Swipe row", accordion: "Accordion", tabs: "Tabs above one plan", "total-bar": "Total in a bar" };

const carryFig = (c) => ({
  type: `<b class="df-t" style="left:9%;top:14%;font-size:34px">Rs</b>${[22, 44, 66].map((t) => `<i class="df-l" style="left:40%;top:${t}%;width:48%"></i>`).join("")}<i class="df-rule2" style="top:82%"></i>`,
  cards: `<span class="df-card" style="left:8%;top:14%;width:40%;height:72%"></span><span class="df-card" style="left:52%;top:14%;width:40%;height:72%;background:var(--ink)"></span>`,
  control: `${[18, 40, 62].map((t, i) => `<span class="df-card" style="left:10%;top:${t}%;width:52%;height:16%;${i === 1 ? "background:var(--accent)" : ""}"></span>`).join("")}<span class="df-card" style="left:68%;top:18%;width:24%;height:60%"></span>`,
  photo: `${[0, 1, 2].map((i) => `<span class="df-img" style="left:${7 + i * 30}%;top:${i === 1 ? 8 : 14}%;width:26%;height:${i === 1 ? 64 : 58}%;border-radius:3px"></span><i class="df-l" style="left:${7 + i * 30}%;top:80%;width:18%"></i>`).join("")}`,
  drawing: `${[[18, 30], [44, 44], [70, 60]].map(([l, h]) => `<span class="df-card" style="left:${l}%;bottom:22%;top:auto;width:14%;height:${h}%;border-radius:4px 4px 0 0"></span>`).join("")}<i class="df-rule2" style="top:78%"></i>`,
  table: `${[0, 1, 2].map((i) => `<span class="df-card" style="left:${34 + i * 21}%;top:10%;width:19%;height:80%;opacity:${0.35 + i * 0.25}"></span>`).join("")}${[30, 48, 66].map((t) => `<i class="df-l" style="left:8%;top:${t}%;width:22%"></i>`).join("")}`,
})[c];
const phoneFig = (l) => ({
  stack: `<i class="pf-l" style="top:10%;width:60%"></i>${[22, 50].map((t) => `<span class="pf-img" style="top:${t}%;height:22%;left:8%;right:8%;border-radius:8px;opacity:${t === 22 ? 1 : 0.5}"></span>`).join("")}<i class="pf-l" style="top:80%;width:70%"></i>`,
  "swipe-row": `<i class="pf-l" style="top:12%;width:60%"></i><span class="pf-img" style="top:26%;height:46%;left:8%;width:70%;border-radius:8px"></span><span class="pf-img" style="top:26%;height:46%;left:82%;width:30%;border-radius:8px;opacity:.5"></span><i class="pf-l" style="top:80%;width:16%"></i>`,
  accordion: `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 50, 60, 70].map((t, i) => `<i class="pf-acc" style="top:${t}%"></i>${i === 0 ? `<i class="pf-l" style="top:${t + 12}%;width:70%"></i><i class="pf-l" style="top:${t + 18}%;width:54%"></i>` : ""}`).join("")}`,
  tabs: `<i class="pf-l" style="top:10%;width:50%"></i>${[0, 1, 2].map((i) => `<span class="pf-img" style="top:20%;left:${10 + i * 27}%;width:24%;height:7%;border-radius:20px;opacity:${i === 1 ? 1 : 0.35}"></span>`).join("")}<span class="pf-img" style="top:32%;height:50%;left:8%;right:8%;border-radius:8px;opacity:.55"></span>`,
  "total-bar": `<i class="pf-l" style="top:10%;width:60%"></i>${[22, 36, 50].map((t) => `<i class="pf-l" style="top:${t}%;width:74%;height:7%;opacity:.35"></i>`).join("")}<span class="pf-img" style="top:80%;height:12%;left:0;right:0;border-radius:0"></span>`,
})[l];

const CARRIERS = Object.keys(CARRIER).filter((c) => FEATURES.some((f) => f.show === c));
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
  return `<article class="hl-card" id="${f.id}" data-carrier="${f.show}" data-inter="${f.interaction}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.show][0])}</li><li>${esc(INTER[f.interaction])}</li><li>${esc(STAGE[f.stage])}</li><li>${f.holds[0] === f.holds[1] ? f.holds[0] : `${f.holds[0]}–${f.holds[1]}`} price${f.holds[1] > 1 ? "s" : ""}</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("pricing section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Each price", esc(f.plan))}
            ${row("Arrangement", esc(f.grid))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x]).join("; ")))}
            ${row("Images", f.images ? String(f.images) : "None")}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(FEATURE_PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone prices", esc(m.items))}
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
<title>Pricing Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${FEATURES.length} pricing recipes in ${FEATURE_FAMILIES.length} families, rendered live on desktop and on a phone: what carries the prices, how they are arranged, and how it rebuilds at 375px.">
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
${bar("pricing", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Pricing Lab</span><span>${FEATURES.length} recipes · ${FEATURE_FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[FEATURES.length] ?? FEATURES.length} ways</span><em>to show what it costs.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A pricing section is not three equal cards with the middle one raised. Each recipe here was studied from 792 Dribbble shots (about 190 looked at closely) and shaped by how a business really charges: by the shop or the seat, by the project, by size, by the class, by the ticket window, once a year, or as a list of treatments read like a menu. Each names what it needs from the client and how it is rebuilt for a thumb at 375px. TasteKit picks one for every brief that has the section; you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries the prices</p><h2 id="hl-close-title">${CARRIERS.length} ways to show a price, <em>never three boxed cards.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(FEATURES.filter((f) => f.show === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>with the price always the largest thing.</em></h2></div>
    <ul class="hl-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(FEATURES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(FEATURE_PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${FEATURE_PHONE_RULES.length} rules every pricing section keeps on a phone</summary><ol>${FEATURE_PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CARRIER[c][0].replace(/^(A|An|The|Two) /, "").replace(/ you set| of each package| and rules/, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Moves</span><button class="chip" type="button" data-f="inter" data-v="" aria-pressed="true">Any</button>${Object.keys(INTER).filter((a) => FEATURES.some((f) => f.interaction === a)).map((a) => `<button class="chip" type="button" data-f="inter" data-v="${a}" aria-pressed="false">${INTER[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${FEATURES.length}</span> of ${FEATURES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>Every brief whose page has a pricing slot gets a recipe picked for its niche, its feel and how it really charges (per seat, per size, per project, one plan, tickets, fees), plus two alternatives.</p><code>decide_design({
  request: "a gym with three plans"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its Pricing block.</p><code>decide_design({
  request: "…",
  pricing: "price-matrix"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_pricing_catalog({
  id: "quote-builder"
})
node engine/cli.js \
  pricing quote-builder</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>plans swipe,<br>rows open</span></div></div>
</dialog>

${foot("..", "pricing")}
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
console.log(`pricing lab: ${FEATURES.length} recipes in ${FEATURE_FAMILIES.length} families → ${OUT}`);
