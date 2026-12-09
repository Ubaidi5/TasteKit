// Phone renders of every hero recipe for the Hero Lab: each recipe rebuilt for a 375px screen from its
// `mobile` plan (own order, sizes, crop and first-screen action), in normal flow like real phone CSS.
// Sizes use cqi (1cqi = 1% of the 375px stage), so `27cqi` here is what `27vw` is on a phone.
import { PHOTO } from "./hero-renders.mjs";

const avatars = (keys, size = 28) => `<span class="av">${keys.map((k) => `<img loading="lazy" decoding="async" src="${PHOTO(k, 100, "&h=100&crop=faces")}" alt="" style="width:${size}px;height:${size}px">`).join("")}</span>`;
const nav = (logo, opts = {}) => `<div class="pn"${opts.style ? ` style="${opts.style}"` : ""}>${logo}<span style="display:flex;align-items:center;gap:6px">${opts.extra ?? ""}<span class="burger" aria-hidden="true"><i></i></span></span></div>`;
const logos3 = (color = "#8d877c") => `<div class="lg3" style="color:${color}"><span style="font-family:Archivo;font-weight:800;font-stretch:125%">NORTHWIND</span><span style="font-family:'Bodoni Moda';font-style:italic">Halcyon</span><span style="font-family:'Bricolage Grotesque';font-weight:700">loopwise</span></div>`;

export const PHONE_CSS = `
.ph { position: relative; width: 375px; overflow: hidden; container-type: inline-size; font: 400 15px/1.45 "Instrument Sans", sans-serif; color: #15130f; text-align: left; }
.ph * { box-sizing: border-box; }
.ph img { display: block; }
.ph h1, .ph p { margin: 0; }
.ph h1 { text-wrap: balance; }
.ph .pn { position: relative; z-index: 6; height: 56px; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; font-size: 15px; }
.ph .burger { width: 44px; height: 44px; display: grid; place-items: center; margin-right: -12px; }
.ph .burger i { width: 20px; height: 1.5px; background: currentColor; box-shadow: 0 -6px 0 currentColor, 0 6px 0 currentColor; }
.ph .pad { padding-left: 20px; padding-right: 20px; }
.ph .pb { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 52px; border-radius: 999px; font-weight: 600; font-size: 16px; }
.ph .tl { display: inline-flex; align-items: center; min-height: 44px; font-weight: 500; text-decoration: underline; text-underline-offset: 5px; }
.ph .swipe { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scrollbar-width: none; padding: 0 20px; scroll-padding: 0 20px; }
.ph .swipe::-webkit-scrollbar { display: none; }
.ph .swipe > * { flex: none; scroll-snap-align: start; }
.ph .mono { font: 500 11px/1.4 "JetBrains Mono", monospace; letter-spacing: .06em; text-transform: uppercase; }
.ph .av { display: inline-flex; } .ph .av img { border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px var(--ring, #fff); margin-left: -8px; } .ph .av img:first-child { margin-left: 0; }
.ph .lg3 { display: flex; justify-content: space-between; align-items: center; font-size: 16px; }
`;

export const PHONES = {
  // ---------------- wordmark-depth ----------------
  "wordmark-subject-front": () => ({
    css: `.p1 { background: #f5f3ef; }
.p1 .logo { width: 40px; height: 40px; border-radius: 50%; background: #d7261e; color: #fff; display: grid; place-items: center; font: 700 9px/1.05 Archivo; text-align: center; }
.p1 .stack { position: relative; height: 412px; }
.p1 h1 { position: relative; z-index: 1; padding-top: 6px; text-align: center; font: 900 23cqi/.8 Archivo; font-stretch: 112%; letter-spacing: -.045em; color: #d7261e; }
.p1 h1 span { display: block; } .p1 h1 span + span { margin-top: 4px; }
.p1 .subj { position: absolute; z-index: 2; left: 50%; top: 96px; width: 300px; height: 330px; margin-left: -150px; object-fit: cover; object-position: 50% 18%; -webkit-mask-image: radial-gradient(ellipse 46% 56% at 50% 50%, #000 62%, transparent 100%); mask-image: radial-gradient(ellipse 46% 56% at 50% 50%, #000 62%, transparent 100%); }
.p1 .num { position: absolute; z-index: 3; right: 20px; top: 196px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; }
.p1 .next { position: relative; z-index: 3; margin: -36px 16px 0; background: #121110; color: #f5f3ef; padding: 16px 18px 18px; display: grid; gap: 12px; }
.p1 .row { display: flex; justify-content: space-between; align-items: center; font-size: 15px; }
.p1 .tg { background: #d7261e; border-radius: 999px; padding: 5px 11px; font: 600 11px/1 "Instrument Sans"; }
.p1 .pb { background: #d7261e; color: #fff; border-radius: 0; height: 48px; }
.p1 .quote { padding: 22px 20px 0; font: 700 19px/1.2 Archivo; text-transform: uppercase; letter-spacing: -.01em; }
.p1 .quote small { display: block; margin-top: 10px; font: 400 13px/1 "Instrument Sans"; text-transform: none; color: #6f685d; }
.p1 .vid { position: relative; margin: 20px 20px 24px; height: 180px; } .p1 .vid img { width: 100%; height: 100%; object-fit: cover; }
.p1 .vid i { position: absolute; left: 50%; top: 50%; width: 52px; height: 52px; margin: -26px; border-radius: 50%; background: #d7261e; color: #fff; display: grid; place-items: center; font-style: normal; }`,
    html: `<div class="ph p1">
  ${nav(`<span class="logo">Hamza<br>Rao</span>`)}
  <div class="stack"><h1><span>HAMZA</span><span>RAO</span></h1><img loading="lazy" decoding="async" class="subj" src="${PHOTO("boxer", 800)}" alt=""><span class="num">No. 07</span></div>
  <div class="next"><div class="row"><span class="tg">NEXT BOUT</span><span>Sat 21:00</span></div><div class="row" style="font-size:20px"><span>Rao</span><span style="font-size:12px;color:#a59e8f">vs</span><span>Iqbal</span></div><span class="pb" data-cta>Get fight tickets</span></div>
  <p class="quote">“I lost twice before I learned to wait for the third round.”<small>Hamza Rao</small></p>
  <div class="vid"><img loading="lazy" decoding="async" src="${PHOTO("lifter", 700)}" alt=""><i>▶</i></div>
</div>`,
  }),
  "wordmark-two-tone-building": () => ({
    css: `.p2 { background: #f4ece0; padding-bottom: 28px; }
.p2 .swoosh { position: absolute; left: 0; right: 0; top: 260px; height: 220px; background: #ecdcc4; border-radius: 50% 50% 0 0 / 30% 30% 0 0; }
.p2 .eyebrow { position: relative; text-align: center; padding-top: 14px; font: 500 17px/1.2 "Instrument Sans"; }
.p2 h1 { position: relative; z-index: 1; margin-top: 10px; text-align: center; font: 800 19cqi/.86 Archivo; letter-spacing: -.035em; }
.p2 h1 span { display: block; } .p2 h1 b { display: block; font-weight: 800; color: #c38a3d; }
.p2 .bld { position: relative; z-index: 2; width: 78%; height: 240px; margin: -32px auto 0; object-fit: cover; object-position: 50% 60%; border-radius: 160px 160px 0 0; }
.p2 .tag { position: relative; padding: 18px 20px 0; font-size: 17px; line-height: 1.4; }
.p2 .cta { position: relative; display: flex; align-items: center; margin: 16px 20px 0; }
.p2 .cta .pb { flex: 1; background: #3a2410; color: #fff; margin-right: -8px; }
.p2 .cta i { flex: none; width: 52px; height: 52px; border-radius: 50%; background: #c38a3d; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 18px; }
.p2 .chips { position: relative; display: flex; gap: 8px; flex-wrap: wrap; margin: 18px 20px 0; }
.p2 .chips span { border: 1.5px solid #c9a06a; border-radius: 999px; height: 38px; padding: 0 14px; display: grid; place-items: center; font: 600 12px/1 "Instrument Sans"; letter-spacing: .03em; }`,
    html: `<div class="ph p2">
  <span class="swoosh" aria-hidden="true"></span>
  ${nav(`<span style="letter-spacing:.04em;font-size:15px">NOOR<b style="color:#c38a3d;font-weight:500">HEIGHTS</b></span>`)}
  <p class="eyebrow">A garden on every floor</p>
  <h1><span>NOOR</span><b>HEIGHTS</b></h1>
  <img loading="lazy" decoding="async" class="bld" src="${PHOTO("house", 800)}" alt="">
  <p class="tag">Forty homes in Gulberg where every floor opens onto its own planted terrace.</p>
  <div class="cta"><span class="pb" data-cta>See the homes</span><i aria-hidden="true">→</i></div>
  <div class="chips"><span>ROOFTOP POOL</span><span>PARKING</span><span>STUDIOS</span></div>
</div>`,
  }),
  "wordmark-stacked-sandwich": () => ({
    css: `.p3 { background: #c4452a; color: #f6efe4; padding-bottom: 26px; }
.p3 .stack { position: relative; height: 372px; }
.p3 .l { position: absolute; font: 900 25cqi/.78 Archivo; font-stretch: 62%; letter-spacing: -.01em; white-space: nowrap; }
.p3 .l1 { left: 18px; top: 6px; z-index: 1; }
.p3 .l2 { right: 18px; top: 262px; z-index: 3; color: transparent; -webkit-text-stroke: 2px #f6efe4; }
.p3 .subj { position: absolute; z-index: 2; left: 50%; top: 40px; width: 270px; height: 320px; margin-left: -135px; object-fit: cover; -webkit-mask-image: radial-gradient(ellipse 50% 55% at 50% 48%, #000 66%, transparent 100%); mask-image: radial-gradient(ellipse 50% 55% at 50% 48%, #000 66%, transparent 100%); }
.p3 .stk { position: absolute; z-index: 4; right: 22px; top: 104px; width: 92px; height: 92px; border-radius: 50%; background: #f6efe4; color: #c4452a; display: grid; place-items: center; text-align: center; font: 700 11px/1.15 Archivo; text-transform: uppercase; transform: rotate(9deg); }
.p3 .pb { margin: 10px 20px 0; width: auto; background: #f6efe4; color: #c4452a; }
.p3 .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 16px; margin: 20px 20px 0; padding-top: 14px; border-top: 1px solid rgba(246,239,228,.45); }`,
    html: `<div class="ph p3">
  ${nav(`<b style="font:800 18px/1 Archivo;font-stretch:62%;letter-spacing:.06em">KAARVAN</b>`, { extra: `<span>Bag 0</span>` })}
  <div class="stack"><h1 class="l l1">SUMMER <span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">drop 26</span></h1><img loading="lazy" decoding="async" class="subj" src="${PHOTO("rose", 700)}" alt=""><span class="l l2" aria-hidden="true">DROP 26</span><span class="stk">Hand-<br>loomed<br>in Hala</span></div>
  <span class="pb" data-cta>See the drop · from 14 May</span>
  <div class="meta mono"><span>Kaarvan</span><span>Karachi</span><span>12 pieces</span><span>Hand-loomed</span></div>
</div>`,
  }),

  // ---------------- type-poster ----------------
  "poster-serif-around-portrait": () => ({
    css: `.p4 { background: #f2ece1; color: #c1251b; padding-bottom: 24px; }
.p4 .pn { color: #15130f; }
.p4 h1 { position: relative; height: 448px; font: 500 18cqi/.8 "Bodoni Moda"; letter-spacing: -.02em; text-transform: uppercase; }
.p4 h1 > span { position: absolute; }
.p4 .a { left: 20px; top: 10px; } .p4 .b { left: 20px; top: 66px; }
.p4 .subj { position: absolute; z-index: 1; right: 14px; top: 64px; width: 250px; height: 300px; object-fit: cover; object-position: 50% 25%; -webkit-mask-image: radial-gradient(ellipse 48% 58% at 50% 45%, #000 64%, transparent 100%); mask-image: radial-gradient(ellipse 48% 58% at 50% 45%, #000 64%, transparent 100%); }
.p4 .c { left: 96px; top: 262px; z-index: 2; color: rgba(242, 236, 225, .78); }
.p4 .scr { left: 34px; top: 336px; z-index: 3; font: 400 44px/1 "Pinyon Script"; text-transform: none; }
.p4 .d { right: 20px; top: 380px; z-index: 2; }
.p4 .tkt { display: flex; align-items: center; justify-content: space-between; margin: 0 20px; height: 56px; padding: 0 6px 0 20px; background: #121110; color: #f2ece1; font: 500 14px/1 "Instrument Sans"; letter-spacing: .08em; }
.p4 .tkt img { width: 60px; height: 44px; object-fit: cover; outline: 3px solid #8a6a3a; }
.p4 .para { margin: 22px 20px 0; font: italic 400 16px/1.45 "Bodoni Moda"; color: #2a241d; }
.p4 .hours { display: flex; justify-content: space-between; margin: 14px 20px 0; font: 500 13px/1.4 "Instrument Sans"; color: #15130f; }`,
    html: `<div class="ph p4">
  ${nav(`<span style="font:400 30px/1 'Pinyon Script';color:#15130f">Rangeen</span>`)}
  <h1><span class="a">Every</span><span class="b">Face</span><img loading="lazy" decoding="async" class="subj" src="${PHOTO("bride", 800)}" alt=""><span class="c">Holds</span><span class="scr">a story</span><span class="d">Told</span></h1>
  <span class="tkt" data-cta>BOOK A SITTING<img loading="lazy" decoding="async" src="${PHOTO("veil", 200)}" alt=""></span>
  <p class="para">Each portrait is a long conversation in good light, printed by hand and kept for a lifetime.</p>
  <div class="hours"><span>STUDIO OPEN</span><span>10:00 — 19:00</span></div>
</div>`,
  }),
  "poster-condensed-grid": () => ({
    css: `.p5 { background: #efede8; background-image: linear-gradient(90deg, rgba(21,19,15,.08) 1px, transparent 1px); background-size: 25% 100%; padding-bottom: 24px; }
.p5 .cap { color: #6b655a; padding: 10px 20px 8px; }
.p5 h1 { font: 800 19cqi/.86 Archivo; font-stretch: 62%; text-transform: uppercase; letter-spacing: -.01em; }
.p5 h1 span { display: block; padding: 0 20px; }
.p5 h1 .r2 { padding-left: 25%; }
.p5 h1 .r3 { color: transparent; -webkit-text-stroke: 2px #15130f; text-align: right; }
.p5 .ph-img { width: 100%; height: 230px; object-fit: cover; margin: 12px 0 10px; }
.p5 .tl { padding: 0 20px; }`,
    html: `<div class="ph p5">
  ${nav(`<b style="font:800 18px/1 Archivo;font-stretch:62%;letter-spacing:.04em">KHAKA/STUDIO</b>`)}
  <p class="cap mono">N 31.52 · E 74.35</p>
  <h1><span>New houses</span><span class="r2">for a hot</span><img loading="lazy" decoding="async" class="ph-img" src="${PHOTO("farm", 800)}" alt=""><span class="r3">city</span></h1>
  <p class="cap mono" style="padding-top:12px">01.26 — Raiwind farmhouse</p>
  <span class="tl" data-cta>See the farmhouse →</span>
</div>`,
  }),

  // ---------------- cutout-stage ----------------
  "cutout-on-blob": () => ({
    css: `.p6 { background: #fffdf9; padding-bottom: 28px; }
.p6 .vis { position: relative; height: 226px; }
.p6 .blob { position: absolute; left: 50%; top: 22px; width: 300px; height: 204px; margin-left: -150px; }
.p6 .subj { position: absolute; left: 50%; top: 0; width: 196px; height: 196px; margin-left: -98px; border-radius: 50%; object-fit: cover; box-shadow: 0 24px 40px -20px rgba(90, 45, 10, .45); }
.p6 h1 { margin-top: 22px; font: 500 11cqi/1 Fraunces; font-variation-settings: "SOFT" 100, "opsz" 144; letter-spacing: -.02em; color: #2a1608; }
.p6 p { margin-top: 14px; font: 400 16px/1.45 "Bricolage Grotesque"; color: #4f3a2a; }
.p6 .pb { margin-top: 18px; background: #f3b98b; color: #2a1608; border: 1.5px solid #e09a63; border-radius: 16px; font-family: "Bricolage Grotesque"; }`,
    html: `<div class="ph p6">
  ${nav(`<span style="font:600 26px/1 Fraunces;font-style:italic;color:#2a1608">goofyjin</span>`)}
  <div class="vis"><svg class="blob" viewBox="0 0 900 800" preserveAspectRatio="none" aria-hidden="true"><path d="M200 60 C 420 -40, 860 20, 880 300 C 900 560, 700 760, 420 780 C 160 800, 20 640, 70 430 C 110 270, 40 140, 200 60Z" fill="#fbe3cf"/></svg><img loading="lazy" decoding="async" class="subj" src="${PHOTO("latte", 600, "&h=600")}" alt=""></div>
  <div class="pad"><h1>Small batch,<br>slow mornings,<br>good cups.</h1>
  <p>Organic beans from Chitral and Ethiopia, roasted in Lahore on Tuesdays.</p>
  <span class="pb" data-cta>Shop the beans →</span></div>
</div>`,
  }),
  "cutout-arch-window": () => ({
    css: `.p7 { background: #f1ebe3; padding-bottom: 24px; }
.p7 h1 { margin-top: 26px; font: 400 12cqi/1.02 "Instrument Serif"; letter-spacing: -.02em; }
.p7 h1 em { display: block; }
.p7 p { margin-top: 14px; font-size: 16px; line-height: 1.5; color: #5b5146; }
.p7 .cta { display: flex; gap: 18px; align-items: center; margin-top: 20px; }
.p7 .cta .pb { width: auto; flex: 1; background: #2b231c; color: #f1ebe3; }
.p7 .arch { position: relative; width: 82%; aspect-ratio: 5 / 6; margin: 34px auto 0; border-radius: 160px 160px 0 0; overflow: hidden; background: #6d5a4a; }
.p7 .arch img { width: 100%; height: 100%; object-fit: cover; object-position: 55% 30%; }
.p7 .cap { display: block; text-align: center; margin-top: 12px; color: #6b6158; }`,
    html: `<div class="ph p7">
  ${nav(`<span style="font:400 24px/1 'Instrument Serif'">Sabr Skin Clinic</span>`)}
  <div class="pad"><h1>Calm skin,<em>slowly made.</em></h1>
  <p>Dermatologist-led facials and laser care in Clifton, planned over months, not sessions.</p>
  <div class="cta"><span class="pb" data-cta>Book a consultation</span><span class="tl">Results</span></div></div>
  <div class="arch"><img loading="lazy" decoding="async" src="${PHOTO("window", 700)}" alt=""></div>
  <span class="cap mono">Dr. Ayesha Naqvi · 14 years</span>
</div>`,
  }),

  // ---------------- peek-band ----------------
  "peek-over-stat-band": () => ({
    css: `.p8 { background: #eef8ec; color: #12451f; }
.p8 h1 { margin-top: 22px; text-align: center; font: 600 12cqi/.94 "Bricolage Grotesque"; letter-spacing: -.04em; }
.p8 .peek { position: relative; z-index: 1; width: 62%; height: 188px; margin: 22px auto -34px; object-fit: cover; border-radius: 50% 50% 40% 40% / 60% 60% 30% 30%; }
.p8 .band { position: relative; z-index: 2; }
.p8 .m { background: #12451f; color: #eef8ec; padding: 20px 20px 22px; text-align: center; }
.p8 .m b { display: block; font: 600 20px/1.2 "Bricolage Grotesque"; margin-bottom: 14px; }
.p8 .pb { background: #f2701f; color: #fff; justify-content: space-between; padding: 0 6px 0 24px; }
.p8 .pb i { width: 40px; height: 40px; border-radius: 50%; background: #fff; color: #f2701f; display: grid; place-items: center; font-style: normal; }
.p8 .stats { display: grid; grid-template-columns: 1fr 1fr; background: #a9dcab; }
.p8 .stats div { padding: 18px 16px 22px; text-align: center; font-size: 13px; line-height: 1.35; }
.p8 .stats div + div { border-left: 1px solid rgba(18,69,31,.2); }
.p8 .big { display: flex; gap: 8px; align-items: center; justify-content: center; font: 600 30px/1 "Bricolage Grotesque"; margin-bottom: 8px; }`,
    html: `<div class="ph p8">
  ${nav(`<b style="font:700 20px/1 'Bricolage Grotesque'"><span style="color:#f2701f">●</span> Beanbox</b>`, { extra: `<span>Bag 2</span>` })}
  <h1 class="pad">Everything your mornings need</h1>
  <img loading="lazy" decoding="async" class="peek" src="${PHOTO("latte", 600, "&h=600")}" alt="">
  <div class="band"><div class="m"><b>Fresh beans every week</b><span class="pb" data-cta>Explore beans <i aria-hidden="true">→</i></span></div>
  <div class="stats"><div><span class="big">38K+ ${avatars(["face", "coat"], 30)}</span>Cups poured by monthly subscribers</div><div><span class="big">4.8 <span style="color:#f2701f">★</span></span>From 2,140 reviews in Lahore</div></div></div>
</div>`,
  }),
  "peek-product-row": () => ({
    css: `.p9 { background: #f3ece2; }
.p9 h1 { margin-top: 22px; text-align: center; font: 400 11cqi/1 Fraunces; letter-spacing: -.025em; color: #2b1d14; }
.p9 h1 span { display: block; color: #a08670; }
.p9 .row { position: relative; display: flex; justify-content: center; align-items: flex-end; gap: 14px; height: 236px; margin-top: 18px; }
.p9 .row img { width: 42%; object-fit: cover; border-radius: 100px 100px 0 0; }
.p9 .new { position: absolute; left: 50%; top: 18px; margin-left: 6px; width: 64px; height: 64px; border-radius: 50%; background: #e8b04a; color: #2b1d14; display: grid; place-items: center; text-align: center; font: 700 11px/1.1 "Instrument Sans"; transform: rotate(-10deg); }
.p9 .counter { position: relative; z-index: 1; background: #2b1d14; color: #f3ece2; padding: 18px 20px 24px; margin-top: -12px; }
.p9 .pb { background: #f3ece2; color: #2b1d14; }
.p9 .counter ul { list-style: none; margin: 14px 0 0; padding: 0; }
.p9 .counter li { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(243,236,226,.18); font-size: 14px; }
.p9 .counter b { font: 400 18px/1.1 Fraunces; }`,
    html: `<div class="ph p9">
  ${nav(`<b style="font:600 22px/1 Fraunces;color:#2b1d14">Tandoor &amp; Co</b>`)}
  <h1 class="pad">Fresh every morning,<span>gone by noon.</span></h1>
  <div class="row"><img loading="lazy" decoding="async" src="${PHOTO("latte", 500, "&h=700")}" alt="" style="height:224px"><img loading="lazy" decoding="async" src="${PHOTO("beans", 500, "&h=700")}" alt="" style="height:196px"><span class="new">New<br>roast</span></div>
  <div class="counter"><span class="pb" data-cta>Order for pickup</span><ul><li><b>Oat flat white</b>Rs 690</li><li><b>Chitral dark · 250 g</b>Rs 1,850</li></ul></div>
</div>`,
  }),

  // ---------------- object-grid ----------------
  "object-three-zone": () => ({
    css: `.p10 { background: radial-gradient(circle at 50% 22%, #e8722f 0, #b8401a 34%, #7d2a10 100%); color: #fde2cf; padding-bottom: 26px; }
.p10 .vis { position: relative; height: 200px; border-bottom: 1px solid rgba(253,226,207,.25); }
.p10 .obj { position: absolute; left: 50%; top: 18px; width: 92px; height: 164px; margin-left: -46px; border-radius: 46px; transform: rotate(-24deg); background: linear-gradient(90deg, #f7efe8 0 50%, #e0a074 50% 100%); box-shadow: inset -12px -8px 24px rgba(0,0,0,.25), inset 8px 8px 16px rgba(255,255,255,.5), 0 34px 26px -18px rgba(40, 10, 0, .7); }
.p10 h1 { margin-top: 22px; font: 300 13cqi/.94 "Instrument Sans"; letter-spacing: -.045em; color: #f6a679; }
.p10 h1 b { font-weight: 300; color: #fff4ec; }
.p10 .pb { margin-top: 20px; background: #fde2cf; color: #5a1e0a; border-radius: 0; }
.p10 .intro { margin-top: 18px; font-size: 16px; line-height: 1.35; color: #f6a679; }
.p10 .swipe { margin-top: 20px; }
.p10 .swipe div { position: relative; width: 150px; height: 186px; overflow: hidden; background: #2a120a; }
.p10 .swipe img { width: 100%; height: 100%; object-fit: cover; }
.p10 .swipe span { position: absolute; left: 0; bottom: 0; background: #2a120a; color: #fff; padding: 7px 10px; font-size: 13px; }
.p10 .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; margin-top: 20px; padding-top: 14px; border-top: 1px solid rgba(253,226,207,.25); font-size: 14px; line-height: 1.35; }`,
    html: `<div class="ph p10">
  ${nav(`<b style="font:600 20px/1 'Instrument Sans'">▚ Muskaan</b>`)}
  <div class="vis"><span class="obj" aria-hidden="true"></span></div>
  <div class="pad"><h1>Modern care<br>for a calm<br><b>smile.</b></h1>
  <span class="pb" data-cta>Book a check-up</span>
  <p class="intro">From a first checkup to a full implant, one calm clinic for the whole family.</p></div>
  <div class="swipe"><div><img loading="lazy" decoding="async" src="${PHOTO("face", 400)}" alt=""><span>Dr. Sana Malik</span></div><div><img loading="lazy" decoding="async" src="${PHOTO("coat", 400)}" alt=""><span>Dr. Hira Omar</span></div><div><img loading="lazy" decoding="async" src="${PHOTO("window", 400)}" alt=""><span>Dr. Amna Rafiq</span></div></div>
  <div class="meta pad"><span>Best clinic<br>2026</span><span>DHA, Karachi<br>17:17 PKT</span><span>Painless implants<br>in one visit</span><span>Four dentists,<br>one team</span></div>
</div>`,
  }),
  "object-specimen": () => ({
    css: `.p11 { background: #ecebe6; padding-bottom: 24px; }
.p11 .no { display: block; padding-top: 14px; color: #6b655a; }
.p11 h1 { margin-top: 10px; font: 500 8cqi/1.06 "Instrument Sans"; letter-spacing: -.03em; }
.p11 h1 span { display: block; color: #8a8478; }
.p11 .vis { position: relative; height: 262px; margin-top: 12px; }
.p11 .obj { position: absolute; left: 50%; top: 12px; width: 232px; height: 232px; margin-left: -116px; border-radius: 50%; object-fit: cover; }
.p11 svg { position: absolute; left: 0; top: 0; }
.p11 .lab { position: absolute; font-size: 13px; line-height: 1.3; } .p11 .lab b { display: block; font-weight: 600; }
.p11 .buy { display: flex; gap: 8px; align-items: center; margin-top: 8px; }
.p11 .buy i { flex: none; width: 30px; height: 30px; border-radius: 50%; }
.p11 .pb { flex: 1; margin-left: 8px; background: #15130f; color: #fff; }
.p11 ol { margin: 18px 0 0; padding: 0; list-style: none; border-top: 1px solid rgba(21,19,15,.15); }
.p11 ol li { display: grid; grid-template-columns: 34px 1fr auto; padding: 10px 0; border-bottom: 1px solid rgba(21,19,15,.15); font-size: 14px; }`,
    html: `<div class="ph p11">
  ${nav(`<b style="font:700 15px/1 'Instrument Sans';letter-spacing:.2em">RING SIX</b>`, { extra: `<span class="mono">Cart 0</span>` })}
  <div class="pad"><span class="no mono">No. 04 · Sparring glove</span>
  <h1>Built to take ten thousand rounds.<span>Our sparring glove, taken apart.</span></h1></div>
  <div class="vis"><img loading="lazy" decoding="async" class="obj" src="${PHOTO("glove", 600, "&h=600")}" alt=""><svg width="375" height="262" fill="none" stroke="#15130f" aria-hidden="true"><path d="M86 34 H116 L140 64"/><path d="M290 226 H262 L238 196"/></svg><p class="lab" style="left:20px;top:22px"><b>Leather</b>Full-grain</p><p class="lab" style="right:20px;top:214px;text-align:right"><b>Padding</b>Three layers</p></div>
  <div class="pad"><div class="buy"><i style="background:#8f1f16"></i><i style="background:#1d1b19"></i><i style="background:#c9b79c"></i><span class="pb" data-cta>Rs 18,500 · Add</span></div>
  <ol><li><span class="mono">03</span>Weight<span>14 oz, laced</span></li><li><span class="mono">04</span>Lining<span>Brushed cotton</span></li><li><span class="mono">05</span>Stitching<span>Double, waxed</span></li></ol></div>
</div>`,
  }),

  // ---------------- annotated-photo ----------------
  "photo-annotation-pin": () => ({
    css: `.p12 { background: #2a221d; color: #f5efe8; }
.p12 .scr { position: relative; height: 667px; display: flex; flex-direction: column; }
.p12 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 66% 30%; filter: brightness(.62) saturate(.8) sepia(.18); }
.p12 .scrim { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(25,18,14,.92) 0, rgba(25,18,14,.55) 32%, rgba(25,18,14,0) 55%); }
.p12 .pin { position: absolute; left: 150px; top: 170px; width: 132px; background: #f5efe8; color: #1c1510; padding: 7px 7px 10px; box-shadow: 0 18px 30px -16px rgba(0,0,0,.6); }
.p12 .pin .crop { height: 76px; border: 1px solid #1c1510; background: url(${PHOTO("face", 1200)}) 51% 42% / 620% no-repeat; filter: brightness(.85); }
.p12 .pin small { display: block; margin-top: 7px; font-size: 11px; color: #6d625a; } .p12 .pin b { font: 400 17px/1 "Instrument Serif"; }
.p12 .low { position: relative; margin-top: auto; padding: 0 20px 22px; }
.p12 h1 { font: 400 14cqi/.92 "Instrument Serif"; letter-spacing: -.03em; }
.p12 h1 em { display: block; }
.p12 .pb { margin-top: 20px; background: #f5efe8; color: #1c1510; }
.p12 .tl { margin-top: 4px; text-decoration: none; }
.p12 .note { padding: 24px 20px 28px; font-size: 15px; line-height: 1.5; color: #d9cfc6; }`,
    html: `<div class="ph p12">
  <div class="scr"><img loading="lazy" decoding="async" class="bg" src="${PHOTO("face", 1000)}" alt=""><div class="scrim"></div>
  ${nav(`<span style="font:400 24px/1 'Instrument Serif'">Maison <em>Lumen</em></span>`)}
  <div class="pin"><div class="crop"></div><small>Skin</small><b>Laser toning</b></div>
  <div class="low"><h1>Quiet<em>precision.</em></h1><span class="pb" data-cta>Book consultation</span><span class="tl">View treatments ↗</span></div></div>
  <p class="note">A private clinic for people who want to look rested, never changed.</p>
</div>`,
  }),
  "photo-caption-index": () => ({
    css: `.p13 { background: #f7f4ee; }
.p13 .scr { position: relative; height: 590px; color: #f7f4ee; }
.p13 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%; }
.p13 .scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,14,20,.62) 0, rgba(10,14,20,0) 52%); }
.p13 .txt { position: relative; padding: 18px 20px 0; }
.p13 h1 { font: 400 12cqi/.95 "Instrument Serif"; letter-spacing: -.03em; }
.p13 h1 span { display: block; color: rgba(247,244,238,.72); }
.p13 .pb { margin-top: 20px; width: auto; display: inline-flex; padding: 0 26px; background: #f7f4ee; color: #15130f; }
.p13 .dot { position: absolute; width: 36px; height: 36px; border-radius: 50%; background: #d24f29; color: #fff; display: grid; place-items: center; font: 500 13px/1 "JetBrains Mono"; box-shadow: 0 0 0 5px rgba(247,244,238,.35); }
.p13 ol { list-style: none; margin: 0; padding: 8px 20px 24px; }
.p13 li { display: grid; grid-template-columns: 34px 1fr auto; padding: 12px 0; border-bottom: 1px solid rgba(21,19,15,.12); font-size: 15px; }`,
    html: `<div class="ph p13">
  <div class="scr"><img loading="lazy" decoding="async" class="bg" src="${PHOTO("peaks", 1000)}" alt=""><div class="scrim"></div>
  ${nav(`<span style="font:400 24px/1 'Instrument Serif'">Safar North</span>`)}
  <div class="txt"><h1>Three valleys,<span>one slow week.</span></h1><span class="pb" data-cta>See June dates</span></div>
  <span class="dot" style="left:46px;top:420px">1</span><span class="dot" style="left:176px;top:362px">2</span><span class="dot" style="left:290px;top:470px">3</span></div>
  <ol><li><span class="mono">01</span>Hunza, apricot orchards<span class="mono">Day 1</span></li><li><span class="mono">02</span>Passu glacier walk<span class="mono">Day 3</span></li><li><span class="mono">03</span>Attabad, by boat<span class="mono">Day 5</span></li></ol>
</div>`,
  }),

  // ---------------- shoppable-shelf ----------------
  "photo-product-shelf": () => ({
    css: `.p14 { background: #e6e1da; padding-bottom: 24px; }
.p14 .fr { position: relative; height: 372px; margin: 0 16px; border-radius: 24px; overflow: hidden; color: #fff; }
.p14 .fr img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 26%; filter: saturate(.85) brightness(.82); }
.p14 .fr::after { content: ""; position: absolute; inset: 0; background: linear-gradient(170deg, rgba(28,20,14,.62) 0, rgba(28,20,14,0) 50%, rgba(28,20,14,.45) 100%); }
.p14 h1 { position: relative; z-index: 1; padding: 22px 20px 0; font: 600 11cqi/1 "Instrument Sans"; letter-spacing: -.045em; }
.p14 .fr .pb { position: absolute; z-index: 1; left: 16px; bottom: 16px; width: auto; padding: 0 24px; background: #fbf9f6; color: #15130f; }
.p14 .swipe { margin-top: 16px; padding: 0 16px; scroll-padding: 0 16px; }
.p14 .card { width: 152px; background: #fbf9f6; border-radius: 18px; padding: 10px; font-size: 13px; }
.p14 .card img { width: 100%; height: 120px; object-fit: cover; border-radius: 12px; margin-bottom: 10px; }
.p14 .card b { display: block; font-size: 18px; margin-bottom: 2px; }
.p14 .card span { display: flex; justify-content: space-between; align-items: center; color: #6a645b; margin-top: 6px; }
.p14 .card i { font-style: normal; background: #15130f; color: #fff; border-radius: 999px; padding: 0 12px; height: 32px; display: grid; place-items: center; }
.p14 .proof { display: flex; gap: 10px; align-items: center; margin: 16px 16px 0; font-size: 14px; }
.p14 .proof b { font-size: 18px; }`,
    html: `<div class="ph p14">
  ${nav(`<b style="font:600 20px/1 'Instrument Sans';letter-spacing:-.03em">Kaarvan</b>`, { extra: `<span>Bag 2</span>` })}
  <div class="fr"><img loading="lazy" decoding="async" src="${PHOTO("rose", 900)}" alt=""><h1>Cloth that<br>breathes back</h1><span class="pb" data-cta>Shop new in →</span></div>
  <div class="swipe"><div class="card"><img loading="lazy" decoding="async" src="${PHOTO("kurta", 400)}" alt=""><b>Rs 6,800</b>Rohi kurta<span>S–XL <i>Add</i></span></div><div class="card"><img loading="lazy" decoding="async" src="${PHOTO("sage", 400)}" alt=""><b>Rs 5,200</b>Thar overshirt<span>S–XL <i>Add</i></span></div><div class="card"><img loading="lazy" decoding="async" src="${PHOTO("knit", 400)}" alt=""><b>Rs 7,400</b>Pallu knit<span>M–XL <i>Add</i></span></div></div>
  <div class="proof">${avatars(["face", "coat", "window"], 30)}<span><b>12K+</b> wearers across nine cities</span></div>
</div>`,
  }),
  "photo-shop-the-look": () => ({
    css: `.p15 { color: #fff; }
.p15 .scr { position: relative; height: 667px; display: flex; flex-direction: column; }
.p15 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 40% 50%; filter: brightness(.62) saturate(.9); }
.p15 .scrim { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(10,8,6,.7) 0, rgba(10,8,6,0) 45%); }
.p15 .hs { position: absolute; width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,.95); box-shadow: 0 0 0 7px rgba(255,255,255,.3); display: grid; place-items: center; color: #15130f; font-size: 18px; }
.p15 .low { position: relative; margin-top: auto; padding: 0 20px 18px; }
.p15 h1 { margin-top: 8px; font: 400 13cqi/.92 "Bodoni Moda"; letter-spacing: -.03em; }
.p15 .sheet { position: relative; display: flex; align-items: center; gap: 0; height: 76px; padding: 0 12px; background: #f4f1ec; color: #15130f; border-radius: 18px 18px 0 0; }
.p15 .sheet img { width: 38px; height: 48px; object-fit: cover; border-radius: 6px; box-shadow: 0 0 0 2px #f4f1ec; }
.p15 .sheet img + img { margin-left: -16px; }
.p15 .sheet .tot { font-size: 12px; line-height: 1.2; margin-left: 12px; white-space: nowrap; } .p15 .sheet .tot b { display: block; font-size: 15px; }
.p15 .sheet .pb { width: auto; margin-left: auto; padding: 0 18px; height: 48px; background: #15130f; color: #fff; font-size: 14px; white-space: nowrap; }`,
    html: `<div class="ph p15">
  <div class="scr"><img loading="lazy" decoding="async" class="bg" src="${PHOTO("rails", 1000)}" alt=""><div class="scrim"></div>
  ${nav(`<span style="font:400 24px/1 'Bodoni Moda'">Kaarvan</span>`, { extra: `<span>Bag 0</span>` })}
  <span class="hs" style="left:70px;top:180px">+</span><span class="hs" style="left:200px;top:260px">+</span><span class="hs" style="left:290px;top:150px">+</span>
  <div class="low"><span class="mono">Autumn · 2026</span><h1>The earth<br>edit</h1></div>
  <div class="sheet"><img loading="lazy" decoding="async" src="${PHOTO("kurta", 200)}" alt=""><img loading="lazy" decoding="async" src="${PHOTO("sage", 200)}" alt=""><img loading="lazy" decoding="async" src="${PHOTO("shirt", 200)}" alt=""><span class="tot">The look<b>Rs 16,600</b></span><span class="pb" data-cta>Shop the look</span></div></div>
</div>`,
  }),

  // ---------------- product-stage ----------------
  "product-stage-spec-bar": () => ({
    css: `.p16 { background: #e8e8e6; padding-bottom: 20px; }
.p16 h1 { margin-top: 14px; font: 700 10cqi/1 Archivo; letter-spacing: -.04em; }
.p16 h1 b { color: #d22a20; font-weight: 700; }
.p16 .price { display: flex; justify-content: space-between; align-items: baseline; margin-top: 8px; font-size: 14px; color: #5e5b55; }
.p16 .price b { font: 700 6cqi/1 Archivo; letter-spacing: -.03em; color: #15130f; }
.p16 .stg { position: relative; height: 246px; }
.p16 .floor { position: absolute; left: 10%; right: 10%; top: 182px; height: 54px; border-radius: 50%; border: 1px solid rgba(21,19,15,.15); background: radial-gradient(ellipse at 50% 50%, rgba(21,19,15,.14), transparent 60%); }
.p16 .spk { position: absolute; left: 50%; top: 14px; width: 140px; height: 204px; margin-left: -70px; border-radius: 70px / 32px; background: linear-gradient(90deg, #1f1f22 0, #4a4a50 30%, #2a2a2e 60%, #121214 100%); box-shadow: 0 26px 30px -20px rgba(0,0,0,.6); }
.p16 .spk::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 64px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #d22a20 0 22%, #2b2b30 23% 60%, #3d3d43 61%); }
.p16 .spk::after { content: ""; position: absolute; left: 10px; right: 10px; top: 76px; bottom: 16px; border-radius: 12px; background: radial-gradient(circle, rgba(255,255,255,.18) 1.2px, transparent 1.4px) 0 0 / 9px 9px; }
.p16 .dots { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: center; gap: 6px; } .p16 .dots i { width: 6px; height: 6px; border-radius: 50%; background: #b8b6b0; } .p16 .dots i:first-child { width: 18px; border-radius: 3px; background: #15130f; }
.p16 .sw { display: flex; gap: 10px; align-items: center; margin-top: 14px; font-size: 13px; color: #6b6862; } .p16 .sw i { width: 26px; height: 26px; border-radius: 50%; }
.p16 .pb { margin-top: 14px; background: #15130f; color: #fff; }
.p16 .tiles { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-top: 16px; }
.p16 .tiles span { background: #fff; border-radius: 12px; padding: 12px 6px; display: grid; text-align: center; font: 700 17px/1.1 Archivo; }
.p16 .tiles small { font: 400 11px/1.3 "Instrument Sans"; color: #6b6862; }`,
    html: `<div class="ph p16">
  ${nav(`<span style="width:36px;height:36px;border-radius:10px;background:#d22a20"></span>`, { extra: `<span>Bag</span>` })}
  <div class="pad"><h1>Halo S2 <b>Studio</b></h1><p class="price"><b>Rs 64,000</b><span>A speaker for small rooms</span></p></div>
  <div class="stg"><span class="floor"></span><span class="spk" aria-hidden="true"></span><span class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
  <div class="pad"><div class="sw"><i style="background:#d22a20"></i><i style="background:#e7c43c;box-shadow:0 0 0 2px #e8e8e6,0 0 0 3px #15130f"></i><i style="background:#1f3b8a"></i><i style="background:#d9d9d6"></i><span>Saffron</span></div>
  <span class="pb" data-cta>Order now</span>
  <div class="tiles"><span>18 h<small>Battery</small></span><span>3<small>Drivers</small></span><span>1.2 kg<small>Weight</small></span><span>IP67<small>Water</small></span><span>30 m<small>Range</small></span><span>2026<small>Year</small></span></div></div>
</div>`,
  }),
  "product-turntable-numbers": () => ({
    css: `.p17 { background: radial-gradient(ellipse at 50% 26%, #2a2b2f 0, #121315 60%); color: #ecebe7; padding-bottom: 26px; }
.p17 .vis { position: relative; height: 236px; }
.p17 .wheel { position: absolute; left: 50%; top: 10px; width: 196px; height: 196px; margin-left: -98px; border-radius: 50%; background: radial-gradient(circle, #121315 0 18%, #c9c7c0 19% 21%, #2b2c30 22% 62%, #0d0e10 63% 70%, #3c3d42 71% 100%); box-shadow: 0 0 0 9px #1a1b1e, 0 34px 34px -18px rgba(0,0,0,.8); }
.p17 .wheel::before { content: ""; position: absolute; inset: 24%; border-radius: 50%; background: repeating-conic-gradient(#8f8d87 0 6deg, transparent 6deg 36deg); -webkit-mask: radial-gradient(circle, transparent 30%, #000 31%); mask: radial-gradient(circle, transparent 30%, #000 31%); }
.p17 .shadow { position: absolute; left: 50%; top: 200px; width: 260px; height: 36px; margin-left: -130px; border-radius: 50%; background: radial-gradient(ellipse, rgba(0,0,0,.7), transparent 70%); }
.p17 h1, .p17 .n { font: 300 16cqi/1 "Instrument Sans"; letter-spacing: -.05em; font-feature-settings: "tnum"; }
.p17 small { display: block; font: 400 11px/1 "JetBrains Mono"; letter-spacing: .08em; color: #8d8b85; margin-top: 8px; text-transform: uppercase; }
.p17 .row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(236,235,231,.15); }
.p17 .row .n { font-size: 9.6cqi; }
.p17 .name { margin-top: 16px; font-size: 14px; color: #a7a59f; }
.p17 .pb { margin-top: 16px; background: #ecebe7; color: #121315; }`,
    html: `<div class="ph p17">
  ${nav(`<b style="letter-spacing:.3em;font-weight:600">VOLT</b>`, { extra: `<span class="mono">Model R</span>` })}
  <div class="vis"><span class="shadow"></span><span class="wheel" aria-hidden="true"></span></div>
  <div class="pad"><h1>412 km<small>Range on one charge</small></h1>
  <div class="row"><span class="n">1.6 kg<small>Wheel weight</small></span><span class="n">Rs 0.9m<small>Starting price</small></span></div>
  <p class="name">The Model R electric scooter, made in Karachi.</p>
  <span class="pb" data-cta>Reserve a ride →</span></div>
</div>`,
  }),

  // ---------------- product-theatre ----------------
  "theatre-floating-ui": () => ({
    css: `.p18 { background: #fdf0ec; border-top: 6px solid; border-image: linear-gradient(90deg, #7a3bd6, #c6457a, #f08a3c) 1; }
.p18 h1 { margin-top: 20px; font: 500 11cqi/1 "Instrument Sans"; letter-spacing: -.045em; }
.p18 h1 span { display: block; background: linear-gradient(90deg, #7a3bd6, #e0607a 60%, #f08a3c); -webkit-background-clip: text; background-clip: text; color: transparent; }
.p18 p { margin-top: 14px; font-size: 15px; line-height: 1.5; color: #5b5560; }
.p18 .pb { margin-top: 18px; background: linear-gradient(90deg, #7a3bd6, #e0607a); color: #fff; }
.p18 .sub { display: flex; justify-content: space-between; align-items: center; margin-top: 4px; font-size: 12px; color: #5b5560; }
.p18 .vis { position: relative; height: 330px; margin-top: 22px; }
.p18 .phone { position: absolute; left: 50%; top: 0; width: 230px; height: 400px; margin-left: -115px; border-radius: 28px; background: #111; color: #fff; padding: 20px 16px; }
.p18 .wave { display: flex; gap: 2px; align-items: center; height: 46px; margin: 16px 0; }
.p18 .wave i { width: 3px; border-radius: 2px; background: #fff; opacity: .7; }
.p18 .msg { background: #fff; color: #15130f; border-radius: 12px; padding: 10px; font-size: 12px; line-height: 1.4; margin-top: 8px; }
.p18 .bub { position: absolute; left: 14px; top: 196px; width: 200px; background: #fff; border-radius: 14px; padding: 12px; font-size: 13px; line-height: 1.35; box-shadow: 0 20px 34px -18px rgba(60, 20, 80, .5); }
.p18 .badge { position: absolute; right: 12px; top: 40px; background: #fff; border-radius: 8px; padding: 7px 10px; font-size: 11px; box-shadow: 0 10px 20px -10px rgba(0,0,0,.3); }`,
    html: `<div class="ph p18">
  ${nav(`<span style="width:34px;height:34px;border-radius:10px;background:#111"></span>`)}
  <div class="pad"><h1><span>Meeting notes</span>that write themselves</h1>
  <p>Sunehra records your calls in Urdu and English and sends the decisions to the people who need them.</p>
  <span class="pb" data-cta>Start for free</span>
  <div class="sub"><span class="tl">Book a demo</span><span>14-day trial · No card</span></div></div>
  <div class="vis"><div class="phone"><b style="font-size:17px">Weekly sprint review</b><div class="wave">${Array.from({ length: 40 }, (_, i) => `<i style="height:${8 + Math.round(Math.abs(Math.sin(i * 0.7)) * 34)}px"></i>`).join("")}</div><span class="mono" style="color:#999">00:12:39 · Analysing</span><div class="msg"><b>Sana</b> · Ship the slim version on web.</div></div>
  <div class="bub"><span class="mono" style="color:#7a3bd6">Sana · 05:45</span><br>The only thing left is the final illustration.</div><span class="badge">★ 4.9 · 2,000+ reviews</span></div>
</div>`,
  }),
  "theatre-isometric-object": () => ({
    css: `.p19 { background: #fbf9f4; background-image: linear-gradient(rgba(21,19,15,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(21,19,15,.05) 1px, transparent 1px); background-size: 30px 30px; }
.p19 .ann { display: inline-flex; gap: 8px; align-items: center; margin-top: 18px; background: #fff; border: 1px solid #e5e1d8; border-radius: 999px; padding: 5px 12px 5px 5px; font-size: 13px; }
.p19 .ann b { background: #15130f; color: #fff; border-radius: 999px; padding: 3px 10px; font-weight: 500; }
.p19 h1 { margin-top: 14px; font: 600 11cqi/1.04 "Instrument Sans"; letter-spacing: -.04em; }
.p19 p { margin-top: 12px; font-size: 15px; line-height: 1.5; color: #5f5a51; }
.p19 .pb { margin-top: 18px; background: #f26b2c; color: #fff; }
.p19 .tl { width: 100%; justify-content: center; }
.p19 .vis { position: relative; height: 300px; margin-top: 8px; }
.p19 .iso { position: absolute; left: 112px; top: 120px; width: 150px; height: 150px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(45deg); }
.p19 .iso i { position: absolute; inset: 0; background: #e4e2dd; border: 1px solid #cfcbc3; }
.p19 .iso .f1 { transform-origin: 0 100%; transform: rotateX(-90deg); background: #d8d5ce; }
.p19 .iso .f2 { transform-origin: 100% 0; transform: rotateY(90deg); background: #c9c5bd; }
.p19 .ui { position: absolute; background: #fff; border: 1px solid #e5e1d8; border-radius: 12px; padding: 10px 14px; box-shadow: 0 18px 30px -18px rgba(21,19,15,.3); font-size: 13px; }`,
    html: `<div class="ph p19">
  ${nav(`<b style="font-size:18px"><span style="color:#f26b2c">◆</span> stockly</b>`, { extra: `<span>Log in</span>` })}
  <div class="pad"><span class="ann"><b>New</b> Shared stock across shops ›</span>
  <h1>Run every store from one desk</h1>
  <p>List products once, keep stock in sync across your shops, and reorder before you run out.</p>
  <span class="pb" data-cta>Try free for 14 days</span><span class="tl">See demo</span></div>
  <div class="vis"><div class="iso" aria-hidden="true"><i></i><i class="f1"></i><i class="f2"></i></div>
  <div class="ui" style="left:24px;top:14px;width:150px"><span style="color:#2a7de1">✔</span> Active stores<br><b style="font-size:28px;font-weight:500">12</b></div>
  <div class="ui" style="right:24px;top:96px;width:150px">⚠ Restock low inventory</div>
  <span style="position:absolute;right:44px;top:22px;width:44px;height:44px;border-radius:13px;background:#f26b2c;transform:rotate(14deg);box-shadow:0 12px 22px -8px rgba(242,107,44,.6)"></span></div>
</div>`,
  }),

  // ---------------- connected-diagram ----------------
  "diagram-hub-nodes": () => ({
    css: `.p20 { background: #fff; padding-bottom: 28px; }
.p20 .vis { position: relative; height: 212px; margin-top: 10px; }
.p20 svg { position: absolute; left: 0; top: 0; }
.p20 .hub { position: absolute; left: 50%; top: 58px; width: 92px; height: 92px; margin-left: -46px; border-radius: 26px; background: linear-gradient(160deg, #a58bff, #7552f0); box-shadow: inset 0 -6px 12px rgba(0,0,0,.15), inset 0 6px 12px rgba(255,255,255,.35), 0 20px 34px -14px rgba(117,82,240,.6); display: grid; place-items: center; }
.p20 .hub span { width: 48px; height: 48px; border-radius: 50%; border: 3px solid #fff; display: grid; place-items: center; color: #fff; font-size: 22px; }
.p20 .ic { position: absolute; width: 56px; height: 56px; border-radius: 16px; display: grid; place-items: center; font-size: 24px; box-shadow: inset 0 -5px 9px rgba(0,0,0,.12), 0 12px 20px -12px rgba(0,0,0,.3); }
.p20 .face { position: absolute; width: 60px; height: 60px; border-radius: 18px; object-fit: cover; box-shadow: 0 0 0 4px #fff, 0 12px 20px -12px rgba(0,0,0,.3); }
.p20 h1 { margin-top: 14px; text-align: center; font: 700 12cqi/.95 "Instrument Sans"; letter-spacing: -.055em; }
.p20 p { margin-top: 14px; text-align: center; color: #8a857c; font-size: 15px; }
.p20 .pb { margin-top: 20px; background: #ff6b4a; color: #fff; border-radius: 10px; box-shadow: 0 12px 24px -12px rgba(255,107,74,.7); }`,
    html: `<div class="ph p20">
  ${nav(`<b style="font-size:17px">◐ Shift</b>`, { extra: `<span>Sign in</span>` })}
  <div class="vis" aria-hidden="true"><svg width="375" height="212" fill="none" stroke="#d6d3cc" stroke-width="1.5"><path d="M141 104 H70 M234 104 H305 M160 80 L110 40 M215 128 L265 172"/></svg>
  <img loading="lazy" decoding="async" class="face" src="${PHOTO("boy", 200, "&h=200&crop=faces")}" alt="" style="left:20px;top:74px"><span class="ic" style="left:84px;top:10px;background:#ffd84a">✦</span>
  <span class="hub"><span>✓</span></span>
  <span class="ic" style="right:20px;top:76px;background:#ff6b4a;color:#fff">⚡</span><img loading="lazy" decoding="async" class="face" src="${PHOTO("window", 200, "&h=200&crop=faces")}" alt="" style="left:252px;top:146px"></div>
  <div class="pad"><h1>All of HR, one calm place</h1>
  <p>Hiring, leave, payroll and reviews for teams of 10 to 500.</p>
  <span class="pb" data-cta>Request a demo</span></div>
</div>`,
  }),
  "diagram-flow-line": () => ({
    css: `.p21 { background: #f3f1ec; padding-bottom: 28px; }
.p21 h1 { margin-top: 22px; font: 500 12cqi/1 "Instrument Sans"; letter-spacing: -.05em; }
.p21 h1 span { display: block; color: #9b958a; }
.p21 p { margin-top: 14px; font-size: 15px; color: #5f5a51; }
.p21 ol { position: relative; list-style: none; margin: 22px 0 0; padding: 0 0 0 36px; }
.p21 ol::before { content: ""; position: absolute; left: 9px; top: 10px; bottom: -14px; width: 2px; background: repeating-linear-gradient(180deg, #d24f29 0 8px, transparent 8px 14px); }
.p21 li { position: relative; height: 44px; display: flex; align-items: center; justify-content: space-between; font-size: 15px; border-bottom: 1px solid rgba(21,19,15,.1); }
.p21 li::before { content: ""; position: absolute; left: -34px; width: 18px; height: 18px; border-radius: 50%; background: #f3f1ec; border: 2px solid #d24f29; box-sizing: border-box; }
.p21 li.on::before { background: #d24f29; }
.p21 li span { color: #8a857c; font-size: 13px; }
.p21 .pb { margin-top: 18px; background: #15130f; color: #fff; }`,
    html: `<div class="ph p21">
  ${nav(`<b style="font-size:20px">relay</b>`, { extra: `<span>Sign in</span>` })}
  <div class="pad"><h1>Your support,<span>handled.</span></h1>
  <p>Every email, chat and WhatsApp message, sorted and answered in one queue.</p>
  <ol><li class="on">Inbox<span>every channel</span></li><li class="on">Sort<span>by account</span></li><li>Reply<span>with your tone</span></li><li>Report<span>weekly</span></li></ol>
  <span class="pb" data-cta>Book a demo →</span></div>
</div>`,
  }),

  // ---------------- proof-shelf ----------------
  "claim-stat-shelf": () => ({
    css: `.p22 { background: radial-gradient(ellipse 90% 40% at 20% 100%, #ff5a1f 0, rgba(255,90,31,0) 70%), radial-gradient(ellipse 70% 40% at 90% 92%, #ffd36b 0, rgba(255,211,107,0) 70%), #fff; padding-bottom: 24px; }
.p22 h1 { margin-top: 26px; text-align: center; font: 400 10.5cqi/1.05 "Instrument Sans"; letter-spacing: -.045em; text-wrap: balance; }
.p22 p { margin-top: 14px; text-align: center; font-size: 15px; line-height: 1.45; color: #4f4a44; }
.p22 .pb { margin-top: 20px; background: #ff5a1f; color: #fff; box-shadow: 0 14px 26px -10px rgba(255,90,31,.7), inset 0 1px 0 rgba(255,255,255,.4); }
.p22 .shelf { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 26px 16px 0; padding: 10px; border-radius: 22px; background: rgba(255,255,255,.55); backdrop-filter: blur(10px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8); }
.p22 .c { background: #fff; border-radius: 14px; padding: 12px; display: grid; gap: 8px; }
.p22 .c span { color: #7a8190; font-size: 12px; line-height: 1.2; } .p22 .c span b { display: block; color: #15130f; font-weight: 500; font-size: 13px; }
.p22 .c strong { font: 600 26px/1 "Instrument Sans"; letter-spacing: -.03em; } .p22 .c em { font-style: normal; font-size: 11px; color: #22a35a; margin-left: 4px; }
.p22 .bars { display: flex; gap: 4px; align-items: end; height: 28px; } .p22 .bars i { flex: 1; background: #fde1d6; } .p22 .bars i.o { background: #ff5a1f; }`,
    html: `<div class="ph p22">
  ${nav(`<b style="font-size:15px">✦ HELPDESKA</b>`, { extra: `<span>Sign in</span>` })}
  <div class="pad"><h1>The support desk built for B2B teams</h1>
  <p>One place to answer customers and see what every account needs next.</p>
  <span class="pb" data-cta>Book a demo</span></div>
  <div class="shelf">
    <div class="c"><span>Open<b>Conversations</b></span><strong>127<em>↑</em></strong><span class="bars"><i style="height:50%"></i><i class="o" style="height:100%"></i><i style="height:70%"></i><i style="height:40%"></i><i style="height:60%"></i></span></div>
    <div class="c"><span>Median<b>First reply</b></span><strong>4.2m<em>↑</em></strong><svg viewBox="0 0 120 28" height="28"><path d="M0 24 Q 60 -6 120 24" stroke="#5b7bf0" stroke-width="3" fill="none"/></svg></div>
    <div class="c"><span>Resolved<b>Today</b></span><strong>98<em>↑</em></strong><span class="bars"><i style="height:30%"></i><i style="height:45%"></i><i style="height:60%"></i><i style="height:70%"></i><i class="o" style="height:100%"></i></span></div>
    <div class="c"><span>AI<b>Auto-resolved</b></span><strong>54%</strong><svg viewBox="0 0 120 28" height="28"><path d="M0 18 C 15 0, 25 28, 40 18 S 70 4, 85 18 S 110 26, 120 14" stroke="#ff5a1f" stroke-width="2.5" fill="none"/></svg></div>
  </div>
</div>`,
  }),
  "claim-big-numbers-rule": () => ({
    css: `.p23 { background: #f2f0ec; padding-bottom: 28px; }
.p23 h1 { margin-top: 26px; font: 400 9cqi/1.06 "Instrument Sans"; letter-spacing: -.04em; }
.p23 h1 span { display: block; color: #8e887d; }
.p23 .pb { margin-top: 20px; background: #15130f; color: #fff; }
.p23 .rule { height: 1px; background: #15130f; margin-top: 28px; }
.p23 .nums { display: grid; grid-template-columns: 1fr 1fr; gap: 22px 16px; margin-top: 20px; }
.p23 .nums b { display: block; font: 300 17cqi/1 "Instrument Sans"; letter-spacing: -.06em; }
.p23 .nums sup { font-size: .36em; color: #d24f29; vertical-align: top; position: relative; top: .3em; letter-spacing: 0; }
.p23 .nums span { display: block; margin-top: 8px; font-size: 13px; line-height: 1.35; color: #5f5a51; }`,
    html: `<div class="ph p23">
  ${nav(`<b style="font-size:18px">Qalam Advisory</b>`)}
  <div class="pad"><h1>We settle commercial disputes<span>before they reach a courtroom.</span></h1>
  <span class="pb" data-cta>Book a free first hour</span>
  <div class="rule"></div>
  <div class="nums"><div><b>412<sup>+</sup></b><span>disputes settled since 2011</span></div><div><b>4.9<sup>/5</sup></b><span>average client rating</span></div><div><b>81<sup>%</sup></b><span>closed without litigation</span></div><div><b>11<sup>d</sup></b><span>median time to first offer</span></div></div></div>
</div>`,
  }),

  // ---------------- image-strip ----------------
  "strip-treated-tiles": () => ({
    css: `.p24 { background: #f4f5f3; padding-bottom: 26px; }
.p24 .eb { display: block; margin-top: 18px; } .p24 .eb::before { content: "• "; }
.p24 h1 { margin-top: 10px; font: 400 11cqi/1 "Instrument Sans"; letter-spacing: -.05em; }
.p24 p { margin-top: 14px; font-size: 15px; line-height: 1.5; color: #4c4f4b; }
.p24 .cta { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 18px; }
.p24 .cta .pb { font-size: 15px; }
.p24 .swipe { margin-top: 22px; }
.p24 .t { position: relative; width: 262px; height: 320px; border-radius: 18px; overflow: hidden; }
.p24 .t img { width: 100%; height: 100%; object-fit: cover; }
.p24 .t .rib { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(90deg, rgba(255,255,255,.22) 0 6px, rgba(255,255,255,0) 6px 14px); }
.p24 .t .blur { backdrop-filter: blur(10px); }
.p24 .t .tint { position: absolute; inset: 0; background: linear-gradient(160deg, rgba(150,200,210,.35), rgba(220,240,200,.25)); mix-blend-mode: soft-light; }
.p24 .mk { position: absolute; left: 14px; bottom: 14px; background: #dff35b; border-radius: 8px; padding: 7px 9px; font: 500 10px/1.2 "JetBrains Mono"; color: #1c2a12; }`,
    html: `<div class="ph p24">
  ${nav(`<b style="font-size:24px;letter-spacing:-.04em">nīon<sup style="font-size:10px">®</sup></b>`)}
  <div class="pad"><span class="eb mono">AI-assisted care</span>
  <h1>Care that reads your body first</h1>
  <p>Scans, history and daily signals read together, so your doctor starts each visit knowing what changed.</p>
  <div class="cta"><span class="pb" style="background:#7f9b9e;color:#fff">Ask a question</span><span class="pb" style="background:#dff35b" data-cta>Book a scan</span></div></div>
  <div class="swipe"><div class="t"><img loading="lazy" decoding="async" src="${PHOTO("face", 600)}" alt=""><span class="tint"></span><span class="rib blur" style="left:55%;right:0"></span><span class="mk">▦ QR</span></div><div class="t"><img loading="lazy" decoding="async" src="${PHOTO("coat", 600)}" alt=""><span class="rib" style="left:0;right:0"></span><span class="mk">▶ Patient R938</span></div><div class="t"><img loading="lazy" decoding="async" src="${PHOTO("clinic", 600)}" alt=""><span class="tint"></span><span class="mk">BPM 72</span></div></div>
</div>`,
  }),
  "strip-filmstrip-captions": () => ({
    css: `.p25 { background: #f3efe8; padding-bottom: 26px; }
.p25 h1 { margin-top: 22px; font: 400 13cqi/.92 "Instrument Serif"; letter-spacing: -.03em; }
.p25 h1 span { display: block; color: #9a9184; }
.p25 .dates { display: block; margin-top: 16px; color: #5f574c; }
.p25 .tl { margin-top: 6px; }
.p25 .swipe { margin-top: 16px; }
.p25 figure { margin: 0; } .p25 figure img { height: 250px; object-fit: cover; }
.p25 figcaption { display: flex; gap: 10px; margin-top: 10px; font-size: 13px; color: #5f574c; }`,
    html: `<div class="ph p25">
  ${nav(`<span style="font:400 24px/1 'Instrument Serif'">Noorframe</span>`)}
  <div class="pad"><h1>Weddings, quietly kept<span>since 2014.</span></h1>
  <span class="dates mono">Lahore · Hunza · Karachi · 214 weddings</span>
  <span class="tl" data-cta>See the weddings →</span></div>
  <div class="swipe">${[["haveli", 300, "Baraat, Androon"], ["river", 190, "Hunza, after"], ["canopy", 260, "Nikah, phool"], ["candle", 170, "Mehndi night"], ["trees", 270, "Walima walk"]].map(([k, w, c], i) => `<figure><img loading="lazy" decoding="async" src="${PHOTO(k, 600, "&h=500")}" alt="" style="width:${w}px"><figcaption><span class="mono">0${i + 1}</span>${c}</figcaption></figure>`).join("")}</div>
</div>`,
  }),

  // ---------------- atmosphere ----------------
  "atmosphere-sky-serif": () => ({
    css: `.p26 { background: #fff; padding-bottom: 26px; }
.p26 .bg { position: absolute; left: 0; top: 0; width: 100%; height: 420px; object-fit: cover; object-position: 50% 0; -webkit-mask-image: linear-gradient(#000 0, transparent 80%); mask-image: linear-gradient(#000 0, transparent 80%); opacity: .42; filter: saturate(.6) brightness(1.25); }
.p26 .body { position: relative; text-align: center; }
.p26 .tog { display: block; position: relative; width: 48px; height: 26px; margin: 22px auto 0; border-radius: 999px; background: #f06a2c; box-shadow: inset 0 2px 4px rgba(0,0,0,.2); }
.p26 .tog::after { content: ""; position: absolute; right: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; }
.p26 h1 { margin-top: 18px; font: 400 12cqi/.94 "Bodoni Moda"; font-variation-settings: "opsz" 96; letter-spacing: -.035em; text-wrap: balance; }
.p26 p { margin-top: 16px; font-size: 15px; line-height: 1.5; color: #3f3c37; }
.p26 .pb { margin-top: 20px; background: #15130f; color: #fff; border-radius: 12px; padding: 0 6px 0 22px; justify-content: space-between; }
.p26 .pb i { width: 40px; height: 40px; border-radius: 8px; background: #f06a2c; display: grid; place-items: center; font-style: normal; }
.p26 .chips { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 20px; font-size: 14px; text-align: left; }
.p26 .chips span::before { content: "■ "; color: #f06a2c; }
.p26 .lg3 { margin-top: 24px; padding-top: 18px; border-top: 1px solid #e8e5df; }`,
    html: `<div class="ph p26">
  <img loading="lazy" decoding="async" class="bg" src="${PHOTO("lake", 900)}" alt="">
  ${nav(`<span style="font:400 24px/1 'Bodoni Moda'">Daftar</span>`, { extra: `<span>Log in</span>` })}
  <div class="body pad"><span class="tog" aria-hidden="true"></span>
  <h1>One portal for every client and project</h1>
  <p>Files, messages, approvals and invoices in one quiet place your clients will actually open.</p>
  <span class="pb" data-cta>Get early access <i aria-hidden="true">↗</i></span>
  <div class="chips"><span>Projects</span><span>Files</span><span>Messages</span><span>Billing</span></div>
  ${logos3()}</div>
</div>`,
  }),
  "atmosphere-dusk-full": () => ({
    css: `.p27 { color: #fbf3e8; background: #23170e; }
.p27 .scr { position: relative; height: 667px; display: flex; flex-direction: column; }
.p27 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 55% 40%; filter: brightness(.7) saturate(1.1); }
.p27 .scrim { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(20,12,6,.9) 0, rgba(20,12,6,.5) 30%, rgba(20,12,6,0) 55%); }
.p27 .low { position: relative; margin-top: auto; padding: 0 20px 90px; }
.p27 h1 { margin-top: 10px; font: 300 11cqi/1.02 Fraunces; letter-spacing: -.02em; }
.p27 h1 em { display: block; font-weight: 300; }
.p27 .stick { position: absolute; left: 16px; right: 16px; bottom: 16px; }
.p27 .pb { background: #fbf3e8; color: #23170e; box-shadow: 0 12px 30px -10px rgba(0,0,0,.6); }`,
    html: `<div class="ph p27">
  <div class="scr"><img loading="lazy" decoding="async" class="bg" src="${PHOTO("cafe", 1000)}" alt=""><div class="scrim"></div>
  ${nav(`<span style="font:400 26px/1 Fraunces;font-style:italic">Dera 71</span>`, { extra: `<span style="font-size:18px">☏</span>` })}
  <div class="low"><span class="mono">Burns Road · open till 2 am</span><h1>Nihari after midnight,<em>on Burns Road.</em></h1></div>
  <div class="stick"><span class="pb" data-cta>Reserve a table →</span></div></div>
</div>`,
  }),

  // ---------------- abstract-split ----------------
  "abstract-glass-column": () => ({
    css: `.p28 { background: #f2f0ee; padding-bottom: 26px; }
.p28 .art { position: relative; height: 200px; overflow: hidden; }
.p28 .sph { position: absolute; left: 50%; top: 14px; width: 220px; height: 220px; margin-left: -110px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #ffd7b0 0, #ff7a2f 35%, #d4321e 70%, #8c1c16 100%); }
.p28 .col { position: absolute; top: 0; bottom: 0; width: 46px; backdrop-filter: blur(12px); background: linear-gradient(90deg, rgba(255,255,255,.25), rgba(214,60,40,.25) 50%, rgba(255,255,255,.15)); }
.p28 h1 { margin-top: 22px; font: 300 12.5cqi/1 Archivo; font-stretch: 112%; letter-spacing: -.05em; }
.p28 h1 em { display: block; font-weight: 300; }
.p28 p { margin-top: 14px; font-size: 15px; line-height: 1.5; color: #55504a; }
.p28 .pb { margin-top: 20px; width: calc(100% - 4px); background: #e2532d; color: #fff; border-radius: 0; box-shadow: 4px 4px 0 #15130f; }
.p28 .trust { display: flex; gap: 10px; align-items: center; margin-top: 18px; font-size: 13px; }`,
    html: `<div class="ph p28">
  ${nav(`<span style="color:#e2532d;font-size:24px">✓</span>`)}
  <div class="art" aria-hidden="true"><span class="sph"></span>${[40, 130, 220, 300].map((x, i) => `<span class="col" style="left:${x}px;opacity:${0.65 + (i % 2) * 0.2}"></span>`).join("")}</div>
  <div class="pad"><h1>Quiet<em>intelligence</em></h1>
  <p>We help mid-sized firms in Pakistan put AI to work on the jobs that eat their week.</p>
  <span class="pb" data-cta>Book a free consultation</span>
  <div class="trust">${avatars(["face", "coat", "boy"], 28)}<span>★ 4.8 from 60 clients</span></div></div>
</div>`,
  }),
  "abstract-noise-orb": () => ({
    css: `.p29 { background: #0e0e0d; color: #f1eee7; padding-bottom: 28px; }
.p29 .orb { position: absolute; left: 150px; top: 70px; width: 410px; height: 410px; border-radius: 50%; background: radial-gradient(circle at 40% 40%, #ffb38a 0, #e0532f 30%, #6a2bd6 62%, rgba(106,43,214,0) 72%); }
.p29 .noise { position: absolute; inset: 0; opacity: .3; mix-blend-mode: overlay; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.p29 .m { position: relative; display: block; margin-top: 14px; color: #8d897f; }
.p29 h1 { position: relative; margin-top: 230px; font: 500 13cqi/.94 "Instrument Sans"; letter-spacing: -.055em; }
.p29 h1 span { display: block; color: rgba(241,238,231,.55); }
.p29 .tl { position: relative; margin-top: 14px; text-decoration: none; font-size: 16px; }`,
    html: `<div class="ph p29">
  <span class="orb" aria-hidden="true"></span><span class="noise" aria-hidden="true"></span>
  ${nav(`<b style="letter-spacing:.2em">LOGIC/9</b>`)}
  <div class="pad"><span class="m mono">v2.4 · December 2026</span>
  <h1>Models that explain<span>their answers.</span></h1>
  <span class="tl" data-cta>Read the paper →</span></div>
</div>`,
  }),
};
