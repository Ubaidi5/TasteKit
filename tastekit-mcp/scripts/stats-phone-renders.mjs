// Phone renders of every stats recipe for the Stats Lab: each section rebuilt for a 375px screen from its `mobile`
// plan, in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS). Swipe rows really scroll
// and tabs are 44px, so the phone view can be tried by hand. Every class inside a render starts with `np`.
import { MARKS, NPHOTO, areaChart, dayBars, dotMap, girl, unitGrid, CITIES } from "./stats-renders.mjs";

const img = (k, cls = "", w = 700, extra = "", alt = "") => `<img class="${cls}" src="${NPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
const cnt = (a, b) => `<div class="npx-cnt"><span>${a} / ${b}</span><span class="npx-nv"><span aria-hidden="true">←</span><span aria-hidden="true">→</span></span></div>`;
const seg = (items, on = 0, label = "Choose") => `<div class="npx-sg" role="tablist" aria-label="${label}">${items.map((x, i) => `<span role="tab" aria-selected="${i === on}"${i === on ? ' class="on"' : ""}>${x}</span>`).join("")}</div>`;

export const NUM_PHONE_CSS = `
.ph h2, .ph h3, .ph ul, .ph ol, .ph figure, .ph dl, .ph dd, .ph dt { margin: 0; padding: 0; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .npx-cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .npx-tn { font-variant-numeric: tabular-nums; }
.ph sup { font-size: .34em; vertical-align: top; position: relative; top: .2em; margin-left: 2px; }
.ph .npx-cnt { display: flex; align-items: center; justify-content: space-between; padding: 14px 20px 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; }
.ph .npx-cnt .npx-nv { display: flex; gap: 8px; } .ph .npx-cnt .npx-nv span { width: 44px; height: 44px; border-radius: 50%; border: 1px solid currentColor; display: grid; place-items: center; font-size: 17px; opacity: .8; }
.ph .npx-sw { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 20px; scrollbar-width: none; } .ph .npx-sw::-webkit-scrollbar { display: none; }
.ph .npx-sw > * { flex: none; width: 80%; scroll-snap-align: start; scroll-margin-left: 20px; }
.ph .npx-sg { display: flex; padding: 4px; border-radius: 999px; gap: 2px; background: rgba(0, 0, 0, .07); } .ph .npx-sg span { flex: 1; min-height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 999px; font-weight: 600; font-size: 14px; } .ph .npx-sg .on { background: #16181a; color: #fff; }
.ph .npx-full { display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 999px; font-weight: 600; font-size: 16px; }
.ph .npx-link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
`;

export const PHONES = {
  // ---------------- row ----------------
  "ruled-row": () => ({
    css: `.np01 { background: #f3f1ec; color: #1b2624; padding: 44px 20px 36px; }
.np01 .npx-cap { color: #2f6f68; } .np01 h2 { margin-top: 10px; font: 300 32px/1.05 Fraunces; letter-spacing: -.03em; }
.np01 .np-g { margin-top: 28px; display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid #1b2624; }
.np01 .np-c { padding: 22px 14px 22px 0; } .np01 .np-c:nth-child(even) { padding: 22px 0 22px 16px; border-left: 1px solid rgba(27,38,36,.2); } .np01 .np-c:nth-child(-n+2) { border-bottom: 1px solid rgba(27,38,36,.2); }
.np01 .np-n { font: 300 48px/.95 Fraunces; letter-spacing: -.05em; white-space: nowrap; } .np01 .np-n small { font-size: 20px; } .np01 sup { color: #2f6f68; font-family: "JetBrains Mono"; font-size: 11px; top: 4px; }
.np01 .np-l { margin-top: 10px; font-size: 14px; line-height: 1.4; color: #44514e; }
.np01 .np-src { margin-top: 18px; padding-top: 14px; border-top: 1px solid rgba(27,38,36,.25); font: 400 12px/1.6 "JetBrains Mono"; color: #6b7673; }`,
    html: `<div class="ph np01"><p class="npx-cap">Shifa Dental · since 2009</p><h2>Four clinics, one standard of care.</h2>
  <dl class="np-g"><div class="np-c"><dd class="np-n npx-tn">12,400<sup>1</sup></dd><dt class="np-l">patients seen in 2025</dt></div><div class="np-c"><dd class="np-n npx-tn">4</dd><dt class="np-l">clinics in Lahore</dt></div><div class="np-c"><dd class="np-n npx-tn">96%<sup>2</sup></dd><dt class="np-l">would come back</dt></div><div class="np-c"><dd class="np-n npx-tn">11<small>min</small><sup>3</sup></dd><dt class="np-l">average wait</dt></div></dl>
  <p class="np-src">1 Clinic records, 2025<br>2 Survey of 1,180 patients, Jan 2026<br>3 Booked visits, Oct–Dec 2025</p></div>`,
  }),

  "hero-docked-bar": () => ({
    css: `.np02 { background: #f5f2ec; color: #1c1a17; padding-bottom: 36px; }
.np02 .np-hero { position: relative; height: 440px; color: #fff; } .np02 .np-hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 30% center; }
.np02 .np-hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(14,12,10,.2), rgba(14,12,10,.7)); }
.np02 .np-in { position: absolute; left: 20px; right: 20px; bottom: 70px; z-index: 1; } .np02 .np-in b { font: 600 16px/1 Fraunces; } .np02 h2 { margin-top: 12px; font: 400 40px/1 Fraunces; letter-spacing: -.03em; }
.np02 .np-bar { position: relative; z-index: 2; margin: -40px 16px 0; background: #fff; border-radius: 20px; box-shadow: 0 20px 40px -24px rgba(28,26,23,.4); display: grid; grid-template-columns: 1fr 1fr; }
.np02 .np-c { padding: 18px 18px; } .np02 .np-c:nth-child(even) { border-left: 1px solid #e6e1d8; } .np02 .np-c:nth-child(-n+2) { border-bottom: 1px solid #e6e1d8; }
.np02 .np-n { font: 400 34px/1 Fraunces; letter-spacing: -.03em; white-space: nowrap; } .np02 .np-n small { font-size: 16px; } .np02 .np-l { margin-top: 6px; font-size: 13px; color: #6e675d; line-height: 1.3; }
.np02 .np-dt { margin: 14px 20px 0; font: 400 12px/1.4 "JetBrains Mono"; color: #8a8378; } .np02 .npx-full { margin: 22px 20px 0; background: #1c1a17; color: #fff; }`,
    html: `<div class="ph np02"><div class="np-hero">${img("house", "", 800, "", "A white house with a lawn in DHA")}<div class="np-in"><b>Haris &amp; Sons Estates</b><h2>Homes in DHA, sold honestly.</h2></div></div>
  <dl class="np-bar"><div class="np-c"><dd class="np-n npx-tn">1,140</dd><dt class="np-l">homes sold since 1999</dt></div><div class="np-c"><dd class="np-n npx-tn">27<small> yrs</small></dd><dt class="np-l">in DHA</dt></div><div class="np-c"><dd class="np-n npx-tn">38<small> days</small></dd><dt class="np-l">average sale, 2025</dt></div><div class="np-c"><dd class="np-n npx-tn">9</dd><dt class="np-l">offices</dt></div></dl>
  <p class="np-dt">Figures from our sales ledger, to 31 Oct 2026</p><span class="npx-full">Book a free valuation</span></div>`,
  }),

  "head-beside-grid": () => ({
    css: `.np03 { background: #f6f6f2; color: #121412; padding: 44px 20px 32px; }
.np03 h2 { font: 600 34px/1.02 "Bricolage Grotesque"; letter-spacing: -.04em; } .np03 .np-p { margin-top: 14px; font-size: 15px; line-height: 1.5; color: #4a514b; }
.np03 .np-g { margin-top: 26px; display: grid; grid-template-columns: 1fr 1fr; }
.np03 .np-c { padding: 20px 12px 20px 0; } .np03 .np-c:nth-child(even) { padding-left: 14px; border-left: 1px solid #d6d8d1; } .np03 .np-c:nth-child(-n+2) { border-bottom: 1px solid #d6d8d1; } .np03 .np-c.on { background: #e3f1ea; padding-left: 12px; }
.np03 .np-n { font: 600 34px/1 "Bricolage Grotesque"; letter-spacing: -.045em; white-space: nowrap; } .np03 .np-l { margin-top: 8px; font-size: 14px; } .np03 .npx-cap { margin-top: 6px; color: #6b736c; font-size: 10px; }
.np03 .npx-link { margin-top: 12px; color: #0b7a53; }`,
    html: `<div class="ph np03"><h2>Built for shops that never close.</h2><p class="np-p">Bahi started in one cloth shop in Faisalabad in 2019. Today it keeps the books for shops from Gilgit to Gwadar.</p>
  <dl class="np-g"><div class="np-c on"><dd class="np-n npx-tn">18,600</dd><dt class="np-l">shops on Bahi</dt><p class="npx-cap">Feb 2026</p></div><div class="np-c"><dd class="np-n npx-tn">Rs 2.1bn</dd><dt class="np-l">billed a month</dt><p class="npx-cap">Feb 2026</p></div><div class="np-c"><dd class="np-n npx-tn">99.95%</dd><dt class="np-l">uptime</dt><p class="npx-cap">12 months</p></div><div class="np-c"><dd class="np-n npx-tn">4 min</dd><dt class="np-l">to the first bill</dt><p class="npx-cap">2025 sign-ups</p></div></dl>
  <a class="npx-link">Read how 6 shops use it</a></div>`,
  }),

  "switch-sets": () => ({
    css: `.np04 { background: #fbf7ef; color: #2a2118; padding: 44px 20px 32px; }
.np04 h2 { font: 400 36px/1 "Instrument Serif"; } .np04 .npx-sg { margin-top: 20px; background: #efe6d6; font-family: "JetBrains Mono"; } .np04 .npx-sg .on { background: #2a2118; }
.np04 .np-r { padding: 22px 0; border-bottom: 1px solid #e2d6c3; } .np04 .np-r:first-of-type { margin-top: 10px; }
.np04 .np-n { font: 400 56px/.95 "Instrument Serif"; letter-spacing: -.02em; } .np04 .np-l { margin-top: 8px; font-size: 15px; } .np04 .np-d { margin-top: 8px; font: 500 12px/1 "JetBrains Mono"; color: #c2410c; }
.np04 .np-nt { margin-top: 18px; font-size: 13px; line-height: 1.5; color: #7a6b58; }`,
    html: `<div class="ph np04"><h2>Our year, in three numbers</h2>${seg(["2023", "2024", "2025"], 2, "Year")}
  <dl aria-live="polite"><div class="np-r"><dd class="np-n npx-tn">41,200</dd><dt class="np-l">school meals cooked and served</dt><p class="np-d">+18% on 2024</p></div><div class="np-r"><dd class="np-n npx-tn">3,900</dd><dt class="np-l">girls in class every day</dt><p class="np-d">+6% on 2024</p></div><div class="np-r"><dd class="np-n npx-tn">62</dd><dt class="np-l">schools with a working library</dt><p class="np-d">+9 schools</p></div></dl>
  <p class="np-nt">Counted from kitchen logs and school registers, Jan–Dec, the same way every year.</p></div>`,
  }),

  // ---------------- said ----------------
  "one-giant-figure": () => ({
    css: `.np05 { background: #14110f; color: #f4ede2; padding: 64px 20px 48px; container-type: inline-size; }
.np05 .npx-cap { color: #e8a34c; } .np05 .np-n { margin-top: 18px; font: 800 24cqi/.85 "Big Shoulders Display"; white-space: nowrap; }
.np05 .np-s { margin-top: 26px; font: 400 22px/1.3 "Instrument Serif"; color: #d9cfbf; } .np05 .np-src { margin-top: 18px; font: 400 12px/1.5 "JetBrains Mono"; color: #8f8473; }
.np05 .npx-link { margin-top: 18px; color: #e8a34c; }`,
    html: `<div class="ph np05"><p class="npx-cap">Meals served since 2011</p><h2 class="np-n npx-tn">1,284,000</h2><p class="np-s">Every one cooked in our kitchen in Ichhra before 9am, and eaten at a school desk.</p><p class="np-src">Kitchen logs, to 30 Nov 2026</p><a class="npx-link">See where the meals go</a></div>`,
  }),

  "sentence-figures": () => ({
    css: `.np06 { background: #f4efe6; color: #1d1a16; padding: 44px 20px 32px; }
.np06 .npx-cap { color: #8a2b1d; } .np06 .np-p { margin-top: 16px; font: 300 27px/1.22 Fraunces; letter-spacing: -.02em; }
.np06 .np-p sup { font: 500 11px/1 "JetBrains Mono"; color: #8a2b1d; top: 3px; letter-spacing: 0; }
.np06 .np-fn { margin-top: 24px; padding-top: 14px; border-top: 1px solid #1d1a16; display: grid; gap: 10px; font-size: 13.5px; line-height: 1.45; color: #5d564b; } .np06 .np-fn b { font: 500 12px/1 "JetBrains Mono"; color: #8a2b1d; margin-right: 6px; }`,
    html: `<div class="ph np06"><p class="npx-cap">The practice in 2026</p><p class="np-p">Since 1994 we have argued 2,310 cases<sup>1</sup> before the Lahore High Court and won 71% of them<sup>2</sup>. Eleven partners<sup>3</sup> and forty associates answer every new client within one working day<sup>4</sup>.</p>
  <ol class="np-fn"><li><b>1</b>Court cause lists, 1994 to Oct 2026</li><li><b>2</b>Decided cases only; 412 settled or withdrawn are not counted</li><li><b>3</b>Partners as of January 2026</li><li><b>4</b>Our intake log, 2025: median reply 5 hours</li></ol></div>`,
  }),

  "statement-rows": () => {
    const R = [["Assets under management", "Custodian, 30 Sep", "Rs 14.2 bn"], ["Investors with money in a fund", "App accounts, 30 Sep", "61,400"], ["Growth Fund, 1-year return", "NAV, net of fees", "18.3%"], ["Growth Fund, 3 years, a year", "NAV, annualised", "11.9%"]];
    return {
      css: `.np07 { background: #f2f3ef; color: #13201b; padding: 44px 20px 32px; }
.np07 h2 { font: 400 32px/1.02 "Instrument Serif"; } .np07 .np-au { margin-top: 10px; font-size: 13.5px; color: #5a655f; }
.np07 .np-r { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; padding: 16px 0; border-bottom: 1px solid #d3d8d1; } .np07 .np-r:first-of-type { margin-top: 20px; border-top: 1px solid #13201b; }
.np07 .np-r p { font-size: 15px; line-height: 1.3; } .np07 .np-r small { display: block; margin-top: 4px; font: 400 11.5px/1.3 "JetBrains Mono"; color: #6a756f; } .np07 .np-r b { font: 400 26px/1 "Instrument Serif"; white-space: nowrap; font-variant-numeric: tabular-nums; }
.np07 .np-ft { margin-top: 0; padding-top: 14px; border-top: 3px solid #13201b; font-size: 13.5px; color: #5a655f; } .np07 .npx-full { margin-top: 16px; border: 1px solid #13201b; border-radius: 8px; }`,
      html: `<div class="ph np07"><h2>Where we stand, 30 September 2026</h2><p class="np-au">Audited by A.F. Ferguson &amp; Co. · regulated by the SECP</p>
  ${R.map(([l, s, v]) => `<div class="np-r"><p>${l}<small>${s}</small></p><b>${v}</b></div>`).join("")}
  <p class="np-ft">Past returns don't promise future ones.</p><span class="npx-full">Q3 report, PDF 2.1 MB ↓</span></div>`,
    };
  },

  // ---------------- results ----------------
  "before-after-pairs": () => {
    const R = [["4m 10s", "1m 35s", "time to check out", "Median over 1.2m sessions, same 30 days before and after."], ["2.1%", "3.4%", "of carts become orders", "All traffic, same 30-day window."], ["38%", "61%", "of orders placed on a phone", "Sep 2024 against Sep 2025."]];
    return {
      css: `.np08 { background: #efeee9; color: #161616; padding: 44px 20px 32px; }
.np08 h2 { font: 700 30px/1.05 Archivo; font-stretch: 112%; letter-spacing: -.03em; } .np08 .np-sb { margin-top: 8px; font-size: 13.5px; color: #5b5b57; }
.np08 .np-r { padding: 22px 0; border-bottom: 1px solid #cfcec7; } .np08 .np-r:first-of-type { margin-top: 12px; border-top: 1px solid #161616; }
.np08 .np-n { display: flex; align-items: baseline; gap: 10px; white-space: nowrap; } .np08 .np-n s { font: 500 18px/1 Archivo; color: #8b8b85; text-decoration-thickness: 1.5px; } .np08 .np-n i { font-style: normal; font-size: 16px; } .np08 .np-n b { font: 800 54px/.9 Archivo; font-stretch: 80%; letter-spacing: -.03em; }
.np08 .np-l { margin-top: 10px; font-size: 16px; font-weight: 600; } .np08 .np-m { margin-top: 6px; font-size: 13.5px; line-height: 1.45; color: #5b5b57; } .np08 .npx-link { margin-top: 10px; }`,
      html: `<div class="ph np08"><h2>Daraz checkout, rebuilt</h2><p class="np-sb">9 weeks after launch · Daraz analytics</p>
  ${R.map(([a, b, l, m]) => `<div class="np-r"><p class="np-n npx-tn"><s>${a}</s><i aria-hidden="true">→</i><b>${b}</b></p><p class="np-l">${l}</p><p class="np-m">${m}</p></div>`).join("")}
  <a class="npx-link">Read the Daraz case</a></div>`,
    };
  },

  "logo-results": () => {
    const R = [["daraz", "−38%", "time to check out"], ["bykea", "2.4×", "riders finishing sign-up"], ["sapphire", "+61%", "sales on phones"], ["easypaisa", "4.2 → 4.7", "Play Store rating"], ["khaadi", "−22%", "online returns"], ["tcs", "11 days", "brief to live"]];
    return {
      css: `.np09 { background: #fafaf7; color: #151515; padding: 44px 0 32px; }
.np09 h2 { padding: 0 20px; font: 600 30px/1.04 "Bricolage Grotesque"; letter-spacing: -.035em; } .np09 .np-sb { padding: 0 20px; margin-top: 8px; font-size: 13.5px; color: #6a6a66; }
.np09 .npx-sw { margin-top: 22px; } .np09 .np-t { display: block; border: 1px solid #dcdcd6; border-radius: 4px; padding: 22px 20px 16px; background: #fff; }
.np09 .np-mk { color: #55554f; height: 26px; display: flex; align-items: center; } .np09 .np-n { margin-top: 34px; font: 600 46px/1 "Bricolage Grotesque"; letter-spacing: -.045em; white-space: nowrap; } .np09 .np-l { margin-top: 8px; font-size: 14.5px; color: #4c4c48; }
.np09 .npx-link { margin-top: 10px; font-size: 14px; }`,
      html: `<div class="ph np09"><h2>What changed for them</h2><p class="np-sb">From 31 projects since 2020</p>
  <div class="npx-sw" data-swipe>${R.map(([k, n, l]) => `<a class="np-t"><span class="np-mk">${MARKS[k]}</span><p class="np-n npx-tn">${n}</p><p class="np-l">${l}</p><span class="npx-link">Read the case</span></a>`).join("")}</div>${cnt(1, 6)}</div>`,
    };
  },

  // ---------------- charts ----------------
  "annotated-growth": () => ({
    css: `.np10 { background: #f4f5f1; color: #102019; padding: 44px 20px 32px; }
.np10 h2 { font: 400 32px/1.02 "Instrument Serif"; } .np10 .np-v { margin-top: 16px; font: 400 48px/1 "Instrument Serif"; color: #0f766e; } .np10 .np-v small { display: block; margin-top: 6px; font: 400 12px/1.3 "JetBrains Mono"; color: #5b6a62; }
.np10 .np-ch { margin-top: 22px; } .np10 .np-x { display: flex; justify-content: space-between; margin-top: 8px; font: 400 11px/1 "JetBrains Mono"; color: #7c8a83; }
.np10 .np-ls { margin-top: 18px; display: grid; gap: 10px; font-size: 14px; } .np10 .np-ls b { display: inline-grid; place-items: center; width: 22px; height: 22px; margin-right: 8px; border-radius: 50%; border: 1.5px solid #0f766e; color: #0f766e; font: 500 11px/1 "JetBrains Mono"; }
.np10 .np-src { margin-top: 16px; font: 400 11.5px/1.5 "JetBrains Mono"; color: #7c8a83; }`,
    html: `<div class="ph np10"><h2>Twelve years of steady growth</h2><p class="np-v npx-tn">Rs 14.2 bn<small>Assets under management, 30 Sep 2026</small></p>
  <div class="np-ch" role="img" aria-label="Assets grew from Rs 0.6 bn in 2014 to Rs 14.2 bn in 2026">${areaChart([[2014, 0.6], [2016, 1.3], [2017, 2.1], [2018, 2.6], [2020, 3.9], [2021, 5.6], [2022, 6.8], [2024, 10.2], [2026, 14.2]], 335, 220, { max: 16, pins: [[2017, "1"], [2021, "2"], [2024, "3"]] })}</div>
  <p class="np-x" aria-hidden="true"><span>2014</span><span>2020</span><span>2026</span></p>
  <ol class="np-ls"><li><b>1</b>2017 · the app launches</li><li><b>2</b>2021 · Shariah fund opens</li><li><b>3</b>2024 · monthly plans from Rs 1,000</li></ol>
  <p class="np-src">Custodian data · not a promise of future growth</p></div>`,
  }),

  "benchmark-bars": () => {
    const rows = [["Tez DB", 4, true], ["Postgres 16", 19], ["MySQL 8.4", 23], ["MongoDB 7", 31]];
    return {
      css: `.np11 { background: #0e1116; color: #e8ecf1; padding: 44px 20px 32px; }
.np11 h2 { font: 600 30px/1.05 "Bricolage Grotesque"; letter-spacing: -.035em; } .np11 .np-sb { margin-top: 10px; font: 400 12.5px/1.5 "JetBrains Mono"; color: #8b96a5; }
.np11 .np-r { padding: 14px 0; border-bottom: 1px solid #232a35; } .np11 .np-r:first-of-type { margin-top: 18px; } .np11 .np-r span { font: 400 13px/1 "JetBrains Mono"; color: #aab4c1; } .np11 .np-r.me span { color: #fff; font-weight: 600; }
.np11 .np-b { margin-top: 10px; display: flex; align-items: center; gap: 10px; } .np11 .np-b i { height: 16px; border-radius: 3px; background: #3a4352; } .np11 .me .np-b i { background: #7ee2a8; } .np11 .np-b b { font: 500 16px/1 "JetBrains Mono"; white-space: nowrap; }
.np11 .np-m { margin-top: 16px; font: 400 12px/1.6 "JetBrains Mono"; color: #8b96a5; } .np11 .npx-link { color: #7ee2a8; font-family: "JetBrains Mono"; font-size: 13px; }`,
      html: `<div class="ph np11"><h2>Reads that come back before you blink.</h2><p class="np-sb">p99 latency, one row by primary key, ms. Lower is better.</p>
  ${rows.map(([n, v, me]) => `<div class="np-r${me ? " me" : ""}"><span>${n}</span><div class="np-b"><i style="width:${(v / 31) * 250}px"></i><b>${v} ms</b></div></div>`).join("")}
  <p class="np-m">1M rows, c6i.xlarge, 200 clients, default configs, Nov 2026.</p><a class="npx-link">Rerun it yourself</a></div>`,
    };
  },

  "where-it-goes": () => {
    const P = [["#2f6b4f", "82%", "Teachers, books and school meals", "Rs 336 m"], ["#b7a98d", "11%", "Running the charity", "Rs 45 m"], ["#d8ccb4", "7%", "Raising funds", "Rs 29 m"]];
    return {
      css: `.np12 { background: #f5f1e8; color: #23201a; padding: 44px 20px 32px; }
.np12 h2 { font: 400 34px/1.04 Fraunces; letter-spacing: -.03em; } .np12 .np-sb { margin-top: 10px; font-size: 15px; color: #6b6355; }
.np12 .np-bar { margin-top: 24px; height: 40px; display: flex; border-radius: 5px; overflow: hidden; } .np12 .np-bar i { display: block; height: 100%; }
.np12 .np-r { display: grid; grid-template-columns: 14px 1fr auto; gap: 12px; align-items: center; min-height: 56px; border-bottom: 1px solid #ddd2bd; } .np12 .np-r:first-of-type { margin-top: 14px; }
.np12 .np-r i { width: 14px; height: 14px; border-radius: 3px; } .np12 .np-r p { font-size: 14.5px; line-height: 1.3; } .np12 .np-r small { display: block; font: 400 11.5px/1.4 "JetBrains Mono"; color: #8a816f; } .np12 .np-r b { font: 400 26px/1 Fraunces; }
.np12 .np-au { margin-top: 16px; font-size: 13px; color: #6b6355; } .np12 .npx-link { color: #2f6b4f; }`,
      html: `<div class="ph np12"><h2>82 of every 100 rupees reach a classroom.</h2><p class="np-sb">Of Rs 410 million spent in 2025.</p>
  <div class="np-bar" aria-hidden="true">${P.map(([c, v]) => `<i style="width:${v};background:${c}"></i>`).join("")}</div>
  <ul>${P.map(([c, v, l, a]) => `<li class="np-r"><i style="background:${c}"></i><p>${l}<small>${a}</small></p><b class="npx-tn">${v}</b></li>`).join("")}</ul>
  <p class="np-au">Audited by KPMG Taseer Hadi &amp; Co., June 2026</p><a class="npx-link">Read the full accounts</a></div>`,
    };
  },

  "goal-progress": () => ({
    css: `.np13 { background: #1f4d3a; color: #f3efe4; padding: 44px 20px 0; }
.np13 .npx-cap { color: #b9d6c4; } .np13 h2 { margin-top: 10px; font: 400 30px/1.06 Fraunces; letter-spacing: -.02em; }
.np13 .np-r { margin-top: 26px; } .np13 .np-r b { display: block; font: 400 46px/1 Fraunces; letter-spacing: -.03em; } .np13 .np-r span { font-size: 15px; color: #cfe0d5; }
.np13 .np-bar { margin-top: 16px; height: 20px; border-radius: 999px; background: rgba(243,239,228,.22); overflow: hidden; } .np13 .np-bar i { display: block; height: 100%; width: 62%; background: #f3efe4; border-radius: 999px; }
.np13 .np-meta { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 13.5px; color: #cfe0d5; }
.np13 .np-mk { margin-top: 18px; border-top: 1px solid rgba(243,239,228,.25); } .np13 .np-mk li { display: flex; justify-content: space-between; min-height: 44px; align-items: center; border-bottom: 1px solid rgba(243,239,228,.25); font-size: 14.5px; } .np13 .np-mk b { font: 400 12.5px/1 "JetBrains Mono"; } .np13 .np-mk .on b::after { content: " ✓"; }
.np13 .np-ph { display: block; width: calc(100% + 40px); margin: 22px -20px 0; aspect-ratio: 4 / 3; object-fit: cover; }
.np13 .np-stk { position: sticky; bottom: 0; margin: 0 -20px; padding: 12px 20px calc(12px + env(safe-area-inset-bottom)); background: #1f4d3a; } .np13 .npx-full { background: #f3efe4; color: #1f4d3a; }`,
    html: `<div class="ph np13"><p class="npx-cap">Appeal · Shahdara</p><h2>A library for Government Girls High School, Shahdara</h2>
  <p class="np-r"><b class="npx-tn">Rs 1,860,000</b><span>of Rs 3,000,000</span></p>
  <div class="np-bar" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-valuetext="Rs 1,860,000 of Rs 3,000,000"><i></i></div>
  <p class="np-meta"><span>412 people gave</span><span>19 days left</span><span>updated 2 hours ago</span></p>
  <ul class="np-mk"><li class="on"><span>Shelves</span><b>Rs 1m</b></li><li><span>2,000 books</span><b>Rs 2m</b></li><li><span>The reading room</span><b>Rs 3m</b></li></ul>
  ${img("library", "np-ph", 800, "", "Shelves of books in a reading room")}
  <div class="np-stk"><span class="npx-full">Give to the library</span></div></div>`,
  }),

  // ---------------- time ----------------
  "milestone-line": () => {
    const ys = [[2026, "14 clinics", "40,000 patients a year"], [2021, "9 clinics", "a children's wing"], [2017, "6 clinics", "Karachi opens"], [2013, "3 clinics", "a lab of our own"], [2009, "1 clinic", "3 chairs in Gulberg"]];
    return {
      css: `.np14 { background: #f2f4f1; color: #142320; padding: 44px 0 32px; }
.np14 h2 { padding: 0 20px; font: 300 34px/1.02 Fraunces; letter-spacing: -.03em; } .np14 .np-sb { padding: 0 20px; margin-top: 8px; font-size: 14px; color: #576661; }
.np14 .npx-sw { margin-top: 28px; position: relative; gap: 0; } .np14 .np-y { width: 70%; padding-right: 16px; position: relative; }
.np14 .np-y::before { content: ""; position: absolute; left: 0; right: 0; top: 33px; height: 2px; background: rgba(20,35,32,.3); }
.np14 .np-y i { position: relative; display: block; margin-top: 10px; width: 16px; height: 16px; border-radius: 50%; background: #f2f4f1; border: 2px solid #142320; } .np14 .np-y.on i { background: #1f7a6a; border-color: #1f7a6a; box-shadow: 0 0 0 6px rgba(31,122,106,.18); }
.np14 .np-n { margin-top: 22px; font: 400 36px/1 Fraunces; letter-spacing: -.03em; white-space: nowrap; } .np14 .np-l { margin-top: 8px; font-size: 14.5px; color: #3f4e49; }`,
      html: `<div class="ph np14"><h2>From three chairs to fourteen clinics</h2><p class="np-sb">Shifa Dental, newest first</p>
  <ol class="npx-sw" data-swipe>${ys.map(([y, n, l], i) => `<li class="np-y${i === 0 ? " on" : ""}"><p class="npx-cap">${y}</p><i aria-hidden="true"></i><p class="np-n npx-tn">${n}</p><p class="np-l">${l}</p></li>`).join("")}</ol>${cnt(1, 5)}</div>`,
    };
  },

  "since-year": () => ({
    css: `.np15 { background: #efe6d8; color: #2a1f16; padding: 44px 20px 32px; container-type: inline-size; }
.np15 .npx-cap { letter-spacing: .3em; color: #8b5e34; } .np15 .np-yr { margin-top: 4px; font: 400 38cqi/1 "Bodoni Moda"; letter-spacing: -.04em; }
.np15 .np-ph { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; margin-top: 18px; filter: grayscale(1) sepia(.35) contrast(1.05); } .np15 .np-cp { margin-top: 8px; font: italic 400 13px/1.4 Fraunces; color: #6d5a47; }
.np15 .np-tx { margin-top: 18px; font: 400 17px/1.5 Fraunces; color: #4d3d2e; }
.np15 .np-r { display: flex; align-items: center; gap: 16px; min-height: 60px; border-bottom: 1px solid #cdbfa8; } .np15 .np-r:first-of-type { margin-top: 18px; border-top: 1px solid #2a1f16; } .np15 .np-r b { font: 400 32px/1 "Bodoni Moda"; min-width: 108px; } .np15 .np-r span { font-size: 14px; color: #6d5a47; }`,
    html: `<div class="ph np15"><p class="npx-cap">Since</p><h2 class="np-yr npx-tn">1962</h2>
  ${img("haveli", "np-ph", 700, "", "A couple in bridal clothes outside an old building")}<p class="np-cp">The first bridal set from our counter, worn in 1968.</p>
  <p class="np-tx">Haji Rafiq opened the counter on Anarkali's jewellers' lane with two scales and a lamp. His grandsons still set every stone by hand.</p>
  <div class="np-r"><b>3</b><span>generations at the counter</span></div><div class="np-r"><b class="npx-tn">41,000</b><span>rings set by hand</span></div><div class="np-r"><b>1</b><span>street: Anarkali, Lahore</span></div></div>`,
  }),

  // ---------------- pictures ----------------
  "photo-tiles": () => ({
    css: `.np16 { background: #111211; color: #f2f2ee; padding: 44px 20px 32px; }
.np16 h2 { font: 800 40px/1 "Big Shoulders Display"; text-transform: uppercase; } .np16 .np-sb { margin-top: 8px; font-size: 13px; color: #9a9b95; }
.np16 .np-g { margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .np16 .np-g > * { aspect-ratio: 1; border-radius: 8px; overflow: hidden; } .np16 .np-g img { width: 100%; height: 100%; object-fit: cover; }
.np16 .np-g .w { grid-column: span 2; aspect-ratio: 16 / 10; }
.np16 .np-t { display: flex; flex-direction: column; justify-content: space-between; padding: 14px; } .np16 .np-t.l { background: #d4ff3a; color: #111211; } .np16 .np-t.d { background: #262725; }
.np16 .np-t b { font: 800 50px/.85 "Big Shoulders Display"; white-space: nowrap; } .np16 .np-t p { font-size: 13px; line-height: 1.3; }`,
    html: `<div class="ph np16"><h2>The club, in numbers</h2><p class="np-sb">Iron House, Gulberg · November 2026</p>
  <div class="np-g">${img("lifter", "", 400, "", "A member deadlifting")}<div class="np-t l"><b class="npx-tn">64</b><p>classes a week</p></div><div class="np-t d"><b class="npx-tn">1,900</b><p>members this month</p></div>${img("yoga", "", 400, "", "A stretching class")}<div class="np-t d"><b class="npx-tn">6–12</b><p>6am to midnight, daily</p></div><div class="np-t l"><b class="npx-tn">22</b><p>coaches, all certified</p></div><div class="w">${img("boxer", "", 700, "", "A boxer training on pads")}</div></div></div>`,
  }),

  "stacked-beside-photo": () => {
    const rows = [["10", "Years of classes"], ["15", "Teachers, all still performing"], ["520", "Students this term"], ["3", "Sprung-floor studios"]];
    return {
      css: `.np17 { background: #f1ede6; color: #1e1a17; padding: 44px 20px 32px; }
.np17 .npx-cap { color: #9a4a2c; } .np17 h2 { margin-top: 8px; font: 400 32px/1.04 "Instrument Serif"; }
.np17 .np-ph { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; margin-top: 18px; }
.np17 .np-r { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 84px; border-bottom: 1px solid #1e1a17; } .np17 .np-r:first-of-type { margin-top: 18px; border-top: 1px solid #1e1a17; }
.np17 .np-r b { font: 300 60px/1 Fraunces; letter-spacing: -.05em; } .np17 .np-r span { max-width: 150px; text-align: right; font: 500 11px/1.45 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #5f564c; }
.np17 .np-ft { margin-top: 12px; font-size: 13px; color: #7a7066; }`,
      html: `<div class="ph np17"><p class="npx-cap">Raqs Dance School</p><h2>The school, this term</h2>${img("dance", "np-ph", 700, "", "A dance class practising in a bright studio")}
  <dl>${rows.map(([n, l]) => `<div class="np-r"><dd><b class="npx-tn">${n}</b></dd><dt><span>${l}</span></dt></div>`).join("")}</dl><p class="np-ft">Figures for the spring 2026 term.</p></div>`,
    };
  },

  "map-counts": () => ({
    css: `.np18 { background: #101418; color: #eef1f3; padding: 44px 20px 32px; }
.np18 h2 { font: 400 36px/1.02 Fraunces; letter-spacing: -.03em; } .np18 .np-sb { margin-top: 10px; font-size: 14px; line-height: 1.5; color: #9aa4ad; }
.np18 .np-mp { margin-top: 14px; display: flex; justify-content: center; }
.np18 .np-ls { margin-top: 10px; border-top: 1px solid #2a323a; } .np18 .np-ls li { display: flex; justify-content: space-between; align-items: center; min-height: 48px; border-bottom: 1px solid #2a323a; font-size: 15px; } .np18 .np-ls b { font: 500 13px/1 "JetBrains Mono"; color: #f2b84b; } .np18 .np-ls .so b { color: #9aa4ad; font-weight: 400; }`,
    html: `<div class="ph np18"><h2>14 clinics in 6 cities</h2><p class="np-sb">Every one open six days a week. Peshawar opens in March 2027.</p>
  <div class="np-mp" role="img" aria-label="Map of Pakistan with the clinic cities pinned">${dotMap(300, { labels: false, step: 2.6 })}</div>
  <ul class="np-ls">${CITIES.map(([n, c, , , soon]) => `<li${soon ? ' class="so"' : ""}><span>${n}</span><b>${soon ? "opens 2027" : `${c} clinic${c > 1 ? "s" : ""}`} →</b></li>`).join("")}</ul></div>`,
  }),

  "pictogram-units": () => ({
    css: `.np19 { background: #f3e9dc; color: #2b1d14; padding: 44px 20px 32px; }
.np19 h2 { font: 400 32px/1.04 "Instrument Serif"; } .np19 .np-big { margin-top: 14px; font: 400 72px/.9 "Instrument Serif"; color: #b5451b; }
.np19 .np-g { margin-top: 20px; display: flex; justify-content: center; } .np19 .np-p { margin-top: 18px; font-size: 15px; line-height: 1.5; color: #5d4a3b; } .np19 .np-k { margin-top: 14px; font: 400 11.5px/1.5 "JetBrains Mono"; color: #7d6a5a; }`,
    html: `<div class="ph np19"><h2>1 in 4 girls in our district finishes school.</h2><p class="np-big npx-tn">25%</p>
  <div class="np-g" aria-hidden="true">${unitGrid(25, 24, "#b5451b", "transparent", "rgba(43,29,20,.3)")}</div>
  <p class="np-p">We want it to be 3 in 4 by 2030.</p><p class="np-k">Each figure = 1% of girls aged 16, Sheikhupura district, 2025 school census</p></div>`,
  }),

  "spec-strip": () => ({
    css: `.np20 { background: #0c0d0f; color: #f1f2f3; padding: 0 0 32px; }
.np20 .np-hd { padding: 40px 20px 0; } .np20 .np-hd h2 { font: 700 24px/1 Archivo; font-stretch: 120%; } .np20 .np-hd p { margin-top: 6px; font-size: 14px; color: #9aa0a8; }
.np20 .np-ph { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 60% 62%; margin-top: 18px; }
.np20 .np-g { margin: 0 20px; display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid rgba(241,242,243,.25); }
.np20 .np-c { padding: 18px 12px 18px 0; } .np20 .np-c:nth-child(even) { padding-left: 16px; border-left: 1px solid rgba(241,242,243,.18); } .np20 .np-c:nth-child(-n+2) { border-bottom: 1px solid rgba(241,242,243,.18); }
.np20 .npx-cap { color: #9aa0a8; font-size: 10px; } .np20 .np-n { margin-top: 8px; font: 700 42px/1 Archivo; font-stretch: 75%; white-space: nowrap; } .np20 .np-n small { font-size: 18px; font-weight: 500; margin-left: 4px; } .np20 .on .np-n { color: #9be15d; }
.np20 .np-nt { margin: 14px 20px 0; font: 400 11.5px/1.5 "JetBrains Mono"; color: #7c838c; }`,
    html: `<div class="ph np20"><div class="np-hd"><h2>TESLA MODEL 3</h2><p>Long Range · Pre-owned, 2023</p></div>${img("ev", "np-ph", 800, "", "A white Tesla Model 3 on a hillside road")}
  <dl class="np-g"><div class="np-c on"><dt class="npx-cap">Battery health</dt><dd class="np-n npx-tn">94<small>%</small></dd></div><div class="np-c"><dt class="npx-cap">0–100 km/h</dt><dd class="np-n npx-tn">4.4<small>s</small></dd></div><div class="np-c"><dt class="npx-cap">Odometer</dt><dd class="np-n npx-tn">38.2<small>k km</small></dd></div><div class="np-c"><dt class="npx-cap">Range new</dt><dd class="np-n npx-tn">602<small>km</small></dd></div></dl>
  <p class="np-nt">Battery health: our check, 2 Dec 2026 · range: WLTP when new</p></div>`,
  }),

  // ---------------- live ----------------
  "live-status": () => ({
    css: `.np21 { background: #0b0d10; color: #e9edf2; padding: 44px 20px 32px; }
.np21 h2 { font: 600 30px/1.04 "Bricolage Grotesque"; letter-spacing: -.035em; } .np21 .np-lv { margin-top: 12px; display: flex; align-items: center; gap: 8px; font: 400 12px/1 "JetBrains Mono"; color: #9aa6b4; } .np21 .np-lv i { width: 8px; height: 8px; border-radius: 50%; background: #3ecf8e; box-shadow: 0 0 0 4px rgba(62,207,142,.18); }
.np21 .np-up { margin-top: 24px; font: 500 44px/1 "JetBrains Mono"; letter-spacing: -.05em; } .np21 .np-us { margin-top: 6px; font-size: 14px; color: #9aa6b4; }
.np21 .np-bars { margin-top: 16px; } .np21 .np-ax { margin-top: 8px; display: flex; justify-content: space-between; font: 400 11px/1 "JetBrains Mono"; color: #6d7987; }
.np21 .np-r { display: flex; justify-content: space-between; align-items: baseline; min-height: 52px; border-bottom: 1px solid #232a33; padding-top: 14px; } .np21 .np-r:first-of-type { margin-top: 18px; border-top: 1px solid #232a33; } .np21 .np-r span { font-size: 14px; color: #9aa6b4; } .np21 .np-r b { font: 500 22px/1 "JetBrains Mono"; }
.np21 .np-ft { margin-top: 14px; font: 400 11.5px/1.5 "JetBrains Mono"; color: #6d7987; } .np21 .npx-link { color: #3ecf8e; font-size: 14px; }`,
    html: `<div class="ph np21"><h2>Up when your shop is open.</h2><p class="np-lv"><i aria-hidden="true"></i>live from status.bahi.pk</p>
  <p class="np-up npx-tn">99.982%</p><p class="np-us">uptime, last 90 days · 2 incidents</p>
  <div class="np-bars">${dayBars(30, 335, 40, { bad: { 21: 1 }, gap: 3 })}</div><p class="np-ax"><span>30 days ago</span><span>today</span></p>
  <div class="np-r"><span>p99 API, last hour</span><b class="npx-tn">84 ms</b></div><div class="np-r"><span>invoices sent today</span><b class="npx-tn">41,206</b></div><div class="np-r"><span>open incidents</span><b>0</b></div>
  <p class="np-ft">Read at 14:02 PKT · refreshes every minute</p><a class="npx-link">Status and incident history</a></div>`,
  }),

  "ticking-total": () => ({
    css: `.np22 { background: #f25c2a; color: #1a0d07; padding: 72px 20px 56px; container-type: inline-size; text-align: center; }
.np22 .np-n { margin-top: 18px; font: 800 17cqi/1 "Big Shoulders Display"; white-space: nowrap; font-variant-numeric: tabular-nums; } .np22 .np-n em { font-style: normal; font-size: .5em; margin-right: 6px; }
.np22 .np-r { margin-top: 18px; font: 400 21px/1.3 "Instrument Serif"; } .np22 .np-s { margin-top: 12px; font: 400 11.5px/1.6 "JetBrains Mono"; opacity: .75; }`,
    html: `<div class="ph np22"><p class="npx-cap">Sent home through Sada Pay today</p><p class="np-n" aria-label="Rupees 418,602,310"><em>Rs</em>418,602,310</p><p class="np-r">about Rs 290,000 a minute, from 61 countries</p><p class="np-s">since midnight PKT · synced 14:02<br>resets at midnight</p></div>`,
  }),

  // ---------------- scores ----------------
  "rating-sources": () => {
    const S = [["4.8", "on Google", "1,240 reviews", [86, 8, 2, 1, 3]], ["4.7", "on Marham", "1,610 reviews", [81, 11, 3, 1, 4]], ["4.9", "on Facebook", "260 reviews", [92, 6, 1, 0, 1]]];
    return {
      css: `.np23 { background: #f7f5f0; color: #1c1d1f; padding: 44px 20px 32px; }
.np23 h2 { font: 400 34px/1.02 "Instrument Serif"; }
.np23 .np-c { padding: 20px 0; border-bottom: 1px solid #dad6cc; } .np23 .np-c:first-of-type { margin-top: 14px; border-top: 1px solid #1c1d1f; }
.np23 .np-top { display: flex; align-items: baseline; gap: 12px; } .np23 .np-sc { font: 400 52px/.9 "Instrument Serif"; } .np23 .np-pl { font-size: 15px; font-weight: 600; } .np23 .np-pl span { font-weight: 400; color: #6a6860; }
.np23 .npx-cap { margin-top: 8px; color: #7a776d; font-size: 10.5px; }
.np23 .np-sp { margin-top: 12px; display: grid; gap: 7px; } .np23 .np-sp li { display: grid; grid-template-columns: 18px 1fr 34px; gap: 8px; align-items: center; font: 400 11.5px/1 "JetBrains Mono"; color: #6a6860; }
.np23 .np-sp i { display: block; height: 7px; border-radius: 4px; background: #e6e2d8; overflow: hidden; } .np23 .np-sp i b { display: block; height: 100%; background: #1c1d1f; } .np23 .npx-link { margin-top: 8px; }`,
      html: `<div class="ph np23"><h2>What 3,110 patients said</h2>${S.map(([sc, pl, n, sp]) => `<div class="np-c"><p class="np-top"><span class="np-sc npx-tn">${sc}</span><span class="np-pl">out of 5 <span>${pl}</span></span></p><p class="npx-cap">${n} · read 1 Nov 2026</p><ul class="np-sp">${sp.map((v, i) => `<li><span>${5 - i}★</span><i><b style="width:${v}%"></b></i><span>${v}%</span></li>`).join("")}</ul></div>`).join("")}<a class="npx-link">Read the reviews themselves</a></div>`,
    };
  },

  "graded-card": () => {
    const R = [["A", "Food safety inspection", "Punjab Food Authority · Aug 2026"], ["5/5", "Kitchen hygiene", "Punjab Food Authority · Aug 2026"], ["100%", "Cooks with a food-safety certificate", "HACCP Level 2 · 2026"], ["Halal", "Certified meat suppliers", "PHA · Mar 2026"]];
    return {
      css: `.np24 { background: #f4f1ea; color: #20201d; padding: 44px 20px 32px; }
.np24 h2 { font: 400 32px/1.04 Fraunces; letter-spacing: -.03em; } .np24 .np-sb { margin-top: 10px; font-size: 14px; line-height: 1.5; color: #5e5b52; }
.np24 .np-cd { margin-top: 20px; background: #ebe6db; border: 1px solid #cfc8b8; border-radius: 4px; padding: 0 16px; }
.np24 .np-r { display: grid; grid-template-columns: 82px 1fr; gap: 12px; align-items: center; min-height: 84px; padding: 12px 0; border-bottom: 1px solid #cfc8b8; } .np24 .np-r:last-child { border-bottom: 0; }
.np24 .np-g { font: 500 32px/1 Fraunces; letter-spacing: -.03em; } .np24 .np-w { font-size: 15px; font-weight: 600; line-height: 1.3; } .np24 .np-who { margin-top: 4px; font: 400 11.5px/1.4 "JetBrains Mono"; color: #6c685d; } .np24 .np-a { margin-top: 4px; font-size: 13px; font-weight: 600; color: #7a3b1d; }`,
      html: `<div class="ph np24"><h2>Checked by people who don't work for us.</h2><p class="np-sb">Every grade is current, dated, and links to the inspector's record.</p>
  <ul class="np-cd">${R.map(([g, w, who]) => `<li><a class="np-r"><span class="np-g">${g}</span><span><p class="np-w">${w}</p><p class="np-who">${who}</p><p class="np-a">Report →</p></span></a></li>`).join("")}</ul></div>`,
    };
  },
};
