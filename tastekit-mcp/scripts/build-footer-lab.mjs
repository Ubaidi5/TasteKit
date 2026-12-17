// Builds ../footer-lab/index.html: every footer recipe in the catalog, rendered live on desktop and on a
// phone, grouped by family, with its full recipe (closing band, links, bottom row, phone plan) one click away.
// Data comes from dist/data/footers.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { FOOTER_FAMILIES, FOOTER_PHONE_LAYOUTS, FOOTER_PHONE_RULES, FOOTERS } from "../dist/data/footers.js";
import { FOOT_PHONE_CSS, PHONES } from "./footer-phone-renders.mjs";
import { FOOT_BASE_CSS, RENDERS } from "./footer-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";
// Footers sit far down every card: their photos load as they come near.
const lazy = (html) => html.replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy"');

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../footer-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 14: "Fourteen", 15: "Fifteen", 16: "Sixteen", 17: "Seventeen", 18: "Eighteen", 19: "Nineteen", 20: "Twenty" };

const CLOSING = {
  cta: ["A call to action", "One closing line and one button. It replaces the separate CTA section above the footer."],
  newsletter: ["A newsletter", "The last ask is an email, with a real reason to give it: an offer, early access, a weekly note."],
  statement: ["A statement", "One big line the brand stands behind, sometimes with photos set into the words."],
  quote: ["A quote", "A photo band with one short quote that says what the practice is about."],
  app: ["The app", "Store badges and real app screens, for products people use on their phones."],
  contact: ["The contact", "The email, the address or today's hours, set as the biggest thing in the footer."],
  none: ["Nothing", "The footer just ends the page: links in the sky of a photo, or a link to the next page."],
};
const ASSETS = { photo: "Photo", illustration: "Drawing", cutout: "Cut-out", render: "Render", ui: "App screens", none: "No image" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo", illustration: "on a drawing" };
const PHONE_NAME = { "scene-under": "Scene underneath", "two-up-links": "Links two by two", "accordion-stack": "Accordions", "name-fit": "Name fits the width", "one-column": "One column" };

const closeFig = (c) => ({
  cta: `<i class="df-l" style="left:28%;top:22%;width:44%;height:10px"></i><i class="df-l" style="left:34%;top:36%;width:32%"></i><span class="df-btn" style="left:38%;top:50%"></span><i class="df-rule"></i>`,
  newsletter: `<span class="df-card" style="left:12%;top:14%;right:12%;height:46%;background:var(--accent)"></span><span class="df-in" style="left:42%;top:36%"></span><i class="df-rule"></i>`,
  statement: `<b class="df-t" style="left:10%;top:16%;font-size:26px">Kinder</b><span class="df-img" style="left:58%;top:22%;width:24%;height:14%;border-radius:3px"></span><b class="df-t" style="left:22%;top:44%;font-size:26px">Closer.</b><i class="df-rule"></i>`,
  quote: `<span class="df-img" style="left:0;right:0;top:0;height:56%"></span><i class="df-l df-on" style="left:24%;top:22%;width:52%"></i><i class="df-l df-on" style="left:32%;top:32%;width:36%"></i>`,
  app: `<span class="df-ph" style="left:30%;top:20%;transform:rotate(-12deg)"></span><span class="df-ph" style="left:56%;top:20%;transform:rotate(12deg)"></span><span class="df-ph" style="left:43%;top:12%"></span><i class="df-rule"></i>`,
  contact: `<b class="df-t" style="left:8%;top:30%;font-size:21px;letter-spacing:-.02em">hello@name.pk</b><i class="df-l" style="left:8%;top:22%;width:20%;height:4px"></i><i class="df-rule"></i>`,
  none: `<span class="df-img" style="inset:0;background:linear-gradient(#dfe6e4 0 40%, #9aa79a 40% 70%, #6d7a5c 70%)"></span><i class="df-l" style="left:8%;top:14%;width:30%;height:5px"></i><i class="df-l" style="left:60%;top:14%;width:12%;height:5px"></i><i class="df-l" style="left:78%;top:14%;width:12%;height:5px"></i>`,
})[c];
const phoneFig = (l) => ({
  "scene-under": `<i class="pf-l" style="top:10%;width:64%"></i><i class="pf-l" style="top:18%;width:40%;left:10%"></i><i class="pf-l" style="top:28%;width:30%"></i><i class="pf-l" style="top:28%;width:30%;left:54%"></i><span class="pf-img" style="top:62%;bottom:0;background:linear-gradient(#f7b98a, #8f8fd0)"></span>`,
  "two-up-links": `<i class="pf-btn" style="top:12%;bottom:auto"></i><i class="pf-l" style="top:30%;width:30%"></i><i class="pf-l" style="top:30%;width:30%;left:54%"></i><i class="pf-l" style="top:38%;width:24%"></i><i class="pf-l" style="top:38%;width:24%;left:54%"></i><i class="pf-l" style="top:52%;width:30%"></i><i class="pf-l" style="top:52%;width:30%;left:54%"></i>`,
  "accordion-stack": `<i class="pf-btn" style="top:10%;bottom:auto"></i>${[30, 42, 54, 66, 78].map((t) => `<i class="pf-acc" style="top:${t}%"></i>`).join("")}`,
  "name-fit": `<i class="pf-l" style="top:12%;width:60%"></i><i class="pf-l" style="top:20%;width:40%"></i><span class="pf-img" style="top:58%;height:26%;left:6%;right:6%;border-radius:8px;background:var(--accent)"></span><b class="pf-w" style="top:66%;left:10%;color:var(--paper);font-size:22px">NAME</b><span class="pf-fig" style="top:48%;left:58%;width:18%;height:34%"></span>`,
  "one-column": `<i class="pf-l" style="top:14%;width:34%;height:4px"></i><b class="pf-w" style="top:22%;font-size:15px;color:var(--ink)">hello@</b><b class="pf-w" style="top:32%;font-size:15px;color:var(--ink)">name.pk</b><i class="pf-l" style="top:52%;width:70%"></i><i class="pf-l" style="top:60%;width:70%"></i><i class="pf-l" style="top:68%;width:70%"></i>`,
})[l];

const CLOSINGS = Object.keys(CLOSING).filter((c) => FOOTERS.some((f) => f.closing === c));
const LAYOUTS = Object.keys(FOOTER_PHONE_LAYOUTS).filter((l) => FOOTERS.some((f) => f.mobile.layout === l));
const niches = [...new Set(FOOTERS.flatMap((f) => f.bestFor))].sort();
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
  return `<article class="hl-card" id="${f.id}" data-closing="${f.closing}" data-assets="${f.assets}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? lazy(r.html) : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? lazy(p.html) : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>F${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>Closes with ${esc(CLOSING[f.closing][0].toLowerCase())}</li><li>${esc(STAGE[f.stage])}</li><li>${esc(ASSETS[f.assets])}</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("footer", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Closing", esc(f.closingBand))}
            ${row("Links", esc(f.links))}
            ${row("Brand", esc(f.brand))}
            ${row("Also", `<ul>${f.extras.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`)}
            ${row("Bottom row", esc(f.legal))}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(FOOTER_PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone links", esc(m.links))}
            ${row("Phone image", esc(m.visual))}
            ${row("Taps", esc(m.tap))}
            ${row("Drops", m.drop.length ? esc(m.drop.join("; ")) : "Nothing; it all fits.")}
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

const families = FOOTER_FAMILIES.map((fam, i) => {
  const list = FOOTERS.filter((f) => f.family === fam.id);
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
<title>Footer Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${FOOTERS.length} footer recipes in ${FOOTER_FAMILIES.length} families, rendered live on desktop and on a phone: what closes the page, how the links are grouped, and how it all rebuilds at 375px.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
${ASK_CSS}
.hl-dlist.fl-closings { grid-template-columns: repeat(${CLOSINGS.length}, minmax(0, 1fr)); }
.df-btn { width: 24%; height: 14px; border-radius: 7px; background: var(--accent); }
.df-rule { left: 8%; right: 8%; bottom: 16%; height: 1px; background: var(--ink); opacity: .25; }
.df-in { width: 46%; height: 14px; border-radius: 7px; background: var(--paper); }
.df-ph { width: 22%; height: 70%; border-radius: 8px; background: var(--paper); box-shadow: 0 0 0 2px var(--ink); }
.pf-acc { left: 10%; right: 10%; height: 9%; border-bottom: 1.5px solid var(--ink); opacity: .55; }
.pf-acc::after { content: "+"; position: absolute; right: 0; bottom: 2px; font: 500 11px/1 var(--mono); }
.fl-pshot { aspect-ratio: 375 / 760; }
.fl-pshot::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 90px; background: linear-gradient(rgba(241, 238, 231, 0), var(--paper)); pointer-events: none; }
.hl-dphone .ph { min-height: 100%; }
@media (max-width: 1100px) { .hl-dlist.fl-closings { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 36px; } }
@media (max-width: 560px) { .hl-dlist.fl-closings { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
${BASE_CSS}
${FOOT_BASE_CSS}
${PHONE_CSS}
${FOOT_PHONE_CSS}
${renders.join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("footers", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Footer Lab</span><span>${FOOTERS.length} recipes · ${FOOTER_FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[FOOTERS.length] ?? FOOTERS.length} ways</span><em>to close a page.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A footer is not four columns of links. Each recipe is the last thing the page asks for, the stage it sits on, how the links are grouped, what surrounds them, and how all of it is rebuilt for a thumb at 375px. TasteKit picks one for every brief; you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What closes the page</p><h2 id="hl-close-title">${CLOSINGS.length} last asks, <em>from a button to nothing at all.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CLOSINGS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${closeFig(c)}</div><h3>${CLOSING[c][0]}<span>${pad(FOOTERS.filter((f) => f.closing === c).length)}</span></h3><p>${CLOSING[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt for a thumb, <em>one column at 375px.</em></h2></div>
    <ul class="hl-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(FOOTERS.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(FOOTER_PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${FOOTER_PHONE_RULES.length} rules every footer keeps on a phone</summary><ol>${FOOTER_PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Closes with</span><button class="chip" type="button" data-f="closing" data-v="" aria-pressed="true">All</button>${CLOSINGS.map((c) => `<button class="chip" type="button" data-f="closing" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CLOSING[c][0].replace(/^(A|An|The) /, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Needs</span><button class="chip" type="button" data-f="assets" data-v="" aria-pressed="true">Any</button>${Object.keys(ASSETS).filter((a) => FOOTERS.some((f) => f.assets === a)).map((a) => `<button class="chip" type="button" data-f="assets" data-v="${a}" aria-pressed="false">${ASSETS[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${FOOTERS.length}</span> of ${FOOTERS.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>Every brief gets a footer picked for its niche and feel, plus two alternatives. When it closes with a call to action, the separate CTA section goes.</p><code>decide_design({
  request: "café in Lahore"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its Footer block.</p><code>decide_design({
  request: "…",
  footer: "visit-map-hours"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_footer_catalog({ id: "restaurant" })
node engine/cli.js footers restaurant</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>the accordions open</span></div></div>
</dialog>

${foot("..", "footers")}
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

  const state = { closing: '', assets: '', niche: '' };
  const cards = [...document.querySelectorAll('.hl-card')];
  const count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.closing || c.dataset.closing === state.closing) && (!state.assets || c.dataset.assets === state.assets) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
      c.hidden = !ok; if (ok) { shown++; c.querySelector('.rv-clip')?.classList.add('in'); }
    });
    document.querySelectorAll('.hl-fam').forEach((f) => { f.hidden = !f.querySelector('.hl-card:not([hidden])'); });
    count.textContent = shown;
    document.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v)));
    document.querySelectorAll('[data-close-pick]').forEach((b) => b.setAttribute('aria-pressed', String(state.closing === b.dataset.closePick)));
    shots.forEach(fit); pshots.forEach(fitP);
  };
  document.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { state[b.dataset.f] = b.dataset.v; apply(); }));
  document.getElementById('hl-niche').addEventListener('change', (e) => { state.niche = e.target.value; apply(); });
  document.querySelectorAll('[data-close-pick]').forEach((b) => b.addEventListener('click', () => {
    state.closing = state.closing === b.dataset.closePick ? '' : b.dataset.closePick; apply();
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
console.log(`footer lab: ${FOOTERS.length} recipes in ${FOOTER_FAMILIES.length} families → ${OUT}`);
