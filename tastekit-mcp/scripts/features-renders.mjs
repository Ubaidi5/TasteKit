// Live renders of every features recipe for the Features Lab, drawn on the same 1440×900 stage as the hero
// renders (BASE_CSS), with real photos from Unsplash (each one checked by eye) and CSS/SVG drawings.
// Brands, numbers and copy are invented.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  watch: "photo-1524805444758-089113d48a6d", watchSteel: "photo-1547996160-81dfa63595aa",
  yogaStretch: "photo-1575052814086-f385e2e2ad1b", meditate: "photo-1506126613408-eca07ce68773",
  villaPool: "photo-1566073771259-6a8506099945", duskPool: "photo-1571896349842-33c89424de2d", suite: "photo-1582719478250-c89cae4dc85b",
  palmsPool: "photo-1551882547-ff40c63fe5fa", cliffPool: "photo-1540541338287-41700207dee6",
  massage: "photo-1544161515-4ab6ce6db874", towels: "photo-1540555700478-4be289fbecef", facial: "photo-1570172619644-dfd03ed5d881", tea: "photo-1544787219-7f47ccb76574",
  xray: "photo-1606811971618-4486d14f3f99", dentalRoom: "photo-1629909613654-28e377c37b09",
  payPhone: "photo-1556742049-0cfed4f6a45d", beach: "photo-1507525428034-b723cf961d3e", travel: "photo-1488646953014-85cb44e25828",
  window: "photo-1738511980236-c670a95a3970", swatches: "photo-1561070791-2526d30994b5", sketch: "photo-1790861878557-ceac982b7c4b", tablet: "photo-1586717791821-3f44a563fa4c",
  dining: "photo-1414235077428-338989a2e8c0",
};
export const XPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 900, extra = "", alt = "") => `<img class="${cls}" src="${XPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;

// Small line icons (20px, stroke = currentColor), shared by desktop and phone renders.
const I = {
  search: `<circle cx="9" cy="9" r="6"/><path d="M14 14l5 5"/>`,
  layers: `<path d="M10 2l8 4-8 4-8-4z"/><path d="M2 10l8 4 8-4"/><path d="M2 14l8 4 8-4"/>`,
  screen: `<rect x="2" y="4" width="16" height="11" rx="1.5"/><path d="M7 18h6"/>`,
  people: `<circle cx="7" cy="7" r="3"/><circle cx="14" cy="8" r="2.5"/><path d="M2 17c0-3 2.5-5 5-5s5 2 5 5"/><path d="M12 13c3 0 6 1.5 6 4"/>`,
  clock: `<circle cx="10" cy="10" r="7.5"/><path d="M10 5v5l3 2"/>`,
  loop: `<path d="M4 10a6 6 0 0110-4.5L16 7"/><path d="M16 3v4h-4"/><path d="M16 10a6 6 0 01-10 4.5L4 13"/><path d="M4 17v-4h4"/>`,
  wave: `<path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 4-3"/><path d="M2 16c2-3 4-3 6 0s4 3 6 0 4-3 4-3"/>`,
  drop: `<path d="M10 2c3 4 6 7 6 10a6 6 0 01-12 0c0-3 3-6 6-10z"/>`,
  leaf: `<path d="M4 16C4 8 9 4 17 3c0 8-4 13-12 13z"/><path d="M4 16l7-7"/>`,
  cup: `<path d="M3 7h11v5a5 5 0 01-5 5H8a5 5 0 01-5-5z"/><path d="M14 9h2a2 2 0 010 4h-2"/>`,
  sun: `<circle cx="10" cy="10" r="3.5"/><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6L16 16M4 16l1.4-1.4M14.6 5.4L16 4"/>`,
  boat: `<path d="M2 14h16l-2 4H4z"/><path d="M10 2v11"/><path d="M10 3l6 8h-6"/>`,
  bed: `<path d="M2 16V6"/><path d="M2 12h16v4"/><path d="M6 12V9h8a4 4 0 014 3"/>`,
  dumbbell: `<path d="M4 6v8M16 6v8M2 8v4M18 8v4M4 10h12"/>`,
  shield: `<path d="M10 2l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V5z"/><path d="M7 10l2 2 4-4"/>`,
  card: `<rect x="2" y="5" width="16" height="11" rx="2"/><path d="M2 9h16"/>`,
  mail: `<rect x="2" y="4" width="16" height="12" rx="1.5"/><path d="M2 5l8 6 8-6"/>`,
  star: `<path d="M10 2l2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>`,
};
export const icon = (k, size = 20, extra = "") => `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${I[k]}</svg>`;

// A small drawn ornament for the pillars and the yoga list.
export const ornament = (w = 60) => `<svg width="${w}" height="12" viewBox="0 0 60 12" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 6h22M38 6h22"/><path d="M30 1c-3 2-5 4-8 5 3 1 5 3 8 5 3-2 5-4 8-5-3-1-5-3-8-5z"/></svg>`;
// A leafy botanical drawing for warm paper backgrounds.
export const botanical = (cls = "") => `<svg class="${cls}" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M200 390C200 260 190 160 140 40"/>${[60, 110, 160, 210, 260].map((y, i) => `<path d="M${180 - i * 6} ${y + 40}c-50-10-90 0-120 30 40 10 80 0 120-30z"/><path d="M${190 - i * 6} ${y + 10}c40-30 90-40 130-25-30 30-80 40-130 25z"/>`).join("")}</svg>`;

export const FEAT_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .ico { display: block; flex: none; }
.stage .tile { position: relative; overflow: hidden; }
.stage .cap { font: 500 12px/1 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
`;

const chart = (stroke, fill) => `<svg viewBox="0 0 520 150" preserveAspectRatio="none" aria-hidden="true" style="width:100%;height:100%"><defs><linearGradient id="g${stroke.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${fill}" stop-opacity=".35"/><stop offset="1" stop-color="${fill}" stop-opacity="0"/></linearGradient></defs><path d="M0 120 C40 112 60 118 90 104 S150 98 180 90 240 96 270 78 330 70 360 60 420 64 450 40 500 30 520 26 L520 150 L0 150Z" fill="url(#g${stroke.slice(1)})"/><path d="M0 120 C40 112 60 118 90 104 S150 98 180 90 240 96 270 78 330 70 360 60 420 64 450 40 500 30 520 26" fill="none" stroke="${stroke}" stroke-width="2.5"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => `<line x1="${i * 43}" y1="150" x2="${i * 43}" y2="${136 - (i % 3) * 4}" stroke="${stroke}" stroke-opacity=".18"/>`).join("")}<circle cx="450" cy="40" r="6" fill="#fff" stroke="${stroke}" stroke-width="2.5"/></svg>`;

export const RENDERS = {
  // ---------------- bento ----------------
  "bento-proof-tiles": () => ({
    css: `.x1 { background: #eef0f3; color: #0f1a2c; }
.x1 h2 { position: absolute; left: 72px; top: 64px; font: 500 52px/1.08 "Instrument Sans"; letter-spacing: -.03em; }
.x1 h2 span { display: block; color: #8790a0; }
.x1 .grid { position: absolute; left: 72px; right: 72px; top: 232px; bottom: 56px; display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: 1fr 1fr; gap: 16px; }
.x1 .tile { background: #fff; border-radius: 22px; border: 1px solid #e1e4ea; padding: 26px; }
.x1 .t1 { grid-column: 1 / 5; grid-row: 1 / 3; background: #0f1a2c; color: #fff; border: 0; }
.x1 .t1 .cd { position: absolute; left: 26px; right: 26px; top: 26px; height: 196px; border-radius: 16px; background: linear-gradient(135deg, #3a6df0, #1d3fae 60%, #172b66); padding: 22px; display: grid; align-content: space-between; }
.x1 .t1 .cd b { font: 600 15px/1 "Instrument Sans"; } .x1 .t1 .cd span { font: 500 15px/1 "JetBrains Mono"; letter-spacing: .1em; opacity: .9; }
.x1 .t1 .rows { position: absolute; left: 26px; right: 26px; top: 246px; display: grid; gap: 10px; font-size: 14px; }
.x1 .t1 .rows div { display: flex; justify-content: space-between; padding: 12px 14px; border-radius: 12px; background: #19263d; }
.x1 .t1 .rows em { font-style: normal; color: #7fe0a8; }
.x1 .t1 .lim { position: absolute; left: 26px; right: 26px; top: 368px; height: 8px; border-radius: 4px; background: #24324d; } .x1 .t1 .lim i { display: block; width: 62%; height: 100%; border-radius: 4px; background: #3a6df0; }
.x1 .t1 .lb { position: absolute; left: 26px; top: 384px; font-size: 12px; color: #8b97ad; }
.x1 .tt { position: absolute; left: 26px; bottom: 24px; right: 26px; }
.x1 .tt b { display: block; font: 600 19px/1.2 "Instrument Sans"; letter-spacing: -.01em; }
.x1 .tt span { display: block; margin-top: 6px; font-size: 14px; line-height: 1.45; color: #6b7486; }
.x1 .t1 .tt span { color: #9aa6bb; }
.x1 .t2 { grid-column: 5 / 8; }
.x1 .big { font: 500 84px/1 "Instrument Sans"; letter-spacing: -.05em; } .x1 .big small { font-size: 26px; letter-spacing: -.01em; margin-left: 6px; }
.x1 .t3 { grid-column: 8 / 13; }
.x1 .cv { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.x1 .cv div { border: 1px solid #e1e4ea; border-radius: 14px; padding: 14px 16px; }
.x1 .cv small { display: block; font-size: 12px; color: #8790a0; } .x1 .cv b { display: block; margin-top: 8px; font: 500 26px/1 "Instrument Sans"; letter-spacing: -.02em; }
.x1 .cv .on { background: #f3f6ff; border-color: #c9d6ff; }
.x1 .pillnote { display: inline-block; margin-bottom: 12px; padding: 6px 12px; border-radius: 99px; background: #3a6df0; color: #fff; font-size: 12px; }
.x1 .t4 { grid-column: 5 / 11; }
.x1 .t4 .ch { position: absolute; left: 0; right: 0; top: 30px; height: 140px; }
.x1 .t4 .tip { position: absolute; left: 62%; top: 18px; padding: 6px 10px; border-radius: 8px; background: #0f1a2c; color: #fff; font: 500 12px/1.2 "Instrument Sans"; }
.x1 .t5 { grid-column: 11 / 13; }
.x1 .orb { position: absolute; left: 50%; top: 92px; width: 150px; height: 150px; margin: -75px 0 0 -75px; border-radius: 50%; border: 1px dashed #cdd3dd; }
.x1 .orb i { position: absolute; width: 34px; height: 34px; border-radius: 10px; background: #fff; border: 1px solid #e1e4ea; display: grid; place-items: center; font: 700 12px/1 "Instrument Sans"; font-style: normal; color: #3a6df0; }
.x1 .orb .c { left: 50%; top: 50%; width: 46px; height: 46px; margin: -23px; background: #0f1a2c; color: #fff; border: 0; }`,
    html: `<div class="stage x1">
  <h2>Send an invoice today, see the money by Friday.<span>Every invoice, payout and card in one place.</span></h2>
  <div class="grid">
    <div class="tile t1"><div class="cd"><b>Ledgerly · Business</b><span>•••• 4821</span></div>
      <div class="rows"><div><span>Fuel · Shell DHA</span><span>−PKR 9,400</span></div><div><span>Invoice #212 paid</span><em>+PKR 186,000</em></div></div>
      <span class="lim"><i></i></span><span class="lb">PKR 310,000 of 500,000 monthly limit</span>
      <div class="tt"><b>Cards with their own limits</b><span>Per card, per merchant and per day. Every swipe is in the books before the receipt is.</span></div></div>
    <div class="tile t2"><p class="big">4.2<small>days</small></p><div class="tt"><b>Average time to get paid</b><span>With a pay link on every invoice. Down from 31 days.</span></div></div>
    <div class="tile t3"><span class="pillnote">Rate locked for 24 hours</span><div class="cv"><div><small>You send</small><b>1,200 USD</b></div><div class="on"><small>They get</small><b>334,560 PKR</b></div></div><div class="tt"><b>Hold 30 currencies, pay at the mid-market rate</b></div></div>
    <div class="tile t4"><div class="ch">${chart("#3a6df0", "#3a6df0")}</div><span class="tip">PKR 2.4M on 14 Jan</span><div class="tt"><b>See cash 90 days ahead</b><span>Payroll, tax and open invoices, projected day by day.</span></div></div>
    <div class="tile t5"><span class="orb"><i style="left:-17px;top:40px">QB</i><i style="right:-17px;top:24px">X</i><i style="left:58px;bottom:-17px">Z</i><i class="c">L</i></span><div class="tt"><b>Syncs with your books</b></div></div>
  </div>
</div>`,
  }),
  "bento-colour-blocks": () => ({
    css: `.x2 { background: #fffaf2; color: #1d1a33; }
.x2 .panel { position: absolute; left: 56px; right: 56px; top: 48px; bottom: 48px; border-radius: 36px; background: #f4efe6; padding: 22px; display: grid; grid-template-columns: 1.25fr 1fr 1fr; grid-template-rows: 1fr 1fr 1fr; gap: 16px; }
.x2 .tile { border-radius: 26px; padding: 30px 32px; }
.x2 .tile b { display: block; font: 800 34px/1.02 "Bricolage Grotesque"; letter-spacing: -.03em; }
.x2 .tile span { display: block; margin-top: 12px; max-width: 280px; font-size: 16px; line-height: 1.4; color: #4a4566; }
.x2 .tile svg { position: absolute; }
.x2 .a { grid-row: 1 / 3; background: #e5dcff; } .x2 .b { background: #ffd9e2; } .x2 .c { background: #fff0b8; }
.x2 .d { grid-column: 2 / 4; background: #d4f0dc; } .x2 .e { grid-row: 3; background: #ffe2c8; } .x2 .f { grid-column: 2 / 4; background: #dceaff; }`,
    html: `<div class="stage x2"><div class="panel">
  <div class="tile a"><b>Five-minute<br>lessons</b><span>Short enough for the school run, built around the Punjab Textbook Board syllabus.</span>
    <svg viewBox="0 0 220 220" style="right:-20px;bottom:-24px;width:300px"><circle cx="110" cy="110" r="88" fill="#fff" stroke="#1d1a33" stroke-width="5"/><path d="M110 110V52M110 110l40 24" stroke="#1d1a33" stroke-width="7" stroke-linecap="round"/><circle cx="110" cy="110" r="9" fill="#7b5cff"/><path d="M110 22v14M110 184v14M22 110h14M184 110h14" stroke="#1d1a33" stroke-width="5" stroke-linecap="round"/><circle cx="186" cy="40" r="18" fill="#ff8fab"/></svg></div>
  <div class="tile b"><b>Streaks</b><span>A star for every day in a row.</span><svg viewBox="0 0 120 120" style="right:18px;bottom:6px;width:120px">${[0, 1, 2].map((i) => `<path transform="translate(${i * 30} ${18 - i * 8}) scale(.5)" d="M60 8l14 30 32 4-24 22 6 32-28-16-28 16 6-32L14 42l32-4z" fill="${["#ffb703", "#ff8fab", "#7b5cff"][i]}" stroke="#1d1a33" stroke-width="5" stroke-linejoin="round"/>`).join("")}</svg></div>
  <div class="tile c"><b>Parent<br>reports</b><span>Sunday, by WhatsApp.</span><svg viewBox="0 0 120 120" style="right:16px;bottom:10px;width:110px"><rect x="16" y="20" width="72" height="88" rx="8" fill="#fff" stroke="#1d1a33" stroke-width="5"/><path d="M30 86V70M48 86V54M66 86V62" stroke="#7b5cff" stroke-width="9" stroke-linecap="round"/><circle cx="92" cy="28" r="16" fill="#3ecf8e" stroke="#1d1a33" stroke-width="5"/></svg></div>
  <div class="tile d"><b>Works offline</b><span>Download a week of lessons on Wi-Fi; they play on the bus with no data.</span><svg viewBox="0 0 260 120" style="right:26px;bottom:12px;width:260px"><path d="M30 96h200" stroke="#1d1a33" stroke-width="5" stroke-linecap="round"/><rect x="60" y="28" width="140" height="60" rx="16" fill="#ffd166" stroke="#1d1a33" stroke-width="5"/><circle cx="92" cy="96" r="16" fill="#fff" stroke="#1d1a33" stroke-width="5"/><circle cx="170" cy="96" r="16" fill="#fff" stroke="#1d1a33" stroke-width="5"/><rect x="78" y="40" width="34" height="22" rx="5" fill="#fff" stroke="#1d1a33" stroke-width="4"/><rect x="124" y="40" width="34" height="22" rx="5" fill="#fff" stroke="#1d1a33" stroke-width="4"/></svg></div>
  <div class="tile e"><b>Read aloud</b><span>Every question in Urdu or English.</span><svg viewBox="0 0 120 120" style="right:22px;bottom:16px;width:100px"><path d="M20 48h18l26-22v68L38 72H20z" fill="#fff" stroke="#1d1a33" stroke-width="5" stroke-linejoin="round"/><path d="M80 44c8 8 8 24 0 32M92 32c16 16 16 40 0 56" stroke="#1d1a33" stroke-width="5" stroke-linecap="round" fill="none"/></svg></div>
  <div class="tile f"><b>A tutor on call</b><span>Stuck after school? A real teacher answers within 10 minutes, 4 to 9 pm.</span><svg viewBox="0 0 260 120" style="right:30px;bottom:14px;width:230px"><circle cx="70" cy="58" r="38" fill="#ffd9c0" stroke="#1d1a33" stroke-width="5"/><path d="M40 44c6-26 54-30 62 0" fill="#1d1a33"/><circle cx="58" cy="60" r="4" fill="#1d1a33"/><circle cx="84" cy="60" r="4" fill="#1d1a33"/><path d="M60 76c6 5 16 5 22 0" stroke="#1d1a33" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="126" y="22" width="110" height="52" rx="18" fill="#fff" stroke="#1d1a33" stroke-width="5"/><path d="M146 48h66" stroke="#7b5cff" stroke-width="7" stroke-linecap="round"/><path d="M140 72l-12 18 26-14" fill="#fff" stroke="#1d1a33" stroke-width="5" stroke-linejoin="round"/></svg></div>
</div></div>`,
  }),
  "bento-photo-mosaic": () => ({
    css: `.x3 { background: #dfe6d6; color: #1f2a1c; }
.x3 .panel { position: absolute; left: 56px; right: 56px; top: 40px; bottom: 40px; border-radius: 28px; background: #f7f6f0; }
.x3 h2 { position: absolute; left: 112px; top: 92px; font: 500 52px/1.04 "Instrument Sans"; letter-spacing: -.03em; }
.x3 .note { position: absolute; right: 112px; top: 100px; width: 300px; font-size: 15px; line-height: 1.5; color: #5d6758; }
.x3 .txt { position: absolute; left: 112px; top: 248px; width: 300px; display: grid; gap: 12px; }
.x3 .txt div { border-radius: 18px; background: #eceee2; padding: 22px 22px 20px; }
.x3 .txt b { display: block; font: 600 19px/1.15 "Instrument Sans"; } .x3 .txt span { display: block; margin-top: 8px; font-size: 14px; color: #5d6758; }
.x3 .txt u { display: inline-block; margin-top: 12px; font-size: 14px; text-underline-offset: 4px; }
.x3 .ph { position: absolute; border-radius: 18px; overflow: hidden; }
.x3 .ph img { width: 100%; height: 100%; object-fit: cover; }
.x3 .ph::after { content: ""; position: absolute; inset: 40% 0 0; background: linear-gradient(transparent, rgba(12, 18, 10, .72)); }
.x3 .ph p { position: absolute; z-index: 1; left: 20px; right: 64px; bottom: 18px; color: #fff; font: 600 19px/1.2 "Instrument Sans"; }
.x3 .ph i { position: absolute; z-index: 1; right: 16px; bottom: 16px; width: 38px; height: 38px; border-radius: 50%; background: #f7f6f0; color: #1f2a1c; display: grid; place-items: center; font-style: normal; font-size: 16px; }
.x3 .ph .play { left: 22px; top: 22px; right: auto; bottom: auto; width: 58px; height: 58px; font-size: 18px; }`,
    html: `<div class="stage x3"><div class="panel"></div>
  <h2>Treatments, tea<br>and a warm pool</h2>
  <p class="note">A cedar-panelled spa on MM Alam Road with eight treatment rooms, a tea bar that never closes and oils we press ourselves.</p>
  <div class="txt"><div><b>Tea bar, all day</b><span>Kashmiri chai and cardamom tisanes.</span><u>See the menu</u></div><div><b>Saturday workshops</b><span>Face massage you can do at home.</span><u>Book a seat</u></div><div><b>Gift sets</b><span>Boxed oils, delivered in Lahore.</span><u>Shop gifts</u></div></div>
  <div class="ph" style="left:440px;top:248px;width:430px;height:268px">${img("massage", "", 900)}<p>Cedar oil massage, 60 or 90 minutes</p><i>↗</i></div>
  <div class="ph" style="left:886px;top:248px;width:442px;height:268px">${img("facial", "", 900)}<p>Clay facial for dry winter skin</p><i>↗</i></div>
  <div class="ph" style="left:440px;top:532px;width:888px;height:288px">${img("villaPool", "", 1600, "&h=600")}<i class="play">▶</i><p style="font-size:26px;right:120px">Book a slow Sunday: massage, steam, lunch by the pool, three hours.</p><i>↗</i></div>
</div>`,
  }),

  // ---------------- artifact-row ----------------
  "artifact-cards": () => ({
    css: `.x4 { background: #f3f0ea; color: #1b1a17; }
.x4 h2 { position: absolute; left: 0; right: 0; top: 92px; text-align: center; font: 500 46px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.x4 .sub { position: absolute; left: 0; right: 0; top: 156px; text-align: center; font-size: 17px; color: #6f6a60; }
.x4 .row { position: absolute; left: 120px; right: 120px; top: 250px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.x4 .crd { background: #faf9f6; border: 1px solid #e6e1d7; border-radius: 22px; padding: 26px; height: 520px; box-shadow: 0 10px 30px rgba(60, 50, 30, .06); display: grid; grid-template-rows: auto 1fr auto; gap: 22px; }
.x4 .hd { display: flex; align-items: center; gap: 12px; font: 600 22px/1.15 "Instrument Sans"; letter-spacing: -.01em; }
.x4 .hd i { width: 32px; height: 32px; border-radius: 9px; display: grid; place-items: center; color: #fff; }
.x4 .art { border: 1px solid #ebe6dc; border-radius: 14px; background: #fff; padding: 16px; font-size: 12px; color: #6f6a60; position: relative; overflow: hidden; }
.x4 .art .k { display: flex; justify-content: space-between; font: 600 12px/1 "Instrument Sans"; color: #1b1a17; margin-bottom: 12px; }
.x4 .body { font-size: 15px; line-height: 1.5; color: #5a554b; }
.x4 .sched div { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; border: 1px solid #eee9df; border-radius: 10px; margin-bottom: 8px; }
.x4 .sched .bad { border-color: #f3c3b5; background: #fff5f1; color: #b2412a; }
.x4 .sched em { font-style: normal; padding: 3px 8px; border-radius: 99px; background: #e8f6ee; color: #23804a; font-weight: 600; }
.x4 .rev div { display: flex; gap: 10px; align-items: center; padding: 10px 0; border-bottom: 1px solid #f0ebe1; }
.x4 .rev img { width: 30px; height: 30px; border-radius: 50%; object-fit: cover; }
.x4 .rev b { color: #1b1a17; } .x4 .rev s { text-decoration: none; color: #e2a400; }`,
    html: `<div class="stage x4">
  <h2>Catch it before the regulator does.</h2>
  <p class="sub">Clearwell reads every ad, campaign and review your team ships, and flags the risky ones.</p>
  <div class="row">
    <div class="crd"><p class="hd"><i style="background:#e8743b">${icon("shield", 18)}</i>Fewer fines</p>
      <div class="art"><p class="k"><span>Potential fines, PKR</span><span>2026</span></p><svg viewBox="0 0 300 170" style="width:100%;height:170px"><path d="M0 20 C60 24 90 30 120 60 S190 120 230 134 290 146 300 148" fill="none" stroke="#d9553b" stroke-width="2.5"/><path d="M0 20 C60 24 90 30 120 60 S190 120 230 134 290 146 300 148 L300 170 L0 170Z" fill="#d9553b" opacity=".08"/><path d="M0 30 C70 38 110 70 150 100 S240 150 300 158" fill="none" stroke="#2f9d62" stroke-width="2.5" stroke-dasharray="5 5"/><text x="4" y="14" font-size="11" fill="#6f6a60">4.2M</text><text x="262" y="138" font-size="11" fill="#2f9d62">380k</text></svg></div>
      <p class="body">Claims like "guaranteed returns" are flagged before they go live, with the SECP rule they break.</p></div>
    <div class="crd"><p class="hd"><i style="background:#c2417a">${icon("clock", 18)}</i>No pulled campaigns</p>
      <div class="art sched"><p class="k"><span>Campaign schedule</span><span>3 months</span></p><div><span>Ramadan · Meta</span><em>Cleared</em></div><div class="bad"><span>Eid sale · TikTok</span><span>2 claims</span></div><div><span>Back to school · Google</span><em>Cleared</em></div><div><span>Winter · Daraz</span><em>Cleared</em></div></div>
      <p class="body">Every campaign gets checked against each platform's ad policy two weeks before launch.</p></div>
    <div class="crd"><p class="hd"><i style="background:#6a52d8">${icon("star", 18)}</i>Calmer reviews</p>
      <div class="art rev"><p class="k"><span>Customer reviews</span><span>1,284</span></p><div><img src="${XPHOTO("window", 80, "&h=80&crop=faces")}" alt=""><span><b>Hina R.</b> <s>★★★★☆</s><br>Delivery late, but they called.</span></div><div><img src="${XPHOTO("meditate", 80, "&h=80")}" alt=""><span><b>Owais K.</b> <s>★★☆☆☆</s> <em style="font-style:normal;color:#b2412a">needs reply</em><br>Wrong size twice.</span></div></div>
      <p class="body">Angry reviews reach a person within an hour, with a draft reply that doesn't promise refunds you can't give.</p></div>
  </div>
</div>`,
  }),
  "visual-band-captions": () => ({
    css: `.x5 { background: #0c0d10; color: #eef0f5; }
.x5 h2 { position: absolute; left: 96px; top: 84px; font: 400 48px/1.08 "Instrument Sans"; letter-spacing: -.03em; }
.x5 .lede { position: absolute; right: 96px; top: 92px; width: 420px; font-size: 16px; line-height: 1.55; color: #9aa0ad; }
.x5 .band { position: absolute; left: 96px; right: 96px; top: 248px; height: 410px; border-radius: 6px; border: 1px solid #23262e; background-image: radial-gradient(#23262e 1px, transparent 1px); background-size: 22px 22px; overflow: hidden; }
.x5 .band svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.x5 .caps { position: absolute; left: 96px; right: 96px; top: 700px; display: grid; grid-template-columns: repeat(3, 1fr); }
.x5 .caps div { padding: 0 32px; border-left: 1px solid #2a2d35; } .x5 .caps div:first-child { padding-left: 0; border: 0; }
.x5 .caps b { display: block; font: 600 15px/1.2 "Instrument Sans"; } .x5 .caps span { display: block; margin-top: 10px; font-size: 14px; line-height: 1.55; color: #8b92a0; }`,
    html: `<div class="stage x5">
  <h2>Turning voice notes<br>into structured data.</h2>
  <p class="lede">Murmur takes the raw audio your users record (noisy, mixed Urdu and English, three people talking at once) and returns clean text, speakers and timestamps over one API call.</p>
  <div class="band"><svg viewBox="0 0 1248 410" aria-hidden="true">
    <rect x="70" y="80" width="1100" height="250" rx="125" fill="#2b4cff"/>
    ${Array.from({ length: 180 }, (_, i) => { const x = 110 + ((i * 97) % 480), y = 100 + ((i * 53) % 210); return `<circle cx="${x}" cy="${y}" r="${1 + (i % 3)}" fill="#fff" opacity="${0.35 + (i % 5) * 0.12}"/>`; }).join("")}
    <circle cx="624" cy="205" r="150" fill="#0c0d10"/>${[120, 96, 72, 48].map((r) => `<circle cx="624" cy="205" r="${r}" fill="none" stroke="#2a2d35" stroke-width="2"/>`).join("")}<circle cx="624" cy="205" r="16" fill="#2b4cff"/>
    ${[0, 1, 2, 3, 4].map((k) => `<path d="M780 ${205 + (k - 2) * 6} ${Array.from({ length: 40 }, (_, i) => `L${780 + i * 10} ${205 + (k - 2) * 6 + Math.sin(i / 2.2 + k) * (30 - i * 0.6) * (k % 2 ? 1 : -1)}`).join(" ")}" fill="none" stroke="#fff" stroke-opacity="${0.25 + k * 0.15}" stroke-width="1.5"/>`).join("")}
  </svg></div>
  <div class="caps"><div><b>Noise removal in real time</b><span>Traffic, fans and generators stripped before transcription, in under 300ms.</span></div><div><b>A label for every voice</b><span>Up to 8 speakers told apart and named, even when they talk over each other.</span></div><div><b>Search the whole archive</b><span>Every word timestamped and indexed, so a 2-hour call opens at the right second.</span></div></div>
</div>`,
  }),

  // ---------------- switcher ----------------
  "accordion-visual": () => ({
    css: `.x6 { background: #eceef0; color: #14181d; }
.x6 .panel { position: absolute; left: 72px; right: 72px; top: 44px; bottom: 44px; border-radius: 30px; background: #fbfbfa; }
.x6 h2 { position: absolute; left: 0; right: 0; top: 106px; text-align: center; font: 500 46px/1 "Instrument Sans"; letter-spacing: -.03em; }
.x6 .list { position: absolute; left: 168px; top: 300px; width: 500px; display: grid; gap: 14px; }
.x6 .it { border: 1px solid #e3e5e8; border-radius: 16px; padding: 22px 26px; font: 600 19px/1.2 "Instrument Sans"; color: #737a85; }
.x6 .it.on { background: #fff; color: #14181d; border-color: #d5d9de; box-shadow: 0 14px 30px rgba(20, 30, 40, .08); }
.x6 .it.on span { display: block; margin-top: 10px; font: 400 15px/1.5 "Instrument Sans"; color: #5d6470; }
.x6 .vis { position: absolute; right: 168px; top: 222px; width: 480px; height: 560px; border-radius: 26px; overflow: hidden; }
.x6 .vis img { width: 100%; height: 100%; object-fit: cover; object-position: 40% 50%; }
.x6 .ui { position: absolute; left: 48px; right: 48px; bottom: 44px; background: rgba(255, 255, 255, .86); backdrop-filter: blur(10px); border-radius: 18px; padding: 14px; display: grid; gap: 8px; box-shadow: 0 20px 40px rgba(0, 0, 0, .18); }
.x6 .ui div { display: flex; align-items: center; gap: 12px; background: #fff; border-radius: 12px; padding: 10px 12px; font-size: 14px; }
.x6 .ui i { width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; color: #fff; }
.x6 .ui b { margin-left: auto; font-weight: 600; } .x6 .ui small { display: block; font-size: 11px; color: #8a919c; }`,
    html: `<div class="stage x6"><div class="panel"></div>
  <h2>Core features</h2>
  <div class="list"><div class="it on">Spending by shop<span>See where the month went: every card payment grouped by shop, with the five that grew fastest.</span></div><div class="it">Wallet sync with JazzCash and Easypaisa</div><div class="it">Save-up rules</div><div class="it">Bill reminders three days early</div></div>
  <div class="vis">${img("payPhone", "", 1000)}<div class="ui">
    <div><i style="background:#2f9d62">${icon("cup", 16)}</i><span>Groceries<small>Imtiaz, Al-Fatah</small></span><b>PKR 41,200</b></div>
    <div><i style="background:#e8743b">${icon("card", 16)}</i><span>Fuel<small>PSO, Shell</small></span><b>PKR 18,600</b></div>
    <div><i style="background:#6a52d8">${icon("screen", 16)}</i><span>Subscriptions<small>4 active</small></span><b>PKR 6,150</b></div></div></div>
</div>`,
  }),
  "index-preview": () => ({
    css: `.x7 { background: #f6f5f2; color: #141414; }
.x7 h2 { position: absolute; left: 0; right: 0; top: 70px; text-align: center; font: 500 50px/1.05 "Instrument Sans"; letter-spacing: -.035em; }
.x7 .cnt { position: absolute; left: 96px; top: 460px; font: 500 64px/1 "Instrument Sans"; letter-spacing: -.04em; color: #d8452b; }
.x7 .cnt small { display: block; margin-top: 8px; font: 500 14px/1 "JetBrains Mono"; color: #8a877f; letter-spacing: .04em; }
.x7 .fr { position: absolute; left: 280px; top: 250px; width: 420px; height: 540px; border-radius: 20px; background: #111; padding: 14px; }
.x7 .fr img { width: 100%; height: 100%; object-fit: cover; border-radius: 10px; }
.x7 .fr .tg { position: absolute; left: 30px; bottom: 30px; padding: 7px 12px; border-radius: 99px; background: #fff; font: 500 12px/1 "Instrument Sans"; }
.x7 .lab { position: absolute; left: 790px; top: 252px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .12em; color: #8a877f; }
.x7 .idx { position: absolute; left: 790px; right: 96px; top: 284px; }
.x7 .idx li { display: flex; justify-content: space-between; align-items: center; height: 96px; border-bottom: 1px solid #dedbd4; font: 500 38px/1 "Instrument Sans"; letter-spacing: -.03em; color: #b9b6ae; }
.x7 .idx li i { font-style: normal; font-size: 24px; }
.x7 .idx .on { color: #141414; }`,
    html: `<div class="stage x7">
  <h2>Dentistry built on<br>the right equipment.</h2>
  <p class="cnt">03<small>/ 05</small></p>
  <div class="fr">${img("xray", "", 900, "", "A dentist reading a patient's digital X-ray on a lightbox")}<span class="tg">Digital X-ray · 90% less radiation</span></div>
  <p class="lab">TECHNOLOGY</p>
  <ul class="idx"><li>Intra-oral camera<i>↗</i></li><li>Soft-tissue laser<i>↗</i></li><li class="on">Digital X-ray<i>↗</i></li><li>Same-day crowns<i>↗</i></li><li>3D jaw scans<i>↗</i></li></ul>
</div>`,
  }),
  "tabbed-photo-panel": () => ({
    css: `.x8 { background: #120d0b; color: #fff; }
.x8 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 45%; }
.x8 .sh { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(14, 9, 7, .82), rgba(14, 9, 7, .35) 55%, rgba(14, 9, 7, .15)), linear-gradient(transparent 55%, rgba(14, 9, 7, .7)); }
.x8 h2 { position: absolute; left: 88px; top: 88px; font: 300 54px/1.06 "Instrument Sans"; letter-spacing: -.03em; }
.x8 .tabs { position: absolute; left: 88px; right: 88px; bottom: 72px; display: grid; grid-template-columns: 1fr 1fr 2.1fr; gap: 16px; align-items: end; }
.x8 .tb { height: 120px; border-radius: 18px; padding: 24px 26px; background: rgba(255, 255, 255, .12); backdrop-filter: blur(14px); border: 1px solid rgba(255, 255, 255, .18); font: 400 30px/1 "Instrument Serif"; }
.x8 .tb.on { height: 300px; background: #fbf7f2; color: #241a16; border: 0; display: grid; align-content: space-between; }
.x8 .tb.on b { font: 400 40px/1 "Instrument Serif"; } .x8 .tb.on p { font: 400 16px/1.55 "Instrument Sans"; color: #5e5049; max-width: 460px; }
.x8 .go { justify-self: start; display: inline-flex; align-items: center; height: 48px; padding: 0 22px; border-radius: 99px; background: #241a16; color: #fff; font: 500 15px/1 "Instrument Sans"; }`,
    html: `<div class="stage x8">
  ${img("meditate", "bg", 1800)}<span class="sh"></span>
  <h2>Hormone care built<br>around your stage.</h2>
  <div class="tabs"><div class="tb">Cycle</div><div class="tb">Pregnancy</div>
    <div class="tb on"><b>Perimenopause</b><p>Log hot flushes, sleep and mood in ten seconds a day; after four weeks you see what makes them worse, and a gynaecologist reviews it with you.</p><span class="go">Start a free month</span></div></div>
</div>`,
  }),

  // ---------------- scroll-story ----------------
  "sticky-copy-photos": () => ({
    css: `.x9 { background: #fdfcfa; color: #121212; }
.x9 .card { position: absolute; left: 120px; top: 130px; width: 520px; height: 560px; border-radius: 30px; background: #eeedf0; padding: 64px 56px; }
.x9 .card h2 { font: 800 42px/1.02 "Archivo"; letter-spacing: -.02em; text-transform: uppercase; }
.x9 .card p { margin-top: 24px; font-size: 17px; line-height: 1.55; color: #55545a; max-width: 380px; }
.x9 .dots { position: absolute; left: 56px; bottom: 52px; display: flex; gap: 8px; } .x9 .dots i { width: 8px; height: 8px; border-radius: 50%; background: #c9c8ce; } .x9 .dots i:first-child { width: 26px; border-radius: 4px; background: #121212; }
.x9 .stk { position: absolute; left: 0; top: 96px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .1em; color: #a09fa6; transform: rotate(-90deg) translate(-200px, 60px); transform-origin: 0 0; }
.x9 .pic { position: absolute; left: 720px; width: 520px; border-radius: 30px; overflow: hidden; }
.x9 .pic img { width: 100%; height: 100%; object-fit: cover; }
.x9 .chip2 { position: absolute; left: 40px; right: 40px; bottom: 36px; display: flex; align-items: center; gap: 14px; padding: 14px 16px; background: #fff; border-radius: 16px; box-shadow: 0 18px 40px rgba(0, 0, 0, .2); font-size: 14px; }
.x9 .chip2 i { width: 36px; height: 36px; border-radius: 50%; background: #127a4a; color: #fff; display: grid; place-items: center; font-style: normal; }
.x9 .chip2 b { display: block; font-size: 15px; } .x9 .chip2 small { color: #77767d; } .x9 .chip2 em { margin-left: auto; font-style: normal; font-weight: 600; }`,
    html: `<div class="stage x9">
  <span class="stk">STICKS WHILE THE PHOTOS SCROLL ↓</span>
  <div class="card"><h2>Spend abroad<br>in rupees</h2><p>Pay in euros, lira or dirhams straight from your rupee balance at the rate you saw this morning. No card fee, no bank calling to ask if it was you.</p><span class="dots"><i></i><i></i><i></i><i></i></span></div>
  <div class="pic" style="top:96px;height:560px">${img("payPhone", "", 1000)}<div class="chip2"><i>✓</i><span><b>Paid in Lisbon</b><small>Café A Brasileira · today 10:41</small></span><em>€4.20</em></div></div>
  <div class="pic" style="top:690px;height:400px">${img("beach", "", 1000)}</div>
</div>`,
  }),
  "sticky-device-steps": () => ({
    css: `.x10 { background: #f7f7f4; color: #101114; }
.x10 .phone { position: absolute; left: 150px; top: 80px; width: 340px; height: 700px; border-radius: 52px; background: #101114; padding: 14px; box-shadow: 0 40px 80px rgba(16, 17, 20, .22); }
.x10 .scr { position: relative; width: 100%; height: 100%; border-radius: 40px; background: #fff; overflow: hidden; padding: 58px 22px 22px; }
.x10 .scr .isl { position: absolute; left: 50%; top: 14px; width: 104px; height: 30px; margin-left: -52px; border-radius: 20px; background: #101114; }
.x10 .scr .top { display: flex; justify-content: space-between; font: 600 16px/1 "Instrument Sans"; }
.x10 .amt { margin-top: 40px; padding: 26px 0; border-radius: 18px; background: #f3f2f7; text-align: center; font: 600 48px/1 "Instrument Sans"; letter-spacing: -.03em; }
.x10 .amt small { display: block; margin-top: 10px; font: 400 14px/1 "Instrument Sans"; color: #82828c; letter-spacing: 0; }
.x10 .from { margin: 16px auto 0; width: max-content; padding: 8px 14px; border-radius: 99px; background: #eaf7ef; color: #127a4a; font: 600 13px/1 "Instrument Sans"; }
.x10 .keys { margin-top: 26px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px 0; text-align: center; font: 500 24px/1 "Instrument Sans"; }
.x10 .cont { position: absolute; left: 22px; right: 22px; bottom: 26px; height: 54px; border-radius: 16px; background: #4b2fd9; color: #fff; display: grid; place-items: center; font: 600 16px/1 "Instrument Sans"; }
.x10 h2 { position: absolute; left: 640px; top: 120px; font: 500 64px/1 "Instrument Sans"; letter-spacing: -.04em; }
.x10 .ln { position: absolute; left: 640px; top: 270px; font-size: 18px; color: #5d5e66; }
.x10 .pic { position: absolute; left: 640px; right: 96px; top: 330px; height: 420px; border-radius: 22px; overflow: hidden; } .x10 .pic img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
.x10 .nx { position: absolute; left: 640px; top: 800px; font: 500 40px/1 "Instrument Sans"; letter-spacing: -.03em; color: #c2c2c8; }`,
    html: `<div class="stage x10">
  <div class="phone"><div class="scr"><span class="isl"></span><p class="top"><span>Add money</span><span>✕</span></p><p class="amt">$100.00<small>≈ PKR 27,880</small></p><p class="from">From USD ▾</p><div class="keys">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "·", "0", "⌫"].map((k) => `<span>${k}</span>`).join("")}</div><span class="cont">Continue</span></div></div>
  <h2>Fund it in<br>any currency.</h2>
  <p class="ln">Top up from a dollar salary, a pound refund or a dirham transfer; it lands in rupees.</p>
  <div class="pic">${img("window", "", 1200)}</div>
  <p class="nx">Split a bill in one tap.</p>
</div>`,
  }),
  "card-shuffle": () => ({
    css: `.x11 { background: #f7f2ea; color: #1b1714; }
.x11 .lbl { position: absolute; left: 88px; top: 64px; display: flex; align-items: center; gap: 10px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .1em; color: #6d655c; }
.x11 .lbl i { width: 8px; height: 8px; border-radius: 50%; background: #6d655c; }
.x11 .rail { position: absolute; left: 92px; top: 250px; height: 420px; width: 1px; background: #d9d0c3; }
.x11 .rail i { position: absolute; left: -4px; width: 9px; height: 9px; border-radius: 50%; background: #f7f2ea; border: 1px solid #b9ad9c; } .x11 .rail i.on { background: #e8622c; border-color: #e8622c; }
.x11 .num { position: absolute; left: 168px; top: 268px; font: 500 34px/1 "Instrument Sans"; color: #e8622c; }
.x11 h2 { position: absolute; left: 168px; top: 330px; font: 800 64px/.96 "Archivo"; letter-spacing: -.02em; text-transform: uppercase; }
.x11 .tx { position: absolute; left: 168px; top: 490px; width: 400px; font-size: 18px; line-height: 1.55; color: #5e564d; }
.x11 .lm { position: absolute; left: 168px; top: 600px; font: 600 14px/1 "Instrument Sans"; letter-spacing: .08em; }
.x11 .cd { position: absolute; width: 380px; height: 500px; border-radius: 18px; overflow: hidden; box-shadow: 0 30px 60px rgba(40, 25, 10, .22); }
.x11 .cd img { width: 100%; height: 100%; object-fit: cover; }
.x11 .front { background: #1d1a17; color: #efe6d8; padding: 34px; display: grid; align-content: space-between; }
.x11 .front b { font: 400 120px/1 "Bodoni Moda"; } .x11 .front p { font: 500 14px/1.5 "Instrument Sans"; letter-spacing: .12em; text-transform: uppercase; color: #b7ab99; }`,
    html: `<div class="stage x11">
  <p class="lbl"><i></i>OUR SERVICES</p>
  <span class="rail"><i class="on" style="top:24px"></i><i style="top:140px"></i><i style="top:256px"></i><i style="top:372px"></i></span>
  <p class="num">01</p>
  <h2>Brand<br>identity</h2>
  <p class="tx">Marks, type and colour that still look right in ten years, with a guide your next hire can follow without calling us.</p>
  <p class="lm">LEARN MORE »</p>
  <div class="cd" style="left:930px;top:140px;transform:rotate(10deg)">${img("tablet", "", 800)}</div>
  <div class="cd" style="left:880px;top:160px;transform:rotate(5deg)">${img("sketch", "", 800)}</div>
  <div class="cd" style="left:830px;top:180px;transform:rotate(0)">${img("swatches", "", 800)}</div>
  <div class="cd front" style="left:780px;top:200px;transform:rotate(-5deg)"><b>N.</b><p>Nashr Studio<br>Identity system · 2026</p></div>
</div>`,
  }),

  // ---------------- numbered ----------------
  "big-numeral-tiles": () => ({
    css: `.x12 { background: #0e1a12; color: #fff; }
.x12 .panel { position: absolute; left: 56px; right: 56px; top: 36px; bottom: 36px; border-radius: 34px; background: radial-gradient(ellipse 70% 60% at 50% 0%, #e9f7d8, #cdeab3 60%, #b7dd98); }
.x12 .lbl { position: absolute; left: 0; right: 0; top: 76px; text-align: center; } .x12 .lbl span { padding: 7px 14px; border-radius: 99px; background: #fff; color: #183a12; font: 500 13px/1 "Instrument Sans"; }
.x12 h2 { position: absolute; left: 0; right: 0; top: 118px; text-align: center; font: 600 44px/1.08 "Instrument Sans"; letter-spacing: -.03em; color: #10230c; }
.x12 .sub { position: absolute; left: 0; right: 0; top: 230px; text-align: center; font-size: 16px; color: #3f5a35; }
.x12 .g { position: absolute; left: 230px; right: 230px; top: 286px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; }
.x12 .tile { grid-column: span 2; height: 250px; border-radius: 16px; background: #0f1a0d; padding: 0 22px 20px; display: grid; align-content: end; }
.x12 .tile.w { grid-column: span 3; height: 220px; }
.x12 .tile .n { position: absolute; margin: 0; left: 18px; top: -26px; font: 900 190px/1 "Archivo"; font-stretch: 80%; letter-spacing: -.04em; color: #9fdc74; opacity: .9; }
.x12 .tile b { position: relative; font: 600 17px/1.2 "Instrument Sans"; } .x12 .tile span { position: relative; margin-top: 6px; font-size: 13px; line-height: 1.45; color: #a9b8a2; }
.x12 .go { position: absolute; left: 0; right: 0; bottom: 72px; text-align: center; } .x12 .go span { display: inline-flex; height: 46px; align-items: center; padding: 0 22px; border-radius: 99px; background: #1f6a1a; color: #fff; font: 500 15px/1 "Instrument Sans"; }`,
    html: `<div class="stage x12"><div class="panel"></div>
  <p class="lbl"><span>Likho for WhatsApp</span></p>
  <h2>Why it beats typing out<br>a voice note yourself.</h2>
  <p class="sub">Forward a voice note to Likho; the text is back before you finish your chai.</p>
  <div class="g">
    <div class="tile"><span class="n">1</span><b>Accurate in Urdu and English</b><span>Including the mix of both in one sentence.</span></div>
    <div class="tile"><span class="n">2</span><b>A summary in one tap</b><span>A 6-minute note becomes four lines.</span></div>
    <div class="tile"><span class="n">3</span><b>Free for 30 notes a month</b><span>No card to start.</span></div>
    <div class="tile w"><span class="n">4</span><b>Private by default</b><span>Audio is deleted the moment the text is back.</span></div>
    <div class="tile w"><span class="n">5</span><b>40 languages</b><span>Punjabi, Sindhi and Pashto included.</span></div>
  </div>
  <p class="go"><span>Try it on a voice note</span></p>
</div>`,
  }),
  "proof-bars": () => ({
    css: `.x13 { background: #f5f6fa; color: #0f1630; }
.x13 .wrap { position: absolute; left: 96px; right: 96px; top: 64px; bottom: 64px; border-radius: 26px; background: #fff; box-shadow: 0 20px 60px rgba(20, 30, 70, .06); }
.x13 .bars { position: absolute; left: 152px; right: 152px; top: 120px; display: grid; gap: 14px; }
.x13 .tr { height: 104px; border-radius: 12px; background: #e9eeff; }
.x13 .br { height: 100%; border-radius: 12px; background: #1f45e8; color: #fff; display: flex; align-items: center; justify-content: space-between; padding: 0 30px; }
.x13 .br p { font-size: 15px; line-height: 1.4; max-width: 360px; } .x13 .br b { font: 300 68px/1 "Instrument Sans"; letter-spacing: -.04em; }
.x13 h2 { position: absolute; left: 152px; top: 530px; width: 480px; font: 700 30px/1.15 "Archivo"; text-transform: uppercase; letter-spacing: -.005em; }
.x13 .rp { position: absolute; left: 152px; top: 680px; display: inline-flex; align-items: center; gap: 10px; font: 600 13px/1 "Instrument Sans"; letter-spacing: .08em; color: #1f45e8; }
.x13 .rp i { width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid #1f45e8; display: grid; place-items: center; font-style: normal; }
.x13 .para { position: absolute; right: 152px; top: 536px; width: 400px; font-size: 16px; line-height: 1.6; color: #4d5470; }
.x13 .src { position: absolute; right: 152px; top: 688px; font-size: 13px; color: #8a90a6; }`,
    html: `<div class="stage x13"><div class="wrap"></div>
  <div class="bars">
    <div class="tr"><div class="br" style="width:98%"><p>of clients said they felt heard and understood in their first session.</p><b>98%</b></div></div>
    <div class="tr"><div class="br" style="width:88%"><p>noticed they felt better within the first six weeks.</p><b>88%</b></div></div>
    <div class="tr"><div class="br" style="width:71%"><p>kept seeing their therapist after six months.</p><b>71%</b></div></div>
  </div>
  <h2>How 2,400 clients found their footing in therapy</h2>
  <p class="para">We asked every client who started with Sukoon in 2025 the same three questions at week one, week six and month six. These are the answers, unedited.</p>
  <p class="rp"><i>→</i>READ THE 2026 REPORT</p>
  <p class="src">Survey of 2,412 clients, Jan–Dec 2025.</p>
</div>`,
  }),
  "numbered-pillars": () => ({
    css: `.x14 { background: #f8f5f1; color: #2b1720; }
.x14 .lbl { position: absolute; left: 100px; top: 76px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .14em; color: #8d7680; }
.x14 h2 { position: absolute; left: 100px; top: 104px; font: 400 46px/1.08 "Bodoni Moda"; letter-spacing: -.01em; }
.x14 .cols { position: absolute; left: 100px; right: 100px; top: 236px; height: 600px; display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid #e5ddd6; border-radius: 4px; overflow: hidden; background: #fff; }
.x14 .pl { position: relative; border-left: 1px solid #ece5de; display: grid; place-content: center; justify-items: center; gap: 18px; text-align: center; padding: 0 30px; color: #2b1720; }
.x14 .pl:first-child { border-left: 0; }
.x14 .pl b { font: 400 76px/1 "Bodoni Moda"; } .x14 .pl svg { color: #b48b98; }
.x14 .pl h3 { font: 400 26px/1.15 "Bodoni Moda"; } .x14 .pl p { font-size: 13px; line-height: 1.5; color: #8d7680; }
.x14 .pl.on { color: #fff; background: #8b2252; } .x14 .pl.on img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; mix-blend-mode: luminosity; opacity: .28; }
.x14 .pl.on > *:not(img) { position: relative; } .x14 .pl.on svg { color: #f2c6d6; } .x14 .pl.on p { color: #f2d9e2; }
.x14 .pg { position: absolute; left: 100px; right: 100px; bottom: 28px; display: flex; justify-content: space-between; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .12em; color: #a8949c; }`,
    html: `<div class="stage x14">
  <p class="lbl">WHERE WE WORK</p>
  <h2>Four ways to see us.</h2>
  <div class="cols">
    <div class="pl"><b>01</b>${ornament()}<h3>Private<br>clinic</h3><p>Gulberg III, six chairs,<br>open until 9 pm.</p></div>
    <div class="pl on">${img("dentalRoom", "", 700)}<b>02</b>${ornament()}<h3>Visiting<br>patients</h3><p>Fly in from Dubai or London;<br>we plan the visit around one week.</p></div>
    <div class="pl"><b>03</b>${ornament()}<h3>Referral<br>partners</h3><p>Dentists who send us implant<br>and surgery cases.</p></div>
    <div class="pl"><b>04</b>${ornament()}<h3>Our<br>team</h3><p>Eleven dentists, four of them<br>specialist surgeons.</p></div>
  </div>
  <p class="pg"><span>MEHR DENTAL GROUP</span><span>HOVER A PANEL</span></p>
</div>`,
  }),

  // ---------------- editorial-list ----------------
  "service-index-rows": () => ({
    css: `.x15 { background: #fafaf8; color: #161616; }
.x15 .lbl { position: absolute; left: 140px; top: 150px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .14em; color: #8d8b85; }
.x15 h2 { position: absolute; left: 140px; top: 178px; font: 600 40px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.x15 .note { position: absolute; right: 140px; top: 174px; width: 360px; font-size: 15px; line-height: 1.55; color: #6e6c66; }
.x15 .rows { position: absolute; left: 140px; right: 140px; top: 300px; display: grid; gap: 12px; }
.x15 .rw { display: grid; grid-template-columns: 90px 1fr 1fr 40px; align-items: center; height: 96px; padding: 0 32px; border-radius: 14px; background: #f1f0ec; }
.x15 .rw span { font: 500 16px/1 "JetBrains Mono"; color: #8d8b85; } .x15 .rw b { font: 500 26px/1 "Instrument Sans"; letter-spacing: -.02em; }
.x15 .rw small { font-size: 15px; color: #7c7a74; } .x15 .rw i { font-style: normal; font-size: 28px; color: #e2542b; justify-self: end; }
.x15 .rw.on { background: #fde9e1; }`,
    html: `<div class="stage x15">
  <p class="lbl">SERVICES</p>
  <h2>What we build for clients</h2>
  <p class="note">Kora is four people in Islamabad. We take two projects a month, so the person you brief is the person who builds it.</p>
  <div class="rows">
    <div class="rw on"><span>01</span><b>Websites and builds</b><small>Strategy, UX, Webflow</small><i>↗</i></div>
    <div class="rw"><span>02</span><b>Relaunch</b><small>Audit, copy, redesign</small><i>↗</i></div>
    <div class="rw"><span>03</span><b>Care plans</b><small>Hosting, updates, monthly report</small><i>↗</i></div>
    <div class="rw"><span>04</span><b>Brand refresh</b><small>Logo, type, colour</small><i>↗</i></div>
  </div>
</div>`,
  }),
  "photo-numbered-list": () => ({
    css: `.x16 { background: #ede4d6; color: #3a2a1e; }
.x16 .bot { position: absolute; right: -150px; bottom: -170px; width: 520px; height: 520px; color: #e2d6c2; }
.x16 .ph { position: absolute; left: 120px; top: 120px; width: 460px; height: 660px; border-radius: 240px 240px 18px 18px; overflow: hidden; background: #d8c9b2; }
.x16 .ph img { width: 100%; height: 100%; object-fit: cover; object-position: 55% 50%; }
.x16 h2 { position: absolute; left: 700px; top: 120px; font: 400 40px/1 "Instrument Serif"; letter-spacing: -.01em; }
.x16 ol { position: absolute; left: 700px; right: 140px; top: 210px; display: grid; gap: 26px; }
.x16 li { display: grid; grid-template-columns: 64px 1fr; }
.x16 li b { font: 400 28px/1 "Instrument Serif"; color: #9a6f4c; } .x16 li h3 { font: 400 24px/1.1 "Instrument Serif"; }
.x16 li p { grid-column: 2; margin-top: 6px; font-size: 15px; line-height: 1.5; color: #6d5a4a; max-width: 440px; }`,
    html: `<div class="stage x16">
  ${botanical("bot abs")}
  <div class="ph">${img("yogaStretch", "", 900, "", "A woman holding a deep side stretch on a mat by a window")}</div>
  <h2>Why yoga, why here</h2>
  <ol>
    <li><b>01.</b><h3>Less stress</h3><p>Slow breathing for ten minutes lowers your heart rate before the first pose.</p></li>
    <li><b>02.</b><h3>Better flexibility</h3><p>Most members touch their toes by week six, whatever they could do at week one.</p></li>
    <li><b>03.</b><h3>Deeper sleep</h3><p>The 9 pm yin class ends in the dark, with no phones in the room.</p></li>
    <li><b>04.</b><h3>A stronger back</h3><p>Every class works the muscles that a desk job switches off.</p></li>
    <li><b>05.</b><h3>A calmer week</h3><p>Three classes a week, booked from your phone, never more than 14 people.</p></li>
  </ol>
</div>`,
  }),
  "hairline-spec-grid": () => ({
    css: `.x17 { background: #f6f6f4; color: #141414; }
.x17 .lbl { position: absolute; left: 96px; top: 64px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .14em; color: #858580; }
.x17 h2 { position: absolute; left: 96px; top: 92px; font: 500 46px/1.06 "Instrument Sans"; letter-spacing: -.035em; }
.x17 .par { position: absolute; left: 820px; top: 92px; width: 420px; font-size: 16px; line-height: 1.55; color: #5f5f5a; }
.x17 .btn { position: absolute; left: 820px; top: 190px; display: inline-flex; height: 44px; align-items: center; padding: 0 18px; border-radius: 8px; background: #e6532d; color: #fff; font: 500 14px/1 "Instrument Sans"; }
.x17 .band { position: absolute; left: 96px; right: 96px; top: 268px; height: 230px; border-radius: 10px; overflow: hidden; background: #ededea; }
.x17 .band svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.x17 .g { position: absolute; left: 96px; right: 96px; top: 540px; display: grid; grid-template-columns: repeat(3, 1fr); }
.x17 .c { padding: 26px 34px 26px 0; display: grid; gap: 10px; align-content: start; }
.x17 .c:nth-child(3n + 2), .x17 .c:nth-child(3n) { padding-left: 34px; border-left: 1px solid #dcdcd7; }
.x17 .c:nth-child(-n + 3) { border-bottom: 1px solid #dcdcd7; }
.x17 .c b { font: 600 16px/1.2 "Instrument Sans"; } .x17 .c span { font-size: 14px; line-height: 1.5; color: #6a6a65; }`,
    html: `<div class="stage x17">
  <p class="lbl">DESIGN SERVICES</p>
  <h2>Design for what<br>you actually sell.</h2>
  <p class="par">Tarz is a product and brand studio in Lahore. We start with your sales calls and your support inbox, then design the pages that answer them.</p>
  <span class="btn">Book a 20-minute call</span>
  <div class="band"><svg viewBox="0 0 1248 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#cfcfca" stroke-width="1">${Array.from({ length: 25 }, (_, i) => `<line x1="${624 + (i - 12) * 34}" y1="40" x2="${624 + (i - 12) * 160}" y2="230"/>`).join("")}${[60, 86, 118, 158, 206].map((y) => `<line x1="0" y1="${y}" x2="1248" y2="${y}"/>`).join("")}</g>
    <g transform="translate(624 112)"><path d="M0 -86 L62 -20 L38 70 L-38 70 L-62 -20 Z" fill="#1b1b1d"/><path d="M0 -86 L62 -20 L0 6 Z" fill="#3a3a40"/><path d="M0 -86 L-62 -20 L0 6 Z" fill="#26262b"/><path d="M0 6 L62 -20 L38 70 Z" fill="#e6532d"/><path d="M0 6 L-62 -20 L-38 70 Z" fill="#b63f22"/><path d="M0 6 L38 70 L-38 70 Z" fill="#7a2a16"/></g></svg></div>
  <div class="g">
    <div class="c">${icon("search")}<b>Research first</b><span>Two weeks with your customers before anyone opens Figma.</span></div>
    <div class="c">${icon("layers")}<b>Brand systems</b><span>Type, colour and components in one file your team owns.</span></div>
    <div class="c">${icon("screen")}<b>Responsive builds</b><span>Every page checked at 375, 768 and 1440 before launch.</span></div>
    <div class="c">${icon("people")}<b>Workshops</b><span>Half-day sessions with sales and support in the room.</span></div>
    <div class="c">${icon("clock")}<b>Fixed dates</b><span>A demo every Thursday and a launch date in the contract.</span></div>
    <div class="c">${icon("loop")}<b>Ongoing support</b><span>Twelve hours a month after launch, rolled over if unused.</span></div>
  </div>
</div>`,
  }),
  "amenity-ledger": () => ({
    css: `.x18 { background: #f4f1ea; color: #1f2a2c; }
.x18 h2 { position: absolute; left: 96px; top: 72px; font: 400 92px/1 "Instrument Serif"; letter-spacing: -.01em; }
.x18 .par { position: absolute; left: 96px; top: 200px; width: 700px; font: 400 23px/1.45 "Instrument Serif"; color: #44514f; }
.x18 .cols { position: absolute; left: 96px; top: 420px; width: 820px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.x18 .cols b { display: block; padding-bottom: 14px; margin-bottom: 6px; border-bottom: 1px solid #d6d0c4; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .16em; color: #6f7b78; }
.x18 .cols li { display: flex; align-items: center; gap: 12px; height: 46px; font-size: 16px; }
.x18 .cols li small { margin-left: auto; font-size: 13px; color: #8a938f; }
.x18 .ph { position: absolute; right: 96px; top: 72px; width: 400px; height: 756px; border-radius: 6px; overflow: hidden; } .x18 .ph img { width: 100%; height: 100%; object-fit: cover; }
.x18 .more { position: absolute; left: 96px; top: 806px; font: italic 400 20px/1 "Instrument Serif"; color: #2f6f73; }`,
    html: `<div class="stage x18">
  <h2>Amenities</h2>
  <p class="par">Guests at Sea Breeze start the day with a swim before the heat, eat grilled hamour on the roof at sunset, and fall asleep to the sea through the shutters. Here is everything on the property.</p>
  <div class="cols">
    <div><b>WELLNESS</b><ul><li>${icon("drop")}Spa, four rooms<small>10–10</small></li><li>${icon("wave")}Pool<small>heated, 28°</small></li><li>${icon("dumbbell")}Gym<small>24h</small></li><li>${icon("leaf")}Yoga deck<small>7 am</small></li></ul></div>
    <div><b>DINING</b><ul><li>${icon("cup")}Café<small>7–11</small></li><li>${icon("sun")}Rooftop grill<small>sunset</small></li><li>${icon("bed")}Room service<small>24h</small></li><li>${icon("star")}Chef's table<small>Fri</small></li></ul></div>
    <div><b>OUTDOORS</b><ul><li>${icon("boat")}Boat trips<small>daily</small></li><li>${icon("sun")}Private beach</li><li>${icon("leaf")}Cliff walk<small>3 km</small></li><li>${icon("drop")}Snorkelling<small>gear free</small></li></ul></div>
  </div>
  <p class="more">See the full list of 26 amenities →</p>
  <div class="ph">${img("palmsPool", "", 900, "", "The resort pool at dusk with palms along the edge")}</div>
</div>`,
  }),

  // ---------------- the-thing ----------------
  "product-spec-sheet": () => ({
    css: `.x19 { background: #0d0f0e; color: #ecebe6; }
.x19 .pr { position: absolute; left: -120px; top: -40px; width: 860px; height: 980px; object-fit: cover; object-position: 50% 50%; -webkit-mask-image: linear-gradient(90deg, #000 70%, transparent); mask-image: linear-gradient(90deg, #000 70%, transparent); }
.x19 .lb { position: absolute; left: 790px; top: 168px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .18em; color: #c9a26a; }
.x19 h2 { position: absolute; left: 790px; top: 200px; font: 400 58px/1.04 "Bodoni Moda"; letter-spacing: -.01em; }
.x19 .par { position: absolute; left: 790px; top: 352px; width: 470px; font-size: 16px; line-height: 1.6; color: #a5a59d; }
.x19 dl { position: absolute; left: 790px; top: 500px; width: 520px; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 30px 40px; }
.x19 dl div { border-top: 1px solid #2c2f2d; padding-top: 14px; }
.x19 dt { font: 500 11px/1 "JetBrains Mono"; letter-spacing: .16em; color: #7d7e78; } .x19 dd { margin: 10px 0 0; font-size: 16px; line-height: 1.4; }
.x19 .ix { position: absolute; right: 48px; top: 300px; display: grid; gap: 30px; font: 500 11px/1 "JetBrains Mono"; color: #5c5d58; } .x19 .ix .on { color: #c9a26a; }
.x19 .nm { position: absolute; left: 790px; top: 96px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .16em; color: #7d7e78; }`,
    html: `<div class="stage x19">
  ${img("watch", "pr", 1400, "", "A pre-owned automatic watch with a white dial and a brown leather strap")}
  <p class="nm">WAQT · CERTIFIED PRE-OWNED</p>
  <p class="lb">THE SERVICE</p>
  <h2>Opened, cleaned<br>and timed by hand</h2>
  <p class="par">Every watch we sell is taken apart by our watchmaker in Liberty Market before it goes on the site. This one now gains three seconds a day, and the strap is new.</p>
  <dl><div><dt>SERVICED</dt><dd>Full service, March 2026</dd></div><div><dt>ACCURACY</dt><dd>+3 seconds a day</dd></div><div><dt>BOX AND PAPERS</dt><dd>Both, with the 2019 receipt</dd></div><div><dt>WARRANTY</dt><dd>Two years, from us</dd></div></dl>
  <div class="ix"><span>01</span><span class="on">02</span><span>03</span><span>04</span></div>
</div>`,
  }),
  "photo-scatter-statement": () => ({
    css: `.x20 { background: #f7f5f1; color: #191919; }
.x20 .ph { position: absolute; overflow: hidden; } .x20 .ph img { width: 100%; height: 100%; object-fit: cover; }
.x20 .cp { position: absolute; font: 500 15px/1 "Instrument Sans"; letter-spacing: .06em; text-transform: uppercase; }
.x20 .cp small { display: block; margin-top: 8px; font: 400 13px/1 "Instrument Sans"; letter-spacing: 0; text-transform: none; color: #77746e; }
.x20 h2 { position: absolute; left: 0; right: 0; top: 380px; text-align: center; font: 500 50px/1.08 "Archivo"; font-stretch: 112%; letter-spacing: .01em; text-transform: uppercase; }
.x20 .brand { position: absolute; right: 64px; top: 40px; font: 600 15px/1 "Archivo"; letter-spacing: .08em; }`,
    html: `<div class="stage x20">
  <p class="brand">RAS VILLAS</p>
  <div class="ph" style="left:130px;top:80px;width:350px;height:230px">${img("villaPool", "", 800)}</div><p class="cp" style="left:130px;top:326px">The pool deck<small>Heated, open from 7 am</small></p>
  <div class="ph" style="right:150px;top:130px;width:330px;height:220px">${img("cliffPool", "", 800)}</div><p class="cp" style="right:150px;top:86px;text-align:right">Sea terrace<small>Over the cliff, west-facing</small></p>
  <h2>Six suites on a cliff<br>above the Arabian Sea</h2>
  <div class="ph" style="left:200px;top:540px;width:330px;height:220px">${img("suite", "", 800)}</div><p class="cp" style="left:200px;top:776px">The suites<small>Six of them, each with a terrace</small></p>
  <div class="ph" style="right:120px;top:520px;width:360px;height:240px">${img("dining", "", 800)}</div><p class="cp" style="right:120px;top:776px;text-align:right">The dining room<small>Seafood from the morning boats</small></p>
</div>`,
  }),
};
