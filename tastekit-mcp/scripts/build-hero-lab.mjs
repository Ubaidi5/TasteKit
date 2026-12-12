// Builds ../hero-lab/index.html: every hero recipe in the catalog, rendered live and grouped by family,
// with its full recipe (layers, type, colour, image, satellites, phone, motion) one click away.
// Data comes from dist/data/heroes.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { HEROES, HERO_FAMILIES, HERO_PHONE_RULES, PHONE_LAYOUTS } from "../dist/data/heroes.js";
import { PHONE_CSS, PHONES } from "./hero-phone-renders.mjs";
import { LAB_CSS, PREVIEW_JS } from "./lab-shared.mjs";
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
const PHONE_NAME = { "keep-overlap": "Keeps the overlap", "visual-first": "Picture first", "text-first": "Words first", "text-on-photo": "Words on the photo", "photo-then-text": "Photo, then the shop" };
const LAYOUTS = Object.keys(PHONE_LAYOUTS).filter((l) => HEROES.some((h) => h.mobile.layout === l));
const phoneFig = (l) => ({
  "keep-overlap": `<b class="pf-w" style="top:16%">NAME</b><b class="pf-w" style="top:31%">HERE</b><span class="pf-fig" style="top:30%"></span><i class="pf-btn"></i>`,
  "visual-first": `<span class="pf-img" style="top:12%;height:30%"></span><i class="pf-l" style="top:50%;width:70%"></i><i class="pf-l" style="top:57%;width:50%"></i><i class="pf-btn"></i>`,
  "text-first": `<i class="pf-l" style="top:14%;width:72%"></i><i class="pf-l" style="top:21%;width:54%"></i><i class="pf-btn" style="top:34%"></i><span class="pf-img" style="top:52%;height:48%;border-radius:30px 30px 0 0"></span>`,
  "text-on-photo": `<span class="pf-img" style="inset:0"></span><i class="pf-l pf-on" style="top:60%;width:66%"></i><i class="pf-l pf-on" style="top:67%;width:48%"></i><i class="pf-btn pf-onb"></i>`,
  "photo-then-text": `<span class="pf-img" style="top:10%;height:50%;left:8%;right:8%;border-radius:8px"></span><i class="pf-card" style="left:8%"></i><i class="pf-card" style="left:50%"></i><i class="pf-card" style="left:92%"></i>`,
})[l];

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
  const p = PHONES[h.id]?.();
  if (p) renders.push(p.css);
  const m = h.mobile;
  const row = (k, v) => (v ? `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>` : "");
  return `<article class="hl-card" id="${h.id}" data-depth="${h.depth}" data-assets="${h.assets}" data-niches="${esc(h.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><button class="hl-copy" type="button" data-copy='hero: "${h.id}"' aria-label="Copy hero id ${h.id}">${h.id}<span aria-hidden="true">⧉</span></button></div>
        <h3 class="hl-name">${esc(h.name)}</h3>
        <p class="hl-sum">${esc(h.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(DEPTH[h.depth][0])}</li><li>${esc(ASSETS[h.assets])}</li><li>${esc(nice(h.composition))}</li><li>${h.images ? `${h.images} image${h.images > 1 ? "s" : ""}` : "no photos"}</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${h.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${h.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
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
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone type", `<span class="mono">${esc(m.headline.size)} · max ${m.headline.maxLines} line${m.headline.maxLines > 1 ? "s" : ""} · ${m.height === "100svh" ? "fills the screen (100svh)" : "content height"}</span>`)}
            ${row("Phone image", esc(m.visual))}
            ${row("Phone action", esc(m.cta))}
            ${row("Drops", m.drop.length ? esc(m.drop.join("; ")) : "Nothing; it all fits.")}
            ${row("Tablet", esc(m.tablet))}
            ${row("Watch for", esc(m.watch))}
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
<title>Hero Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${HEROES.length} hero recipes in ${HERO_FAMILIES.length} families, rendered live: what sits in front of what, how the type is tuned to the image, and what surrounds the headline.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
${BASE_CSS}
${PHONE_CSS}
${renders.join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("heroes", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Hero Lab</span><span>${HEROES.length} recipes · ${HERO_FAMILIES.length} families · ${DEPTHS.length} depth orders</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[HEROES.length] ?? HEROES.length} ways</span><em>to open a page.</em></h1>
    <p class="hl-side rv" style="--d:.15s">Each hero is a recipe, not a picture: which layer sits in front, how big the type runs and where its baseline falls, what the image must leave free, the small objects that surround the headline, and how it is rebuilt for a phone. TasteKit picks one for every brief; you can also ask for one by name.</p>
  </section>

  <section class="hl-depths" aria-labelledby="hl-depth-title">
    <div class="hl-depths-head rv"><p class="mono">What sits in front</p><h2 id="hl-depth-title">Six depth orders, <em>from flat to layered.</em></h2></div>
    <ul class="hl-dlist">
      ${DEPTHS.map((d, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-depth-pick="${d}" aria-pressed="false"><div class="df" aria-hidden="true">${depthFig(d)}</div><h3>${DEPTH[d][0]}<span>${pad(HEROES.filter((h) => h.depth === d).length)}</span></h3><p>${DEPTH[d][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt for 375px, <em>not shrunk to fit.</em></h2></div>
    <ul class="hl-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(HEROES.filter((h) => h.mobile.layout === l).length)}</span></h3><p>${esc(PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${HERO_PHONE_RULES.length} rules every hero keeps on a phone</summary><ol>${HERO_PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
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
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold">375 × 667<br>end of the first screen</span></div></div>
</dialog>

${foot("..", "heroes")}
<script>
${SHELL_JS}
(() => {
  // Fit every 1440x900 stage to its frame.
  const fit = (box) => { const s = box.querySelector('.stage'); if (s) s.style.transform = 'scale(' + box.clientWidth / 1440 + ')'; };
${PREVIEW_JS}
  const shots = document.querySelectorAll('[data-shot]');
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));
  shots.forEach((b) => { fit(b); ro.observe(b); });
  // Phone renders (shown in the cards on narrow screens) are 375px wide; zoom keeps their layout honest.
  const fitP = (box) => { const s = box.querySelector('.ph'); if (s && box.clientWidth) { s.style.zoom = box.clientWidth / 375; s.style.minHeight = '667px'; } };
  const pshots = document.querySelectorAll('[data-pshot]');
  const rp = new ResizeObserver((es) => es.forEach((e) => fitP(e.target)));
  pshots.forEach((b) => { fitP(b); rp.observe(b); });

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
    shots.forEach(fit); pshots.forEach(fitP);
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
    const p = dphone.querySelector('.ph'); if (p) { p.style.zoom = pk; p.style.minHeight = '760px'; }
    fold.style.top = 667 * pk + 'px';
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
console.log(`hero lab: ${HEROES.length} recipes in ${HERO_FAMILIES.length} families → ${OUT}`);
