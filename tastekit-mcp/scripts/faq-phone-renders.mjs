// Phone renders of every FAQ recipe for the FAQ Lab: each section rebuilt for a 375px screen from its `mobile` plan,
// in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS). Question rows are 56px+ and the
// whole row is the target, chip rows and swipe rows really scroll, and nothing else scrolls sideways. Every class
// inside a render starts with `qp`.
import { ICON, QPHOTO } from "./faq-renders.mjs";

const img = (k, cls = "", w = 700, extra = "", alt = "") => `<img class="${cls}" src="${QPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
/** A question row; `open` shows its answer. */
const q = (text, answer = "", open = false) => `<div class="qpx-r${open ? " on" : ""}"><h3 class="qpx-q"><span>${text}</span><i class="qpx-pm" aria-hidden="true"></i></h3>${open ? `<div class="qpx-a">${answer}</div>` : ""}</div>`;
const chips = (items, on = 0) => `<div class="qpx-chips" role="tablist" aria-label="Topics">${items.map((x, i) => `<span role="tab" aria-selected="${i === on}"${i === on ? ' class="on"' : ""}>${x}</span>`).join("")}</div>`;
const cnt = (a, b) => `<div class="qpx-cnt"><span>${a} / ${b}</span><span aria-hidden="true">swipe →</span></div>`;

export const FAQ_PHONE_CSS = `
.ph[class*=" qp"] { box-sizing: border-box; }
.ph h2, .ph h3, .ph ul, .ph ol, .ph figure, .ph dl, .ph dd, .ph dt, .ph fieldset, .ph legend { margin: 0; padding: 0; } .ph li { list-style: none; } .ph fieldset { border: 0; }
.ph h2 { text-wrap: balance; }
.ph .qpx-cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .qpx-r { border-bottom: 1px solid rgba(0, 0, 0, .14); }
.ph .qpx-q { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; min-height: 60px; padding: 18px 0; font: 500 17px/1.38 "Instrument Sans"; }
.ph .qpx-pm { position: relative; flex: none; width: 24px; height: 24px; margin-top: -1px; }
.ph .qpx-pm::before, .ph .qpx-pm::after { content: ""; position: absolute; left: 4px; right: 4px; top: 50%; height: 1.6px; margin-top: -.8px; background: currentColor; }
.ph .qpx-pm::after { transform: rotate(90deg); } .ph .on .qpx-pm::after { opacity: 0; }
.ph .qpx-a { margin: -4px 0 0; padding-bottom: 20px; font-size: 16px; line-height: 1.55; }
.ph .qpx-chips { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 10px 20px; margin: 0 -20px; } .ph .qpx-chips::-webkit-scrollbar { display: none; }
.ph .qpx-chips span { flex: none; min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1px solid currentColor; font-size: 14.5px; font-weight: 500; opacity: .75; }
.ph .qpx-chips .on { opacity: 1; font-weight: 600; box-shadow: inset 0 0 0 1px currentColor; }
.ph .qpx-sw { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 20px; scrollbar-width: none; } .ph .qpx-sw::-webkit-scrollbar { display: none; }
.ph .qpx-sw > * { flex: none; width: 82%; scroll-snap-align: start; scroll-margin-left: 20px; }
.ph .qpx-cnt { display: flex; justify-content: space-between; padding: 14px 20px 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; opacity: .75; }
.ph .qpx-btn { display: flex; align-items: center; justify-content: center; min-height: 52px; border-radius: 999px; font-weight: 600; font-size: 16px; }
.ph .qpx-link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
`;

export const PHONES = {
  // ---------------- list ----------------
  "ruled-accordion": () => ({
    css: `.qp01 { background: #f4f1ea; color: #1d2a28; padding: 40px 20px 36px; }
.qp01 .qpx-cap { color: #2f6f68; } .qp01 h2 { margin: 10px 0 24px; font: 300 36px/1.02 Fraunces; letter-spacing: -.035em; }
.qp01 .qp-l { border-top: 1px solid #1d2a28; } .qp01 .qpx-pm { color: #2f6f68; } .qp01 .qpx-a { color: #44514e; } .qp01 .qpx-a b { color: #1d2a28; }
.qp01 .qp-ask { margin-top: 26px; font-size: 15px; color: #4d5a57; } .qp01 .qpx-btn { margin-top: 12px; background: #1d2a28; color: #f4f1ea; }`,
    html: `<div class="ph qp01"><p class="qpx-cap">Shifa Dental · questions</p><h2>Before your first visit.</h2>
  <div class="qp-l">${q("Do you take insurance?", "<b>Yes: Saya Health, Noor Takaful and Indus Care panels.</b> Bring your card; we bill the insurer directly.", true)}${q("Does a scale and polish hurt?")}${q("Can I bring my child to my own appointment?")}${q("How early should I arrive for the first visit?")}${q("What if I need to cancel?")}</div>
  <p class="qp-ask">Still unsure? Amna on the front desk answers Mon–Sat, 9–7.</p><span class="qpx-btn">Call 042 3571 8800</span></div>`,
  }),

  "numbered-index": () => ({
    css: `.qp02 { background: #ece6db; color: #191512; padding: 40px 20px 36px; }
.qp02 h2 { font: 800 44px/.92 Archivo; font-stretch: 70%; text-transform: uppercase; } .qp02 h2 span { color: #c0391b; } .qp02 .qp-p { margin: 14px 0 24px; font-size: 15px; color: #5a524a; }
.qp02 .qp-l { border-top: 3px solid #191512; } .qp02 .qpx-r { padding-top: 14px; } .qp02 .qp-n { display: block; font: 500 12px/1 "JetBrains Mono"; color: rgba(25,21,18,.5); } .qp02 .on .qp-n { color: #c0391b; }
.qp02 .qpx-q { padding-top: 8px; font-size: 18px; } .qp02 .qpx-a { color: #4b433b; }`,
    html: `<div class="ph qp02"><h2><span>07</span> things people ask before they sign</h2><p class="qp-p">From our last forty first calls at Kaarkhana.</p>
  <ol class="qp-l">${[["How long does a brand identity take?"], ["What do you need from us before we start?", "A one-page brief, your current files and one person who can sign off within 48 hours.", true], ["Can we pay in two parts?"], ["Do you write the copy too?"], ["Who owns the files when we're done?"]].map(([t, a, o], i) => `<li class="qpx-r${o ? " on" : ""}"><span class="qp-n">0${i + 1} / 07</span><h3 class="qpx-q"><span>${t}</span><i class="qpx-pm" aria-hidden="true"></i></h3>${o ? `<p class="qpx-a">${a}</p>` : ""}</li>`).join("")}</ol></div>`,
  }),

  "two-column-accordion": () => ({
    css: `.qp03 { background: #eef0fb; color: #141a3a; padding: 40px 20px 36px; }
.qp03 .qpx-cap { color: #3b4fd8; } .qp03 h2 { margin: 10px 0 8px; font: 700 34px/1.04 "Bricolage Grotesque"; letter-spacing: -.035em; } .qp03 .qp-p { margin-bottom: 22px; color: #50577e; }
.qp03 .qp-l { display: flex; flex-direction: column; gap: 10px; } .qp03 .qpx-r { background: #fff; border: 1.5px solid transparent; border-radius: 16px; padding: 0 16px; } .qp03 .qpx-r.on { border-color: #3b4fd8; }
.qp03 .qpx-q { font-weight: 600; font-size: 16px; align-items: center; } .qp03 .qpx-pm { width: 28px; height: 28px; border-radius: 50%; background: #eef0fb; color: #3b4fd8; } .qp03 .qpx-pm::before, .qp03 .qpx-pm::after { left: 8px; right: 8px; }
.qp03 .qpx-a { font-size: 15px; color: #50577e; }`,
    html: `<div class="ph qp03"><p class="qpx-cap">Rahnuma · CAT prep</p><h2>Let's clear a few things up.</h2><p class="qp-p">Plain answers, no fine print.</p>
  <div class="qp-l">${q("Is this a recorded course?", "No. Every class is live with a mentor; recordings stay up for 30 days.", true)}${q("Can I actually talk to my mentor?")}${q("How big is each batch?")}${q("What happens if I miss a mock exam?")}${q("Who mentors me?")}${q("Is it for repeaters too?")}</div></div>`,
  }),

  "photo-beside": () => ({
    css: `.qp04 { background: #f6f3ee; color: #1a1815; padding: 40px 0 36px; }
.qp04 .qp-hd { padding: 0 20px; } .qp04 h2 { font: 400 36px/1 "Bodoni Moda"; } .qp04 h2 em { font-style: italic; } .qp04 .qp-sub { margin-top: 10px; font-size: 14px; color: #6d665c; }
.qp04 .qp-ph { position: relative; margin: 22px 20px 6px; aspect-ratio: 4 / 3; border-radius: 16px; overflow: hidden; } .qp04 .qp-ph img { width: 100%; height: 100%; object-fit: cover; }
.qp04 .qp-tag { position: absolute; left: 12px; top: 12px; padding: 6px 10px; background: #b5402a; color: #fff; font: 600 11px/1 "JetBrains Mono"; letter-spacing: .06em; }
.qp04 .qp-chip { position: absolute; left: 12px; bottom: 12px; display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; background: #fff; border-radius: 99px; font-size: 14px; font-weight: 500; }
.qp04 .qp-l { padding: 0 20px; } .qp04 .qpx-a { color: #5d564c; } .qp04 .qpx-btn { margin: 22px 20px 0; background: #1a1815; color: #fff; }`,
    html: `<div class="ph qp04"><div class="qp-hd"><h2>Questions before <em>a viewing</em></h2><p class="qp-sub">Haris &amp; Sons · 1 kanal, 5 bed, Rs 14.5 crore</p></div>
  <div class="qp-ph">${img("villa", "", 800, "", "A white villa with a pool in DHA Phase 6")}<span class="qp-tag">FOR SALE · DHA 6</span><span class="qp-chip">Talk to Sana, the agent →</span></div>
  <div class="qp-l">${q("What's included in the price?")}${q("How much is the deposit?", "10% on signing; the rest at transfer, usually 45 days later.", true)}${q("Can I view it on a Sunday?")}${q("Who pays the transfer tax?")}</div>
  <span class="qpx-btn">Book a viewing</span></div>`,
  }),

  // ---------------- open ----------------
  "open-two-column": () => ({
    css: `.qp05 { background: #f7f8f5; color: #121614; padding: 40px 20px 36px; }
.qp05 .qpx-cap { color: #0b7a53; } .qp05 h2 { margin: 10px 0 10px; font: 600 34px/1 "Bricolage Grotesque"; letter-spacing: -.04em; } .qp05 .qp-p { font-size: 15px; color: #56605a; } .qp05 .qp-p a { color: #0b7a53; font-weight: 600; }
.qp05 dl { margin-top: 22px; } .qp05 dl > div { border-top: 1px solid #d5d9d3; padding: 16px 0 18px; } .qp05 dt { font: 600 17px/1.35 "Instrument Sans"; } .qp05 dd { margin-top: 6px; font-size: 15.5px; line-height: 1.5; color: #4e5852; }
.qp05 .qpx-link { color: #0b7a53; }`,
    html: `<div class="ph qp05"><p class="qpx-cap">Ledgerly · accounting for shops</p><h2>Good to know</h2><p class="qp-p">Anything else? Write to <a>hello@ledgerly.pk</a>; a person replies the same working day.</p>
  <dl><div><dt>Is there a free trial?</dt><dd>Yes, 14 days on any plan. No card needed.</dd></div><div><dt>Do invoices work with FBR?</dt><dd>Yes, with your NTN, STRN and the FBR invoice number.</dd></div><div><dt>Can I change plans later?</dt><dd>Any time, from Settings. We prorate to the day.</dd></div><div><dt>Who can see my books?</dt><dd>Only people you invite.</dd></div><div><dt>Does it work offline?</dt><dd>The phone app does; it syncs when you're back online.</dd></div><div><dt>What if I stop paying?</dt><dd>Your books stay readable for a year.</dd></div></dl>
  <a class="qpx-link">All 9 answers →</a></div>`,
  }),

  "question-margin": () => ({
    css: `.qp06 { background: #f3efe6; color: #1b1712; padding: 40px 20px 36px; }
.qp06 h2 { font: 400 34px/1.04 "Instrument Serif"; } .qp06 .qp-by { margin-top: 12px; font: 400 11px/1.5 "JetBrains Mono"; color: #7b6f5e; letter-spacing: .04em; }
.qp06 .qp-jump { margin: 18px 0 8px; display: flex; flex-direction: column; } .qp06 .qp-jump a { min-height: 44px; display: flex; align-items: center; border-bottom: 1px dotted #b8ad9c; font-size: 15px; } .qp06 .qp-jump a::after { content: "↓"; margin-left: auto; color: #7b6f5e; }
.qp06 .qp-p { border-top: 1px solid #1b1712; padding-top: 18px; margin-top: 26px; } .qp06 h3 { font: italic 400 26px/1.1 "Instrument Serif"; } .qp06 .qp-p p { margin-top: 12px; font: 400 16.5px/1.6 Newsreader; color: #3a332a; }`,
    html: `<div class="ph qp06"><h2>Everything you should know before you instruct us</h2><p class="qp-by">REVIEWED BY AYESHA MALIK, ADVOCATE HIGH COURT · MARCH 2026</p>
  <nav class="qp-jump" aria-label="Questions on this page"><a>How are your fees worked out?</a><a>What if we lose?</a><a>How long will my case take?</a></nav>
  <div class="qp-p"><h3>How are your fees worked out?</h3><p>We quote a fixed fee for each stage after the first meeting: filing, hearings, judgment. You pay stage by stage, never by the hour.</p><p>The first meeting is Rs 15,000 and comes off the first stage's fee.</p></div>
  <div class="qp-p"><h3>What if we lose?</h3><p>You pay for the stages already done, nothing more. No lawyer can honestly promise you an outcome, and we won't.</p></div></div>`,
  }),

  "master-detail": () => ({
    css: `.qp07 { background: #131316; color: #f2f0f4; padding: 40px 20px 36px; }
.qp07 h2 { font: 600 34px/1 "Bricolage Grotesque"; letter-spacing: -.04em; margin-bottom: 20px; }
.qp07 .qpx-r { border: 0; background: #1e1e23; border-radius: 14px; padding: 0 16px; margin-bottom: 8px; color: #c9c6cf; } .qp07 .qpx-r.on { background: #ff4f7b; color: #170a0e; }
.qp07 .qpx-q { font-size: 16px; } .qp07 .qpx-a { font-size: 15.5px; } .qp07 .qpx-a li { margin-top: 6px; padding-left: 16px; position: relative; } .qp07 .qpx-a li::before { content: "–"; position: absolute; left: 0; }
.qp07 .qpx-btn { margin-top: 20px; background: #f2f0f4; color: #131316; }`,
    html: `<div class="ph qp07"><h2>Still have questions?</h2>
  ${q("What if my project doesn't fit a package?", "We quote from one 30-minute call, in writing within two days:<ul><li>what you need live in 8 weeks</li><li>who signs off on your side</li><li>one fixed price</li></ul>", true)}${q("Can you work alongside our in-house team?")}${q("Do you work with early-stage startups?")}${q("How do you price a website?")}${q("What happens after launch?")}
  <span class="qpx-btn">Book the 30-minute call</span></div>`,
  }),

  // ---------------- topics ----------------
  "topic-tabs": () => ({
    css: `.qp08 { background: #f5f6f8; color: #10213a; padding: 40px 20px 36px; }
.qp08 .qpx-cap { color: #1d5bd8; } .qp08 h2 { margin-top: 10px; font: 600 32px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .qp08 .qp-p { margin-top: 8px; font-size: 15px; color: #5a6880; }
.qp08 .qp-stick { position: sticky; top: 0; z-index: 2; background: #f5f6f8; margin: 14px -20px 6px; padding: 0 20px; border-bottom: 1px solid #d8dde6; }
.qp08 .qpx-chips span { background: #fff; border-color: #ccd3de; opacity: 1; color: #10213a; } .qp08 .qpx-chips span b { margin-left: 8px; font: 500 11px/1 "JetBrains Mono"; color: #6b7891; } .qp08 .qpx-chips .on { background: #10213a; color: #fff; box-shadow: none; border-color: #10213a; } .qp08 .qpx-chips .on b { color: #9fb3d6; }
.qp08 .qpx-pm { color: #1d5bd8; } .qp08 .qpx-a { color: #4b5872; } .qp08 .qpx-a b { color: #10213a; }`,
    html: `<div class="ph qp08"><p class="qpx-cap">Kinara Bank · help</p><h2>Questions, by topic</h2><p class="qp-p">27 answers, checked every month.</p>
  <div class="qp-stick">${chips(["Cards <b>7</b>", "Accounts <b>6</b>", "Transfers <b>8</b>", "Security <b>6</b>"])}</div>
  ${q("How do I freeze my debit card?", "<b>In the app: Cards, then Freeze.</b> It takes effect at once. Lost it for good? Call 111 546 272.", true)}${q("Can I use my card abroad?")}${q("What's the daily ATM limit?")}${q("How long does a new card take to arrive?")}${q("Is there a fee for a replacement card?")}</div>`,
  }),

  "sidebar-topics": () => ({
    css: `.qp09 { background: #fbf9f6; color: #22201c; padding: 40px 20px 36px; }
.qp09 h2 { font: 400 40px/1 Fraunces; letter-spacing: -.03em; } .qp09 .qp-s { margin-top: 16px; min-height: 52px; border: 1px solid #d9d3ca; border-radius: 99px; display: flex; align-items: center; padding: 0 18px; color: #8a8378; font-size: 15px; background: #fff; }
.qp09 .qp-stick { position: sticky; top: 0; z-index: 2; background: #fbf9f6; margin: 10px -20px 0; padding: 0 20px; border-bottom: 1px solid #e2dbd0; } .qp09 .qpx-chips span { border-color: #d9d3ca; opacity: 1; color: #4a453d; } .qp09 .qpx-chips .on { background: #22201c; color: #fff; box-shadow: none; border-color: #22201c; }
.qp09 h3.qp-g { margin-top: 26px; padding-bottom: 6px; font: 400 24px/1 Fraunces; border-bottom: 1px solid #22201c; } .qp09 .qpx-r { border-color: #e2dbd0; } .qp09 .qpx-a { color: #5a544a; }`,
    html: `<div class="ph qp09"><h2>Help</h2><span class="qp-s">⌕ Search orders, sizes, returns…</span>
  <div class="qp-stick">${chips(["Orders", "Delivery", "Returns", "Sizes", "Payment", "Care"], 1)}</div>
  <h3 class="qp-g">Delivery</h3>${q("How long does delivery take to Karachi?", "2–3 working days by courier; Rs 250, free over Rs 6,000.", true)}${q("Do you deliver outside Pakistan?")}${q("Can I pick up from the Lahore store?")}
  <h3 class="qp-g">Returns</h3>${q("How do I return something?")}${q("Can I return unstitched fabric?")}</div>`,
  }),

  "topic-cards": () => ({
    css: `.qp10 { background: #eef1ee; color: #17221c; padding: 40px 20px 36px; }
.qp10 h2 { font: 600 32px/1.02 "Instrument Sans"; letter-spacing: -.035em; } .qp10 .qp-s { margin-top: 16px; min-height: 52px; background: #fff; border-radius: 12px; display: flex; align-items: center; padding: 0 16px; color: #7d887f; font-size: 15px; border: 1px solid #d4dbd5; }
.qp10 .qp-l { margin-top: 18px; background: #fff; border-radius: 16px; padding: 0 16px; }
.qp10 .qp-t { display: flex; align-items: center; gap: 14px; min-height: 64px; border-bottom: 1px solid #edf0ed; font-weight: 600; font-size: 16px; } .qp10 .qp-t:last-child { border: 0; } .qp10 .qp-t svg { width: 26px; height: 26px; color: #2c7a4b; flex: none; }
.qp10 .qp-t b { margin-left: auto; font: 500 12px/1 "JetBrains Mono"; color: #7d887f; } .qp10 .qp-t i { font-style: normal; color: #7d887f; font-size: 18px; }
.qp10 .qp-ask { margin-top: 20px; font-size: 15px; color: #45524a; } .qp10 .qpx-btn { margin-top: 10px; background: #17221c; color: #fff; }`,
    html: `<div class="ph qp10"><h2>How can we help?</h2><span class="qp-s">⌕ Search buying and renting…</span>
  <div class="qp-l">${[["home", "Buying vs renting", 9], ["tax", "Fees & tax", 6], ["doc", "Paperwork", 7], ["key", "Moving in", 5], ["bank", "Home loans", 8], ["box", "Landlords", 6]].map(([ic, t, n]) => `<a class="qp-t">${ICON[ic]}${t}<b>${n}</b><i aria-hidden="true">›</i></a>`).join("")}</div>
  <p class="qp-ask">Not here? Our desk answers in under an hour.</p><span class="qpx-btn">WhatsApp Basera Homes</span></div>`,
  }),

  // ---------------- search ----------------
  "search-hero": () => ({
    css: `.qp11 { background: #f7f4ee; color: #1b2a22; padding-bottom: 36px; }
.qp11 .qp-b { background: #1f4d3a; color: #f3efe4; padding: 36px 20px 22px; } .qp11 h2 { font: 400 34px/1.02 Fraunces; letter-spacing: -.03em; }
.qp11 .qp-f { margin-top: 18px; min-height: 52px; background: #fff; color: #1b2a22; border-radius: 12px; display: flex; align-items: center; gap: 10px; padding: 0 14px; font-size: 17px; } .qp11 .qp-f span { flex: 1; } .qp11 .qp-f i { font-style: normal; color: #7a867e; width: 32px; text-align: center; }
.qp11 .qpx-chips { margin-top: 6px; } .qp11 .qpx-chips span { color: #f3efe4; border-color: rgba(243,239,228,.4); }
.qp11 .qp-res { padding: 0 20px; } .qp11 .qp-ct { padding: 18px 0 2px; font: 500 12px/1 "JetBrains Mono"; color: #6b766f; } .qp11 mark { background: #f2d98a; color: inherit; } .qp11 .qpx-a { color: #4d5a52; }
.qp11 .qp-no { margin: 18px 20px 0; font-size: 14.5px; color: #4d5a52; } .qp11 .qpx-btn { margin: 10px 20px 0; border: 1.5px solid #1f4d3a; color: #1f4d3a; }`,
    html: `<div class="ph qp11"><div class="qp-b"><p class="qpx-cap" style="color:#bcd3c4">Lakri · furniture</p><h2 style="margin-top:8px">What do you want to know?</h2>
  <div class="qp-f" role="search"><i aria-hidden="true">⌕</i><span>refund</span><i aria-hidden="true">×</i></div>${chips(["Delivery to my city", "Assembly", "Wood care", "Custom sizes"], -1)}</div>
  <div class="qp-res"><p class="qp-ct" aria-live="polite">3 OF 41 MATCH</p>${q("How do I get a <mark>refund</mark> for a cancelled order?", "Cancel within 48 hours for a full <mark>refund</mark> in 5–7 working days.", true)}${q("<mark>Refund</mark>s for damaged deliveries: how long?")}${q("Can I get a <mark>refund</mark> instead of a replacement?")}</div>
  <p class="qp-no">Not what you meant?</p><span class="qpx-btn">Ask the Lakri team</span></div>`,
  }),

  "ask-assistant": () => ({
    css: `.qp12 { background: #0d1015; color: #e8ebf2; padding: 36px 20px 36px; }
.qp12 label { font: 500 11px/1.4 "JetBrains Mono"; letter-spacing: .06em; color: #8f97a8; text-transform: uppercase; }
.qp12 .qp-f { margin-top: 10px; min-height: 52px; border-radius: 12px; background: #161a22; border: 1px solid #3a4152; display: flex; align-items: center; gap: 8px; padding: 0 4px 0 14px; font-size: 16px; } .qp12 .qp-f span { flex: 1; line-height: 1.3; padding: 8px 0; } .qp12 .qp-f i { width: 44px; height: 44px; border-radius: 10px; background: #8b7bff; color: #0d1015; display: grid; place-items: center; font-style: normal; font-weight: 700; }
.qp12 .qpx-chips span { color: #b9c0cf; border-color: #2c3240; }
.qp12 .qp-ans { margin-top: 10px; background: #161a22; border-radius: 16px; padding: 18px; } .qp12 .qp-ans p { font-size: 16px; line-height: 1.55; }
.qp12 .qp-src { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px; } .qp12 .qp-src a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; border: 1px solid #3b3566; border-radius: 10px; color: #b6abff; font: 400 12.5px/1 "JetBrains Mono"; }
.qp12 .qpx-link { color: #e8ebf2; font-size: 15px; } .qp12 h3.qp-h { margin-top: 22px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; color: #8f97a8; } .qp12 .qpx-r { border-color: #262c38; color: #c6ccd8; }`,
    html: `<div class="ph qp12"><label>Ask about plans, data or setup · Draftly</label>
  <div class="qp-f"><span>can my editor see drafts but not publish?</span><i aria-hidden="true">↵</i></div>${chips(["Free plan limits", "Export to Word", "Training on my writing?"], -1)}
  <div class="qp-ans" aria-live="polite"><p>Yes. Invite them as a <b>Reviewer</b>: they read and comment on every draft, but can't publish, delete or change billing.</p><div class="qp-src"><a>Roles and permissions</a><a>Who can publish?</a></div><a class="qpx-link">Talk to a person →</a></div>
  <h3 class="qp-h">ALL 46 QUESTIONS ↓</h3>${q("Is my writing used to train the model?")}${q("Can I cancel any time?")}</div>`,
  }),

  // ---------------- voices ----------------
  "chat-bubbles": () => ({
    css: `.qp13 { background: #f8f3ef; color: #241b17; padding: 36px 20px 36px; }
.qp13 h2 { font: 400 40px/1 "Instrument Serif"; } .qp13 h2 em { font-style: italic; color: #b3542d; }
.qp13 .qp-who { margin: 16px 0 20px; display: flex; gap: 12px; align-items: center; font-size: 15px; line-height: 1.35; } .qp13 .qp-who img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; } .qp13 .qp-who small { display: block; color: #7d6e66; font-size: 13px; }
.qp13 .qp-t { display: flex; flex-direction: column; gap: 10px; } .qp13 .me, .qp13 .her { max-width: 85%; padding: 12px 15px; font-size: 15.5px; line-height: 1.45; } .qp13 .me { align-self: flex-end; background: #b3542d; color: #fff; border-radius: 18px 18px 6px 18px; }
.qp13 .qp-r { display: flex; gap: 8px; align-items: flex-end; } .qp13 .qp-r img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; flex: none; } .qp13 .her { background: #fff; border-radius: 18px 18px 18px 6px; }
.qp13 .qp-c { margin-top: 14px; display: flex; flex-wrap: wrap; gap: 8px; } .qp13 .qp-c span { min-height: 44px; display: inline-flex; align-items: center; padding: 0 14px; border-radius: 99px; border: 1px solid #b3542d; color: #b3542d; font-size: 14px; font-weight: 500; }
.qp13 .qpx-btn { margin-top: 20px; background: #1f7a4d; color: #fff; }`,
    html: `<div class="ph qp13"><h2>Ask us <em>anything.</em></h2>
  <div class="qp-who">${img("hina", "", 120, "&h=120&crop=faces", "Hina, studio manager")}<span>Hina, studio manager<small>answers within an hour, 10am–8pm</small></span></div>
  <div class="qp-t"><p class="me">How much does a family shoot cost?</p><div class="qp-r">${img("hina", "", 60, "&h=60&crop=faces")}<p class="her">From Rs 45,000 for two hours at one place, 40 edited photos in 10 days.</p></div><p class="me">Can we pick where it happens?</p><div class="qp-r">${img("hina", "", 60, "&h=60&crop=faces")}<p class="her">Yes! Most families choose Jilani Park or home.</p></div></div>
  <div class="qp-c"><span>What should we wear?</span><span>Newborns?</span><span>How do we pay?</span></div>
  <span class="qpx-btn">WhatsApp Hina</span></div>`,
  }),

  "signed-answers": () => ({
    css: `.qp14 { background: #f2f5f4; color: #142320; padding: 40px 20px 36px; }
.qp14 .qpx-cap { color: #127a6a; } .qp14 h2 { margin-top: 10px; font: 400 31px/1.06 Fraunces; letter-spacing: -.03em; }
.qp14 .qp-dr { margin: 18px 0 18px; display: flex; gap: 14px; align-items: center; font-size: 15px; line-height: 1.35; } .qp14 .qp-dr img { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; object-position: center 15%; } .qp14 .qp-dr small { display: block; font: 400 11.5px/1.5 "JetBrains Mono"; color: #5d6f6b; }
.qp14 .qp-l { border-top: 1px solid #142320; } .qp14 .qpx-r { border-color: #cfdad7; } .qp14 .qpx-pm { color: #127a6a; } .qp14 .qpx-a { color: #3f504c; } .qp14 .qpx-a b { color: #142320; }
.qp14 .qp-sig { display: block; margin-top: 10px; font: 400 11.5px/1.4 "JetBrains Mono"; color: #5d6f6b; } .qp14 .qpx-btn { margin-top: 22px; background: #127a6a; color: #fff; }`,
    html: `<div class="ph qp14"><p class="qpx-cap">Clear Skin Clinic · Karachi</p><h2>Your questions, answered by your dermatologist.</h2>
  <div class="qp-dr">${img("doctor", "", 160, "&h=160&crop=faces", "Dr Omar Farooq")}<span>Dr Omar Farooq<small>FCPS Dermatology · PMDC 00000-D<br>reviewed 12 March 2026</small></span></div>
  <div class="qp-l">${q("Is laser hair removal safe for darker skin?", "<b>Yes, with the right laser.</b> We use a long-pulse Nd:YAG for skin types IV–VI and test a small patch first.<span class=\"qp-sig\">Dr Omar Farooq · reviewed 12 Mar 2026</span>", true)}${q("How many sessions for acne scars?")}${q("Can I use retinol while pregnant?")}${q("Will a chemical peel make me peel for days?")}</div>
  <span class="qpx-btn">Book a consultation</span></div>`,
  }),

  "buyer-questions": () => ({
    css: `.qp15 { background: #fff; color: #1a1d21; padding: 36px 20px 36px; }
.qp15 h2 { margin-top: 8px; font: 600 22px/1.2 "Instrument Sans"; letter-spacing: -.02em; } .qp15 .qp-m { font-size: 13px; color: #848b95; }
.qp15 .qpx-btn { margin: 16px 0 6px; background: #1a1d21; color: #fff; border-radius: 10px; }
.qp15 article { border-top: 1px solid #e3e6ea; padding: 18px 0; } .qp15 h3 { font: 600 16.5px/1.35 "Instrument Sans"; } .qp15 article > .qp-m { margin-top: 4px; }
.qp15 .qp-ans { margin-top: 12px; padding-left: 14px; border-left: 2px solid #e8590c; } .qp15 .qp-ans p { font-size: 15.5px; line-height: 1.5; color: #3a4048; } .qp15 .qp-ans .qp-m { margin-top: 6px; } .qp15 .qp-ans .qp-m b { color: #e8590c; }
.qp15 .qp-u { margin-top: 8px; min-height: 44px; display: inline-flex; align-items: center; padding: 0 14px; border: 1px solid #d7dbe0; border-radius: 10px; font-size: 13.5px; }
.qp15 .qp-more { border: 1.5px solid #1a1d21; color: #1a1d21; background: transparent; }`,
    html: `<div class="ph qp15"><p class="qpx-cap" style="color:#e8590c">Motorhub · listing 2219</p><h2>Questions about this Corolla Altis 1.6, 2021 (pre-owned)</h2><p class="qp-m">14 questions, answered by the showroom</p>
  <span class="qpx-btn">Ask a question</span>
  <article><h3>Is it first owner, with original documents?</h3><p class="qp-m">Bilal · 3 Nov 2026</p><div class="qp-ans"><p>Yes, first owner, Lahore registered. Original file, both keys and the service book.</p><p class="qp-m"><b>◆ Motorhub</b> · 4 Nov</p><span class="qp-u">Useful (12)</span></div></article>
  <article><h3>Any paint or accident repair?</h3><p class="qp-m">Sadia · 28 Oct 2026</p><div class="qp-ans"><p>Rear bumper repainted after a parking scrape in 2023; the rest is factory paint.</p><p class="qp-m"><b>◆ Motorhub</b> · 28 Oct</p></div></article>
  <span class="qpx-btn qp-more">Show 12 more questions</span></div>`,
  }),

  "contact-handoff": () => ({
    css: `.qp16 { background: #f6f2ea; color: #1e1b16; padding: 40px 20px 28px; }
.qp16 h2 { font: 400 34px/1.04 "Instrument Serif"; margin-bottom: 20px; } .qp16 h2 em { font-style: italic; }
.qp16 .qp-l { border-top: 1px solid #1e1b16; } .qp16 .qpx-r { border-color: #dbd3c4; } .qp16 .qpx-a { color: #5a5348; }
.qp16 .qp-pn { margin-top: 24px; background: #23324a; color: #f1ede4; border-radius: 22px; padding: 22px; }
.qp16 .qp-p { display: flex; gap: 14px; align-items: center; } .qp16 .qp-p img { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; } .qp16 .qp-p h3 { font: 400 26px/1 "Instrument Serif"; } .qp16 .qp-p small { display: block; margin-top: 4px; font-size: 13.5px; color: #c5ccd8; }
.qp16 .qp-hr { margin-top: 14px; font: 400 11.5px/1.5 "JetBrains Mono"; color: #c5ccd8; } .qp16 .qpx-btn { margin-top: 10px; } .qp16 .a { background: #f1ede4; color: #23324a; } .qp16 .b { border: 1px solid rgba(241,237,228,.4); }`,
    html: `<div class="ph qp16"><h2>Questions? Most are below. <em>The rest, ask Sara.</em></h2>
  <div class="qp-l">${q("Do you work with early-stage startups?", "Yes, from the first logo; there's a smaller starter scope.", true)}${q("How long does a typical website take?")}${q("Can you work with our developers?")}${q("Do you sign an NDA first?")}</div>
  <aside class="qp-pn"><div class="qp-p">${img("sara", "", 160, "&h=160&crop=faces", "Sara Ahmed")}<div><h3>Sara Ahmed</h3><small>Client lead, Studio Rang</small></div></div><p class="qp-hr">MON–SAT 10–7 · REPLIES IN 2 HOURS</p><span class="qpx-btn a">Call Sara on 0300 1234567</span><span class="qpx-btn b">WhatsApp Sara</span></aside></div>`,
  }),

  // ---------------- doubts ----------------
  "pricing-objections": () => ({
    css: `.qp17 { background: #fbfaf7; color: #16181d; padding: 30px 20px 36px; }
.qp17 .qp-c { border: 2px solid #16181d; border-radius: 18px; padding: 20px; background: #fff; } .qp17 .qp-c h3 { font: 600 16px/1 "Instrument Sans"; } .qp17 .qp-c .qp-pr { margin-top: 10px; font: 600 34px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .qp17 .qp-pr small { font: 500 14px/1 "Instrument Sans"; color: #6c6f78; letter-spacing: 0; }
.qp17 .qp-c p { margin-top: 8px; font-size: 14.5px; color: #5b5f69; } .qp17 .qp-c em { display: block; margin-top: 10px; font: normal 500 11px/1.3 "JetBrains Mono"; color: #0a7d50; } .qp17 .qpx-btn { margin-top: 14px; background: #16181d; color: #fff; }
.qp17 .qp-o { margin-top: 10px; display: flex; justify-content: space-between; min-height: 56px; align-items: center; padding: 0 18px; border: 1px solid #e1ded6; border-radius: 14px; font-size: 15px; } .qp17 .qp-o b { font-family: "Bricolage Grotesque"; font-size: 18px; }
.qp17 h2 { margin-top: 30px; padding-top: 22px; border-top: 1px solid #d8d5cc; font: 600 18px/1 "Instrument Sans"; }
.qp17 dl > div { padding: 16px 0; border-bottom: 1px solid #ebe8e1; } .qp17 dt { font: 600 16px/1.35 "Instrument Sans"; } .qp17 dd { margin-top: 5px; font-size: 15px; line-height: 1.5; color: #555963; }`,
    html: `<div class="ph qp17">
  <div class="qp-c"><h3>Business</h3><p class="qp-pr">Rs 6,500 <small>/ month</small></p><p>Three shops, unlimited items, staff logins.</p><em>MOST SHOPS WITH STAFF PICK THIS</em><span class="qpx-btn">Start 14 days free</span></div>
  <div class="qp-o"><span>Starter · one shop</span><b>Rs 2,500</b></div><div class="qp-o"><span>Chain · ten shops</span><b>Rs 14,000</b></div>
  <h2>Before you pick a plan</h2>
  <dl><div><dt>Is there a free trial?</dt><dd>Yes, 14 days on any plan. No card needed.</dd></div><div><dt>Any setup fee?</dt><dd>None. 17% GST is added at checkout.</dd></div><div><dt>Can I cancel any time?</dt><dd>Yes, from Settings; you keep access to the end of the month.</dd></div><div><dt>Can I switch plans?</dt><dd>Any time. We prorate to the day.</dd></div></dl></div>`,
  }),

  "myth-fact": () => ({
    css: `.qp18 { background: #0f4c4a; color: #eaf3f1; padding: 40px 20px 36px; }
.qp18 h2 { font: 400 34px/1.04 Fraunces; letter-spacing: -.03em; } .qp18 .qp-by { margin: 12px 0 20px; font: 400 11px/1.5 "JetBrains Mono"; color: #a9cdc7; }
.qp18 .qp-p { border-top: 1px solid rgba(234,243,241,.25); padding: 20px 0; }
.qp18 .qp-my { font: italic 300 21px/1.25 Fraunces; color: rgba(234,243,241,.62); } .qp18 small { display: block; margin-bottom: 6px; font: normal 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; }
.qp18 .qp-fa { margin-top: 14px; font-size: 16px; line-height: 1.5; } .qp18 .qp-fa small { display: inline-block; padding: 4px 7px; background: #f4c76b; color: #0f4c4a; }
.qp18 .qpx-btn { margin-top: 10px; background: #f4c76b; color: #0f4c4a; }`,
    html: `<div class="ph qp18"><h2>Things people believe about braces</h2><p class="qp-by">SMILE LINE ORTHODONTICS · REVIEWED BY DR AISHA KHAN</p>
  <div class="qp-p"><p class="qp-my"><small>MYTH</small>"Braces are only for children."</p><p class="qp-fa"><small>FACT</small><br><b>A third of our patients are over 25.</b> Teeth move at any age if the gums are healthy.</p></div>
  <div class="qp-p"><p class="qp-my"><small>MYTH</small>"Clear aligners don't really work."</p><p class="qp-fa"><small>FACT</small><br><b>They do for mild to moderate crowding.</b> For big bite problems we'll say braces are better.</p></div>
  <div class="qp-p"><p class="qp-my"><small>MYTH</small>"Braces hurt the whole time."</p><p class="qp-fa"><small>FACT</small><br><b>Most people are sore for 2–3 days after each adjustment.</b></p></div>
  <span class="qpx-btn">Book a free assessment</span></div>`,
  }),

  "fit-check": () => ({
    css: `.qp19 { background: #f4f2ff; color: #17142b; padding: 40px 20px 36px; }
.qp19 h2 { font: 700 34px/1.02 "Bricolage Grotesque"; letter-spacing: -.04em; } .qp19 .qp-sub { margin-top: 8px; font-size: 14.5px; color: #5b567a; }
.qp19 .qp-c { margin-top: 18px; border-radius: 18px; padding: 20px; background: #fff; } .qp19 .qp-c.no { background: transparent; border: 1.5px dashed #c9c3e8; }
.qp19 .qp-c h3 { font: 600 20px/1 "Bricolage Grotesque"; } .qp19 .qp-c li { margin-top: 14px; display: flex; gap: 12px; font-size: 15.5px; line-height: 1.45; }
.qp19 .qp-c li i { flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-size: 13px; font-weight: 700; background: #5b3df5; color: #fff; } .qp19 .qp-c.no li i { background: #e4e0f7; color: #5b567a; }
.qp19 .qpx-link { margin-top: 10px; color: #5b3df5; font-size: 15px; } .qp19 .qpx-btn { margin-top: 16px; background: #5b3df5; color: #fff; }`,
    html: `<div class="ph qp19"><h2>Is this bootcamp for you?</h2><p class="qp-sub">Codebase Lahore · 16 weeks, evenings and Saturdays</p>
  <section class="qp-c"><h3>A good fit if</h3><ul><li><i aria-hidden="true">✓</i>You can give it 12 hours a week</li><li><i aria-hidden="true">✓</i>You've written a little HTML or Excel formulas</li><li><i aria-hidden="true">✓</i>You want a mentor who reviews your code</li></ul></section>
  <section class="qp-c no"><h3>Not the right fit if</h3><ul><li><i aria-hidden="true">–</i>You need a job within a month</li><li><i aria-hidden="true">–</i>You can only study on your phone</li></ul><a class="qpx-link">Try the free intro week →</a></section>
  <span class="qpx-btn">Apply for the March batch</span></div>`,
  }),

  // ---------------- visit ----------------
  "before-you-visit": () => ({
    css: `.qp20 { background: #f1efe9; color: #161614; padding: 40px 20px 36px; }
.qp20 h2 { font: 800 46px/.92 Archivo; font-stretch: 80%; text-transform: uppercase; } .qp20 h2 span { color: #e2501c; }
.qp20 address { margin-top: 16px; font-style: normal; font-size: 15px; line-height: 1.5; color: #55534c; } .qp20 address b { color: #161614; }
.qp20 .qp-a { margin-top: 12px; display: flex; gap: 8px; } .qp20 .qp-a span { flex: 1; } .qp20 .d { background: #161614; color: #fff; } .qp20 .c { border: 1.5px solid #161614; }
.qp20 .qp-l { margin-top: 22px; border-top: 2px solid #161614; } .qp20 .qpx-q { align-items: center; } .qp20 .qpx-q span { display: flex; align-items: center; gap: 10px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .08em; } .qp20 .qpx-q svg { width: 22px; height: 22px; color: #e2501c; } .qp20 .qpx-q b { font: 400 12px/1 "JetBrains Mono"; color: #8a877d; margin-left: 4px; }
.qp20 .qpx-a dt { font-weight: 600; font-size: 15.5px; } .qp20 .qpx-a dd { margin: 3px 0 12px; font-size: 15px; color: #55534c; }`,
    html: `<div class="ph qp20"><h2>Before your <span>first class</span></h2>
  <address><b>Iron Yard</b>, 42 MM Alam Road, Gulberg III, Lahore · Mon–Sat 6am–10pm</address>
  <div class="qp-a"><span class="qpx-btn d">Directions</span><span class="qpx-btn c">Call</span></div>
  <div class="qp-l">
    <div class="qpx-r on"><h3 class="qpx-q"><span>${ICON.clock}BEFORE<b>2</b></span><i class="qpx-pm" aria-hidden="true"></i></h3><dl class="qpx-a"><dt>Do I need to book?</dt><dd>Yes, online. Your first class is free.</dd><dt>Injured or pregnant?</dt><dd>Tell the coach; we'll adapt the class.</dd></dl></div>
    <div class="qpx-r"><h3 class="qpx-q"><span>${ICON.pin}GETTING HERE<b>2</b></span><i class="qpx-pm" aria-hidden="true"></i></h3></div>
    <div class="qpx-r"><h3 class="qpx-q"><span>${ICON.bag}ON THE DAY<b>2</b></span><i class="qpx-pm" aria-hidden="true"></i></h3></div>
    <div class="qpx-r"><h3 class="qpx-q"><span>${ICON.door}AFTER<b>2</b></span><i class="qpx-pm" aria-hidden="true"></i></h3></div>
  </div></div>`,
  }),

  "photo-cards": () => ({
    css: `.qp21 { background: #17120e; color: #f4ece2; padding: 40px 0 36px; }
.qp21 .qp-hd { padding: 0 20px 20px; } .qp21 h2 { margin-top: 8px; font: 400 36px/1 "Bodoni Moda"; } .qp21 h2 em { font-style: italic; color: #e2a35b; }
.qp21 figure { position: relative; aspect-ratio: 4 / 5; border-radius: 16px; overflow: hidden; } .qp21 figure img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.qp21 figure::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(10,7,5,0) 35%, rgba(10,7,5,.88)); }
.qp21 figcaption { position: absolute; left: 16px; right: 16px; bottom: 18px; z-index: 1; } .qp21 figcaption h3 { font: 400 23px/1.1 "Bodoni Moda"; } .qp21 figcaption p { margin-top: 8px; font-size: 14.5px; line-height: 1.45; color: #e6dccf; }
.qp21 .qpx-link { margin: 12px 20px 0; color: #e2a35b; }`,
    html: `<div class="ph qp21"><div class="qp-hd"><p class="qpx-cap" style="color:#e2a35b">Kahwa House</p><h2>Good to know <em>before you come</em></h2></div>
  <div class="qpx-sw" aria-label="Questions, swipe for more">
    <figure>${img("cafe", "", 600, "", "The café counter")}<figcaption><h3>Can I work on a laptop?</h3><p>Yes, at the long table; sockets and wifi until 6pm.</p></figcaption></figure>
    <figure>${img("latte", "", 600, "", "Two lattes")}<figcaption><h3>Oat or almond milk?</h3><p>Both, Rs 150 extra.</p></figcaption></figure>
    <figure>${img("pour", "", 600, "", "A pour-over being brewed")}<figcaption><h3>Do you take groups?</h3><p>Up to 8 without booking.</p></figcaption></figure>
    <figure>${img("beans", "", 600, "", "Coffee beans in the roaster")}<figcaption><h3>Beans to take home?</h3><p>Roasted Tuesdays. Rs 2,400 for 250g.</p></figcaption></figure>
  </div>${cnt(1, 4)}<a class="qpx-link">All answers as a list →</a></div>`,
  }),

  // ---------------- policy ----------------
  "policy-table": () => ({
    css: `.qp22 { background: #fafbfa; color: #172420; padding: 40px 20px 36px; }
.qp22 .qpx-cap { color: #127a5a; } .qp22 h2 { margin-top: 10px; font: 500 30px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .qp22 .qp-up { margin-top: 10px; font: 400 11.5px/1.5 "JetBrains Mono"; color: #627069; }
.qp22 h3.qp-g { margin-top: 24px; padding-bottom: 8px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; color: #127a5a; border-bottom: 1.5px solid #172420; }
.qp22 .qp-r { padding: 14px 0; border-bottom: 1px solid #dfe5e2; } .qp22 .qp-r dt { font-weight: 500; font-size: 15.5px; line-height: 1.4; } .qp22 .qp-r dd.s { margin-top: 6px; font-weight: 700; font-size: 16px; } .qp22 .qp-r dd.c { margin-top: 3px; font-size: 14px; line-height: 1.45; color: #56645e; }
.qp22 .y::before, .qp22 .n::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 8px; vertical-align: 1px; } .qp22 .y::before { background: #1f9d6c; } .qp22 .n::before { background: #a3aca8; }
.qp22 .qpx-link { margin-top: 12px; color: #127a5a; }`,
    html: `<div class="ph qp22"><p class="qpx-cap">Mehr Dental Clinic · Karachi</p><h2>Insurance, fees and cancellations</h2><p class="qp-up">UPDATED 1 NOV 2026</p>
  <h3 class="qp-g">INSURANCE</h3>
  <dl class="qp-r"><dt>Do you take Saya Health insurance?</dt><dd class="s y">Covered</dd><dd class="c">Consultations and X-rays. Implants need pre-approval, about 5 working days.</dd></dl>
  <dl class="qp-r"><dt>Do you take Noor Takaful?</dt><dd class="s y">Covered</dd><dd class="c">Corporate panel plans only.</dd></dl>
  <h3 class="qp-g">FEES AND VISITS</h3>
  <dl class="qp-r"><dt>First consultation?</dt><dd class="s">Rs 3,000</dd><dd class="c">Waived if you start treatment the same day.</dd></dl>
  <dl class="qp-r"><dt>Cancellation fee?</dt><dd class="s">Rs 2,000</dd><dd class="c">Only under 24 hours' notice.</dd></dl>
  <dl class="qp-r"><dt>Do you see walk-ins?</dt><dd class="s n">No</dd><dd class="c">Emergencies: call 021 3587 4410.</dd></dl>
  <a class="qpx-link">Full policy (PDF, 2 pages)</a></div>`,
  }),

  "eligibility-check": () => ({
    css: `.qp23 { background: #eaf1ec; color: #10251a; padding: 40px 20px 36px; }
.qp23 .qpx-cap { color: #1f6b47; } .qp23 h2 { margin-top: 10px; font: 600 34px/1 "Bricolage Grotesque"; letter-spacing: -.04em; } .qp23 .qp-p { margin-top: 8px; font-size: 14.5px; color: #4f6357; }
.qp23 .qp-pn { margin-top: 18px; background: #fff; border-radius: 20px; padding: 6px 16px 18px; }
.qp23 fieldset { padding: 16px 0; border-bottom: 1px solid #e4ebe6; } .qp23 legend { float: left; width: 100%; font: 500 16.5px/1.35 "Instrument Sans"; margin-bottom: 10px; }
.qp23 .qp-yn { clear: both; display: flex; gap: 8px; } .qp23 .qp-yn span { flex: 1; min-height: 52px; display: grid; place-items: center; border-radius: 12px; border: 1.5px solid #c9d6cd; font-weight: 600; } .qp23 .qp-yn .on { background: #10251a; border-color: #10251a; color: #fff; }
.qp23 .qp-res { margin-top: 16px; border-left: 4px solid #1f9d6c; background: #f2f8f4; border-radius: 4px 12px 12px 4px; padding: 16px; } .qp23 .qp-res h3 { font: 600 19px/1.2 "Instrument Sans"; } .qp23 .qp-res p { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #3f5447; }
.qp23 .qpx-btn { margin-top: 14px; background: #10251a; color: #fff; } .qp23 .qpx-link { margin-top: 10px; color: #1f6b47; font-size: 15px; }`,
    html: `<div class="ph qp23"><p class="qpx-cap">Qarz · personal loans</p><h2>Can I apply?</h2><p class="qp-p">Three questions, 20 seconds. We don't save your answers.</p>
  <div class="qp-pn">
    <fieldset><legend>Are you 21 or older?</legend><div class="qp-yn"><span class="on">Yes</span><span>No</span></div></fieldset>
    <fieldset><legend>Do you live in Lahore, Karachi or Islamabad?</legend><div class="qp-yn"><span class="on">Yes</span><span>No</span></div></fieldset>
    <fieldset><legend>Do you earn Rs 50,000+ a month?</legend><div class="qp-yn"><span class="on">Yes</span><span>No</span></div></fieldset>
    <div class="qp-res" aria-live="polite"><h3>You can apply.</h3><p>Bring your CNIC and 3 months of bank statements. A decision takes 2 working days.</p></div>
    <span class="qpx-btn">Start my application</span></div>
  <a class="qpx-link">The full rules, in writing ↓</a></div>`,
  }),
};
