// Phone renders of every how-it-works recipe for the How It Works Lab: each section rebuilt for a 375px screen from
// its `mobile` plan, in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS). Swipe rows
// really scroll, accordions really open and steppers are real buttons, so the phone view can be tried by hand.
import { KPHOTO, kface, tick, spot, ring, chapter } from "./process-renders.mjs";

const img = (k, cls = "", w = 700, extra = "", alt = "") => `<img class="${cls}" src="${KPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
const cnt = (a, b) => `<div class="cnt"><span>${a} / ${b}</span><span class="nv"><span aria-hidden="true">←</span><span aria-hidden="true">→</span></span></div>`;
const acc = (summary, body, open = false) => `<details class="ac"${open ? " open" : ""}><summary>${summary}<i aria-hidden="true"></i></summary><div class="ab">${body}</div></details>`;

export const PROC_PHONE_CSS = `
.ph h2, .ph h3, .ph ul, .ph ol, .ph figure { margin: 0; padding: 0; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .fc { display: block; border-radius: 50%; object-fit: cover; flex: none; }
.ph .cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .tn { font-variant-numeric: tabular-nums; }
.ph .cnt { display: flex; align-items: center; justify-content: space-between; padding: 14px 20px 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; }
.ph .cnt .nv { display: flex; gap: 8px; } .ph .cnt .nv span { width: 44px; height: 44px; border-radius: 50%; border: 1px solid currentColor; display: grid; place-items: center; font-size: 17px; opacity: .8; }
.ph .sw { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 20px; scrollbar-width: none; } .ph .sw::-webkit-scrollbar { display: none; }
.ph .sw > * { flex: none; width: 84%; scroll-snap-align: start; scroll-margin-left: 20px; }
.ph .ac { border-bottom: 1px solid currentColor; border-color: rgba(0, 0, 0, .14); }
.ph .ac summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; font-weight: 600; font-size: 16px; }
.ph .ac summary::-webkit-details-marker { display: none; }
.ph .ac summary i { position: relative; width: 14px; height: 14px; flex: none; } .ph .ac summary i::before, .ph .ac summary i::after { content: ""; position: absolute; left: 0; right: 0; top: 6px; height: 2px; background: currentColor; }
.ph .ac summary i::after { transform: rotate(90deg); transition: transform .2s; } .ph .ac[open] summary i::after { transform: rotate(0); }
.ph .ac .ab { padding: 0 0 18px; font-size: 15px; line-height: 1.5; }
.ph .full { display: flex; align-items: center; justify-content: center; height: 48px; border-radius: 999px; font-weight: 600; font-size: 16px; }
.ph .rail { position: relative; padding-left: 52px; } .ph .rail::before { content: ""; position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: var(--rl, rgba(0,0,0,.15)); }
.ph .rail > li { position: relative; padding-bottom: 28px; } .ph .rail > li:last-child { padding-bottom: 0; }
.ph .rail .dt { position: absolute; left: -52px; top: 0; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-weight: 600; font-size: 14px; }
`;

export const PHONES = {
  "index-rows": () => ({
    css: `.y1 { background: #121211; color: #efeae0; padding: 48px 20px 40px; }
.y1 h2 { font: 500 32px/1.05 "Instrument Sans"; letter-spacing: -.03em; }
.y1 ol { margin-top: 28px; border-top: 1px solid rgba(239,234,224,.2); }
.y1 li { padding: 22px 0; border-bottom: 1px solid rgba(239,234,224,.2); }
.y1 .tp { display: flex; align-items: baseline; gap: 14px; } .y1 .n { font: 800 44px/.85 "Archivo"; font-stretch: 125%; } .y1 li:nth-child(2) .n { color: #ff6a3d; }
.y1 .tp .cap { color: #9d978a; letter-spacing: .14em; } .y1 .tp .wk { margin-left: auto; }
.y1 h3 { margin-top: 14px; font: 500 21px/1.2 "Instrument Sans"; }
.y1 .sb { margin-top: 8px; font-size: 15px; line-height: 1.7; color: #bdb7aa; } .y1 .sb span { display: block; } .y1 .sb span::before { content: "·  "; color: #6f6a60; }
.y1 .full { margin-top: 28px; background: #efeae0; color: #121211; }`,
    html: `<div class="ph y1"><h2>Four phases, about eight weeks.</h2><ol>
  <li><div class="tp"><span class="n">01</span><span class="cap">Define</span><span class="cap wk">Wk 1–2</span></div><h3>Get a clear path to more enquiries</h3><p class="sb"><span>Six interviews with your customers</span><span>A sitemap you sign off</span></p></li>
  <li><div class="tp"><span class="n">02</span><span class="cap">Design</span><span class="cap wk">Wk 3–5</span></div><h3>Design the pages people actually use</h3><p class="sb"><span>Wireframes for every template</span><span>Two review rounds</span></p></li>
  <li><div class="tp"><span class="n">03</span><span class="cap">Build</span><span class="cap wk">Wk 6–7</span></div><h3>Build it so your team can edit it</h3><p class="sb"><span>Tested on nine phones and browsers</span></p></li>
  <li><div class="tp"><span class="n">04</span><span class="cap">Launch</span><span class="cap wk">Wk 8</span></div><h3>Go live and train your team</h3><p class="sb"><span>A 60-minute handover, recorded</span></p></li>
  </ol><span class="full">Book a call</span></div>`,
  }),

  "giant-numeral-slider": () => ({
    css: `.y2 { background: #0e1a1c; color: #fff; padding: 44px 0 36px; }
.y2 .hd { padding: 0 20px; } .y2 .hd .cap { color: #a8d1ca; } .y2 h2 { margin-top: 10px; font: 500 28px/1.08 "Instrument Sans"; letter-spacing: -.02em; }
.y2 .sw { margin-top: 22px; }
.y2 .fr { position: relative; aspect-ratio: 4 / 5; border-radius: 6px; overflow: hidden; } .y2 .fr img { width: 100%; height: 100%; object-fit: cover; }
.y2 .fr::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(transparent, rgba(6,14,16,.85)); }
.y2 .fr b { position: absolute; left: 16px; bottom: 54px; z-index: 1; font: 300 56px/1 "Instrument Sans"; letter-spacing: -.05em; }
.y2 .fr h3 { position: absolute; left: 16px; right: 16px; bottom: 16px; z-index: 1; font: 500 22px/1.1 "Instrument Sans"; }
.y2 .sw p { margin-top: 12px; font-size: 15px; line-height: 1.45; color: #dbe7e5; } .y2 .sw .cap { display: block; margin-top: 8px; color: #a8d1ca; }`,
    html: `<div class="ph y2"><div class="hd"><p class="cap">Your first visit, step by step</p><h2>Four steps at Smile Studio</h2></div>
  <ol class="sw">
    <li><div class="fr">${img("dentalRoom", "", 700, "&h=875", "A bright treatment room with a dental chair")}<b>01</b><h3>Consultation &amp; X-rays</h3></div><p>We look, take two low-dose X-rays and show you the plan.</p><span class="cap">45 minutes</span></li>
    <li><div class="fr">${img("xray", "", 700, "&h=875", "A dentist checking teeth with a mirror")}<b>02</b><h3>Cleaning</h3></div><p>A gentle scale and polish before any other work.</p><span class="cap">40 minutes</span></li>
    <li><div class="fr">${img("dentalRoom", "", 700, "&h=875&crop=focalpoint&fp-x=.8", "")}<b>03</b><h3>Treatment</h3></div><p>Fillings or a crown, in one or two visits.</p><span class="cap">1–2 visits</span></li>
  </ol>${cnt("01", "04")}</div>`,
  }),

  "serif-steps-photo": () => ({
    css: `.y3 { background: #f3eee4; color: #211d18; padding: 44px 20px 40px; }
.y3 .lb { color: #8a2d2d; } .y3 h2 { margin-top: 12px; font: 400 40px/1 "Instrument Serif"; }
.y3 .pic { margin: 24px -20px 0; width: calc(100% + 40px); max-width: none; aspect-ratio: 16 / 10; object-fit: cover; }
.y3 ol { margin-top: 8px; } .y3 li { display: grid; grid-template-columns: 34px 1fr; padding: 18px 0; border-bottom: 1px solid #d8cfbf; }
.y3 .no { color: #8a2d2d; padding-top: 6px; } .y3 h3 { font: 400 24px/1.1 "Instrument Serif"; } .y3 li p { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #5d554b; } .y3 li .cap { display: block; margin-top: 6px; color: #8a2d2d; }
.y3 .full { margin-top: 26px; background: #211d18; color: #f3eee4; }`,
    html: `<div class="ph y3"><p class="lb cap">How it works</p><h2>From first enquiry to hearing</h2>${img("library", "pic", 800, "&h=500", "Shelves of old leather-bound books")}
  <ol><li><span class="no cap">01</span><div><h3>Confidential enquiry</h3><p>Send a short outline. You'll hear back within a working day.</p><span class="cap">1 day</span></div></li>
  <li><span class="no cap">02</span><div><h3>Initial review</h3><p>A plain view of your options and the likely cost.</p><span class="cap">About a week</span></div></li>
  <li><span class="no cap">03</span><div><h3>Advice and representation</h3><p>Written advice, drafting, and every hearing.</p><span class="cap">As needed</span></div></li></ol>
  <span class="full">Send an enquiry</span></div>`,
  }),

  "stepper-line": () => ({
    css: `.y4 { background: #f5f1ea; color: #1d1812; padding: 44px 20px 40px; text-align: center; }
.y4 h2 { font: 400 34px/1.02 "Instrument Serif"; } .y4 .sb { margin-top: 8px; color: #6b6156; }
.y4 .pic { margin-top: 22px; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 6px; }
.y4 .nds { position: relative; display: flex; justify-content: space-between; margin-top: 22px; }
.y4 .nds::before { content: ""; position: absolute; left: 22px; right: 22px; top: 21px; height: 2px; background: #d4cabb; }
.y4 .nds button { position: relative; width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid #b9ad9b; background: #f5f1ea; color: #6b6156; font: 600 15px/1 "Instrument Sans"; }
.y4 .nds .dn { background: #1d1812; border-color: #1d1812; color: #f5f1ea; } .y4 .nds .on { background: #b4532a; border-color: #b4532a; color: #fff; box-shadow: 0 0 0 4px rgba(180,83,42,.2); }
.y4 h3 { margin-top: 22px; font: 600 20px/1.2 "Instrument Sans"; } .y4 .tx { margin-top: 8px; font-size: 16px; line-height: 1.45; } .y4 .mt { margin-top: 10px; color: #8a7f71; }`,
    html: `<div class="ph y4"><h2>How to brew it at home</h2><p class="sb">Four steps, about six minutes.</p>${img("pour", "pic", 700, "&h=875", "Hot water poured into a pour-over cone")}
  <div class="nds" role="tablist" aria-label="Steps"><button class="dn" type="button" role="tab" aria-selected="false" aria-label="Step 1: Heat">1</button><button class="on" type="button" role="tab" aria-selected="true" aria-label="Step 2: Grind">2</button><button type="button" role="tab" aria-selected="false" aria-label="Step 3: Bloom">3</button><button type="button" role="tab" aria-selected="false" aria-label="Step 4: Pour">4</button></div>
  <h3>Grind</h3><p class="tx">18 g, medium-fine, like coarse sand. Grind it just before you brew.</p><p class="mt cap">Step 2 of 4 · 30 seconds</p></div>`,
  }),

  "drawn-path": () => ({
    css: `.y5 { background: #f6efe4; color: #2b2118; padding: 44px 20px 40px; }
.y5 h2 { font: 700 32px/1.02 "Bricolage Grotesque"; letter-spacing: -.03em; } .y5 .sb { margin-top: 10px; color: #6d5f50; }
.y5 .wv { position: relative; margin-top: 28px; }
.y5 .wv svg.ln { position: absolute; left: 0; top: 0; height: 100%; width: 72px; }
.y5 .wv li { position: relative; display: grid; grid-template-columns: 72px 1fr; gap: 16px; padding-bottom: 30px; } .y5 .wv li:last-child { padding-bottom: 0; }
.y5 .sp { width: 72px; height: 72px; border-radius: 50%; background: #fffaf2; box-shadow: 0 0 0 2px #2b2118; display: grid; place-items: center; position: relative; }
.y5 h3 { font: 700 18px/1.2 "Bricolage Grotesque"; padding-top: 6px; } .y5 li p { margin-top: 6px; font-size: 15px; line-height: 1.45; color: #6d5f50; }
.y5 li .cap { display: inline-block; margin-top: 8px; padding: 5px 9px; border-radius: 999px; background: #f2d7c4; color: #9a3d16; font-size: 10px; }
.y5 .full { margin-top: 30px; background: #d4572a; color: #fff; }`,
    html: `<div class="ph y5"><h2>Our three-step process</h2><p class="sb">From the first visit to the sofa in your living room: about five weeks.</p>
  <div class="wv"><svg class="ln" viewBox="0 0 72 400" preserveAspectRatio="none" aria-hidden="true"><path d="M36 30 C 10 90 62 130 36 200 S 10 310 36 370" fill="none" stroke="#d4572a" stroke-width="2.5" stroke-dasharray="1 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
  <ol>
    <li><span class="sp">${spot("visit", 48)}</span><div><h3>Home visit &amp; 3D design</h3><p>We measure the room and show you the piece in 3D.</p><span class="cap">Week 1</span></div></li>
    <li><span class="sp">${spot("build", 48)}</span><div><h3>We build it</h3><p>Solid sheesham, by hand in our Chiniot workshop.</p><span class="cap">Weeks 2–4</span></div></li>
    <li><span class="sp">${spot("van", 48)}</span><div><h3>Delivery &amp; installation</h3><p>Two of us carry it in and take the packaging away.</p><span class="cap">Week 5</span></div></li>
  </ol></div><span class="full">Book a home visit</span></div>`,
  }),

  "centre-timeline": () => ({
    css: `.y6 { background: #fbfaf7; color: #17201c; padding: 44px 20px 40px; --rl: #e1e4de; }
.y6 h2 { font: 600 30px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .y6 .sb { margin-top: 8px; color: #5f6b65; }
.y6 .rail { margin-top: 28px; } .y6 .rail::after { content: ""; position: absolute; left: 17px; top: 18px; width: 2px; height: 46%; background: #1f6f5c; }
.y6 .dt { background: #fbfaf7; border: 2px solid #c7cdc6; color: #8a948e; z-index: 1; } .y6 .dt.on { background: #1f6f5c; border-color: #1f6f5c; color: #fff; }
.y6 h3 { font: 600 19px/1.2 "Instrument Sans"; padding-top: 6px; } .y6 li p { margin-top: 6px; font-size: 15px; line-height: 1.45; color: #5f6b65; } .y6 li .cap { display: block; margin-top: 6px; color: #1f6f5c; }
.y6 .ui { margin-top: 12px; padding: 14px; border-radius: 12px; background: #fff; box-shadow: 0 1px 0 #e6e8e3, 0 10px 24px -16px rgba(23,32,28,.3); font-size: 13px; }
.y6 .ui .fl { display: flex; justify-content: space-between; padding: 9px 10px; border: 1px solid #e1e4de; border-radius: 7px; margin-top: 6px; } .y6 .ui .fl span { color: #8a948e; }
.y6 .ui .big { font: 600 26px/1 "Instrument Sans"; margin-top: 6px; }`,
    html: `<div class="ph y6"><h2>Get paid in three steps</h2><p class="sb">About ten minutes to set up, then two days to your first payout.</p>
  <ol class="rail">
    <li><span class="dt on">1</span><h3>Create your account</h3><p>Your name, CNIC and phone number.</p><span class="cap">2 minutes</span><div class="ui" aria-hidden="true"><b>Create your account</b><div class="fl">Sana Iqbal<span>Name</span></div></div></li>
    <li><span class="dt on">2</span><h3>Connect your bank</h3><p>We check it with a Rs 1 test deposit.</p><span class="cap">5 minutes</span><div class="ui" aria-hidden="true"><b>Payout account</b><div class="fl">PK36 •••• 4471<span>${tick("#1f6f5c", 12)}</span></div></div></li>
    <li><span class="dt">3</span><h3>Send an invoice, get paid</h3><p>The money lands in two working days.</p><span class="cap">2 days</span><div class="ui" aria-hidden="true"><b>Payout sent · Tue</b><p class="big tn">Rs 184,500</p></div></li>
  </ol></div>`,
  }),

  "arc-steps": () => ({
    css: `.y7 { background: #f3e9e2; color: #2a1f1b; padding: 44px 20px 40px; --rl: #c9a99a; }
.y7 h2 { font: 400 38px/1 "Instrument Serif"; } .y7 .sb { margin-top: 10px; color: #7a6359; }
.y7 .ci { display: block; margin: 26px auto 28px; width: 240px; height: 240px; border-radius: 50%; object-fit: cover; object-position: 40% 30%; }
.y7 .dt { background: #a4583f; color: #fff; box-shadow: 0 0 0 5px #f3e9e2; }
.y7 h3 { font: 400 23px/1.1 "Instrument Serif"; padding-top: 6px; } .y7 li p { margin-top: 4px; font-size: 15px; line-height: 1.45; color: #7a6359; } .y7 li .cap { display: block; margin-top: 6px; color: #a4583f; }
.y7 .full { margin-top: 28px; background: #2a1f1b; color: #f3e9e2; }`,
    html: `<div class="ph y7"><h2>Your facial, in three steps</h2><p class="sb">About 75 minutes at our Gulberg studio.</p>${img("facial", "ci", 500, "&h=500", "A clay mask being brushed on")}
  <ol class="rail"><li><span class="dt">1</span><h3>Skin consultation</h3><p>We look under a lamp and ask what your skin has been doing.</p><span class="cap">15 min</span></li>
  <li><span class="dt">2</span><h3>Cleanse &amp; treat</h3><p>An enzyme peel and a mask chosen for you.</p><span class="cap">45 min</span></li>
  <li><span class="dt">3</span><h3>Your routine</h3><p>A written routine to take home.</p><span class="cap">15 min</span></li></ol><span class="full">Book a facial</span></div>`,
  }),

  "list-and-visual": () => ({
    css: `.y8 { background: #f7f6f2; color: #16181a; padding: 44px 20px 40px; }
.y8 h2 { font: 600 28px/1.08 "Instrument Sans"; letter-spacing: -.03em; }
.y8 li { margin-top: 30px; } .y8 li h3 { display: flex; gap: 10px; font: 600 19px/1.25 "Instrument Sans"; } .y8 li h3 span { font: 500 12px/2 "JetBrains Mono"; color: #2d6a4f; }
.y8 li p { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #5d5f5b; }
.y8 .vs { margin-top: 14px; aspect-ratio: 16 / 10; border-radius: 12px; background: #dfe9e0; display: grid; place-items: center; padding: 18px; }
.y8 .sc { width: 100%; border-radius: 9px; background: #fff; box-shadow: 0 12px 26px -16px rgba(22,24,26,.4); padding: 14px; font-size: 13px; }
.y8 .sc .bn { margin-top: 8px; padding: 9px 10px; border-radius: 7px; background: #eef6f0; color: #2d6a4f; display: flex; gap: 6px; align-items: center; font-weight: 500; }
.y8 .sc .rw { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f0eee8; } .y8 .sc .wr { color: #b5521f; font-weight: 500; }`,
    html: `<div class="ph y8"><h2>From sign-up to your first payroll, without the paperwork</h2><ol>
  <li><h3><span>01</span>Create your company account</h3><p>Your NTN and one admin. About two minutes.</p><div class="vs" aria-hidden="true"><div class="sc"><b>Company details</b><div class="rw"><span>NTN</span><span class="tn">4410922-7</span></div><div class="rw"><span>Admin</span><span>Rabia Khan</span></div></div></div></li>
  <li><h3><span>02</span>Add your team in one go</h3><p>Drop in your spreadsheet. We flag what's missing.</p><div class="vs" aria-hidden="true"><div class="sc"><b>Import your team</b><div class="bn">${tick("#2d6a4f", 13)} 38 of 40 matched</div><div class="rw"><span>Usman Ghani</span><span class="wr">CNIC missing</span></div></div></div></li>
  <li><h3><span>03</span>Approve the month's payroll</h3><p>One screen, one button, by the 28th.</p></li>
  <li><h3><span>04</span>Everyone is paid on the 1st</h3><p>Payslips go out by SMS and email.</p></li></ol></div>`,
  }),

  "screen-cards": () => ({
    css: `.y9 { background: #f3f4f6; color: #121826; padding: 44px 0 36px; }
.y9 .hd { padding: 0 20px; } .y9 h2 { font: 600 30px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .y9 .hd p { margin-top: 8px; color: #5b6475; }
.y9 .sw { margin-top: 22px; } .y9 li { background: #fff; border-radius: 14px; padding: 10px 10px 20px; }
.y9 .pnl { aspect-ratio: 4 / 3; border-radius: 9px; display: grid; place-items: center; }
.y9 .ui { width: 82%; padding: 14px; border-radius: 9px; background: #fff; box-shadow: 0 12px 26px -16px rgba(18,24,38,.4); font-size: 13px; }
.y9 .ui .fl { display: flex; justify-content: space-between; padding: 8px 10px; border: 1px solid #e3e6ec; border-radius: 6px; margin-top: 7px; } .y9 .ui .fl span { color: #8b93a3; }
.y9 .ui .bt { margin-top: 10px; height: 34px; border-radius: 6px; background: #121826; color: #fff; display: grid; place-items: center; font-weight: 600; }
.y9 .tx { padding: 16px 8px 0; } .y9 .tx .cap { color: #5b6475; } .y9 h3 { margin-top: 8px; font: 600 19px/1.2 "Instrument Sans"; } .y9 .tx p { margin-top: 6px; font-size: 15px; line-height: 1.45; color: #5b6475; }`,
    html: `<div class="ph y9"><div class="hd"><h2>Start investing in three steps</h2><p>Most people place their first order the same afternoon.</p></div>
  <ol class="sw">
    <li><div class="pnl" style="background:#e3ebfb"><div class="ui" aria-hidden="true"><b>Verify it's you</b><div class="fl tn">35202-•••-3<span>CNIC</span></div><div class="bt">Send code</div></div></div><div class="tx"><span class="cap">Step 1 · 4 min</span><h3>Open your account</h3><p>Your CNIC and a selfie, checked while you wait.</p></div></li>
    <li><div class="pnl" style="background:#e2f2e7"><div class="ui" aria-hidden="true"><b>Add money</b><div class="fl tn">Rs 25,000<span>Amount</span></div><div class="bt">Bank transfer</div></div></div><div class="tx"><span class="cap">Step 2 · 2 min</span><h3>Fund your wallet</h3><p>From any Pakistani bank, in seconds.</p></div></li>
    <li><div class="pnl" style="background:#fbeedd"><div class="ui" aria-hidden="true"><b>Buy · limit</b><div class="fl tn">Rs 212.50<span>Price</span></div><div class="bt">Place order</div></div></div><div class="tx"><span class="cap">Step 3 · 1 min</span><h3>Place your first order</h3><p>Pick a price and a quantity.</p></div></li>
  </ol>${cnt("1", "3")}</div>`,
  }),

  "changing-object": () => ({
    css: `.y10 { background: #13211c; color: #efe9dc; padding: 44px 0 36px; }
.y10 .hd { padding: 0 20px; } .y10 h2 { font: 400 36px/1 "Instrument Serif"; } .y10 .hd p { margin-top: 10px; color: #a9b5ad; }
.y10 .sw { margin-top: 24px; } .y10 .sw > * { width: 80%; }
.y10 li { border-radius: 12px; background: #1c2f28; border: 1px solid rgba(239,233,220,.14); overflow: hidden; }
.y10 .ob { aspect-ratio: 3 / 4; display: grid; place-items: center; position: relative; } .y10 .ob.pp { background: #ece4d3; }
.y10 .ob .cap { position: absolute; left: 14px; top: 14px; color: #a9b5ad; } .y10 .ob.pp .cap { color: #6b6255; }
.y10 .tx { padding: 16px 18px 20px; } .y10 h3 { font: 400 24px/1.05 "Instrument Serif"; } .y10 .tx p { margin-top: 6px; font-size: 14px; line-height: 1.45; color: #b7c2ba; } .y10 .tx .cap { display: block; margin-top: 8px; color: #d9b36a; }`,
    html: `<div class="ph y10"><div class="hd"><h2>Your ring, from sketch to your finger</h2><p>Three steps, about four weeks.</p></div>
  <ol class="sw">
    <li><div class="ob pp"><span class="cap">01</span>${ring("sketch", 200)}</div><div class="tx"><h3>Sketch &amp; approve</h3><p>We draw it with you, then send two versions.</p><span class="cap">Week 1</span></div></li>
    <li><div class="ob"><span class="cap">02</span>${ring("wax", 200)}</div><div class="tx"><h3>Carved, cast and set</h3><p>A wax model, cast in 18k gold, set by hand.</p><span class="cap">Weeks 2–3</span></div></li>
    <li><div class="ob"><span class="cap">03</span>${ring("gold", 200)}</div><div class="tx"><h3>Fitted &amp; delivered</h3><p>Sized on your finger, polished and boxed.</p><span class="cap">Week 4</span></div></li>
  </ol>${cnt("1", "3")}</div>`,
  }),

  "terminal-run": () => ({
    css: `.y11 { background: #111418; color: #e6e8eb; padding: 44px 20px 40px; }
.y11 h2 { font: 600 30px/1.05 "Instrument Sans"; letter-spacing: -.035em; } .y11 .sb { margin-top: 8px; color: #8e96a3; }
.y11 li { margin-top: 26px; } .y11 li .cap { color: #f0a35e; } .y11 h3 { margin-top: 6px; font: 600 18px/1.2 "Instrument Sans"; } .y11 li > p { margin-top: 4px; font-size: 15px; color: #8e96a3; }
.y11 .cb { position: relative; margin-top: 12px; border-radius: 10px; background: #0a0c0f; border: 1px solid #262b33; }
.y11 pre { margin: 0; padding: 14px 60px 14px 14px; overflow-x: auto; font: 400 14px/1.6 "JetBrains Mono"; white-space: pre; }
.y11 .pr, .y11 .dm { color: #6b7380; } .y11 .ok { color: #7bd88f; }
.y11 .cp { position: absolute; right: 6px; top: 6px; width: 44px; height: 44px; border-radius: 8px; border: 1px solid #2b3039; background: #16191e; color: #e6e8eb; display: grid; place-items: center; }`,
    html: `<div class="ph y11"><h2>From zero to deployed in about a minute.</h2><p class="sb">Three commands, any repo with a Dockerfile.</p><ol>
  <li><span class="cap">01</span><h3>Install the CLI</h3><p>One global package, no daemon.</p><div class="cb"><pre><code><span class="pr">$</span> npm i -g pipeyard
<span class="dm">added 1 package in 3s</span></code></pre><button class="cp" type="button" aria-label="Copy step 1 command"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="6" width="10" height="11" rx="2"/><path d="M4 13V4a1 1 0 011-1h8"/></svg></button></div></li>
  <li><span class="cap">02</span><h3>Link the repo</h3><p>It reads your Dockerfile.</p><div class="cb"><pre><code><span class="pr">$</span> pipeyard init
<span class="ok">✓</span> found Dockerfile</code></pre><button class="cp" type="button" aria-label="Copy step 2 command"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="6" width="10" height="11" rx="2"/><path d="M4 13V4a1 1 0 011-1h8"/></svg></button></div></li>
  <li><span class="cap">03</span><h3>Ship it</h3><p>Every push to main deploys again.</p><div class="cb"><pre><code><span class="pr">$</span> pipeyard deploy
<span class="ok">✓ live in 41s</span></code></pre><button class="cp" type="button" aria-label="Copy step 3 command"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="6" width="10" height="11" rx="2"/><path d="M4 13V4a1 1 0 011-1h8"/></svg></button></div></li></ol></div>`,
  }),

  "day-schedule": () => ({
    css: `.y12 { background: #1c1714; color: #f1e8dc; padding: 44px 20px 40px; --rl: rgba(241,232,220,.25); }
.y12 h2 { font: 400 38px/1 "Instrument Serif"; } .y12 .sb { margin-top: 10px; color: #b3a596; }
.y12 .rail { margin-top: 30px; padding-left: 0; } .y12 .rail::before { left: 92px; }
.y12 .rail > li { display: grid; grid-template-columns: 80px 1fr; gap: 26px; }
.y12 .t { font: 300 40px/1 "Instrument Sans"; letter-spacing: -.04em; text-align: right; } .y12 .t small { display: block; font-size: 12px; letter-spacing: .04em; color: #b3a596; margin-top: 4px; }
.y12 .rail > li::after { content: ""; position: absolute; left: 87px; top: 10px; width: 12px; height: 12px; border-radius: 50%; background: #1c1714; box-shadow: inset 0 0 0 2px #b3a596; }
.y12 .rail > li:nth-child(2)::after { background: #e8a25c; box-shadow: 0 0 0 4px rgba(232,162,92,.25); }
.y12 h3 { font: 600 18px/1.2 "Instrument Sans"; padding-top: 4px; } .y12 li p { margin-top: 6px; font-size: 15px; line-height: 1.45; color: #b3a596; }
.y12 .im { margin-top: 12px; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 4px; }`,
    html: `<div class="ph y12"><h2>Ten hours with you on the day</h2><p class="sb">What we shoot at a Lahore wedding, and when.</p>
  <ol class="rail">
    <li><time class="t tn" datetime="14:00">2:00<small>PM</small></time><div><h3>Getting ready</h3><p>The details, the dupatta, your family in the room.</p>${img("veil", "im", 600, "&h=375", "An embroidered veil, close up")}</div></li>
    <li><time class="t tn" datetime="16:30">4:30<small>PM</small></time><div><h3>Portraits, just you two</h3><p>Forty minutes before the guests arrive.</p>${img("bride", "im", 600, "&h=375&crop=focalpoint&fp-y=.3", "A bride in red")}</div></li>
    <li><time class="t tn" datetime="19:00">7:00<small>PM</small></time><div><h3>Baraat &amp; dinner</h3><p>The entry, the stage and the tables.</p></div></li>
    <li><time class="t tn" datetime="23:30">11:30<small>PM</small></time><div><h3>Rukhsati</h3><p>The goodbye, shot quietly with no flash.</p></div></li>
  </ol></div>`,
  }),

  "week-gantt": () => ({
    css: `.y13 { background: #d6f25c; color: #121212; padding: 44px 20px 40px; }
.y13 h2 { font: 600 34px/1 "Instrument Sans"; letter-spacing: -.045em; } .y13 .sb { margin-top: 8px; color: #3b4a10; }
.y13 ol { margin-top: 26px; border-top: 1px solid rgba(18,18,18,.2); }
.y13 li { padding: 16px 0; border-bottom: 1px solid rgba(18,18,18,.2); }
.y13 .tp { display: flex; justify-content: space-between; align-items: baseline; } .y13 .tp b { font-size: 17px; } .y13 .tp .cap { color: #3b4a10; }
.y13 li p { margin-top: 4px; font-size: 14px; line-height: 1.45; color: #2f3a0d; }
.y13 .sp { position: relative; height: 8px; margin-top: 10px; border-radius: 4px; background: rgba(18,18,18,.1); } .y13 .sp i { position: absolute; top: 0; bottom: 0; border-radius: 4px; background: #121212; } .y13 .sp i.you { background: transparent; border: 1.5px dashed #121212; }
.y13 .ho { margin-top: 18px; display: flex; align-items: center; gap: 10px; padding: 14px; border-radius: 8px; background: #ff5b2e; color: #fff; font-weight: 600; font-size: 15px; }`,
    html: `<div class="ph y13"><h2>Your website, live in eight weeks.</h2><p class="sb cap">Kaarkhana · web studio</p><ol>
  <li><div class="tp"><b>Analyse</b><span class="cap">Weeks 1–2</span></div><p>Interviews and a sitemap you sign off.</p><div class="sp" aria-hidden="true"><i style="left:0;width:25%"></i></div></li>
  <li><div class="tp"><b>Design</b><span class="cap">Weeks 2–5</span></div><p>Wireframes, then two design rounds.</p><div class="sp" aria-hidden="true"><i style="left:12.5%;width:50%"></i></div></li>
  <li><div class="tp"><b>Content · you</b><span class="cap">Weeks 4–6</span></div><p>Your final copy and photos, by the end of week 5.</p><div class="sp" aria-hidden="true"><i class="you" style="left:37.5%;width:37.5%"></i></div></li>
  <li><div class="tp"><b>Build</b><span class="cap">Weeks 5–7</span></div><p>A staging link to click through every page.</p><div class="sp" aria-hidden="true"><i style="left:50%;width:37.5%"></i></div></li>
  </ol><p class="ho">Week 8 · handover and a 60-minute training</p></div>`,
  }),

  "season-ribbon": () => ({
    css: `.y14 { background: #f4f1ea; color: #1f2420; padding: 44px 20px 40px; }
.y14 h2 { font: 400 36px/1.02 "Instrument Serif"; } .y14 .sb { margin-top: 8px; color: #6c7369; }
.y14 .pic { margin: 20px 0 10px; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 8px; }
.y14 .ac summary span { display: flex; align-items: center; gap: 10px; } .y14 .ac summary small { font: 500 12px/1 "JetBrains Mono"; color: #6c7369; }
.y14 .ac summary em { width: 12px; height: 12px; border-radius: 50%; flex: none; }
.y14 .ab ul { margin-top: 4px; color: #4b5249; } .y14 .ab li::before { content: "—  "; color: #b0466a; }
.y14 .full { margin-top: 24px; background: #1f2420; color: #fff; }`,
    html: `<div class="ph y14"><h2>The best months to come</h2><p class="sb cap">Hunza Heights · Karimabad</p>${img("ridge", "pic", 700, "&h=440", "Snowy peaks above a green valley")}
  ${acc(`<span><em style="background:#f5c9d6"></em>Apricot blossom <small>Mar–Apr</small></span>`, `<p>Mild days, cold nights, and a pink valley for about two weeks.</p><ul><li>Nights near 5°C</li><li>Book six weeks ahead</li></ul>`, true)}
  ${acc(`<span><em style="background:#b9dcc0"></em>High season <small>Jun–Sep</small></span>`, `<p>Warm days, every road open, and the guesthouse full. Book two months ahead.</p>`)}
  ${acc(`<span><em style="background:#f0cf8a"></em>Gold <small>Oct–Nov</small></span>`, `<p>Poplars turn yellow, the crowds leave, nights drop below zero.</p>`)}
  ${acc(`<span><em style="background:#dcdad4"></em>Closed <small>Dec–Feb</small></span>`, `<p>The roads are snowed in. We open again on 1 March.</p>`)}
  <span class="full">Check dates</span></div>`,
  }),

  "flow-chart": () => ({
    css: `.y15 { background: #f6f5f1; color: #15171c; padding: 44px 20px 40px; --rl: #3550c9; }
.y15 h2 { font: 600 28px/1.06 "Instrument Sans"; letter-spacing: -.03em; }
.y15 .rail { margin-top: 26px; } .y15 .dt { background: #3550c9; color: #fff; }
.y15 .bx { padding: 14px 16px; border-radius: 12px; background: #fff; box-shadow: 0 1px 0 #e3e1da, 0 10px 22px -16px rgba(21,23,28,.3); }
.y15 .bx .cap { color: #3550c9; font-size: 10px; } .y15 h3 { margin-top: 6px; font: 600 17px/1.2 "Instrument Sans"; } .y15 .bx p { margin-top: 4px; font-size: 14px; line-height: 1.45; color: #5c606b; }
.y15 .wh { display: inline-flex; margin-top: 8px; padding: 4px 9px; border-radius: 999px; background: #eef0f7; font-size: 12px; font-weight: 600; }
.y15 .br { margin: 12px 0 0 14px; padding: 12px 14px; border-left: 2px dashed #9aa0ac; font-size: 14px; line-height: 1.45; color: #5c606b; } .y15 .br b { color: #15171c; }`,
    html: `<div class="ph y15"><h2>What happens after you send the brief</h2>
  <ol class="rail">
    <li><span class="dt">1</span><div class="bx"><span class="cap">Trigger</span><h3>Your brief comes in</h3><p>Six questions about the deal.</p><span class="wh">You · 10 min</span></div></li>
    <li><span class="dt">2</span><div class="bx"><span class="cap">Step</span><h3>A lawyer drafts it</h3><p>A first draft in plain English.</p><span class="wh">Us · 2 days</span></div></li>
    <li><span class="dt">3</span><div class="bx"><span class="cap">Check</span><h3>You approve it</h3><p>Read it and say yes.</p></div><p class="br"><b>Want changes?</b> Comment in the draft and it comes back in about a day, then you approve again.</p></li>
    <li><span class="dt">4</span><div class="bx"><span class="cap">Step</span><h3>Signed &amp; filed</h3><p>E-signed and saved in your vault.</p><span class="wh">Us · same day</span></div></li>
  </ol></div>`,
  }),

  "blueprint-callouts": () => ({
    css: `.y16 { background: #1b3a69; color: #e8eef8; padding: 44px 20px 40px; background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); background-size: 28px 28px; }
.y16 h2 { font: 400 34px/1.02 "Instrument Serif"; }
.y16 .dw { position: relative; margin-top: 22px; aspect-ratio: 4 / 3; }
.y16 .dw svg { width: 100%; height: 100%; }
.y16 .pin { position: absolute; width: 28px; height: 28px; margin: -14px 0 0 -14px; border-radius: 50%; background: #ff8a3d; color: #1b3a69; display: grid; place-items: center; font-weight: 700; font-size: 13px; }
.y16 ol { margin-top: 18px; } .y16 li { display: grid; grid-template-columns: 40px 1fr; align-items: start; min-height: 44px; padding: 12px 0; border-top: 1px solid rgba(232,238,248,.18); }
.y16 .tg { width: 28px; height: 28px; border-radius: 50%; background: #ff8a3d; color: #1b3a69; display: grid; place-items: center; font-weight: 700; font-size: 13px; }
.y16 h3 { font: 600 17px/1.2 "Instrument Sans"; } .y16 li p { margin-top: 4px; font-size: 14px; line-height: 1.45; color: #b6c4dc; } .y16 li .cap { color: #ff8a3d; }`,
    html: `<div class="ph y16"><h2>From survey to keys, part by part</h2>
  <div class="dw"><svg viewBox="0 0 760 570" fill="none" stroke="#e8eef8" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M20 520 H 740"/><path d="M120 520 V 480 H 640 V 520" stroke="#ff8a3d" fill="rgba(255,138,61,.22)"/><path d="M140 480 V 220 M620 480 V 220 M140 350 H 620 M140 220 H 620" stroke="#ff8a3d"/><path d="M100 220 L 380 50 L 660 220"/><path d="M200 260 H 300 V 330 H 200 Z M460 260 H 580 V 330 H 460 Z M200 390 H 300 V 460 H 200 Z"/><path d="M440 480 V 390 H 520 V 480"/></svg>
  <span class="pin" style="left:88%;top:93%">1</span><span class="pin" style="left:14%;top:72%">2</span><span class="pin" style="left:60%;top:16%">3</span><span class="pin" style="left:62%;top:76%">4</span></div>
  <ol><li><span class="tg">1</span><div><h3>Survey &amp; soil test</h3><p>We map the plot and test the ground.</p><span class="cap">Week 1</span></div></li>
  <li><span class="tg">2</span><div><h3>Foundation &amp; frame</h3><p>Checked by our engineer at each pour.</p><span class="cap">Weeks 2–8</span></div></li>
  <li><span class="tg">3</span><div><h3>Roof, walls &amp; glazing</h3><p>Double glazing on the south side.</p><span class="cap">Weeks 9–16</span></div></li>
  <li><span class="tg">4</span><div><h3>Finishes &amp; handover</h3><p>A snag list closed before you move in.</p><span class="cap">Weeks 17–20</span></div></li></ol></div>`,
  }),

  "system-map": () => ({
    css: `.y17 { background: #f7f5ef; color: #1c1f17; padding: 44px 20px 40px; }
.y17 h2 { font: 600 28px/1.06 "Instrument Sans"; letter-spacing: -.03em; } .y17 .sb { margin-top: 8px; color: #65695e; }
.y17 .ch { margin-top: 24px; }
.y17 .pt { position: relative; padding: 16px 18px; border-radius: 12px; background: #fff; box-shadow: 0 1px 0 #e5e1d6; }
.y17 .pt.me { background: #1c1f17; color: #f7f5ef; } .y17 .pt .cap { color: #7f8576; } .y17 .pt.me .cap { color: #c9d98f; }
.y17 .pt b { display: block; margin-top: 6px; font: 600 21px/1.1 "Instrument Sans"; } .y17 .pt p { margin-top: 4px; font-size: 14px; color: #65695e; } .y17 .pt.me p { color: #c7c9bf; }
.y17 .pt img { position: absolute; right: 14px; top: 14px; width: 48px; height: 48px; border-radius: 8px; object-fit: cover; }
.y17 .ar { display: grid; grid-template-columns: 26px 1fr; gap: 12px; align-items: start; margin: 0 0 0 18px; padding: 14px 0 14px 18px; border-left: 2px solid #5d7a1f; font-size: 14px; line-height: 1.45; }
.y17 .ar i { width: 26px; height: 26px; margin-left: -32px; border-radius: 50%; background: #5d7a1f; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 12px; }
.y17 .ar b { display: block; } .y17 .ar span { color: #65695e; }`,
    html: `<div class="ph y17"><h2>Where your money goes, step by step</h2><p class="sb">One six-month crop cycle.</p>
  <div class="ch">
    <div class="pt me"><span class="cap">You</span><b>Rs 40,000</b><p>Funds one acre for one season.</p></div>
    <p class="ar"><i>1</i><span><b>Rs 40,000 to Zameen</b>Day 1 · held until sowing</span></p>
    <div class="pt"><span class="cap">Zameen</span><b>The platform</b><p>Buys inputs and sells the crop.</p></div>
    <p class="ar"><i>2</i><span><b>Seed, fertiliser, tractor</b>Week 1</span></p>
    <div class="pt">${img("wheat", "", 150, "&h=150")}<span class="cap">The farmer</span><b>Ghulam Rasool</b><p>Okara · 11 acres</p></div>
    <p class="ar"><i>3</i><span><b>Harvest sold</b>Month 5 · Okara grain market</span></p>
    <p class="ar" style="border-left-style:dashed"><i>4</i><span><b>Rs 43,600 back to you</b>Month 6 · your money plus 9%</span></p>
  </div></div>`,
  }),

  "photo-columns": () => ({
    css: `.y18 { background: #f3efe8; color: #221e19; padding: 44px 0 36px; }
.y18 .hd { padding: 0 20px; } .y18 h2 { font: 400 34px/1.02 "Instrument Serif"; } .y18 .hd .cap { display: block; margin-top: 8px; color: #7a6f62; }
.y18 .sw { margin-top: 22px; } .y18 .sw > * { width: 80%; }
.y18 .fr { position: relative; aspect-ratio: 4 / 5; border-radius: 4px; overflow: hidden; } .y18 .fr img { width: 100%; height: 100%; object-fit: cover; }
.y18 .fr b { position: absolute; left: 14px; top: 10px; font: 400 36px/1 "Instrument Serif"; color: #fff; text-shadow: 0 1px 12px rgba(0,0,0,.35); }
.y18 .d { display: block; margin-top: 12px; color: #9a5b2d; } .y18 h3 { margin-top: 6px; font: 600 18px/1.2 "Instrument Sans"; } .y18 li p { margin-top: 4px; font-size: 15px; line-height: 1.45; color: #6b6156; }`,
    html: `<div class="ph y18"><div class="hd"><h2>Your trip, from Islamabad to Hunza</h2><span class="cap">6 days · 5 nights</span></div>
  <ol class="sw">
    <li><div class="fr">${img("map", "", 600, "&h=750", "A map with a camera and notebook")}<b>01</b></div><span class="cap d">Two weeks before</span><h3>Plan the route with us</h3><p>Pace, food, and who gets carsick.</p></li>
    <li><div class="fr">${img("ridge", "", 600, "&h=750", "Snowy peaks above a valley")}<b>02</b></div><span class="cap d">Days 1–2</span><h3>Over the Babusar pass</h3><p>Stops at Naran and Chilas.</p></li>
    <li><div class="fr">${img("suite", "", 600, "&h=750", "A guest room with tall windows")}<b>03</b></div><span class="cap d">Day 3</span><h3>Your room in Karimabad</h3><p>Rakaposhi out of the window.</p></li>
    <li><div class="fr">${img("lake", "", 600, "&h=750", "A turquoise lake with a rowing boat")}<b>04</b></div><span class="cap d">Day 4</span><h3>A day on the water</h3><p>Back by four.</p></li>
  </ol>${cnt("1", "4")}</div>`,
  }),

  "illustrated-chapters": () => ({
    css: `.y19 { background: #f1ebdf; color: #2a2420; padding: 44px 0 36px; }
.y19 .hd { padding: 0 20px; } .y19 h2 { font: 400 34px/1.02 "Instrument Serif"; } .y19 .hd p { margin-top: 8px; color: #75695d; }
.y19 .sw { margin-top: 22px; } .y19 .sw > * { width: 80%; }
.y19 li { border: 1.5px solid #2a2420; border-radius: 120px 120px 6px 6px; padding: 40px 20px 20px; background: #f6f1e7; display: flex; flex-direction: column; }
.y19 .dr { display: grid; place-items: center; height: 170px; } .y19 .cap { color: #b3542e; margin-top: 12px; }
.y19 h3 { margin-top: 6px; font: 400 30px/1 "Instrument Serif"; } .y19 li p { margin-top: 8px; font-size: 14px; line-height: 1.45; color: #5f554b; }
.y19 .sg { margin-top: 14px; padding-top: 10px; border-top: 1px solid #cfc4b2; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; color: #75695d; }`,
    html: `<div class="ph y19"><div class="hd"><h2>Buying a home takes four chapters</h2><p>About ten weeks to the keys.</p></div>
  <ol class="sw">
    <li><div class="dr">${chapter("search", 190)}</div><span class="cap">Chapter 1</span><h3>The search</h3><p>Six to ten viewings from a list we cut down with you.</p><span class="sg">WEEKS 1–3</span></li>
    <li><div class="dr">${chapter("offer", 190)}</div><span class="cap">Chapter 2</span><h3>The offer</h3><p>We negotiate and check the title at the registry.</p><span class="sg">WEEKS 4–5</span></li>
    <li><div class="dr">${chapter("keys", 190)}</div><span class="cap">Chapter 3</span><h3>The handover</h3><p>Transfer at the registry and the keys in your hand.</p><span class="sg">WEEKS 6–9</span></li>
    <li><div class="dr">${chapter("home", 190)}</div><span class="cap">Chapter 4</span><h3>The first night</h3><p>Movers, a plumber and an electrician we trust.</p><span class="sg">WEEK 10</span></li>
  </ol>${cnt("1", "4")}</div>`,
  }),

  "pinned-notes": () => ({
    css: `.y20 { background: #2b2724; color: #f1ece4; padding: 44px 0 36px; }
.y20 .hd { padding: 0 20px; } .y20 h2 { font: 600 32px/1.02 "Instrument Sans"; letter-spacing: -.035em; } .y20 .hd p { margin-top: 8px; color: #b5aca0; }
.y20 .sw { margin-top: 30px; padding-top: 14px; padding-bottom: 10px; } .y20 .sw > * { width: 78%; }
.y20 .nt { position: relative; aspect-ratio: 1; padding: 26px 22px 18px; color: #2b2724; display: flex; flex-direction: column; box-shadow: 0 12px 22px -12px rgba(0,0,0,.6); }
.y20 .nt::before { content: ""; position: absolute; left: 50%; top: -12px; width: 90px; height: 26px; margin-left: -45px; background: rgba(240,232,214,.55); transform: rotate(-2deg); }
.y20 .nt b { font: 700 52px/.9 "Caveat"; } .y20 .nt p { margin-top: 8px; font: 500 26px/1.05 "Caveat"; } .y20 .nt .cap { margin-top: auto; font-size: 10px; color: rgba(43,39,36,.7); }`,
    html: `<div class="ph y20"><div class="hd"><h2>We tidied up the messy part.</h2><p>From your notes to a published article in about a week.</p></div>
  <ol class="sw">
    <li class="nt" style="background:#fff1a6;transform:rotate(-1.5deg)"><b>1</b><p>Send us your notes, voice memos, anything.</p><span class="cap">You · 10 minutes</span></li>
    <li class="nt" style="background:#ffd2dd;transform:rotate(1.5deg)"><b>2</b><p>We write the first version as a doc.</p><span class="cap">Us · 2 days</span></li>
    <li class="nt" style="background:#cfe6ff;transform:rotate(-1deg)"><b>3</b><p>You comment right in the doc.</p><span class="cap">Up to 3 rounds</span></li>
    <li class="nt" style="background:#d6f3c6;transform:rotate(1.5deg)"><b>4</b><p>It goes live on your blog.</p><span class="cap">Us · same day</span></li>
  </ol>${cnt("1", "4")}</div>`,
  }),

  "status-tracker": () => ({
    css: `.y21 { background: #eef0ec; color: #17201d; padding: 44px 20px 40px; }
.y21 h2 { font: 600 30px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .y21 .sb { margin-top: 8px; color: #5d6762; }
.y21 .tkr { margin-top: 22px; border-radius: 14px; background: #fff; overflow: hidden; }
.y21 .tkr .tp { padding: 14px 16px; border-bottom: 1px solid #eceeea; font-weight: 600; font-size: 14px; }
.y21 .rw { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 52px; padding: 0 16px; border-bottom: 1px solid #f2f3f0; font-size: 15px; font-weight: 600; }
.y21 .rw small { display: block; font-size: 12px; font-weight: 400; color: #7c8681; }
.y21 .ch { display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; }
.y21 .ch.d { background: #e3f2e8; color: #2f7d52; } .y21 .ch.n { background: #2f7d52; color: #fff; } .y21 .ch.x { color: #7c8681; box-shadow: inset 0 0 0 1px #c9cfcb; }
.y21 .on { background: #f3f7f1; box-shadow: inset 3px 0 0 #2f7d52; }
.y21 .oc { padding: 14px 16px 18px; background: #f3f7f1; border-bottom: 1px solid #e3e9e1; font-size: 14px; line-height: 1.45; }
.y21 .who { display: flex; align-items: center; gap: 10px; margin-top: 10px; } .y21 .who span { display: block; font-size: 12px; color: #7c8681; }
.y21 .full { margin-top: 22px; background: #17201d; color: #fff; }`,
    html: `<div class="ph y21"><h2>You'll always know where your application is.</h2><p class="sb">Every step has a date and a person's name.</p>
  <div class="tkr"><p class="tp">Application HF-20431</p><ol>
    <li class="rw"><span>Application<small>2 March</small></span><span class="ch d">${tick("#2f7d52", 11)} Done</span></li>
    <li class="rw"><span>Documents<small>4 March</small></span><span class="ch d">${tick("#2f7d52", 11)} Done</span></li>
    <li class="rw on" aria-current="step"><span>Valuation<small>Due 8 March</small></span><span class="ch n">In progress</span></li>
    <li class="oc">Surveyor visits <b>Friday 8 March, 11:00</b>, about 45 minutes. Someone needs to be at the house.<div class="who">${kface("surveyor", 36)}<div><b>Bilal Ahmed</b><span>Calls the day before</span></div></div></li>
    <li class="rw"><span>Approval<small>Around 15 March</small></span><span class="ch x">Next</span></li>
    <li class="rw"><span>Keys<small>End of March</small></span><span class="ch x">Next</span></li>
  </ol></div><span class="full">Check your eligibility</span></div>`,
  }),

  "setup-checklist": () => ({
    css: `.y22 { background: #eaeef9; color: #161a2b; padding: 44px 20px 40px; }
.y22 h2 { font: 600 28px/1.06 "Instrument Sans"; letter-spacing: -.035em; }
.y22 .cd { margin-top: 22px; border-radius: 14px; background: #fff; padding: 18px 16px; box-shadow: 0 20px 40px -28px rgba(22,26,43,.5); }
.y22 .tp { display: flex; justify-content: space-between; font-size: 16px; } .y22 .tp span { font-weight: 600; color: #3d5bd9; }
.y22 progress { appearance: none; -webkit-appearance: none; display: block; width: 100%; height: 8px; margin-top: 12px; border: 0; border-radius: 99px; background: #e5e8f3; overflow: hidden; }
.y22 progress::-webkit-progress-bar { background: #e5e8f3; } .y22 progress::-webkit-progress-value { background: #3d5bd9; } .y22 progress::-moz-progress-bar { background: #3d5bd9; }
.y22 .lf { margin-top: 8px; font-size: 12px; color: #7b819a; }
.y22 li { display: grid; grid-template-columns: 26px 1fr auto; gap: 10px; align-items: center; min-height: 52px; border-top: 1px solid #eef0f6; font-size: 15px; }
.y22 .ck { width: 22px; height: 22px; border-radius: 50%; border: 2px solid #c7cce0; display: grid; place-items: center; }
.y22 li.dn { color: #8a90a8; } .y22 li.dn .ck { background: #3d5bd9; border-color: #3d5bd9; } .y22 li small { font-size: 12px; color: #8a90a8; }
.y22 li.op { padding: 12px 0 14px; } .y22 li.op .ck { border-color: #3d5bd9; } .y22 li.op .ex { grid-column: 2 / 4; font-size: 13px; line-height: 1.45; color: #555d78; }
.y22 .bt { display: flex; align-items: center; justify-content: center; margin-top: 10px; height: 44px; border-radius: 8px; background: #3d5bd9; color: #fff; font-weight: 600; font-size: 15px; }`,
    html: `<div class="ph y22"><h2>Five things, about ten minutes, and you're sending invoices.</h2>
  <div class="cd"><div class="tp"><b>Getting started</b><span>2 of 5</span></div><progress value="2" max="5" aria-label="Setup progress">2 of 5</progress><p class="lf">About 8 minutes left</p><ul>
    <li class="dn"><span class="ck">${tick("#fff", 12)}</span><span>Create your account</span><small>1 min</small></li>
    <li class="dn"><span class="ck">${tick("#fff", 12)}</span><span>Add your logo</span><small>1 min</small></li>
    <li class="op"><span class="ck"></span><b>Connect your bank</b><small>3 min</small><div class="ex">So clients can pay by bank transfer or card.<span class="bt">Connect bank</span></div></li>
    <li><span class="ck"></span><span>Add your first client</span><small>2 min</small></li>
    <li><span class="ck"></span><span>Send your first invoice</span><small>2 min</small></li></ul></div></div>`,
  }),

  "step-table": () => ({
    css: `.y23 { background: #f4f2ed; color: #1d1b18; padding: 44px 20px 40px; }
.y23 h2 { font: 600 28px/1.06 "Instrument Sans"; letter-spacing: -.035em; } .y23 .sb { margin-top: 8px; color: #6f685d; } .y23 .sb b { color: #1d1b18; }
.y23 .ls { margin-top: 20px; border-top: 2px solid #1d1b18; }
.y23 .ac summary span { display: flex; gap: 12px; align-items: baseline; } .y23 .ac summary small { font: 500 11px/1 "JetBrains Mono"; color: #6f685d; } .y23 .ac summary em { margin-left: auto; font-style: normal; font-weight: 500; color: #6f685d; font-size: 14px; }
.y23 .ab dl { margin: 0; display: grid; gap: 8px; } .y23 .ab dt { font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; color: #6f685d; } .y23 .ab dd { margin: 2px 0 0; }
.y23 .ab .you { padding: 10px 12px; border-radius: 6px; background: #efe2c4; } .y23 .ab .you dt { color: #7a5713; }
.y23 .tt { display: flex; justify-content: space-between; padding-top: 16px; font-weight: 600; }`,
    html: `<div class="ph y23"><h2>How we rebuild your car, step by step</h2><p class="sb"><b>About 9 working days</b> · Rawal Motor Works</p>
  <div class="ls">
    ${acc(`<span><small>1</small>Book a slot</span><em>5 min</em>`, `<dl><div><dt>WE DO</dt><dd>Call you back the same day to confirm.</dd></div><div class="you"><dt>YOU DO</dt><dd>Pick a day that suits you.</dd></div></dl>`, true)}
    ${acc(`<span><small>2</small>Diagnosis</span><em>1 day</em>`, `<dl><div><dt>WE DO</dt><dd>A full check with a photo of every fault.</dd></div><div class="you"><dt>YOU DO</dt><dd>Approve the written quote.</dd></div></dl>`)}
    ${acc(`<span><small>3</small>Repair</span><em>5 days</em>`, `<dl><div><dt>WE DO</dt><dd>Genuine parts, one mechanic start to finish.</dd></div><div class="you"><dt>YOU DO</dt><dd>Nothing; we send a photo each evening.</dd></div></dl>`)}
    ${acc(`<span><small>4</small>Paint &amp; polish</span><em>2 days</em>`, `<dl><div><dt>WE DO</dt><dd>Colour matched in our booth.</dd></div></dl>`)}
    ${acc(`<span><small>5</small>Handover</span><em>1 hour</em>`, `<dl><div><dt>WE DO</dt><dd>Wash, a 20 km road test and a printed report.</dd></div><div class="you"><dt>YOU DO</dt><dd>Collect it.</dd></div></dl>`)}
  </div><p class="tt"><span>Total</span><span>~9 days · two decisions</span></p></div>`,
  }),
};
