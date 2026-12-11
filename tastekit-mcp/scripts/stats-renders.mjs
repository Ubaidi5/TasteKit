// Live renders of every stats recipe for the Stats Lab, drawn on the same 1440×900 stage as the hero renders
// (BASE_CSS), with real photos from Unsplash (each one checked by eye) and CSS/SVG drawings: a dot map, drawn
// units, charts and bars built from the numbers themselves. Every class inside a render starts with `nm` (desktop)
// so nothing collides with the shared lab chrome. Brands, figures, sources and dates are invented.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  house: "photo-1512917774080-9991f1c4c750", library: "photo-1521587760476-6c12a4b040da", haveli: "photo-1688850771112-57db075cca0c",
  lifter: "photo-1517836357463-d25dfeac3438", yoga: "photo-1575052814086-f385e2e2ad1b", boxer: "photo-1517438322307-e67111335449",
  dance: "photo-1524594152303-9fd13543fe6e", ev: "photo-1560958089-b8a1929cea89",
};
export const NPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 900, extra = "", alt = "") => `<img class="${cls}" src="${NPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;

/** A condensed display face for the big numbers (Big Shoulders Display). */
export const STATS_FONTS = "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@300..900&display=swap";

export const NUM_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure, .stage dl, .stage dd, .stage dt { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .nmx-cap { font: 500 12px/1.3 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .nmx-tn { font-variant-numeric: tabular-nums; }
.stage sup { font-size: .32em; vertical-align: top; position: relative; top: .25em; margin-left: 2px; }
`;

// ---------- drawings shared with the phone renders ----------
/** A rough outline of Pakistan (0–100 box) for the dot map, with the cities the map pins. */
const PK = [[52, 4], [64, 2], [74, 10], [78, 18], [70, 26], [66, 34], [70, 42], [64, 50], [58, 60], [60, 68], [54, 76], [50, 86], [40, 92], [30, 90], [18, 92], [6, 86], [10, 78], [20, 74], [24, 64], [30, 58], [38, 52], [42, 42], [48, 34], [46, 24], [50, 14]];
export const CITIES = [["Islamabad", 2, 57, 29], ["Lahore", 5, 67, 44], ["Peshawar", 1, 46, 27, true, true], ["Faisalabad", 2, 60, 47, false, true], ["Multan", 1, 52, 59], ["Karachi", 3, 30, 87]];
const inside = (x, y) => {
  let c = false;
  for (let i = 0, j = PK.length - 1; i < PK.length; j = i++) {
    const [xi, yi] = PK[i], [xj, yj] = PK[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
/** A dot-matrix map with pinned places; `pin` and `dot` are colours. Pins for places not open yet are hollow. */
export const dotMap = (w, { dot = "rgba(255,255,255,.22)", pin = "#f2b84b", ink = "#fff", labels = true, step = 2.4 } = {}) => {
  let dots = "";
  for (let y = 1; y < 96; y += step) for (let x = 2; x < 98; x += step) if (inside(x, y)) dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".62"/>`;
  const pins = CITIES.map(([name, n, x, y, soon, left]) => `<g transform="translate(${x} ${y})"><circle r="2.6" fill="none" stroke="${pin}" stroke-width=".5" opacity=".6"/><circle r="1.3" fill="${soon ? "none" : pin}" stroke="${pin}" stroke-width=".5"/>${labels ? `<text x="${left ? -3.4 : 3.4}" y="1.1" text-anchor="${left ? "end" : "start"}" font-size="3" fill="${ink}" font-family="Instrument Sans">${name} <tspan font-family="JetBrains Mono" fill="${pin}">${soon ? "2027" : n}</tspan></text>` : ""}</g>`).join("");
  return `<svg viewBox="0 0 100 96" width="${w}" height="${((w * 96) / 100).toFixed(0)}" aria-hidden="true"><g fill="${dot}">${dots}</g>${pins}</svg>`;
};
/** One drawn girl for the unit grid (viewBox 20×28). */
export const girl = (fill, stroke) => `<svg viewBox="0 0 20 28" aria-hidden="true"><circle cx="10" cy="6" r="4.4" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/><path d="M10 11.5c-4 0-6.6 3-7.2 9.6L2.4 26h15.2l-.4-4.9C16.6 14.5 14 11.5 10 11.5z" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
/** A 10×10 grid of units, `n` filled. */
export const unitGrid = (n, size, on, off, edge) => `<div style="display:grid;grid-template-columns:repeat(10,${size}px);gap:${Math.round(size * 0.32)}px ${Math.round(size * 0.26)}px">${Array.from({ length: 100 }, (_, i) => `<span style="display:block;width:${size}px;height:${(size * 1.4).toFixed(0)}px">${i < n ? girl(on, on) : girl(off, edge)}</span>`).join("")}</div>`;
/** An area chart from points [year, value], drawn into a w×h box with a zero baseline. */
export const areaChart = (pts, w, h, { max, line = "#0f766e", fill = "rgba(15,118,110,.12)", grid = "rgba(0,0,0,.08)", pins = [] } = {}) => {
  const x0 = pts[0][0], x1 = pts[pts.length - 1][0];
  const X = (x) => ((x - x0) / (x1 - x0)) * w, Y = (v) => h - (v / max) * h;
  const d = pts.map(([x, v], i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ");
  const lines = [0.25, 0.5, 0.75, 1].map((f) => `<line x1="0" x2="${w}" y1="${(h - f * h).toFixed(1)}" y2="${(h - f * h).toFixed(1)}" stroke="${grid}"/>`).join("");
  const pinSvg = pins.map(([x, label]) => { const v = pts.find((p) => p[0] === x)[1]; return `<g transform="translate(${X(x).toFixed(1)} ${Y(v).toFixed(1)})"><circle r="9" fill="#fff" stroke="${line}" stroke-width="2"/><text y="4.5" text-anchor="middle" font-size="12" font-family="JetBrains Mono" fill="${line}">${label}</text></g>`; }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" style="overflow:visible">${lines}<path d="${d} L${w} ${h} L0 ${h}Z" fill="${fill}"/><path d="${d}" fill="none" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>${pinSvg}<circle cx="${w}" cy="${Y(pts[pts.length - 1][1]).toFixed(1)}" r="5" fill="${line}"/></svg>`;
};
/** Ninety days of uptime bars; `bad` maps a day index to amber/red. */
export const dayBars = (n, w, h, { ok = "#3ecf8e", warn = "#f5a524", bad = { 29: 1, 61: 1 }, gap = 2 } = {}) => {
  const bw = (w - gap * (n - 1)) / n;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<rect x="${(i * (bw + gap)).toFixed(2)}" y="0" width="${bw.toFixed(2)}" height="${h}" rx="1.5" fill="${bad[i] ? warn : ok}"/>`).join("")}</svg>`;
};
/** Wordmarks for the client tiles (invented brands set in different faces). */
export const MARKS = {
  daraz: `<b style="font:800 24px/1 'Bricolage Grotesque';letter-spacing:-.03em">daraz</b>`,
  bykea: `<b style="font:700 22px/1 Archivo;font-stretch:120%">BYKEA</b>`,
  sapphire: `<b style="font:400 26px/1 'Bodoni Moda';font-style:italic">Sapphire</b>`,
  easypaisa: `<b style="font:600 22px/1 'Instrument Sans'">easypaisa</b>`,
  khaadi: `<b style="font:500 24px/1 Fraunces">khaadi</b>`,
  tcs: `<b style="font:800 24px/1 Archivo;letter-spacing:.12em">TCS</b>`,
};

export const RENDERS = {
  // ---------------- row ----------------
  "ruled-row": () => ({
    css: `.nm01 { background: #f3f1ec; color: #1b2624; }
.nm01 .nm-hd { position: absolute; left: 96px; right: 96px; top: 96px; display: flex; justify-content: space-between; align-items: flex-end; }
.nm01 .nm-hd h2 { font: 300 50px/1.02 Fraunces; letter-spacing: -.03em; max-width: 820px; } .nm01 .nm-hd .nmx-cap { color: #2f6f68; }
.nm01 .nm-row { position: absolute; left: 96px; right: 96px; top: 330px; height: 330px; display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid #1b2624; border-bottom: 1px solid rgba(27,38,36,.25); }
.nm01 .nm-c { padding: 44px 32px 0; border-left: 1px solid rgba(27,38,36,.2); } .nm01 .nm-c:first-child { padding-left: 0; border-left: 0; }
.nm01 .nm-n { font: 300 116px/.9 Fraunces; letter-spacing: -.05em; white-space: nowrap; } .nm01 .nm-n small { font-size: 40px; letter-spacing: -.02em; margin-left: 6px; } .nm01 sup { color: #2f6f68; font-family: "JetBrains Mono"; font-size: 16px; top: 8px; }
.nm01 .nm-l { margin-top: 26px; font-size: 17px; line-height: 1.4; color: #44514e; max-width: 220px; }
.nm01 .nm-src { position: absolute; left: 96px; right: 96px; top: 700px; display: flex; gap: 36px; font: 400 13px/1.5 "JetBrains Mono"; color: #6b7673; }`,
    html: `<div class="stage nm01">
  <div class="nm-hd"><h2>Four clinics, one standard of care.</h2><p class="nmx-cap">Shifa Dental · since 2009</p></div>
  <dl class="nm-row">
    <div class="nm-c"><dd class="nm-n nmx-tn">12,400<sup>1</sup></dd><dt class="nm-l">patients seen in 2025, across all four clinics</dt></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">4</dd><dt class="nm-l">clinics in Lahore: Gulberg, DHA, Johar Town, Model Town</dt></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">96%<sup>2</sup></dd><dt class="nm-l">of patients would come back to us</dt></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">11<small>min</small><sup>3</sup></dd><dt class="nm-l">average wait after your booked time</dt></div>
  </dl>
  <p class="nm-src"><span>1 Clinic records, Jan–Dec 2025</span><span>2 Survey of 1,180 patients, Jan 2026</span><span>3 Booked visits, Oct–Dec 2025</span></p>
</div>`,
  }),

  "hero-docked-bar": () => ({
    css: `.nm02 { background: #f5f2ec; color: #1c1a17; }
.nm02 .nm-ph { position: absolute; left: 0; right: 0; top: 0; height: 600px; object-fit: cover; width: 100%; }
.nm02 .nm-sh { position: absolute; left: 0; right: 0; top: 0; height: 600px; background: linear-gradient(90deg, rgba(14,12,10,.72), rgba(14,12,10,.15) 70%); }
.nm02 .nm-nav { position: absolute; left: 80px; right: 80px; top: 34px; display: flex; justify-content: space-between; color: #fff; font-size: 15px; } .nm02 .nm-nav b { font: 600 20px/1 Fraunces; }
.nm02 .nm-hd { position: absolute; left: 80px; top: 170px; color: #fff; } .nm02 h2 { font: 400 76px/.98 Fraunces; letter-spacing: -.035em; max-width: 640px; }
.nm02 .nm-bt { display: inline-flex; margin-top: 30px; height: 52px; padding: 0 26px; align-items: center; border-radius: 999px; background: #fff; color: #1c1a17; font-weight: 600; }
.nm02 .nm-bar { position: absolute; left: 150px; right: 150px; top: 515px; height: 170px; display: grid; grid-template-columns: repeat(4, 1fr); background: #fff; border-radius: 26px; box-shadow: 0 30px 60px -30px rgba(28,26,23,.35); padding: 34px 0; }
.nm02 .nm-c { padding: 0 38px; border-left: 1px solid #e6e1d8; } .nm02 .nm-c:first-child { border-left: 0; }
.nm02 .nm-n { font: 400 54px/1 Fraunces; letter-spacing: -.035em; white-space: nowrap; } .nm02 .nm-n small { font-size: 24px; }
.nm02 .nm-l { margin-top: 12px; font-size: 15px; color: #6e675d; line-height: 1.35; }
.nm02 .nm-dt { position: absolute; left: 150px; top: 712px; font: 400 13px/1 "JetBrains Mono"; color: #8a8378; }
.nm02 .nm-nx { position: absolute; left: 150px; right: 150px; top: 776px; display: flex; justify-content: space-between; align-items: baseline; border-top: 1px solid #ddd6ca; padding-top: 26px; } .nm02 .nm-nx h3 { font: 400 34px/1 Fraunces; } .nm02 .nm-nx span { color: #6e675d; }`,
    html: `<div class="stage nm02">
  ${img("house", "nm-ph", 1600, "", "A white house with a lawn in DHA")}<div class="nm-sh"></div>
  <div class="nm-nav"><b>Haris &amp; Sons Estates</b><span>Buy · Sell · Rent · Valuations</span></div>
  <div class="nm-hd"><h2>Homes in DHA, sold honestly.</h2><span class="nm-bt">Book a free valuation</span></div>
  <dl class="nm-bar">
    <div class="nm-c"><dd class="nm-n nmx-tn">1,140</dd><dt class="nm-l">homes sold since 1999</dt></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">27<small> years</small></dd><dt class="nm-l">in DHA, three generations</dt></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">38<small> days</small></dd><dt class="nm-l">average time to sell, 2025</dt></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">9</dd><dt class="nm-l">offices in Lahore and Karachi</dt></div>
  </dl>
  <p class="nm-dt">Figures from our sales ledger, to 31 Oct 2026</p>
  <div class="nm-nx"><h3>Homes for sale this week</h3><span>42 listed · see all →</span></div>
</div>`,
  }),

  "head-beside-grid": () => ({
    css: `.nm03 { background: #f6f6f2; color: #121412; }
.nm03 .nm-hd { position: absolute; left: 96px; top: 150px; width: 470px; }
.nm03 h2 { font: 600 56px/1 "Bricolage Grotesque"; letter-spacing: -.04em; } .nm03 .nm-hd p { margin-top: 26px; font-size: 17px; line-height: 1.55; color: #4a514b; } .nm03 .nm-hd a { display: inline-block; margin-top: 26px; font-weight: 600; border-bottom: 1.5px solid #0b7a53; color: #0b7a53; padding-bottom: 3px; }
.nm03 .nm-g { position: absolute; left: 660px; right: 96px; top: 140px; display: grid; grid-template-columns: 1fr 1fr; }
.nm03 .nm-c { padding: 46px 44px; } .nm03 .nm-c:nth-child(odd) { border-right: 1px solid #d6d8d1; padding-left: 0; } .nm03 .nm-c:nth-child(-n+2) { border-bottom: 1px solid #d6d8d1; }
.nm03 .nm-c.on { background: #e3f1ea; border-radius: 0; padding-left: 44px; }
.nm03 .nm-n { font: 600 76px/1 "Bricolage Grotesque"; letter-spacing: -.045em; } .nm03 .nm-l { margin-top: 14px; font-size: 17px; } .nm03 .nmx-cap { margin-top: 10px; color: #6b736c; }`,
    html: `<div class="stage nm03">
  <div class="nm-hd"><h2>Built for shops that never close.</h2><p>Bahi started in one cloth shop in Faisalabad in 2019. Today it keeps the books for shops from Gilgit to Gwadar, in Urdu and English, on a phone or a till.</p><a>Read how 6 shops use it →</a></div>
  <dl class="nm-g">
    <div class="nm-c on"><dd class="nm-n nmx-tn">18,600</dd><dt class="nm-l">shops on Bahi</dt><p class="nmx-cap">Active, Feb 2026</p></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">Rs 2.1 bn</dd><dt class="nm-l">billed through it every month</dt><p class="nmx-cap">Feb 2026</p></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">99.95%</dd><dt class="nm-l">uptime</dt><p class="nmx-cap">Last 12 months</p></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">4 min</dd><dt class="nm-l">median time to the first bill</dt><p class="nmx-cap">2025 sign-ups</p></div>
  </dl>
</div>`,
  }),

  "switch-sets": () => ({
    css: `.nm04 { background: #fbf7ef; color: #2a2118; }
.nm04 .nm-hd { position: absolute; left: 0; right: 0; top: 110px; text-align: center; } .nm04 h2 { font: 400 60px/1 "Instrument Serif"; letter-spacing: -.02em; }
.nm04 .nm-sw { display: inline-flex; margin-top: 30px; padding: 5px; gap: 4px; border-radius: 999px; background: #efe6d6; font: 500 15px/1 "JetBrains Mono"; } .nm04 .nm-sw span { padding: 13px 24px; border-radius: 999px; } .nm04 .nm-sw .on { background: #2a2118; color: #fbf7ef; }
.nm04 .nm-row { position: absolute; left: 150px; right: 150px; top: 380px; display: grid; grid-template-columns: repeat(3, 1fr); }
.nm04 .nm-c { padding: 0 40px; border-left: 1px solid #e2d6c3; } .nm04 .nm-c:first-child { border-left: 0; padding-left: 0; }
.nm04 .nm-n { font: 400 100px/.9 "Instrument Serif"; letter-spacing: -.03em; white-space: nowrap; } .nm04 .nm-l { margin-top: 18px; font-size: 18px; line-height: 1.4; }
.nm04 .nm-d { margin-top: 14px; font: 500 14px/1 "JetBrains Mono"; color: #c2410c; }
.nm04 .nm-nt { position: absolute; left: 0; right: 0; bottom: 120px; text-align: center; font-size: 15px; color: #7a6b58; }`,
    html: `<div class="stage nm04">
  <div class="nm-hd"><h2>Our year, in three numbers</h2><div class="nm-sw" role="tablist" aria-label="Year"><span role="tab">2023</span><span role="tab">2024</span><span role="tab" class="on" aria-selected="true">2025</span></div></div>
  <dl class="nm-row">
    <div class="nm-c"><dd class="nm-n nmx-tn">41,200</dd><dt class="nm-l">school meals cooked and served</dt><p class="nm-d">+18% on 2024</p></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">3,900</dd><dt class="nm-l">girls in class every day</dt><p class="nm-d">+6% on 2024</p></div>
    <div class="nm-c"><dd class="nm-n nmx-tn">62</dd><dt class="nm-l">schools with a working library</dt><p class="nm-d">+9 schools</p></div>
  </dl>
  <p class="nm-nt">Counted from kitchen logs and school registers, January to December. Each year counted the same way.</p>
</div>`,
  }),

  // ---------------- said ----------------
  "one-giant-figure": () => ({
    css: `.nm05 { background: #14110f; color: #f4ede2; }
.nm05 .nmx-cap { position: absolute; left: 96px; top: 150px; color: #e8a34c; letter-spacing: .14em; }
.nm05 .nm-n { position: absolute; left: 86px; top: 210px; font: 800 330px/.8 "Big Shoulders Display"; letter-spacing: -.01em; white-space: nowrap; }
.nm05 .nm-s { position: absolute; left: 96px; top: 560px; width: 560px; font: 400 28px/1.3 "Instrument Serif"; color: #d9cfbf; }
.nm05 .nm-src { position: absolute; right: 96px; top: 572px; font: 400 13px/1.6 "JetBrains Mono"; color: #8f8473; text-align: right; }
.nm05 .nm-a { position: absolute; left: 96px; bottom: 120px; font-weight: 600; color: #e8a34c; border-bottom: 1.5px solid; padding-bottom: 3px; }`,
    html: `<div class="stage nm05">
  <p class="nmx-cap">Meals served since 2011</p>
  <h2 class="nm-n nmx-tn" aria-label="Meals served since 2011: 1,284,000">1,284,000</h2>
  <p class="nm-s">Every one cooked in our kitchen in Ichhra before 9am, and eaten at a school desk in Lahore.</p>
  <p class="nm-src">Kitchen logs<br>to 30 Nov 2026</p>
  <span class="nm-a">See where the meals go →</span>
</div>`,
  }),

  "sentence-figures": () => ({
    css: `.nm06 { background: #f4efe6; color: #1d1a16; }
.nm06 .nmx-cap { position: absolute; left: 110px; top: 110px; color: #8a2b1d; }
.nm06 .nm-p { position: absolute; left: 110px; width: 1080px; top: 160px; font: 300 54px/1.14 Fraunces; letter-spacing: -.025em; }
.nm06 .nm-p sup { font: 500 15px/1 "JetBrains Mono"; color: #8a2b1d; top: 6px; margin-left: 3px; letter-spacing: 0; }
.nm06 .nm-fn { position: absolute; left: 110px; right: 110px; top: 640px; padding-top: 22px; border-top: 1px solid #1d1a16; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; font-size: 14px; line-height: 1.5; color: #5d564b; }
.nm06 .nm-fn b { font: 500 13px/1 "JetBrains Mono"; color: #8a2b1d; margin-right: 8px; }`,
    html: `<div class="stage nm06">
  <p class="nmx-cap">The practice in 2026</p>
  <p class="nm-p">Since 1994 we have argued <span class="nmx-tn">2,310</span> cases<sup>1</sup> before the Lahore High Court and won <span class="nmx-tn">71%</span> of them<sup>2</sup>. Eleven partners<sup>3</sup> and forty associates answer every new client within one working day<sup>4</sup>.</p>
  <ol class="nm-fn"><li><b>1</b>Court cause lists, 1994 to Oct 2026</li><li><b>2</b>Decided cases only; 412 settled or withdrawn are not counted</li><li><b>3</b>Partners as of January 2026</li><li><b>4</b>Our intake log, 2025: median reply 5 hours</li></ol>
</div>`,
  }),

  "statement-rows": () => ({
    css: `.nm07 { background: #f2f3ef; color: #13201b; }
.nm07 .nm-hd { position: absolute; left: 120px; right: 120px; top: 100px; display: flex; justify-content: space-between; align-items: flex-end; }
.nm07 h2 { font: 400 52px/1 "Instrument Serif"; } .nm07 .nm-hd p { font-size: 15px; color: #5a655f; text-align: right; line-height: 1.5; }
.nm07 table { position: absolute; left: 120px; right: 120px; top: 230px; width: 1200px; border-collapse: collapse; }
.nm07 th { text-align: left; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; color: #6a756f; padding: 0 0 14px; border-bottom: 1px solid #13201b; } .nm07 th:last-child, .nm07 td:last-child { text-align: right; }
.nm07 td { padding: 24px 0; border-bottom: 1px solid #d3d8d1; font-size: 19px; } .nm07 td:nth-child(2) { font: 400 13px/1.4 "JetBrains Mono"; color: #6a756f; } .nm07 td:last-child { font: 400 38px/1 "Instrument Serif"; font-variant-numeric: tabular-nums; }
.nm07 .nm-ft { position: absolute; left: 120px; right: 120px; top: 660px; border-top: 3px solid #13201b; padding-top: 20px; display: flex; justify-content: space-between; align-items: center; font-size: 15px; color: #5a655f; }
.nm07 .nm-bt { height: 46px; padding: 0 22px; display: inline-flex; align-items: center; border: 1px solid #13201b; border-radius: 6px; color: #13201b; font-weight: 600; }`,
    html: `<div class="stage nm07">
  <div class="nm-hd"><h2>Where we stand, 30 September 2026</h2><p>Audited by A.F. Ferguson &amp; Co.<br>Regulated by the SECP</p></div>
  <table><caption hidden>Key figures</caption><thead><tr><th>Figure</th><th>Source</th><th>Value</th></tr></thead><tbody>
    <tr><th scope="row" style="all:unset;display:table-cell;padding:24px 0;border-bottom:1px solid #d3d8d1;font-size:19px">Assets under management</th><td>Custodian, 30 Sep</td><td>Rs 14.2 bn</td></tr>
    <tr><th scope="row" style="all:unset;display:table-cell;padding:24px 0;border-bottom:1px solid #d3d8d1;font-size:19px">Investors with money in a fund</th><td>App accounts, 30 Sep</td><td>61,400</td></tr>
    <tr><th scope="row" style="all:unset;display:table-cell;padding:24px 0;border-bottom:1px solid #d3d8d1;font-size:19px">Growth Fund, 1-year return</th><td>NAV, net of fees</td><td>18.3%</td></tr>
    <tr><th scope="row" style="all:unset;display:table-cell;padding:24px 0;border-bottom:1px solid #d3d8d1;font-size:19px">Growth Fund, 3 years, a year</th><td>NAV, annualised</td><td>11.9%</td></tr>
  </tbody></table>
  <div class="nm-ft"><span>Past returns don't promise future ones. Full statements every quarter.</span><span class="nm-bt">Q3 report, PDF 2.1 MB ↓</span></div>
</div>`,
  }),

  // ---------------- results ----------------
  "before-after-pairs": () => ({
    css: `.nm08 { background: #efeee9; color: #161616; }
.nm08 .nm-hd { position: absolute; left: 96px; right: 96px; top: 100px; display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #161616; padding-bottom: 22px; }
.nm08 h2 { font: 700 44px/1 Archivo; font-stretch: 112%; letter-spacing: -.03em; } .nm08 .nm-hd span { font-size: 16px; color: #5b5b57; }
.nm08 .nm-row { position: absolute; left: 96px; right: 96px; top: 320px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 60px; }
.nm08 .nm-was { display: flex; align-items: center; gap: 14px; font: 500 28px/1 Archivo; color: #8b8b85; } .nm08 .nm-was s { text-decoration-thickness: 2px; } .nm08 .nm-was i { font-style: normal; color: #161616; }
.nm08 .nm-now { margin-top: 18px; font: 800 104px/.9 Archivo; font-stretch: 80%; letter-spacing: -.03em; white-space: nowrap; }
.nm08 .nm-l { margin-top: 18px; font-size: 20px; font-weight: 600; } .nm08 .nm-m { margin-top: 10px; font-size: 15px; line-height: 1.5; color: #5b5b57; }
.nm08 .nm-a { position: absolute; left: 96px; bottom: 110px; font-weight: 600; border-bottom: 1.5px solid; padding-bottom: 3px; }`,
    html: `<div class="stage nm08">
  <div class="nm-hd"><h2>Daraz checkout, rebuilt</h2><span>Results 9 weeks after launch · measured by Daraz analytics</span></div>
  <div class="nm-row">
    <div><p class="nm-was"><s class="nmx-tn">4m 10s</s><i aria-hidden="true">→</i></p><p class="nm-now nmx-tn">1m 35s</p><p class="nm-l">time to check out</p><p class="nm-m">Median over 1.2 million sessions, the same 30 days of the year before and after.</p></div>
    <div><p class="nm-was"><s class="nmx-tn">2.1%</s><i aria-hidden="true">→</i></p><p class="nm-now nmx-tn">3.4%</p><p class="nm-l">of carts become orders</p><p class="nm-m">All traffic, same 30-day window, no sale running in either.</p></div>
    <div><p class="nm-was"><s class="nmx-tn">38%</s><i aria-hidden="true">→</i></p><p class="nm-now nmx-tn">61%</p><p class="nm-l">of orders placed on a phone</p><p class="nm-m">Share of all orders, Sep 2024 against Sep 2025.</p></div>
  </div>
  <span class="nm-a">Read the Daraz case →</span>
</div>`,
  }),

  "logo-results": () => ({
    css: `.nm09 { background: #fafaf7; color: #151515; }
.nm09 .nm-hd { position: absolute; left: 96px; right: 96px; top: 84px; display: flex; justify-content: space-between; align-items: baseline; }
.nm09 h2 { font: 600 46px/1 "Bricolage Grotesque"; letter-spacing: -.035em; } .nm09 .nm-hd span { color: #6a6a66; font-size: 16px; }
.nm09 .nm-g { position: absolute; left: 96px; right: 96px; top: 190px; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid #dcdcd6; border-left: 1px solid #dcdcd6; }
.nm09 .nm-t { position: relative; height: 300px; padding: 34px 36px; border-right: 1px solid #dcdcd6; border-bottom: 1px solid #dcdcd6; } .nm09 .nm-t.on { background: #f0efe6; }
.nm09 .nm-mk { color: #55554f; height: 28px; display: flex; align-items: center; }
.nm09 .nm-n { margin-top: 56px; font: 600 66px/1 "Bricolage Grotesque"; letter-spacing: -.045em; } .nm09 .nm-l { margin-top: 10px; font-size: 16px; color: #4c4c48; }
.nm09 .nm-go { position: absolute; left: 36px; bottom: 30px; font-weight: 600; font-size: 14px; opacity: 0; } .nm09 .on .nm-go { opacity: 1; transform: translateX(6px); }`,
    html: `<div class="stage nm09">
  <div class="nm-hd"><h2>What changed for them</h2><span>From 31 projects since 2020, each with its case</span></div>
  <div class="nm-g">
    <a class="nm-t on"><span class="nm-mk">${MARKS.daraz}</span><p class="nm-n nmx-tn">−38%</p><p class="nm-l">time to check out</p><span class="nm-go">Read the case →</span></a>
    <a class="nm-t"><span class="nm-mk">${MARKS.bykea}</span><p class="nm-n nmx-tn">2.4×</p><p class="nm-l">riders finishing sign-up</p><span class="nm-go">Read the case →</span></a>
    <a class="nm-t"><span class="nm-mk">${MARKS.sapphire}</span><p class="nm-n nmx-tn">+61%</p><p class="nm-l">sales on phones, a year on</p><span class="nm-go">Read the case →</span></a>
    <a class="nm-t"><span class="nm-mk">${MARKS.easypaisa}</span><p class="nm-n nmx-tn">4.2 → 4.7</p><p class="nm-l">Play Store rating in 6 months</p><span class="nm-go">Read the case →</span></a>
    <a class="nm-t"><span class="nm-mk">${MARKS.khaadi}</span><p class="nm-n nmx-tn">−22%</p><p class="nm-l">online returns, size guide rebuilt</p><span class="nm-go">Read the case →</span></a>
    <a class="nm-t"><span class="nm-mk">${MARKS.tcs}</span><p class="nm-n nmx-tn">11 days</p><p class="nm-l">from brief to the tracking page live</p><span class="nm-go">Read the case →</span></a>
  </div>
</div>`,
  }),

  // ---------------- charts ----------------
  "annotated-growth": () => ({
    css: `.nm10 { background: #f4f5f1; color: #102019; }
.nm10 .nm-hd { position: absolute; left: 110px; top: 90px; } .nm10 h2 { font: 400 52px/1 "Instrument Serif"; } .nm10 .nmx-cap { margin-top: 14px; color: #5b6a62; }
.nm10 .nm-v { position: absolute; right: 110px; top: 84px; text-align: right; } .nm10 .nm-v b { display: block; font: 400 80px/1 "Instrument Serif"; letter-spacing: -.02em; color: #0f766e; } .nm10 .nm-v span { font-size: 15px; color: #5b6a62; }
.nm10 .nm-ch { position: absolute; left: 170px; top: 270px; } .nm10 .nm-y { position: absolute; left: 110px; top: 262px; height: 440px; display: flex; flex-direction: column; justify-content: space-between; font: 400 12px/1 "JetBrains Mono"; color: #7c8a83; }
.nm10 .nm-x { position: absolute; left: 170px; width: 1160px; top: 730px; display: flex; justify-content: space-between; font: 400 12px/1 "JetBrains Mono"; color: #7c8a83; }
.nm10 .nm-nt { position: absolute; left: 110px; right: 110px; top: 790px; display: flex; gap: 40px; font-size: 14px; color: #3f4d46; } .nm10 .nm-nt b { font: 500 12px/1 "JetBrains Mono"; color: #0f766e; margin-right: 6px; } .nm10 .nm-nt span:last-child { margin-left: auto; color: #7c8a83; font: 400 12px/1.5 "JetBrains Mono"; }`,
    html: `<div class="stage nm10">
  <div class="nm-hd"><h2>Twelve years of steady growth</h2><p class="nmx-cap">Assets under management, Rs billion, 30 Sep each year</p></div>
  <div class="nm-v"><b class="nmx-tn">Rs 14.2 bn</b><span>30 September 2026</span></div>
  <div class="nm-y" aria-hidden="true"><span>16</span><span>12</span><span>8</span><span>4</span><span>0</span></div>
  <div class="nm-ch">${areaChart([[2014, 0.6], [2015, 0.9], [2016, 1.3], [2017, 2.1], [2018, 2.6], [2019, 3.2], [2020, 3.9], [2021, 5.6], [2022, 6.8], [2023, 8.1], [2024, 10.2], [2025, 12.4], [2026, 14.2]], 1160, 440, { max: 16, pins: [[2017, "1"], [2021, "2"], [2024, "3"]] })}</div>
  <div class="nm-x" aria-hidden="true">${[2014, 2016, 2018, 2020, 2022, 2024, 2026].map((y) => `<span>${y}</span>`).join("")}</div>
  <p class="nm-nt"><span><b>1</b>2017 · the app launches</span><span><b>2</b>2021 · Shariah fund opens</span><span><b>3</b>2024 · monthly plans from Rs 1,000</span><span>Custodian data · not a promise of future growth</span></p>
</div>`,
  }),

  "benchmark-bars": () => {
    const rows = [["Tez DB", 4, true], ["Postgres 16", 19], ["MySQL 8.4", 23], ["MongoDB 7", 31]];
    return {
      css: `.nm11 { background: #0e1116; color: #e8ecf1; }
.nm11 .nm-hd { position: absolute; left: 110px; top: 120px; width: 380px; } .nm11 h2 { font: 600 46px/1.04 "Bricolage Grotesque"; letter-spacing: -.035em; } .nm11 .nm-hd p { margin-top: 20px; font: 400 14px/1.6 "JetBrains Mono"; color: #8b96a5; }
.nm11 .nm-ch { position: absolute; left: 560px; right: 110px; top: 150px; } .nm11 .nm-ax { font: 400 13px/1 "JetBrains Mono"; color: #8b96a5; margin-bottom: 30px; }
.nm11 .nm-r { display: grid; grid-template-columns: 150px 1fr; align-items: center; gap: 20px; height: 96px; border-bottom: 1px solid #232a35; }
.nm11 .nm-r span { font: 400 16px/1 "JetBrains Mono"; color: #aab4c1; } .nm11 .nm-r.me span { color: #fff; font-weight: 600; }
.nm11 .nm-b { display: flex; align-items: center; gap: 14px; } .nm11 .nm-b i { height: 22px; border-radius: 3px; background: #3a4352; } .nm11 .me .nm-b i { background: #7ee2a8; }
.nm11 .nm-b b { font: 500 22px/1 "JetBrains Mono"; font-variant-numeric: tabular-nums; } .nm11 .nm-b small { font-size: 13px; color: #8b96a5; font-weight: 400; }
.nm11 .nm-m { position: absolute; left: 560px; right: 110px; top: 620px; font: 400 14px/1.7 "JetBrains Mono"; color: #8b96a5; } .nm11 .nm-m a { color: #7ee2a8; }`,
      html: `<div class="stage nm11">
  <div class="nm-hd"><h2>Reads that come back before you blink.</h2><p>p99 latency, reading one row by primary key. Lower is better.</p></div>
  <div class="nm-ch"><p class="nm-ax">milliseconds · one scale from 0</p>${rows.map(([n, v, me]) => `<div class="nm-r${me ? " me" : ""}"><span>${n}</span><div class="nm-b"><i style="width:${(v / 31) * 470}px"></i><b>${v}<small> ms</small></b></div></div>`).join("")}</div>
  <p class="nm-m">Method: 1M rows, c6i.xlarge in Mumbai, 200 concurrent clients, default configs, 10-minute runs, Nov 2026. The scripts and raw results are public: <a>rerun it yourself →</a></p>
</div>`,
    };
  },

  "where-it-goes": () => ({
    css: `.nm12 { background: #f5f1e8; color: #23201a; }
.nm12 .nm-hd { position: absolute; left: 110px; top: 120px; } .nm12 h2 { font: 400 64px/1 Fraunces; letter-spacing: -.035em; max-width: 900px; } .nm12 .nm-hd p { margin-top: 18px; font-size: 19px; color: #6b6355; }
.nm12 .nm-bar { position: absolute; left: 110px; right: 110px; top: 420px; height: 72px; display: flex; border-radius: 6px; overflow: hidden; }
.nm12 .nm-bar i { display: block; height: 100%; } .nm12 .nm-bar i:first-child { background: #2f6b4f; } .nm12 .nm-bar i:nth-child(2) { background: #b7a98d; } .nm12 .nm-bar i:nth-child(3) { background: #d8ccb4; }
.nm12 .nm-lb { position: absolute; left: 110px; right: 110px; top: 520px; display: flex; }
.nm12 .nm-lb div { padding-right: 20px; } .nm12 .nm-lb b { display: block; font: 400 44px/1 Fraunces; letter-spacing: -.02em; } .nm12 .nm-lb p { margin-top: 10px; font-size: 16px; line-height: 1.4; } .nm12 .nm-lb span { display: block; margin-top: 6px; font: 400 13px/1 "JetBrains Mono"; color: #8a816f; }
.nm12 .nm-au { position: absolute; left: 110px; right: 110px; bottom: 90px; display: flex; justify-content: space-between; border-top: 1px solid #d8ccb4; padding-top: 18px; font-size: 14px; color: #6b6355; } .nm12 .nm-au a { color: #2f6b4f; font-weight: 600; }`,
    html: `<div class="stage nm12">
  <div class="nm-hd"><h2>82 of every 100 rupees reach a classroom.</h2><p>Of Rs 410 million spent in 2025.</p></div>
  <div class="nm-bar" role="img" aria-label="82% programmes, 11% running costs, 7% fundraising"><i style="width:82%"></i><i style="width:11%"></i><i style="width:7%"></i></div>
  <div class="nm-lb"><div style="width:82%"><b class="nmx-tn">82%</b><p>Teachers, books and school meals</p><span>Rs 336 m</span></div><div style="width:11%"><b class="nmx-tn">11%</b><p>Running the charity</p><span>Rs 45 m</span></div><div style="width:7%;padding:0"><b class="nmx-tn">7%</b><p>Raising funds</p><span>Rs 29 m</span></div></div>
  <p class="nm-au"><span>Audited by KPMG Taseer Hadi &amp; Co., June 2026</span><a>Read the full accounts →</a></p>
</div>`,
  }),

  "goal-progress": () => ({
    css: `.nm13 { background: #1f4d3a; color: #f3efe4; }
.nm13 .nm-ph { position: absolute; right: 90px; top: 90px; width: 520px; height: 720px; object-fit: cover; border-radius: 4px; }
.nm13 .nm-c { position: absolute; left: 100px; top: 110px; width: 640px; }
.nm13 .nmx-cap { color: #b9d6c4; } .nm13 h2 { margin-top: 16px; font: 400 50px/1.04 Fraunces; letter-spacing: -.025em; }
.nm13 .nm-r { margin-top: 56px; display: flex; align-items: baseline; gap: 14px; } .nm13 .nm-r b { font: 400 78px/1 Fraunces; letter-spacing: -.03em; } .nm13 .nm-r span { font-size: 19px; color: #cfe0d5; }
.nm13 .nm-mk { position: relative; height: 40px; margin-top: 30px; font: 400 12px/1.25 "JetBrains Mono"; color: #cfe0d5; } .nm13 .nm-mk span { position: absolute; bottom: 0; transform: translateX(-100%); text-align: right; padding-right: 8px; border-right: 1px solid #cfe0d5; }
.nm13 .nm-bar { height: 26px; border-radius: 999px; background: rgba(243,239,228,.22); overflow: hidden; } .nm13 .nm-bar i { display: block; height: 100%; width: 62%; background: #f3efe4; border-radius: 999px; }
.nm13 .nm-meta { margin-top: 18px; display: flex; gap: 22px; font-size: 15px; color: #cfe0d5; }
.nm13 .nm-bt { display: inline-flex; margin-top: 42px; height: 56px; padding: 0 30px; align-items: center; border-radius: 999px; background: #f3efe4; color: #1f4d3a; font-weight: 600; font-size: 17px; }`,
    html: `<div class="stage nm13">
  ${img("library", "nm-ph", 900, "", "Shelves of books in a reading room")}
  <div class="nm-c"><p class="nmx-cap">Appeal · Shahdara</p><h2>A library for Government Girls High School, Shahdara</h2>
    <p class="nm-r"><b class="nmx-tn">Rs 1,860,000</b><span>of Rs 3,000,000</span></p>
    <div class="nm-mk" aria-hidden="true"><span style="left:33%">Rs 1m<br>shelves</span><span style="left:67%">Rs 2m<br>2,000 books</span><span style="left:100%">Rs 3m<br>reading room</span></div>
    <div class="nm-bar" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-valuetext="Rs 1,860,000 of Rs 3,000,000"><i></i></div>
    <p class="nm-meta"><span>412 people gave</span><span>19 days left</span><span>updated 2 hours ago</span></p>
    <span class="nm-bt">Give to the library</span></div>
</div>`,
  }),

  // ---------------- time ----------------
  "milestone-line": () => {
    const ys = [[2009, "1 clinic", "3 chairs in Gulberg"], [2013, "3 clinics", "a lab of our own"], [2017, "6 clinics", "Karachi opens"], [2021, "9 clinics", "a children's wing"], [2026, "14 clinics", "40,000 patients a year"]];
    return {
      css: `.nm14 { background: #f2f4f1; color: #142320; }
.nm14 h2 { position: absolute; left: 110px; top: 110px; font: 300 62px/1 Fraunces; letter-spacing: -.035em; } .nm14 .nm-sb { position: absolute; left: 110px; top: 196px; font-size: 18px; color: #576661; }
.nm14 .nm-rl { position: absolute; left: 110px; right: 110px; top: 470px; height: 2px; background: rgba(20,35,32,.3); }
.nm14 .nm-y { position: absolute; top: 380px; width: 230px; } .nm14 .nm-y .nmx-cap { color: #576661; }
.nm14 .nm-y i { position: absolute; top: 81px; left: 0; width: 18px; height: 18px; border-radius: 50%; background: #f2f4f1; border: 2px solid #142320; } .nm14 .nm-y.on i { background: #1f7a6a; border-color: #1f7a6a; box-shadow: 0 0 0 6px rgba(31,122,106,.18); }
.nm14 .nm-n { margin-top: 130px; font: 400 44px/1 Fraunces; letter-spacing: -.03em; } .nm14 .nm-l { margin-top: 10px; font-size: 16px; color: #3f4e49; }
.nm14 .nm-y:not(.on) { opacity: .78; }`,
      html: `<div class="stage nm14">
  <h2>From three chairs to fourteen clinics</h2><p class="nm-sb">Shifa Dental, year by year</p>
  <div class="nm-rl" aria-hidden="true"></div>
  <ol>${ys.map(([y, n, l], i) => `<li class="nm-y${i === ys.length - 1 ? " on" : ""}" style="left:${110 + ((y - 2009) / 17) * 1000}px"><p class="nmx-cap">${y}</p><i aria-hidden="true"></i><p class="nm-n nmx-tn">${n}</p><p class="nm-l">${l}</p></li>`).join("")}</ol>
</div>`,
    };
  },

  "since-year": () => ({
    css: `.nm15 { background: #efe6d8; color: #2a1f16; }
.nm15 .nmx-cap { position: absolute; left: 110px; top: 128px; letter-spacing: .3em; color: #8b5e34; }
.nm15 .nm-yr { position: absolute; left: 96px; top: 150px; font: 400 290px/1 "Bodoni Moda"; letter-spacing: -.04em; }
.nm15 .nm-ph { position: absolute; right: 110px; top: 90px; width: 470px; height: 560px; object-fit: cover; filter: grayscale(1) sepia(.35) contrast(1.05); }
.nm15 .nm-cp { position: absolute; right: 110px; top: 662px; width: 470px; font: italic 400 14px/1.4 Fraunces; color: #6d5a47; }
.nm15 .nm-tx { position: absolute; left: 110px; top: 486px; width: 560px; font: 400 20px/1.5 Fraunces; color: #4d3d2e; }
.nm15 .nm-fx { position: absolute; left: 110px; right: 110px; top: 720px; border-top: 1px solid #2a1f16; padding-top: 26px; display: grid; grid-template-columns: repeat(3, 1fr); }
.nm15 .nm-fx b { font: 400 46px/1 "Bodoni Moda"; letter-spacing: -.02em; } .nm15 .nm-fx span { display: block; margin-top: 8px; font-size: 15px; color: #6d5a47; }`,
    html: `<div class="stage nm15">
  <p class="nmx-cap">Since</p><h2 class="nm-yr nmx-tn">1962</h2>
  <p class="nm-tx">Haji Rafiq opened the counter on Anarkali's jewellers' lane with two scales and a lamp. His grandsons still set every stone by hand, at the same counter.</p>
  ${img("haveli", "nm-ph", 900, "", "The old building where the shop began")}<p class="nm-cp">The first bridal set from our counter, worn in 1968. From the family's album</p>
  <div class="nm-fx"><div><b>3</b><span>generations at the counter</span></div><div><b class="nmx-tn">41,000</b><span>rings set by hand, by our count</span></div><div><b>1</b><span>street: Anarkali, Lahore</span></div></div>
</div>`,
  }),

  // ---------------- pictures ----------------
  "photo-tiles": () => ({
    css: `.nm16 { background: #111211; color: #f2f2ee; }
.nm16 .nm-hd { position: absolute; left: 80px; right: 80px; top: 64px; display: flex; justify-content: space-between; align-items: baseline; }
.nm16 h2 { font: 800 64px/1 "Big Shoulders Display"; text-transform: uppercase; letter-spacing: .01em; } .nm16 .nm-hd span { color: #9a9b95; font-size: 15px; }
.nm16 .nm-g { position: absolute; left: 80px; right: 80px; top: 170px; bottom: 70px; display: grid; grid-template-columns: 1.25fr 1fr 1.25fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; }
.nm16 .nm-g > * { border-radius: 10px; overflow: hidden; } .nm16 .nm-g img { width: 100%; height: 100%; object-fit: cover; }
.nm16 .nm-t { display: flex; flex-direction: column; justify-content: space-between; padding: 26px 28px; } .nm16 .nm-t.l { background: #d4ff3a; color: #111211; } .nm16 .nm-t.d { background: #262725; }
.nm16 .nm-t b { font: 800 92px/.85 "Big Shoulders Display"; letter-spacing: -.01em; } .nm16 .nm-t p { font-size: 16px; line-height: 1.35; } .nm16 .nm-t small { display: block; font: 400 12px/1 "JetBrains Mono"; opacity: .7; margin-top: 8px; }`,
    html: `<div class="stage nm16">
  <div class="nm-hd"><h2>The club, in numbers</h2><span>Iron House, Gulberg · figures for November 2026</span></div>
  <div class="nm-g">
    ${img("lifter", "", 700, "", "A member deadlifting on the weights floor")}
    <div class="nm-t l"><b class="nmx-tn">64</b><p>classes a week, from 6am<small>timetable, Nov 2026</small></p></div>
    ${img("yoga", "", 700, "", "A stretching class in the studio")}
    <div class="nm-t d"><b class="nmx-tn">6–12</b><p>open 6am to midnight, every day but Eid</p></div>
    <div class="nm-t d"><b class="nmx-tn">1,900</b><p>members training this month<small>check-ins, Nov 2026</small></p></div>
    <div style="grid-column:span 2">${img("boxer", "", 1000, "", "A boxer training on the bag")}</div>
    <div class="nm-t l"><b class="nmx-tn">22</b><p>coaches, every one certified</p></div>
  </div>
</div>`,
  }),

  "stacked-beside-photo": () => {
    const rows = [["10", "Years of classes in Gulberg"], ["15", "Teachers, all of them still performing"], ["520", "Students this spring term"], ["3", "Sprung-floor studios"]];
    return {
      css: `.nm17 { background: #f1ede6; color: #1e1a17; }
.nm17 .nm-ph { position: absolute; left: 90px; top: 90px; width: 520px; height: 720px; object-fit: cover; }
.nm17 .nm-c { position: absolute; left: 700px; right: 110px; top: 90px; }
.nm17 .nmx-cap { color: #9a4a2c; } .nm17 h2 { margin-top: 14px; font: 400 40px/1.05 "Instrument Serif"; }
.nm17 .nm-r { display: flex; justify-content: space-between; align-items: center; height: 132px; border-bottom: 1px solid #1e1a17; } .nm17 .nm-r:first-of-type { margin-top: 34px; border-top: 1px solid #1e1a17; }
.nm17 .nm-r b { font: 300 104px/1 Fraunces; letter-spacing: -.05em; } .nm17 .nm-r span { max-width: 220px; text-align: right; font: 500 13px/1.45 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #5f564c; }
.nm17 .nm-ft { margin-top: 18px; font-size: 14px; color: #7a7066; }`,
      html: `<div class="stage nm17">
  ${img("dance", "nm-ph", 900, "", "A dance class practising in a bright studio")}
  <div class="nm-c"><p class="nmx-cap">Raqs Dance School</p><h2>The school, this term</h2>
    <dl>${rows.map(([n, l]) => `<div class="nm-r"><dd><b class="nmx-tn">${n}</b></dd><dt><span>${l}</span></dt></div>`).join("")}</dl>
    <p class="nm-ft">Figures for the spring 2026 term.</p></div>
</div>`,
    };
  },

  "map-counts": () => ({
    css: `.nm18 { background: #101418; color: #eef1f3; }
.nm18 .nm-c { position: absolute; left: 110px; top: 120px; width: 540px; }
.nm18 h2 { font: 400 58px/1 Fraunces; letter-spacing: -.03em; } .nm18 .nm-sb { margin-top: 18px; font-size: 17px; color: #9aa4ad; line-height: 1.5; }
.nm18 .nm-ls { margin-top: 44px; border-top: 1px solid #2a323a; } .nm18 .nm-ls li { display: flex; justify-content: space-between; height: 52px; align-items: center; border-bottom: 1px solid #2a323a; font-size: 17px; } .nm18 .nm-ls b { font: 500 15px/1 "JetBrains Mono"; color: #f2b84b; } .nm18 .nm-ls .so b { color: #9aa4ad; font-weight: 400; }
.nm18 .nm-mp { position: absolute; left: 650px; top: 40px; }`,
    html: `<div class="stage nm18">
  <div class="nm-c"><h2>14 clinics in 6 cities</h2><p class="nm-sb">Every one open six days a week, with the same lab behind it. Peshawar opens in March 2027.</p>
    <ul class="nm-ls">${CITIES.map(([n, c, , , soon]) => `<li${soon ? ' class="so"' : ""}><span>${n}</span><b>${soon ? "opens 2027" : `${c} clinic${c > 1 ? "s" : ""}`}</b></li>`).join("")}</ul></div>
  <div class="nm-mp" role="img" aria-label="Map of Pakistan with the clinic cities pinned">${dotMap(780)}</div>
</div>`,
  }),

  "pictogram-units": () => ({
    css: `.nm19 { background: #f3e9dc; color: #2b1d14; }
.nm19 .nm-c { position: absolute; left: 110px; top: 140px; width: 520px; }
.nm19 h2 { font: 400 60px/1.02 "Instrument Serif"; letter-spacing: -.01em; } .nm19 .nm-big { margin-top: 40px; font: 400 150px/.85 "Instrument Serif"; color: #b5451b; }
.nm19 .nm-p { margin-top: 26px; font-size: 18px; line-height: 1.5; color: #5d4a3b; } .nm19 .nm-k { margin-top: 26px; font: 400 13px/1.5 "JetBrains Mono"; color: #7d6a5a; }
.nm19 .nm-k i { display: inline-block; width: 12px; height: 16px; vertical-align: -3px; margin-right: 6px; }
.nm19 .nm-g { position: absolute; left: 760px; top: 130px; }`,
    html: `<div class="stage nm19">
  <div class="nm-c"><h2>1 in 4 girls in our district finishes school.</h2><p class="nm-big nmx-tn">25%</p><p class="nm-p">We want it to be 3 in 4 by 2030. That's why every school we run has a girls' entrance, a toilet with a door, and a free lunch.</p>
    <p class="nm-k"><i>${girl("#b5451b", "#b5451b")}</i>each figure = 1% of girls aged 16, Sheikhupura district, 2025 school census</p></div>
  <div class="nm-g" aria-hidden="true">${unitGrid(25, 40, "#b5451b", "transparent", "rgba(43,29,20,.3)")}</div>
</div>`,
  }),

  "spec-strip": () => ({
    css: `.nm20 { background: #0c0d0f; color: #f1f2f3; }
.nm20 .nm-ph { position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 600px; object-fit: cover; object-position: center 62%; }
.nm20 .nm-sh { position: absolute; left: 0; right: 0; top: 300px; height: 300px; background: linear-gradient(rgba(12,13,15,0), #0c0d0f); }
.nm20 .nm-hd { position: absolute; left: 110px; top: 60px; color: #101214; } .nm20 .nm-hd h2 { font: 700 30px/1 Archivo; font-stretch: 120%; letter-spacing: .02em; } .nm20 .nm-hd p { margin-top: 6px; font-size: 15px; }
.nm20 .nm-st { position: absolute; left: 110px; right: 110px; top: 600px; display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid rgba(241,242,243,.25); }
.nm20 .nm-c { padding: 28px 30px 0; border-left: 1px solid rgba(241,242,243,.18); } .nm20 .nm-c:first-child { border-left: 0; padding-left: 0; }
.nm20 .nmx-cap { color: #9aa0a8; } .nm20 .nm-n { margin-top: 14px; font: 700 76px/1 Archivo; font-stretch: 75%; letter-spacing: -.02em; white-space: nowrap; } .nm20 .nm-n small { font-size: 28px; font-weight: 500; margin-left: 6px; }
.nm20 .nm-c.on .nm-n { color: #9be15d; }
.nm20 .nm-nt { position: absolute; left: 110px; bottom: 56px; font: 400 13px/1 "JetBrains Mono"; color: #7c838c; }`,
    html: `<div class="stage nm20">
  ${img("ev", "nm-ph", 1600, "", "A white Tesla Model 3 parked on a hillside road")}<div class="nm-sh"></div>
  <div class="nm-hd"><h2>TESLA MODEL 3</h2><p>Long Range · Pre-owned, 2023</p></div>
  <dl class="nm-st">
    <div class="nm-c on"><dt class="nmx-cap">Battery health</dt><dd class="nm-n nmx-tn">94<small>%</small></dd></div>
    <div class="nm-c"><dt class="nmx-cap">0–100 km/h</dt><dd class="nm-n nmx-tn">4.4<small>s</small></dd></div>
    <div class="nm-c"><dt class="nmx-cap">Odometer</dt><dd class="nm-n nmx-tn">38.2<small>k km</small></dd></div>
    <div class="nm-c"><dt class="nmx-cap">Range new</dt><dd class="nm-n nmx-tn">602<small>km</small></dd></div>
  </dl>
  <p class="nm-nt">Battery health from our workshop check on 2 Dec 2026 · range is the WLTP figure when new</p>
</div>`,
  }),

  // ---------------- live ----------------
  "live-status": () => ({
    css: `.nm21 { background: #0b0d10; color: #e9edf2; }
.nm21 .nm-hd { position: absolute; left: 120px; right: 120px; top: 100px; display: flex; justify-content: space-between; align-items: flex-end; }
.nm21 h2 { font: 600 50px/1 "Bricolage Grotesque"; letter-spacing: -.035em; } .nm21 .nm-lv { display: flex; align-items: center; gap: 10px; font: 400 14px/1 "JetBrains Mono"; color: #9aa6b4; }
.nm21 .nm-lv i { width: 9px; height: 9px; border-radius: 50%; background: #3ecf8e; box-shadow: 0 0 0 5px rgba(62,207,142,.18); }
.nm21 .nm-p { position: absolute; left: 120px; right: 120px; top: 230px; border: 1px solid #232a33; border-radius: 14px; background: #11151a; padding: 40px 44px; }
.nm21 .nm-up { display: flex; align-items: baseline; gap: 16px; } .nm21 .nm-up b { font: 500 64px/1 "JetBrains Mono"; letter-spacing: -.04em; } .nm21 .nm-up span { color: #9aa6b4; }
.nm21 .nm-bars { margin-top: 26px; } .nm21 .nm-ax { margin-top: 10px; display: flex; justify-content: space-between; font: 400 12px/1 "JetBrains Mono"; color: #6d7987; }
.nm21 .nm-fs { margin-top: 40px; padding-top: 30px; border-top: 1px solid #232a33; display: grid; grid-template-columns: repeat(3, 1fr); }
.nm21 .nm-fs b { display: block; font: 500 40px/1 "JetBrains Mono"; letter-spacing: -.03em; } .nm21 .nm-fs span { display: block; margin-top: 10px; color: #9aa6b4; font-size: 15px; }
.nm21 .nm-ft { position: absolute; left: 120px; right: 120px; bottom: 74px; display: flex; justify-content: space-between; font: 400 13px/1 "JetBrains Mono"; color: #6d7987; } .nm21 .nm-ft a { color: #3ecf8e; }`,
    html: `<div class="stage nm21">
  <div class="nm-hd"><h2>Up when your shop is open.</h2><p class="nm-lv"><i aria-hidden="true"></i>live from status.bahi.pk</p></div>
  <div class="nm-p">
    <p class="nm-up"><b class="nmx-tn">99.982%</b><span>uptime, last 90 days · 2 incidents</span></p>
    <div class="nm-bars">${dayBars(90, 1110, 46)}</div><p class="nm-ax"><span>90 days ago</span><span>29 Sep · 14 min partial outage</span><span>today</span></p>
    <div class="nm-fs"><div><b class="nmx-tn">84 ms</b><span>p99 API response, last hour</span></div><div><b class="nmx-tn">41,206</b><span>invoices sent today</span></div><div><b class="nmx-tn">0</b><span>open incidents</span></div></div>
  </div>
  <p class="nm-ft"><span>Read at 14:02 PKT · refreshes every minute</span><a>Full status and incident history →</a></p>
</div>`,
  }),

  "ticking-total": () => {
    const digits = "418,602,310".split("");
    return {
      css: `.nm22 { background: #f25c2a; color: #1a0d07; }
.nm22 .nmx-cap { position: absolute; left: 0; right: 0; top: 200px; text-align: center; letter-spacing: .16em; font-size: 14px; }
.nm22 .nm-n { position: absolute; left: 0; right: 0; top: 270px; display: flex; justify-content: center; align-items: baseline; font: 800 200px/1 "Big Shoulders Display"; }
.nm22 .nm-n em { font-style: normal; font-size: 90px; margin-right: 26px; } .nm22 .nm-n span { display: inline-block; width: .5em; text-align: center; } .nm22 .nm-n span.c { width: .22em; }
.nm22 .nm-n span.t { animation: nmTick 1.6s ease-in-out infinite; }
@keyframes nmTick { 0%, 70% { transform: translateY(0); opacity: 1; } 85% { transform: translateY(-14px); opacity: 0; } 86% { transform: translateY(14px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .nm22 .nm-n span.t { animation: none; } }
.nm22 .nm-r { position: absolute; left: 0; right: 0; top: 540px; text-align: center; font: 400 26px/1.3 "Instrument Serif"; }
.nm22 .nm-s { position: absolute; left: 0; right: 0; top: 600px; text-align: center; font: 400 14px/1 "JetBrains Mono"; opacity: .75; }`,
      html: `<div class="stage nm22">
  <p class="nmx-cap">Sent home through Sada Pay today</p>
  <p class="nm-n nmx-tn" aria-label="Rupees 418,602,310"><em>Rs</em>${digits.map((d, i) => `<span class="${d === "," ? "c" : i >= digits.length - 2 ? "t" : ""}"${i >= digits.length - 2 ? ` style="animation-delay:${(i - digits.length + 2) * 0.4}s"` : ""}>${d}</span>`).join("")}</p>
  <p class="nm-r">about Rs 290,000 a minute, from 61 countries</p>
  <p class="nm-s">since midnight PKT · synced 14:02 · resets at midnight</p>
</div>`,
    };
  },

  // ---------------- scores ----------------
  "rating-sources": () => {
    const S = [["4.8", "on Google", "1,240 reviews", [86, 8, 2, 1, 3]], ["4.7", "on Marham", "1,610 reviews", [81, 11, 3, 1, 4]], ["4.9", "on Facebook", "260 reviews", [92, 6, 1, 0, 1]]];
    return {
      css: `.nm23 { background: #f7f5f0; color: #1c1d1f; }
.nm23 .nm-hd { position: absolute; left: 120px; right: 120px; top: 110px; display: flex; justify-content: space-between; align-items: baseline; }
.nm23 h2 { font: 400 54px/1 "Instrument Serif"; } .nm23 .nm-hd a { font-weight: 600; border-bottom: 1.5px solid; padding-bottom: 3px; }
.nm23 .nm-row { position: absolute; left: 120px; right: 120px; top: 250px; display: grid; grid-template-columns: repeat(3, 1fr); }
.nm23 .nm-c { padding: 0 48px; border-left: 1px solid #dad6cc; } .nm23 .nm-c:first-child { border-left: 0; padding-left: 0; }
.nm23 .nm-sc { font: 400 104px/.9 "Instrument Serif"; letter-spacing: -.02em; } .nm23 .nm-pl { margin-top: 12px; font-size: 18px; font-weight: 600; } .nm23 .nm-pl span { font-weight: 400; color: #6a6860; }
.nm23 .nmx-cap { margin-top: 8px; color: #7a776d; }
.nm23 .nm-sp { margin-top: 30px; display: grid; gap: 9px; } .nm23 .nm-sp li { display: grid; grid-template-columns: 18px 1fr 40px; gap: 10px; align-items: center; font: 400 13px/1 "JetBrains Mono"; color: #6a6860; }
.nm23 .nm-sp i { display: block; height: 8px; border-radius: 4px; background: #e6e2d8; overflow: hidden; } .nm23 .nm-sp i b { display: block; height: 100%; background: #1c1d1f; }`,
      html: `<div class="stage nm23">
  <div class="nm-hd"><h2>What 3,110 patients said</h2><a>Read the reviews themselves →</a></div>
  <div class="nm-row">${S.map(([sc, pl, n, sp]) => `<div class="nm-c"><p class="nm-sc nmx-tn">${sc}</p><p class="nm-pl">out of 5 <span>${pl}</span></p><p class="nmx-cap">${n} · read 1 Nov 2026</p><ul class="nm-sp">${sp.map((v, i) => `<li><span>${5 - i}★</span><i><b style="width:${v}%"></b></i><span>${v}%</span></li>`).join("")}</ul></div>`).join("")}</div>
</div>`,
    };
  },

  "graded-card": () => {
    const R = [["A", "Food safety inspection", "Punjab Food Authority", "Aug 2026"], ["5/5", "Kitchen hygiene", "Punjab Food Authority", "Aug 2026"], ["100%", "Cooks with a food-safety certificate", "HACCP Level 2, City & Guilds", "2026"], ["Halal", "Certified meat suppliers", "PHA, renewed", "Mar 2026"]];
    return {
      css: `.nm24 { background: #f4f1ea; color: #20201d; }
.nm24 .nm-hd { position: absolute; left: 110px; top: 150px; width: 380px; } .nm24 h2 { font: 400 58px/1.02 Fraunces; letter-spacing: -.03em; } .nm24 .nm-hd p { margin-top: 22px; font-size: 17px; line-height: 1.5; color: #5e5b52; }
.nm24 .nm-cd { position: absolute; left: 600px; right: 110px; top: 110px; background: #ebe6db; border: 1px solid #cfc8b8; border-radius: 4px; padding: 14px 40px; }
.nm24 .nm-r { display: grid; grid-template-columns: 150px 1fr auto; gap: 24px; align-items: center; padding: 30px 0; border-bottom: 1px solid #cfc8b8; } .nm24 .nm-r:last-child { border-bottom: 0; }
.nm24 .nm-g { font: 500 50px/1 Fraunces; letter-spacing: -.03em; } .nm24 .nm-w { font-size: 19px; font-weight: 600; } .nm24 .nmx-cap { margin-top: 8px; color: #6c685d; text-transform: none; letter-spacing: .02em; font-size: 13px; }
.nm24 .nm-a { font-size: 14px; font-weight: 600; color: #7a3b1d; white-space: nowrap; }`,
      html: `<div class="stage nm24">
  <div class="nm-hd"><h2>Checked by people who don't work for us.</h2><p>Every grade below is current, with the date it was given and a link to the inspector's own record.</p></div>
  <table class="nm-cd" style="border-collapse:separate"><tbody>${R.map(([g, w, who, when]) => `<tr class="nm-r" style="display:grid"><td class="nm-g">${g}</td><th scope="row" style="text-align:left;font-weight:inherit"><p class="nm-w">${w}</p><p class="nmx-cap">${who} · ${when}</p></th><td class="nm-a">Report →</td></tr>`).join("")}</tbody></table>
</div>`,
    };
  },
};
