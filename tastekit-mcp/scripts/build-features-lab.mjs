// Builds ../features-lab/index.html: every features recipe in the catalog, rendered live on desktop and on a
// phone, grouped by family, with its full recipe (head, item, grid, phone plan) one click away.
// Data comes from dist/data/features.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { FEATURE_FAMILIES, FEATURE_PHONE_LAYOUTS, FEATURE_PHONE_RULES, FEATURES } from "../dist/data/features.js";
import { FEAT_PHONE_CSS, PHONES } from "./features-phone-renders.mjs";
import { FEAT_BASE_CSS, RENDERS } from "./features-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../features-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 24: "Twenty-four" };

const CARRIER = {
  ui: ["A crop of the product", "Each feature shows the real screen it is about: a card, a chart, a list, cropped tight."],
  photo: ["A photo", "Each feature is a real photo of the place, the people or the work, with its name on it."],
  number: ["A number", "The feature is a figure: a big numeral, a percentage bar, a count you can check."],
  type: ["Type alone", "Rows and columns of words held by hairlines; the type does the work, no pictures needed."],
  illustration: ["A drawing", "Flat colour blocks, each with its own small drawing, for friendly products."],
  product: ["The object", "One product, shot close, with its specs set around it like a data sheet."],
};
const INTER = { static: "Still", switch: "Click to switch", hover: "Hover to switch", scroll: "Scroll story" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo" };
const ASSETS = { ui: "Product screens", photo: "Photos", illustration: "Drawings", product: "Product shots", none: "No image" };
const PHONE_NAME = { stack: "One column", "swipe-row": "Swipe row", accordion: "Accordions", unpinned: "Unpinned steps", "two-up": "Two to a row" };

const carryFig = (c) => ({
  ui: `<span class="df-card" style="left:8%;top:14%;width:40%;height:64%"></span><span class="df-card" style="left:52%;top:14%;width:40%;height:30%"></span><span class="df-card" style="left:52%;top:48%;width:40%;height:30%;background:var(--accent)"></span><i class="df-l" style="left:14%;top:26%;width:26%"></i><i class="df-l" style="left:14%;top:34%;width:18%"></i>`,
  photo: `<span class="df-img" style="left:8%;top:14%;width:40%;height:68%;border-radius:4px"></span><span class="df-img" style="left:52%;top:14%;width:40%;height:32%;border-radius:4px"></span><span class="df-img" style="left:52%;top:50%;width:40%;height:32%;border-radius:4px"></span>`,
  number: `<b class="df-t" style="left:10%;top:18%;font-size:34px">98%</b><i class="df-bar" style="top:58%;width:76%"></i><i class="df-bar" style="top:68%;width:62%"></i><i class="df-bar" style="top:78%;width:44%"></i>`,
  type: `${[20, 34, 48, 62, 76].map((t) => `<i class="df-l" style="left:10%;top:${t}%;width:54%;height:6px"></i><i class="df-rule2" style="top:${t + 8}%"></i>`).join("")}`,
  illustration: `<span class="df-card" style="left:8%;top:14%;width:40%;height:68%;background:#e5dcff"></span><span class="df-card" style="left:52%;top:14%;width:40%;height:32%;background:#ffd9e2"></span><span class="df-card" style="left:52%;top:50%;width:40%;height:32%;background:#d4f0dc"></span><i class="df-dot" style="left:22%;top:52%"></i>`,
  product: `<span class="df-img" style="left:6%;top:12%;width:42%;height:74%;border-radius:50%"></span>${[22, 38, 54, 70].map((t) => `<i class="df-l" style="left:58%;top:${t}%;width:32%"></i>`).join("")}`,
})[c];
const phoneFig = (l) => ({
  stack: `<i class="pf-l" style="top:10%;width:60%"></i><span class="pf-img" style="top:20%;height:24%;left:8%;right:8%;border-radius:8px"></span><span class="pf-img" style="top:48%;height:16%;left:8%;right:8%;border-radius:8px;opacity:.6"></span><span class="pf-img" style="top:68%;height:16%;left:8%;right:8%;border-radius:8px;opacity:.4"></span>`,
  "swipe-row": `<i class="pf-l" style="top:12%;width:60%"></i><span class="pf-img" style="top:26%;height:46%;left:8%;width:70%;border-radius:8px"></span><span class="pf-img" style="top:26%;height:46%;left:82%;width:30%;border-radius:8px;opacity:.5"></span><i class="pf-l" style="top:80%;width:16%"></i>`,
  accordion: `<i class="pf-l" style="top:10%;width:60%"></i><i class="pf-acc" style="top:18%"></i><span class="pf-img" style="top:30%;height:22%;left:10%;right:10%;border-radius:6px"></span>${[56, 66, 76].map((t) => `<i class="pf-acc" style="top:${t}%"></i>`).join("")}`,
  unpinned: `<span class="pf-img" style="top:8%;height:28%;left:8%;right:8%;border-radius:8px"></span><i class="pf-l" style="top:40%;width:54%"></i><i class="pf-l" style="top:46%;width:40%"></i><span class="pf-img" style="top:56%;height:28%;left:8%;right:8%;border-radius:8px;opacity:.6"></span>`,
  "two-up": `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 44, 64].map((t) => `<span class="pf-img" style="top:${t}%;height:16%;left:8%;width:40%;border-radius:6px"></span><span class="pf-img" style="top:${t}%;height:16%;left:52%;width:40%;border-radius:6px"></span>`).join("")}`,
})[l];

const CARRIERS = Object.keys(CARRIER).filter((c) => FEATURES.some((f) => f.carrier === c));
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
  return `<article class="hl-card" id="${f.id}" data-carrier="${f.carrier}" data-inter="${f.interaction}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>X${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.carrier][0])}</li><li>${esc(INTER[f.interaction])}${f.pins ? " · pins" : ""}</li><li>${esc(STAGE[f.stage])}</li><li>${f.items[0]}–${f.items[1]} items</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("features section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Each item", esc(f.item))}
            ${row("Grid", esc(f.grid))}
            ${row("Images", f.images ? `${f.images} · ${esc(ASSETS[f.assets])}` : esc(ASSETS[f.assets]))}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(FEATURE_PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone items", esc(m.items))}
            ${row("Phone image", esc(m.visual))}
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
<title>Features Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${FEATURES.length} features recipes in ${FEATURE_FAMILIES.length} families, rendered live on desktop and on a phone: what proves each feature, how the list is laid out, and how it rebuilds at 375px.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
${ASK_CSS}
.hl-dlist.fl-closings { grid-template-columns: repeat(${CARRIERS.length}, minmax(0, 1fr)); }
.df-bar { left: 10%; height: 7%; border-radius: 3px; background: var(--accent); }
.df-rule2 { left: 10%; right: 10%; height: 1px; background: var(--ink); opacity: .25; }
.df-dot { width: 22px; height: 22px; border-radius: 50%; background: var(--paper); box-shadow: 0 0 0 2px var(--ink); }
.pf-acc { left: 10%; right: 10%; height: 9%; border-bottom: 1.5px solid var(--ink); opacity: .55; }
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
${bar("features", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Features Lab</span><span>${FEATURES.length} recipes · ${FEATURE_FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[FEATURES.length] ?? FEATURES.length} ways</span><em>to show what you get.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A features section is not three icon cards. Each recipe here was studied from about 500 Dribbble shots and real sites: what proves each feature (a crop of the product, a photo, a number, a drawing), how the list is laid out, what moves, and how it is rebuilt for a thumb at 375px. TasteKit picks one for every brief; you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries each feature</p><h2 id="hl-close-title">${CARRIERS.length} kinds of proof, <em>never an icon in a circle.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(FEATURES.filter((f) => f.carrier === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>with nothing pinned to the screen.</em></h2></div>
    <ul class="hl-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(FEATURES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(FEATURE_PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${FEATURE_PHONE_RULES.length} rules every features section keeps on a phone</summary><ol>${FEATURE_PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CARRIER[c][0].replace(/^(A|An|The) /, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Moves</span><button class="chip" type="button" data-f="inter" data-v="" aria-pressed="true">Any</button>${Object.keys(INTER).filter((a) => FEATURES.some((f) => f.interaction === a)).map((a) => `<button class="chip" type="button" data-f="inter" data-v="${a}" aria-pressed="false">${INTER[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${FEATURES.length}</span> of ${FEATURES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>Every brief with a features slot gets a recipe picked for its niche, its feel and what it has to show, plus two alternatives. Only one section per page may pin the screen.</p><code>decide_design({
  request: "invoicing app for freelancers"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its Features block.</p><code>decide_design({
  request: "…",
  features: "amenity-ledger"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_features_catalog({ id: "switcher" })
node engine/cli.js features switcher</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>rows swipe,<br>accordions open</span></div></div>
</dialog>

${foot("..", "features")}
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
console.log(`features lab: ${FEATURES.length} recipes in ${FEATURE_FAMILIES.length} families → ${OUT}`);
