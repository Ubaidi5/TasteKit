// Live renders of every hero recipe for the Hero Lab. Each render is drawn on a 1440×900 stage with
// real photos (Unsplash, already used by the demo sites), CSS-drawn objects and the recipe's own type.
// Copy is invented for fictional brands.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  lifter: "photo-1517836357463-d25dfeac3438", boxer: "photo-1517438322307-e67111335449", glove: "photo-1583473848882-f9a5bc7fd2ee",
  house: "photo-1512917774080-9991f1c4c750", brick: "photo-1600585154340-be6161a56a0c", farm: "photo-1600047509807-ba8f99d2cdde",
  kurta: "photo-1490481651871-ab68de25d43d", rails: "photo-1445205170230-053b83016050", rose: "photo-1594633312681-425c7b97ccd1",
  shirt: "photo-1602810318383-e386cc2a3ccf", sage: "photo-1523381210434-271e8be1f52b", knit: "photo-1556905055-8f358a7a47b2",
  bride: "photo-1610173827043-9db50e0d8ef9", veil: "photo-1600685890506-593fdf55949b", face: "photo-1674932668403-33398b81c92f",
  window: "photo-1738511980236-c670a95a3970", coat: "photo-1517462964-21fdcec3f25b", nath: "photo-1684868265714-fd2300637c23",
  latte: "photo-1509042239860-f550ce710b93", pour: "photo-1442512595331-e89e73853f31", beans: "photo-1561986810-4f3ba2f46ceb",
  barista: "photo-1774294503075-c20da7d4636d", cafe: "photo-1453614512568-c4024d13c247",
  peaks: "photo-1506905925346-21bda4d32df4", lake: "photo-1501785888041-af3ef285b470", ridge: "photo-1464822759023-fed622ff2c3b",
  haveli: "photo-1688850771112-57db075cca0c", river: "photo-1630526720753-aa4e71acf67d", trees: "photo-1735052712464-9d24b69be5f5",
  canopy: "photo-1727430256509-0f897d6f4765", candle: "photo-1707665231481-f0d3e1fceb0b", clinic: "photo-1629909613654-28e377c37b09",
  courtyard: "photo-1600566753190-17f0baa2a6c3", niches: "photo-1618221195710-dd6b41faaea6", boy: "photo-1758612898304-1a6bb546ac44",
};
export const PHOTO = (k, w, extra) => U(P[k], w, extra);

export const LAB_FONTS = "https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&family=Pinyon+Script&family=Bricolage+Grotesque:opsz,wght@12..96,300..800&display=swap";

const avatars = (keys, size = 34) => `<span class="av">${keys.map((k) => `<img loading="lazy" decoding="async" src="${PHOTO(k, 120, "&h=120&crop=faces")}" alt="" style="width:${size}px;height:${size}px">`).join("")}</span>`;
const arrowDisc = (bg, fg) => `<span style="display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:${bg};color:${fg};font-size:20px">→</span>`;
const logos = (color = "#8d877c") => `<div class="logos" style="color:${color}"><span style="font-family:Archivo;font-weight:800;font-stretch:125%">NORTHWIND</span><span style="font-family:'Bodoni Moda';font-style:italic">Halcyon</span><span style="font-family:Bricolage Grotesque;font-weight:700">loopwise</span><span style="font-family:Archivo;font-weight:300;letter-spacing:.3em">ARCADIA</span><span style="font-family:Fraunces;font-weight:600">Tessel&amp;Co</span></div>`;

export const BASE_CSS = `
.stage { position: absolute; inset: 0 auto auto 0; width: 1440px; height: 900px; overflow: hidden; transform-origin: 0 0; font-family: "Instrument Sans", sans-serif; color: #15130f; }
.stage * { box-sizing: border-box; }
.stage img { display: block; }
.stage .abs { position: absolute; }
.stage .av { display: inline-flex; } .stage .av img { border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 3px var(--ring, #fff); margin-left: -10px; } .stage .av img:first-child { margin-left: 0; }
.stage .logos { display: flex; justify-content: space-between; align-items: center; font-size: 26px; }
.stage .pill { display: inline-flex; align-items: center; gap: 12px; height: 54px; padding: 0 26px; border-radius: 999px; font-size: 17px; font-weight: 500; }
.stage .snav { position: absolute; top: 0; left: 0; right: 0; height: 96px; display: flex; align-items: center; justify-content: space-between; padding: 0 64px; font-size: 16px; }
.stage .snav .links { display: flex; gap: 40px; }
.stage .mono { font-family: "JetBrains Mono", monospace; font-size: 13px; letter-spacing: .06em; text-transform: uppercase; }
`;

export const RENDERS = {
  // ---------------- wordmark-depth ----------------
  "wordmark-subject-front": () => ({
    css: `.s1 { background: #f5f3ef; }
.s1 .word { left: 40px; right: 40px; top: 330px; font: 900 270px/.8 Archivo; font-stretch: 125%; letter-spacing: -.045em; color: #d7261e; text-align: center; white-space: nowrap; }
.s1 .subj { left: 500px; top: 90px; width: 440px; height: 810px; object-fit: cover; object-position: 50% 20%; -webkit-mask-image: radial-gradient(ellipse 46% 58% at 50% 46%, #000 62%, transparent 100%); mask-image: radial-gradient(ellipse 46% 58% at 50% 46%, #000 62%, transparent 100%); }
.s1 .quote { left: 64px; top: 210px; width: 380px; font: 700 26px/1.2 Archivo; text-transform: uppercase; letter-spacing: -.01em; }
.s1 .quote small { display: block; margin-top: 16px; font: 400 14px/1 "Instrument Sans"; text-transform: none; color: #6f685d; }
.s1 .num { right: 64px; top: 170px; font: 900 220px/.8 Archivo; font-stretch: 62%; color: transparent; background: repeating-linear-gradient(135deg, #15130f 0 2px, transparent 2px 7px); -webkit-background-clip: text; background-clip: text; }
.s1 .vid { left: 64px; bottom: 56px; width: 360px; height: 200px; overflow: hidden; }
.s1 .vid img { width: 100%; height: 100%; object-fit: cover; }
.s1 .vid i { position: absolute; left: 50%; top: 50%; width: 62px; height: 62px; margin: -31px; border-radius: 50%; background: #d7261e; display: grid; place-items: center; color: #fff; font-style: normal; font-size: 20px; }
.s1 .next { right: 64px; bottom: 56px; width: 380px; height: 200px; background: #121110; color: #f5f3ef; padding: 26px 28px; display: grid; align-content: space-between; }
.s1 .chip { background: #d7261e; border-radius: 999px; padding: 6px 14px; font: 600 13px/1 "Instrument Sans"; }
.s1 .row { display: flex; justify-content: space-between; align-items: center; font-size: 19px; }
.s1 .vs { width: 40px; height: 40px; border-radius: 50%; border: 1px solid #5d5850; display: grid; place-items: center; font-size: 12px; }
.s1 .snav .logo { width: 72px; height: 72px; border-radius: 50%; background: #d7261e; color: #fff; display: grid; place-items: center; font: 700 17px/1 Archivo; text-align: center; }`,
    html: `<div class="stage s1">
  <div class="snav"><span style="display:flex;gap:28px;align-items:center"><span class="logo">Hamza<br>Rao</span><span>Lahore Lions</span><span style="color:#6f685d">Light-heavyweight</span></span><span class="links"><span>○ Fights</span><span>○ Sponsors</span><span>○ Training camp</span></span></div>
  <p class="abs quote">“I lost twice before I learned to wait for the third round.”<small>Hamza Rao</small></p>
  <span class="abs num" aria-hidden="true">07</span>
  <h1 class="abs word">HAMZA RAO</h1>
  <img loading="lazy" decoding="async" class="abs subj" src="${PHOTO("boxer", 1100)}" alt="">
  <div class="abs vid"><img loading="lazy" decoding="async" src="${PHOTO("lifter", 800)}" alt=""><i>▶</i></div>
  <div class="abs next"><div class="row"><span class="chip">NEXT BOUT</span><span>Sat 21:00</span></div><div class="row"><span>Rao</span><span class="vs">VS</span><span>Iqbal</span></div><div class="row" style="font-size:15px;color:#a59e8f"><span>Lahore Fight Night</span><span>Main card</span></div></div>
</div>`,
  }),
  "wordmark-two-tone-building": () => ({
    css: `.s2 { background: #f4ece0; }
.s2 .swoosh { inset: 0; }
.s2 .eyebrow { left: 0; right: 0; top: 150px; text-align: center; font: 500 36px/1 "Instrument Sans"; letter-spacing: -.01em; }
.s2 .word { left: 0; right: 0; top: 225px; text-align: center; font: 800 186px/.85 Archivo; font-stretch: 100%; letter-spacing: -.035em; white-space: nowrap; }
.s2 .word b { font-weight: 800; color: #c38a3d; }
.s2 .bld { left: 470px; top: 330px; width: 600px; height: 600px; object-fit: cover; object-position: 50% 60%; border-radius: 300px 300px 0 0; }
.s2 .tag { left: 80px; top: 600px; width: 380px; font-size: 24px; line-height: 1.35; }
.s2 .cta { left: 80px; top: 720px; display: flex; align-items: center; }
.s2 .cta span:first-child { background: #3a2410; color: #fff; height: 56px; padding: 0 28px; border-radius: 999px; display: grid; place-items: center; font-weight: 600; margin-right: -10px; }
.s2 .chips { right: 80px; top: 590px; width: 300px; display: flex; flex-wrap: wrap; gap: 12px; }
.s2 .chips span { border: 1.5px solid #c9a06a; border-radius: 999px; height: 56px; padding: 0 22px; display: grid; place-items: center; font: 600 17px/1 "Instrument Sans"; letter-spacing: .02em; }
.s2 .chips .ic { width: 56px; padding: 0; color: #c38a3d; font-size: 22px; }
.s2 .ex { right: 230px; top: 760px; font-size: 24px; text-decoration: underline; text-underline-offset: 6px; }
.s2 .snav { margin: 24px 64px; left: 0; right: 0; width: auto; height: 64px; border: 1.5px solid #d9b98a; border-radius: 999px; padding: 0 10px 0 28px; }
.s2 .snav b { color: #c38a3d; font-weight: 500; }`,
    html: `<div class="stage s2">
  <svg class="abs swoosh" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true"><path d="M0 760 C 300 470, 620 420, 900 560 S 1300 600, 1440 300 L1440 900 L0 900Z" fill="#ecdcc4"/></svg>
  <div class="snav"><span style="font-size:20px;letter-spacing:.04em">NOOR<b>HEIGHTS</b></span><span class="links"><span>Homes</span><span>Floor plans</span><span>Amenities</span><span>About</span></span><span style="background:#3a2410;color:#fff;border-radius:999px;padding:12px 24px;font-weight:600">Book a visit</span></div>
  <p class="abs eyebrow">A garden on every floor</p>
  <h1 class="abs word">NOOR <b>HEIGHTS</b></h1>
  <img loading="lazy" decoding="async" class="abs bld" src="${PHOTO("house", 1100)}" alt="">
  <p class="abs tag">Forty homes in Gulberg where every floor opens onto its own planted terrace.</p>
  <div class="abs cta"><span>See the homes</span>${arrowDisc("#c38a3d", "#fff")}</div>
  <div class="abs chips"><span class="ic">⌂</span><span>ROOFTOP POOL</span><span>PARKING</span><span>STUDIOS</span></div>
  <span class="abs ex">Explore</span>
</div>`,
  }),
  "wordmark-stacked-sandwich": () => ({
    css: `.s3 { background: #c4452a; color: #f6efe4; }
.s3 .l1 { left: 56px; top: 110px; font: 900 330px/.78 Archivo; font-stretch: 62%; letter-spacing: -.01em; }
.s3 .l2 { right: 56px; top: 470px; font: 900 330px/.78 Archivo; font-stretch: 62%; color: transparent; -webkit-text-stroke: 3px #f6efe4; z-index: 3; }
.s3 .subj { left: 520px; top: 40px; width: 420px; height: 760px; object-fit: cover; z-index: 2; -webkit-mask-image: radial-gradient(ellipse 50% 55% at 50% 48%, #000 66%, transparent 100%); mask-image: radial-gradient(ellipse 50% 55% at 50% 48%, #000 66%, transparent 100%); }
.s3 .meta { left: 56px; right: 56px; bottom: 34px; border-top: 1px solid rgba(246,239,228,.45); padding-top: 16px; display: flex; justify-content: space-between; z-index: 4; }
.s3 .stk { left: 1060px; top: 150px; width: 150px; height: 150px; border-radius: 50%; background: #f6efe4; color: #c4452a; display: grid; place-items: center; text-align: center; font: 700 16px/1.15 Archivo; transform: rotate(9deg); text-transform: uppercase; z-index: 4; }`,
    html: `<div class="stage s3">
  <h1 class="abs l1">SUMMER</h1>
  <img loading="lazy" decoding="async" class="abs subj" src="${PHOTO("rose", 900)}" alt="">
  <span class="abs l2" aria-hidden="true">DROP 26</span>
  <span class="abs stk">Hand-<br>loomed<br>in Hala</span>
  <div class="abs meta mono"><span>Kaarvan</span><span>Karachi</span><span>12 pieces</span><span>From 14 May →</span></div>
</div>`,
  }),

  // ---------------- type-poster ----------------
  "poster-serif-around-portrait": () => ({
    css: `.s4 { background: #f2ece1; color: #c1251b; }
.s4 .w { font: 500 200px/.8 "Bodoni Moda"; letter-spacing: -.02em; text-transform: uppercase; }
.s4 .a { left: 70px; top: 120px; } .s4 .b { left: 70px; top: 290px; }
.s4 .subj { left: 470px; top: 40px; width: 560px; height: 860px; object-fit: cover; object-position: 50% 25%; -webkit-mask-image: radial-gradient(ellipse 48% 60% at 50% 45%, #000 64%, transparent 100%); mask-image: radial-gradient(ellipse 48% 60% at 50% 45%, #000 64%, transparent 100%); }
.s4 .c { left: 330px; top: 480px; color: rgba(242, 236, 225, .62); z-index: 2; white-space: nowrap; }
.s4 .d { right: 70px; top: 640px; z-index: 2; }
.s4 .scr { right: 250px; top: 600px; font: 400 92px/1 "Pinyon Script"; color: #c1251b; z-index: 3; text-transform: none; }
.s4 .para { right: 70px; top: 130px; width: 330px; font: italic 400 19px/1.4 "Bodoni Moda"; color: #2a241d; text-align: right; }
.s4 .hours { right: 70px; top: 470px; width: 330px; display: flex; justify-content: space-between; font: 500 16px/1.4 "Instrument Sans"; color: #15130f; }
.s4 .tkt { left: 70px; bottom: 0; width: 250px; height: 300px; background: #121110; color: #f2ece1; display: grid; justify-items: center; align-content: start; gap: 20px; padding-top: 34px; font: 500 17px/1 "Instrument Sans"; letter-spacing: .06em; }
.s4 .tkt::before { content: ""; position: absolute; left: 14px; right: 14px; top: 76px; border-top: 3px dotted #f2ece1; }
.s4 .tkt img { width: 150px; height: 120px; object-fit: cover; margin-top: 16px; outline: 6px solid #8a6a3a; }
.s4 .snav { color: #15130f; } .s4 .snav .w2 { font: 400 40px/1 "Pinyon Script"; }`,
    html: `<div class="stage s4">
  <div class="snav"><span style="font-size:30px">+</span><span class="w2">Rangeen</span><span style="font-weight:500">SITTINGS</span></div>
  <span class="abs w a">Every</span><span class="abs w b">Face</span>
  <img loading="lazy" decoding="async" class="abs subj" src="${PHOTO("bride", 1100)}" alt="">
  <span class="abs w c">Holds</span>
  <span class="abs scr">a story</span>
  <h1 class="abs w d">Told</h1>
  <p class="abs para">Each portrait is a long conversation in good light, printed by hand and kept for a lifetime.</p>
  <div class="abs hours"><span>STUDIO OPEN</span><span>10:00 — 19:00</span></div>
  <div class="abs tkt"><span>BOOK A SITTING</span><img loading="lazy" decoding="async" src="${PHOTO("veil", 400)}" alt=""></div>
</div>`,
  }),
  "poster-condensed-grid": () => ({
    css: `.s5 { background: #efede8; background-image: linear-gradient(90deg, rgba(21,19,15,.08) 1px, transparent 1px); background-size: 120px 100%; }
.s5 .r { font: 800 230px/.84 Archivo; font-stretch: 62%; text-transform: uppercase; letter-spacing: -.01em; white-space: nowrap; }
.s5 .r1 { left: 0; top: 120px; } .s5 .r2 { left: 360px; top: 330px; } .s5 .r3 { right: 0; top: 540px; color: transparent; -webkit-text-stroke: 2.5px #15130f; }
.s5 .ph { left: 0; top: 548px; width: 600px; height: 190px; object-fit: cover; }
.s5 .cap { color: #6b655a; }
.s5 .scroll { right: 120px; bottom: 30px; width: 1px; height: 70px; background: #15130f; }`,
    html: `<div class="stage s5">
  <div class="snav"><span style="font:800 22px/1 Archivo;font-stretch:62%;letter-spacing:.04em">KHAKA/STUDIO</span><span class="links mono"><span>Work</span><span>Studio</span><span>Contact</span></span></div>
  <h1><span class="abs r r1">New houses</span><span class="abs r r2">for a hot</span><span class="abs r r3">city</span></h1>
  <img loading="lazy" decoding="async" class="abs ph" src="${PHOTO("farm", 1000)}" alt="">
  <span class="abs cap mono" style="left:0;top:760px;padding-left:4px">01.26 — Raiwind farmhouse</span>
  <span class="abs cap mono" style="left:600px;top:100px">N 31.52 · E 74.35</span>
  <span class="abs cap mono" style="right:140px;bottom:40px">Scroll</span><span class="abs scroll"></span>
</div>`,
  }),

  // ---------------- cutout-stage ----------------
  "cutout-on-blob": () => ({
    css: `.s6 { background: #fffdf9; }
.s6 .blob { right: -60px; top: 150px; width: 900px; height: 800px; }
.s6 .subj { left: 760px; top: 110px; width: 560px; height: 560px; border-radius: 50%; object-fit: cover; box-shadow: 0 40px 80px -30px rgba(90, 45, 10, .45); }
.s6 h1 { left: 110px; top: 260px; margin: 0; font: 500 112px/1 Fraunces; font-variation-settings: "SOFT" 100, "opsz" 144; letter-spacing: -.02em; color: #2a1608; }
.s6 p { left: 112px; top: 640px; width: 470px; font: 400 22px/1.45 "Bricolage Grotesque"; color: #4f3a2a; margin: 0; }
.s6 .btn { left: 110px; top: 760px; background: #f3b98b; color: #2a1608; height: 66px; padding: 0 34px; border-radius: 18px; display: grid; place-items: center; font: 600 21px/1 "Bricolage Grotesque"; border: 1.5px solid #e09a63; }
.s6 .bean { width: 46px; height: 66px; border-radius: 50%; background: #9c6a45; opacity: .55; }
.s6 .bean::after { content: ""; position: absolute; left: 50%; top: 10%; bottom: 10%; width: 4px; margin-left: -2px; border-radius: 4px; background: #fffdf9; transform: rotate(8deg); }
.s6 .snav .links { font: 500 19px/1 "Bricolage Grotesque"; letter-spacing: .06em; }`,
    html: `<div class="stage s6">
  <div class="snav"><span style="font:600 34px/1 Fraunces;font-style:italic;color:#2a1608">goofyjin</span><span class="links"><span>BEANS</span><span>CAFÉ</span><span>ABOUT</span></span><span style="background:#f3b98b;border:1.5px solid #e09a63;border-radius:16px;padding:14px 26px;font:600 17px/1 'Bricolage Grotesque'">Order beans</span></div>
  <svg class="abs blob" viewBox="0 0 900 800" aria-hidden="true"><path d="M200 60 C 420 -40, 860 20, 880 300 C 900 560, 700 760, 420 780 C 160 800, 20 640, 70 430 C 110 270, 40 140, 200 60Z" fill="#fbe3cf"/></svg>
  <img loading="lazy" decoding="async" class="abs subj" src="${PHOTO("latte", 1000, "&h=1000")}" alt="">
  <span class="abs bean" style="right:110px;top:640px;transform:rotate(30deg)"></span><span class="abs bean" style="right:200px;top:730px;transform:rotate(-20deg) scale(.8)"></span>
  <h1 class="abs">Small batch,<br>slow mornings,<br>good cups.</h1>
  <p class="abs">Organic beans from Chitral and Ethiopia, roasted on Tuesdays in Lahore and at your door by Friday.</p>
  <span class="abs btn">Shop the beans →</span>
</div>`,
  }),
  "cutout-arch-window": () => ({
    css: `.s7 { background: #f1ebe3; }
.s7 .arch { left: 820px; top: 170px; width: 460px; height: 660px; overflow: hidden; }
.s7 .arch { border-radius: 230px 230px 0 0; background: #6d5a4a; }
.s7 .arch img { position: absolute; left: -60px; top: -110px; width: 580px; height: 830px; object-fit: cover; }
.s7 h1 { left: 110px; top: 250px; margin: 0; font: 400 118px/1.02 "Instrument Serif"; letter-spacing: -.02em; }
.s7 h1 em { display: block; }
.s7 p { left: 112px; top: 530px; width: 440px; margin: 0; font-size: 20px; line-height: 1.5; color: #5b5146; }
.s7 .cap { left: 820px; top: 846px; color: #6b6158; }
.s7 .cta { left: 112px; top: 650px; display: flex; gap: 28px; align-items: center; font-size: 18px; }
.s7 .cta span:first-child { background: #2b231c; color: #f1ebe3; }`,
    html: `<div class="stage s7">
  <div class="snav"><span style="font:400 30px/1 'Instrument Serif'">Sabr Skin Clinic</span><span class="links"><span>Treatments</span><span>Doctors</span><span>Results</span></span><span>Book →</span></div>
  <div class="abs arch"><img loading="lazy" decoding="async" src="${PHOTO("window", 1000)}" alt=""></div>
  <h1 class="abs">Calm skin,<em>slowly made.</em></h1>
  <p class="abs">Dermatologist-led facials and laser care in Clifton, planned over months, not sessions.</p>
  <div class="abs cta"><span class="pill">Book a consultation</span><span style="text-decoration:underline;text-underline-offset:5px">See results</span></div>
  <span class="abs cap mono">Dr. Ayesha Naqvi · 14 years</span>
</div>`,
  }),

  // ---------------- peek-band ----------------
  "peek-over-stat-band": () => ({
    css: `.s8 { background: #eef8ec; color: #12451f; }
.s8 h1 { left: 0; right: 0; top: 130px; margin: 0; text-align: center; font: 600 112px/.94 "Bricolage Grotesque"; letter-spacing: -.04em; z-index: 1; }
.s8 .band { left: 0; right: 0; bottom: 0; height: 250px; display: grid; grid-template-columns: 1fr 1.05fr 1fr; z-index: 3; }
.s8 .band > div { display: grid; place-content: center; text-align: center; gap: 10px; }
.s8 .band .l { background: #a9dcab; } .s8 .band .m { background: #12451f; color: #eef8ec; }
.s8 .big { font: 600 64px/1 "Bricolage Grotesque"; display: flex; gap: 14px; align-items: center; justify-content: center; }
.s8 .peek { bottom: 220px; object-fit: cover; border-radius: 50% 50% 40% 40% / 60% 60% 30% 30%; z-index: 2; box-shadow: 0 -2px 0 #fff inset; }
.s8 .btn { background: #f2701f; color: #fff; height: 64px; padding: 0 12px 0 32px; border-radius: 999px; display: inline-flex; align-items: center; gap: 18px; font-weight: 600; font-size: 19px; justify-self: center; }
.s8 .card { background: #fff; padding: 12px; border-radius: 4px; box-shadow: 0 20px 40px -24px rgba(18,69,31,.4); font-size: 15px; z-index: 2; }
.s8 .card img { width: 150px; height: 120px; object-fit: cover; margin-bottom: 10px; }`,
    html: `<div class="stage s8">
  <div class="snav"><span style="font:700 26px/1 'Bricolage Grotesque'"><span style="color:#f2701f">●</span> Beanbox</span><span class="links"><span style="font-weight:600">Home</span><span>Shop</span><span>Subscriptions</span><span>Journal</span></span><span>Rs 2,400 · 2</span></div>
  <div class="abs card" style="left:96px;top:150px"><img loading="lazy" decoding="async" src="${PHOTO("beans", 400)}" alt="">Chitral dark<br><b style="font-size:24px">Rs 1,850</b></div>
  <div class="abs card" style="right:96px;top:150px;text-align:center"><img loading="lazy" decoding="async" src="${PHOTO("barista", 400)}" alt="">Watch us roast<br>on Tuesdays ▶</div>
  <h1 class="abs">Everything your<br>mornings need</h1>
  <img loading="lazy" decoding="async" class="abs peek" src="${PHOTO("pour", 700, "&h=700")}" alt="" style="left:120px;width:300px;height:240px">
  <img loading="lazy" decoding="async" class="abs peek" src="${PHOTO("latte", 800, "&h=800")}" alt="" style="left:540px;width:360px;height:300px">
  <img loading="lazy" decoding="async" class="abs peek" src="${PHOTO("beans", 700, "&h=700")}" alt="" style="right:120px;width:300px;height:230px">
  <div class="abs band"><div class="l"><span class="big">38K+ ${avatars(["face", "coat"], 50)}</span><span>Cups poured by people who<br>subscribed for a month</span></div><div class="m"><span style="font-size:30px;font-weight:600">Fresh beans every week</span><span class="btn">Explore beans <span style="width:42px;height:42px;border-radius:50%;background:#fff;color:#f2701f;display:grid;place-items:center">→</span></span></div><div class="l"><span class="big">4.8 <span style="color:#f2701f">★</span></span><span>From 2,140 reviews by<br>Lahore coffee drinkers</span></div></div>
</div>`,
  }),
  "peek-product-row": () => ({
    css: `.s9 { background: #f3ece2; }
.s9 h1 { left: 0; right: 0; top: 120px; margin: 0; text-align: center; font: 400 112px/1 Fraunces; letter-spacing: -.025em; color: #2b1d14; }
.s9 h1 span { display: block; color: #a08670; }
.s9 .p { bottom: 150px; object-fit: cover; border-radius: 200px 200px 0 0; }
.s9 .counter { left: 0; right: 0; bottom: 0; height: 190px; background: #2b1d14; color: #f3ece2; display: grid; grid-template-columns: repeat(4, 1fr); align-items: start; padding: 26px 120px 0; gap: 40px; }
.s9 .counter b { display: block; font: 400 30px/1.1 Fraunces; margin-bottom: 6px; }
.s9 .new { background: #e8b04a; color: #2b1d14; border-radius: 50%; width: 92px; height: 92px; display: grid; place-items: center; font: 700 15px/1.1 "Instrument Sans"; text-align: center; transform: rotate(-10deg); }`,
    html: `<div class="stage s9">
  <h1 class="abs">Fresh every morning,<span>gone by noon.</span></h1>
  <img loading="lazy" decoding="async" class="abs p" src="${PHOTO("beans", 600, "&h=900")}" alt="" style="left:150px;width:250px;height:330px">
  <img loading="lazy" decoding="async" class="abs p" src="${PHOTO("latte", 600, "&h=900")}" alt="" style="left:450px;width:250px;height:400px">
  <img loading="lazy" decoding="async" class="abs p" src="${PHOTO("pour", 600, "&h=900")}" alt="" style="left:750px;width:250px;height:360px">
  <img loading="lazy" decoding="async" class="abs p" src="${PHOTO("barista", 600, "&h=900")}" alt="" style="left:1050px;width:250px;height:310px">
  <span class="abs new" style="left:640px;top:330px">New<br>roast</span>
  <div class="abs counter"><span><b>Chitral dark</b>Rs 1,850 · 250 g</span><span><b>Oat flat white</b>Rs 690</span><span><b>Pour-over kit</b>Rs 7,400</span><span><b>Barista class</b>Sat · Rs 3,000</span></div>
</div>`,
  }),

  // ---------------- object-grid ----------------
  "object-three-zone": () => ({
    css: `.s10 { background: radial-gradient(circle at 52% 46%, #e8722f 0, #b8401a 34%, #7d2a10 100%); color: #fde2cf; }
.s10 .vr { left: 1000px; top: 0; bottom: 0; width: 1px; background: rgba(253,226,207,.25); }
.s10 .hr { left: 0; right: 0; top: 770px; height: 1px; background: rgba(253,226,207,.25); }
.s10 .obj { left: 560px; top: 210px; width: 240px; height: 420px; border-radius: 120px; transform: rotate(-24deg); background: linear-gradient(90deg, #f7efe8 0 50%, #e0a074 50% 100%); box-shadow: inset -30px -20px 60px rgba(0,0,0,.25), inset 20px 20px 40px rgba(255,255,255,.5), 0 80px 60px -40px rgba(40, 10, 0, .7); }
.s10 .obj::after { content: ""; position: absolute; left: 22%; top: 8%; width: 18%; height: 40%; border-radius: 40px; background: linear-gradient(rgba(255,255,255,.85), rgba(255,255,255,0)); }
.s10 .intro { left: 64px; top: 150px; width: 400px; font-size: 26px; line-height: 1.3; color: #f6a679; }
.s10 h1 { left: 64px; top: 430px; margin: 0; font: 300 118px/.94 "Instrument Sans"; letter-spacing: -.045em; color: #f6a679; }
.s10 h1 b { font-weight: 300; color: #fff4ec; }
.s10 .side { left: 1036px; top: 150px; width: 340px; font-size: 26px; line-height: 1.3; color: #f6a679; }
.s10 .cards { left: 1036px; top: 430px; display: flex; gap: 12px; }
.s10 .cards div { width: 250px; height: 320px; position: relative; overflow: hidden; background: #2a120a; }
.s10 .cards img { width: 100%; height: 100%; object-fit: cover; }
.s10 .cards span { position: absolute; left: 0; bottom: 0; background: #2a120a; color: #fff; padding: 10px 14px; font-size: 16px; }
.s10 .meta { top: 800px; font-size: 18px; line-height: 1.4; color: #fde2cf; }
.s10 .snav .links span::before { content: "• "; color: #f6a679; }`,
    html: `<div class="stage s10">
  <div class="snav"><span style="font:600 30px/1 'Instrument Sans'">▚ Muskaan</span><span class="links"><span>Checkups</span><span>Implants</span><span>Prices</span><span>Braces</span></span><span style="border:1.5px solid #fde2cf;padding:16px 28px;margin-right:-24px">Book a check-up</span></div>
  <span class="abs vr"></span><span class="abs hr"></span>
  <p class="abs intro">From a first checkup to a full implant, one calm clinic for the whole family.</p>
  <span class="abs obj" aria-hidden="true"></span>
  <h1 class="abs">Modern care<br>for a calm<br><b>smile.</b></h1>
  <p class="abs side">Choose from our team of four dentists.</p>
  <div class="abs cards"><div><img loading="lazy" decoding="async" src="${PHOTO("face", 500)}" alt=""><span>Dr. Sana Malik</span></div><div><img loading="lazy" decoding="async" src="${PHOTO("coat", 500)}" alt=""><span>Dr. Hira Omar</span></div></div>
  <p class="abs meta" style="left:64px">Best clinic<br>2026</p><p class="abs meta" style="left:380px">DHA, Karachi<br><span data-clock-pk>17:17:03</span> PKT</p><p class="abs meta" style="left:1036px">Painless implants<br>in one visit</p>
</div>`,
  }),
  "object-specimen": () => ({
    css: `.s11 { background: #ecebe6; }
.s11 .obj { left: 520px; top: 180px; width: 400px; height: 400px; border-radius: 50%; object-fit: cover; }
.s11 svg { left: 0; top: 0; }
.s11 .lab { font-size: 18px; } .s11 .lab b { display: block; font-weight: 600; }
.s11 .lab::before { content: ""; position: absolute; left: -18px; top: 8px; width: 8px; height: 8px; border-radius: 50%; background: #d24f29; }
.s11 h1 { left: 64px; top: 140px; margin: 0; font: 500 52px/1.05 "Instrument Sans"; letter-spacing: -.03em; width: 520px; }
.s11 h1 span { display: block; color: #8a8478; }
.s11 .no { right: 64px; top: 140px; font: 400 70px/1 "Instrument Serif"; }
.s11 .sw { left: 64px; bottom: 70px; display: flex; gap: 10px; align-items: center; }
.s11 .sw i { width: 34px; height: 34px; border-radius: 50%; }`,
    html: `<div class="stage s11">
  <div class="snav"><span style="font:700 20px/1 'Instrument Sans';letter-spacing:.2em">RING SIX</span><span class="links mono"><span>Classes</span><span>Kit</span><span>Coaches</span></span><span class="mono">Cart 0</span></div>
  <h1 class="abs">Built to take ten thousand rounds.<span>Our sparring glove, taken apart.</span></h1>
  <span class="abs no">No. 04</span>
  <img loading="lazy" decoding="async" class="abs obj" src="${PHOTO("glove", 900, "&h=900")}" alt="">
  <svg class="abs" width="1440" height="900" aria-hidden="true" fill="none" stroke="#15130f" stroke-width="1"><path d="M560 300 L360 300 L330 330"/><path d="M540 470 L330 560"/><path d="M880 280 L1100 260"/><path d="M900 450 L1110 450"/><path d="M800 570 L1000 690"/></svg>
  <p class="abs lab" style="left:120px;top:330px"><b>Leather</b>Full-grain cowhide</p>
  <p class="abs lab" style="left:120px;top:560px"><b>Padding</b>Three layers of foam</p>
  <p class="abs lab" style="left:1120px;top:240px"><b>Weight</b>14 oz, laced</p>
  <p class="abs lab" style="left:1130px;top:440px"><b>Lining</b>Brushed cotton</p>
  <p class="abs lab" style="left:1020px;top:680px"><b>Stitching</b>Double, waxed thread</p>
  <div class="abs sw"><i style="background:#8f1f16"></i><i style="background:#1d1b19"></i><i style="background:#c9b79c"></i><span class="pill" style="background:#15130f;color:#fff;margin-left:20px">Rs 18,500 · Add</span></div>
</div>`,
  }),

  // ---------------- annotated-photo ----------------
  "photo-annotation-pin": () => ({
    css: `.s12 { background: #2a221d; color: #f5efe8; }
.s12 .bg { inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; filter: brightness(.62) saturate(.8) sepia(.18); }
.s12 .scrim { inset: 0; background: linear-gradient(20deg, rgba(25,18,14,.85) 0, rgba(25,18,14,0) 55%); }
.s12 h1 { left: 64px; top: 520px; margin: 0; font: 400 150px/.92 "Instrument Serif"; letter-spacing: -.03em; }
.s12 h1 em { display: block; }
.s12 .cta { left: 64px; top: 800px; display: flex; gap: 30px; align-items: center; }
.s12 .cta .pill { background: #f5efe8; color: #1c1510; }
.s12 .pin { left: 700px; top: 360px; width: 180px; background: #f5efe8; color: #1c1510; padding: 10px 10px 14px; box-shadow: 0 24px 40px -20px rgba(0,0,0,.6); }
.s12 .pin .crop { width: 160px; height: 110px; border: 1px solid #1c1510; background: url(${PHOTO("face", 1600)}) 51% 42% / 620% no-repeat; filter: brightness(.85); }
.s12 .pin small { display: block; margin-top: 10px; font-size: 12px; color: #6d625a; } .s12 .pin b { font: 400 22px/1 "Instrument Serif"; }
.s12 .note { right: 64px; top: 640px; width: 300px; font-size: 18px; line-height: 1.45; color: #d9cfc6; }`,
    html: `<div class="stage s12">
  <img loading="lazy" decoding="async" class="abs bg" src="${PHOTO("face", 1800)}" alt="">
  <div class="abs scrim"></div>
  <div class="snav"><span class="links"><span>Treatments</span><span>Results</span><span>Journal</span></span><span style="font:400 32px/1 'Instrument Serif'">Maison <em>Lumen</em></span><span style="display:flex;gap:30px">Book consultation <span>≡</span></span></div>
  <div class="abs pin"><div class="crop"></div><small>Skin</small><b>Laser toning</b></div>
  <h1 class="abs">Quiet<em>precision.</em></h1>
  <div class="abs cta"><span class="pill">Book consultation</span><span>View treatments ↗</span></div>
  <p class="abs note">A private clinic for people who want to look rested, never changed.</p>
</div>`,
  }),
  "photo-caption-index": () => ({
    css: `.s13 { color: #f7f4ee; }
.s13 .bg { inset: 0; width: 100%; height: 100%; object-fit: cover; }
.s13 .scrim { inset: 0; background: linear-gradient(180deg, rgba(10,14,20,.55) 0, rgba(10,14,20,0) 45%, rgba(10,14,20,.55) 100%); }
.s13 h1 { left: 64px; top: 140px; margin: 0; font: 400 128px/.95 "Instrument Serif"; letter-spacing: -.03em; }
.s13 h1 span { display: block; color: rgba(247,244,238,.68); }
.s13 .dot { width: 44px; height: 44px; border-radius: 50%; background: #d24f29; color: #fff; display: grid; place-items: center; font: 500 15px/1 "JetBrains Mono"; box-shadow: 0 0 0 6px rgba(247,244,238,.35); }
.s13 .idx { right: 64px; bottom: 60px; width: 420px; background: rgba(247,244,238,.94); color: #15130f; padding: 22px 26px; }
.s13 .idx li { display: grid; grid-template-columns: 34px 1fr auto; padding: 10px 0; border-bottom: 1px solid rgba(21,19,15,.12); font-size: 17px; }
.s13 .idx li:last-child { border: 0; }
.s13 .btn { left: 64px; top: 420px; background: #f7f4ee; color: #15130f; }`,
    html: `<div class="stage s13">
  <img loading="lazy" decoding="async" class="abs bg" src="${PHOTO("peaks", 1800)}" alt="">
  <div class="abs scrim"></div>
  <div class="snav"><span style="font:400 30px/1 'Instrument Serif'">Safar North</span><span class="links"><span>Trips</span><span>Guides</span><span>Dates</span></span></div>
  <h1 class="abs">Three valleys,<span>one slow week.</span></h1>
  <span class="abs pill btn">See June dates</span>
  <span class="abs dot" style="left:420px;top:520px">1</span><span class="abs dot" style="left:800px;top:400px">2</span><span class="abs dot" style="left:1100px;top:560px">3</span>
  <ol class="abs idx" style="list-style:none;margin:0"><li><span class="mono">01</span>Hunza, apricot orchards<span class="mono">Day 1</span></li><li><span class="mono">02</span>Passu glacier walk<span class="mono">Day 3</span></li><li><span class="mono">03</span>Attabad, by boat<span class="mono">Day 5</span></li></ol>
</div>`,
  }),

  // ---------------- shoppable-shelf ----------------
  "photo-product-shelf": () => ({
    css: `.s14 { background: #e6e1da; }
.s14 .fr { left: 40px; top: 30px; right: 40px; bottom: 30px; border-radius: 40px; overflow: hidden; }
.s14 .fr img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; filter: saturate(.85) brightness(.82); }
.s14 .fr::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, rgba(28,20,14,.62) 0, rgba(28,20,14,0) 55%); }
.s14 h1 { left: 110px; top: 150px; margin: 0; font: 600 96px/1 "Instrument Sans"; letter-spacing: -.045em; color: #fff; }
.s14 .copy { left: 112px; top: 370px; width: 360px; color: #fff; font-size: 17px; line-height: 1.5; }
.s14 .card { width: 210px; background: #fbf9f6; border-radius: 22px; padding: 12px; bottom: 60px; font-size: 14px; }
.s14 .card img { width: 100%; height: 150px; object-fit: cover; border-radius: 14px; margin-bottom: 12px; }
.s14 .card b { display: block; font-size: 24px; margin-bottom: 4px; }
.s14 .card span { display: flex; justify-content: space-between; align-items: center; color: #6a645b; }
.s14 .card i { font-style: normal; background: #15130f; color: #fff; border-radius: 999px; padding: 6px 12px; font-size: 13px; }
.s14 .proof { right: 110px; top: 300px; width: 230px; color: #fff; }
.s14 .proof b { display: block; font-size: 52px; letter-spacing: -.03em; margin: 12px 0 30px; }
.s14 .proof .pill { background: #fbf9f6; color: #15130f; height: 50px; }`,
    html: `<div class="stage s14">
  <div class="abs fr"><img loading="lazy" decoding="async" src="${PHOTO("rose", 1800)}" alt=""></div>
  <div class="snav" style="margin:30px 40px;width:auto;color:#fff"><span class="links"><span>● </span><span>New in</span><span>Kurtas</span><span>Knits</span></span><span>♡ &nbsp; Bag 2</span></div>
  <h1 class="abs">Cloth that<br>breathes back</h1>
  <p class="abs copy">Handloomed khaddar from Hala, cut in Karachi into pieces you can wear through a Sindh summer.</p>
  <div class="abs proof">${avatars(["face", "coat", "window"], 54)}<b>12K+</b><span style="display:block;margin-bottom:22px">Wearers across nine cities</span><span class="pill">Add to bag →</span></div>
  <div class="abs card" style="left:110px"><img loading="lazy" decoding="async" src="${PHOTO("kurta", 500)}" alt=""><b>Rs 6,800</b>Rohi kurta<span>Natural · S–XL <i>Add</i></span></div>
  <div class="abs card" style="left:340px"><img loading="lazy" decoding="async" src="${PHOTO("sage", 500)}" alt=""><b>Rs 5,200</b>Thar overshirt<span>Sage · S–XL <i>Add</i></span></div>
  <div class="abs card" style="right:110px"><img loading="lazy" decoding="async" src="${PHOTO("knit", 500)}" alt=""><b>Rs 7,400</b>Pallu knit<span>Grey · M–XL <i>Add</i></span></div>
</div>`,
  }),
  "photo-shop-the-look": () => ({
    css: `.s15 { color: #fff; }
.s15 .bg { left: 0; top: 0; width: 1040px; height: 900px; object-fit: cover; filter: brightness(.62) saturate(.9); }
.s15 .shelf { right: 0; top: 0; bottom: 0; width: 400px; background: #f4f1ec; color: #15130f; padding: 120px 40px 40px; }
.s15 .shelf li { display: grid; grid-template-columns: 74px 1fr auto; gap: 16px; align-items: center; padding: 14px 0; border-bottom: 1px solid rgba(21,19,15,.12); font-size: 16px; }
.s15 .shelf li.on { background: #fff; margin: 0 -14px; padding: 14px; }
.s15 .shelf img { width: 74px; height: 90px; object-fit: cover; }
.s15 .hs { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,.95); box-shadow: 0 0 0 8px rgba(255,255,255,.3); display: grid; place-items: center; color: #15130f; font-size: 18px; }
.s15 h1 { left: 64px; top: 620px; margin: 0; font: 400 120px/.92 "Bodoni Moda"; letter-spacing: -.03em; }
.s15 .season { left: 66px; top: 580px; }`,
    html: `<div class="stage s15">
  <img loading="lazy" decoding="async" class="abs bg" src="${PHOTO("rails", 1600)}" alt="">
  <span class="abs mono season">Autumn · 2026</span>
  <h1 class="abs">The earth<br>edit</h1>
  <span class="abs hs" style="left:300px;top:300px">+</span><span class="abs hs" style="left:560px;top:420px">+</span><span class="abs hs" style="left:820px;top:250px">+</span>
  <div class="abs shelf"><p class="mono" style="margin:0 0 20px;color:#6b655a">Shop the look · 3</p><ul style="list-style:none;margin:0;padding:0"><li class="on"><img loading="lazy" decoding="async" src="${PHOTO("kurta", 300)}" alt="">Rohi kurta<b>Rs 6,800</b></li><li><img loading="lazy" decoding="async" src="${PHOTO("sage", 300)}" alt="">Thar overshirt<b>Rs 5,200</b></li><li><img loading="lazy" decoding="async" src="${PHOTO("shirt", 300)}" alt="">Indus shirt<b>Rs 4,600</b></li></ul><span class="pill" style="background:#15130f;color:#fff;margin-top:30px;width:100%;justify-content:center">Add all three · Rs 16,600</span></div>
</div>`,
  }),

  // ---------------- product-stage ----------------
  "product-stage-spec-bar": () => ({
    css: `.s16 { background: #e8e8e6; }
.s16 h1 { left: 64px; top: 120px; margin: 0; font: 700 84px/1 Archivo; letter-spacing: -.04em; }
.s16 h1 b { color: #d22a20; font-weight: 700; }
.s16 .sub { left: 66px; top: 220px; font-size: 20px; color: #5e5b55; }
.s16 .price { right: 64px; top: 120px; font: 700 84px/1 Archivo; letter-spacing: -.04em; }
.s16 .psub { right: 66px; top: 220px; font-size: 20px; color: #5e5b55; }
.s16 .floor { left: 300px; top: 560px; width: 840px; height: 120px; border-radius: 50%; border: 1px solid rgba(21,19,15,.15); background: radial-gradient(ellipse at 50% 50%, rgba(21,19,15,.14), transparent 60%); }
.s16 .spk { width: 260px; height: 380px; border-radius: 130px / 60px; background: linear-gradient(90deg, #1f1f22 0, #4a4a50 30%, #2a2a2e 60%, #121214 100%); box-shadow: 0 40px 50px -30px rgba(0,0,0,.6); }
.s16 .spk::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 120px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #d22a20 0 22%, #2b2b30 23% 60%, #3d3d43 61%); }
.s16 .spk::after { content: ""; position: absolute; left: 18px; right: 18px; top: 140px; bottom: 30px; border-radius: 20px; background: radial-gradient(circle, rgba(255,255,255,.18) 1.4px, transparent 1.6px) 0 0 / 12px 12px; }
.s16 .ctl { left: 650px; top: 690px; width: 140px; height: 60px; border-radius: 999px; background: #fff; display: flex; justify-content: space-around; align-items: center; font-size: 22px; }
.s16 .sbar { left: 10px; right: 10px; bottom: 10px; height: 150px; display: grid; grid-template-columns: 2.2fr repeat(3, 1fr) 2fr; gap: 8px; }
.s16 .sbar > div { background: #fff; border-radius: 14px; padding: 16px 20px; }
.s16 .tiles { display: grid !important; grid-template-rows: 1fr 1fr; gap: 8px; background: none !important; padding: 0 !important; }
.s16 .tiles span { background: #fff; border-radius: 14px; display: grid; place-content: center; text-align: center; font: 700 20px/1.1 Archivo; }
.s16 .tiles small { font: 400 13px/1.2 "Instrument Sans"; color: #6b6862; }
.s16 .sw { display: flex; flex-direction: column; gap: 8px; } .s16 .sw i { width: 24px; height: 24px; border-radius: 50%; }`,
    html: `<div class="stage s16">
  <div class="snav"><span style="width:54px;height:54px;border-radius:14px;background:#d22a20"></span><span class="links" style="gap:10px"><span class="pill" style="background:#15130f;color:#fff;height:48px">Speakers</span><span class="pill" style="background:#fff;height:48px">Studio</span><span class="pill" style="background:#fff;height:48px">Support</span></span><span class="pill" style="background:#15130f;color:#fff;height:48px">Order</span></div>
  <h1 class="abs">Halo S2 <b>Studio</b></h1><p class="abs sub">A speaker tuned for small rooms.</p>
  <span class="abs price">Rs 64,000</span><p class="abs psub">Explore by price.</p>
  <span class="abs floor"></span>
  <span class="abs spk" style="left:-90px;top:330px;transform:scale(.6);filter:hue-rotate(200deg) saturate(.4)"></span>
  <span class="abs spk" style="left:590px;top:250px"></span>
  <span class="abs spk" style="right:-90px;top:330px;transform:scale(.6);filter:grayscale(1) brightness(2.3)"></span>
  <span class="abs ctl">←&nbsp;&nbsp;→</span>
  <div class="abs sbar"><div style="display:flex;justify-content:space-between"><span><span style="color:#6b6862">Desk stand</span><br><b style="font:700 40px/1.4 Archivo">Rs 9,500</b><br><span class="pill" style="background:#15130f;color:#fff;height:40px;margin-top:6px">Buy now</span></span></div><div class="tiles"><span>18 h<small>Battery</small></span><span>3<small>Drivers</small></span></div><div class="tiles"><span>1.2 kg<small>Weight</small></span><span>IP67<small>Water</small></span></div><div class="tiles"><span>30 m<small>Range</small></span><span>2026<small>Year</small></span></div><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:18px;line-height:1.3">Your room, your colour.<br><b style="font:700 32px/1.6 Archivo">+Rs 4,000</b></span><span class="sw"><i style="background:#d22a20"></i><i style="background:#e7c43c;box-shadow:0 0 0 2px #fff,0 0 0 3px #15130f"></i><i style="background:#1f3b8a"></i><i style="background:#d9d9d6"></i></span></div></div>
</div>`,
  }),
  "product-turntable-numbers": () => ({
    css: `.s17 { background: radial-gradient(ellipse at 50% 70%, #2a2b2f 0, #121315 60%); color: #ecebe7; }
.s17 .wheel { left: 545px; top: 190px; width: 350px; height: 350px; border-radius: 50%; background: radial-gradient(circle, #121315 0 18%, #c9c7c0 19% 21%, #2b2c30 22% 62%, #0d0e10 63% 70%, #3c3d42 71% 100%); box-shadow: 0 0 0 14px #1a1b1e, 0 60px 60px -30px rgba(0,0,0,.8); }
.s17 .wheel::before { content: ""; position: absolute; inset: 24%; border-radius: 50%; background: repeating-conic-gradient(#8f8d87 0 6deg, transparent 6deg 36deg); -webkit-mask: radial-gradient(circle, transparent 30%, #000 31%); mask: radial-gradient(circle, transparent 30%, #000 31%); }
.s17 .shadow { left: 470px; top: 580px; width: 500px; height: 70px; border-radius: 50%; background: radial-gradient(ellipse, rgba(0,0,0,.7), transparent 70%); }
.s17 .n { font: 300 120px/1 "Instrument Sans"; letter-spacing: -.05em; font-feature-settings: "tnum"; }
.s17 .n small { display: block; font: 400 14px/1 "JetBrains Mono"; letter-spacing: .08em; color: #8d8b85; margin-top: 12px; text-transform: uppercase; }
.s17 .name { left: 0; right: 0; top: 650px; text-align: center; font-size: 18px; color: #a7a59f; }`,
    html: `<div class="stage s17">
  <div class="snav"><span style="letter-spacing:.3em;font-weight:600">VOLT</span><span class="mono">Model R · 2026</span></div>
  <span class="abs shadow"></span><span class="abs wheel" aria-hidden="true"></span>
  <h1 class="abs n" style="left:64px;top:150px">412 km<small>Range on one charge</small></h1>
  <span class="abs n" style="right:64px;top:150px;text-align:right">1.6 kg<small>Wheel weight</small></span>
  <span class="abs n" style="left:64px;bottom:90px">Rs 0.9m<small>Starting price</small></span>
  <p class="abs name">The Model R electric scooter, made in Karachi.</p>
  <span class="abs pill" style="right:64px;bottom:96px;background:#ecebe7;color:#121315">Reserve a ride →</span>
</div>`,
  }),

  // ---------------- product-theatre ----------------
  "theatre-floating-ui": () => ({
    css: `.s18 { background: linear-gradient(135deg, #7a3bd6 0, #c6457a 50%, #f08a3c 100%); }
.s18 .fr { left: 60px; top: 40px; right: 60px; bottom: 40px; background: #fdf0ec; border-radius: 34px; overflow: hidden; }
.s18 h1 { left: 120px; top: 210px; margin: 0; font: 500 92px/1 "Instrument Sans"; letter-spacing: -.045em; }
.s18 h1 span { display: block; background: linear-gradient(90deg, #7a3bd6, #e0607a 60%, #f08a3c); -webkit-background-clip: text; background-clip: text; color: transparent; }
.s18 .copy { left: 120px; top: 520px; width: 460px; font-size: 17px; line-height: 1.55; color: #5b5560; }
.s18 .cta { left: 120px; top: 620px; display: flex; gap: 14px; }
.s18 .ticks { left: 120px; top: 710px; display: flex; gap: 26px; font-size: 14px; color: #5b5560; }
.s18 .phone { left: 820px; top: 150px; width: 300px; height: 600px; border-radius: 34px; background: #111; color: #fff; padding: 26px 22px; }
.s18 .wave { display: flex; gap: 3px; align-items: center; height: 70px; margin: 26px 0; }
.s18 .wave i { width: 4px; border-radius: 2px; background: #fff; opacity: .7; }
.s18 .msg { background: #fff; color: #15130f; border-radius: 16px; padding: 14px; font-size: 14px; line-height: 1.4; margin-top: 12px; }
.s18 .bub { left: 700px; top: 470px; width: 380px; background: #fff; border-radius: 18px; padding: 20px; font-size: 20px; line-height: 1.3; box-shadow: 0 30px 50px -24px rgba(60, 20, 80, .45); }
.s18 .tile { width: 170px; height: 130px; border-radius: 16px; overflow: hidden; box-shadow: 0 0 0 4px #fff, 0 20px 30px -16px rgba(60,20,80,.4); }
.s18 .tile img { width: 100%; height: 100%; object-fit: cover; }
.s18 .badge { left: 1020px; top: 120px; background: #fff; border-radius: 10px; padding: 10px 14px; font-size: 13px; box-shadow: 0 10px 20px -10px rgba(0,0,0,.3); }`,
    html: `<div class="stage s18">
  <div class="abs fr"></div>
  <div class="snav" style="top:40px;padding:0 120px"><span style="width:46px;height:46px;border-radius:12px;background:#111"></span><span class="links"><span>How it works</span><span>Use cases</span><span>Pricing</span><span>FAQ</span></span><span>→]</span></div>
  <h1 class="abs"><span>Meeting notes</span>that write<br>themselves</h1>
  <p class="abs copy">Sunehra records your calls in Urdu and English, knows who is speaking, and sends the decisions to the people who need them.</p>
  <div class="abs cta"><span class="pill" style="background:linear-gradient(90deg,#7a3bd6,#e0607a);color:#fff">Start for free</span><span class="pill" style="border:1.5px solid #d9c5c5">Book a demo</span></div>
  <div class="abs ticks"><span>· 14-day trial</span><span>· No card needed</span><span>· Cancel anytime</span></div>
  <div class="abs phone"><b style="font-size:22px">Weekly sprint review</b><div class="wave">${Array.from({ length: 46 }, (_, i) => `<i style="height:${12 + Math.round(Math.abs(Math.sin(i * 0.7)) * 52)}px"></i>`).join("")}</div><span class="mono" style="color:#999">00:12:39 · Analysing</span><div class="msg"><b>Sana</b> · Ship the slim version on web, keep the light one on mobile.</div><div class="msg"><b>Bilal</b> · Any blockers on your side?</div></div>
  <div class="abs tile" style="left:640px;top:170px"><img loading="lazy" decoding="async" src="${PHOTO("boy", 400)}" alt=""></div>
  <div class="abs tile" style="left:1170px;top:200px"><img loading="lazy" decoding="async" src="${PHOTO("face", 400)}" alt=""></div>
  <div class="abs tile" style="left:640px;top:620px"><img loading="lazy" decoding="async" src="${PHOTO("coat", 400)}" alt=""></div>
  <div class="abs tile" style="left:1170px;top:600px"><img loading="lazy" decoding="async" src="${PHOTO("window", 400)}" alt=""></div>
  <div class="abs bub"><span class="mono" style="color:#7a3bd6">Sana · 05:45</span><br>The only thing left is the final illustration, then we ship.</div>
  <span class="abs badge">★★★★★ 4.9 · 2,000+ reviews</span>
</div>`,
  }),
  "theatre-isometric-object": () => ({
    css: `.s19 { background: #fbf9f4; background-image: linear-gradient(rgba(21,19,15,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(21,19,15,.05) 1px, transparent 1px); background-size: 60px 60px; }
.s19 .ann { left: 100px; top: 200px; display: flex; gap: 10px; align-items: center; background: #fff; border: 1px solid #e5e1d8; border-radius: 999px; padding: 6px 14px 6px 6px; font-size: 14px; }
.s19 .ann b { background: #15130f; color: #fff; border-radius: 999px; padding: 4px 12px; font-weight: 500; }
.s19 h1 { left: 100px; top: 270px; margin: 0; font: 600 86px/1.04 "Instrument Sans"; letter-spacing: -.04em; }
.s19 p { left: 100px; top: 560px; width: 480px; font-size: 18px; line-height: 1.5; color: #5f5a51; margin: 0; }
.s19 .cta { left: 100px; top: 660px; display: flex; gap: 12px; }
.s19 .iso { left: 840px; top: 380px; width: 340px; height: 340px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(45deg); }
.s19 .iso i { position: absolute; inset: 0; background: #e4e2dd; border: 1px solid #cfcbc3; }
.s19 .iso .t { transform: translateZ(200px); background: #f4f3ef; }
.s19 .iso .f1 { transform-origin: 0 100%; transform: rotateX(-90deg); background: #d8d5ce; }
.s19 .iso .f2 { transform-origin: 100% 0; transform: rotateY(90deg); background: #c9c5bd; }
.s19 .ui { background: #fff; border: 1px solid #e5e1d8; border-radius: 16px; padding: 16px 20px; box-shadow: 0 24px 40px -24px rgba(21,19,15,.3); font-size: 15px; }
.s19 .logosrow { left: 100px; right: 100px; bottom: 50px; border-top: 1px solid #e5e1d8; padding-top: 30px; }`,
    html: `<div class="stage s19">
  <div class="snav" style="margin:24px 64px;width:auto;left:0;right:0;height:68px;background:#fff;border:1px solid #e5e1d8;border-radius:18px;padding:0 14px 0 24px"><span style="font-weight:700;font-size:22px"><span style="color:#f26b2c">◆</span> stockly</span><span class="links"><span>Features</span><span>Solutions</span><span>Pricing</span></span><span style="display:flex;gap:10px"><span class="pill" style="height:44px;border:1px solid #e5e1d8">See demo</span><span class="pill" style="height:44px;background:#15130f;color:#fff">Log in</span></span></div>
  <span class="abs ann"><b>New</b> Shared stock across shops ›</span>
  <h1 class="abs">Run every store<br>from one desk</h1>
  <p class="abs">List products once, keep stock in sync across your shops, and reorder before you run out.</p>
  <div class="abs cta"><span class="pill" style="background:#f26b2c;color:#fff">Try free for 14 days</span><span class="pill" style="border:1px solid #e5e1d8;background:#fff">See demo</span></div>
  <div class="abs iso" aria-hidden="true"><i></i><i class="f1"></i><i class="f2"></i></div>
  <div class="abs ui" style="left:900px;top:170px;width:260px"><span style="color:#2a7de1">✔</span> Active stores<br><b style="font-size:40px;font-weight:500">12</b></div>
  <div class="abs ui" style="left:880px;top:330px;width:300px">Choose your store<br><span style="display:block;margin-top:10px;color:#5f5a51">◎ Liberty Market</span><span style="display:block;margin-top:6px;color:#5f5a51">◎ Saddar branch</span></div>
  <span class="abs" style="left:1150px;top:300px;width:64px;height:64px;border-radius:18px;background:#f26b2c;transform:rotate(14deg);box-shadow:0 16px 30px -10px rgba(242,107,44,.6)"></span>
  <div class="abs ui" style="left:930px;top:640px;font-size:14px">⚠ Restock low inventory</div>
  <div class="abs logosrow">${logos()}</div>
</div>`,
  }),

  // ---------------- connected-diagram ----------------
  "diagram-hub-nodes": () => ({
    css: `.s20 { background: #ecebe8; }
.s20 .fr { left: 40px; top: 30px; right: 40px; bottom: 30px; background: #fff; border-radius: 30px; }
.s20 .hub { left: 640px; top: 210px; width: 160px; height: 160px; border-radius: 40px; background: linear-gradient(160deg, #a58bff, #7552f0); box-shadow: inset 0 -10px 20px rgba(0,0,0,.15), inset 0 10px 20px rgba(255,255,255,.35), 0 30px 50px -20px rgba(117,82,240,.6); display: grid; place-items: center; }
.s20 .hub span { width: 84px; height: 84px; border-radius: 50%; border: 5px solid #fff; display: grid; place-items: center; color: #fff; font-size: 40px; }
.s20 .ic { width: 96px; height: 96px; border-radius: 26px; display: grid; place-items: center; font-size: 40px; box-shadow: inset 0 -8px 14px rgba(0,0,0,.12), 0 20px 30px -16px rgba(0,0,0,.3); }
.s20 .face { border-radius: 26px; object-fit: cover; box-shadow: 0 0 0 5px #fff, 0 20px 30px -16px rgba(0,0,0,.3); }
.s20 h1 { left: 0; right: 0; top: 470px; margin: 0; text-align: center; font: 700 112px/.95 "Instrument Sans"; letter-spacing: -.055em; }
.s20 p { left: 0; right: 0; top: 700px; text-align: center; color: #8a857c; font-size: 19px; margin: 0; }
.s20 .btn { left: 620px; top: 770px; background: #ff6b4a; color: #fff; border-radius: 10px; box-shadow: 0 14px 30px -12px rgba(255,107,74,.7); }`,
    html: `<div class="stage s20">
  <div class="abs fr"></div>
  <div class="snav" style="left:430px;right:430px;top:60px;height:60px;border:1px solid #e6e4df;border-radius:14px;padding:0 8px 0 22px;font-size:15px"><b>◐ Shift</b><span class="links" style="gap:24px"><span>Product</span><span>Pricing</span></span><span class="pill" style="height:44px;background:#15130f;color:#fff;font-size:15px">Request a demo</span></div>
  <svg class="abs" style="left:0;top:0" width="1440" height="900" fill="none" stroke="#d6d3cc" stroke-width="1.5" aria-hidden="true"><path d="M640 290 H300 M640 290 L520 220 H430 M640 300 L520 380 H460 M800 290 H1120 M800 290 L920 210 H1000 M800 300 L900 380 H970"/><g fill="#9b84ff" stroke="none"><circle cx="430" cy="220" r="5"/><circle cx="460" cy="380" r="5"/><circle cx="1000" cy="210" r="5"/><circle cx="970" cy="380" r="5"/></g></svg>
  <img loading="lazy" decoding="async" class="abs face" src="${PHOTO("boy", 300, "&h=300&crop=faces")}" alt="" style="left:180px;top:220px;width:130px;height:130px">
  <span class="abs ic" style="left:330px;top:170px;background:#ffd84a">✦</span>
  <span class="abs ic" style="left:360px;top:340px;background:#4ec8f4;color:#fff">❋</span>
  <span class="abs hub"><span>✓</span></span>
  <span class="abs ic" style="left:1000px;top:160px;background:#ff6b4a;color:#fff">⚡</span>
  <span class="abs ic" style="left:1130px;top:240px;width:130px;height:130px;background:#fff;border:1px solid #eee;font-size:44px">◉◉</span>
  <img loading="lazy" decoding="async" class="abs face" src="${PHOTO("window", 300, "&h=300&crop=faces")}" alt="" style="left:980px;top:350px;width:90px;height:90px">
  <h1 class="abs">All of HR,<br>one calm place</h1>
  <p class="abs">Hiring, leave, payroll and reviews for teams of 10 to 500, in one tidy system.</p>
  <span class="abs pill btn">Request a demo</span>
</div>`,
  }),
  "diagram-flow-line": () => ({
    css: `.s21 { background: #f3f1ec; }
.s21 .line { left: 0; right: 0; top: 400px; height: 2px; background: repeating-linear-gradient(90deg, #d24f29 0 12px, transparent 12px 20px); }
.s21 .node { top: 386px; display: grid; justify-items: center; gap: 14px; }
.s21 .node i { width: 30px; height: 30px; border-radius: 50%; background: #f3f1ec; border: 2px solid #d24f29; }
.s21 .node.on i { background: #d24f29; }
.s21 h1 { left: 0; right: 0; top: 230px; margin: 0; text-align: center; font: 500 120px/1 "Instrument Sans"; letter-spacing: -.05em; }
.s21 h1 span { display: block; color: #9b958a; margin-top: 64px; }
.s21 .bg { left: 470px; top: 300px; width: 500px; height: 140px; background: #f3f1ec; }`,
    html: `<div class="stage s21">
  <div class="snav"><b style="font-size:22px">relay</b><span class="links"><span>Product</span><span>Customers</span><span>Pricing</span></span><span>Sign in</span></div>
  <span class="abs line"></span>
  <div class="abs node on" style="left:90px"><i></i><span class="mono">Inbox</span></div>
  <div class="abs node on" style="left:300px"><i></i><span class="mono">Sort</span></div>
  <div class="abs node" style="right:300px"><i></i><span class="mono">Reply</span></div>
  <div class="abs node" style="right:90px"><i></i><span class="mono">Report</span></div>
  <span class="abs bg"></span>
  <h1 class="abs">Your support,<span>handled.</span></h1>
  <p class="abs" style="left:0;right:0;top:640px;text-align:center;font-size:19px;color:#5f5a51">Every email, chat and WhatsApp message, sorted and answered in one queue.</p>
  <span class="abs pill" style="left:620px;top:720px;background:#15130f;color:#fff">Book a demo →</span>
</div>`,
  }),

  // ---------------- proof-shelf ----------------
  "claim-stat-shelf": () => ({
    css: `.s22 { background: #ebe9e6; }
.s22 .fr { left: 40px; top: 30px; right: 40px; bottom: 30px; border-radius: 30px; overflow: hidden; background: radial-gradient(ellipse 70% 60% at 30% 100%, #ff5a1f 0, rgba(255,90,31,0) 70%), radial-gradient(ellipse 60% 60% at 85% 85%, #ffd36b 0, rgba(255,211,107,0) 70%), #fff; }
.s22 h1 { left: 0; right: 0; top: 150px; margin: 0; text-align: center; font: 400 92px/1.04 "Instrument Sans"; letter-spacing: -.045em; }
.s22 p { left: 0; right: 0; top: 365px; text-align: center; font-size: 21px; line-height: 1.45; color: #4f4a44; margin: 0; }
.s22 .btn { left: 640px; top: 460px; background: #ff5a1f; color: #fff; box-shadow: 0 16px 30px -10px rgba(255,90,31,.7), inset 0 1px 0 rgba(255,255,255,.4); }
.s22 .shelf { left: 160px; right: 160px; top: 560px; height: 300px; border-radius: 30px; background: rgba(255,255,255,.55); backdrop-filter: blur(10px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8); padding: 26px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.s22 .c { background: #fff; border-radius: 18px; padding: 20px; display: grid; align-content: space-between; }
.s22 .c span { color: #7a8190; font-size: 17px; line-height: 1.2; } .s22 .c span b { display: block; color: #15130f; font-weight: 500; }
.s22 .c strong { font: 600 40px/1 "Instrument Sans"; letter-spacing: -.03em; } .s22 .c em { font-style: normal; font-size: 12px; color: #22a35a; margin-left: 8px; }
.s22 .bars { display: flex; gap: 6px; align-items: end; height: 50px; } .s22 .bars i { flex: 1; background: #fde1d6; } .s22 .bars i.o { background: #ff5a1f; }
.s22 .ticks { display: flex; gap: 3px; align-items: end; height: 50px; } .s22 .ticks i { width: 3px; height: 34px; background: #c8c8c8; } .s22 .ticks i.p { background: #7a3bd6; height: 50px; }`,
    html: `<div class="stage s22">
  <div class="abs fr"></div>
  <div class="snav" style="top:30px;padding:0 120px;font-size:15px"><b>✦ HELPDESKA</b><span class="links"><span>Product</span><span>Solutions</span><span>Pricing</span></span><span style="display:flex;gap:10px"><span class="pill" style="height:42px;background:#fff;box-shadow:0 0 0 1px #e5e5e5">Sign in</span><span class="pill" style="height:42px;background:#2b2b3a;color:#fff">Book a demo</span></span></div>
  <h1 class="abs">The support desk built<br>for B2B teams</h1>
  <p class="abs">One place to answer customers, automate the repeat questions,<br>and see what every account needs next.</p>
  <span class="abs pill btn">Book a demo</span>
  <div class="abs shelf">
    <div class="c"><span>Open<b>Conversations</b></span><strong>127<em>↑ 12%</em></strong><span class="bars"><i style="height:50%"></i><i class="o" style="height:100%"></i><i style="height:70%"></i><i style="height:40%"></i><i style="height:60%"></i></span></div>
    <div class="c"><span>Median<b>First reply</b></span><strong>4.2m<em>↑ 45% faster</em></strong><svg viewBox="0 0 200 50" height="50"><path d="M0 40 Q 100 -10 200 40" stroke="#5b7bf0" stroke-width="18" stroke-dasharray="1.5 2.5" fill="none" opacity=".7"/></svg></div>
    <div class="c"><span>Resolved<b>Today</b></span><strong>98<em>↑ 18%</em></strong><span class="ticks">${Array.from({ length: 30 }, (_, i) => `<i class="${i > 21 ? "p" : ""}"></i>`).join("")}</span></div>
    <div class="c"><span>AI<b>Auto-resolved</b></span><strong>54%<em style="color:#7a8190">of tickets</em></strong><svg viewBox="0 0 200 50" height="50"><path d="M0 30 C 20 0, 30 50, 50 30 S 80 0, 100 30 S 130 50, 150 20 S 180 40, 200 30" stroke="#ff5a1f" stroke-width="3" fill="none"/></svg></div>
  </div>
</div>`,
  }),
  "claim-big-numbers-rule": () => ({
    css: `.s23 { background: #f2f0ec; }
.s23 h1 { left: 64px; top: 170px; margin: 0; width: 900px; font: 400 84px/1.04 "Instrument Sans"; letter-spacing: -.045em; }
.s23 h1 span { display: block; color: #8e887d; }
.s23 .rule { left: 64px; right: 64px; top: 520px; height: 1px; background: #15130f; }
.s23 .nums { left: 64px; right: 64px; top: 560px; display: grid; grid-template-columns: repeat(4, 1fr); }
.s23 .nums b { display: block; font: 300 130px/1 "Instrument Sans"; letter-spacing: -.06em; }
.s23 .nums sup { font-size: .32em; color: #d24f29; vertical-align: top; position: relative; top: .3em; letter-spacing: 0; }
.s23 .nums span { display: block; margin-top: 18px; font-size: 17px; color: #5f5a51; max-width: 22ch; }`,
    html: `<div class="stage s23">
  <div class="snav"><b style="font-size:22px">Qalam Advisory</b><span class="links"><span>Practice</span><span>Cases</span><span>People</span></span><span>Contact</span></div>
  <h1 class="abs">We settle commercial disputes<span>before they reach a courtroom.</span></h1>
  <span class="abs pill" style="right:64px;top:200px;background:#15130f;color:#fff">Book a free first hour</span>
  <span class="abs rule"></span>
  <div class="abs nums"><div><b>412<sup>+</sup></b><span>disputes settled since 2011</span></div><div><b>4.9<sup>/5</sup></b><span>average client rating</span></div><div><b>81<sup>%</sup></b><span>closed without litigation</span></div><div><b>11<sup>d</sup></b><span>median time to first offer</span></div></div>
</div>`,
  }),

  // ---------------- image-strip ----------------
  "strip-treated-tiles": () => ({
    css: `.s24 { background: #f4f5f3; }
.s24 .eb { left: 64px; top: 200px; font-size: 13px; } .s24 .eb::before { content: "• "; }
.s24 h1 { left: 64px; top: 240px; margin: 0; font: 400 84px/1 "Instrument Sans"; letter-spacing: -.05em; }
.s24 .side { left: 940px; top: 220px; width: 400px; font-size: 18px; line-height: 1.5; color: #4c4f4b; }
.s24 .cta { left: 940px; top: 340px; display: flex; gap: 10px; align-items: center; }
.s24 .t { top: 470px; width: 340px; height: 390px; border-radius: 20px; overflow: hidden; }
.s24 .t img { width: 100%; height: 100%; object-fit: cover; }
.s24 .t .rib { position: absolute; top: 0; bottom: 0; backdrop-filter: blur(10px); background: repeating-linear-gradient(90deg, rgba(255,255,255,.18) 0 6px, rgba(255,255,255,0) 6px 14px); }
.s24 .t .tint { position: absolute; inset: 0; background: linear-gradient(160deg, rgba(150,200,210,.35), rgba(220,240,200,.25)); mix-blend-mode: soft-light; }
.s24 .mk { position: absolute; left: 18px; bottom: 18px; background: #dff35b; border-radius: 8px; padding: 8px 10px; font: 500 11px/1.2 "JetBrains Mono"; color: #1c2a12; }`,
    html: `<div class="stage s24">
  <div class="snav"><b style="font-size:30px;letter-spacing:-.04em">nīon<sup style="font-size:12px">®</sup></b><span class="links"><span>Technology</span><span>Clinics <sup class="mono" style="font-size:10px">(12)</sup></span><span>Doctors <sup class="mono" style="font-size:10px">(298)</sup></span></span><span>≡</span></div>
  <span class="abs eb mono">AI-assisted care</span>
  <h1 class="abs">Care that reads<br>your body first</h1>
  <p class="abs side">Scans, history and daily signals read together, so your doctor starts each visit already knowing what changed.</p>
  <div class="abs cta"><span class="pill" style="background:#7f9b9e;color:#fff;height:46px">Ask a question</span><span class="pill" style="background:#dff35b;height:46px">Book a scan</span><span style="width:46px;height:46px;border-radius:50%;border:1.5px solid #15130f;display:grid;place-items:center">↓</span></div>
  <div class="abs t" style="left:64px"><img loading="lazy" decoding="async" src="${PHOTO("face", 700)}" alt=""><span class="tint"></span><span class="rib" style="left:55%;right:0"></span><span class="mk">▦ QR</span></div>
  <div class="abs t" style="left:420px"><img loading="lazy" decoding="async" src="${PHOTO("coat", 700)}" alt=""><span class="rib" style="left:0;right:0"></span><span class="mk">▶ Take a look · Patient R938</span></div>
  <div class="abs t" style="left:776px"><img loading="lazy" decoding="async" src="${PHOTO("clinic", 700)}" alt=""><span class="tint"></span><span class="mk">BPM 72</span></div>
  <div class="abs t" style="left:1132px"><img loading="lazy" decoding="async" src="${PHOTO("nath", 700)}" alt=""><span class="rib" style="left:0;right:40%"></span></div>
</div>`,
  }),
  "strip-filmstrip-captions": () => ({
    css: `.s25 { background: #f3efe8; }
.s25 h1 { left: 64px; top: 150px; margin: 0; font: 400 132px/.92 "Instrument Serif"; letter-spacing: -.03em; }
.s25 h1 span { display: block; color: #9a9184; }
.s25 .strip { left: 64px; right: -120px; top: 480px; display: flex; gap: 14px; }
.s25 figure { margin: 0; } .s25 figure img { height: 300px; object-fit: cover; }
.s25 figcaption { display: flex; gap: 12px; margin-top: 12px; font-size: 15px; color: #5f574c; }
.s25 .dates { right: 64px; top: 170px; text-align: right; color: #5f574c; }`,
    html: `<div class="stage s25">
  <div class="snav"><span style="font:400 30px/1 'Instrument Serif'">Noorframe</span><span class="links"><span>Weddings</span><span>Portraits</span><span>Enquire</span></span></div>
  <h1 class="abs">Weddings, quietly kept<span>since 2014.</span></h1>
  <p class="abs dates mono">Lahore · Hunza · Karachi<br>214 weddings</p>
  <div class="abs strip">${[["haveli", 420, "Baraat, Androon"], ["river", 260, "Hunza, after"], ["canopy", 360, "Nikah, phool"], ["candle", 220, "Mehndi night"], ["trees", 380, "Walima walk"]].map(([k, w, c], i) => `<figure><img loading="lazy" decoding="async" src="${PHOTO(k, 800, "&h=600")}" alt="" style="width:${w}px"><figcaption><span class="mono">0${i + 1}</span>${c}</figcaption></figure>`).join("")}</div>
</div>`,
  }),

  // ---------------- atmosphere ----------------
  "atmosphere-sky-serif": () => ({
    css: `.s26 { background: #fff; }
.s26 .bg { left: 0; top: 0; width: 100%; height: 640px; object-fit: cover; object-position: 50% 20%; -webkit-mask-image: linear-gradient(#000 30%, transparent 100%); mask-image: linear-gradient(#000 30%, transparent 100%); opacity: .75; filter: saturate(.7) brightness(1.15); }
.s26 .tog { left: 690px; top: 170px; width: 60px; height: 32px; border-radius: 999px; background: #f06a2c; box-shadow: inset 0 2px 4px rgba(0,0,0,.2); }
.s26 .tog::after { content: ""; position: absolute; right: 4px; top: 4px; width: 24px; height: 24px; border-radius: 50%; background: #fff; }
.s26 h1 { left: 0; right: 0; top: 230px; margin: 0; text-align: center; font: 400 118px/.94 "Bodoni Moda"; font-variation-settings: "opsz" 96; letter-spacing: -.035em; }
.s26 p { left: 0; right: 0; top: 480px; text-align: center; font-size: 20px; line-height: 1.5; color: #3f3c37; margin: 0; }
.s26 .btn { left: 620px; top: 580px; background: #15130f; color: #fff; padding-right: 8px; }
.s26 .btn i { width: 40px; height: 40px; border-radius: 8px; background: #f06a2c; display: grid; place-items: center; font-style: normal; }
.s26 .chips { left: 0; right: 0; top: 690px; display: flex; justify-content: center; gap: 40px; font-size: 17px; }
.s26 .chips span::before { content: "■ "; color: #f06a2c; }
.s26 .logosrow { left: 160px; right: 160px; bottom: 40px; border-top: 1px solid #e8e5df; padding-top: 30px; }`,
    html: `<div class="stage s26">
  <img loading="lazy" decoding="async" class="abs bg" src="${PHOTO("lake", 1800)}" alt="">
  <div class="snav"><span style="font:400 30px/1 'Bodoni Moda'">Daftar</span><span class="links"><span>Product</span><span>Pricing</span><span>Resources</span></span><span style="display:flex;gap:24px;align-items:center">Log in <span class="pill" style="background:#15130f;color:#fff;height:46px">Get early access ↗</span></span></div>
  <span class="abs tog" aria-hidden="true"></span>
  <h1 class="abs">One portal for every<br>client and project</h1>
  <p class="abs">Files, messages, approvals and invoices in one quiet place<br>your clients will actually open.</p>
  <span class="abs pill btn">Get early access <i>↗</i></span>
  <div class="abs chips"><span>Projects</span><span>Files</span><span>Messages</span><span>Billing</span></div>
  <div class="abs logosrow">${logos()}</div>
</div>`,
  }),
  "atmosphere-dusk-full": () => ({
    css: `.s27 { color: #fbf3e8; }
.s27 .bg { inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(.7) saturate(1.1); }
.s27 .scrim { inset: 0; background: linear-gradient(0deg, rgba(20,12,6,.85) 0, rgba(20,12,6,0) 55%); }
.s27 h1 { left: 64px; top: 520px; margin: 0; font: 300 96px/1.02 Fraunces; letter-spacing: -.02em; }
.s27 h1 em { display: block; font-weight: 300; }
.s27 .sbar { left: 64px; right: 64px; bottom: 50px; height: 86px; background: rgba(251,243,232,.95); color: #23170e; display: grid; grid-template-columns: 1fr 1fr 1fr auto; align-items: center; padding: 0 10px 0 30px; gap: 20px; }
.s27 .sbar span { border-right: 1px solid rgba(35,23,14,.15); } .s27 .sbar small { display: block; font: 500 11px/1.6 "JetBrains Mono"; letter-spacing: .08em; color: #8a7764; text-transform: uppercase; }`,
    html: `<div class="stage s27">
  <img loading="lazy" decoding="async" class="abs bg" src="${PHOTO("cafe", 1800)}" alt="">
  <div class="abs scrim"></div>
  <div class="snav"><span style="font:400 32px/1 Fraunces;font-style:italic">Dera 71</span><span class="links"><span>Menu</span><span>Story</span><span>Visit</span></span><span>+92 21 3256 0071</span></div>
  <h1 class="abs">Nihari after midnight,<em>on Burns Road.</em></h1>
  <div class="abs sbar"><span><small>Date</small>Friday, 14 Feb</span><span><small>Guests</small>4 people</span><span style="border:0"><small>Time</small>11:30 pm</span><span class="pill" style="background:#23170e;color:#fbf3e8">Reserve a table →</span></div>
</div>`,
  }),

  // ---------------- abstract-split ----------------
  "abstract-glass-column": () => ({
    css: `.s28 { background: #f2f0ee; }
.s28 .art { left: 760px; top: 0; width: 680px; height: 900px; overflow: hidden; }
.s28 .sph { left: 140px; top: 180px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #ffd7b0 0, #ff7a2f 35%, #d4321e 70%, #8c1c16 100%); filter: saturate(1.1); }
.s28 .col { top: 0; bottom: 0; width: 70px; backdrop-filter: blur(16px); background: linear-gradient(90deg, rgba(255,255,255,.25), rgba(214,60,40,.25) 50%, rgba(255,255,255,.15)); }
.s28 h1 { left: 64px; top: 190px; margin: 0; font: 300 112px/1 Archivo; font-stretch: 112%; letter-spacing: -.05em; }
.s28 h1 em { display: block; font-weight: 300; }
.s28 p { left: 66px; top: 440px; width: 460px; font-size: 18px; line-height: 1.55; color: #55504a; margin: 0; }
.s28 .cta { left: 66px; top: 560px; display: flex; gap: 22px; align-items: center; font-size: 15px; }
.s28 .cta .b { background: #e2532d; color: #fff; padding: 16px 26px; box-shadow: 4px 4px 0 #15130f; font-weight: 500; }
.s28 .logosrow { left: 66px; width: 620px; bottom: 80px; }`,
    html: `<div class="stage s28">
  <div class="abs art" aria-hidden="true"><span class="abs sph"></span>${[0, 90, 180, 270, 360, 450, 540, 630].map((x, i) => `<span class="abs col" style="left:${x}px;opacity:${0.6 + (i % 3) * 0.15}"></span>`).join("")}</div>
  <div class="snav" style="width:760px;font-size:14px"><span style="color:#e2532d;font-size:30px">✓</span><span class="links"><span>About</span><span>Services</span><span>Case studies</span></span></div>
  <h1 class="abs">Quiet<em>intelligence</em></h1>
  <p class="abs">We help mid-sized firms in Pakistan put AI to work on the jobs that eat their week, starting with one process, measured.</p>
  <div class="abs cta"><span class="b">Book a free consultation</span>${avatars(["face", "coat", "boy"], 34)}<span>★ 4.8 from 60 clients</span></div>
  <div class="abs logosrow">${logos("#9a948a")}</div>
</div>`,
  }),
  "abstract-noise-orb": () => ({
    css: `.s29 { background: #0e0e0d; color: #f1eee7; }
.s29 .orb { left: 520px; top: 120px; width: 720px; height: 720px; border-radius: 50%; background: radial-gradient(circle at 40% 40%, #ffb38a 0, #e0532f 30%, #6a2bd6 62%, rgba(106,43,214,0) 72%); filter: blur(6px); }
.s29 .noise { inset: 0; opacity: .35; mix-blend-mode: overlay; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.s29 h1 { left: 64px; top: 420px; margin: 0; font: 500 128px/.94 "Instrument Sans"; letter-spacing: -.055em; }
.s29 h1 span { display: block; color: rgba(241,238,231,.55); }
.s29 .m { color: #8d897f; }`,
    html: `<div class="stage s29">
  <span class="abs orb" aria-hidden="true"></span><span class="abs noise" aria-hidden="true"></span>
  <div class="snav"><b style="letter-spacing:.2em">LOGIC/9</b><span class="links mono"><span>Models</span><span>Docs</span><span>Pricing</span></span></div>
  <span class="abs m mono" style="left:64px;top:140px">v2.4 · December 2026</span><span class="abs m mono" style="right:64px;top:140px">N 33.68 · E 73.04</span>
  <h1 class="abs">Models that explain<span>their answers.</span></h1>
  <span class="abs" style="left:64px;bottom:70px;font-size:18px">Read the paper →</span><span class="abs m mono" style="right:64px;bottom:70px">Scroll</span>
</div>`,
  }),
};
