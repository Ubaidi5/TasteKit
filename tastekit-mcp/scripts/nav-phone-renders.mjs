// Phone renders of every nav recipe for the Nav Lab: each header rebuilt for a 375px screen from its `mobile` plan,
// shown twice inside the hero lab's .ph frame (PHONE_CSS): first the closed bar over the top of the page (its menu
// button really opens and closes the menu: the lab's script toggles .is-open on the [data-nv] screen), then the
// same screen with the menu open. Drawers, sheets and overlays are real positioned layers in a 600px screen;
// rows are 48–56px, buttons 44px+, and nothing scrolls sideways except deliberate chip rows. Every class inside a
// render starts with `np`.
import { NICON, NPHOTO } from "./nav-renders.mjs";

const img = (k, cls = "", w = 700, extra = "", alt = "") => `<img class="${cls}" src="${NPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
/** The menu button: a real button whose label flips to Close when its screen is open. */
const tog = (cls = "", label = "Menu", icon = "") => `<button type="button" class="npx-tg ${cls}" data-nv-toggle aria-expanded="false" aria-controls="menu">${icon}<span class="npx-lc">${label}</span><span class="npx-lo">Close</span></button>`;
/** Link rows for an open menu; `on` is the current page's index; `chev` adds a chevron (a row that drills in). */
const rows = (items, on = -1, cls = "", chev = false, deep = -1) => `<ul class="npx-rows ${cls}">${items.map((x, i) => `<li${i === on ? ' class="on" aria-current="page"' : ""}${i === deep ? " data-nv-deep" : ""}><span>${x}</span>${chev ? NICON.chev : ""}</li>`).join("")}</ul>`;
const scrim = `<i class="npx-scrim" data-nv-toggle aria-hidden="true"></i>`;

/**
 * One phone render: the closed screen (interactive) and the same screen open (still).
 * o: { cls, css, kind, page, bar, menu, scrim?, label?, still? (screen 2 instead of the open state), deep? (screen 2 shows the second level) }
 */
const phone = (o) => {
  const screen = (still) => (`<div class="npx-s${still ? (o.still ? " npx-still" : " is-open npx-still") : ""}${still && o.deep ? " is-deep" : ""}" data-nv>${still && o.still ? o.still : `${o.page}${o.bar}${o.menu ?? ""}${o.scrim ? scrim : ""}`}</div>`).replace(/(id|aria-controls)="menu"/g, `$1="${o.cls}-menu-${still ? 2 : 1}"`);
  return { css: o.css, html: `<div class="ph np ${o.cls}">${screen(false)}<p class="npx-lbl"><span>${o.label ?? "Menu open"}</span><span>${o.kind}</span></p>${screen(true)}</div>` };
};

export const NAV_PHONE_CSS = `
.ph.np { background: #15130f; }
.ph.np h1, .ph.np h2, .ph.np h3, .ph.np ul, .ph.np ol, .ph.np figure { margin: 0; padding: 0; } .ph.np li { list-style: none; }
.ph.np svg { display: block; width: 22px; height: 22px; flex: none; }
.ph.np button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
.ph .npx-s { position: relative; height: 600px; overflow: hidden; isolation: isolate; }
.ph .npx-lbl { display: flex; justify-content: space-between; margin: 0; padding: 11px 16px; color: #f1eee7; font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .06em; text-transform: uppercase; }
.ph .npx-lbl span:last-child { color: #e0835f; }
.ph .npx-bar { position: absolute; left: 0; right: 0; top: 0; z-index: 25; height: 60px; display: flex; align-items: center; gap: 10px; padding: 0 12px 0 20px; }
.ph .npx-tg { min-width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 10px; font-weight: 600; font-size: 15px; }
.ph .npx-lo { display: none; } .ph .is-open .npx-lo { display: inline; } .ph .is-open .npx-lc { display: none; }
.ph .npx-ib { width: 44px; height: 44px; display: inline-grid; place-items: center; position: relative; }
.ph .npx-badge { position: absolute; right: 4px; top: 5px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; display: grid; place-items: center; font: 700 10.5px/1 "Instrument Sans"; }
.ph .npx-btn { display: inline-flex; align-items: center; justify-content: center; height: 40px; padding: 0 16px; font-weight: 600; font-size: 14.5px; white-space: nowrap; position: relative; }
.ph .npx-btn::after { content: ""; position: absolute; inset: -2px -2px; min-height: 44px; }
.ph .npx-wide { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 52px; font-weight: 600; font-size: 16px; }
.ph .npx-rows li { min-height: 56px; display: flex; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 1px solid currentColor; border-bottom-color: color-mix(in srgb, currentColor 14%, transparent); font-size: 18px; font-weight: 500; cursor: pointer; }
.ph .npx-rows li.on span { box-shadow: inset 0 -2px 0 currentColor; padding-bottom: 2px; } .ph .npx-rows svg { width: 18px; height: 18px; opacity: .6; }
.ph .npx-small { font-size: 15px; line-height: 1.6; }
.ph .npx-m { position: absolute; z-index: 30; visibility: hidden; transition: transform .28s cubic-bezier(.22,1,.36,1), opacity .2s ease, visibility 0s .28s; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; }
.ph .is-open > .npx-m { visibility: visible; transition: transform .3s cubic-bezier(.22,1,.36,1), opacity .2s ease; }
.ph .npx-m--drawer { top: 0; right: 0; bottom: 0; width: 86%; clip-path: inset(0 0 0 100%); box-shadow: -20px 0 40px -20px rgba(0,0,0,.5); transition: clip-path .3s cubic-bezier(.22,1,.36,1), visibility 0s .3s; }
.ph .is-open > .npx-m--drawer, .ph .is-open > .npx-m--drill { clip-path: inset(0 0 0 0); transition: clip-path .32s cubic-bezier(.22,1,.36,1); }
.ph .npx-m--full { inset: 0; opacity: 0; } .ph .is-open > .npx-m--full { opacity: 1; }
.ph .npx-m--top { left: 0; right: 0; top: 60px; z-index: 20; opacity: 0; transform: translateY(-10px); box-shadow: 0 30px 40px -24px rgba(0,0,0,.45); } .ph .is-open > .npx-m--top { opacity: 1; transform: none; }
.ph .npx-m--bottom { left: 0; right: 0; bottom: 0; transform: translateY(100%); border-radius: 22px 22px 0 0; padding-top: 8px; box-shadow: 0 -20px 40px -20px rgba(0,0,0,.45); } .ph .is-open > .npx-m--bottom { transform: none; }
.ph .npx-m--bottom::before { content: ""; display: block; width: 40px; height: 4px; margin: 4px auto 10px; border-radius: 2px; background: currentColor; opacity: .25; }
.ph .npx-m--drill { inset: 0; clip-path: inset(0 0 0 100%); transition: clip-path .3s cubic-bezier(.22,1,.36,1), visibility 0s .3s; }
.ph .npx-m--search { inset: 0; opacity: 0; transform: translateY(18px); } .ph .is-open > .npx-m--search { opacity: 1; transform: none; }
.ph .npx-l2 { display: none; } .ph .is-deep .npx-l2 { display: block; } .ph .is-deep .npx-l1 { display: none; }
.ph .npx-scrim { position: absolute; inset: 0; z-index: 15; background: rgba(10,10,10,.5); opacity: 0; visibility: hidden; transition: opacity .25s, visibility 0s .25s; cursor: pointer; }
.ph .is-open > .npx-scrim { opacity: 1; visibility: visible; transition: opacity .25s; }
.ph .npx-top { height: 60px; display: flex; align-items: center; justify-content: space-between; padding: 0 12px 0 20px; }
.ph .npx-chips { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; padding: 0 20px; } .ph .npx-chips::-webkit-scrollbar { display: none; }
.ph .npx-chips span { flex: none; min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1px solid currentColor; border-color: color-mix(in srgb, currentColor 30%, transparent); font-size: 14.5px; font-weight: 500; }
.ph .npx-chips .on { border-color: currentColor; font-weight: 700; box-shadow: inset 0 0 0 1px currentColor; }
.ph .npx-k { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
@media (prefers-reduced-motion: reduce) { .ph .npx-m, .ph .is-open > .npx-m, .ph .npx-scrim { transition: none; } }
`;

export const PHONES = {
  // ---------------- bar ----------------
  "ruled-classic": () => phone({
    cls: "np01", kind: "drawer", scrim: true,
    css: `.np01 .npx-s { background: #f5f3ee; color: #14302c; }
.np01 .npx-bar { border-bottom: 1px solid rgba(20,48,44,.14); background: #f5f3ee; } .np01 .np-w { margin-right: auto; font: 600 19px/1 Fraunces; letter-spacing: -.02em; } .np01 .np-w span { color: #2c7a6f; }
.np01 .npx-btn { background: #14302c; color: #f5f3ee; border-radius: 6px; height: 36px; padding: 0 14px; }
.np01 .np-hero { padding: 92px 20px 0; } .np01 h1 { font: 400 38px/1.04 Fraunces; letter-spacing: -.03em; } .np01 .np-p { margin: 14px 0 20px; font-size: 16px; line-height: 1.5; color: #4a5f5b; } .np01 .np-img { width: 100%; height: 230px; object-fit: cover; border-radius: 10px; }
.np01 .npx-m { background: #f5f3ee; padding: 0 20px 24px; display: flex; flex-direction: column; } .np01 .npx-top { padding: 0 0 0 0; margin-right: -8px; } .np01 .npx-top b { font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #6b7d79; }
.np01 .npx-rows { margin-top: 6px; } .np01 .np-call { margin-top: 18px; font-size: 16px; font-weight: 600; min-height: 44px; display: flex; align-items: center; gap: 10px; } .np01 .npx-wide { margin-top: auto; background: #14302c; color: #f5f3ee; border-radius: 8px; }`,
    page: `<div class="np-hero"><h1>Prices, written down before you sit in the chair.</h1><p class="np-p">Every treatment at the Gulberg clinic with its price in rupees.</p>${img("dental", "np-img", 700)}</div>`,
    bar: `<header class="npx-bar"><span class="np-w">Shifa <span>Dental</span></span><span class="npx-btn">Book</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--drawer" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><b>Menu</b>${tog("", "Menu")}</div>${rows(["Treatments", "Our dentists", "Prices", "Insurance", "Visit"], 2)}<span class="np-call">${NICON.phone}042 3571 8800</span><span class="npx-wide">Book a visit</span></div>`,
  }),

  "centred-split": () => phone({
    cls: "np02", kind: "fullscreen",
    css: `.np02 .npx-s { background: #2a211c; color: #fbf6ef; }
.np02 .np-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%; } .np02 .np-scrim { position: absolute; inset: 0; background: linear-gradient(rgba(20,14,10,.55), rgba(20,14,10,0) 22%, rgba(20,14,10,0) 55%, rgba(20,14,10,.6)); }
.np02 .npx-bar { display: grid; grid-template-columns: 1fr auto 1fr; padding: 0 8px; font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; } .np02 .npx-tg { justify-self: start; font-size: 12.5px; letter-spacing: .14em; }
.np02 .np-logo { font: 400 22px/1 "Bodoni Moda"; letter-spacing: .28em; padding-left: .28em; } .np02 .np-bag { justify-self: end; } .np02 .npx-badge { background: #fbf6ef; color: #2a211c; }
.np02 .np-cap { position: absolute; left: 20px; bottom: 34px; } .np02 .np-cap h1 { font: 400 46px/.98 "Bodoni Moda"; } .np02 .np-cap em { display: block; font-style: italic; } .np02 .np-cap p { margin-bottom: 10px; }
.np02 .npx-m { background: #f6f0e7; color: #2a211c; padding: 0 20px 22px; display: flex; flex-direction: column; } .np02 .npx-top { padding: 0; margin: 0 -12px 0 -12px; display: grid; grid-template-columns: 1fr auto 1fr; } .np02 .npx-top .npx-tg { justify-self: start; font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; }
.np02 .np-big { margin-top: 18px; font: 400 36px/1.32 "Bodoni Moda"; } .np02 .np-big li.on { font-style: italic; } .np02 .np-big li.on::after { content: " ·"; }
.np02 .np-sm { margin-top: 18px; display: flex; flex-wrap: wrap; gap: 0 22px; font-size: 15px; } .np02 .np-sm span { min-height: 44px; display: inline-flex; align-items: center; }
.np02 .np-ed { margin-top: auto; display: flex; gap: 14px; align-items: center; } .np02 .np-ed img { width: 92px; height: 92px; object-fit: cover; } .np02 .np-ed p { font: 400 20px/1.15 "Bodoni Moda"; }`,
    page: `${img("kurta", "np-bg", 800)}<div class="np-scrim"></div><div class="np-cap"><p class="npx-k">Winter 2026</p><h1>The Indigo<em>Edit</em></h1></div>`,
    bar: `<header class="npx-bar">${tog("", "Menu")}<span class="np-logo">Zarnish</span><span class="npx-ib np-bag">${NICON.bag}<span class="npx-badge">2</span></span></header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu"><div class="npx-top">${tog("", "Menu")}<span class="np-logo" style="font:400 22px/1 'Bodoni Moda';letter-spacing:.28em">Zarnish</span><span class="npx-ib" style="justify-self:end">${NICON.bag}</span></div><nav aria-label="Main"><ul class="np-big"><li class="on" aria-current="page">Women</li><li>Bridal</li><li>Unstitched</li><li>Stories</li></ul></nav><p class="np-sm"><span>Account</span><span>Search</span><span>Store finder</span><span>English · PKR</span></p><div class="np-ed">${img("ruffle", "", 300)}<p>The Indigo Edit, 42 pieces →</p></div></div>`,
  }),

  "index-numbered": () => phone({
    cls: "np03", kind: "fullscreen",
    css: `.np03 .npx-s { background: #eceae4; color: #161616; }
.np03 .npx-bar { justify-content: space-between; font: 500 13px/1 "JetBrains Mono"; } .np03 .np-name { font: 600 16px/1 "Instrument Sans"; } .np03 .npx-tg { font: 500 13px/1 "JetBrains Mono"; }
.np03 .np-img { position: absolute; left: 20px; right: 20px; top: 60px; height: 380px; width: calc(100% - 40px); object-fit: cover; } .np03 h1 { position: absolute; left: 20px; top: 456px; font: 500 36px/1 Archivo; font-stretch: 85%; letter-spacing: -.02em; } .np03 .np-meta { position: absolute; left: 20px; top: 506px; font: 500 12px/1.6 "JetBrains Mono"; color: #6a6a6a; }
.np03 .npx-m { background: #161616; color: #eceae4; padding: 0 20px 24px; display: flex; flex-direction: column; } .np03 .npx-top { padding: 0; margin-right: -10px; font: 500 13px/1 "JetBrains Mono"; } .np03 .npx-top .npx-tg { font: 500 13px/1 "JetBrains Mono"; }
.np03 .np-l { margin-top: 30px; } .np03 .np-l li { display: flex; align-items: baseline; gap: 14px; min-height: 68px; border-bottom: 1px solid rgba(236,234,228,.18); font: 500 40px/1.5 Archivo; font-stretch: 85%; letter-spacing: -.02em; } .np03 .np-l small { font: 500 12px/1 "JetBrains Mono"; color: rgba(236,234,228,.5); } .np03 .np-l li.on, .np03 .np-l li.on small { color: #ff7a4d; }
.np03 .np-f { margin-top: auto; font: 500 13px/1.8 "JetBrains Mono"; color: rgba(236,234,228,.7); }`,
    page: `${img("courtyard", "np-img", 800)}<h1>Courtyard House, DHA</h1><p class="np-meta">Residence · 2025 · 420 m²</p>`,
    bar: `<header class="npx-bar"><span class="np-name">Noor Studio</span>${tog("", "Menu (4)")}</header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span style="font:600 16px/1 'Instrument Sans'">Noor Studio</span>${tog("", "Menu (4)")}</div><nav aria-label="Main"><ol class="np-l"><li class="on" aria-current="page"><small aria-hidden="true">01</small>Work</li><li><small aria-hidden="true">02</small>Studio</li><li><small aria-hidden="true">03</small>Journal</li><li><small aria-hidden="true">04</small>Contact</li></ol></nav><p class="np-f">studio@noor.pk<br>Instagram · LinkedIn<br>Lahore, 14:32</p></div>`,
  }),

  "plain-text-row": () => phone({
    cls: "np04", kind: "inline", label: "Nothing to open: another page, its link marked",
    css: `.np04 .npx-s { background: #fbfaf7; color: #1b1b1b; font: 400 17px/1.55 Newsreader, Georgia, serif; }
.np04 .np-h { padding: 28px 20px 0; } .np04 .np-me { font-weight: 600; } .np04 .np-row { display: flex; flex-wrap: wrap; gap: 0 18px; margin-top: 2px; }
.np04 .np-row span { min-height: 44px; display: inline-flex; align-items: center; text-decoration: underline; text-decoration-color: rgba(27,27,27,.35); text-underline-offset: 4px; } .np04 .np-row .on { text-decoration: none; font-weight: 600; }
.np04 .np-intro { margin: 22px 20px 0; font-size: 22px; line-height: 1.35; } .np04 .np-img { margin: 22px 20px 0; width: calc(100% - 40px); height: 240px; object-fit: cover; } .np04 .np-c { margin: 8px 20px 0; font-size: 14px; color: #6b6b6b; }
.np04 .np-ab { margin: 22px 20px 0; font-size: 17px; line-height: 1.6; } .np04 .np-ab p + p { margin-top: 14px; }`,
    page: `<header class="np-h"><span class="np-me">Hina Qureshi</span><nav class="np-row" aria-label="Main"><span class="on" aria-current="page">Work</span><span>Writing</span><span>About</span><span>hina@qureshi.studio</span></nav></header><p class="np-intro">I design typefaces and identities for Urdu and Latin together.</p>${img("sketch", "np-img", 700)}<p class="np-c">Qalam Naskh, in progress</p>`,
    bar: "",
    still: `<header class="np-h"><span class="np-me">Hina Qureshi</span><nav class="np-row" aria-label="Main"><span>Work</span><span>Writing</span><span class="on" aria-current="page">About</span><span>hina@qureshi.studio</span></nav></header><div class="np-ab"><p>I grew up between my grandfather's sign-painting shop in Hyderabad and a school that taught only Latin letters.</p><p>Since 2016 I have drawn type for newspapers, banks and two airlines, always for both scripts at once. I teach a short course on bilingual typesetting every winter.</p></div>`,
  }),

  "masthead-condense": () => phone({
    cls: "np05", kind: "top-sheet", scrim: true,
    css: `.np05 .npx-s { background: #f3efe6; color: #1c1a16; }
.np05 .np-mh { padding: 20px 20px 0; text-align: center; } .np05 .np-name { font: 500 40px/.95 Newsreader; letter-spacing: -.035em; } .np05 .np-date { margin-top: 8px; font: 500 10.5px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #6d665a; }
.np05 .np-rule { margin-top: 12px; border-top: 3px double #1c1a16; } .np05 .npx-chips { margin: 0 -20px; padding: 8px 20px; border-bottom: 1px solid rgba(28,26,22,.2); } .np05 .npx-chips span { border-radius: 0; border: 0; padding: 0 12px 0 0; font: 600 12px/1 "Instrument Sans"; letter-spacing: .1em; text-transform: uppercase; } .np05 .npx-chips .on { box-shadow: inset 0 -2px 0 #b3261e; }
.np05 .np-lead { padding: 18px 20px 0; } .np05 .np-lead img { width: 100%; height: 190px; object-fit: cover; } .np05 .np-lead h2 { margin-top: 12px; font: 400 27px/1.08 Newsreader; letter-spacing: -.02em; }
.np05 .npx-bar { height: 56px; background: #f3efe6; box-shadow: 0 1px 0 rgba(28,26,22,.2); transform: translateY(-100%); justify-content: space-between; } .np05 .is-open .npx-bar { transform: none; } .np05 .npx-bar b { font: 500 20px/1 Newsreader; letter-spacing: -.02em; }
.np05 .npx-m--top { top: 56px; background: #f3efe6; padding: 4px 20px 22px; } .np05 .npx-rows li { font: 600 14px/1 "Instrument Sans"; letter-spacing: .1em; text-transform: uppercase; min-height: 52px; } .np05 .npx-wide { margin-top: 18px; border: 1.5px solid #1c1a16; } .np05 .np-ab { margin-top: 12px; display: flex; gap: 20px; font-size: 15px; } .np05 .np-ab span { min-height: 44px; display: inline-flex; align-items: center; }`,
    page: `<header class="np-mh"><p class="np-name">The Khaka Report</p><p class="np-date">Vol. 4 · Lahore · 10 Dec 2026</p><div class="np-rule"></div><nav class="npx-chips" aria-label="Sections"><span class="on" aria-current="page">Field notes</span><span>Water</span><span>Schools</span><span>Health</span><span>The numbers</span><span>Donate</span></nav></header><div class="np-lead">${img("wheat", "", 700)}<h2>Forty farmers, one shared thresher, and no middleman this harvest.</h2></div>`,
    bar: `<header class="npx-bar"><b>The Khaka Report</b>${tog("", "Sections")}</header>`,
    menu: `<div class="npx-m npx-m--top" id="menu" role="dialog" aria-label="Sections">${rows(["Field notes", "Water", "Schools", "Health", "The numbers"], 0)}<span class="npx-wide">Donate</span><p class="np-ab"><span>About</span><span>Contact</span><span>Annual report</span></p></div>`,
    label: "Scrolled: the slim bar, sections open",
  }),

  // ---------------- float ----------------
  "floating-pill": () => phone({
    cls: "np06", kind: "top-sheet",
    css: `.np06 .npx-s { background: #f4f4f1; color: #10141c; }
.np06 .np-pill { position: absolute; left: 12px; right: 12px; top: 12px; z-index: 30; border-radius: 26px; background: rgba(255,255,255,.82); backdrop-filter: blur(14px); box-shadow: 0 0 0 1px rgba(16,20,28,.1), 0 16px 30px -18px rgba(16,20,28,.4); overflow: hidden; }
.np06 .np-row { height: 56px; display: flex; align-items: center; gap: 8px; padding: 0 6px 0 16px; } .np06 .np-logo { margin-right: auto; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 17px; letter-spacing: -.02em; } .np06 .np-logo i { width: 18px; height: 18px; border-radius: 5px; background: #1f6f5c; }
.np06 .npx-btn { height: 36px; border-radius: 999px; background: #1f6f5c; color: #fff; padding: 0 14px; } .np06 .npx-tg { width: 44px; border-radius: 50%; background: #10141c; color: #fff; padding: 0; } .np06 .npx-tg svg { width: 18px; height: 18px; } .np06 .npx-tg .npx-lc, .np06 .npx-tg .npx-lo { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.np06 .np-more { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s cubic-bezier(.22,1,.36,1); } .np06 .is-open .np-more { grid-template-rows: 1fr; } .np06 .np-more > div { overflow: hidden; padding: 0 16px; } .np06 .npx-rows li { min-height: 52px; font-size: 17px; } .np06 .npx-wide { margin: 14px 0 16px; border-radius: 999px; background: #1f6f5c; color: #fff; }
.np06 .np-hero { padding: 104px 20px 0; } .np06 h1 { font: 600 38px/1.02 "Bricolage Grotesque"; letter-spacing: -.04em; } .np06 .np-p { margin-top: 14px; font-size: 16px; line-height: 1.5; color: #4a5160; }
.np06 .np-card { margin: 22px 20px 0; border-radius: 14px; background: #fff; padding: 16px; box-shadow: 0 0 0 1px rgba(16,20,28,.08); } .np06 .np-card div { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eceef1; font-size: 14.5px; } .np06 .np-card b { font-weight: 600; } .np06 .np-ok { color: #1f6f5c; font-weight: 600; }`,
    page: `<div class="np-hero"><h1>Invoices your accountant won't send back.</h1><p class="np-p">FBR-ready invoices and payroll on the 1st, for shops of 2 to 50 people.</p></div><div class="np-card"><div><b>Chenab Textiles</b><span class="np-ok">Paid · Rs 184,000</span></div><div><b>Mehran Foods</b><span>Due 15 Dec</span></div><div><b>Rang Paints</b><span>Due 20 Dec</span></div></div>`,
    bar: `<header class="np-pill"><div class="np-row"><span class="np-logo"><i></i>Ledgerly</span><span class="npx-btn">Try free</span>${tog("", "Menu", NICON.menu)}</div><div class="np-more" id="menu"><div>${rows(["Product", "Pricing", "Customers", "Changelog", "Sign in"], 0)}<span class="npx-wide">Try it free for 30 days</span></div></div></header>`,
  }),

  "transparent-solidify": () => phone({
    cls: "np07", kind: "fullscreen",
    css: `.np07 .npx-s { background: #1a1d1f; color: #fff; }
.np07 .np-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% 50%; } .np07 .np-sc { position: absolute; inset: 0; background: linear-gradient(rgba(10,12,14,.55), rgba(10,12,14,0) 24%, rgba(10,12,14,0) 50%, rgba(10,12,14,.7)); }
.np07 .np-logo { margin-right: auto; font: 400 23px/1 Fraunces; } .np07 .npx-btn { height: 36px; border: 1.5px solid rgba(255,255,255,.85); border-radius: 999px; padding: 0 14px; }
.np07 .np-hero { position: absolute; left: 20px; right: 20px; bottom: 30px; } .np07 h1 { font: 300 46px/1 Fraunces; letter-spacing: -.03em; } .np07 .np-p { margin: 12px 0 18px; opacity: .9; } .np07 .np-hero .npx-wide { background: #fff; color: #1f2420; border-radius: 999px; }
.np07 .npx-m { color: #fff; padding: 0 20px 24px; display: flex; flex-direction: column; } .np07 .npx-m .np-bg2 { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; filter: brightness(.35) saturate(.8); }
.np07 .npx-top { padding: 0; margin-right: -12px; } .np07 .np-big { margin-top: 26px; font: 300 36px/1.55 Fraunces; letter-spacing: -.02em; } .np07 .np-big li { min-height: 56px; } .np07 .np-big li.on { font-style: italic; } .np07 .np-big li.on::before { content: "— "; }
.np07 .np-info { margin-top: auto; font-size: 15px; line-height: 1.7; opacity: .85; } .np07 .npx-m .npx-wide { margin-top: 16px; background: #8b3a1e; color: #fff; border-radius: 999px; }`,
    page: `${img("peaks", "np-bg", 900)}<div class="np-sc"></div><div class="np-hero"><h1>Twelve rooms facing Rakaposhi.</h1><p class="np-p">Karimabad, 2,438 m</p><span class="npx-wide">Check dates</span></div>`,
    bar: `<header class="npx-bar"><span class="np-logo">Dera Hunza</span><span class="npx-btn">Reserve</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu">${img("peaks", "np-bg2", 900)}<div class="npx-top"><span style="font:400 23px/1 Fraunces">Dera Hunza</span>${tog("", "Menu")}</div><nav aria-label="Main"><ul class="np-big"><li class="on" aria-current="page">Rooms</li><li>Dining</li><li>Treks</li><li>Weddings</li><li>Getting here</li></ul></nav><p class="np-info">Karimabad, Hunza · 0581 345 7720<br>Open April to November</p><span class="npx-wide">Reserve a room</span></div>`,
  }),

  "slim-autohide": () => phone({
    cls: "np08", kind: "drawer", scrim: true,
    css: `.np08 .npx-s { background: #f2f1ed; color: #141414; }
.np08 .npx-bar { height: 52px; background: #f2f1ed; border-bottom: 1px solid rgba(20,20,20,.12); justify-content: space-between; } .np08 .np-logo { font: 700 17px/1 "Bricolage Grotesque"; letter-spacing: -.03em; }
.np08 .np-prog { position: absolute; left: 0; top: 51px; z-index: 26; height: 2px; width: 38%; background: #e0451f; }
.np08 .np-body { padding: 76px 20px 0; } .np08 .npx-k { color: #6c6a64; } .np08 h1 { margin-top: 10px; font: 600 36px/1 "Bricolage Grotesque"; letter-spacing: -.045em; } .np08 .np-img { margin-top: 18px; width: 100%; height: 250px; object-fit: cover; } .np08 .np-p { margin-top: 14px; font-size: 16px; line-height: 1.55; }
.np08 .npx-m { background: #141414; color: #f2f1ed; padding: 0 20px 24px; display: flex; flex-direction: column; } .np08 .npx-top { padding: 0; margin-right: -10px; height: 52px; } .np08 .npx-rows li { font: 600 22px/1 "Bricolage Grotesque"; letter-spacing: -.02em; min-height: 60px; } .np08 .npx-rows li.on span { box-shadow: none; } .np08 .npx-rows li.on span::before { content: "● "; font-size: 10px; color: #e0451f; vertical-align: 4px; }
.np08 .np-act { margin-top: auto; font-size: 17px; font-weight: 600; min-height: 52px; display: flex; align-items: center; border-top: 1px solid rgba(242,241,237,.2); }`,
    page: `<div class="np-body"><p class="npx-k">Case study · 9 min read</p><h1>How a clinic chain cut its no-shows by a third.</h1>${img("meeting", "np-img", 700)}<p class="np-p">Rahbar Health runs 14 clinics in Lahore and Multan. In 2024, one in four patients didn't turn up.</p></div><i class="np-prog" aria-hidden="true"></i>`,
    bar: `<header class="npx-bar"><span class="np-logo">Ringsix</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--drawer" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span class="npx-k" style="opacity:.6">Menu</span>${tog("", "Menu")}</div>${rows(["Work", "Approach", "Journal", "About"], 0)}<span class="np-act">Start a project →</span></div>`,
  }),

  // ---------------- utility ----------------
  "utility-strip": () => phone({
    cls: "np09", kind: "drawer + accordion", scrim: true,
    css: `.np09 .npx-s { background: #f7f5f0; color: #1b2433; }
.np09 .npx-bar { gap: 4px; background: #f7f5f0; border-bottom: 1px solid rgba(27,36,51,.14); } .np09 .np-logo { margin-right: auto; font: 500 20px/1 "Bodoni Moda"; } .np09 .np-call { width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid #1b2433; display: grid; place-items: center; } .np09 .np-call svg { width: 18px; height: 18px; }
.np09 .npx-btn { background: #7a2e2a; color: #fff; border-radius: 4px; height: 36px; padding: 0 12px; margin: 0 2px 0 6px; }
.np09 .np-hero { padding: 86px 20px 0; } .np09 h1 { font: 400 36px/1.06 "Bodoni Moda"; letter-spacing: -.02em; } .np09 .np-p { margin-top: 12px; font-size: 16px; line-height: 1.5; color: #4b5563; } .np09 .np-img { margin-top: 18px; width: 100%; height: 250px; object-fit: cover; object-position: 50% 20%; }
.np09 .npx-m { background: #f7f5f0; padding: 0 20px 20px; display: flex; flex-direction: column; } .np09 .npx-top { padding: 0; margin-right: -10px; }
.np09 details { border-bottom: 1px solid rgba(27,36,51,.14); } .np09 summary { min-height: 56px; display: flex; align-items: center; justify-content: space-between; font-size: 18px; font-weight: 500; list-style: none; cursor: pointer; } .np09 summary::-webkit-details-marker { display: none; } .np09 summary::after { content: "+"; font-size: 22px; font-weight: 300; } .np09 details[open] summary::after { content: "−"; }
.np09 details li { min-height: 44px; display: flex; align-items: center; padding-left: 14px; font-size: 16px; color: #4b5563; } .np09 .npx-rows li { font-size: 18px; }
.np09 .np-facts { margin: 16px 0; font-size: 15px; line-height: 1.7; } .np09 .np-facts span { display: flex; gap: 10px; align-items: center; } .np09 .np-facts svg { width: 17px; height: 17px; opacity: .7; } .np09 .np-lang { display: flex; gap: 8px; margin-bottom: 14px; } .np09 .np-lang span { flex: 1; min-height: 44px; display: grid; place-items: center; border: 1px solid rgba(27,36,51,.25); font-size: 15px; } .np09 .np-lang .on { border-color: #1b2433; font-weight: 600; }
.np09 .np-two { margin-top: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .np09 .np-two span { height: 52px; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 600; border: 1.5px solid #1b2433; } .np09 .np-two span:last-child { background: #7a2e2a; color: #fff; border-color: #7a2e2a; } .np09 .np-two svg { width: 18px; height: 18px; }`,
    page: `<div class="np-hero"><h1>Fixed fees for family and property cases.</h1><p class="np-p">Khula, inheritance and tenancy, with the fee agreed in writing at the first meeting.</p>${img("suit", "np-img", 700)}</div>`,
    bar: `<header class="npx-bar"><span class="np-logo">Saya &amp; Co.</span><span class="np-call" aria-label="Call 021 3587 2200">${NICON.phone}</span><span class="npx-btn">Book</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--drawer" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span class="npx-k" style="opacity:.6">Menu</span>${tog("", "Menu")}</div><details open><summary>Practice areas</summary><ul><li>Family and khula</li><li>Inheritance</li><li>Property and tenancy</li><li>Company law</li></ul></details>${rows(["Our lawyers", "Fees", "Insights"], 1)}<div class="np-facts"><span>${NICON.clock}Open today 9:00–18:00</span><span>${NICON.pin}Clifton Block 5, Karachi</span></div><div class="np-lang"><span class="on" lang="en">English</span><span lang="ur">اردو</span></div><div class="np-two"><span>${NICON.phone}Call</span><span>Book</span></div></div>`,
  }),

  "announcement-shop": () => phone({
    cls: "np10", kind: "drill-in", deep: true,
    css: `.np10 .npx-s { background: #fbf8f4; color: #231a16; }
.np10 .np-ann { position: absolute; left: 0; right: 0; top: 0; z-index: 26; height: 36px; display: flex; align-items: center; justify-content: center; background: #5b2333; color: #fbeee9; font-size: 12.5px; font-weight: 500; padding-right: 30px; } .np10 .np-x { position: absolute; right: 0; top: -4px; width: 44px; height: 44px; display: grid; place-items: center; } .np10 .np-x svg { width: 15px; height: 15px; }
.np10 .npx-bar { top: 36px; padding: 0 6px; gap: 0; background: #fbf8f4; border-bottom: 1px solid rgba(35,26,22,.12); } .np10 .np-logo { margin: 0 auto; font: 600 19px/1 "Bodoni Moda"; letter-spacing: .14em; padding-left: 44px; } .np10 .npx-badge { background: #5b2333; color: #fff; }
.np10 .npx-tg .npx-lc, .np10 .npx-tg .npx-lo { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.np10 .np-grid { position: absolute; left: 0; right: 0; top: 96px; bottom: 0; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 4px; } .np10 .np-grid figure { position: relative; min-height: 0; overflow: hidden; } .np10 .np-grid figure:first-child { grid-column: span 2; } .np10 .np-grid img { width: 100%; height: 100%; object-fit: cover; }
.np10 .np-grid figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 40px 14px 12px; background: linear-gradient(transparent, rgba(20,12,10,.6)); color: #fff; font: 400 24px/1 "Bodoni Moda"; text-shadow: 0 1px 10px rgba(0,0,0,.4); }
.np10 .npx-m { background: #fbf8f4; z-index: 30; padding: 0 20px; } .np10 .npx-top { padding: 0; margin: 0 -10px 0 -10px; } .np10 .np-s { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 14px; border-radius: 999px; background: #f0ebe4; color: #7a6d64; font-size: 15px; margin-bottom: 8px; } .np10 .np-s svg { width: 18px; height: 18px; }
.np10 .npx-rows li { font-size: 17px; } .np10 .np-back { display: flex; align-items: center; gap: 6px; min-height: 48px; font-size: 15px; font-weight: 600; cursor: pointer; } .np10 .np-back svg { width: 18px; height: 18px; } .np10 .npx-l2 h3 { font: 400 30px/1 "Bodoni Moda"; margin: 6px 0 8px; }
.np10 .np-foot { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15px; color: #6a5d55; } .np10 .np-foot span { min-height: 44px; display: inline-flex; align-items: center; } .np10 .np-tile { position: relative; margin-top: 12px; height: 120px; } .np10 .np-tile img { width: 100%; height: 100%; object-fit: cover; } .np10 .np-tile p { position: absolute; left: 12px; bottom: 10px; color: #fff; font: 400 20px/1 "Bodoni Moda"; }`,
    page: `<div class="np-ann">Free delivery over Rs 5,000 · Returns 14 days<span class="np-x" aria-label="Dismiss">${NICON.close}</span></div><div class="np-grid"><figure>${img("kurta", "", 800)}<figcaption>Winter lawn</figcaption></figure><figure>${img("ruffle", "", 400)}<figcaption>Co-ords</figcaption></figure><figure>${img("rose", "", 400)}<figcaption>Dupattas</figcaption></figure></div>`,
    bar: `<header class="npx-bar">${tog("", "Menu", NICON.menu)}<span class="np-logo">MAHRANG</span><span class="npx-ib">${NICON.search}</span><span class="npx-ib" aria-label="Bag, 2 items">${NICON.bag}<span class="npx-badge">2</span></span></header>`,
    menu: `<div class="npx-m npx-m--drill" id="menu" role="dialog" aria-label="Menu"><div class="npx-top">${tog("", "Menu", NICON.close)}<span style="font:600 19px/1 'Bodoni Moda';letter-spacing:.14em">MAHRANG</span><span class="npx-ib">${NICON.bag}</span></div><div class="np-s">${NICON.search}Search lawn, kurta…</div><div class="npx-l1">${rows(["New in", "Women", "Men", "Unstitched", "Sale"], -1, "", true, 1)}<p class="np-foot"><span>Account</span><span>Orders</span><span>Help</span><span>PKR · Pakistan</span></p></div><div class="npx-l2"><span class="np-back" data-nv-back>${NICON.back}All</span><h3>Women</h3>${rows(["Shop all women", "Kurtas", "Three-piece lawn", "Co-ords", "Dupattas"], 0, "", true)}<div class="np-tile">${img("kurta", "", 700)}<p>The winter edit →</p></div></div></div>`,
    label: "Menu open, one level in (Women)",
  }),

  "reserve-header": () => phone({
    cls: "np11", kind: "fullscreen + bottom action bar",
    css: `.np11 .npx-s { background: #16110d; color: #f6ede1; }
.np11 .np-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .85; } .np11 .np-sc { position: absolute; inset: 0; background: linear-gradient(rgba(22,17,13,.7), rgba(22,17,13,.05) 26%, rgba(22,17,13,.25) 55%, rgba(22,17,13,.9)); }
.np11 .npx-bar { justify-content: space-between; } .np11 .np-logo { font: 700 23px/1 Fraunces; letter-spacing: -.03em; color: #f2b35b; }
.np11 .np-hero { position: absolute; left: 20px; right: 20px; bottom: 96px; } .np11 h1 { font: 600 48px/.94 Fraunces; letter-spacing: -.045em; } .np11 .np-st { margin-top: 12px; display: inline-flex; align-items: center; gap: 8px; font-size: 14.5px; } .np11 .np-st i { width: 8px; height: 8px; border-radius: 50%; background: #5fd07a; }
.np11 .np-act { position: absolute; left: 0; right: 0; bottom: 0; z-index: 26; height: 76px; padding: 8px 10px 12px; display: grid; grid-template-columns: 1fr 1fr 1.2fr; gap: 8px; background: #16110d; border-top: 1px solid rgba(246,237,225,.14); }
.np11 .np-act span { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 12.5px; font-weight: 600; border-radius: 12px; } .np11 .np-act svg { width: 20px; height: 20px; } .np11 .np-act span:last-child { background: #f2b35b; color: #16110d; font-size: 15px; flex-direction: row; }
.np11 .npx-m { background: #16110d; padding: 0 20px 92px; display: flex; flex-direction: column; } .np11 .npx-top { padding: 0; margin-right: -10px; }
.np11 .np-big { margin-top: 18px; font: 600 34px/1.6 Fraunces; letter-spacing: -.03em; } .np11 .np-big li.on { color: #f2b35b; }
.np11 .np-hours { margin-top: auto; font-size: 14.5px; line-height: 1.75; color: #cbbba7; } .np11 .np-hours b { color: #f6ede1; font-weight: 600; }`,
    page: `${img("dining", "np-bg", 900)}<div class="np-sc"></div><div class="np-hero"><h1>Charcoal since 1986.</h1><p class="np-st"><i aria-hidden="true"></i>Open now · until 11:30pm</p></div><nav class="np-act" aria-label="Quick actions"><span>${NICON.phone}Call</span><span>${NICON.pin}Directions</span><span>Reserve</span></nav>`,
    bar: `<header class="npx-bar"><span class="np-logo">Koyla House</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span style="font:700 23px/1 Fraunces;color:#f2b35b">Koyla House</span>${tog("", "Menu")}</div><nav aria-label="Main"><ul class="np-big"><li class="on" aria-current="page">Menu</li><li>Visit</li><li>Private dining</li><li>Gift cards</li></ul></nav><p class="np-hours"><b>Open now · until 11:30pm</b><br>Mon–Thu 12:30–23:30 · Fri–Sun 12:30–00:30<br>41 MM Alam Road, Lahore · 042 3577 1986</p></div>`,
  }),

  // ---------------- mega ----------------
  "mega-columns": () => phone({
    cls: "np12", kind: "drill-in", deep: true,
    css: `.np12 .npx-s { background: #f4efe7; color: #2a2620; }
.np12 .npx-bar { padding: 0 6px; gap: 0; background: #f4efe7; border-bottom: 1px solid rgba(42,38,32,.12); } .np12 .np-logo { margin: 0 auto; font: 500 21px/1 Fraunces; letter-spacing: -.02em; padding-left: 44px; } .np12 .npx-badge { background: #2a2620; color: #fff; }
.np12 .npx-tg .npx-lc, .np12 .npx-tg .npx-lo { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.np12 .np-img { position: absolute; left: 0; right: 0; top: 60px; height: 380px; width: 100%; object-fit: cover; } .np12 .np-cap { position: absolute; left: 20px; top: 460px; right: 20px; } .np12 .np-cap h1 { font: 400 32px/1.05 Fraunces; letter-spacing: -.02em; } .np12 .np-cap p { margin-top: 8px; color: #7a6f60; }
.np12 .npx-m { background: #f4efe7; padding: 0 20px 20px; } .np12 .npx-top { padding: 0; margin: 0 -10px; } .np12 .npx-rows li { font-size: 17px; }
.np12 .np-back { display: flex; align-items: center; gap: 6px; min-height: 48px; font-size: 15px; font-weight: 600; cursor: pointer; } .np12 .np-back svg { width: 18px; height: 18px; } .np12 .npx-l2 h3 { font: 400 30px/1 Fraunces; margin: 4px 0 6px; } .np12 .npx-k { margin-top: 18px; color: #8a7f70; }
.np12 .np-tile { position: relative; margin-top: 16px; height: 130px; } .np12 .np-tile img { width: 100%; height: 100%; object-fit: cover; } .np12 .np-tile p { position: absolute; left: 12px; bottom: 10px; color: #fff; font: 400 21px/1 Fraunces; text-shadow: 0 1px 10px rgba(0,0,0,.4); }`,
    page: `${img("niches", "np-img", 800)}<div class="np-cap"><h1>Sheesham, oiled not lacquered.</h1><p>Made in Chiniot · delivered in 3 weeks</p></div>`,
    bar: `<header class="npx-bar">${tog("", "Menu", NICON.menu)}<span class="np-logo">Lakri &amp; Co.</span><span class="npx-ib">${NICON.search}</span><span class="npx-ib" aria-label="Bag, 1 item">${NICON.bag}<span class="npx-badge">1</span></span></header>`,
    menu: `<div class="npx-m npx-m--drill" id="menu" role="dialog" aria-label="Menu"><div class="npx-top">${tog("", "Menu", NICON.close)}<span style="font:500 21px/1 Fraunces">Lakri &amp; Co.</span><span class="npx-ib">${NICON.search}</span></div><div class="npx-l1">${rows(["New in", "Living", "Dining", "Bedroom", "Outdoor", "Trade"], -1, "", true, 1)}</div><div class="npx-l2"><span class="np-back" data-nv-back>${NICON.back}All rooms</span><h3>Living</h3><p class="npx-k">Seating</p>${rows(["Shop all living", "Sofas", "Armchairs", "Divans &amp; takhts"], 0, "", true)}<p class="npx-k">Tables &amp; storage</p>${rows(["Coffee tables", "Sheesham sideboards"], -1, "", true)}<div class="np-tile">${img("courtyard", "", 700)}<p>The courtyard edit →</p></div></div></div>`,
    label: "Menu open, one level in (Living)",
  }),

  "mega-products": () => phone({
    cls: "np13", kind: "accordion",
    css: `.np13 .npx-s { background: #fbfbfa; color: #111827; }
.np13 .npx-bar { background: #fbfbfa; border-bottom: 1px solid #ebecef; gap: 6px; } .np13 .np-logo { margin-right: auto; display: flex; align-items: center; gap: 8px; font: 700 18px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .np13 .np-logo i { width: 20px; height: 20px; border-radius: 6px; background: #c2410c; }
.np13 .npx-btn { background: #111827; color: #fff; border-radius: 8px; height: 36px; padding: 0 12px; }
.np13 .np-hero { padding: 92px 20px 0; } .np13 h1 { font: 600 36px/1.03 "Bricolage Grotesque"; letter-spacing: -.04em; } .np13 .np-p { margin-top: 12px; font-size: 16px; color: #4b5563; line-height: 1.5; }
.np13 .np-shot { margin: 22px 20px 0; height: 220px; border-radius: 12px; background: #fff; box-shadow: 0 0 0 1px #ebecef; padding: 18px; } .np13 .np-shot i { display: block; height: 10px; border-radius: 5px; background: #eef0f3; margin-bottom: 12px; } .np13 .np-shot b { display: block; height: 100px; border-radius: 8px; background: linear-gradient(#fff7ed, #fed7aa); margin: 16px 0; }
.np13 .npx-m { top: 60px; bottom: 0; left: 0; right: 0; background: #fbfbfa; padding: 4px 20px 20px; display: flex; flex-direction: column; opacity: 0; } .np13 .is-open > .npx-m { opacity: 1; }
.np13 details { border-bottom: 1px solid #ebecef; } .np13 summary { min-height: 56px; display: flex; align-items: center; justify-content: space-between; font-size: 18px; font-weight: 500; list-style: none; cursor: pointer; } .np13 summary::-webkit-details-marker { display: none; } .np13 summary svg { width: 18px; height: 18px; transition: transform .2s; } .np13 details[open] summary svg { transform: rotate(180deg); }
.np13 .np-it { display: grid; grid-template-columns: 36px 1fr; gap: 0 12px; padding: 9px 0; min-height: 56px; } .np13 .np-it span { grid-row: span 2; width: 36px; height: 36px; border-radius: 8px; display: grid; place-items: center; background: #fff1e6; color: #c2410c; } .np13 .np-it span svg { width: 19px; height: 19px; } .np13 .np-it b { font-size: 16px; font-weight: 600; } .np13 .np-it small { font-size: 14px; color: #6b7280; }
.np13 .npx-rows li { font-size: 18px; border-bottom-color: #ebecef; } .np13 .np-end { margin-top: auto; display: grid; gap: 10px; padding-top: 16px; } .np13 .np-end span { height: 52px; display: grid; place-items: center; font-weight: 600; border-radius: 10px; border: 1.5px solid #111827; } .np13 .np-end span:last-child { background: #111827; color: #fff; }`,
    page: `<div class="np-hero"><h1>Books, payroll and tax in one ledger.</h1><p class="np-p">For Pakistani businesses with 5 to 200 staff.</p></div><div class="np-shot"><i style="width:40%;background:#111827;opacity:.8"></i><i style="width:75%"></i><b></b><i style="width:85%"></i></div>`,
    bar: `<header class="npx-bar"><span class="np-logo"><i></i>Hisaab</span><span class="npx-btn">Start free</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu"><details open><summary>Product${NICON.down}</summary>${[[NICON.doc, "Invoicing", "FBR-ready invoices in two clicks"], [NICON.users, "Payroll", "Salaries and EOBI on the 1st"], [NICON.card, "Expenses", "Snap a receipt, it's filed"], [NICON.chart, "Reports", "A P&L your accountant likes"]].map(([i, a, b]) => `<div class="np-it"><span>${i}</span><b>${a}</b><small>${b}</small></div>`).join("")}</details><details><summary>Solutions${NICON.down}</summary></details>${rows(["Customers", "Pricing", "Docs"])}<div class="np-end"><span>Sign in</span><span>Start free</span></div></div>`,
  }),

  "category-rail": () => phone({
    cls: "np14", kind: "inline", label: "Scrolled: the category row sticks",
    css: `.np14 .npx-s { background: #fff; color: #1d2433; }
.np14 .np-top { height: 58px; display: flex; align-items: center; gap: 4px; padding: 0 8px 0 20px; } .np14 .np-logo { margin-right: auto; font: 800 22px/1 Archivo; letter-spacing: -.04em; color: #0f766e; } .np14 .np-logo span { color: #1d2433; }
.np14 .np-s { margin: 0 20px; display: flex; align-items: center; gap: 10px; height: 50px; padding: 0 14px; border-radius: 10px; border: 1.5px solid #d6dbe3; color: #6b7280; font-size: 15px; } .np14 .np-s svg { width: 19px; height: 19px; }
.np14 .np-rail { margin-top: 10px; border-bottom: 1px solid #e3e7ee; } .np14 .np-rail .npx-chips { padding: 0 20px 10px; } .np14 .npx-chips span { border-radius: 8px; font-size: 14px; } .np14 .npx-chips .on { background: #0f766e; color: #fff; border-color: #0f766e; box-shadow: none; }
.np14 .np-res { padding: 14px 20px 0; } .np14 .np-res h1 { font: 700 21px/1.15 Archivo; letter-spacing: -.02em; } .np14 .np-res p { color: #6b7280; font-size: 14px; margin-top: 4px; }
.np14 .np-card { margin: 14px 20px 0; } .np14 .np-card img { width: 100%; height: 190px; object-fit: cover; border-radius: 10px; } .np14 .np-card b { display: block; margin-top: 10px; font: 700 18px/1 Archivo; } .np14 .np-card p { margin-top: 6px; color: #4b5563; font-size: 14.5px; }
.np14 .np-stuck { position: absolute; left: 0; right: 0; top: 0; z-index: 5; background: #fff; box-shadow: 0 8px 20px -14px rgba(29,36,51,.5); padding-top: 10px; }`,
    page: `<div class="np-top"><span class="np-logo">ghar<span>.pk</span></span><span class="npx-ib">${NICON.heart}</span><span class="npx-ib">${NICON.user}</span></div><div class="np-s">${NICON.search}Area, project or developer</div><nav class="np-rail" aria-label="Categories"><div class="npx-chips"><span>For sale</span><span class="on" aria-current="page">For rent</span><span>New projects</span><span>Plots</span><span>Commercial</span><span>DHA</span><span>Bahria Town</span></div></nav><div class="np-res"><h1>Houses for rent in Lahore</h1><p>1,284 listings</p></div><div class="np-card">${img("house", "", 700)}<b>Rs 3.2 lakh / month</b><p>1 kanal · 5 beds · DHA Phase 6</p></div>`,
    bar: "",
    still: `<nav class="np-rail np-stuck" aria-label="Categories"><div class="npx-chips" style="padding-top:0"><span>For sale</span><span class="on" aria-current="page">For rent</span><span>New projects</span><span>Plots</span><span>Commercial</span><span>DHA</span><span>Bahria Town</span></div></nav><div style="padding-top:64px"><div class="np-card">${img("villa", "", 700)}<b>Rs 1.85 lakh / month</b><p>10 marla · 4 beds · Bahria Town</p></div><div class="np-card">${img("brick", "", 700)}<b>Rs 95,000 / month</b><p>5 marla · 3 beds · Johar Town</p></div></div>`,
  }),

  // ---------------- overlay ----------------
  "fullscreen-type": () => phone({
    cls: "np15", kind: "fullscreen",
    css: `.np15 .npx-s { background: #111; color: #fff; }
.np15 .np-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } .np15 .npx-bar { justify-content: space-between; color: #fff; background: linear-gradient(rgba(10,8,6,.66), rgba(10,8,6,0)); text-shadow: 0 1px 8px rgba(0,0,0,.35); font: 600 17px/1 "Instrument Sans"; } .np15 .npx-tg { font-size: 16px; }
.np15 .np-cap { position: absolute; left: 20px; right: 20px; bottom: 26px; font: 500 12.5px/1.5 "JetBrains Mono"; text-shadow: 0 1px 8px rgba(0,0,0,.6); }
.np15 .npx-m { background: #d9482b; color: #160f0c; padding: 0 20px 26px; display: flex; flex-direction: column; } .np15 .npx-top { padding: 0; margin-right: -10px; font: 600 17px/1 "Instrument Sans"; } .np15 .npx-top .npx-tg { font-size: 16px; }
.np15 .np-big { margin-top: 18px; font: 800 52px/1.06 Archivo; font-stretch: 75%; letter-spacing: -.03em; text-transform: uppercase; } .np15 .np-big li { min-height: 60px; } .np15 .np-big li.on::before { content: "— "; }
.np15 .np-c { margin-top: auto; font-size: 15px; line-height: 1.7; } .np15 .np-c b { display: block; font-size: 19px; }`,
    page: `${img("swatches", "np-bg", 900)}<p class="np-cap">Rang Paints · identity and 340 colour names · 2025</p>`,
    bar: `<header class="npx-bar"><span>Kaarkhana</span>${tog("", "Menu +")}</header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span>Kaarkhana</span>${tog("", "Menu +")}</div><nav aria-label="Main"><ul class="np-big"><li class="on" aria-current="page">Work</li><li>Studio</li><li>Services</li><li>Journal</li><li>Contact</li></ul></nav><p class="np-c"><b>hello@kaarkhana.pk</b>Instagram · Behance · Lahore 14:32</p></div>`,
  }),

  "overlay-preview": () => phone({
    cls: "np16", kind: "fullscreen",
    css: `.np16 .npx-s { background: #20150f; color: #f7efe4; }
.np16 .np-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } .np16 .np-sc { position: absolute; inset: 0; background: linear-gradient(rgba(25,16,10,.6), rgba(25,16,10,0) 26%, rgba(25,16,10,.1) 55%, rgba(25,16,10,.75)); }
.np16 .np-logo { margin-right: auto; font: 400 22px/1 "Bodoni Moda"; font-style: italic; } .np16 .npx-btn { height: 36px; padding: 0 12px; border: 1.5px solid currentColor; border-radius: 999px; }
.np16 .np-hero { position: absolute; left: 20px; right: 20px; bottom: 30px; } .np16 h1 { font: 400 46px/.98 "Bodoni Moda"; } .np16 .np-p { margin-top: 10px; opacity: .85; }
.np16 .npx-m { background: #2a1a10; padding: 0 20px 22px; display: flex; flex-direction: column; } .np16 .npx-top { padding: 0; margin-right: -10px; }
.np16 .np-big { margin-top: 14px; font: 400 36px/1.55 "Bodoni Moda"; } .np16 .np-big li.on::after { content: " ●"; font-size: 10px; vertical-align: 14px; color: #e3a35a; }
.np16 .np-strip { margin-top: 14px; display: flex; gap: 8px; } .np16 .np-strip img { width: 33%; height: 82px; object-fit: cover; border-radius: 3px; }
.np16 .np-addr { margin-top: auto; font-size: 14.5px; line-height: 1.65; color: #cdbba6; } .np16 .npx-wide { margin-top: 14px; background: #e3a35a; color: #2a1a10; border-radius: 999px; }`,
    page: `${img("cafe", "np-bg", 900)}<div class="np-sc"></div><div class="np-hero"><h1>Roasted on MM Alam Road.</h1><p class="np-p">Open 8am to 11pm</p></div>`,
    bar: `<header class="npx-bar"><span class="np-logo">Qahwa</span><span class="npx-btn">Book</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span style="font:400 22px/1 'Bodoni Moda';font-style:italic">Qahwa</span>${tog("", "Menu")}</div><nav aria-label="Main"><ul class="np-big"><li class="on" aria-current="page">Coffee</li><li>Roastery</li><li>Cafés</li><li>Wholesale</li></ul></nav><div class="np-strip" aria-hidden="true">${img("latte", "", 300)}${img("beans", "", 300)}${img("pour", "", 300)}</div><p class="np-addr">12 MM Alam Road, Lahore · 8:00–23:00<br>0300 852 1144</p><span class="npx-wide">Book a tasting</span></div>`,
  }),

  "side-panel-chapters": () => phone({
    cls: "np17", kind: "drawer", scrim: true,
    css: `.np17 .npx-s { background: #0d0b14; color: #f4f0ff; }
.np17 .np-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } .np17 .np-sc { position: absolute; inset: 0; background: linear-gradient(rgba(8,6,14,.55), rgba(8,6,14,0) 25%, rgba(8,6,14,.2) 55%, rgba(8,6,14,.8)); }
.np17 .np-logo { margin-right: auto; font: 800 21px/1 Archivo; font-stretch: 70%; text-transform: uppercase; } .np17 .npx-btn { height: 36px; border-radius: 999px; background: #ff5a36; color: #0d0b14; padding: 0 14px; } .np17 .npx-tg { text-transform: uppercase; letter-spacing: .06em; font-size: 14px; }
.np17 .np-hero { position: absolute; left: 20px; bottom: 30px; } .np17 h1 { font: 800 86px/.82 Archivo; font-stretch: 68%; text-transform: uppercase; } .np17 .np-p { margin-top: 12px; font-size: 15px; }
.np17 .npx-m { background: #ff5a36; color: #0d0b14; padding: 0 20px 22px; display: flex; flex-direction: column; } .np17 .npx-top { padding: 0; margin-right: -10px; } .np17 .npx-top .npx-tg { text-transform: uppercase; letter-spacing: .06em; font-size: 14px; }
.np17 .np-ch li { display: grid; grid-template-columns: 40px 1fr; align-items: baseline; min-height: 62px; padding-top: 10px; border-bottom: 1.5px solid rgba(13,11,20,.25); font: 800 32px/1 Archivo; font-stretch: 70%; text-transform: uppercase; } .np17 .np-ch small { font: 500 12px/1 "JetBrains Mono"; } .np17 .np-ch li.on { color: #fff; }
.np17 .np-pl { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 0 16px; font-size: 15px; font-weight: 600; } .np17 .np-pl span { min-height: 44px; display: inline-flex; align-items: center; }
.np17 .np-lang { margin-top: 6px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .np17 .np-lang span { min-height: 44px; display: grid; place-items: center; border: 1.5px solid #0d0b14; font-weight: 600; } .np17 .np-lang .on { background: #0d0b14; color: #ff5a36; }
.np17 .npx-wide { margin-top: auto; background: #0d0b14; color: #fff; border-radius: 999px; }`,
    page: `${img("dance", "np-bg", 900)}<div class="np-sc"></div><div class="np-hero"><h1>Safar<br>Fest</h1><p class="np-p">Hunza · 14–16 August 2027</p></div>`,
    bar: `<header class="npx-bar"><span class="np-logo">Safar '27</span><span class="npx-btn">Tickets</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--drawer" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span class="npx-k">Menu</span>${tog("", "Menu")}</div><nav aria-label="Main"><ol class="np-ch"><li><small>01</small>Line-up</li><li class="on" aria-current="page"><small>02</small>Venue &amp; travel</li><li><small>03</small>Tickets</li><li><small>04</small>Camping</li></ol><p class="np-pl"><span>About</span><span>Press</span><span>Contact</span></p></nav><div class="np-lang"><span class="on" lang="en">English</span><span lang="ur">اردو</span></div><span class="npx-wide" style="margin-top:14px">Get tickets · from Rs 9,000</span></div>`,
  }),

  // ---------------- side ----------------
  "fixed-sidebar": () => phone({
    cls: "np18", kind: "fullscreen",
    css: `.np18 .npx-s { background: #f6f5f1; color: #1c1c1a; }
.np18 .npx-bar { height: 56px; justify-content: space-between; background: #f6f5f1; border-bottom: 1px solid rgba(28,28,26,.12); } .np18 .np-name { font: 600 17px/1 "Instrument Sans"; }
.np18 .np-work { padding: 68px 12px 0; display: grid; gap: 10px; } .np18 .np-work img { width: 100%; height: 250px; object-fit: cover; } .np18 .np-work p { padding: 0 8px; font-size: 13.5px; color: #67655f; }
.np18 .npx-m { background: #f6f5f1; padding: 0 20px 24px; display: flex; flex-direction: column; } .np18 .npx-top { padding: 0; margin-right: -10px; height: 56px; }
.np18 .np-bio { margin-top: 10px; font-size: 15px; color: #67655f; } .np18 .np-l { margin-top: 20px; font-size: 26px; font-weight: 500; letter-spacing: -.02em; } .np18 .np-l li { min-height: 52px; display: flex; align-items: center; } .np18 .np-l li.on::before { content: "— "; white-space: pre; }
.np18 .np-pr { margin-top: 16px; font-size: 14.5px; color: #67655f; } .np18 .np-pr li { display: flex; justify-content: space-between; min-height: 44px; align-items: center; border-top: 1px solid rgba(28,28,26,.1); }
.np18 .np-f { margin-top: auto; font-size: 15px; line-height: 1.7; } .np18 .np-f b { font-weight: 600; } .np18 .np-av { color: #3f7a3a; }`,
    page: `<div class="np-work">${img("ridge", "", 700)}<p>Karakoram, winter · 01 / 24</p>${img("lake", "", 700)}</div>`,
    bar: `<header class="npx-bar"><span class="np-name">Mehr Ali</span>${tog("", "Menu")}</header>`,
    menu: `<div class="npx-m npx-m--full" id="menu" role="dialog" aria-label="Menu"><div class="npx-top"><span class="np-name">Mehr Ali</span>${tog("", "Menu")}</div><p class="np-bio">Landscape and expedition photographer, Gilgit.</p><nav aria-label="Main"><ul class="np-l"><li class="on" aria-current="page">Work</li><li>Index</li><li>Commissions</li><li>About</li></ul></nav><ul class="np-pr"><li><span>Karakoram, winter</span><span>2026</span></li><li><span>Deosai</span><span>2025</span></li></ul><p class="np-f"><span class="np-av">● Available from March</span><br><b>mehr@mehrali.photo</b><br>Instagram · Prints</p></div>`,
  }),

  "scrollspy-index": () => phone({
    cls: "np19", kind: "top-sheet", scrim: true,
    css: `.np19 .npx-s { background: #f1efe9; color: #191919; }
.np19 .npx-bar { justify-content: space-between; background: #f1efe9; } .np19 .np-logo { font: 800 19px/1 Archivo; letter-spacing: -.03em; } .np19 .np-logo span { color: #e1361f; } .np19 .npx-btn { background: #e1361f; color: #fff; border-radius: 4px; height: 36px; padding: 0 12px; }
.np19 .np-jump { position: absolute; left: 0; right: 0; top: 60px; z-index: 25; height: 48px; display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 0 20px; background: #191919; color: #f1efe9; font-size: 15px; } .np19 .np-jump b { font-weight: 600; } .np19 .np-jump svg { width: 18px; height: 18px; transition: transform .2s; } .np19 .is-open .np-jump svg { transform: rotate(180deg); }
.np19 .np-jump .npx-lc, .np19 .np-jump .npx-lo { display: inline !important; font-weight: 400; opacity: .7; } .np19 .np-jump .npx-lo { display: none !important; }
.np19 .np-sec { padding: 128px 20px 0; } .np19 h2 { font: 800 40px/1 Archivo; font-stretch: 80%; text-transform: uppercase; } .np19 .np-day { margin-top: 6px; color: #6c6a64; font-size: 14.5px; }
.np19 .np-row { padding: 14px 0; border-top: 1px solid rgba(25,25,25,.16); } .np19 .np-row:first-of-type { margin-top: 18px; } .np19 .np-row time { font: 500 13px/1 "JetBrains Mono"; color: #e1361f; } .np19 .np-row b { display: block; margin-top: 6px; font-size: 17px; font-weight: 600; } .np19 .np-row span { font-size: 14px; color: #6c6a64; }
.np19 .npx-m--top { top: 108px; background: #f1efe9; padding: 4px 20px 20px; } .np19 .npx-rows li { min-height: 52px; font-size: 17px; } .np19 .npx-rows li.on span::before { content: ""; display: inline-block; width: 22px; height: 2px; background: #e1361f; vertical-align: 5px; margin-right: 10px; } .np19 .npx-rows li.on span { box-shadow: none; font-weight: 700; }
.np19 .npx-wide { margin-top: 16px; background: #e1361f; color: #fff; border-radius: 4px; }`,
    page: `<section class="np-sec"><h2>Programme</h2><p class="np-day">Saturday 20 March 2027 · Alhamra Hall 2</p>${[["10:30", "A city that walks: fixing Mall Road for people", "Ayesha Siddiqa, urbanist"], ["11:15", "Why our buses stopped at Kalma Chowk", "Bilal Raza, transit planner"], ["13:30", "The canal as a park", "Sana Mir Ansari"]].map(([a, b, c]) => `<div class="np-row"><time>${a}</time><b>${b}</b><span>${c}</span></div>`).join("")}</section>`,
    bar: `<header class="npx-bar"><span class="np-logo">Sheher Talks <span>'27</span></span><span class="npx-btn">Tickets</span></header><button type="button" class="np-jump" data-nv-toggle aria-expanded="false" aria-controls="menu"><span><span class="npx-lc">Jump to:</span> <b>Programme</b></span>${NICON.down}</button>`,
    menu: `<div class="npx-m npx-m--top" id="menu" role="dialog" aria-label="On this page">${rows(["Speakers", "Programme", "Venue", "Partners", "FAQ"], 1)}<span class="npx-wide">Get tickets · Rs 4,500</span></div>`,
    label: "'Jump to' open",
  }),

  // ---------------- search ----------------
  "search-first": () => phone({
    cls: "np20", kind: "search-sheet",
    css: `.np20 .npx-s { background: #f7f7f5; color: #121417; }
.np20 .npx-bar { justify-content: space-between; background: #fff; } .np20 .np-logo { font: 800 21px/1 Archivo; letter-spacing: -.04em; } .np20 .np-logo span { color: #d4351c; }
.np20 .np-field { position: absolute; left: 0; right: 0; top: 60px; z-index: 24; padding: 0 20px 14px; background: #fff; border-bottom: 1px solid #e6e7ea; } .np20 .np-fb { width: 100%; height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 16px; border-radius: 999px; border: 1px solid #dcdee3; box-shadow: 0 8px 20px -14px rgba(18,20,23,.35); text-align: left; } .np20 .np-fb small { display: block; font-size: 12px; font-weight: 700; } .np20 .np-fb em { font-style: normal; font-size: 13.5px; color: #5f6570; } .np20 .np-fb svg { width: 20px; height: 20px; }
.np20 .np-fb .npx-lc, .np20 .np-fb .npx-lo { display: none !important; }
.np20 .np-main { padding: 140px 20px 0; } .np20 .np-main img { width: 100%; height: 210px; object-fit: cover; border-radius: 12px; } .np20 .npx-k { margin-top: 12px; color: #d4351c; } .np20 h1 { margin-top: 6px; font: 800 25px/1.05 Archivo; letter-spacing: -.03em; } .np20 .np-pr { margin-top: 6px; font-size: 15px; color: #4b5563; }
.np20 .npx-m { background: #fff; z-index: 30; display: flex; flex-direction: column; padding: 0 20px 20px; } .np20 .np-in { margin-top: 10px; display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 6px 0 16px; border-radius: 12px; border: 2px solid #121417; font-size: 16px; } .np20 .np-in span::after { content: ""; display: inline-block; width: 1.5px; height: 18px; background: #d4351c; vertical-align: -3px; margin-left: 2px; } .np20 .np-in .npx-tg { margin-left: auto; font-size: 14.5px; }
.np20 .npx-k2 { margin: 18px 0 6px; font: 700 12px/1 "Instrument Sans"; letter-spacing: .06em; text-transform: uppercase; color: #6b7280; } .np20 .np-rec li { min-height: 48px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #eef0f2; font-size: 16px; } .np20 .np-rec small { color: #6b7280; }
.np20 .npx-chips { padding: 0; margin: 0 -20px; padding: 0 20px; } .np20 .npx-chips .on { background: #121417; color: #fff; }
.np20 .npx-wide { margin-top: auto; background: #d4351c; color: #fff; border-radius: 12px; }`,
    page: `<div class="np-main">${img("ev", "", 700, "", "A pre-owned Tesla Model 3 at a charger")}<p class="npx-k">Pre-owned · dealer listing</p><h1>Tesla Model 3 Long Range, 2021</h1><p class="np-pr">Rs 1.45 crore · 38,400 km · Islamabad</p></div>`,
    bar: `<header class="npx-bar"><span class="np-logo">gaari<span>.</span>pk</span><span class="npx-ib">${NICON.menu}</span></header><div class="np-field">${tog("np-fb", "", `${NICON.search}<span><small>Make, city, budget</small><em>Tesla Model 3 · Islamabad · up to 1.6 cr</em></span>`)}</div>`,
    menu: `<div class="npx-m npx-m--search" id="menu" role="dialog" aria-label="Search cars"><div class="np-in">${NICON.search}<span>Tesla</span>${tog("", "Cancel")}</div><p class="npx-k2">Matches</p><ul class="np-rec"><li>Tesla Model 3<small>4 listed</small></li><li>Tesla Model Y<small>2 listed</small></li></ul><p class="npx-k2">City</p><div class="npx-chips"><span class="on">Islamabad</span><span>Lahore</span><span>Karachi</span><span>Rawalpindi</span></div><p class="npx-k2">Budget</p><div class="npx-chips"><span>Under 50 lakh</span><span>50 lakh–1 cr</span><span class="on">1–1.6 cr</span><span>1.6 cr+</span></div><span class="npx-wide">Show 4 cars</span></div>`,
    label: "Search sheet open",
  }),

  "command-palette": () => phone({
    cls: "np21", kind: "search-sheet",
    css: `.np21 .npx-s { background: #0b0c0e; color: #e8e9ec; }
.np21 .npx-bar { gap: 2px; border-bottom: 1px solid #1d2026; } .np21 .np-logo { margin-right: auto; display: flex; align-items: center; gap: 8px; font: 700 16px/1 "Instrument Sans"; } .np21 .np-logo i { width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-bottom: 14px solid #e8e9ec; } .np21 .np-v { padding: 3px 6px; border: 1px solid #2a2e36; border-radius: 4px; font: 500 11px/1 "JetBrains Mono"; color: #9aa0ab; }
.np21 .npx-tg.np-s .npx-lc, .np21 .npx-tg.np-s .npx-lo { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.np21 .np-hero { padding: 88px 20px 0; } .np21 h1 { font: 600 34px/1.05 "Instrument Sans"; letter-spacing: -.035em; } .np21 .np-p { margin-top: 12px; color: #9aa0ab; font-size: 16px; line-height: 1.5; }
.np21 .np-code { margin: 20px 20px 0; padding: 16px; border-radius: 10px; background: #121418; border: 1px solid #1d2026; font: 400 13px/1.8 "JetBrains Mono"; color: #c3c7cf; white-space: pre; overflow: hidden; } .np21 .np-code i { color: #6b7280; font-style: normal; } .np21 .np-code b { color: #7ee2b8; font-weight: 400; }
.np21 .npx-m { background: #15171b; padding: 0 12px 16px; display: flex; flex-direction: column; } .np21 .np-in { margin: 8px 0 6px; display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 4px 0 10px; border-bottom: 1px solid #23262d; font-size: 17px; } .np21 .np-in span::after { content: ""; display: inline-block; width: 1.5px; height: 19px; background: #7ee2b8; vertical-align: -4px; margin-left: 2px; } .np21 .np-in .npx-tg { margin-left: auto; font-size: 14.5px; color: #9aa0ab; }
.np21 .np-gr p { padding: 12px 10px 6px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; color: #6b7280; text-transform: uppercase; } .np21 .np-gr li { min-height: 52px; display: flex; flex-direction: column; justify-content: center; padding: 0 10px; border-radius: 8px; font-size: 16px; } .np21 .np-gr li.on { background: #23262d; } .np21 .np-gr small { color: #6b7280; font-size: 13px; }
.np21 .np-pages { margin-top: auto; display: flex; flex-wrap: wrap; gap: 0 18px; padding: 0 10px; font-size: 15px; color: #9aa0ab; } .np21 .np-pages span { min-height: 44px; display: inline-flex; align-items: center; }`,
    page: `<div class="np-hero"><h1>Webhooks that retry, sign and replay.</h1><p class="np-p">An open-source CLI and server. MIT licensed.</p></div><pre class="np-code"><i>$</i> npm i -g kalam
<i>$</i> kalam listen --port 4000
<b>✓</b> retries: 5 with backoff</pre>`,
    bar: `<header class="npx-bar"><span class="np-logo"><i></i>Kalam<span class="np-v">v2.4</span></span>${tog("np-s", "Search docs", NICON.search)}<span class="npx-ib">${NICON.menu}</span></header>`,
    menu: `<div class="npx-m npx-m--search" id="menu" role="dialog" aria-label="Search docs"><div class="np-in">${NICON.search}<span>webhooks</span>${tog("", "Cancel")}</div><div class="np-gr"><p>Docs</p><ul><li class="on">Webhooks: sending your first event<small>Guide</small></li><li>Retries and backoff<small>Guide</small></li><li>Verifying signatures<small>Security</small></li></ul></div><div class="np-gr"><p>API</p><ul><li>POST /v1/webhooks<small>Reference</small></li></ul></div><p class="np-pages"><span>Changelog</span><span>Pricing</span><span>GitHub ★ 12.4k</span></p></div>`,
    label: "Search open (the docs drawer sits behind the other icon)",
  }),

  // ---------------- thumb ----------------
  "bottom-tab-bar": () => phone({
    cls: "np22", kind: "tab-bar + More sheet", scrim: true,
    css: `.np22 .npx-s { background: #f6efe6; color: #2b1d14; }
.np22 .np-top { position: absolute; left: 0; right: 0; top: 0; height: 56px; display: flex; align-items: center; padding: 0 8px 0 20px; } .np22 .np-logo { margin-right: auto; font: 800 22px/1 "Bricolage Grotesque"; letter-spacing: -.04em; color: #a5401c; } .np22 .npx-badge { background: #a5401c; color: #fff; }
.np22 .np-hero { padding: 72px 20px 0; } .np22 h1 { font: 800 44px/.95 "Bricolage Grotesque"; letter-spacing: -.05em; } .np22 .np-p { margin-top: 12px; color: #6b5444; font-size: 16px; line-height: 1.45; } .np22 .np-row { margin-top: 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .np22 .np-row img { width: 100%; height: 170px; object-fit: cover; border-radius: 14px; }
.np22 .np-tabs { position: absolute; left: 0; right: 0; bottom: 0; z-index: 32; height: 70px; padding-bottom: 6px; display: grid; grid-template-columns: repeat(5, 1fr); background: #fff; box-shadow: 0 -1px 0 rgba(43,29,20,.1); }
.np22 .np-tabs > * { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 11.5px; font-weight: 600; color: #8a7565; } .np22 .np-tabs .on { color: #a5401c; } .np22 .np-tabs .on::before { content: ""; position: absolute; top: 0; width: 28px; height: 3px; border-radius: 0 0 3px 3px; background: #a5401c; } .np22 .np-tabs > * { position: relative; }
.np22 .np-tabs .np-ord { margin: 6px 4px; border-radius: 14px; background: #a5401c; color: #fff; } .np22 .np-tabs .npx-tg { height: auto; min-width: 0; padding: 0; font-size: 11.5px; flex-direction: column; color: #8a7565; } .np22 .is-open .np-tabs .npx-tg { color: #a5401c; }
.np22 .npx-m--bottom { bottom: 70px; z-index: 31; background: #fff; padding: 4px 20px 16px; } .np22 .npx-rows li { font-size: 17px; min-height: 52px; } .np22 .np-c { margin-top: 12px; font-size: 14.5px; color: #6b5444; line-height: 1.6; }`,
    page: `<div class="np-top"><span class="np-logo">chai khana</span><span class="npx-ib" aria-label="Bag, 1 item">${NICON.bag}<span class="npx-badge">1</span></span></div><div class="np-hero"><h1>Doodh patti in four minutes.</h1><p class="np-p">Order ahead from any of our six cafés in Karachi.</p><div class="np-row">${img("latte", "", 400)}${img("pour", "", 400)}</div></div>`,
    bar: `<nav class="np-tabs" aria-label="Main"><span class="on" aria-current="page">${NICON.cup}Menu</span><span>${NICON.pin}Visit</span><span class="np-ord">${NICON.bag}Order</span><span>${NICON.star}Rewards</span>${tog("", "More", NICON.more)}</nav>`,
    menu: `<div class="npx-m npx-m--bottom" id="menu" role="dialog" aria-label="More">${rows(["Catering for offices", "Gift cards", "Careers", "Franchise"])}<p class="np-c">Six cafés in Karachi · 7am–1am<br>Help: 0321 244 2424</p></div>`,
    label: "More sheet open over the tab bar",
  }),

  "thumb-dock": () => phone({
    cls: "np23", kind: "bottom-sheet", scrim: true,
    css: `.np23 .npx-s { background: #101010; color: #fff; }
.np23 .np-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } .np23 .np-logo { position: absolute; left: 20px; top: 24px; font: 700 18px/1 "Bricolage Grotesque"; letter-spacing: -.03em; text-shadow: 0 1px 10px rgba(0,0,0,.4); }
.np23 .np-cap { position: absolute; left: 20px; right: 20px; bottom: 104px; font: 400 36px/1 "Bricolage Grotesque"; letter-spacing: -.04em; text-shadow: 0 2px 16px rgba(0,0,0,.4); }
.np23 .np-dock { position: absolute; left: 16px; right: 16px; bottom: 18px; z-index: 32; height: 62px; display: flex; align-items: center; gap: 8px; padding: 0 8px 0 16px; border-radius: 18px; background: rgba(20,20,20,.82); backdrop-filter: blur(16px); box-shadow: 0 0 0 1px rgba(255,255,255,.12); font-weight: 600; }
.np23 .np-mk { width: 24px; height: 24px; border-radius: 7px; background: linear-gradient(135deg, #f0c24b, #e2582e); } .np23 .np-talk { margin-left: auto; height: 44px; padding: 0 16px; border-radius: 12px; background: #f0c24b; color: #101010; display: inline-flex; align-items: center; }
.np23 .npx-m--bottom { left: 16px; right: 16px; bottom: 88px; border-radius: 18px; background: rgba(20,20,20,.92); backdrop-filter: blur(16px); padding: 6px 20px 18px; transform: translateY(16px); opacity: 0; box-shadow: 0 0 0 1px rgba(255,255,255,.12); } .np23 .is-open > .npx-m--bottom { transform: none; opacity: 1; }
.np23 .npx-rows li { font: 500 26px/1 "Bricolage Grotesque"; letter-spacing: -.03em; min-height: 56px; } .np23 .npx-rows li.on span { box-shadow: none; } .np23 .npx-rows li.on span::after { content: " •"; color: #f0c24b; } .np23 .np-c { margin-top: 12px; font-size: 14.5px; color: #bdbdbd; }`,
    page: `${img("window", "np-bg", 900)}<span class="np-logo">Studio Rang</span><p class="np-cap">Interiors that keep the old windows.</p>`,
    bar: `<nav class="np-dock" aria-label="Main"><span class="np-mk" aria-hidden="true"></span>${tog("", "Menu ⌃")}<span class="np-talk">Let's talk</span></nav>`,
    menu: `<div class="npx-m npx-m--bottom" id="menu" role="dialog" aria-label="Menu">${rows(["Projects", "Studio", "Process", "Contact"], 0)}<p class="np-c">hello@studiorang.pk · Instagram</p></div>`,
  }),
};
