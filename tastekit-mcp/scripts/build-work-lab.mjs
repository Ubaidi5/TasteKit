// Builds ../gallery-lab/index.html: every Work / Gallery recipe in the catalog, rendered live on desktop and on a phone,
// grouped by family, with its full recipe (head, each item, arrangement, honesty, accessibility, phone plan) one click
// away. Data comes from dist/data/work.js, so the lab always matches what the engine hands to the builder. The lab is
// called "Gallery Lab" so it is never confused with the site's own "Work" link (the index of sites made with TasteKit).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { WORK_FAMILIES as FAMILIES, WORK_HONESTY_RULES as HONESTY_RULES, WORK_PHONE_LAYOUTS as PHONE_LAYOUTS, WORK_PHONE_RULES as PHONE_RULES, WORK_RECIPES as RECIPES } from "../dist/data/work.js";
import { WORK_PHONE_CSS as NUM_PHONE_CSS, PHONES } from "./work-phone-renders.mjs";
import { WORK_BASE_CSS as NUM_BASE_CSS, RENDERS, WORK_FONTS as STATS_FONTS } from "./work-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../gallery-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 23: "Twenty-three", 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 24: "Twenty-four" };

const CARRIER = {
  list: ["A list", "The names carry it: a ruled index whose rows show a preview, an archive table by year, client and service."],
  cards: ["Cards", "A few projects told big: cards that lead with the outcome, a full-screen stack, one featured case with the rest listed, a series behind its cover."],
  grid: ["A grid", "Many pictures to browse: a grid filtered by category, a masonry wall, a bento of mixed sizes, dishes by course."],
  strip: ["A strip", "The work as a sequence: a strip that pins on desktop and swipes inside itself on a phone, a filmstrip, a grid of short films."],
  listing: ["Listings", "Each item with its price and facts: homes and cars with their status, a shop's collection, a lookbook that shops its pieces."],
  compare: ["Before and after", "The change is the work: a slider or pairs, same light and crop, with the treatment, the time and the consent note."],
  map: ["A map", "Where the work stands: the projects on a map with the list beside it, a pin per project."],
  logos: ["Logos", "Who the work was for: real clients' logos, each one opening its case."],
};
const INTER = { static: "Read only", preview: "Hover preview", filter: "Filter by category", swipe: "Swipe", open: "Tap to open", drag: "Drag to compare", play: "Tap to play", shop: "Shop the items" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo" };
const KIND = { cases: "Projects", photos: "Photos", products: "Products", listings: "Listings", dishes: "Dishes", beforeAfter: "Before & after", videos: "Films" };
const NEEDS = { items: "the real items to show", photos: "real photographs of the work", outcomes: "the client's own measured outcomes", clients: "client names with permission", categories: "real categories to filter by", years: "the year of each project", prices: "real, current prices", specs: "real facts (area, size, status)", consent: "written consent for every face and body", video: "real films with a poster frame", locations: "where each project stands", drawings: "real drawings or plans", series: "photographs grouped as series", many: "a dozen or more items", stages: "photos of each stage of the build" };
const PHONE_NAME = { "thumb-rows": "Rows with thumbnails", "one-col": "One column", "two-col": "Two across", "chips-grid": "Chips over a grid", "snap-row": "Contained swipe row", "masonry-2": "Two-column masonry", "compare-stack": "Compare, stacked", "map-list": "List, then map" };

const carryFig = (c) => ({
  list: `${[18, 34, 50, 66].map((t, i) => `<i class="df-rule2" style="top:${t + 11}%"></i><b class="df-t" style="left:10%;top:${t - 2}%;font-size:15px">${["Library", "Gulberg House", "Pavilion", "Canal School"][i]}</b>`).join("")}<span class="df-img" style="left:70%;top:22%;width:18%;height:34%;border-radius:4px;transform:rotate(-4deg)"></span>`,
  cards: `${[0, 1].map((i) => `<span class="df-img" style="left:${8 + i * 43}%;top:12%;width:40%;height:52%;border-radius:4px"></span><b class="df-t" style="left:${8 + i * 43}%;top:68%;font-size:20px">${["+38%", "×2"][i]}</b><i class="df-l" style="left:${8 + i * 43}%;top:82%;width:26%;opacity:.4"></i>`).join("")}`,
  grid: `${[0, 1, 2].map((i) => `<span class="df-card" style="left:${8 + i * 18}%;top:12%;width:15%;height:7%;border-radius:20px;opacity:${i ? 0.35 : 1};background:${i ? "transparent" : "var(--ink)"}"></span>`).join("")}${[0, 1, 2, 3, 4, 5].map((i) => `<span class="df-img" style="left:${8 + (i % 3) * 29}%;top:${26 + Math.floor(i / 3) * 33}%;width:26%;height:29%;border-radius:3px"></span>`).join("")}`,
  strip: `${[0, 1, 2].map((i) => `<span class="df-img" style="left:${8 + i * 36}%;top:16%;width:${i === 2 ? 26 : 33}%;height:56%;border-radius:4px;opacity:${i === 2 ? 0.5 : 1}"></span>`).join("")}<i class="df-l" style="left:8%;top:80%;width:20%"></i><b class="df-t" style="left:70%;top:76%;font-size:14px;white-space:nowrap">2 / 7</b>`,
  listing: `${[0, 1, 2].map((i) => `<span class="df-img" style="left:${8 + i * 29}%;top:12%;width:26%;height:44%;border-radius:4px"></span><i class="df-l" style="left:${8 + i * 29}%;top:62%;width:18%"></i><b class="df-t" style="left:${8 + i * 29}%;top:69%;font-size:13px">${["4.2", "2.8", "6.5"][i]} cr</b><i class="df-l" style="left:${8 + i * 29}%;top:82%;width:22%;opacity:.35"></i>`).join("")}`,
  compare: `<span class="df-img" style="left:8%;top:12%;width:84%;height:62%;border-radius:4px;opacity:.55"></span><span class="df-img" style="left:8%;top:12%;width:42%;height:62%;border-radius:4px 0 0 4px"></span><i style="position:absolute;left:50%;top:12%;height:62%;width:2px;background:var(--paper)"></i><span class="df-dot" style="position:absolute;left:calc(50% - 11px);top:38%"></span><i class="df-l" style="left:8%;top:82%;width:40%;opacity:.4"></i>`,
  map: `<span class="df-card" style="left:8%;top:12%;width:52%;height:76%;border-radius:4px;opacity:.5"></span>${[[20, 30], [38, 46], [28, 62], [46, 24]].map(([x, y]) => `<span class="df-dot" style="position:absolute;left:${x}%;top:${y}%;width:12px;height:12px;background:var(--accent);box-shadow:none"></span>`).join("")}${[18, 34, 50, 66].map((t) => `<i class="df-l" style="left:66%;top:${t}%;width:24%"></i><i class="df-l" style="left:66%;top:${t + 6}%;width:14%;opacity:.35"></i>`).join("")}`,
  logos: `${[0, 1, 2, 3, 4, 5].map((i) => `<span class="df-card" style="left:${8 + (i % 3) * 29}%;top:${22 + Math.floor(i / 3) * 32}%;width:26%;height:22%;border-radius:4px;opacity:.6"></span><i class="df-l" style="left:${12 + (i % 3) * 29}%;top:${31 + Math.floor(i / 3) * 32}%;width:16%"></i>`).join("")}`,
})[c];
const phoneFig = (l) => ({
  "thumb-rows": `<i class="pf-l" style="top:9%;width:50%"></i>${[22, 36, 50, 64].map((t) => `<span class="pf-img" style="left:8%;top:${t}%;width:18%;height:9%;border-radius:3px"></span><i class="pf-l" style="left:32%;top:${t + 1}%;width:44%"></i><i class="pf-l" style="left:32%;top:${t + 5}%;width:30%;opacity:.35"></i><i class="pf-acc2" style="top:${t + 11}%"></i>`).join("")}`,
  "one-col": `${[8, 50].map((t) => `<span class="pf-img" style="left:8%;width:84%;top:${t}%;height:28%;border-radius:4px"></span><i class="pf-l" style="top:${t + 31}%;width:56%"></i><i class="pf-l" style="top:${t + 36}%;width:36%;opacity:.4"></i>`).join("")}`,
  "two-col": `<i class="pf-l" style="top:8%;width:50%"></i>${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="left:${8 + (i % 2) * 44}%;top:${18 + Math.floor(i / 2) * 38}%;width:40%;height:26%;border-radius:4px"></span><i class="pf-l" style="left:${8 + (i % 2) * 44}%;top:${46 + Math.floor(i / 2) * 38}%;width:26%"></i>`).join("")}`,
  "chips-grid": `<i class="pf-l" style="top:9%;width:50%"></i>${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="top:18%;left:${8 + i * 26}%;width:23%;height:6%;border-radius:20px;opacity:${i === 0 ? 1 : 0.35}"></span>`).join("")}${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="left:${8 + (i % 2) * 44}%;top:${30 + Math.floor(i / 2) * 32}%;width:40%;height:28%;border-radius:4px"></span>`).join("")}`,
  "snap-row": `<i class="pf-l" style="top:12%;width:60%"></i><span class="pf-img" style="top:22%;height:50%;left:8%;width:70%;border-radius:6px"></span><span class="pf-img" style="top:22%;height:50%;left:82%;width:30%;border-radius:6px;opacity:.5"></span><i class="pf-l" style="top:78%;width:40%"></i><i class="pf-l" style="top:86%;width:16%"></i>`,
  "masonry-2": `${[[8, 6, 24], [8, 33, 34], [8, 70, 24], [52, 6, 34], [52, 43, 22], [52, 68, 26]].map(([l, t, h]) => `<span class="pf-img" style="left:${l}%;top:${t}%;width:40%;height:${h}%;border-radius:3px"></span>`).join("")}`,
  "compare-stack": `<span class="pf-img" style="top:8%;left:8%;width:84%;height:52%;border-radius:4px;opacity:.5"></span><span class="pf-img" style="top:8%;left:8%;width:42%;height:52%;border-radius:4px 0 0 4px"></span><span class="pf-nd" style="left:calc(50% - 8px);top:34%"></span>${[66, 72, 78].map((t, i) => `<i class="pf-l" style="top:${t}%;width:${[60, 70, 44][i]}%;opacity:${i ? 0.4 : 1}"></i>`).join("")}`,
  "map-list": `<span class="pf-img" style="top:8%;left:8%;width:40%;height:6%;border-radius:20px"></span><span class="pf-img" style="top:8%;left:52%;width:40%;height:6%;border-radius:20px;opacity:.35"></span>${[22, 38, 54, 70].map((t) => `<i class="pf-l" style="left:10%;top:${t}%;width:50%"></i><i class="pf-l" style="left:10%;top:${t + 5}%;width:32%;opacity:.35"></i><i class="pf-acc2" style="top:${t + 11}%"></i>`).join("")}`,
})[l];

const CARRIERS = Object.keys(CARRIER).filter((c) => RECIPES.some((f) => f.show === c));
const LAYOUTS = Object.keys(PHONE_LAYOUTS).filter((l) => RECIPES.some((f) => f.mobile.layout === l));
const niches = [...new Set(RECIPES.flatMap((f) => f.bestFor))].sort();
const KINDS = Object.keys(KIND).filter((k) => RECIPES.some((f) => f.kinds.includes(k)));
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
  return `<article class="hl-card" id="${f.id}" data-carrier="${f.show}" data-inter="${f.interaction}" data-kinds="${f.kinds.join(" ")}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.show][0])}</li><li>${esc(INTER[f.interaction])}</li><li>${esc(STAGE[f.stage])}</li><li>${esc(f.kinds.map((k) => KIND[k]).join(" · "))}</li><li>${f.holds[0]}–${f.holds[1]} items</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("work section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Each item", esc(f.item))}
            ${row("Arrangement", esc(f.grid))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x]).join("; ")))}
            ${row("Shows", esc(f.kinds.map((k) => KIND[k].toLowerCase()).join(", ")))}
            ${row("Photos", f.images ? String(f.images) : "None: names, logos or a table")}
            ${row("Honest", esc(f.honesty))}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone items", esc(m.items))}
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
<title>Gallery Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} work and gallery recipes in ${FAMILIES.length} families, rendered live on desktop and on a phone: portfolios, case studies, galleries, listings, collections, before and after, dishes and maps of projects, each honest about whose work it is, and how it rebuilds at 375px.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<link rel="stylesheet" href="${STATS_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
${ASK_CSS}
.hl-k { flex-wrap: wrap; gap: 6px 24px; }
.hl-dlist.fl-closings { grid-template-columns: repeat(${CARRIERS.length}, minmax(0, 1fr)); }
.df-bar { left: 10%; height: 7%; border-radius: 3px; background: var(--accent); }
.df-rule2 { left: 10%; right: 10%; height: 1px; background: var(--ink); opacity: .25; }
.df-dot { width: 22px; height: 22px; border-radius: 50%; background: var(--paper); box-shadow: 0 0 0 2px var(--ink); }
.pf-acc { left: 10%; right: 10%; height: 9%; border-bottom: 1.5px solid var(--ink); opacity: .55; }
.pf-rl { position: absolute; left: 16%; top: 22%; bottom: 14%; width: 2px; background: var(--ink); opacity: .35; }
.pf-nd { position: absolute; left: 12%; width: 16px; height: 16px; margin-top: -4px; border-radius: 50%; background: var(--accent); }
.pf-acc2 { position: absolute; left: 10%; right: 10%; height: 1px; background: var(--ink); opacity: .3; }
.fl-pshot { aspect-ratio: 375 / 760; }
.fl-pshot::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 90px; background: linear-gradient(rgba(241, 238, 231, 0), var(--paper)); pointer-events: none; }
.hl-dphone .ph { min-height: 100%; }
@media (min-width: 1101px) { .hl-plist.kt-plist { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 44px; } }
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
${bar("gallery", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Gallery Lab</span><span>${RECIPES.length} recipes · ${FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} ways</span><em>to show the real work.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A work section is not a grid of stock photos with 'Our Portfolio' over it. Each recipe here was studied from 888 Dribbble shots (about 150 looked at closely) and shaped by what the business really has to show: an architect's forty projects by year, an agency's four cases with the client's own figures, a photographer's series, a dealer's cars with their prices, a shop's new collection, a clinic's before and after with the patient's written consent, a restaurant's own plates, a charity's projects on a map. Each names what it needs from the client (real work, real prices, permission to name the client, consent), how it works for keyboard and screen readers, and how it is rebuilt for a thumb at 375px: hover previews become thumbnails, filters a chip row, strips a contained swipe row, never a sideways page. TasteKit adds the section when the brief has work to show, picks one for what it is, and you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries the work</p><h2 id="hl-close-title">${CARRIERS.length} ways to show it, <em>never stock posing as the work.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(RECIPES.filter((f) => f.show === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>two across at most, never a sideways page.</em></h2></div>
    <ul class="hl-plist kt-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(RECIPES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${PHONE_RULES.length} rules every work section keeps on a phone</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${HONESTY_RULES.length} rules for showing the real work honestly, and for everyone</summary><ol>${HONESTY_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CARRIER[c][0].replace(/^(A|An|The) /, "").replace(/^real /, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Shows</span><button class="chip" type="button" data-f="kind" data-v="" aria-pressed="true">Any</button>${KINDS.map((a) => `<button class="chip" type="button" data-f="kind" data-v="${a}" aria-pressed="false">${KIND[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>A brief that has work to show (forty projects since 2004, four case studies, a new lawn collection, ten homes for sale, before and afters, signature dishes) gets a work section, with a recipe picked for what the work is, how much there is and its niche, plus two alternatives. Nothing to show yet, no section.</p><code>decide_design({
  request: "architect, 40 projects"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its Work block.</p><code>decide_design({
  request: "…",
  work: "archive-table"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_work_catalog({
  id: "dish-gallery"
})
node engine/cli.js \
  work dish-gallery</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>rows and<br>strips swipe</span></div></div>
</dialog>

${foot("..", "gallery")}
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

  const state = { carrier: '', kind: '', niche: '' };
  const cards = [...document.querySelectorAll('.hl-card')];
  const count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.carrier || c.dataset.carrier === state.carrier) && (!state.kind || c.dataset.kinds.split(' ').includes(state.kind)) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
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
console.log(`gallery lab: ${RECIPES.length} recipes in ${FAMILIES.length} families → ${OUT}`);
