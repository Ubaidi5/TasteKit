// Builds ../faq-lab/index.html: every FAQ recipe in the catalog, rendered live on desktop and on a phone, grouped by
// family, with its full recipe (head, each question, arrangement, answers, accessibility, phone plan) one click away.
// Data comes from dist/data/faq.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { FAQ_FAMILIES as FAMILIES, FAQ_WRITING_RULES as HONESTY_RULES, FAQ_PHONE_LAYOUTS as PHONE_LAYOUTS, FAQ_PHONE_RULES as PHONE_RULES, FAQ_RECIPES as RECIPES } from "../dist/data/faq.js";
import { FAQ_PHONE_CSS as NUM_PHONE_CSS, PHONES } from "./faq-phone-renders.mjs";
import { FAQ_BASE_CSS as NUM_BASE_CSS, RENDERS, FAQ_FONTS as STATS_FONTS } from "./faq-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../faq-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 23: "Twenty-three", 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 24: "Twenty-four" };

const CARRIER = {
  accordion: ["An accordion", "Questions as rows that open in place: ruled beside a held head, numbered like an index, two columns, beside a photo, signed by the expert, beside the person to call."],
  open: ["Answers left open", "Nothing to click: pairs in columns, questions in the margin, doubts under the prices, myths against facts, who it's for, a long page by topic."],
  tabs: ["Tabs or a list", "A row of topics over the list, or a list of questions that drives one answer panel."],
  search: ["A search field", "The visitor types first: search with suggested questions, or an ask box that answers from the FAQ and shows its sources."],
  chat: ["A chat", "Questions as the visitor's bubbles, answers from a named person with their face, more questions as reply chips."],
  cards: ["Cards", "Topic cards with their top questions, logistics by the moment, questions printed on photos of the place."],
  table: ["A table", "Policies with the short answer in its own column: covered, the fee, the deadline."],
  form: ["A form", "Buyers asking about one listing, or three yes/no questions that say whether you qualify."],
};
const INTER = { toggle: "Tap to open", static: "All visible", switch: "Click to switch", filter: "Type to filter", type: "Ask", check: "Answer yes / no" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "with photos" };
const NEEDS = { questions: "real customer questions", many: "a dozen or more questions", topics: "questions sorted into topics", photos: "real photos of the place", person: "a named person who answers", contact: "a real channel and reply time", prices: "the prices it sits under", policies: "written policies with a date", logistics: "address, hours, what to bring", assistant: "an assistant built on the FAQ", community: "real buyer questions", myths: "beliefs and checkable facts", fit: "who it is and isn't for" };
const PHONE_NAME = { accordion: "Accordion rows", "open-stack": "Open stack", "chips-accordion": "Sticky chips", "search-top": "Search on top", "swipe-cards": "Swipe cards", thread: "Chat thread", "drill-in": "Drill in", rows: "Stacked rows" };

const carryFig = (c) => ({
  accordion: `${[18, 34, 50, 66].map((t, i) => `<i class="df-rule2" style="top:${t + 12}%"></i><i class="df-l" style="left:10%;top:${t + 4}%;width:${[52, 44, 58, 40][i]}%"></i><b class="df-t" style="right:10%;left:auto;top:${t}%;font-size:18px">${i === 0 ? "−" : "+"}</b>`).join("")}<i class="df-l" style="left:10%;top:27%;width:62%;opacity:.35"></i>`,
  open: `${[[10, 16], [52, 16], [10, 52], [52, 52]].map(([l, t]) => `<i class="df-rule2" style="left:${l}%;right:auto;width:38%;top:${t}%"></i><i class="df-l" style="left:${l}%;top:${t + 6}%;width:30%"></i><i class="df-l" style="left:${l}%;top:${t + 16}%;width:36%;opacity:.35"></i><i class="df-l" style="left:${l}%;top:${t + 23}%;width:26%;opacity:.35"></i>`).join("")}`,
  tabs: `${[0, 1, 2, 3].map((i) => `<span class="df-card" style="left:${10 + i * 20}%;top:14%;width:17%;height:12%;border-radius:20px;${i === 1 ? "background:var(--ink)" : ""}"></span>`).join("")}${[42, 58, 74].map((t) => `<i class="df-rule2" style="top:${t + 8}%"></i><i class="df-l" style="left:10%;top:${t}%;width:50%"></i>`).join("")}`,
  search: `<span class="df-card" style="left:10%;top:20%;width:80%;height:18%;border-radius:10px"></span><b class="df-t" style="left:14%;top:21%;font-size:20px">⌕</b><i class="df-l" style="left:24%;top:27%;width:20%"></i>${[0, 1, 2].map((i) => `<span class="df-card" style="left:${10 + i * 24}%;top:46%;width:21%;height:10%;border-radius:20px;opacity:.6"></span>`).join("")}${[66, 78].map((t) => `<i class="df-l" style="left:10%;top:${t}%;width:56%"></i>`).join("")}`,
  chat: `<span class="df-card" style="left:44%;top:12%;width:46%;height:14%;border-radius:14px 14px 4px 14px;background:var(--accent)"></span><span class="df-card" style="left:18%;top:32%;width:56%;height:20%;border-radius:14px 14px 14px 4px"></span><span class="df-dot" style="position:absolute;left:8%;top:44%;width:14px;height:14px"></span><span class="df-card" style="left:50%;top:58%;width:40%;height:12%;border-radius:14px 14px 4px 14px;background:var(--accent)"></span>${[0, 1].map((i) => `<span class="df-card" style="left:${36 + i * 28}%;top:78%;width:24%;height:9%;border-radius:20px;opacity:.6"></span>`).join("")}`,
  cards: `${[0, 1, 2].map((i) => `<span class="df-img" style="left:${8 + i * 29}%;top:14%;width:26%;height:72%;border-radius:8px"></span><i class="df-l" style="left:${11 + i * 29}%;top:66%;width:18%;background:var(--paper)"></i><i class="df-l" style="left:${11 + i * 29}%;top:74%;width:14%;background:var(--paper);opacity:.7"></i>`).join("")}`,
  table: `${[24, 40, 56, 72].map((t, i) => `<i class="df-rule2" style="top:${t + 9}%"></i><i class="df-l" style="left:10%;top:${t}%;width:30%"></i><b class="df-t" style="left:50%;top:${t - 3}%;font-size:13px">${["Covered", "Rs 2,000", "No", "48 h"][i]}</b><i class="df-l" style="left:72%;top:${t}%;width:18%;opacity:.35"></i>`).join("")}`,
  form: `${[18, 42].map((t) => `<i class="df-l" style="left:10%;top:${t}%;width:40%"></i><span class="df-card" style="left:58%;top:${t - 5}%;width:14%;height:13%;background:var(--ink)"></span><span class="df-card" style="left:75%;top:${t - 5}%;width:14%;height:13%"></span>`).join("")}<span class="df-card" style="left:10%;top:62%;width:80%;height:24%;box-shadow:inset 4px 0 0 var(--accent)"></span>`,
})[c];
const phoneFig = (l) => ({
  accordion: `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 38, 52, 66, 80].map((t) => `<i class="pf-acc" style="top:${t}%"></i>`).join("")}`,
  "open-stack": `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 44, 64].map((t) => `<i class="pf-l" style="top:${t}%;width:56%"></i><i class="pf-l" style="top:${t + 6}%;width:70%;opacity:.35"></i><i class="pf-l" style="top:${t + 11}%;width:50%;opacity:.35"></i>`).join("")}`,
  "chips-accordion": `<i class="pf-l" style="top:9%;width:50%"></i>${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="top:19%;left:${8 + i * 26}%;width:23%;height:7%;border-radius:20px;opacity:${i === 0 ? 1 : 0.35}"></span>`).join("")}${[36, 50, 64, 78].map((t) => `<i class="pf-acc" style="top:${t}%"></i>`).join("")}`,
  "search-top": `<i class="pf-l" style="top:9%;width:50%"></i><span class="pf-img" style="top:18%;left:8%;right:8%;height:9%;border-radius:8px;opacity:.5"></span>${[0, 1, 2].map((i) => `<span class="pf-img" style="top:31%;left:${8 + i * 29}%;width:26%;height:6%;border-radius:20px;opacity:.3"></span>`).join("")}${[48, 62, 76].map((t) => `<i class="pf-acc" style="top:${t}%"></i>`).join("")}`,
  "swipe-cards": `<i class="pf-l" style="top:12%;width:60%"></i><span class="pf-img" style="top:24%;height:52%;left:8%;width:70%;border-radius:10px"></span><span class="pf-img" style="top:24%;height:52%;left:82%;width:30%;border-radius:10px;opacity:.5"></span><i class="pf-l" style="top:82%;width:16%"></i>`,
  thread: `${[[44, 14, 46, 1], [10, 28, 60, 0.35], [50, 46, 40, 1], [10, 58, 56, 0.35]].map(([l, t, w, o]) => `<span class="pf-img" style="left:${l}%;top:${t}%;width:${w}%;height:9%;border-radius:12px;opacity:${o}"></span>`).join("")}${[0, 1].map((i) => `<span class="pf-img" style="top:76%;left:${30 + i * 32}%;width:28%;height:6%;border-radius:20px;opacity:.3"></span>`).join("")}`,
  "drill-in": `<i class="pf-l" style="top:10%;width:50%"></i>${[24, 37, 50, 63, 76].map((t) => `<i class="pf-l" style="left:10%;top:${t}%;width:8%;height:6%;border-radius:3px"></i><i class="pf-l" style="left:24%;top:${t + 1}%;width:42%"></i><b style="position:absolute;right:10%;top:${t - 1}%;font:500 14px/1 var(--mono)">›</b><i class="pf-acc" style="top:${t}%;border-bottom-width:1px;opacity:.3"></i>`).join("")}`,
  rows: `<i class="pf-l" style="top:10%;width:60%"></i>${[24, 40, 56, 72].map((t) => `<i class="pf-l" style="left:10%;top:${t}%;width:60%"></i><i class="pf-l" style="left:10%;top:${t + 5}%;width:22%;height:5%;opacity:.9"></i><i class="pf-l" style="left:10%;top:${t + 11}%;width:50%;opacity:.3"></i>`).join("")}`,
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
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.show][0])}</li><li>${esc(INTER[f.interaction])}</li><li>${esc(STAGE[f.stage])}</li><li>${f.holds[0]}–${f.holds[1]} questions</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("FAQ section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Each question", esc(f.item))}
            ${row("Arrangement", esc(f.grid))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x]).join("; ")))}
            ${row("Answers", esc(f.answers))}
            ${row("Images", f.images ? String(f.images) : "None")}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone questions", esc(m.items))}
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
<title>FAQ Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} FAQ recipes in ${FAMILIES.length} families, rendered live on desktop and on a phone: what carries the questions, how they are arranged, how the disclosure works for everyone, and how it rebuilds at 375px.">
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
@media (min-width: 1101px) { .hl-plist.fq-plist { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 44px; } }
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
${bar("faq", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>FAQ Lab</span><span>${RECIPES.length} recipes · ${FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} ways</span><em>to answer before they ask.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("An FAQ is not a centred 'Frequently Asked Questions' over eight grey boxes of invented questions. Each recipe here was studied from 663 Dribbble shots (about 170 looked at closely) and shaped by how people look for the answer: a short list right under the prices, topics, search, a person who answers, a policy table, a checklist for the visit, a yes/no check of who qualifies. Each names what it needs from the client, how its disclosure works for keyboard and screen readers, and how it is rebuilt for a thumb at 375px. TasteKit only adds the section when there are real questions (a regulated niche, a costly purchase, doubts about the price, a visit with logistics), and picks one; you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries the questions</p><h2 id="hl-close-title">${CARRIERS.length} ways to hold an answer, <em>never eight grey boxes.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(RECIPES.filter((f) => f.show === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>with every question a full-width tap.</em></h2></div>
    <ul class="hl-plist fq-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(RECIPES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${PHONE_RULES.length} rules every FAQ keeps on a phone</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${HONESTY_RULES.length} rules for when an FAQ earns its place, and how it works for everyone</summary><ol>${HONESTY_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CARRIER[c][0].replace(/^(A|An|The) /, "").replace(/ or a list| field| left open/, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">The visitor</span><button class="chip" type="button" data-f="inter" data-v="" aria-pressed="true">Any</button>${Object.keys(INTER).filter((a) => RECIPES.some((f) => f.interaction === a)).map((a) => `<button class="chip" type="button" data-f="inter" data-v="${a}" aria-pressed="false">${INTER[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>A brief with real questions (a clinic's insurance, a store's returns, a trial that can be cancelled, a class with things to bring) gets an FAQ, with a recipe picked for its niche, its feel and what the questions are, plus two alternatives. No real questions, no section.</p><code>decide_design({
  request: "clinic, we take insurance"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its FAQ block.</p><code>decide_design({
  request: "…",
  faq: "policy-table"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_faq_catalog({
  id: "topic-tabs"
})
node engine/cli.js \
  faq topic-tabs</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>chips and<br>cards swipe</span></div></div>
</dialog>

${foot("..", "faq")}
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
console.log(`faq lab: ${RECIPES.length} recipes in ${FAMILIES.length} families → ${OUT}`);
