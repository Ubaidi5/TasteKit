// Phone renders of every features recipe for the Features Lab: each section rebuilt for a 375px screen from its
// `mobile` plan, in normal flow like real phone CSS (sits inside the hero lab's .ph frame, PHONE_CSS).
// Accordions are real <details>, swipe rows really scroll, so the lab's phone view can be tried by hand.
import { XPHOTO, icon, ornament, botanical } from "./features-renders.mjs";

const img = (k, cls = "", w = 700, alt = "") => `<img class="${cls}" src="${XPHOTO(k, w)}" alt="${alt}" loading="lazy" decoding="async">`;
const acc = (head, body, open = false) => `<details class="acc"${open ? " open" : ""}><summary>${head}<i aria-hidden="true"></i></summary><div class="ab">${body}</div></details>`;

export const FEAT_PHONE_CSS = `
.ph h2, .ph h3, .ph ul, .ph ol { margin: 0; padding: 0; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .ico { display: block; flex: none; }
.ph .acc { border-bottom: 1px solid var(--line, rgba(0, 0, 0, .14)); }
.ph .acc summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 56px; font-weight: 600; font-size: 17px; }
.ph .acc summary::-webkit-details-marker { display: none; }
.ph .acc summary i { flex: none; width: 12px; height: 12px; position: relative; }
.ph .acc summary i::before, .ph .acc summary i::after { content: ""; position: absolute; left: 0; right: 0; top: 5px; height: 1.5px; background: currentColor; }
.ph .acc summary i::after { transform: rotate(90deg); transition: transform .2s; } .ph .acc[open] summary i::after { transform: rotate(0); }
.ph .acc .ab { padding-bottom: 18px; }
.ph .cnt { padding: 12px 20px 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; opacity: .6; }
.ph .ph-img { display: block; width: 100%; object-fit: cover; }
`;

export const PHONES = {
  "bento-proof-tiles": () => ({
    css: `.y1 { background: #eef0f3; color: #0f1a2c; padding: 40px 16px 32px; }
.y1 h2 { padding: 0 4px; font: 500 30px/1.1 "Instrument Sans"; letter-spacing: -.03em; } .y1 h2 span { display: block; color: #8790a0; }
.y1 .g { margin-top: 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.y1 .t { grid-column: span 2; background: #fff; border: 1px solid #e1e4ea; border-radius: 18px; padding: 20px; }
.y1 .t b { display: block; font: 600 17px/1.2 "Instrument Sans"; } .y1 .t span { display: block; margin-top: 6px; font-size: 14px; color: #6b7486; }
.y1 .big { font: 500 60px/1 "Instrument Sans"; letter-spacing: -.05em; margin-bottom: 14px; } .y1 .big small { font-size: 20px; margin-left: 4px; }
.y1 .dk { background: #0f1a2c; color: #fff; border: 0; } .y1 .dk span { color: #9aa6bb; }
.y1 .cd { height: 120px; border-radius: 14px; background: linear-gradient(135deg, #3a6df0, #172b66); padding: 16px; display: grid; align-content: space-between; margin-bottom: 16px; font: 600 14px/1 "Instrument Sans"; }
.y1 .cd i { font: 500 14px/1 "JetBrains Mono"; font-style: normal; letter-spacing: .1em; }
.y1 .ch { height: 90px; margin: -4px -20px 12px; }
.y1 .sm { grid-column: span 1; min-height: 150px; display: grid; align-content: end; }`,
    html: `<div class="ph y1">
  <h2>Send an invoice today, see the money by Friday.<span>Invoices, payouts and cards in one place.</span></h2>
  <div class="g">
    <div class="t"><p class="big">4.2<small>days</small></p><b>Average time to get paid</b><span>With a pay link on every invoice. Down from 31 days.</span></div>
    <div class="t dk"><div class="cd">Ledgerly · Business<i>•••• 4821</i></div><b>Cards with their own limits</b><span>Per card, per merchant and per day.</span></div>
    <div class="t"><div class="ch"><svg viewBox="0 0 320 90" preserveAspectRatio="none" style="width:100%;height:100%"><path d="M0 76 C40 70 70 74 100 62 S160 52 200 44 260 36 320 14" fill="none" stroke="#3a6df0" stroke-width="2.5"/></svg></div><b>See cash 90 days ahead</b><span>Payroll, tax and open invoices, day by day.</span></div>
    <div class="t sm"><b>30 currencies</b><span>At the mid-market rate.</span></div>
    <div class="t sm"><b>Syncs with your books</b><span>QuickBooks, Xero, Zoho.</span></div>
  </div>
</div>`,
  }),
  "bento-colour-blocks": () => ({
    css: `.y2 { background: #fffaf2; color: #1d1a33; padding: 36px 16px 28px; }
.y2 h2 { padding: 0 4px 20px; font: 800 30px/1.02 "Bricolage Grotesque"; letter-spacing: -.03em; }
.y2 .t { position: relative; overflow: hidden; border-radius: 22px; padding: 24px; min-height: 210px; margin-bottom: 10px; }
.y2 .t b { display: block; font: 800 28px/1.02 "Bricolage Grotesque"; letter-spacing: -.03em; } .y2 .t span { display: block; margin-top: 10px; max-width: 200px; font-size: 15px; color: #4a4566; }
.y2 .t svg { position: absolute; right: 14px; bottom: 12px; width: 40%; }`,
    html: `<div class="ph y2">
  <h2>Lessons for Class 1 to 8</h2>
  <div class="t" style="background:#e5dcff;min-height:250px"><b>Five-minute lessons</b><span>Short enough for the school run.</span><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="88" fill="#fff" stroke="#1d1a33" stroke-width="6"/><path d="M110 110V52M110 110l40 24" stroke="#1d1a33" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="110" r="10" fill="#7b5cff"/></svg></div>
  <div class="t" style="background:#d4f0dc"><b>Works offline</b><span>A week of lessons, downloaded on Wi-Fi.</span><svg viewBox="0 0 260 120"><rect x="60" y="28" width="140" height="60" rx="16" fill="#ffd166" stroke="#1d1a33" stroke-width="6"/><circle cx="92" cy="96" r="16" fill="#fff" stroke="#1d1a33" stroke-width="6"/><circle cx="170" cy="96" r="16" fill="#fff" stroke="#1d1a33" stroke-width="6"/></svg></div>
  <div class="t" style="background:#ffd9e2"><b>Streaks</b><span>A star for every day in a row.</span><svg viewBox="0 0 120 120"><path transform="translate(10 10) scale(.85)" d="M60 8l14 30 32 4-24 22 6 32-28-16-28 16 6-32L14 42l32-4z" fill="#ffb703" stroke="#1d1a33" stroke-width="6" stroke-linejoin="round"/></svg></div>
  <div class="t" style="background:#dceaff"><b>A tutor on call</b><span>A real teacher answers within 10 minutes, 4 to 9 pm.</span></div>
</div>`,
  }),
  "bento-photo-mosaic": () => ({
    css: `.y3 { background: #f7f6f0; color: #1f2a1c; padding: 40px 16px 32px; }
.y3 h2 { padding: 0 4px; font: 500 34px/1.04 "Instrument Sans"; letter-spacing: -.03em; }
.y3 .note { padding: 12px 4px 0; font-size: 15px; color: #5d6758; }
.y3 .w { position: relative; margin-top: 22px; height: 240px; border-radius: 16px; overflow: hidden; }
.y3 .w img, .y3 .sq img { width: 100%; height: 100%; object-fit: cover; }
.y3 .w::after, .y3 .sq::after { content: ""; position: absolute; inset: 35% 0 0; background: linear-gradient(transparent, rgba(12, 18, 10, .75)); }
.y3 .w p, .y3 .sq p { position: absolute; z-index: 1; left: 16px; right: 16px; bottom: 14px; color: #fff; font: 600 18px/1.2 "Instrument Sans"; }
.y3 .g { margin-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.y3 .sq { position: relative; aspect-ratio: 1; border-radius: 14px; overflow: hidden; } .y3 .sq p { font-size: 15px; }
.y3 .ln { margin-top: 18px; } .y3 .ln span { display: flex; justify-content: space-between; align-items: center; min-height: 48px; border-top: 1px solid #dfe1d6; font-size: 16px; padding: 0 4px; }`,
    html: `<div class="ph y3">
  <h2>Treatments, tea and a warm pool</h2>
  <p class="note">A cedar-panelled spa on MM Alam Road, eight treatment rooms and a tea bar that never closes.</p>
  <div class="w">${img("villaPool", "", 800)}<p>Book a slow Sunday: massage, steam, lunch by the pool.</p></div>
  <div class="g"><div class="sq">${img("massage", "", 400)}<p>Cedar oil massage</p></div><div class="sq">${img("facial", "", 400)}<p>Clay facial</p></div></div>
  <div class="ln"><span>Tea bar menu<i>→</i></span><span>Saturday workshops<i>→</i></span><span>Gift sets<i>→</i></span></div>
</div>`,
  }),
  "artifact-cards": () => ({
    css: `.y4 { background: #f3f0ea; color: #1b1a17; padding: 40px 0 30px; }
.y4 h2 { padding: 0 20px; font: 500 30px/1.1 "Instrument Sans"; letter-spacing: -.03em; } .y4 .sub { padding: 10px 20px 22px; font-size: 15px; color: #6f6a60; }
.y4 .c { width: 84%; background: #faf9f6; border: 1px solid #e6e1d7; border-radius: 20px; padding: 20px; display: grid; gap: 16px; }
.y4 .hd { display: flex; align-items: center; gap: 10px; font: 600 19px/1.15 "Instrument Sans"; } .y4 .hd i { width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; color: #fff; }
.y4 .art { border: 1px solid #ebe6dc; border-radius: 12px; background: #fff; padding: 12px; font-size: 13px; }
.y4 .art div { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f0ebe1; }
.y4 .art em { font-style: normal; color: #23804a; font-weight: 600; } .y4 .art .bad { color: #b2412a; }
.y4 .c p { font-size: 15px; line-height: 1.5; color: #5a554b; }`,
    html: `<div class="ph y4">
  <h2>Catch it before the regulator does.</h2>
  <p class="sub">Clearwell reads every ad, campaign and review your team ships.</p>
  <div class="swipe">
    <div class="c"><p class="hd"><i style="background:#c2417a">${icon("clock", 16)}</i>No pulled campaigns</p><div class="art"><div><span>Ramadan · Meta</span><em>Cleared</em></div><div class="bad"><span>Eid sale · TikTok</span><span>2 claims</span></div><div><span>Winter · Daraz</span><em>Cleared</em></div></div><p>Checked against each platform's ad policy two weeks before launch.</p></div>
    <div class="c"><p class="hd"><i style="background:#e8743b">${icon("shield", 16)}</i>Fewer fines</p><div class="art"><svg viewBox="0 0 300 110" style="width:100%;height:110px"><path d="M0 14 C60 18 90 24 120 50 S190 92 300 100" fill="none" stroke="#d9553b" stroke-width="2.5"/><path d="M0 24 C70 30 110 60 150 76 S240 100 300 106" fill="none" stroke="#2f9d62" stroke-width="2.5" stroke-dasharray="5 5"/></svg></div><p>Risky claims are flagged with the SECP rule they break.</p></div>
    <div class="c"><p class="hd"><i style="background:#6a52d8">${icon("star", 16)}</i>Calmer reviews</p><div class="art"><div><span>Hina R. ★★★★☆</span><span>replied</span></div><div class="bad"><span>Owais K. ★★☆☆☆</span><span>needs reply</span></div></div><p>Angry reviews reach a person within an hour, with a draft reply.</p></div>
  </div>
  <p class="cnt">1 / 3 · swipe</p>
</div>`,
  }),
  "visual-band-captions": () => ({
    css: `.y5 { background: #0c0d10; color: #eef0f5; padding: 40px 20px 32px; }
.y5 h2 { font: 400 30px/1.08 "Instrument Sans"; letter-spacing: -.03em; } .y5 .lede { margin-top: 14px; font-size: 15px; line-height: 1.55; color: #9aa0ad; }
.y5 .band { margin: 24px -20px; height: 190px; background-image: radial-gradient(#23262e 1px, transparent 1px); background-size: 18px 18px; border-top: 1px solid #23262e; border-bottom: 1px solid #23262e; }
.y5 .band svg { width: 100%; height: 100%; }
.y5 .cp { padding: 18px 0; border-top: 1px solid #2a2d35; } .y5 .cp:first-of-type { border-top: 0; }
.y5 .cp b { display: block; font: 600 16px/1.2 "Instrument Sans"; } .y5 .cp span { display: block; margin-top: 8px; font-size: 14px; line-height: 1.55; color: #8b92a0; }`,
    html: `<div class="ph y5">
  <h2>Turning voice notes into structured data.</h2>
  <p class="lede">Murmur takes noisy, mixed Urdu and English audio and returns clean text, speakers and timestamps.</p>
  <div class="band"><svg viewBox="0 0 375 190" aria-hidden="true"><rect x="-60" y="40" width="500" height="110" rx="55" fill="#2b4cff"/><circle cx="188" cy="95" r="70" fill="#0c0d10"/>${[56, 40, 24].map((r) => `<circle cx="188" cy="95" r="${r}" fill="none" stroke="#2a2d35" stroke-width="2"/>`).join("")}<circle cx="188" cy="95" r="9" fill="#2b4cff"/></svg></div>
  <div class="cp"><b>Noise removal in real time</b><span>Traffic, fans and generators stripped in under 300ms.</span></div>
  <div class="cp"><b>A label for every voice</b><span>Up to 8 speakers told apart, even when they overlap.</span></div>
  <div class="cp"><b>Search the whole archive</b><span>A 2-hour call opens at the right second.</span></div>
</div>`,
  }),
  "accordion-visual": () => ({
    css: `.y6 { background: #fbfbfa; color: #14181d; padding: 40px 20px 30px; --line: #e3e5e8; }
.y6 h2 { padding-bottom: 14px; font: 500 32px/1 "Instrument Sans"; letter-spacing: -.03em; }
.y6 .acc summary { color: #737a85; } .y6 .acc[open] summary { color: #14181d; }
.y6 .ab p { font-size: 15px; line-height: 1.5; color: #5d6470; }
.y6 .vis { position: relative; margin-top: 14px; height: 280px; border-radius: 18px; overflow: hidden; } .y6 .vis img { width: 100%; height: 100%; object-fit: cover; }
.y6 .ui { position: absolute; left: 14px; right: 14px; bottom: 14px; background: rgba(255, 255, 255, .9); border-radius: 14px; padding: 8px; display: grid; gap: 6px; font-size: 13px; }
.y6 .ui div { display: flex; justify-content: space-between; background: #fff; border-radius: 9px; padding: 9px 10px; } .y6 .ui b { font-weight: 600; }`,
    html: `<div class="ph y6">
  <h2>Core features</h2>
  ${acc("Spending by shop", `<p>Every card payment grouped by shop, with the five that grew fastest.</p><div class="vis">${img("payPhone", "", 700)}<div class="ui"><div><span>Groceries</span><b>PKR 41,200</b></div><div><span>Fuel</span><b>PKR 18,600</b></div></div></div>`, true)}
  ${acc("Wallet sync with JazzCash", `<p>Wallet payments land in the same list as your card.</p>`)}
  ${acc("Save-up rules", `<p>Round up every payment and move the change to savings.</p>`)}
  ${acc("Bill reminders three days early", `<p>Electricity, gas and school fees, before the due date.</p>`)}
</div>`,
  }),
  "index-preview": () => ({
    css: `.y7 { background: #f6f5f2; color: #141414; padding: 40px 20px 30px; --line: #dedbd4; }
.y7 h2 { font: 500 32px/1.05 "Instrument Sans"; letter-spacing: -.035em; } .y7 .mono { display: block; margin: 24px 0 6px; color: #8a877f; }
.y7 .acc summary { font: 500 24px/1 "Instrument Sans"; letter-spacing: -.02em; color: #b9b6ae; } .y7 .acc[open] summary { color: #141414; }
.y7 .ab img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 12px; } .y7 .ab p { margin-top: 12px; font-size: 15px; color: #55534d; } .y7 .tl { color: #d8452b; }`,
    html: `<div class="ph y7">
  <h2>Dentistry built on the right equipment.</h2>
  <span class="mono">Technology</span>
  ${acc("Digital X-ray", `${img("xray", "", 700, "A dentist reading a digital X-ray")}<p>90% less radiation than film, and the image is on screen in four seconds.</p><span class="tl">How it works</span>`, true)}
  ${acc("Intra-oral camera", `<p>You see what the dentist sees, on the screen above the chair.</p>`)}
  ${acc("Soft-tissue laser", `<p>Gum treatment with no stitches.</p>`)}
  ${acc("Same-day crowns", `<p>Milled in the clinic while you wait.</p>`)}
</div>`,
  }),
  "tabbed-photo-panel": () => ({
    css: `.y8 { background: #120d0b; color: #fff; padding-bottom: 24px; }
.y8 .top { position: relative; } .y8 .top img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }
.y8 .top::after { content: ""; position: absolute; inset: 0 0 50%; background: linear-gradient(rgba(14, 9, 7, .8), transparent); }
.y8 h2 { position: absolute; z-index: 1; left: 20px; right: 20px; top: 28px; font: 300 32px/1.06 "Instrument Sans"; letter-spacing: -.03em; }
.y8 .tabs { margin: -64px 16px 0; position: relative; display: grid; gap: 8px; }
.y8 .tb { background: rgba(255, 255, 255, .12); backdrop-filter: blur(14px); border: 1px solid rgba(255, 255, 255, .18); border-radius: 14px; padding: 0 18px; --line: transparent; }
.y8 .tb summary { font: 400 24px/1 "Instrument Serif"; font-weight: 400; }
.y8 .tb[open] { background: #fbf7f2; color: #241a16; border: 0; } .y8 .tb p { font-size: 15px; line-height: 1.55; color: #5e5049; }
.y8 .pb { margin-top: 16px; background: #241a16; color: #fff; }`,
    html: `<div class="ph y8">
  <div class="top">${img("meditate", "", 800)}<h2>Hormone care built around your stage.</h2></div>
  <div class="tabs">
    <details class="acc tb" open><summary>Perimenopause<i aria-hidden="true"></i></summary><div class="ab"><p>Log hot flushes, sleep and mood in ten seconds a day; a gynaecologist reviews it with you after four weeks.</p><span class="pb">Start a free month</span></div></details>
    <details class="acc tb"><summary>Pregnancy<i aria-hidden="true"></i></summary><div class="ab"><p>Week-by-week checks with the same doctor.</p></div></details>
    <details class="acc tb"><summary>Cycle<i aria-hidden="true"></i></summary><div class="ab"><p>Track your cycle and what changes with it.</p></div></details>
  </div>
</div>`,
  }),
  "sticky-copy-photos": () => ({
    css: `.y9 { background: #fdfcfa; color: #121212; padding: 36px 20px 28px; }
.y9 .f + .f { margin-top: 48px; }
.y9 .pic { position: relative; aspect-ratio: 4 / 5; border-radius: 22px; overflow: hidden; } .y9 .pic img { width: 100%; height: 100%; object-fit: cover; }
.y9 .chip { position: absolute; left: 14px; right: 14px; bottom: 14px; display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: #fff; border-radius: 12px; font-size: 13px; }
.y9 .chip i { width: 30px; height: 30px; border-radius: 50%; background: #127a4a; color: #fff; display: grid; place-items: center; font-style: normal; } .y9 .chip em { margin-left: auto; font-style: normal; font-weight: 600; }
.y9 h2 { margin-top: 20px; font: 800 28px/1.02 "Archivo"; text-transform: uppercase; } .y9 p { margin-top: 12px; font-size: 15px; line-height: 1.55; color: #55545a; }`,
    html: `<div class="ph y9">
  <div class="f"><div class="pic">${img("payPhone", "", 700)}<div class="chip"><i>✓</i><span><b>Paid in Lisbon</b><br>today 10:41</span><em>€4.20</em></div></div><h2>Spend abroad in rupees</h2><p>Pay in euros, lira or dirhams straight from your rupee balance at the rate you saw this morning.</p></div>
  <div class="f"><div class="pic">${img("beach", "", 700)}</div><h2>Freeze a card from anywhere</h2><p>Freeze a card from the beach; unfreeze it at the airport.</p></div>
</div>`,
  }),
  "sticky-device-steps": () => ({
    css: `.y10 { background: #f7f7f4; color: #101114; padding: 40px 20px 30px; }
.y10 h2 { font: 500 34px/1 "Instrument Sans"; letter-spacing: -.04em; } .y10 .ln { margin-top: 12px; font-size: 15px; color: #5d5e66; }
.y10 .fr { width: 70%; margin: 24px auto 0; border-radius: 34px; background: #101114; padding: 9px; }
.y10 .scr { border-radius: 26px; background: #fff; padding: 30px 14px 14px; }
.y10 .amt { padding: 18px 0; border-radius: 14px; background: #f3f2f7; text-align: center; font: 600 32px/1 "Instrument Sans"; } .y10 .amt small { display: block; margin-top: 6px; font: 400 12px/1 "Instrument Sans"; color: #82828c; }
.y10 .cont { margin-top: 14px; height: 44px; border-radius: 12px; background: #4b2fd9; color: #fff; display: grid; place-items: center; font-weight: 600; font-size: 14px; }
.y10 .pic { margin-top: 18px; height: 200px; border-radius: 18px; overflow: hidden; } .y10 .pic img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
.y10 .nx { margin-top: 44px; font: 500 28px/1.05 "Instrument Sans"; letter-spacing: -.03em; color: #9a9aa2; }`,
    html: `<div class="ph y10">
  <h2>Fund it in any currency.</h2>
  <p class="ln">Top up from a dollar salary or a dirham transfer; it lands in rupees.</p>
  <div class="fr"><div class="scr"><p class="amt">$100.00<small>≈ PKR 27,880</small></p><span class="cont">Continue</span></div></div>
  <div class="pic">${img("window", "", 700)}</div>
  <p class="nx">02 · Split a bill in one tap.</p>
</div>`,
  }),
  "card-shuffle": () => ({
    css: `.y11 { background: #f7f2ea; color: #1b1714; padding: 36px 0 28px; }
.y11 .mono { display: block; padding: 0 20px 18px; color: #6d655c; }
.y11 .c { width: 84%; border-radius: 18px; overflow: hidden; background: #fff; }
.y11 .c img { width: 100%; height: 200px; object-fit: cover; } .y11 .c div { padding: 18px; }
.y11 .c em { font: 500 22px/1 "Instrument Sans"; font-style: normal; color: #e8622c; } .y11 .c h3 { margin-top: 8px; font: 800 28px/.96 "Archivo"; text-transform: uppercase; }
.y11 .c p { margin-top: 10px; font-size: 14px; line-height: 1.5; color: #5e564d; } .y11 .tl { font-size: 14px; }`,
    html: `<div class="ph y11">
  <span class="mono">Our services</span>
  <div class="swipe">
    <div class="c">${img("swatches", "", 600)}<div><em>01</em><h3>Brand identity</h3><p>Marks, type and colour that still look right in ten years.</p><span class="tl">Learn more</span></div></div>
    <div class="c">${img("sketch", "", 600)}<div><em>02</em><h3>Websites</h3><p>Designed and built by the same two people.</p><span class="tl">Learn more</span></div></div>
    <div class="c">${img("tablet", "", 600)}<div><em>03</em><h3>Packaging</h3><p>Boxes and labels, sent to print by us.</p><span class="tl">Learn more</span></div></div>
  </div>
  <p class="cnt">1 / 4 · swipe</p>
</div>`,
  }),
  "big-numeral-tiles": () => ({
    css: `.y12 { background: radial-gradient(ellipse 90% 50% at 50% 0%, #e9f7d8, #c3e5a6); color: #10230c; padding: 40px 16px 30px; }
.y12 h2 { text-align: center; font: 600 28px/1.08 "Instrument Sans"; letter-spacing: -.03em; } .y12 .sub { padding: 10px 8px 20px; text-align: center; font-size: 15px; color: #3f5a35; }
.y12 .t { display: grid; grid-template-columns: 80px 1fr; align-items: center; min-height: 128px; padding: 14px 16px 14px 0; border-radius: 14px; background: #0f1a0d; color: #fff; margin-bottom: 8px; overflow: hidden; }
.y12 .n { font: 900 110px/.8 "Archivo"; font-stretch: 80%; text-align: center; color: #9fdc74; }
.y12 b { display: block; font: 600 17px/1.2 "Instrument Sans"; } .y12 span { display: block; margin-top: 6px; font-size: 13px; color: #a9b8a2; }`,
    html: `<div class="ph y12">
  <h2>Why it beats typing out a voice note yourself.</h2>
  <p class="sub">Forward a voice note to Likho; the text is back before you finish your chai.</p>
  <div class="t"><span class="n">1</span><div><b>Accurate in Urdu and English</b><span>Including both in one sentence.</span></div></div>
  <div class="t"><span class="n">2</span><div><b>A summary in one tap</b><span>A 6-minute note becomes four lines.</span></div></div>
  <div class="t"><span class="n">3</span><div><b>Free for 30 notes a month</b><span>No card to start.</span></div></div>
  <div class="t"><span class="n">4</span><div><b>Private by default</b><span>Audio is deleted once the text is back.</span></div></div>
</div>`,
  }),
  "proof-bars": () => ({
    css: `.y13 { background: #fff; color: #0f1630; padding: 40px 20px 30px; }
.y13 h2 { font: 700 22px/1.15 "Archivo"; text-transform: uppercase; }
.y13 .bars { margin-top: 22px; display: grid; gap: 10px; }
.y13 .tr { border-radius: 10px; background: #e9eeff; } .y13 .br { border-radius: 10px; background: #1f45e8; color: #fff; padding: 14px 16px; }
.y13 .br b { display: block; font: 300 44px/1 "Instrument Sans"; letter-spacing: -.04em; } .y13 .br p { margin-top: 6px; font-size: 14px; line-height: 1.4; }
.y13 .para { margin-top: 22px; font-size: 15px; line-height: 1.6; color: #4d5470; } .y13 .tl { color: #1f45e8; }`,
    html: `<div class="ph y13">
  <h2>How 2,400 clients found their footing in therapy</h2>
  <div class="bars">
    <div class="tr"><div class="br" style="width:98%"><b>98%</b><p>felt heard in their first session.</p></div></div>
    <div class="tr"><div class="br" style="width:88%"><b>88%</b><p>felt better within six weeks.</p></div></div>
    <div class="tr"><div class="br" style="width:71%"><b>71%</b><p>kept going after six months.</p></div></div>
  </div>
  <p class="para">We asked every client who started with Sukoon in 2025 the same three questions. These are the answers, unedited.</p>
  <span class="tl">Read the 2026 report</span>
</div>`,
  }),
  "numbered-pillars": () => ({
    css: `.y14 { background: #f8f5f1; color: #2b1720; padding: 40px 16px 30px; }
.y14 .mono { display: block; padding: 0 4px; color: #8d7680; } .y14 h2 { padding: 8px 4px 20px; font: 400 32px/1.08 "Bodoni Moda"; }
.y14 .pl { position: relative; height: 200px; margin-bottom: 8px; border-radius: 4px; overflow: hidden; background: #8b2252; color: #fff; padding: 22px; display: grid; align-content: end; gap: 8px; }
.y14 .pl img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; mix-blend-mode: luminosity; opacity: .3; }
.y14 .pl > *:not(img) { position: relative; } .y14 .pl b { font: 400 40px/1 "Bodoni Moda"; } .y14 .pl h3 { font: 400 24px/1.1 "Bodoni Moda"; } .y14 .pl p { font-size: 13px; color: #f2d9e2; } .y14 .pl svg { color: #f2c6d6; }`,
    html: `<div class="ph y14">
  <span class="mono">Where we work</span><h2>Four ways to see us.</h2>
  <div class="pl">${img("dentalRoom", "", 600)}<b>01</b>${ornament(50)}<h3>Private clinic</h3><p>Gulberg III, open until 9 pm.</p></div>
  <div class="pl" style="background:#5d1a39">${img("xray", "", 600)}<b>02</b>${ornament(50)}<h3>Visiting patients</h3><p>We plan the visit around one week.</p></div>
  <div class="pl" style="background:#7a2a4a">${img("dentalRoom", "", 600)}<b>03</b>${ornament(50)}<h3>Referral partners</h3><p>Implant and surgery cases.</p></div>
</div>`,
  }),
  "service-index-rows": () => ({
    css: `.y15 { background: #fafaf8; color: #161616; padding: 40px 16px 30px; }
.y15 .mono { padding: 0 4px; color: #8d8b85; } .y15 h2 { padding: 8px 4px 0; font: 600 30px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.y15 .note { padding: 10px 4px 20px; font-size: 15px; color: #6e6c66; }
.y15 .rw { display: grid; grid-template-columns: 34px 1fr 24px; align-items: center; row-gap: 6px; padding: 16px; border-radius: 12px; background: #f1f0ec; margin-bottom: 8px; }
.y15 .rw span { font: 500 13px/1 "JetBrains Mono"; color: #8d8b85; } .y15 .rw b { font: 500 20px/1.1 "Instrument Sans"; letter-spacing: -.02em; }
.y15 .rw i { font-style: normal; font-size: 22px; color: #e2542b; justify-self: end; } .y15 .rw small { grid-column: 2 / 4; font-size: 14px; color: #7c7a74; }`,
    html: `<div class="ph y15">
  <p class="mono">Services</p><h2>What we build for clients</h2>
  <p class="note">Four people in Islamabad, two projects a month.</p>
  <div class="rw"><span>01</span><b>Websites and builds</b><i>↗</i><small>Strategy, UX, Webflow</small></div>
  <div class="rw"><span>02</span><b>Relaunch</b><i>↗</i><small>Audit, copy, redesign</small></div>
  <div class="rw"><span>03</span><b>Care plans</b><i>↗</i><small>Hosting, updates, monthly report</small></div>
  <div class="rw"><span>04</span><b>Brand refresh</b><i>↗</i><small>Logo, type, colour</small></div>
</div>`,
  }),
  "photo-numbered-list": () => ({
    css: `.y16 { position: relative; overflow: hidden; background: #ede4d6; color: #3a2a1e; padding: 40px 20px 30px; }
.y16 .bot { position: absolute; right: -120px; top: 20px; width: 260px; color: #e2d6c2; }
.y16 h2 { position: relative; font: 400 32px/1 "Instrument Serif"; }
.y16 .pic { position: relative; margin-top: 20px; aspect-ratio: 4 / 5; border-radius: 160px 160px 14px 14px; overflow: hidden; } .y16 .pic img { width: 100%; height: 100%; object-fit: cover; object-position: 55% 50%; }
.y16 ol { position: relative; margin-top: 26px; display: grid; gap: 20px; } .y16 li { display: grid; grid-template-columns: 48px 1fr; }
.y16 li b { font: 400 22px/1 "Instrument Serif"; color: #9a6f4c; } .y16 li h3 { font: 400 21px/1.1 "Instrument Serif"; } .y16 li p { grid-column: 2; margin-top: 6px; font-size: 14px; color: #6d5a4a; }`,
    html: `<div class="ph y16">
  ${botanical("bot")}
  <h2>Why yoga, why here</h2>
  <div class="pic">${img("yogaStretch", "", 700, "A woman holding a deep side stretch")}</div>
  <ol><li><b>01.</b><h3>Less stress</h3><p>Ten minutes of slow breathing before the first pose.</p></li><li><b>02.</b><h3>Better flexibility</h3><p>Most members touch their toes by week six.</p></li><li><b>03.</b><h3>Deeper sleep</h3><p>The 9 pm yin class ends in the dark.</p></li></ol>
</div>`,
  }),
  "hairline-spec-grid": () => ({
    css: `.y17 { background: #f6f6f4; color: #141414; padding: 40px 20px 30px; }
.y17 .mono { color: #858580; } .y17 h2 { margin-top: 8px; font: 500 32px/1.06 "Instrument Sans"; letter-spacing: -.035em; }
.y17 .par { margin-top: 12px; font-size: 15px; line-height: 1.55; color: #5f5f5a; } .y17 .pb { margin-top: 18px; border-radius: 8px; background: #e6532d; color: #fff; }
.y17 .g { margin-top: 26px; display: grid; grid-template-columns: 1fr 1fr; }
.y17 .c { padding: 18px 14px 18px 0; display: grid; gap: 8px; align-content: start; border-bottom: 1px solid #dcdcd7; }
.y17 .c:nth-child(even) { padding-left: 14px; border-left: 1px solid #dcdcd7; } .y17 .c:nth-last-child(-n + 2) { border-bottom: 0; }
.y17 .c b { font: 600 15px/1.2 "Instrument Sans"; } .y17 .c span { font-size: 13px; line-height: 1.45; color: #6a6a65; }`,
    html: `<div class="ph y17">
  <p class="mono">Design services</p><h2>Design for what you actually sell.</h2>
  <p class="par">Tarz starts with your sales calls and your support inbox, then designs the pages that answer them.</p>
  <span class="pb">Book a 20-minute call</span>
  <div class="g">
    <div class="c">${icon("search")}<b>Research first</b><span>Two weeks with your customers.</span></div>
    <div class="c">${icon("layers")}<b>Brand systems</b><span>One file your team owns.</span></div>
    <div class="c">${icon("screen")}<b>Responsive builds</b><span>Checked at 375, 768 and 1440.</span></div>
    <div class="c">${icon("people")}<b>Workshops</b><span>Sales and support in the room.</span></div>
    <div class="c">${icon("clock")}<b>Fixed dates</b><span>A demo every Thursday.</span></div>
    <div class="c">${icon("loop")}<b>Ongoing support</b><span>Twelve hours a month.</span></div>
  </div>
</div>`,
  }),
  "amenity-ledger": () => ({
    css: `.y18 { background: #f4f1ea; color: #1f2a2c; padding: 40px 20px 30px; --line: #d6d0c4; }
.y18 h2 { font: 400 52px/1 "Instrument Serif"; } .y18 .par { margin-top: 12px; font: 400 18px/1.45 "Instrument Serif"; color: #44514f; }
.y18 .pic { margin: 22px 0 10px; aspect-ratio: 4 / 5; border-radius: 4px; overflow: hidden; } .y18 .pic img { width: 100%; height: 100%; object-fit: cover; }
.y18 .acc summary { font: 500 12px/1 "JetBrains Mono"; letter-spacing: .16em; color: #6f7b78; }
.y18 .ab li { display: flex; align-items: center; gap: 12px; min-height: 44px; font-size: 16px; } .y18 .ab small { margin-left: auto; font-size: 13px; color: #8a938f; }`,
    html: `<div class="ph y18">
  <h2>Amenities</h2>
  <p class="par">Guests at Sea Breeze swim before the heat and eat grilled hamour on the roof at sunset.</p>
  <div class="pic">${img("palmsPool", "", 700, "The resort pool at dusk")}</div>
  ${acc("WELLNESS", `<ul><li>${icon("drop")}Spa, four rooms<small>10–10</small></li><li>${icon("wave")}Pool<small>heated, 28°</small></li><li>${icon("dumbbell")}Gym<small>24h</small></li></ul>`, true)}
  ${acc("DINING", `<ul><li>${icon("cup")}Café<small>7–11</small></li><li>${icon("sun")}Rooftop grill<small>sunset</small></li></ul>`)}
  ${acc("OUTDOORS", `<ul><li>${icon("boat")}Boat trips<small>daily</small></li><li>${icon("leaf")}Cliff walk<small>3 km</small></li></ul>`)}
</div>`,
  }),
  "product-spec-sheet": () => ({
    css: `.y19 { background: #0d0f0e; color: #ecebe6; padding: 40px 20px 30px; }
.y19 .mono { color: #c9a26a; } .y19 h2 { margin-top: 10px; font: 400 32px/1.05 "Bodoni Moda"; }
.y19 .pic { margin: 22px -20px 0; aspect-ratio: 1; overflow: hidden; } .y19 .pic img { width: 100%; height: 100%; object-fit: cover; object-position: 45% 50%; }
.y19 .par { margin-top: 20px; font-size: 15px; line-height: 1.6; color: #a5a59d; }
.y19 dl { margin: 20px 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: 18px 20px; } .y19 dl div { border-top: 1px solid #2c2f2d; padding-top: 10px; }
.y19 dt { font: 500 10px/1 "JetBrains Mono"; letter-spacing: .16em; color: #7d7e78; } .y19 dd { margin: 8px 0 0; font-size: 14px; }`,
    html: `<div class="ph y19">
  <p class="mono">The service</p><h2>Opened, cleaned and timed by hand</h2>
  <div class="pic">${img("watch", "", 800, "A pre-owned automatic watch with a white dial")}</div>
  <p class="par">Taken apart by our watchmaker before it goes on the site. It now gains three seconds a day.</p>
  <dl><div><dt>SERVICED</dt><dd>March 2026</dd></div><div><dt>ACCURACY</dt><dd>+3 s a day</dd></div><div><dt>PAPERS</dt><dd>Box and papers</dd></div><div><dt>WARRANTY</dt><dd>Two years</dd></div></dl>
</div>`,
  }),
  "photo-scatter-statement": () => ({
    css: `.y20 { background: #f7f5f1; color: #191919; padding: 44px 20px 30px; }
.y20 h2 { text-align: center; font: 500 30px/1.08 "Archivo"; font-stretch: 112%; text-transform: uppercase; }
.y20 .g { margin-top: 28px; display: grid; grid-template-columns: 1fr 1fr; gap: 22px 12px; }
.y20 .g img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.y20 .g p { margin-top: 8px; font: 500 12px/1.2 "Instrument Sans"; letter-spacing: .06em; text-transform: uppercase; } .y20 .g small { display: block; margin-top: 4px; font-size: 13px; letter-spacing: 0; text-transform: none; color: #77746e; }`,
    html: `<div class="ph y20">
  <h2>Six suites on a cliff above the Arabian Sea</h2>
  <div class="g">
    <div>${img("villaPool", "", 400)}<p>The pool deck<small>Open from 7 am</small></p></div>
    <div>${img("cliffPool", "", 400)}<p>Sea terrace<small>West-facing</small></p></div>
    <div>${img("suite", "", 400)}<p>The suites<small>Six, each with a terrace</small></p></div>
    <div>${img("dining", "", 400)}<p>Dining room<small>From the morning boats</small></p></div>
  </div>
</div>`,
  }),
};
