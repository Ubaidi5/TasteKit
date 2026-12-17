// Builds ../contact-lab/index.html: every Contact / Booking recipe in the catalog, rendered live on desktop and on a
// phone, grouped by family, with its full recipe (fields, states, honesty, accessibility, phone plan) one click away.
// Data comes from dist/data/contact.js, so the lab always matches what the engine hands to the builder.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";
import { CONTACT_FAMILIES as FAMILIES, CONTACT_FORM_RULES as FORM_RULES, CONTACT_PHONE_LAYOUTS as PHONE_LAYOUTS, CONTACT_PHONE_RULES as PHONE_RULES, CONTACT_RECIPES as RECIPES } from "../dist/data/contact.js";
import { CONTACT_PHONE_CSS, PHONES } from "./contact-phone-renders.mjs";
import { CONTACT_BASE_CSS, RENDERS } from "./contact-renders.mjs";
import { PHONE_CSS } from "./hero-phone-renders.mjs";
import { BASE_CSS, LAB_FONTS } from "./hero-renders.mjs";
import { ASK_CSS, ASK_JS, LAB_CSS, PREVIEW_JS, askButton, askNote, introText } from "./lab-shared.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../contact-lab/index.html");
const pad = (n) => String(n).padStart(2, "0");
const WORDS = { 20: "Twenty", 21: "Twenty-one", 22: "Twenty-two", 23: "Twenty-three", 24: "Twenty-four" };

const CARRIER = {
  form: ["A form", "Writing is the way in: a short form beside the real details, beside the person who answers, or a sentence the visitor completes. Real labels, few fields, a reply promise."],
  statement: ["A statement", "The channel is the message: the email set huge, a directory of who to write to, or a last band with one action before the footer."],
  buttons: ["Buttons", "One tap to a person: a card per real channel, or WhatsApp first with the message already written."],
  slots: ["Slots", "The visit has a time: days and times to pick, a person's next free slots, a table for four at eight."],
  steps: ["Steps", "One question at a time: a project brief in four short steps with a progress bar and the answers kept."],
  map: ["A map", "The visitor has to find the door: the address, hours and a static map with Open in Maps, or every branch with open now."],
  card: ["A card", "The answer is a commitment: an RSVP on the invitation itself, or a donation whose amounts say what they pay for."],
};
const ACTION = { message: "Write", call: "Call", chat: "Chat", book: "Book", reserve: "Reserve", enquire: "Enquire", brief: "Brief a project", visit: "Visit", rsvp: "RSVP", donate: "Donate" };
const STAGE = { light: "light", dark: "dark", brand: "brand colour", photo: "on a photo" };
const NEEDS = { form: "nothing but a reply promise", email: "a real email address", phone: "a real phone number", whatsapp: "a real WhatsApp number", address: "the real address", hours: "real opening hours", booking: "a real booking system or calendar", locations: "two or more real locations", listing: "the real listing (price, reference, status)", person: "the real person who answers, with a photo", event: "the event's date, venue and reply-by", payment: "a real payment provider", departments: "real teams with their own inboxes", channels: "two or more real channels" };
const PHONE_NAME = { "stack-form": "Stacked form", "tap-buttons": "Tap buttons", statement: "Statement, wrapped", "date-strip": "Day strip and times", steps: "One step a screen", sheet: "Sticky bar, bottom sheet", "list-map": "List, then map", "amount-chips": "Amount chips" };

const carryFig = (c) => ({
  form: `<b class="df-t" style="left:8%;top:16%;font-size:15px">Get in touch</b><i class="df-l" style="left:8%;top:32%;width:30%;opacity:.4"></i><i class="df-l" style="left:8%;top:42%;width:24%;opacity:.4"></i>${[16, 34, 52].map((t) => `<i class="df-l" style="left:50%;top:${t}%;width:14%;opacity:.5"></i><span class="df-card" style="left:50%;top:${t + 5}%;width:42%;height:9%;border-radius:3px;background:transparent;border:1.5px solid var(--ink);opacity:.5"></span>`).join("")}<span class="df-card" style="left:50%;top:76%;width:22%;height:10%;border-radius:20px;background:var(--ink)"></span>`,
  statement: `<b class="df-t" style="left:8%;top:26%;font-size:26px;letter-spacing:-.03em">hello@</b><b class="df-t" style="left:8%;top:46%;font-size:26px;letter-spacing:-.03em">studio.pk</b><i class="df-l" style="left:8%;top:76%;width:30%;opacity:.4"></i>`,
  buttons: `${[0, 1, 2].map((i) => `<span class="df-card" style="left:${8 + i * 29}%;top:20%;width:26%;height:56%;border-radius:6px;${i ? "background:transparent;border:1.5px solid var(--ink);opacity:.55" : "background:var(--accent)"}"></span><i class="df-l" style="left:${12 + i * 29}%;top:62%;width:16%;${i ? "" : "background:var(--paper)"}"></i>`).join("")}`,
  slots: `${[0, 1, 2, 3, 4].map((i) => `<span class="df-card" style="left:${8 + i * 17}%;top:14%;width:14%;height:16%;border-radius:5px;${i === 1 ? "background:var(--ink)" : "background:transparent;border:1.5px solid var(--ink);opacity:.45"}"></span>`).join("")}${[0, 1, 2, 3, 4, 5].map((i) => `<span class="df-card" style="left:${8 + (i % 3) * 29}%;top:${40 + Math.floor(i / 3) * 18}%;width:26%;height:12%;border-radius:4px;${i === 1 ? "background:var(--accent)" : "background:transparent;border:1.5px solid var(--accent)"}"></span>`).join("")}`,
  steps: `<b class="df-t" style="left:8%;top:12%;font-size:12px">2 OF 4</b><i class="df-l" style="left:8%;top:26%;width:84%;opacity:.25"></i><i class="df-bar" style="left:8%;top:25%;width:42%;height:2%"></i>${[36, 52, 68].map((t, i) => `<span class="df-card" style="left:8%;top:${t}%;width:60%;height:11%;border-radius:6px;${i === 1 ? "background:var(--accent)" : "background:transparent;border:1.5px solid var(--ink);opacity:.45"}"></span>`).join("")}`,
  map: `<span class="df-card" style="left:44%;top:12%;width:48%;height:76%;border-radius:4px;opacity:.35"></span><span class="df-dot" style="position:absolute;left:64%;top:44%;width:14px;height:14px;background:var(--accent);box-shadow:none"></span><b class="df-t" style="left:8%;top:16%;font-size:15px">Come by</b>${[36, 50, 64].map((t) => `<i class="df-l" style="left:8%;top:${t}%;width:28%"></i><i class="df-l" style="left:8%;top:${t + 6}%;width:18%;opacity:.35"></i>`).join("")}`,
  card: `<span class="df-img" style="left:8%;top:8%;width:84%;height:84%;border-radius:4px;opacity:.5"></span><span class="df-card" style="left:26%;top:18%;width:48%;height:66%;border-radius:3px;background:var(--paper);opacity:1;box-shadow:0 0 0 1px var(--ink)"></span><b class="df-t" style="left:36%;top:30%;font-size:15px;font-style:italic">H &amp; Z</b><span class="df-card" style="left:32%;top:62%;width:36%;height:9%;border-radius:3px;background:var(--ink)"></span>`,
})[c];
const phoneFig = (l) => ({
  "stack-form": `<i class="pf-l" style="top:8%;width:60%"></i>${[18, 26].map((t) => `<span class="pf-img" style="left:8%;top:${t}%;width:84%;height:6%;border-radius:20px;opacity:.5"></span>`).join("")}${[38, 50, 62].map((t) => `<i class="pf-l" style="top:${t}%;width:20%;opacity:.5"></i><span class="pf-acc" style="top:${t + 2}%;height:6%;border:1.5px solid var(--ink);border-radius:3px"></span>`).join("")}<span class="pf-img" style="left:8%;top:80%;width:84%;height:7%;border-radius:20px"></span>`,
  "tap-buttons": `<i class="pf-l" style="top:9%;width:60%"></i>${[22, 38, 54, 70].map((t, i) => `<span class="pf-img" style="left:8%;top:${t}%;width:84%;height:8%;border-radius:20px;opacity:${i ? 0.45 : 1}"></span><i class="pf-l" style="left:26%;top:${t + 10}%;width:48%;opacity:.35"></i>`).join("")}`,
  statement: `<b style="position:absolute;left:8%;top:28%;font:800 13px/1 var(--sans, sans-serif);letter-spacing:-.03em">hello@</b><b style="position:absolute;left:8%;top:40%;font:800 13px/1 var(--sans, sans-serif);letter-spacing:-.03em">studio.pk</b><span class="pf-img" style="left:8%;top:60%;width:40%;height:7%;border-radius:20px"></span><span class="pf-img" style="left:52%;top:60%;width:40%;height:7%;border-radius:20px;opacity:.45"></span>`,
  "date-strip": `<i class="pf-l" style="top:8%;width:50%"></i>${[0, 1, 2, 3].map((i) => `<span class="pf-img" style="left:${8 + i * 24}%;top:18%;width:20%;height:10%;border-radius:5px;opacity:${i === 1 ? 1 : 0.35}"></span>`).join("")}${[0, 1, 2, 3, 4, 5].map((i) => `<span class="pf-img" style="left:${8 + (i % 3) * 29}%;top:${36 + Math.floor(i / 3) * 12}%;width:26%;height:8%;border-radius:4px;opacity:${i === 1 ? 1 : 0.35}"></span>`).join("")}<span class="pf-img" style="left:8%;top:84%;width:84%;height:8%;border-radius:6px"></span>`,
  steps: `<i class="pf-l" style="top:8%;width:30%;opacity:.5"></i><span class="pf-img" style="left:8%;top:14%;width:42%;height:1.5%;border-radius:4px"></span><i class="pf-l" style="top:24%;width:70%"></i>${[34, 46, 58].map((t, i) => `<span class="pf-img" style="left:8%;top:${t}%;width:84%;height:9%;border-radius:8px;opacity:${i === 1 ? 1 : 0.35}"></span>`).join("")}<span class="pf-img" style="left:44%;top:84%;width:48%;height:8%;border-radius:20px"></span>`,
  sheet: `<span class="pf-img" style="left:0;top:0;width:100%;height:46%;opacity:.6"></span><span class="pf-img" style="left:4%;top:54%;width:92%;height:46%;border-radius:10px 10px 0 0;opacity:.18"></span>${[62, 72].map((t) => `<span class="pf-acc" style="top:${t}%;height:6%;border:1.5px solid var(--ink);border-radius:3px"></span>`).join("")}<span class="pf-img" style="left:8%;top:86%;width:84%;height:8%;border-radius:6px"></span>`,
  "list-map": `<span class="pf-img" style="top:8%;left:8%;width:26%;height:6%;border-radius:20px"></span><span class="pf-img" style="top:8%;left:38%;width:26%;height:6%;border-radius:20px;opacity:.35"></span>${[22, 40, 58].map((t) => `<i class="pf-l" style="left:10%;top:${t}%;width:50%"></i><i class="pf-l" style="left:10%;top:${t + 5}%;width:32%;opacity:.35"></i><span class="pf-img" style="left:10%;top:${t + 9}%;width:36%;height:5%;border-radius:20px;opacity:.45"></span><span class="pf-img" style="left:52%;top:${t + 9}%;width:36%;height:5%;border-radius:20px;opacity:.45"></span>`).join("")}<span class="pf-img" style="left:8%;top:78%;width:84%;height:16%;border-radius:4px;opacity:.3"></span>`,
  "amount-chips": `<span class="pf-img" style="left:8%;top:8%;width:84%;height:7%;border-radius:6px;opacity:.3"></span>${[0, 1, 2, 3, 4, 5].map((i) => `<span class="pf-img" style="left:${8 + (i % 2) * 44}%;top:${22 + Math.floor(i / 2) * 15}%;width:40%;height:11%;border-radius:6px;opacity:${i === 1 ? 1 : 0.35}"></span>`).join("")}<span class="pf-img" style="left:8%;top:84%;width:84%;height:8%;border-radius:6px"></span>`,
})[l];

const CARRIERS = Object.keys(CARRIER).filter((c) => RECIPES.some((f) => f.carrier === c));
const LAYOUTS = Object.keys(PHONE_LAYOUTS).filter((l) => RECIPES.some((f) => f.mobile.layout === l));
const ACTIONS = Object.keys(ACTION).filter((a) => RECIPES.some((f) => f.actions.includes(a)));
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
  return `<article class="hl-card" id="${f.id}" data-carrier="${f.carrier}" data-actions="${f.actions.join(" ")}" data-niches="${esc(f.bestFor.join(" "))}">
      <div class="hl-shot rv-clip" data-shot aria-hidden="true">${r ? r.html : `<div class="stage"></div>`}</div>
      <div class="hl-pshot fl-pshot" data-pshot aria-hidden="true">${p ? p.html : ""}</div>
      <div class="hl-meta">
        <div class="hl-row mono"><span>R${pad(n)}</span><code class="hl-id">${f.id}</code></div>
        <h3 class="hl-name">${esc(f.name)}</h3>
        <p class="hl-sum">${esc(f.summary)}</p>
        <ul class="hl-tags mono" aria-label="Traits"><li>${esc(CARRIER[f.carrier][0])}</li><li>${esc(f.actions.map((a) => ACTION[a]).join(" · "))}</li><li>${esc(STAGE[f.stage])}</li><li>${f.images ? `${f.images} photo${f.images > 1 ? "s" : ""}` : "No photos"}</li><li class="hl-tphone">Phone · ${esc(PHONE_NAME[m.layout])}</li></ul>
        <p class="hl-for"><span class="mono">Best for</span> ${f.bestFor.map((b) => esc(nice(b))).join(", ")}</p>
        ${askButton("contact section", f.id, f.name)}
        <div class="hl-actions"><button class="hl-btn" type="button" data-open="${f.id}">Desktop + phone <span aria-hidden="true">↗</span></button>
        <details class="hl-rec"><summary>Full recipe</summary>
          <dl>
            ${row("Layers", `<ol>${f.layers.map((l) => `<li>${esc(l)}</li>`).join("")}</ol><small>back to front</small>`)}
            ${row("Head", esc(f.head))}
            ${row("Body", esc(f.body))}
            ${row("Fields", esc(f.fields))}
            ${row("Arrangement", esc(f.grid))}
            ${row("Needs", esc(f.needs.map((x) => NEEDS[x] ?? x).join("; ")))}
            ${row("States", esc(f.states))}
            ${row("Honest", esc(f.honesty))}
            ${row("Type", esc(f.type))}
            ${row("Colour", esc(f.colour))}
            ${row("Phone", `<b>${esc(PHONE_NAME[m.layout])}.</b> ${esc(PHONE_LAYOUTS[m.layout])}<ol>${m.order.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>top to bottom at 375px</small>`)}
            ${row("Phone controls", esc(m.controls))}
            ${row("Sticks", esc(m.sticky))}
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
<title>Contact Lab · TasteKit by KarachiSol</title>
<meta name="description" content="${RECIPES.length} contact and booking recipes in ${FAMILIES.length} families, rendered live on desktop and on a phone: honest forms, WhatsApp first, slot pickers, table reservations, listing enquiries, branch finders, RSVPs and donations, each using only the channels the business really has, and how it rebuilds at 375px.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="${LAB_FONTS}">
<style>
${SHELL_CSS}
${LAB_CSS}
${ASK_CSS}
.hl-k { flex-wrap: wrap; gap: 6px 24px; }
.hl-dlist.fl-closings { grid-template-columns: repeat(${CARRIERS.length}, minmax(0, 1fr)); }
.df-bar { position: absolute; border-radius: 3px; background: var(--accent); }
.df-dot { width: 22px; height: 22px; border-radius: 50%; background: var(--paper); box-shadow: 0 0 0 2px var(--ink); }
.pf-acc { position: absolute; left: 10%; right: 10%; height: 9%; opacity: .55; }
.fl-pshot { aspect-ratio: 375 / 760; }
.fl-pshot::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 90px; background: linear-gradient(rgba(241, 238, 231, 0), var(--paper)); pointer-events: none; }
.hl-dphone .ph { min-height: 100%; }
@media (min-width: 1101px) { .hl-plist.kt-plist { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 44px; } }
@media (max-width: 1100px) { .hl-dlist.fl-closings { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 36px; } }
@media (max-width: 760px) { .hl-dlist.fl-closings { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
${BASE_CSS}
${CONTACT_BASE_CSS}
${PHONE_CSS}
${CONTACT_PHONE_CSS}
${renders.join("\n")}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("contact", "..")}
<main id="main">
  <section class="hl-intro" aria-labelledby="hl-title">
    <p class="hl-k mono rv"><span>Contact Lab</span><span>${RECIPES.length} recipes · ${FAMILIES.length} families · ${LAYOUTS.length} phone plans</span></p>
    <h1 id="hl-title" class="rv"><span>${WORDS[RECIPES.length] ?? RECIPES.length} ways</span><em>to be reached, honestly.</em></h1>
    <div class="hl-side rv" style="--d:.15s">${introText("A contact section is not a twelve-field form beside '123 Main Street' and a made-up phone number. Each recipe here was studied from 762 Dribbble shots in 25 searches (175 looked at closely) and shaped by what the visitor has come to do: write, call, chat on WhatsApp, book a time, reserve a table, ask about one house or car, brief a project, find the door, RSVP or give. TasteKit reads that from the brief, along with the channels it really has (email, phone, WhatsApp, address, hours, a booking system, branches) and never invents the rest; with none, it is an honest short form with a reply promise. Every form has real labels, the right keyboard, inline errors and a privacy note, and every recipe is rebuilt for a thumb at 375px: tap-to-call and WhatsApp buttons with the number written out, 44px targets, days as a contained swipe row, a sticky button that names the booking, a static map with Open in Maps. Contact usually sits last, just before the footer.")}</div>
    ${askNote("recipe")}
  </section>

  <section class="hl-depths" aria-labelledby="hl-close-title">
    <div class="hl-depths-head rv"><p class="mono">What carries it</p><h2 id="hl-close-title">${CARRIERS.length} ways in, <em>never a channel the business doesn't have.</em></h2></div>
    <ul class="hl-dlist fl-closings">
      ${CARRIERS.map((c, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><button type="button" data-close-pick="${c}" aria-pressed="false"><div class="df" aria-hidden="true">${carryFig(c)}</div><h3>${CARRIER[c][0]}<span>${pad(RECIPES.filter((f) => f.carrier === c).length)}</span></h3><p>${CARRIER[c][1]}</p></button></li>`).join("\n      ")}
    </ul>
  </section>

  <section class="hl-phones" aria-labelledby="hl-phone-title">
    <div class="hl-depths-head rv"><p class="mono">On a phone</p><h2 id="hl-phone-title">Rebuilt at 375px <em>one thumb, one tap to a person.</em></h2></div>
    <ul class="hl-plist kt-plist">
      ${LAYOUTS.map((l, i) => `<li class="rv" style="--d:${(i * 0.06).toFixed(2)}s"><div class="pf" aria-hidden="true">${phoneFig(l)}</div><h3>${PHONE_NAME[l]}<span>${pad(RECIPES.filter((f) => f.mobile.layout === l).length)}</span></h3><p>${esc(PHONE_LAYOUTS[l])}</p></li>`).join("\n      ")}
    </ul>
    <details class="hl-prules rv"><summary>${PHONE_RULES.length} rules every contact section keeps on a phone</summary><ol>${PHONE_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
    <details class="hl-prules rv"><summary>${FORM_RULES.length} rules for accessible, honest forms</summary><ol>${FORM_RULES.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></details>
  </section>

  <div class="hl-filter" role="group" aria-label="Filter recipes">
    <div class="hl-fg"><span class="mono">Carried by</span><button class="chip" type="button" data-f="carrier" data-v="" aria-pressed="true">All</button>${CARRIERS.map((c) => `<button class="chip" type="button" data-f="carrier" data-v="${c}" aria-pressed="false">${CARRIER[c][0].replace(/^(A|An) /, "").replace(/^./, (x) => x.toUpperCase())}</button>`).join("")}</div>
    <div class="hl-fg"><span class="mono">The visitor wants to</span><button class="chip" type="button" data-f="action" data-v="" aria-pressed="true">Any</button>${ACTIONS.map((a) => `<button class="chip" type="button" data-f="action" data-v="${a}" aria-pressed="false">${ACTION[a]}</button>`).join("")}</div>
    <div class="hl-fg"><label class="mono" for="hl-niche">Niche</label><select id="hl-niche" class="hl-select"><option value="">Every niche</option>${niches.map((x) => `<option value="${x}">${esc(nice(x))}</option>`).join("")}</select></div>
    <p class="hl-count mono" aria-live="polite"><span data-count>${RECIPES.length}</span> of ${RECIPES.length}</p>
  </div>

${families}

  <section class="hl-use" aria-labelledby="hl-use-title">
    <p class="mono">Using a recipe</p>
    <h2 id="hl-use-title">Let TasteKit choose, <em>or name the one you want.</em></h2>
    <div class="hl-use-body">
      <details class="hl-use-item"><summary>It picks one from your brief</summary><div><p>Most briefs get a contact section from their niche; asking for one ('book an appointment', 'WhatsApp us', 'visit us', 'RSVP') adds it. The recipe is picked for what the visitor does and the channels the brief really has, plus two alternatives. 'No contact section' drops it and keeps one way to reach the business in the footer.</p><code>decide_design({
  request: "café, Gulberg, open 8–11,
    WhatsApp 0300 5550142"
})</code></div></details>
      <details class="hl-use-item"><summary>Ask for one by name</summary><div><p>Ask for a recipe or a whole family by id. The spec then carries its Contact block.</p><code>decide_design({
  request: "…",
  contact: "slot-picker"
})</code></div></details>
      <details class="hl-use-item"><summary>Read the full recipe</summary><div><p>Read the full recipe, with its fields, states, wireframe and phone plan, from the tool or the bundled engine.</p><code>get_contact_catalog({
  id: "whatsapp-first"
})
node engine/cli.js \\
  contact whatsapp-first</code></div></details>
    </div>
  </section>
</main>

<dialog class="hl-dialog" id="hl-dialog" aria-labelledby="hl-dname">
  <div class="hl-dhead"><span><b id="hl-dname"></b><span class="mono" id="hl-did"></span></span><span class="hl-dview" role="group" aria-label="Show"><button type="button" data-view="desk" aria-pressed="false">Desktop</button><button type="button" data-view="phone" aria-pressed="true">Phone</button></span><button class="hl-close" type="button" data-close>Close <span aria-hidden="true">✕</span></button></div>
  <div class="hl-dbody"><div class="hl-dshot" id="hl-dshot"></div><div class="hl-dpw"><div class="hl-dphone" id="hl-dphone" tabindex="0" aria-label="Phone view, scrolls"></div><span class="hl-fold mono" id="hl-fold" style="border-top:0;padding-top:0">375px<br>scroll the phone;<br>sticky bars<br>stay in reach</span></div></div>
</dialog>

${foot("..", "contact")}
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

  const state = { carrier: '', action: '', niche: '' };
  const cards = [...document.querySelectorAll('.hl-card')];
  const count = document.querySelector('[data-count]');
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.carrier || c.dataset.carrier === state.carrier) && (!state.action || c.dataset.actions.split(' ').includes(state.action)) && (!state.niche || c.dataset.niches.split(' ').includes(state.niche));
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
console.log(`contact lab: ${RECIPES.length} recipes in ${FAMILIES.length} families → ${OUT}`);
