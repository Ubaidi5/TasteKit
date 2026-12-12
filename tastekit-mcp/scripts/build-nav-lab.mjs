// Builds ../nav-lab/index.html: every nav (header) recipe in the catalog, rendered live on desktop (the header with a
// bit of the hero under it) and on a phone (the closed bar, then the same screen with the menu open), grouped by
// family, with its full recipe (bar, links, what opens, accessibility, phone menu) one click away. Menus, mega panels,
// palettes, drawers and sheets really open and close in the renders. Data comes from dist/data/nav.js, so the lab
// always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { NAV_A11Y_RULES as A11Y_RULES, NAV_FAMILIES as FAMILIES, NAV_PHONE_MENUS as PHONE_MENUS, NAV_PHONE_RULES as PHONE_RULES, NAV_RECIPES as RECIPES } from "../dist/data/nav.js";
import { NAV_PHONE_CSS, PHONES } from "./nav-phone-renders.mjs";
import { NAV_BASE_CSS, NAV_FONTS, RENDERS } from "./nav-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { LAB_CSS, PREVIEW_JS } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../nav-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 23: "Twenty-three", 24: "Twenty-four" };

const LAYOUT = {
  bar: ["One bar", "Logo, links and one action in a single row: done right, numbered, as plain words, or as a masthead that condenses."],
  split: ["Split around the logo", "The logo centred, the links divided left and right of it: the fashion house and hotel bar."],
  floating: ["A floating capsule", "A rounded bar that hovers over the page, blurred, with the page scrolling under it."],
  "two-tier": ["Two tiers", "A strip of facts (phone, hours, an offer) or a row of categories above or under the main bar."],
  mega: ["A mega panel", "Categories or products open a full panel of links with headings, descriptions and a photo."],
  overlay: ["The menu as a screen", "The bar holds a name and one word; the menu is a designed screen or a side panel."],
  sidebar: ["A vertical column", "The links leave the top: a fixed column beside the work, or an index of the page's sections."],
  search: ["Search in the bar", "A segmented search field or a ⌘K palette is the centre of the header."],
  bottom: ["At the bottom", "A tab bar or a floating dock within reach of the thumb."],
};
const SCROLL = { static: "Scrolls away", sticky: "Sticky", solidify: "Clear → solid", autohide: "Hides on scroll", condense: "Condenses", fixed: "Fixed" };
const STAGE = { light: "light", dark: "dark", "over-photo": "over the photo", glass: "glass" };
const NEEDS = { pages: "real page names", cta: "one real action", phone: "a phone number", hours: "opening hours", booking: "a booking link", cart: "a working cart", search: "something to search", catalog: "named categories", products: "several products", photos: "real photos", announcement: "a real offer", sections: "a long one-page site", docs: "docs and a changelog", work: "work to fill the screen" };
const MENU_NAME = { drawer: "Drawer", fullscreen: "Full screen", "top-sheet": "Top sheet", "bottom-sheet": "Bottom sheet", "tab-bar": "Tab bar", "drill-in": "Drill in", accordion: "Accordion", inline: "Inline links", "search-sheet": "Search sheet" };

const layoutFig = (l) => ({
  bar: `<i class="df-l" style="left:8%;top:14%;width:16%"></i>${[0, 1, 2].map((i) => `<i class="df-l" style="left:${44 + i * 11}%;top:14%;width:8%;opacity:.45"></i>`).join("")}<span class="df-card" style="left:78%;top:9%;width:14%;height:12%;background:var(--accent)"></span><i class="nfx-rule" style="top:28%"></i><span class="df-img" style="left:8%;right:8%;top:38%;bottom:0;border-radius:6px 6px 0 0"></span>`,
  split: `${[0, 1].map((i) => `<i class="df-l" style="left:${8 + i * 11}%;top:14%;width:8%;opacity:.45"></i>`).join("")}<b class="df-t" style="left:41%;top:6%;font-size:20px">ZAR</b>${[0, 1].map((i) => `<i class="df-l" style="left:${70 + i * 11}%;top:14%;width:8%;opacity:.45"></i>`).join("")}<i class="nfx-rule" style="top:28%"></i><span class="df-img" style="left:0;right:0;top:30%;bottom:0"></span>`,
  floating: `<span class="df-img" style="left:0;right:0;top:0;bottom:0;opacity:.35"></span><span class="df-card" style="left:20%;width:60%;top:10%;height:16%;border-radius:20px"></span><i class="df-l" style="left:25%;top:17%;width:10%"></i><span class="df-card" style="left:66%;top:12.5%;width:11%;height:11%;border-radius:20px;background:var(--accent)"></span>`,
  "two-tier": `<span class="df-card df-c2" style="left:0;right:0;top:0;height:11%;border-radius:0"></span><i class="df-l" style="left:8%;top:22%;width:16%"></i>${[0, 1, 2].map((i) => `<i class="df-l" style="left:${44 + i * 11}%;top:22%;width:8%;opacity:.45"></i>`).join("")}<span class="df-card" style="left:78%;top:17%;width:14%;height:12%;background:var(--accent)"></span><i class="nfx-rule" style="top:36%"></i>`,
  mega: `<i class="df-l" style="left:8%;top:12%;width:14%"></i>${[0, 1, 2].map((i) => `<i class="df-l" style="left:${34 + i * 12}%;top:12%;width:8%;opacity:.45"></i>`).join("")}<span class="df-card" style="left:4%;right:4%;top:24%;height:56%"></span>${[0, 1, 2].map((c) => [0, 1, 2, 3].map((r) => `<i class="df-l" style="left:${10 + c * 20}%;top:${33 + r * 10}%;width:12%;opacity:.5;height:4px;z-index:2"></i>`).join("")).join("")}<span class="df-img" style="left:70%;top:30%;width:22%;height:44%;z-index:2;border-radius:4px"></span>`,
  overlay: `<span class="df-card" style="left:0;right:0;top:0;bottom:0;border-radius:0;background:var(--accent)"></span>${[0, 1, 2, 3].map((i) => `<b class="df-t df-on" style="left:9%;top:${12 + i * 20}%;font-size:24px">${["Work", "Studio", "Journal", "Contact"][i]}</b>`).join("")}<i class="df-l" style="left:70%;top:80%;width:20%;background:var(--paper)"></i>`,
  sidebar: `<span class="df-card" style="left:0;top:0;bottom:0;width:28%;border-radius:0"></span>${[0, 1, 2, 3].map((i) => `<i class="df-l" style="left:5%;top:${16 + i * 12}%;width:${[14, 10, 12, 9][i]}%;z-index:2;${i ? "opacity:.45" : ""}"></i>`).join("")}<span class="df-img" style="left:34%;right:6%;top:8%;bottom:8%;border-radius:4px"></span>`,
  search: `<i class="df-l" style="left:6%;top:15%;width:10%"></i><span class="df-card" style="left:24%;width:52%;top:8%;height:16%;border-radius:20px"></span><span class="df-card" style="left:68%;top:10%;width:7%;height:12%;border-radius:50%;background:var(--accent)"></span><span class="df-card" style="left:24%;width:30%;top:28%;height:40%"></span>${[0, 1, 2].map((i) => `<i class="df-l" style="left:27%;top:${36 + i * 9}%;width:20%;opacity:.5;height:4px;z-index:2"></i>`).join("")}`,
  bottom: `<span class="df-img" style="left:0;right:0;top:0;bottom:0;opacity:.35"></span><span class="df-card" style="left:22%;width:56%;bottom:10%;height:16%;border-radius:12px"></span>${[0, 1, 2, 3].map((i) => `<i class="df-l" style="left:${27 + i * 12}%;bottom:17%;width:6%;height:6px;${i ? "opacity:.45" : "background:var(--accent);opacity:1"}"></i>`).join("")}`,
})[l];
const menuFig = (m) => ({
  drawer: `<i class="pf-l" style="top:6%;width:40%"></i><span class="pf-img" style="top:0;bottom:0;opacity:.3"></span><span class="nfx-pan" style="left:18%;right:0;top:0;bottom:0"></span>${[18, 30, 42, 54].map((t) => `<i class="pf-l" style="left:26%;top:${t}%;width:44%;z-index:3"></i>`).join("")}<span class="pf-btn" style="left:26%;right:8%;z-index:3"></span>`,
  fullscreen: `<span class="nfx-pan" style="inset:0;background:var(--ink)"></span>${[20, 34, 48, 62].map((t) => `<i class="pf-l pf-on" style="top:${t}%;width:${[62, 50, 70, 44][(t - 20) / 14]}%;height:10px;z-index:3"></i>`).join("")}<i class="pf-l pf-on" style="top:84%;width:40%;z-index:3;opacity:.5"></i>`,
  "top-sheet": `<i class="pf-l" style="top:6%;width:40%"></i><span class="pf-img" style="top:12%;bottom:0;opacity:.3"></span><span class="nfx-pan" style="left:0;right:0;top:12%;height:46%"></span>${[18, 28, 38].map((t) => `<i class="pf-l" style="top:${t}%;width:56%;z-index:3"></i>`).join("")}<span class="pf-btn" style="bottom:auto;top:48%;z-index:3"></span>`,
  "bottom-sheet": `<span class="pf-img" style="top:0;bottom:0;opacity:.35"></span><span class="nfx-pan" style="left:0;right:0;bottom:0;height:52%;border-radius:12px 12px 0 0"></span><i class="pf-l" style="left:40%;top:52%;width:20%;height:3px;z-index:3;opacity:.4"></i>${[60, 70, 80].map((t) => `<i class="pf-l" style="top:${t}%;width:56%;z-index:3"></i>`).join("")}`,
  "tab-bar": `<i class="pf-l" style="top:8%;width:50%"></i><i class="pf-l" style="top:18%;width:70%;opacity:.35"></i><span class="nfx-pan" style="left:0;right:0;bottom:0;height:13%"></span>${[0, 1, 2, 3, 4].map((i) => `<i class="pf-l" style="left:${8 + i * 18}%;bottom:5%;top:auto;width:10%;height:8px;z-index:3;${i ? "opacity:.4" : "background:var(--accent);opacity:1"}"></i>`).join("")}`,
  "drill-in": `<span class="nfx-pan" style="inset:0"></span><i class="pf-l" style="top:8%;width:24%;z-index:3;opacity:.5"></i><i class="pf-l" style="top:16%;width:46%;height:9px;z-index:3"></i>${[30, 42, 54, 66].map((t) => `<i class="pf-l" style="top:${t}%;width:56%;z-index:3"></i><b style="position:absolute;right:10%;top:${t - 3}%;z-index:3;font:500 13px/1 var(--mono)">›</b>`).join("")}`,
  accordion: `<span class="nfx-pan" style="inset:0"></span>${[12, 26].map((t) => `<i class="pf-l" style="top:${t}%;width:50%;z-index:3"></i>`).join("")}${[36, 44, 52].map((t) => `<i class="pf-l" style="left:18%;top:${t}%;width:44%;z-index:3;opacity:.4;height:4px"></i>`).join("")}${[62, 74].map((t) => `<i class="pf-l" style="top:${t}%;width:50%;z-index:3"></i>`).join("")}`,
  inline: `<i class="pf-l" style="top:7%;width:36%"></i>${[0, 1, 2].map((i) => `<i class="pf-l" style="left:${10 + i * 26}%;top:15%;width:20%;opacity:.55"></i>`).join("")}<span class="pf-img" style="top:26%;height:40%;left:10%;right:10%;border-radius:4px"></span>`,
  "search-sheet": `<span class="nfx-pan" style="inset:0"></span><span class="pf-card" style="left:8%;width:84%;top:8%;height:9%;z-index:3;box-shadow:inset 0 0 0 2px var(--ink)"></span>${[26, 36, 46].map((t) => `<i class="pf-l" style="top:${t}%;width:60%;z-index:3;opacity:.6"></i>`).join("")}<span class="pf-btn" style="z-index:3"></span>`,
})[m];

const LAYOUTS = Object.keys(LAYOUT).filter((l) => RECIPES.some((r) => r.layout === l));
const MENUS = Object.keys(PHONE_MENUS).filter((m) => RECIPES.some((r) => r.mobile.menu === m || r.mobile.also.includes(m)));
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
  return `<article class="hl-card" id="${f.id}" data-layout="${f.layout}" data-menu="${m.menu}" data-scroll="${f.scroll}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot nl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><button class="hl-copy" type="button" data-copy='nav: "${f.id}"' aria-label="Copy nav id ${f.id}">${f.id}<span aria-hidden="true">⧉</span></button></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(LAYOUT[f.layout][0])}</li><li>${esc(SCROLL[f.scroll])}</li><li>${esc(STAGE[f.stage])}</li><li>${f.links[0]}–${f.links[1]} links</li><li class="hl-tphone">Phone · ${esc(MENU_NAME[m.menu])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Bar", esc(f.bar))}
            ${row("Links", esc(f.linkStyle))}
            ${row("Action", esc(f.action))}
            ${row("Opens", esc(f.opens))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x]).join("; ")))}
            ${row("On a photo", { needs: "Needs a photo hero behind it", ok: "Works over a photo hero", no: "Never over a photo" }[f.onPhoto])}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(MENU_NAME[m.menu])}.</b> ${esc(PHONE_MENUS[m.menu])}${m.also.length ? `<br><small>Also pairs with: ${m.also.map((x) => esc(MENU_NAME[x])).join(", ")}</small>` : ""}`)}
            ${row("Closed bar", esc(m.bar))}
            ${row("Open menu", `<ol>${m.opened.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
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
<title>Nav Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} header recipes in ${FAMILIES.length} families, rendered live on desktop over a bit of the hero and on a phone with the menu closed and open: the bar, how it behaves on scroll, what opens from it, and a menu that works for keyboard, screen readers and thumbs.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<link rel="stylesheet" href="${NAV_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
.hl-use-body > div { min-width: 0; }
.hl-dlist.nl-layouts { grid-template-columns: repeat(${Math.min(LAYOUTS.length, 5)}, minmax(0, 1fr)); row-gap: 40px; }
.nfx-rule { left: 6%; right: 6%; height: 1px; background: var(--ink); opacity: .25; }
.nfx-pan { position: absolute; background: var(--paper); z-index: 2; box-shadow: 0 6px 14px -6px rgba(21, 19, 15, .45); }
.hl-plist.nl-menus { grid-template-columns: repeat(5, minmax(0, 1fr)); row-gap: 44px; }
.nl-pshot { aspect-ratio: 762 / 600; max-width: none; border-radius: 16px; }
.nl-pshot .ph.np { width: 762px; display: grid; grid-template-columns: 375px 375px; gap: 12px; }
.nl-pshot .npx-lbl { display: none; }
.hl-dphone .ph.np { min-height: 100%; }
@media (max-width: 1100px) { .hl-dlist.nl-layouts { grid-template-columns: repeat(3, minmax(0, 1fr)); } .hl-plist.nl-menus { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 560px) { .hl-dlist.nl-layouts, .hl-plist.nl-menus { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
${BASE_CSS}
${NAV_BASE_CSS}
${PHONE_CSS}
${NAV_PHONE_CSS}
${renders.join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("nav", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Nav Lab</span><span>${RECIPES.length} recipes · ${FAMILIES.length} families · ${MENUS.length} phone menus</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} headers</span><em>and the menus they open.</em></h1>
    <p class="hl-side rv" style="--d:.15s">Every page has a header, so TasteKit always picks one, together with the phone menu that pairs with it. Each recipe here was studied from 845 Dribbble shots (about 145 looked at closely) and shaped by what the visitor came to do: a store keeps search and the bag in reach, a clinic keeps the phone number and the Book button there, a studio lets the work fill the screen behind one word, a docs site puts search first, an app-like page puts the menu under the thumb. The renders open and close: click a Menu, a category or a search field.</p>
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What the header is</p><h2 id="hl-close-title">${LAYOUTS.length} shapes of header, <em>never five centred links and a gradient button.</em></h2></div>
    <ul class="hl-dlist nl-layouts">
      ${LAYOUTS.map((c, i) => `<li class="rv" style="--d:${(i * 0.05).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${layoutFig(c)}</div><h3>${LAYOUT[c][0]}<span>${pad(RECIPES.filter((f) => f.layout === c).length)}</span></h3><p>${LAYOUT[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">${MENUS.length} phone menus, <em>paired with the header per brief.</em></h2></div>
    <ul class="hl-plist nl-menus">
      ${MENUS.map((l, i) => `<li class="rv" style="--d:${(i * 0.05).toFixed(2)}s"><div class="pf" aria-hidden="true">${menuFig(l)}</div><h3>${MENU_NAME[l]}<span>${pad(RECIPES.filter((f) => f.mobile.menu === l).length)}</span></h3><p>${esc(PHONE_MENUS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${PHONE_RULES.length} rules every header keeps on a phone</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${A11Y_RULES.length} rules for a menu that works for everyone</summary><ol>${A11Y_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Phone menu</span><button class="chip" type="button" data-f="menu" data-v="" aria-pressed="true">All</button>${Object.keys(MENU_NAME).filter((m) => RECIPES.some((f) => f.mobile.menu === m)).map((m) => `<button class="chip" type="button" data-f="menu" data-v="${m}" aria-pressed="false">${MENU_NAME[m]}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">On scroll</span><button class="chip" type="button" data-f="scroll" data-v="" aria-pressed="true">Any</button>${Object.keys(SCROLL).filter((a) => RECIPES.some((f) => f.scroll === a)).map((a) => `<button class="chip" type="button" data-f="scroll" data-v="${a}" aria-pressed="false">${SCROLL[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <div><p>Every brief gets a header, picked for its niche, its feel, what the visitor has to do (book, buy, search, read) and the hero it sits on, with a phone menu paired to it, the extras the brief needs (bag, call, hours, language, donate) and two alternatives.</p><code>decide_design({
  request: "dental clinic, Urdu and English"
})</code></div>
      <div><p>Ask for a recipe or a whole family by id. The spec then carries its Nav block.</p><code>decide_design({
  request: "…",
  nav: "utility-strip"
})</code></div>
      <div><p>Read the full recipe, with its wireframe, phone menu and the accessibility it owes, from the tool or the bundled engine.</p><code>get_nav_catalog({
  id: "mega-columns"
})
node engine/cli.js \\
  nav mega-columns</code></div>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>closed, then<br>open: scroll<br>the phone;<br>tap Menu</span></div></div>
</dialog>

${foot("..", "nav")}
<script>
${SHELL_JS}
(() => {
  const fit = (box) => { const s = box.querySelector('.stage'); if (s) s.style.transform = 'scale(' + box.clientWidth / 1440 + ')'; };
${PREVIEW_JS}
  const shots = document.querySelectorAll('[data-shot]');
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));
  shots.forEach((b) => { fit(b); ro.observe(b); });
  const fitP = (box) => { const s = box.querySelector('.ph'); if (s && box.clientWidth) s.style.zoom = box.clientWidth / 762; };
  const pshots = document.querySelectorAll('[data-pshot]');
  const rp = new ResizeObserver((es) => es.forEach((e) => fitP(e.target)));
  pshots.forEach((b) => { fitP(b); rp.observe(b); });

  // Menus in the renders really open and close: a [data-nv-toggle] flips .is-open on its [data-nv] screen.
  const setOpen = (root, open) => {
    root.classList.toggle('is-open', open);
    if (!open) root.classList.remove('is-deep');
    root.querySelectorAll('[data-nv-toggle]').forEach((b) => b.hasAttribute('aria-expanded') && b.setAttribute('aria-expanded', String(open)));
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-nv-toggle]');
    if (t) { const r = t.closest('[data-nv]'); if (r && !r.classList.contains('npx-still')) setOpen(r, !r.classList.contains('is-open')); return; }
    const d = e.target.closest('[data-nv-deep]'); if (d) { d.closest('[data-nv]')?.classList.add('is-deep'); return; }
    const k = e.target.closest('[data-nv-back]'); if (k) k.closest('[data-nv]')?.classList.remove('is-deep');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.npx-s.is-open:not(.npx-still)').forEach((r) => setOpen(r, false)); });

  const state = { menu: '', scroll: '', layout: '', niche: '' };
  const cards = [...document.querySelectorAll('.hl-card')];
  const count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.menu || c.dataset.menu === state.menu) && (!state.scroll || c.dataset.scroll === state.scroll) && (!state.layout || c.dataset.layout === state.layout) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
      c.hidden = !ok; if (ok) { shown++; c.querySelector('.rv-clip')?.classList.add('in'); }
    });
    document.querySelectorAll('.hl-fam').forEach((f) => { f.hidden = !f.querySelector('.hl-card:not([hidden])'); });
    count.textContent = shown;
    document.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v)));
    document.querySelectorAll('[data-close-pick]').forEach((b) => b.setAttribute('aria-pressed', String(state.layout === b.dataset.closePick)));
    shots.forEach(fit); pshots.forEach(fitP);
  };
  document.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { state[b.dataset.f] = b.dataset.v; apply(); }));
  document.getElementById('hl-niche').addEventListener('change', (e) => { state.niche = e.target.value; apply(); });
  document.querySelectorAll('[data-close-pick]').forEach((b) => b.addEventListener('click', () => {
    state.layout = state.layout === b.dataset.closePick ? '' : b.dataset.closePick; apply();
    document.querySelector('.hl-filter').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.classList.add('is-done'); setTimeout(() => b.classList.remove('is-done'), 1400); } catch {}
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
    const ph = dphone.querySelector('.ph'); if (ph) ph.style.zoom = '';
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
console.log(`nav lab: ${RECIPES.length} recipes in ${FAMILIES.length} families → ${OUT}`);
