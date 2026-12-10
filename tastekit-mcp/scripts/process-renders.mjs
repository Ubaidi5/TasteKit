// Live renders of every how-it-works recipe for the How It Works Lab, drawn on the same 1440×900 stage as the hero
// renders (BASE_CSS), with real photos from Unsplash (each one checked by eye) and CSS/SVG drawings. Brands,
// people, prices and timings are invented.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  library: "photo-1521587760476-6c12a4b040da", dentalRoom: "photo-1629909613654-28e377c37b09", xray: "photo-1606811971618-4486d14f3f99",
  facial: "photo-1570172619644-dfd03ed5d881", pour: "photo-1442512595331-e89e73853f31", map: "photo-1488646953014-85cb44e25828",
  ridge: "photo-1464822759023-fed622ff2c3b", suite: "photo-1582719478250-c89cae4dc85b", lake: "photo-1501785888041-af3ef285b470",
  veil: "photo-1600685890506-593fdf55949b", bride: "photo-1610173827043-9db50e0d8ef9", dining: "photo-1414235077428-338989a2e8c0",
  wheat: "photo-1500937386664-56d1dfef3854", surveyor: "photo-1552058544-f2b08422138a",
};
export const KPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 900, extra = "", alt = "") => `<img class="${cls}" src="${KPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
export const kface = (k, size = 40, cls = "fc") => `<img class="${cls}" src="${KPHOTO(k, size * 3, `&h=${size * 3}&crop=faces`)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">`;

export const PROC_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .fc { display: block; border-radius: 50%; object-fit: cover; flex: none; }
.stage .cap { font: 500 12px/1.2 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .tn { font-variant-numeric: tabular-nums; }
`;

// ---- drawings shared with the phone renders ----
export const tick = (c = "currentColor", s = 14) => `<svg viewBox="0 0 20 20" width="${s}" height="${s}" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/** Spot drawings in one line style (viewBox 100×100). */
export const SPOT = {
  visit: `<path d="M18 52 50 26l32 26"/><path d="M26 46v34h48V46"/><path d="M44 80V62h12v18"/><path d="M14 90h72"/><path d="M20 90v-5M30 90v-3M40 90v-5M50 90v-3M60 90v-5M70 90v-3M80 90v-5"/>`,
  build: `<path d="M34 18v44"/><path d="M34 22c10-2 22-2 30 0v20H34"/><path d="M30 62h40"/><path d="M34 62l-4 24M66 62l4 24"/><path d="M66 42v20"/><path d="M14 30l10 8M18 26l10 8"/><path d="M76 74l10-6"/>`,
  van: `<path d="M10 70V38h46v32"/><path d="M56 48h16l10 12v10H56"/><circle cx="26" cy="72" r="7"/><circle cx="70" cy="72" r="7"/><path d="M62 50v8h14"/><path d="M18 46h28"/><path d="M6 84h88"/>`,
};
export const spot = (k, size = 120, stroke = "#2b2118") => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SPOT[k]}</svg>`;
/** A ring at three stages: the pencil sketch, the wax model, the finished ring. */
export const ring = (stage, w = 220) => {
  const band = `<ellipse cx="110" cy="132" rx="66" ry="56"/>`;
  const stone = `<path d="M90 70l20-26 20 26-20 14z"/>`;
  if (stage === "sketch") return `<svg viewBox="0 0 220 220" width="${w}" height="${w}" fill="none" stroke="#4a4540" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><ellipse cx="110" cy="132" rx="66" ry="56"/><ellipse cx="111" cy="133" rx="52" ry="43" stroke-dasharray="3 5"/><ellipse cx="108" cy="130" rx="68" ry="58" opacity=".45"/>${stone}<path d="M90 70h40M110 44v40" opacity=".5"/><path d="M150 40l30-14M156 52l34-6" opacity=".6"/><text x="150" y="196" font-family="Caveat" font-size="20" fill="#4a4540" stroke="none">size 14 · 2.1 mm</text></svg>`;
  if (stage === "wax") return `<svg viewBox="0 0 220 220" width="${w}" height="${w}" aria-hidden="true"><ellipse cx="110" cy="132" rx="66" ry="56" fill="none" stroke="#6a5bb8" stroke-width="16"/><ellipse cx="110" cy="126" rx="66" ry="56" fill="none" stroke="#8a7ed6" stroke-width="5" opacity=".7"/><path d="M90 70l20-26 20 26-20 14z" fill="#7b6dcc"/><path d="M110 44v40M90 70h40" stroke="#5a4ca6" stroke-width="2"/></svg>`;
  return `<svg viewBox="0 0 220 220" width="${w}" height="${w}" aria-hidden="true"><defs><linearGradient id="gold-${w}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d58f"/><stop offset=".55" stop-color="#c8963e"/><stop offset="1" stop-color="#8a6224"/></linearGradient></defs><ellipse cx="110" cy="132" rx="66" ry="56" fill="none" stroke="url(#gold-${w})" stroke-width="14"/><path d="M92 72l18-24 18 24-18 13z" fill="#eef4f7" stroke="#b9c8d0" stroke-width="1.2"/><path d="M92 72h36M110 48v37M101 72l9-24 9 24" stroke="#c9d6dd" stroke-width="1" fill="none"/><circle cx="150" cy="104" r="2.5" fill="#fff"/></svg>`;
};
/** Line drawings for the four chapters of buying a home (viewBox 200×160). */
export const CHAPTER = {
  search: `<path d="M20 120V76l34-26 34 26v44z"/><path d="M44 120V96h20v24"/><path d="M104 120V88l26-20 26 20v32z"/><path d="M122 120v-16h14v16"/><circle cx="150" cy="58" r="20"/><path d="M164 72l18 18"/><path d="M10 120h180"/>`,
  offer: `<path d="M48 26h84v112H48z"/><path d="M62 46h56M62 58h56M62 70h44M62 82h50"/><path d="M62 112c8-10 14 6 22-4s10 4 18-2"/><path d="M146 40l22 22-48 48-26 6 6-26z"/><path d="M140 46l22 22"/>`,
  keys: `<circle cx="70" cy="62" r="26"/><circle cx="70" cy="62" r="9"/><path d="M90 78l46 46"/><path d="M118 106l10-10M128 116l10-10"/><path d="M150 24v120"/><path d="M150 24h32v120h-32"/><circle cx="174" cy="86" r="2.5"/>`,
  home: `<path d="M24 118v-30h96v30"/><path d="M24 100h96"/><path d="M34 88V74h76v14"/><path d="M28 118v10M116 118v10"/><path d="M150 128V54"/><path d="M134 54h32l-6-22h-20z"/><path d="M136 128h28"/><path d="M40 22h50v40H40z"/><path d="M65 22v40M40 42h50"/><path d="M76 32a6 6 0 1 0 6 8 5 5 0 0 1-6-8z"/>`,
};
export const chapter = (k, w = 220, stroke = "#2a2420") => `<svg viewBox="0 0 200 160" width="${w}" height="${(w * 0.8).toFixed(0)}" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAPTER[k]}</svg>`;

export const RENDERS = {
  // ---------------- numbered ----------------
  "index-rows": () => ({
    css: `.k1 { background: #121211; color: #efeae0; }
.k1 .hd { position: absolute; left: 96px; right: 96px; top: 80px; display: flex; justify-content: space-between; align-items: flex-end; }
.k1 h2 { font: 500 58px/1.02 "Instrument Sans"; letter-spacing: -.03em; }
.k1 .go { display: inline-flex; align-items: center; gap: 10px; height: 54px; padding: 0 26px; border-radius: 999px; background: #efeae0; color: #121211; font-weight: 600; font-size: 16px; }
.k1 .rows { position: absolute; left: 96px; right: 96px; top: 200px; border-top: 1px solid rgba(239, 234, 224, .2); }
.k1 .rw { display: grid; grid-template-columns: 250px 420px 1fr 110px; gap: 24px; padding: 30px 0 32px; border-bottom: 1px solid rgba(239, 234, 224, .2); align-items: start; }
.k1 .n { font: 800 74px/.82 "Archivo"; font-stretch: 125%; letter-spacing: -.02em; }
.k1 .rw:nth-child(2) .n { color: #ff6a3d; }
.k1 .tg { display: block; margin-top: 14px; color: #9d978a; letter-spacing: .14em; }
.k1 h3 { font: 500 27px/1.15 "Instrument Sans"; letter-spacing: -.015em; padding-top: 2px; }
.k1 .sb { font-size: 15px; line-height: 1.75; color: #bdb7aa; padding-top: 6px; } .k1 .sb span { display: block; } .k1 .sb span::before { content: "·  "; color: #6f6a60; }
.k1 .wk { text-align: right; color: #9d978a; padding-top: 8px; }`,
    html: `<div class="stage k1">
  <div class="hd"><h2>Four phases, about eight weeks.</h2><span class="go">Book a call <span aria-hidden="true">→</span></span></div>
  <ol class="rows">
    <li class="rw"><div><span class="n">01</span><span class="tg cap">Define</span></div><h3>Get a clear path to more enquiries</h3><p class="sb"><span>Six interviews with your customers</span><span>A scan of three competitors' sites</span><span>A sitemap you sign off</span></p><span class="wk cap">Wk 1–2</span></li>
    <li class="rw"><div><span class="n">02</span><span class="tg cap">Design</span></div><h3>Design the pages people actually use</h3><p class="sb"><span>Wireframes for every template</span><span>Visual design in two review rounds</span><span>Your real copy in the designs</span></p><span class="wk cap">Wk 3–5</span></li>
    <li class="rw"><div><span class="n">03</span><span class="tg cap">Build</span></div><h3>Build it in Webflow, so your team can edit it</h3><p class="sb"><span>CMS for projects and journal</span><span>Tested on nine phones and browsers</span></p><span class="wk cap">Wk 6–7</span></li>
    <li class="rw"><div><span class="n">04</span><span class="tg cap">Launch</span></div><h3>Go live and train your team to run it</h3><p class="sb"><span>Redirects from the old site</span><span>A 60-minute handover, recorded</span></p><span class="wk cap">Wk 8</span></li>
  </ol>
</div>`,
  }),

  "giant-numeral-slider": () => ({
    css: `.k2 { background: #0e1a1c; color: #fff; }
.k2 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 40%; }
.k2 .sh { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(6, 14, 16, .45) 0%, rgba(6, 14, 16, 0) 26%, rgba(6, 14, 16, .15) 50%, rgba(6, 14, 16, .86) 84%); }
.k2 .lb { position: absolute; left: 64px; right: 86px; top: 52px; display: flex; justify-content: space-between; }
.k2 .num { position: absolute; left: -34px; bottom: 24px; font: 300 380px/.76 "Instrument Sans"; letter-spacing: -.07em; }
.k2 .tx { position: absolute; left: 470px; bottom: 112px; width: 600px; }
.k2 h3 { font: 500 58px/1 "Instrument Sans"; letter-spacing: -.03em; }
.k2 .tx p { margin-top: 18px; font-size: 19px; line-height: 1.45; color: #dbe7e5; }
.k2 .mt { margin-top: 22px; color: #a8d1ca; }
.k2 .ctl { position: absolute; right: 86px; bottom: 112px; display: flex; align-items: center; gap: 14px; }
.k2 .ctl .cap { margin-right: 10px; }
.k2 .ctl b { width: 58px; height: 58px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, .6); display: grid; place-items: center; font-weight: 400; font-size: 20px; }
.k2 .ctl b:last-child { background: #fff; color: #0e1a1c; border-color: #fff; }
.k2 .sg { position: absolute; left: 470px; right: 86px; bottom: 60px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.k2 .sg i { height: 2px; background: rgba(255, 255, 255, .3); } .k2 .sg i:first-child { background: #fff; }
.k2 .pk { position: absolute; top: 0; right: 0; bottom: 0; width: 22px; object-fit: cover; }`,
    html: `<div class="stage k2">${img("dentalRoom", "bg", 1600, "", "A bright treatment room with a dental chair")}${img("xray", "pk", 80, "&h=900")}<div class="sh"></div>
  <div class="lb cap"><span>Your first visit, step by step</span><span>Smile Studio · DHA Lahore</span></div>
  <span class="num tn" aria-hidden="true">01</span>
  <div class="tx"><h3>Consultation &amp; X-rays</h3><p>We look, take two low-dose X-rays and show you the plan on the screen before anything is decided.</p><p class="mt cap">45 minutes · no charge if you go ahead</p></div>
  <div class="ctl"><span class="cap">01 / 04</span><b aria-hidden="true">←</b><b aria-hidden="true">→</b></div>
  <div class="sg" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
</div>`,
  }),

  "serif-steps-photo": () => ({
    css: `.k3 { background: #f3eee4; color: #211d18; }
.k3 .pic { position: absolute; left: 0; top: 0; bottom: 0; width: 560px; height: 100%; object-fit: cover; }
.k3 .bd { position: absolute; left: 680px; right: 120px; top: 104px; }
.k3 .lb { color: #8a2d2d; }
.k3 h2 { margin-top: 22px; font: 400 66px/.98 "Instrument Serif"; letter-spacing: -.01em; }
.k3 ol { margin-top: 46px; border-top: 1px solid #d8cfbf; }
.k3 li { display: grid; grid-template-columns: 56px 1fr 120px; gap: 12px; padding: 22px 0; border-bottom: 1px solid #d8cfbf; align-items: baseline; }
.k3 .no { color: #8a2d2d; }
.k3 h3 { font: 400 29px/1.1 "Instrument Serif"; }
.k3 li p { margin-top: 8px; font-size: 16px; line-height: 1.5; color: #5d554b; }
.k3 .tm { text-align: right; color: #8a2d2d; }
.k3 .sig { position: absolute; left: 680px; bottom: 70px; font-size: 15px; color: #5d554b; } .k3 .sig b { color: #211d18; font-weight: 600; }`,
    html: `<div class="stage k3">${img("library", "pic", 1000, "&h=1500", "Floor-to-ceiling shelves of old leather-bound books")}
  <div class="bd"><p class="lb cap">How it works</p><h2>From first enquiry to hearing</h2>
  <ol>
    <li><span class="no cap">01</span><div><h3>Confidential enquiry</h3><p>Send a short outline of the dispute. You'll hear back within one working day.</p></div><span class="tm cap">1 day</span></li>
    <li><span class="no cap">02</span><div><h3>Initial review</h3><p>I read the papers and give you a plain view of your options and the likely cost.</p></div><span class="tm cap">About a week</span></li>
    <li><span class="no cap">03</span><div><h3>Advice and representation</h3><p>Written advice, drafting, and representation at every hearing.</p></div><span class="tm cap">As needed</span></li>
  </ol></div>
  <p class="sig"><b>Ayesha Mirza</b>, Advocate High Court · Called to the Bar in 2011</p>
</div>`,
  }),

  // ---------------- path ----------------
  "stepper-line": () => ({
    css: `.k4 { background: #f5f1ea; color: #1d1812; text-align: center; }
.k4 h2 { position: absolute; left: 0; right: 0; top: 64px; font: 400 54px/1 "Instrument Serif"; }
.k4 .sb { position: absolute; left: 0; right: 0; top: 130px; font-size: 18px; color: #6b6156; }
.k4 .pic { position: absolute; left: 330px; top: 186px; width: 780px; height: 386px; object-fit: cover; object-position: center 42%; border-radius: 6px; }
.k4 .ln { position: absolute; left: 330px; right: 330px; top: 640px; height: 2px; background: #d4cabb; }
.k4 .ln i { position: absolute; left: 0; width: 33.3%; height: 2px; background: #1d1812; }
.k4 .nd { position: absolute; top: -21px; width: 44px; height: 44px; margin-left: -22px; border-radius: 50%; display: grid; place-items: center; font-weight: 600; font-size: 15px; background: #f5f1ea; border: 1.5px solid #b9ad9b; color: #6b6156; }
.k4 .nd.dn { background: #1d1812; border-color: #1d1812; color: #f5f1ea; }
.k4 .nd.on { width: auto; padding: 0 20px 0 8px; gap: 10px; display: flex; align-items: center; border-radius: 999px; margin-left: -50px; background: #b4532a; border-color: #b4532a; color: #fff; }
.k4 .nd.on em { width: 30px; height: 30px; border-radius: 50%; background: rgba(255, 255, 255, .22); display: grid; place-items: center; font-style: normal; }
.k4 .tx { position: absolute; left: 0; right: 0; top: 696px; font-size: 21px; line-height: 1.4; }
.k4 .mt { position: absolute; left: 0; right: 0; top: 742px; color: #8a7f71; }`,
    html: `<div class="stage k4"><h2>How to brew it at home</h2><p class="sb">Four steps, about six minutes, one pour-over cone.</p>
  ${img("pour", "pic", 1400, "&h=700", "Hot water poured from a kettle into a pour-over cone")}
  <div class="ln" aria-hidden="true"><i></i><span class="nd dn" style="left:0">1</span><span class="nd on" style="left:33.3%"><em>2</em>Grind</span><span class="nd" style="left:66.6%">3</span><span class="nd" style="left:100%">4</span></div>
  <p class="tx">18 g, medium-fine, like coarse sand. Grind it just before you brew.</p><p class="mt cap">Step 2 of 4 · 30 seconds</p>
</div>`,
  }),

  "drawn-path": () => ({
    css: `.k5 { background: #f6efe4; color: #2b2118; }
.k5 h2 { position: absolute; left: 0; right: 0; top: 70px; text-align: center; font: 700 54px/1 "Bricolage Grotesque"; letter-spacing: -.03em; }
.k5 .sb { position: absolute; left: 0; right: 0; top: 140px; text-align: center; font-size: 18px; color: #6d5f50; }
.k5 .pth { position: absolute; inset: 70px 0 -70px; }
.k5 .sp { position: absolute; width: 168px; height: 168px; margin: -84px 0 0 -84px; border-radius: 50%; background: #fffaf2; display: grid; place-items: center; box-shadow: 0 0 0 2px #2b2118; }
.k5 .lbl { position: absolute; width: 300px; margin-left: -150px; text-align: center; }
.k5 .lbl h3 { font: 700 21px/1.2 "Bricolage Grotesque"; }
.k5 .lbl p { margin-top: 8px; font-size: 15px; line-height: 1.45; color: #6d5f50; }
.k5 .lbl .cap { display: inline-block; margin-top: 12px; padding: 6px 10px; border-radius: 999px; background: #f2d7c4; color: #9a3d16; font-size: 11px; }
.k5 .go { position: absolute; left: 50%; bottom: 52px; transform: translateX(-50%); display: inline-flex; align-items: center; height: 52px; padding: 0 26px; border-radius: 999px; background: #d4572a; color: #fff; font-weight: 600; }`,
    html: `<div class="stage k5"><h2>Our three-step process</h2><p class="sb">From the first visit to the sofa in your living room: about five weeks.</p>
  <svg class="pth" viewBox="0 0 1440 900" aria-hidden="true"><path d="M-10 470 C 120 470 170 330 270 330 S 520 470 720 420 S 1010 300 1170 330 S 1380 470 1450 440" fill="none" stroke="#d4572a" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 11"/></svg>
  <span class="sp" style="left:270px;top:400px">${spot("visit", 110)}</span>
  <span class="sp" style="left:720px;top:490px">${spot("build", 110)}</span>
  <span class="sp" style="left:1170px;top:400px">${spot("van", 110)}</span>
  <ol>
  <li class="lbl" style="left:270px;top:510px"><h3>Home visit &amp; 3D design</h3><p>We measure the room and show you the piece in 3D, in your space.</p><span class="cap">Week 1</span></li>
  <li class="lbl" style="left:720px;top:600px"><h3>We build it</h3><p>Solid sheesham, made by hand in our Chiniot workshop.</p><span class="cap">Weeks 2–4</span></li>
  <li class="lbl" style="left:1170px;top:510px"><h3>Delivery &amp; installation</h3><p>Two of us carry it in, set it up and take the packaging away.</p><span class="cap">Week 5</span></li>
  </ol>
  <span class="go">Book a home visit</span>
</div>`,
  }),

  "centre-timeline": () => ({
    css: `.k6 { background: #fbfaf7; color: #17201c; }
.k6 h2 { position: absolute; left: 0; right: 0; top: 56px; text-align: center; font: 600 48px/1 "Instrument Sans"; letter-spacing: -.03em; }
.k6 .sb { position: absolute; left: 0; right: 0; top: 118px; text-align: center; font-size: 18px; color: #5f6b65; }
.k6 .ax { position: absolute; left: 719px; top: 190px; width: 2px; height: 670px; background: #e1e4de; }
.k6 .ax i { position: absolute; left: 0; top: 0; width: 2px; height: 330px; background: #1f6f5c; }
.k6 .dt { position: absolute; left: 720px; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; display: grid; place-items: center; font-weight: 600; font-size: 15px; background: #fbfaf7; border: 2px solid #c7cdc6; color: #8a948e; }
.k6 .dt.on { background: #1f6f5c; border-color: #1f6f5c; color: #fff; }
.k6 .tx { position: absolute; width: 400px; }
.k6 .tx.l { right: 790px; text-align: right; } .k6 .tx.r { left: 790px; }
.k6 .tx h3 { font: 600 26px/1.15 "Instrument Sans"; letter-spacing: -.015em; }
.k6 .tx p { margin-top: 8px; font-size: 16px; line-height: 1.5; color: #5f6b65; }
.k6 .tx .cap { display: block; margin-top: 10px; color: #1f6f5c; }
.k6 .ui { position: absolute; width: 400px; padding: 20px 22px; border-radius: 14px; background: #fff; box-shadow: 0 1px 0 #e6e8e3, 0 12px 30px -16px rgba(23, 32, 28, .25); font-size: 14px; }
.k6 .ui.l { right: 790px; } .k6 .ui.r { left: 790px; }
.k6 .ui .fl { display: flex; justify-content: space-between; padding: 10px 12px; border: 1px solid #e1e4de; border-radius: 8px; margin-top: 8px; } .k6 .ui .fl span { color: #8a948e; }
.k6 .ui .bt { margin-top: 12px; height: 40px; border-radius: 8px; background: #17201c; color: #fff; display: grid; place-items: center; font-weight: 600; }
.k6 .ui .ok { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: #e1f1ea; color: #1f6f5c; font-weight: 600; font-size: 12px; }
.k6 .ui .big { font: 600 34px/1 "Instrument Sans"; letter-spacing: -.02em; margin-top: 10px; }
.k6 .ui .bars { display: flex; align-items: flex-end; gap: 6px; height: 46px; margin-top: 14px; } .k6 .ui .bars i { flex: 1; background: #cfe5dc; border-radius: 3px; } .k6 .ui .bars i:last-child { background: #1f6f5c; }`,
    html: `<div class="stage k6"><h2>Get paid in three steps</h2><p class="sb">About ten minutes to set up, then two working days to your first payout.</p>
  <div class="ax" aria-hidden="true"><i></i></div>
  <span class="dt on" style="top:262px">1</span><span class="dt on" style="top:492px">2</span><span class="dt" style="top:722px">3</span>
  <ol>
  <li class="tx l" style="top:226px"><h3>Create your account</h3><p>Your name, your CNIC and a phone number. No card needed.</p><span class="cap">2 minutes</span></li>
  <li class="tx r" style="top:456px"><h3>Connect your bank</h3><p>Add the account you want paid into. We check it with a Rs 1 test deposit.</p><span class="cap">5 minutes</span></li>
  <li class="tx l" style="top:686px"><h3>Send an invoice, get paid</h3><p>Clients pay by card or bank transfer; the money lands in two working days.</p><span class="cap">2 days</span></li>
  </ol>
  <div class="ui r" style="top:196px" aria-hidden="true"><b>Create your account</b><div class="fl">Sana Iqbal<span>Full name</span></div><div class="fl">0300 123 4567<span>Phone</span></div><div class="bt">Continue</div></div>
  <div class="ui l" style="top:440px" aria-hidden="true"><b>Payout account</b><div class="fl">PK36 •••• •••• 4471<span>IBAN</span></div><p style="margin-top:12px"><span class="ok">${tick("#1f6f5c", 12)} Verified with Rs 1</span></p></div>
  <div class="ui r" style="top:650px" aria-hidden="true"><b>Payout sent · Tue 14 Oct</b><p class="big tn">Rs 184,500</p><div class="bars"><i style="height:40%"></i><i style="height:55%"></i><i style="height:35%"></i><i style="height:70%"></i><i style="height:60%"></i><i style="height:100%"></i></div></div>
</div>`,
  }),

  "arc-steps": () => ({
    css: `.k7 { background: #f3e9e2; color: #2a1f1b; }
.k7 .hd { position: absolute; left: 96px; top: 300px; width: 470px; }
.k7 h2 { font: 400 60px/1 "Instrument Serif"; }
.k7 .hd p { margin-top: 18px; font-size: 18px; line-height: 1.5; color: #7a6359; }
.k7 .go { display: inline-flex; align-items: center; gap: 10px; margin-top: 32px; height: 52px; padding: 0 26px; border-radius: 999px; background: #2a1f1b; color: #f3e9e2; font-weight: 600; }
.k7 .ci { position: absolute; left: 630px; top: 260px; width: 380px; height: 380px; border-radius: 50%; object-fit: cover; object-position: 40% 30%; }
.k7 .arc { position: absolute; inset: 0; }
.k7 .pt { position: absolute; width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 50%; background: #a4583f; color: #fff; display: grid; place-items: center; font-weight: 600; font-size: 14px; box-shadow: 0 0 0 6px #f3e9e2; }
.k7 .st { position: absolute; width: 290px; }
.k7 .st h3 { font: 400 26px/1.1 "Instrument Serif"; }
.k7 .st p { margin-top: 6px; font-size: 15px; line-height: 1.45; color: #7a6359; }
.k7 .st .cap { display: block; margin-top: 8px; color: #a4583f; }`,
    html: `<div class="stage k7"><div class="hd"><h2>Your facial, in three steps</h2><p>About 75 minutes, start to finish, at our Gulberg studio.</p><span class="go">Book a facial</span></div>
  ${img("facial", "ci", 800, "&h=800", "A woman lying back with a clay mask being brushed on")}
  <svg class="arc" viewBox="0 0 1440 900" aria-hidden="true"><path d="M820 180 A 270 270 0 0 1 820 720" fill="none" stroke="#c9a99a" stroke-width="1.5"/></svg>
  <span class="pt" style="left:955px;top:216px">1</span><span class="pt" style="left:1090px;top:450px">2</span><span class="pt" style="left:955px;top:684px">3</span>
  <ol>
  <li class="st" style="left:992px;top:186px"><h3>Skin consultation</h3><p>We look under a lamp and ask what your skin has been doing lately.</p><span class="cap">15 min</span></li>
  <li class="st" style="left:1126px;top:420px;width:260px"><h3>Cleanse &amp; treat</h3><p>An enzyme peel and a mask chosen for your skin.</p><span class="cap">45 min</span></li>
  <li class="st" style="left:992px;top:654px"><h3>Your routine</h3><p>A written morning and night routine to take home.</p><span class="cap">15 min</span></li>
  </ol>
</div>`,
  }),

  // ---------------- product ----------------
  "list-and-visual": () => ({
    css: `.k8 { background: #f7f6f2; color: #16181a; }
.k8 h2 { position: absolute; left: 96px; top: 86px; width: 520px; font: 600 44px/1.05 "Instrument Sans"; letter-spacing: -.03em; }
.k8 ol { position: absolute; left: 96px; top: 290px; width: 500px; }
.k8 li { position: relative; padding: 18px 0 18px 26px; border-top: 1px solid #e2e0d9; color: #8d8b84; }
.k8 li::before { content: ""; position: absolute; left: 0; top: 18px; bottom: 18px; width: 3px; border-radius: 2px; background: transparent; }
.k8 li.on { color: #16181a; } .k8 li.on::before { background: #2d6a4f; }
.k8 li h3 { display: flex; gap: 14px; font: 500 21px/1.2 "Instrument Sans"; } .k8 li h3 span { font: 500 13px/1.9 "JetBrains Mono"; }
.k8 li p { margin-top: 8px; font-size: 16px; line-height: 1.5; color: #5d5f5b; } .k8 li .cap { display: block; margin-top: 10px; color: #2d6a4f; }
.k8 .hint { position: absolute; left: 96px; bottom: 72px; color: #a3a19a; }
.k8 .pn { position: absolute; left: 680px; right: 64px; top: 64px; bottom: 64px; border-radius: 18px; background: #dfe9e0; }
.k8 .sc { position: absolute; left: 56px; right: 56px; top: 64px; bottom: 64px; border-radius: 12px; background: #fff; box-shadow: 0 18px 40px -20px rgba(22, 24, 26, .35); padding: 26px 28px; font-size: 14px; }
.k8 .sc .tp { display: flex; justify-content: space-between; align-items: center; } .k8 .sc .tp b { font-size: 18px; }
.k8 .bn { margin-top: 16px; padding: 12px 14px; border-radius: 8px; background: #eef6f0; color: #2d6a4f; display: flex; gap: 8px; align-items: center; font-weight: 500; }
.k8 table { width: 100%; margin-top: 14px; border-collapse: collapse; } .k8 th { text-align: left; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #8d8b84; padding: 8px 0; border-bottom: 1px solid #e8e6df; }
.k8 td { padding: 11px 0; border-bottom: 1px solid #f0eee8; } .k8 td:last-child { text-align: right; } .k8 .wr { color: #b5521f; font-weight: 500; }`,
    html: `<div class="stage k8"><h2>From sign-up to your first payroll, without the paperwork</h2>
  <ol>
    <li><h3><span>01</span>Create your company account</h3></li>
    <li class="on"><h3><span>02</span>Add your team in one go</h3><p>Drop in the spreadsheet you already keep. We match CNICs and bank details and flag what's missing.</p><span class="cap">About 5 minutes for 40 people</span></li>
    <li><h3><span>03</span>Approve the month's payroll</h3></li>
    <li><h3><span>04</span>Everyone is paid on the 1st</h3></li>
  </ol>
  <p class="hint cap">Scroll: the screen follows the step</p>
  <div class="pn" aria-hidden="true"><div class="sc"><div class="tp"><b>Import your team</b><span class="cap" style="color:#8d8b84">tankha-team.xlsx</span></div>
    <div class="bn">${tick("#2d6a4f", 14)} 38 of 40 matched · 2 need a CNIC</div>
    <table><tr><th>Name</th><th>CNIC</th><th>Salary</th><th></th></tr>
    <tr><td>Hamza Tariq</td><td class="tn">35202-•••••-1</td><td class="tn">Rs 145,000</td><td>${tick("#2d6a4f", 14)}</td></tr>
    <tr><td>Mehwish Ali</td><td class="tn">35201-•••••-4</td><td class="tn">Rs 98,000</td><td>${tick("#2d6a4f", 14)}</td></tr>
    <tr><td>Usman Ghani</td><td class="wr">Missing</td><td class="tn">Rs 72,500</td><td class="wr">Add</td></tr>
    <tr><td>Rabia Khan</td><td class="tn">61101-•••••-8</td><td class="tn">Rs 210,000</td><td>${tick("#2d6a4f", 14)}</td></tr>
    <tr><td>Faisal Javed</td><td class="tn">35202-•••••-3</td><td class="tn">Rs 66,000</td><td>${tick("#2d6a4f", 14)}</td></tr>
    <tr><td>Zainab Raza</td><td class="wr">Missing</td><td class="tn">Rs 88,000</td><td class="wr">Add</td></tr>
    <tr><td>Ali Haider</td><td class="tn">37405-•••••-2</td><td class="tn">Rs 120,000</td><td>${tick("#2d6a4f", 14)}</td></tr></table>
  </div></div>
</div>`,
  }),

  "screen-cards": () => ({
    css: `.k9 { background: #f3f4f6; color: #121826; }
.k9 .hd { position: absolute; left: 96px; right: 96px; top: 84px; display: flex; justify-content: space-between; align-items: flex-end; }
.k9 h2 { font: 600 54px/1 "Instrument Sans"; letter-spacing: -.035em; }
.k9 .hd p { width: 360px; font-size: 17px; line-height: 1.5; color: #5b6475; }
.k9 ol { position: absolute; left: 96px; right: 96px; top: 230px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.k9 li { background: #fff; border-radius: 16px; padding: 14px 14px 26px; }
.k9 .pn { height: 390px; border-radius: 10px; display: grid; place-items: center; }
.k9 .ui { width: 270px; padding: 18px; border-radius: 10px; background: #fff; box-shadow: 0 14px 30px -16px rgba(18, 24, 38, .35); font-size: 13px; }
.k9 .ui .fl { display: flex; justify-content: space-between; padding: 9px 11px; border: 1px solid #e3e6ec; border-radius: 7px; margin-top: 8px; } .k9 .ui .fl span { color: #8b93a3; }
.k9 .ui .bt { margin-top: 12px; height: 36px; border-radius: 7px; background: #121826; color: #fff; display: grid; place-items: center; font-weight: 600; }
.k9 .ui .bg2 { font: 600 30px/1 "Instrument Sans"; letter-spacing: -.02em; margin-top: 10px; }
.k9 .ui .op { display: flex; align-items: center; gap: 8px; padding: 9px 11px; border: 1px solid #e3e6ec; border-radius: 7px; margin-top: 8px; } .k9 .ui .op.on { border-color: #121826; box-shadow: inset 0 0 0 1px #121826; }
.k9 .ui .op i { width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid #8b93a3; } .k9 .ui .op.on i { border: 4px solid #121826; }
.k9 .tx { padding: 22px 12px 0; } .k9 .tx .cap { color: #5b6475; }
.k9 .tx h3 { margin-top: 10px; font: 600 23px/1.15 "Instrument Sans"; letter-spacing: -.015em; }
.k9 .tx p { margin-top: 8px; font-size: 15px; line-height: 1.5; color: #5b6475; }`,
    html: `<div class="stage k9"><div class="hd"><h2>Start investing in three steps</h2><p>Most people place their first order the same afternoon they sign up.</p></div>
  <ol>
    <li><div class="pn" style="background:#e3ebfb"><div class="ui" aria-hidden="true"><b>Verify it's you</b><div class="fl tn">35202-•••••••-3<span>CNIC</span></div><div class="fl tn">0321 ••• 4410<span>Phone</span></div><div class="bt">Send code</div></div></div><div class="tx"><span class="cap">Step 1 · 4 min</span><h3>Open your account</h3><p>Your CNIC and a selfie. We confirm it while you wait.</p></div></li>
    <li><div class="pn" style="background:#e2f2e7"><div class="ui" aria-hidden="true"><b>Add money</b><p class="bg2 tn">Rs 25,000</p><div class="op on"><i></i>Bank transfer · instant</div><div class="op"><i></i>Debit card · 1.5% fee</div></div></div><div class="tx"><span class="cap">Step 2 · 2 min</span><h3>Fund your wallet</h3><p>Transfer from any Pakistani bank. It shows up in seconds.</p></div></li>
    <li><div class="pn" style="background:#fbeedd"><div class="ui" aria-hidden="true"><b>Buy · limit order</b><svg viewBox="0 0 240 50" width="100%" height="50" style="margin-top:10px"><path d="M0 40 L30 34 L60 38 L90 24 L120 28 L150 16 L180 20 L210 8 L240 12" fill="none" stroke="#c46a17" stroke-width="2"/></svg><div class="fl tn">Rs 212.50<span>Price</span></div><div class="fl tn">40<span>Shares</span></div><div class="bt">Place order · Rs 8,500</div></div></div><div class="tx"><span class="cap">Step 3 · 1 min</span><h3>Place your first order</h3><p>Pick a price and a quantity. It fills when the market gets there.</p></div></li>
  </ol>
</div>`,
  }),

  "changing-object": () => ({
    css: `.k10 { background: #13211c; color: #efe9dc; text-align: center; }
.k10 h2 { position: absolute; left: 0; right: 0; top: 64px; font: 400 58px/1 "Instrument Serif"; }
.k10 .sb { position: absolute; left: 0; right: 0; top: 136px; font-size: 18px; color: #a9b5ad; }
.k10 .cd { position: absolute; top: 236px; width: 340px; height: 500px; border-radius: 14px; background: #1c2f28; border: 1px solid rgba(239, 233, 220, .14); text-align: left; overflow: hidden; }
.k10 .cd .no { position: absolute; left: 22px; top: 20px; color: #a9b5ad; }
.k10 .cd .ob { height: 320px; display: grid; place-items: center; }
.k10 .cd .ob.pp { background: #ece4d3; }
.k10 .cd .tx { padding: 22px 24px 0; }
.k10 .cd h3 { font: 400 28px/1.05 "Instrument Serif"; }
.k10 .cd p { margin-top: 8px; font-size: 15px; line-height: 1.45; color: #b7c2ba; }
.k10 .cd .cap { display: block; margin-top: 10px; color: #d9b36a; }`,
    html: `<div class="stage k10"><h2>Your ring, from sketch to your finger</h2><p class="sb">Three steps, about four weeks, made at our workshop in Anarkali.</p>
  <ol>
    <li class="cd" style="left:214px;transform:rotate(-4deg)"><div class="ob pp">${ring("sketch", 230)}</div><span class="no cap" style="color:#6b6255">01</span><div class="tx"><h3>Sketch &amp; approve</h3><p>We draw it with you at the studio, then send two versions to choose from.</p><span class="cap">Week 1</span></div></li>
    <li class="cd" style="left:550px;top:212px"><div class="ob">${ring("wax", 230)}</div><span class="no cap">02</span><div class="tx"><h3>Carved, cast and set</h3><p>A wax model you can hold, cast in 18k gold, the stone set by hand.</p><span class="cap">Weeks 2–3</span></div></li>
    <li class="cd" style="left:886px;transform:rotate(4deg)"><div class="ob">${ring("gold", 230)}</div><span class="no cap">03</span><div class="tx"><h3>Fitted &amp; delivered</h3><p>Sized on your finger, polished, boxed, and insured on the way home.</p><span class="cap">Week 4</span></div></li>
  </ol>
</div>`,
  }),

  "terminal-run": () => ({
    css: `.k11 { background: #111418; color: #e6e8eb; }
.k11 h2 { position: absolute; left: 96px; top: 76px; font: 600 50px/1 "Instrument Sans"; letter-spacing: -.035em; }
.k11 .sb { position: absolute; left: 96px; top: 140px; font-size: 18px; color: #8e96a3; }
.k11 .tm { position: absolute; left: 96px; top: 222px; width: 800px; height: 560px; border-radius: 12px; background: #0a0c0f; border: 1px solid #262b33; overflow: hidden; }
.k11 .tb { height: 42px; display: flex; align-items: center; gap: 8px; padding: 0 16px; border-bottom: 1px solid #1c2027; color: #6b7380; font: 400 13px/1 "JetBrains Mono"; }
.k11 .tb i { width: 11px; height: 11px; border-radius: 50%; background: #2b3039; } .k11 .tb span { margin-left: 12px; }
.k11 .bdy { padding: 34px 30px; }
.k11 .blk { position: relative; height: 150px; padding-left: 44px; }
.k11 .blk pre { margin: 0; font: 400 18px/1.75 "JetBrains Mono"; white-space: pre; }
.k11 .gn { position: absolute; left: 0; top: 0; font: 400 18px/1.75 "JetBrains Mono"; color: #f0a35e; }
.k11 .pr { color: #6b7380; } .k11 .dm { color: #6b7380; } .k11 .ok { color: #7bd88f; } .k11 .ln { color: #7aa2f7; }
.k11 .nt { position: absolute; left: 960px; width: 380px; }
.k11 .nt .cap { color: #f0a35e; } .k11 .nt h3 { margin-top: 8px; font: 600 22px/1.2 "Instrument Sans"; }
.k11 .nt p { margin-top: 6px; font-size: 16px; line-height: 1.5; color: #8e96a3; }`,
    html: `<div class="stage k11"><h2>From zero to deployed in about a minute.</h2><p class="sb">Three commands. Works with any repo that has a Dockerfile.</p>
  <div class="tm"><div class="tb" aria-hidden="true"><i></i><i></i><i></i><span>~/shop — zsh</span></div>
  <div class="bdy">
    <div class="blk"><span class="gn">1</span><pre><code><span class="pr">$</span> npm i -g pipeyard
<span class="dm">added 1 package in 3s</span></code></pre></div>
    <div class="blk"><span class="gn">2</span><pre><code><span class="pr">$</span> pipeyard init
<span class="ok">✓</span> found Dockerfile
<span class="ok">✓</span> linked repo <span class="ln">noor/shop</span></code></pre></div>
    <div class="blk"><span class="gn">3</span><pre><code><span class="pr">$</span> pipeyard deploy
<span class="dm">building image · pushing · starting 2 machines</span>
<span class="ok">✓ live in 41s</span>  <span class="ln">https://shop.pipeyard.app</span></code></pre></div>
  </div></div>
  <ol>
  <li class="nt" style="top:296px"><span class="cap">01</span><h3>Install the CLI</h3><p>One global package, no daemon to run.</p></li>
  <li class="nt" style="top:446px"><span class="cap">02</span><h3>Link the repo</h3><p>It reads your Dockerfile and asks for nothing else.</p></li>
  <li class="nt" style="top:596px"><span class="cap">03</span><h3>Ship it</h3><p>After this, every push to main deploys again.</p></li>
  </ol>
</div>`,
  }),

  // ---------------- time ----------------
  "day-schedule": () => ({
    css: `.k12 { background: #1c1714; color: #f1e8dc; }
.k12 .hd { position: absolute; left: 96px; right: 96px; top: 66px; display: flex; justify-content: space-between; align-items: flex-end; }
.k12 h2 { font: 400 60px/1 "Instrument Serif"; }
.k12 .hd p { width: 380px; font-size: 17px; line-height: 1.5; color: #b3a596; text-align: right; }
.k12 ol { position: absolute; left: 96px; right: 96px; top: 196px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
.k12 .t { font: 300 80px/1 "Instrument Sans"; letter-spacing: -.04em; font-variant-numeric: tabular-nums; } .k12 .t small { font-size: 18px; letter-spacing: .02em; margin-left: 6px; color: #b3a596; }
.k12 .rl { position: absolute; left: 96px; right: 96px; top: 300px; height: 1px; background: rgba(241, 232, 220, .3); }
.k12 .rl i { position: absolute; top: -6px; width: 1px; height: 13px; background: rgba(241, 232, 220, .5); }
.k12 .rl b { position: absolute; top: -7px; width: 15px; height: 15px; margin-left: -7px; border-radius: 50%; background: #e8a25c; box-shadow: 0 0 0 5px rgba(232, 162, 92, .25); }
.k12 h3 { margin-top: 44px; font: 600 20px/1.2 "Instrument Sans"; }
.k12 li p { margin-top: 8px; font-size: 15px; line-height: 1.5; color: #b3a596; min-height: 68px; }
.k12 .im { margin-top: 18px; width: 100%; height: 300px; object-fit: cover; border-radius: 4px; }
.k12 .nt { margin-top: 18px; height: 300px; border-radius: 4px; background: #2a221d; display: flex; align-items: flex-end; padding: 24px; font: 400 26px/1.15 "Instrument Serif"; color: #e8d6c0; }`,
    html: `<div class="stage k12"><div class="hd"><h2>Ten hours with you on the day</h2><p>A typical Lahore wedding day: what we shoot, and when.</p></div>
  <div class="rl" aria-hidden="true"><i style="left:0"></i><i style="left:25.6%"></i><i style="left:51.2%"></i><i style="left:76.8%"></i><b style="left:25.6%"></b></div>
  <ol>
    <li><time class="t" datetime="14:00">2:00<small>pm</small></time><h3>Getting ready</h3><p>The details, the dupatta, and your family crowding the room.</p>${img("veil", "im", 600, "&h=600", "A bride's embroidered veil, close up")}</li>
    <li><time class="t" datetime="16:30">4:30<small>pm</small></time><h3>Portraits, just you two</h3><p>Forty minutes in the garden before the guests arrive.</p>${img("bride", "im", 600, "&h=600", "A bride in red holding her dupatta")}</li>
    <li><time class="t" datetime="19:00">7:00<small>pm</small></time><h3>Baraat &amp; dinner</h3><p>The entry, the stage and the tables, shot as it happens.</p>${img("dining", "im", 600, "&h=600", "Candlelit tables laid for dinner")}</li>
    <li><time class="t" datetime="23:30">11:30<small>pm</small></time><h3>Rukhsati</h3><p>The goodbye, shot quietly from a distance.</p><p class="nt">No flash and no stage lights. We stay at the back.</p></li>
  </ol>
</div>`,
  }),

  "week-gantt": () => ({
    css: `.k13 { background: #d6f25c; color: #121212; }
.k13 .hd { position: absolute; left: 96px; right: 96px; top: 70px; display: flex; justify-content: space-between; align-items: flex-end; }
.k13 h2 { font: 600 66px/.96 "Instrument Sans"; letter-spacing: -.045em; }
.k13 .hd p { color: #3b4a10; }
.k13 .ch { position: absolute; left: 96px; right: 96px; top: 230px; height: 470px; }
.k13 .wk { position: absolute; left: 200px; right: 0; top: 0; bottom: 0; display: grid; grid-template-columns: repeat(8, 1fr); }
.k13 .wk span { border-left: 1px solid rgba(18, 18, 18, .16); padding: 0 0 0 10px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; color: #3b4a10; }
.k13 .rw { position: absolute; left: 0; right: 0; height: 74px; border-top: 1px solid rgba(18, 18, 18, .16); }
.k13 .rw > b { position: absolute; left: 0; top: 26px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .1em; }
.k13 .br { position: absolute; top: 16px; height: 42px; border-radius: 6px; background: #121212; color: #d6f25c; display: flex; align-items: center; padding: 0 14px; font-size: 14px; font-weight: 600; white-space: nowrap; }
.k13 .br.you { background: transparent; color: #121212; border: 2px dashed #121212; }
.k13 .ms { position: absolute; top: -10px; display: flex; align-items: center; gap: 6px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .04em; white-space: nowrap; transform: translateX(-6px); }
.k13 .ms i { width: 11px; height: 11px; background: #ff5b2e; transform: rotate(45deg); }
.k13 .ho { position: absolute; right: 0; top: -14px; bottom: -6px; width: 3px; background: #ff5b2e; }
.k13 .ho span { position: absolute; right: 10px; bottom: 0; white-space: nowrap; background: #ff5b2e; color: #fff; padding: 8px 12px; border-radius: 4px; font-weight: 600; font-size: 14px; }
.k13 .tip { position: absolute; width: 330px; padding: 16px 18px; border-radius: 10px; background: #fff; box-shadow: 0 16px 30px -14px rgba(0, 0, 0, .35); font-size: 14px; line-height: 1.45; }
.k13 .tip b { display: block; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; margin-bottom: 8px; color: #6a7a2a; }
.k13 .ft { position: absolute; left: 96px; bottom: 56px; color: #3b4a10; }`,
    html: `<div class="stage k13"><div class="hd"><h2>Your website, live in eight weeks.</h2><p class="cap">Kaarkhana · web studio, Karachi</p></div>
  <div class="ch"><div class="wk" aria-hidden="true"><span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span><span>W6</span><span>W7</span><span>W8</span></div>
    <div class="rw" style="top:36px"><b>Analyse</b><span class="br" style="left:200px;width:262px">Interviews &amp; sitemap</span><span class="ms" style="left:462px">Sitemap signed off<i></i></span></div>
    <div class="rw" style="top:110px"><b>Design</b><span class="br" style="left:331px;width:524px">Wireframes, then two design rounds</span><span class="ms" style="left:855px;top:-10px"><i></i>Designs approved</span></div>
    <div class="rw" style="top:184px"><b>Content</b><span class="br you" style="left:593px;width:393px">You: final copy &amp; photos</span></div>
    <div class="rw" style="top:258px"><b>Build</b><span class="br" style="left:724px;width:393px;outline:3px solid #fff;outline-offset:2px">Webflow build &amp; CMS</span></div>
    <div class="rw" style="top:332px;border-bottom:1px solid rgba(18,18,18,.16)"><b>Launch</b><span class="br" style="left:1117px;width:131px">Go live</span></div>
    <div class="ho" aria-hidden="true"><span>Handover · 60-min training</span></div>
    <div class="tip" style="left:600px;top:420px"><b>BUILD · WEEKS 5–7</b>You get a staging link to click through every page. We need your final copy by the end of week 5.</div>
  </div>
  <p class="ft cap">Hover a phase to see what you get at the end of it</p>
</div>`,
  }),

  "season-ribbon": () => ({
    css: `.k14 { background: #f4f1ea; color: #1f2420; }
.k14 h2 { position: absolute; left: 0; right: 0; top: 62px; text-align: center; font: 400 58px/1 "Instrument Serif"; }
.k14 .sb { position: absolute; left: 0; right: 0; top: 134px; text-align: center; color: #6c7369; }
.k14 .rb { position: absolute; left: 120px; right: 120px; top: 210px; display: grid; grid-template-columns: repeat(12, 1fr); }
.k14 .rb span { height: 86px; display: flex; flex-direction: column; justify-content: space-between; padding: 12px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; border-right: 1px solid rgba(255, 255, 255, .7); }
.k14 .rb span small { font: 400 12px/1 "Instrument Sans"; letter-spacing: 0; color: rgba(31, 36, 32, .65); }
.k14 .rb .on { outline: 2.5px solid #1f2420; outline-offset: -2px; position: relative; z-index: 1; }
.k14 .bd { position: absolute; left: 120px; right: 120px; top: 312px; height: 34px; }
.k14 .bd span { position: absolute; top: 0; height: 34px; display: flex; align-items: center; padding: 0 12px; font-size: 14px; font-weight: 600; border-left: 2px solid currentColor; white-space: nowrap; }
.k14 .dc { position: absolute; left: 280px; right: 280px; top: 400px; height: 400px; display: grid; grid-template-columns: 320px 1fr; border-radius: 16px; background: #fff; overflow: hidden; box-shadow: 0 1px 0 #e3ded3; }
.k14 .dc img { width: 100%; height: 100%; object-fit: cover; }
.k14 .dc .tx { padding: 34px 36px; }
.k14 .dc .cap { color: #b0466a; }
.k14 .dc h3 { margin-top: 12px; font: 400 32px/1.08 "Instrument Serif"; }
.k14 .dc ul { margin-top: 18px; font-size: 15px; line-height: 1.9; color: #4b5249; } .k14 .dc li::before { content: "—  "; color: #b0466a; }
.k14 .dc .go { display: inline-flex; align-items: center; margin-top: 18px; height: 46px; padding: 0 22px; border-radius: 999px; background: #1f2420; color: #fff; font-weight: 600; font-size: 15px; }`,
    html: `<div class="stage k14"><h2>The best months to come</h2><p class="sb cap">Hunza Heights guesthouse · Karimabad · 7 rooms</p>
  <div class="rb" role="group" aria-label="Months">
    ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m, i) => { const bg = [0, 1, 11].includes(i) ? "#dcdad4" : [2, 3].includes(i) ? "#f5c9d6" : i === 4 ? "#e4ead9" : i <= 8 ? "#b9dcc0" : "#f0cf8a"; const t = [0, 1, 11].includes(i) ? "−8°" : [2, 3].includes(i) ? "14°" : i === 4 ? "20°" : i <= 8 ? "27°" : "17°"; return `<span style="background:${bg}"${i === 3 ? ' class="on" aria-pressed="true"' : ""}>${m.toUpperCase()}<small>${t}</small></span>`; }).join("")}
  </div>
  <div class="bd" aria-hidden="true">
    <span style="left:0;color:#6c7369">Closed: roads snowed in</span>
    <span style="left:16.66%;color:#b0466a">Apricot blossom</span>
    <span style="left:41.66%;color:#2f7a45">High season</span>
    <span style="left:75%;color:#9a6a10">Gold</span>
  </div>
  <div class="dc" aria-live="polite">${img("ridge", "", 700, "&h=800", "Snowy peaks above a green valley")}
    <div class="tx"><p class="cap">April · apricot blossom</p><h3>Mild days, cold nights, and a pink valley for about two weeks.</h3><ul><li>Days around 14°C, nights near 5°C</li><li>Book six weeks ahead; we fill up first</li><li>Bring a warm layer for the evenings</li></ul><span class="go">Check April dates</span></div></div>
</div>`,
  }),

  // ---------------- diagram ----------------
  "flow-chart": () => ({
    css: `.k15 { background: #f6f5f1 radial-gradient(#d6d3ca 1.2px, transparent 1.3px) 0 0 / 24px 24px; color: #15171c; }
.k15 .hd { position: absolute; left: 96px; right: 96px; top: 74px; display: flex; justify-content: space-between; align-items: flex-end; }
.k15 h2 { font: 600 46px/1.02 "Instrument Sans"; letter-spacing: -.03em; max-width: 620px; }
.k15 .lg { display: flex; gap: 24px; font-size: 14px; color: #5c606b; } .k15 .lg span { display: flex; align-items: center; gap: 8px; }
.k15 .lg i { width: 28px; height: 0; border-top: 2.5px solid #3550c9; } .k15 .lg i.b { border-top: 2px dashed #9aa0ac; }
.k15 svg { position: absolute; inset: 0; }
.k15 .bx { position: absolute; width: 240px; padding: 16px 18px; border-radius: 12px; background: #fff; box-shadow: 0 1px 0 #e3e1da, 0 10px 24px -16px rgba(21, 23, 28, .3); }
.k15 .bx .cap { color: #3550c9; font-size: 11px; }
.k15 .bx h3 { margin-top: 8px; font: 600 18px/1.2 "Instrument Sans"; }
.k15 .bx p { margin-top: 6px; font-size: 14px; line-height: 1.45; color: #5c606b; }
.k15 .bx .wh { display: inline-flex; margin-top: 10px; padding: 4px 9px; border-radius: 999px; background: #eef0f7; font-size: 12px; font-weight: 600; color: #3a3f4b; }
.k15 .bx.alt .cap { color: #8a8f9a; }
.k15 .dm { position: absolute; width: 128px; height: 128px; display: grid; place-items: center; }
.k15 .dm::before { content: ""; position: absolute; inset: 18px; background: #fff; border: 2px solid #3550c9; transform: rotate(45deg); border-radius: 8px; }
.k15 .dm span { position: relative; font-weight: 600; font-size: 15px; }
.k15 .yn { position: absolute; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; color: #3550c9; background: #f6f5f1; padding: 2px 6px; }`,
    html: `<div class="stage k15"><div class="hd"><h2>What happens after you send the brief</h2><p class="lg"><span><i></i>The usual path</span><span><i class="b"></i>If you want changes</span></p></div>
  <svg viewBox="0 0 1440 900" aria-hidden="true" fill="none">
    <path d="M336 352 H 368 V 432 H 400" stroke="#3550c9" stroke-width="2.5"/><path d="M640 432 H 700" stroke="#3550c9" stroke-width="2.5"/><path d="M828 432 H 900 V 512 H 960" stroke="#3550c9" stroke-width="2.5"/>
    <path d="M764 496 V 640" stroke="#9aa0ac" stroke-width="2" stroke-dasharray="6 6"/><path d="M640 706 H 520 V 500" stroke="#9aa0ac" stroke-width="2" stroke-dasharray="6 6"/>
    <path d="M392 426l8 6-8 6M952 506l8 6-8 6" stroke="#3550c9" stroke-width="2.5"/><path d="M692 426l8 6-8 6" stroke="#3550c9" stroke-width="2.5"/><path d="M758 632l6 8 6-8M514 508l6-8 6 8" stroke="#9aa0ac" stroke-width="2"/>
  </svg>
  <ol>
    <li class="bx" style="left:96px;top:286px"><span class="cap">Trigger</span><h3>Your brief comes in</h3><p>Six questions about the deal and the people in it.</p><span class="wh">You · 10 min</span></li>
    <li class="bx" style="left:400px;top:366px"><span class="cap">Step</span><h3>A lawyer drafts it</h3><p>A first draft in plain English, in your inbox.</p><span class="wh">Us · 2 working days</span></li>
    <li class="dm" style="left:700px;top:368px"><span>Approved?</span></li>
    <li class="bx" style="left:960px;top:446px"><span class="cap">Step</span><h3>Signed &amp; filed</h3><p>E-signed by both sides and saved in your vault.</p><span class="wh">Us · same day</span></li>
    <li class="bx alt" style="left:640px;top:640px"><span class="cap">If needed</span><h3>Changes</h3><p>Comment right in the draft; usually back in a day.</p><span class="wh">Us · 1 day</span></li>
  </ol>
  <span class="yn" style="left:846px;top:410px">YES</span><span class="yn" style="left:776px;top:560px">NO</span>
</div>`,
  }),

  "blueprint-callouts": () => ({
    css: `.k16 { background: #1b3a69; color: #e8eef8; background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); background-size: 40px 40px; }
.k16 h2 { position: absolute; left: 96px; top: 92px; width: 430px; font: 400 52px/1 "Instrument Serif"; }
.k16 ol { position: absolute; left: 96px; top: 262px; width: 440px; }
.k16 li { display: grid; grid-template-columns: 42px 1fr; gap: 14px; padding: 16px 14px; border-radius: 10px; }
.k16 li.on { background: rgba(255, 255, 255, .08); }
.k16 .tg { width: 30px; height: 30px; border-radius: 50%; background: #ff8a3d; color: #1b3a69; display: grid; place-items: center; font-weight: 700; font-size: 14px; }
.k16 h3 { font: 600 19px/1.2 "Instrument Sans"; } .k16 li p { margin-top: 4px; font-size: 15px; line-height: 1.45; color: #b6c4dc; } .k16 li .cap { display: block; margin-top: 6px; color: #ff8a3d; }
.k16 svg { position: absolute; left: 600px; top: 90px; }
.k16 .pin { position: absolute; width: 32px; height: 32px; margin: -16px 0 0 -16px; border-radius: 50%; background: #ff8a3d; color: #1b3a69; display: grid; place-items: center; font-weight: 700; font-size: 14px; box-shadow: 0 0 0 5px rgba(255, 138, 61, .25); }
.k16 .tb { position: absolute; right: 64px; bottom: 48px; border: 1px solid rgba(232, 238, 248, .5); display: grid; grid-template-columns: auto auto; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; }
.k16 .tb span { padding: 9px 12px; border: 1px solid rgba(232, 238, 248, .25); }`,
    html: `<div class="stage k16"><h2>From survey to keys, part by part</h2>
  <ol>
    <li><span class="tg">1</span><div><h3>Survey &amp; soil test</h3><p>We map the plot and test the ground before drawing a line.</p><span class="cap">Week 1</span></div></li>
    <li class="on"><span class="tg">2</span><div><h3>Foundation &amp; frame</h3><p>Raft foundation and an RCC frame, checked by our engineer each pour.</p><span class="cap">Weeks 2–8</span></div></li>
    <li><span class="tg">3</span><div><h3>Roof, walls &amp; glazing</h3><p>Insulated roof slab, double-glazed windows on the south side.</p><span class="cap">Weeks 9–16</span></div></li>
    <li><span class="tg">4</span><div><h3>Finishes &amp; handover</h3><p>Floors, joinery and a snag list we close before you move in.</p><span class="cap">Weeks 17–20</span></div></li>
  </ol>
  <svg viewBox="0 0 760 700" width="760" height="700" fill="none" stroke="#e8eef8" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
    <path d="M20 600 H 740" stroke-width="2.5"/>
    <path d="M40 620 H 720 M60 640 H 700 M80 660 H 680" stroke-dasharray="4 8" opacity=".5"/>
    <path d="M120 600 V 560 H 640 V 600" fill="rgba(255,138,61,.22)" stroke="#ff8a3d" stroke-width="2.5"/>
    <path d="M140 560 V 300 M620 560 V 300 M140 430 H 620 M140 300 H 620" fill="none" stroke="#ff8a3d" stroke-width="2.5"/>
    <path d="M140 430 H 620" />
    <path d="M100 300 L 380 120 L 660 300" />
    <path d="M110 300 L 380 128 L 650 300" opacity=".5"/>
    <path d="M200 340 H 300 V 410 H 200 Z M200 470 H 300 V 540 H 200 Z M460 340 H 580 V 410 H 460 Z" />
    <path d="M220 340 V 410 M280 340 V 410 M480 340 V 410 M560 340 V 410" opacity=".5"/>
    <path d="M440 560 V 470 H 520 V 560" />
    <path d="M360 560 L 420 430 M372 560 L 432 430" opacity=".6"/>
    <path d="M140 300 V 300" />
  </svg>
  <span class="pin" style="left:690px;top:668px">1</span><span class="pin" style="left:760px;top:520px">2</span><span class="pin" style="left:1000px;top:225px">3</span><span class="pin" style="left:1110px;top:610px">4</span>
  <div class="tb" aria-hidden="true"><span>MITTI ARCHITECTS</span><span>HOUSE 14, DHA</span><span>SECTION A–A</span><span>1:50</span></div>
</div>`,
  }),

  "system-map": () => ({
    css: `.k17 { background: #f7f5ef; color: #1c1f17; }
.k17 h2 { position: absolute; left: 0; right: 0; top: 64px; text-align: center; font: 600 48px/1 "Instrument Sans"; letter-spacing: -.03em; }
.k17 .sb { position: absolute; left: 0; right: 0; top: 126px; text-align: center; font-size: 17px; color: #65695e; }
.k17 svg { position: absolute; inset: 0; }
.k17 .pt { position: absolute; top: 300px; width: 270px; height: 160px; border-radius: 14px; background: #fff; box-shadow: 0 1px 0 #e5e1d6; padding: 20px 22px; display: flex; flex-direction: column; justify-content: space-between; }
.k17 .pt.me { background: #1c1f17; color: #f7f5ef; }
.k17 .pt .cap { color: #7f8576; } .k17 .pt.me .cap { color: #c9d98f; }
.k17 .pt b { font: 600 26px/1 "Instrument Sans"; letter-spacing: -.02em; }
.k17 .pt p { font-size: 14px; line-height: 1.4; color: #65695e; } .k17 .pt.me p { color: #c7c9bf; }
.k17 .pt img { position: absolute; right: 18px; top: 18px; width: 64px; height: 64px; border-radius: 10px; object-fit: cover; }
.k17 .al { position: absolute; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; white-space: nowrap; }
.k17 .al i, .k17 .ky i { width: 26px; height: 26px; border-radius: 50%; background: #5d7a1f; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 13px; flex: none; }
.k17 .ky { position: absolute; left: 120px; right: 120px; top: 640px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; border-top: 1px solid #ddd8cb; padding-top: 26px; }
.k17 .ky li { display: grid; grid-template-columns: 26px 1fr; gap: 12px; }
.k17 .ky .cap { color: #5d7a1f; } .k17 .ky p { margin-top: 6px; font-size: 15px; line-height: 1.45; color: #4b4f45; }`,
    html: `<div class="stage k17"><h2>Where your money goes, step by step</h2><p class="sb">One six-month crop cycle with Zameen. Your money sits in one field you can visit.</p>
  <svg viewBox="0 0 1440 900" aria-hidden="true" fill="none" stroke="#5d7a1f" stroke-width="2.2">
    <path d="M390 340 C 470 290 520 290 580 340"/><path d="M570 330l12 10-15 4"/>
    <path d="M860 340 C 940 290 990 290 1050 340"/><path d="M1040 330l12 10-15 4"/>
    <path d="M1185 460 C 1185 560 1000 560 860 470" stroke-dasharray="7 7"/><path d="M872 466l-14 2 8 12"/>
    <path d="M590 470 C 470 560 330 560 255 470" stroke-dasharray="7 7"/><path d="M268 468l-14-2 2 14"/>
  </svg>
  <div class="pt me" style="left:120px"><span class="cap">You</span><b>Rs 40,000</b><p>Funds one acre of wheat for one season.</p></div>
  <div class="pt" style="left:585px"><span class="cap">Zameen</span><b>The platform</b><p>Buys inputs, checks the field, sells the crop.</p></div>
  <div class="pt" style="left:1055px;padding-right:96px">${img("wheat", "", 200, "&h=200")}<span class="cap">The farmer</span><b>Ghulam Rasool</b><p>Okara district · 11 acres</p></div>
  <span class="al" style="left:400px;top:262px"><i>1</i>Rs 40,000</span><span class="al" style="left:860px;top:262px"><i>2</i>Seed, fertiliser, tractor hire</span>
  <span class="al" style="left:930px;top:560px"><i>3</i>Harvest sold</span><span class="al" style="left:330px;top:560px"><i>4</i>Rs 43,600 back</span>
  <ol class="ky">
    <li><i>1</i><div><span class="cap">Day 1</span><p>You fund one acre. The money is held until sowing.</p></div></li>
    <li><i>2</i><div><span class="cap">Week 1</span><p>We buy the seed and fertiliser and pay for the tractor.</p></div></li>
    <li><i>3</i><div><span class="cap">Month 5</span><p>Ghulam harvests; we sell at the Okara grain market.</p></div></li>
    <li><i>4</i><div><span class="cap">Month 6</span><p>Your Rs 40,000 back plus 9%, to your bank account.</p></div></li>
  </ol>
</div>`,
  }),

  // ---------------- picture ----------------
  "photo-columns": () => ({
    css: `.k18 { background: #f3efe8; color: #221e19; }
.k18 .hd { position: absolute; left: 96px; right: 96px; top: 68px; display: flex; justify-content: space-between; align-items: flex-end; }
.k18 h2 { font: 400 56px/1 "Instrument Serif"; }
.k18 .hd .cap { color: #7a6f62; }
.k18 ol { position: absolute; left: 96px; right: 96px; top: 182px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.k18 .fr { position: relative; height: 440px; border-radius: 4px; overflow: hidden; }
.k18 .fr img { width: 100%; height: 100%; object-fit: cover; }
.k18 .fr b { position: absolute; left: 18px; top: 14px; font: 400 44px/1 "Instrument Serif"; color: #fff; text-shadow: 0 1px 14px rgba(0, 0, 0, .35); }
.k18 .cap.d { display: block; margin-top: 18px; color: #9a5b2d; }
.k18 h3 { margin-top: 8px; font: 600 20px/1.2 "Instrument Sans"; }
.k18 li p { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #6b6156; }`,
    html: `<div class="stage k18"><div class="hd"><h2>Your trip, from Islamabad to Hunza</h2><p class="cap">6 days · 5 nights · up to 6 people</p></div>
  <ol>
    <li><div class="fr">${img("map", "", 600, "&h=900", "A paper map with a camera, notebook and bag laid on it")}<b>01</b></div><span class="cap d">Two weeks before</span><h3>Plan the route with us</h3><p>A call about pace, food and who gets carsick on mountain roads.</p></li>
    <li><div class="fr">${img("ridge", "", 600, "&h=900", "Snowy peaks above a wide green valley")}<b>02</b></div><span class="cap d">Days 1–2</span><h3>Over the Babusar pass</h3><p>Eight hours in a Land Cruiser with stops at Naran and Chilas.</p></li>
    <li><div class="fr">${img("suite", "", 600, "&h=900", "A guest room with a wide bed and tall wooden windows")}<b>03</b></div><span class="cap d">Day 3</span><h3>Your room in Karimabad</h3><p>A family guesthouse with Rakaposhi out of the window.</p></li>
    <li><div class="fr">${img("lake", "", 600, "&h=900", "A turquoise mountain lake with a rowing boat")}<b>04</b></div><span class="cap d">Day 4</span><h3>A day on the water</h3><p>Boats on the lake, lunch on the shore, back by four.</p></li>
  </ol>
</div>`,
  }),

  "illustrated-chapters": () => ({
    css: `.k19 { background: #f1ebdf; color: #2a2420; }
.k19 .hd { position: absolute; left: 96px; right: 96px; top: 66px; display: flex; justify-content: space-between; align-items: flex-end; }
.k19 h2 { font: 400 54px/1 "Instrument Serif"; max-width: 760px; }
.k19 .hd p { width: 300px; text-align: right; font-size: 16px; line-height: 1.5; color: #75695d; }
.k19 ol { position: absolute; left: 96px; right: 96px; top: 196px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.k19 li { height: 640px; border: 1.5px solid #2a2420; border-radius: 160px 160px 6px 6px; padding: 54px 26px 26px; display: flex; flex-direction: column; background: #f6f1e7; }
.k19 .dr { height: 250px; display: grid; place-items: center; }
.k19 .cap { color: #b3542e; margin-top: 18px; }
.k19 h3 { margin-top: 10px; font: 400 36px/1 "Instrument Serif"; }
.k19 li p { margin-top: 12px; font-size: 15px; line-height: 1.5; color: #5f554b; }
.k19 .sg { margin-top: auto; padding-top: 14px; border-top: 1px solid #cfc4b2; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; color: #75695d; }`,
    html: `<div class="stage k19"><div class="hd"><h2>Buying a home takes four chapters</h2><p>About ten weeks from the first viewing to the keys.</p></div>
  <ol>
    <li><div class="dr">${chapter("search", 220)}</div><span class="cap">Chapter 1</span><h3>The search</h3><p>Six to ten viewings, chosen from a list we cut down with you on a call.</p><span class="sg">WEEKS 1–3</span></li>
    <li><div class="dr">${chapter("offer", 220)}</div><span class="cap">Chapter 2</span><h3>The offer</h3><p>We negotiate, check the title at the registry and draft the agreement.</p><span class="sg">WEEKS 4–5</span></li>
    <li><div class="dr">${chapter("keys", 220)}</div><span class="cap">Chapter 3</span><h3>The handover</h3><p>Final payment, transfer at the registry office, and the keys in your hand.</p><span class="sg">WEEKS 6–9</span></li>
    <li><div class="dr">${chapter("home", 220)}</div><span class="cap">Chapter 4</span><h3>The first night</h3><p>A movers' list, a plumber and an electrician we trust, on one page.</p><span class="sg">WEEK 10</span></li>
  </ol>
</div>`,
  }),

  "pinned-notes": () => ({
    css: `.k20 { background: #2b2724; color: #f1ece4; background-image: radial-gradient(rgba(255,255,255,.035) 1px, transparent 1.2px); background-size: 7px 7px; }
.k20 h2 { position: absolute; left: 96px; top: 72px; font: 600 56px/1 "Instrument Sans"; letter-spacing: -.035em; }
.k20 .sb { position: absolute; left: 96px; top: 142px; font-size: 18px; color: #b5aca0; }
.k20 .nt { position: absolute; width: 270px; height: 290px; padding: 30px 26px 22px; color: #2b2724; display: flex; flex-direction: column; box-shadow: 0 14px 26px -12px rgba(0, 0, 0, .55); }
.k20 .nt::before { content: ""; position: absolute; left: 50%; top: -14px; width: 104px; height: 30px; margin-left: -52px; background: rgba(240, 232, 214, .55); transform: rotate(-3deg); }
.k20 .nt b { font: 700 60px/.9 "Caveat"; }
.k20 .nt p { margin-top: 10px; font: 500 29px/1.05 "Caveat"; }
.k20 .nt .cap { margin-top: auto; font-size: 11px; color: rgba(43, 39, 36, .7); }
.k20 svg { position: absolute; inset: 0; }`,
    html: `<div class="stage k20"><h2>We tidied up the messy part.</h2><p class="sb">Four steps from your notes to a published article. About a week.</p>
  <svg viewBox="0 0 1440 900" aria-hidden="true" fill="none" stroke="#e9e2d6" stroke-width="2.2" stroke-linecap="round" opacity=".75"><path d="M372 420 C 400 380 420 380 440 400"/><path d="M430 388l12 13-17 2"/><path d="M700 470 C 730 500 750 500 770 470"/><path d="M757 476l14-7 2 16"/><path d="M1030 410 C 1060 380 1080 380 1100 410"/><path d="M1086 404l15 6-12 12"/></svg>
  <ol>
    <li class="nt" style="left:96px;top:280px;background:#fff1a6;transform:rotate(-3deg)"><b>1</b><p>Send us your notes, voice memos, half a draft, anything.</p><span class="cap">You · 10 minutes</span></li>
    <li class="nt" style="left:430px;top:330px;background:#ffd2dd;transform:rotate(2.5deg)"><b>2</b><p>We write the first version and send it as a doc.</p><span class="cap">Us · 2 days</span></li>
    <li class="nt" style="left:764px;top:262px;background:#cfe6ff;transform:rotate(-2deg)"><b>3</b><p>You comment right in the doc. We fix it the same day.</p><span class="cap">You + us · up to 3 rounds</span></li>
    <li class="nt" style="left:1098px;top:320px;background:#d6f3c6;transform:rotate(3deg)"><b>4</b><p>It goes live on your blog, with a photo and a meta line.</p><span class="cap">Us · same day</span></li>
  </ol>
</div>`,
  }),

  // ---------------- status ----------------
  "status-tracker": () => ({
    css: `.k21 { background: #eef0ec; color: #17201d; }
.k21 .hd { position: absolute; left: 96px; top: 250px; width: 470px; }
.k21 h2 { font: 600 50px/1.02 "Instrument Sans"; letter-spacing: -.035em; }
.k21 .hd p { margin-top: 18px; font-size: 18px; line-height: 1.5; color: #5d6762; }
.k21 .go { display: inline-flex; align-items: center; margin-top: 30px; height: 52px; padding: 0 24px; border-radius: 999px; background: #17201d; color: #fff; font-weight: 600; }
.k21 .pn { position: absolute; left: 650px; right: 80px; top: 104px; bottom: 104px; border-radius: 18px; background: #fff; box-shadow: 0 24px 50px -30px rgba(23, 32, 29, .4); overflow: hidden; }
.k21 .pn .tp { display: flex; justify-content: space-between; padding: 22px 26px; border-bottom: 1px solid #eceeea; color: #7c8681; }
.k21 .pn .tp b { color: #17201d; font: 600 16px/1.2 "Instrument Sans"; letter-spacing: 0; text-transform: none; }
.k21 .ls { position: absolute; left: 0; top: 66px; bottom: 0; width: 290px; border-right: 1px solid #eceeea; }
.k21 .ls li { display: flex; flex-direction: column; gap: 6px; padding: 16px 26px; border-bottom: 1px solid #f2f3f0; }
.k21 .ls li b { font-size: 16px; font-weight: 600; }
.k21 .ls li.on { background: #f3f7f1; box-shadow: inset 3px 0 0 #2f7d52; }
.k21 .ch { display: inline-flex; align-items: center; gap: 6px; width: fit-content; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
.k21 .ch.d { background: #e3f2e8; color: #2f7d52; } .k21 .ch.n { background: #2f7d52; color: #fff; } .k21 .ch.x { background: transparent; color: #7c8681; box-shadow: inset 0 0 0 1px #c9cfcb; }
.k21 .ls small { font-size: 13px; color: #7c8681; }
.k21 .oc { position: absolute; left: 290px; right: 0; top: 66px; bottom: 0; padding: 30px 32px; }
.k21 .oc .cap { color: #2f7d52; } .k21 .oc h3 { margin-top: 10px; font: 600 28px/1.1 "Instrument Sans"; letter-spacing: -.02em; }
.k21 .oc .when { margin-top: 18px; font-size: 17px; } .k21 .oc .when b { font-weight: 600; }
.k21 .who { display: flex; align-items: center; gap: 12px; margin-top: 22px; padding: 14px; border-radius: 12px; background: #f5f6f3; font-size: 15px; } .k21 .who span { color: #7c8681; display: block; font-size: 13px; }
.k21 .nd { margin-top: 22px; padding: 16px; border-radius: 12px; border: 1px dashed #b9c4bd; font-size: 15px; line-height: 1.5; } .k21 .nd b { display: block; margin-bottom: 4px; }`,
    html: `<div class="stage k21"><div class="hd"><h2>You'll always know where your application is.</h2><p>The same tracker you see after you apply: every step has a date and a person's name.</p><span class="go">Check your eligibility</span></div>
  <div class="pn"><div class="tp cap"><b>Application HF-20431</b><span>House in Bahria Town, Phase 8</span></div>
    <ol class="ls">
      <li><b>Application</b><span class="ch d">${tick("#2f7d52", 12)} Done</span><small>2 March</small></li>
      <li><b>Documents</b><span class="ch d">${tick("#2f7d52", 12)} Done</span><small>4 March</small></li>
      <li class="on" aria-current="step"><b>Valuation</b><span class="ch n">In progress</span><small>Due 8 March</small></li>
      <li><b>Approval</b><span class="ch x">Next</span><small>Around 15 March</small></li>
      <li><b>Keys</b><span class="ch x">Next</span><small>End of March</small></li>
    </ol>
    <div class="oc"><span class="cap">Now · step 3 of 5</span><h3>A surveyor values the house</h3><p class="when">Visit on <b>Friday 8 March, 11:00</b>, about 45 minutes.</p>
      <div class="who">${kface("surveyor", 44)}<div><b>Bilal Ahmed</b><span>Surveyor · he'll call the day before</span></div></div>
      <div class="nd"><b>What we need from you</b>Someone at the house to let him in, and the seller's latest utility bill.</div></div>
  </div>
</div>`,
  }),

  "setup-checklist": () => ({
    css: `.k22 { background: #eaeef9; color: #161a2b; }
.k22 .hd { position: absolute; left: 96px; top: 270px; width: 520px; }
.k22 h2 { font: 600 48px/1.04 "Instrument Sans"; letter-spacing: -.035em; }
.k22 .hd p { margin-top: 18px; font-size: 18px; line-height: 1.5; color: #555d78; }
.k22 .cd { position: absolute; left: 720px; top: 132px; width: 580px; border-radius: 16px; background: #fff; box-shadow: 0 24px 50px -28px rgba(22, 26, 43, .45); padding: 26px 28px; }
.k22 .tp { display: flex; justify-content: space-between; align-items: baseline; } .k22 .tp b { font-size: 19px; } .k22 .tp span { font-weight: 600; color: #3d5bd9; }
.k22 progress { appearance: none; -webkit-appearance: none; display: block; width: 100%; height: 8px; margin-top: 14px; border: 0; border-radius: 99px; background: #e5e8f3; overflow: hidden; }
.k22 progress::-webkit-progress-bar { background: #e5e8f3; } .k22 progress::-webkit-progress-value { background: #3d5bd9; border-radius: 99px; } .k22 progress::-moz-progress-bar { background: #3d5bd9; }
.k22 .lf { margin-top: 10px; font-size: 13px; color: #7b819a; }
.k22 ul { margin-top: 16px; }
.k22 li { display: grid; grid-template-columns: 28px 1fr auto; gap: 12px; align-items: center; padding: 15px 4px; border-top: 1px solid #eef0f6; font-size: 16px; }
.k22 li .ck { width: 24px; height: 24px; border-radius: 50%; border: 2px solid #c7cce0; display: grid; place-items: center; }
.k22 li.dn { color: #8a90a8; } .k22 li.dn .ck { background: #3d5bd9; border-color: #3d5bd9; }
.k22 li.dn span:nth-child(2) { text-decoration: line-through; text-decoration-color: #c7cce0; }
.k22 li small { font-size: 13px; color: #8a90a8; }
.k22 li.op { background: #f5f7fd; border-radius: 10px; border-top-color: transparent; grid-template-rows: auto auto; padding: 16px 14px; margin: 4px -10px; }
.k22 li.op .ck { border-color: #3d5bd9; }
.k22 li.op .ex { grid-column: 2 / 4; font-size: 14px; color: #555d78; line-height: 1.45; }
.k22 li.op .bt { display: inline-flex; margin-top: 12px; height: 40px; padding: 0 18px; border-radius: 8px; background: #3d5bd9; color: #fff; font-weight: 600; font-size: 14px; align-items: center; }`,
    html: `<div class="stage k22"><div class="hd"><h2>Five things, about ten minutes, and you're sending invoices.</h2><p>This is the checklist you'll see on your first login. Most people finish it before their tea goes cold.</p></div>
  <div class="cd"><div class="tp"><b>Getting started</b><span>2 of 5 done</span></div><progress value="2" max="5" aria-label="Setup progress">2 of 5</progress><p class="lf">About 8 minutes left</p>
    <ul>
      <li class="dn"><span class="ck">${tick("#fff", 13)}</span><span>Create your account</span><small>1 min</small></li>
      <li class="dn"><span class="ck">${tick("#fff", 13)}</span><span>Add your logo and colours</span><small>1 min</small></li>
      <li class="op"><span class="ck"></span><b>Connect your bank</b><small>3 min</small><div class="ex">So clients can pay you by bank transfer or card. We check the account with a Rs 1 deposit.<br><span class="bt">Connect bank</span></div></li>
      <li><span class="ck"></span><span>Add your first client</span><small>2 min</small></li>
      <li><span class="ck"></span><span>Send your first invoice</span><small>2 min</small></li>
    </ul></div>
</div>`,
  }),

  "step-table": () => ({
    css: `.k23 { background: #f4f2ed; color: #1d1b18; }
.k23 .hd { position: absolute; left: 96px; right: 96px; top: 70px; display: flex; justify-content: space-between; align-items: flex-end; }
.k23 h2 { font: 600 50px/1 "Instrument Sans"; letter-spacing: -.035em; }
.k23 .hd p { text-align: right; font-size: 16px; line-height: 1.5; color: #6f685d; } .k23 .hd p b { display: block; color: #1d1b18; font-size: 20px; }
.k23 table { position: absolute; left: 96px; right: 96px; top: 200px; width: 1248px; border-collapse: collapse; font-size: 16px; }
.k23 th { text-align: left; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #6f685d; padding: 0 18px 14px; border-bottom: 2px solid #1d1b18; }
.k23 td { padding: 24px 18px; border-bottom: 1px solid #d9d4c9; vertical-align: top; line-height: 1.45; }
.k23 td:first-child { font: 500 13px/1.7 "JetBrains Mono"; color: #6f685d; width: 90px; }
.k23 td:nth-child(2) { font-weight: 600; width: 220px; }
.k23 td:nth-child(4), .k23 th:nth-child(4) { background: #efe2c4; } .k23 th:nth-child(4) { color: #7a5713; }
.k23 td:last-child, .k23 th:last-child { text-align: right; width: 130px; font-variant-numeric: tabular-nums; }
.k23 tfoot td { border-bottom: 0; font-weight: 600; padding-top: 20px; } .k23 tfoot td:first-child { font-weight: 500; }`,
    html: `<div class="stage k23"><div class="hd"><h2>How we rebuild your car, step by step</h2><p><b>About 9 working days</b>Rawal Motor Works · Rawalpindi</p></div>
  <table><thead><tr><th scope="col">Step</th><th scope="col">Name</th><th scope="col">We do</th><th scope="col">You do</th><th scope="col">Time</th></tr></thead>
  <tbody>
    <tr><td>Step 1</td><td>Book a slot</td><td>Call you back the same day to confirm</td><td>Pick a day that suits you</td><td>5 min</td></tr>
    <tr><td>Step 2</td><td>Diagnosis</td><td>A full check with a photo of every fault we find</td><td>Approve the written quote</td><td>1 day</td></tr>
    <tr><td>Step 3</td><td>Repair</td><td>Genuine parts, one mechanic from start to finish</td><td>Nothing; we send a photo each evening</td><td>5 days</td></tr>
    <tr><td>Step 4</td><td>Paint &amp; polish</td><td>Colour matched in our booth, two coats and lacquer</td><td>—</td><td>2 days</td></tr>
    <tr><td>Step 5</td><td>Handover</td><td>Wash, a 20 km road test and a printed report</td><td>Collect it and the old parts, if you want them</td><td>1 hour</td></tr>
  </tbody><tfoot><tr><td>Total</td><td></td><td></td><td>Two decisions</td><td>~9 days</td></tr></tfoot></table>
</div>`,
  }),
};
