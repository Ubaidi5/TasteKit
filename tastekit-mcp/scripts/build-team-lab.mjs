// Builds ../team-lab/index.html: every Team / About recipe in the catalog, rendered live on desktop and on a phone,
// grouped by family, with its full recipe (head, each person, arrangement, photos, accessibility, phone plan) one click
// away. Data comes from dist/data/team.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { TEAM_FAMILIES as FAMILIES, TEAM_HONESTY_RULES as HONESTY_RULES, TEAM_PHONE_LAYOUTS as PHONE_LAYOUTS, TEAM_PHONE_RULES as PHONE_RULES, TEAM_RECIPES as RECIPES } from "../dist/data/team.js";
import { TEAM_PHONE_CSS as NUM_PHONE_CSS, PHONES } from "./team-phone-renders.mjs";
import { TEAM_BASE_CSS as NUM_BASE_CSS, RENDERS, TEAM_FONTS as STATS_FONTS } from "./team-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../team-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 23: "Twenty-three", 18: "Eighteen", 19: "Nineteen", 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 24: "Twenty-four" };

const CARRIER = {
  portraits: ["Portraits", "Faces in one consistent crop: a grid whose bios open in a sheet, an offset wall, one person at a time, staff grouped by role, drawn portraits when there are no photos."],
  list: ["A list", "Names as rows: a list that shows the face on hover, partner profiles with bar enrolment, a directory filtered by speciality, a board, the open roles."],
  cards: ["Cards", "One card per person with the credential and the action on it: book this doctor, train with this coach, initials when there are no photos."],
  photo: ["A real photo", "One true picture of the people together: the small team with every name under it, the two founders with a note, the work as a collage."],
  letter: ["A letter", "The founder writes to the visitor in the first person, signed, with or without a portrait."],
  story: ["A story", "The people inside the story of the place: the chef at the pass, the years of a family business on a timeline."],
  type: ["Type", "Names set as type: a speaker lineup, values with the people who keep them, a credits roster with no faces at all."],
  logos: ["Logos", "The circle around the team: real backers and partners, named, with what each one brought."],
};
const INTER = { static: "Read only", open: "Tap to open a bio", reveal: "Hover / tap to reveal", switch: "Click to switch", filter: "Filter by speciality", swipe: "Swipe", book: "Book this person" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo" };
const PHOTO = { needs: "Needs real photos", optional: "Photos optional", none: "No faces" };
const NEEDS = { people: "real names and roles", photos: "real portraits, one crop", groupPhoto: "one real group photo", candids: "real photos of people at work", credentials: "real credentials (registration, bar enrolment)", specialities: "real specialities", bios: "a short bio for each person", founder: "the founder's own words", story: "the real story with dates", values: "values the team actually keeps", booking: "a real booking link per person", backers: "real backers who agreed to be named", hiring: "real open roles", many: "a dozen or more people", illustrations: "drawn portraits made from real people" };
const PHONE_NAME = { "grid-2": "Two across", "swipe-row": "Swipe row", "sheet-list": "Rows into a sheet", "card-stack": "Card stack", "chips-list": "Chips over a list", "story-stack": "Story stack", rail: "Rail", "open-stack": "Open stack" };

const carryFig = (c) => ({
  portraits: `${[0, 1, 2, 3].map((i) => `<span class="df-img" style="left:${8 + i * 21.5}%;top:16%;width:18%;height:48%;border-radius:4px"></span><i class="df-l" style="left:${8 + i * 21.5}%;top:70%;width:14%"></i><i class="df-l" style="left:${8 + i * 21.5}%;top:78%;width:10%;opacity:.35"></i>`).join("")}`,
  list: `${[18, 34, 50, 66].map((t, i) => `<i class="df-rule2" style="top:${t + 11}%"></i><b class="df-t" style="left:10%;top:${t - 2}%;font-size:15px">${["Ayesha Malik", "Hamza Qureshi", "Sara Iqbal", "Usman Tariq"][i]}</b>`).join("")}<span class="df-img" style="left:70%;top:22%;width:16%;height:32%;border-radius:4px;transform:rotate(-4deg)"></span>`,
  cards: `${[0, 1, 2].map((i) => `<span class="df-card" style="left:${8 + i * 29}%;top:12%;width:26%;height:76%;border-radius:8px"></span><span class="df-img" style="left:${11 + i * 29}%;top:16%;width:20%;height:34%;border-radius:50%"></span><i class="df-l" style="left:${11 + i * 29}%;top:56%;width:18%"></i><i class="df-l" style="left:${11 + i * 29}%;top:63%;width:13%;opacity:.35"></i><span class="df-card" style="left:${11 + i * 29}%;top:72%;width:20%;height:9%;border-radius:20px;background:var(--ink)"></span>`).join("")}`,
  photo: `<span class="df-img" style="left:8%;top:12%;width:84%;height:56%;border-radius:4px"></span>${[0, 1, 2, 3].map((i) => `<i class="df-l" style="left:${8 + i * 21}%;top:76%;width:16%"></i><i class="df-l" style="left:${8 + i * 21}%;top:83%;width:11%;opacity:.35"></i>`).join("")}`,
  letter: `<b class="df-t" style="left:10%;top:10%;font-size:22px;font-style:italic">Dear reader,</b>${[30, 38, 46, 54, 62].map((t, i) => `<i class="df-l" style="left:10%;top:${t}%;width:${[52, 56, 48, 54, 30][i]}%;opacity:.45"></i>`).join("")}<b class="df-t" style="left:10%;top:70%;font-size:22px;font-style:italic">— Amna</b><span class="df-img" style="left:70%;top:24%;width:20%;height:40%;border-radius:50%"></span>`,
  story: `<span class="df-img" style="left:8%;top:12%;width:42%;height:76%;border-radius:4px"></span>${[16, 38, 60].map((t, i) => `<span class="df-dot" style="position:absolute;left:58%;top:${t}%;width:12px;height:12px"></span><b class="df-t" style="left:71%;top:${t - 3}%;font-size:14px">${["1987", "2004", "2024"][i]}</b><i class="df-l" style="left:71%;top:${t + 8}%;width:20%;opacity:.35"></i>`).join("")}<i class="df-rule" style="position:absolute;left:59.4%;top:18%;height:46%;width:1px;background:var(--ink);opacity:.3"></i>`,
  type: `${[14, 34, 54, 74].map((t, i) => `<b class="df-t" style="left:10%;top:${t}%;font-size:${[20, 16, 20, 16][i]}px;letter-spacing:-.01em;white-space:nowrap">${["SARA IQBAL", "HAMZA Q.", "AYESHA M.", "USMAN TARIQ"][i]}</b>`).join("")}`,
  logos: `${[0, 1, 2, 3, 4, 5].map((i) => `<span class="df-card" style="left:${8 + (i % 3) * 29}%;top:${22 + Math.floor(i / 3) * 32}%;width:26%;height:22%;border-radius:4px;opacity:.6"></span><i class="df-l" style="left:${12 + (i % 3) * 29}%;top:${31 + Math.floor(i / 3) * 32}%;width:16%"></i>`).join("")}`,
})[c];
const phoneFig = (l) => ({
  "grid-2": `<i class="pf-l" style="top:8%;width:50%"></i>${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="left:${8 + (i % 2) * 44}%;top:${18 + Math.floor(i / 2) * 38}%;width:40%;height:26%;border-radius:4px"></span><i class="pf-l" style="left:${8 + (i % 2) * 44}%;top:${46 + Math.floor(i / 2) * 38}%;width:26%"></i>`).join("")}`,
  "swipe-row": `<i class="pf-l" style="top:12%;width:60%"></i><span class="pf-img" style="top:22%;height:50%;left:8%;width:70%;border-radius:10px"></span><span class="pf-img" style="top:22%;height:50%;left:82%;width:30%;border-radius:10px;opacity:.5"></span><i class="pf-l" style="top:78%;width:40%"></i><i class="pf-l" style="top:86%;width:16%"></i>`,
  "sheet-list": `<i class="pf-l" style="top:9%;width:50%"></i>${[22, 36, 50].map((t) => `<span class="pf-img" style="left:8%;top:${t}%;width:12%;height:7%;border-radius:50%"></span><i class="pf-l" style="left:26%;top:${t + 1}%;width:44%"></i><i class="pf-l" style="left:26%;top:${t + 5}%;width:30%;opacity:.35"></i>`).join("")}<span class="pf-img" style="left:0;right:0;width:auto;top:66%;bottom:0;height:auto;border-radius:14px 14px 0 0;opacity:.35"></span>`,
  "card-stack": `${[10, 50].map((t) => `<span class="pf-img" style="left:8%;width:84%;top:${t}%;height:36%;border-radius:8px;opacity:.25"></span><span class="pf-img" style="left:14%;top:${t + 4}%;width:18%;height:10%;border-radius:50%"></span><i class="pf-l" style="left:36%;top:${t + 6}%;width:40%"></i><i class="pf-l" style="left:14%;top:${t + 20}%;width:56%;opacity:.4"></i><span class="pf-img" style="left:14%;top:${t + 26}%;width:72%;height:6%;border-radius:20px"></span>`).join("")}`,
  "chips-list": `<i class="pf-l" style="top:9%;width:50%"></i>${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="top:18%;left:${8 + i * 26}%;width:23%;height:6%;border-radius:20px;opacity:${i === 0 ? 1 : 0.35}"></span>`).join("")}${[32, 46, 60, 74].map((t) => `<span class="pf-img" style="left:8%;top:${t}%;width:12%;height:7%;border-radius:50%"></span><i class="pf-l" style="left:26%;top:${t + 1}%;width:44%"></i><i class="pf-l" style="left:26%;top:${t + 5}%;width:28%;opacity:.35"></i>`).join("")}`,
  "story-stack": `<span class="pf-img" style="top:6%;left:8%;width:84%;height:40%;border-radius:4px"></span>${[52, 58, 64, 70].map((t, i) => `<i class="pf-l" style="top:${t}%;width:${[70, 76, 64, 40][i]}%;opacity:${i ? 0.4 : 1}"></i>`).join("")}<span class="pf-img" style="top:78%;left:8%;width:40%;height:16%;border-radius:4px"></span><span class="pf-img" style="top:78%;left:52%;width:40%;height:16%;border-radius:4px;opacity:.5"></span>`,
  rail: `<span class="pf-rl"></span>${[24, 46, 68].map((t) => `<span class="pf-nd" style="top:${t}%"></span><i class="pf-l" style="left:30%;top:${t - 1}%;width:20%"></i><i class="pf-l" style="left:30%;top:${t + 5}%;width:52%;opacity:.35"></i>`).join("")}`,
  "open-stack": `${[10, 40, 70].map((t) => `<i class="pf-l" style="top:${t}%;width:24%;opacity:.4"></i><i class="pf-l" style="top:${t + 7}%;width:62%;height:4%"></i><i class="pf-l" style="top:${t + 15}%;width:50%;height:4%"></i><i class="pf-acc2" style="top:${t + 25}%"></i>`).join("")}`,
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
  return `<article class="hl-card" id="${f.id}" data-carrier="${f.show}" data-inter="${f.interaction}" data-photo="${f.photo}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.show][0])}</li><li>${esc(INTER[f.interaction])}</li><li>${esc(STAGE[f.stage])}</li><li>${esc(PHOTO[f.photo])}</li><li>${f.holds[0]}–${f.holds[1]} people</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("team section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Each person", esc(f.item))}
            ${row("Arrangement", esc(f.grid))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x]).join("; ")))}
            ${row("People", esc(f.people))}
            ${row("Photos", f.images ? `${f.images} (${esc(PHOTO[f.photo].toLowerCase())})` : "None: no faces")}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone people", esc(m.people))}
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
<title>Team Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} team and about recipes in ${FAMILIES.length} families, rendered live on desktop and on a phone: who is behind the business, how real people are shown honestly (with or without photos), their real credentials, and how it rebuilds at 375px.">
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
${bar("team", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Team Lab</span><span>${RECIPES.length} recipes · ${FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} ways</span><em>to show who is behind it.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A team section is not a grid of smiling stock faces with 'Our Amazing Team' over it. Each recipe here was studied from 836 Dribbble shots (about 140 looked at closely) and shaped by who is really behind the business: a solo founder who writes, two partners, a clinic whose doctors carry a registration number, a law firm's partners with their bar enrolment, a chef at the pass, a family business across the years, a studio that would rather show its work. Each names what it needs from the client (real names, real roles, real credentials, real photos or none at all), how it works for keyboard and screen readers, and how it is rebuilt for a thumb at 375px. With no photos, TasteKit picks initials, drawn portraits or words, never invented faces. It only adds the section when the brief says who the people are, and picks one; you can also ask for one by name.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries the people</p><h2 id="hl-close-title">${CARRIERS.length} ways to show who they are, <em>never a stock-photo team.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(RECIPES.filter((f) => f.show === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>two faces across at most, bios in a sheet.</em></h2></div>
    <ul class="hl-plist kt-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(RECIPES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${PHONE_RULES.length} rules every team section keeps on a phone</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${HONESTY_RULES.length} rules for showing real people honestly, and for everyone</summary><ol>${HONESTY_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${((t) => t[0].toUpperCase() + t.slice(1))(CARRIER[c][0].replace(/^(A|An|The) /, "").replace(/^real /, ""))}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">Photos</span><button class="chip" type="button" data-f="photo" data-v="" aria-pressed="true">Any</button>${Object.keys(PHOTO).map((a) => `<button class="chip" type="button" data-f="photo" data-v="${a}" aria-pressed="false">${PHOTO[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>A brief that says who is behind the business (a dentist and her hygienists, two law partners, a chef, a founder, a family since 1987) gets a team section, with a recipe picked for its niche, whether real photos exist and what the people carry, plus two alternatives. No people named, no section.</p><code>decide_design({
  request: "dental clinic, 3 dentists"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its Team block.</p><code>decide_design({
  request: "…",
  team: "partner-profiles"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its wireframe and phone plan, from the tool or the bundled engine.</p><code>get_team_catalog({
  id: "clinician-cards"
})
node engine/cli.js \
  team clinician-cards</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>rows and<br>cards swipe</span></div></div>
</dialog>

${foot("..", "team")}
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

  const state = { carrier: '', photo: '', niche: '' };
  const cards = [...document.querySelectorAll('.hl-card')];
  const count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.carrier || c.dataset.carrier === state.carrier) && (!state.photo || c.dataset.photo === state.photo) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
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
console.log(`team lab: ${RECIPES.length} recipes in ${FAMILIES.length} families → ${OUT}`);
