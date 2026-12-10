// Live renders of every testimonials recipe for the Testimonials Lab, drawn on the same 1440×900 stage as the
// hero renders (BASE_CSS), with real photos from Unsplash (each one checked by eye) and CSS/SVG drawings.
// Brands, people, quotes and numbers are invented; review platforms are named only as the source a real page
// would cite.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  // portraits
  red: "photo-1494790108377-be9c29b29330", tee: "photo-1507003211169-0a1dd7228f2d", ginger: "photo-1438761681033-6461ffad8d80",
  sweater: "photo-1500648767791-00dcc994a43e", stripes: "photo-1544005313-94ddf0286df2", knit: "photo-1506794778202-cad84cf45f1d",
  blueLight: "photo-1534528741775-53994a69daeb", redWall: "photo-1531123897727-8f129e1688ce", curly: "photo-1539571696357-5a69c17a67c6",
  shirt: "photo-1531427186611-ecfd6d936c79", silver: "photo-1508214751196-bcfd4ca60f91", bangs: "photo-1520813792240-56fc4a3765a7",
  beard: "photo-1552058544-f2b08422138a", arms: "photo-1557862921-37829c790f19", blazer: "photo-1573496359142-b8d87734a5a2",
  bun: "photo-1580489944761-15a19d654956", ginger2: "photo-1599566150163-29194dcaad36", darkHair: "photo-1607746882042-944635dfe10e",
  laugh: "photo-1595152772835-219674b2a8a6", ruffle: "photo-1609505848912-b7c3b8b4beda", elder: "photo-1618077360395-f3068be8e001",
  nurse: "photo-1622253692010-333f2da6031d", doctor: "photo-1612349317150-e413f6a5b16d", stripedTee: "photo-1566492031773-4f4e44671857",
  denim: "photo-1488426862026-3ee34a7d66df", suit: "photo-1560250097-0b93528c311a", polo: "photo-1472099645785-5658abf4ff4e",
  cap: "photo-1544723795-3fb6469f5b39", blondeDenim: "photo-1546961329-78bef0414d7c", smile: "photo-1567532939604-b6b5b0db2604",
  afro: "photo-1611432579699-484f7990b127", hoodie: "photo-1628157588553-5eeea00af15c", specs: "photo-1633332755192-727a05c4013d",
  boy: "photo-1542909168-82c3e7fdca5c",
  // places and moments
  wheat: "photo-1500937386664-56d1dfef3854", meeting: "photo-1517048676732-d65bc937f952", team: "photo-1543269865-cbf427effbad",
  bride: "photo-1610173827043-9db50e0d8ef9", veil: "photo-1600685890506-593fdf55949b", latte: "photo-1509042239860-f550ce710b93",
  cafe: "photo-1453614512568-c4024d13c247", pour: "photo-1442512595331-e89e73853f31", peaks: "photo-1506905925346-21bda4d32df4",
  lake: "photo-1501785888041-af3ef285b470", ridge: "photo-1464822759023-fed622ff2c3b", niches: "photo-1618221195710-dd6b41faaea6",
  courtyard: "photo-1600566753190-17f0baa2a6c3", villaPool: "photo-1566073771259-6a8506099945", suite: "photo-1582719478250-c89cae4dc85b",
  beach: "photo-1507525428034-b723cf961d3e", dining: "photo-1414235077428-338989a2e8c0", classroom: "photo-1509062522246-3755977927d7",
};
export const ZPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 900, extra = "", alt = "") => `<img class="${cls}" src="${ZPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
export const face = (k, size = 40, cls = "fc") => `<img class="${cls}" src="${ZPHOTO(k, size * 3, `&h=${size * 3}&crop=faces`)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">`;
/** Handwriting for notes, signatures and letters, loaded by the lab next to LAB_FONTS. */
export const TESTI_FONTS = "https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&display=swap";

export const TESTI_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage blockquote, .stage figure { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .fc { display: block; border-radius: 50%; object-fit: cover; flex: none; }
.stage .cap { font: 500 12px/1 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .ico { display: block; flex: none; }
`;

// Source marks drawn as small labelled badges (a real page uses each platform's own mark).
const SRC = {
  x: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect width="20" height="20" rx="5" fill="#111"/><path d="M5.5 5h2.6l6.4 10h-2.6z M14.2 5 5.8 15" stroke="#fff" stroke-width="1.4" fill="none"/></svg>`,
  g: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#f1f3f4"/><path d="M14.6 10.2c0-.4 0-.8-.1-1.1H10v2.1h2.6a2.3 2.3 0 01-1 1.5v1.2h1.6c.9-.9 1.4-2.1 1.4-3.7z" fill="#4285f4"/><path d="M10 15c1.3 0 2.4-.4 3.2-1.2l-1.6-1.2c-.4.3-1 .5-1.6.5-1.2 0-2.3-.8-2.6-2H5.7v1.3A5 5 0 0010 15z" fill="#34a853"/><path d="M7.4 11.1a3 3 0 010-2V7.8H5.7a5 5 0 000 4.6z" fill="#fbbc05"/><path d="M10 7c.7 0 1.3.2 1.8.7l1.4-1.4A5 5 0 005.7 7.8l1.7 1.3C7.7 7.9 8.8 7 10 7z" fill="#ea4335"/></svg>`,
  app: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect width="20" height="20" rx="5" fill="#1a8cff"/><path d="M7 14l3.4-7.5M13 14l-3.4-7.5M6 11.6h8" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  mail: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect width="20" height="20" rx="5" fill="#ece7dc"/><rect x="4.5" y="6" width="11" height="8" rx="1" fill="none" stroke="#6b6253" stroke-width="1.3"/><path d="M4.5 6.5l5.5 4 5.5-4" fill="none" stroke="#6b6253" stroke-width="1.3"/></svg>`,
};
export const src = (k) => SRC[k];
const play = (size = 56, bg = "#fff", fg = "#111") => `<span class="play" style="width:${size}px;height:${size}px;background:${bg}"><svg viewBox="0 0 20 20" width="${size * 0.36}" height="${size * 0.36}" aria-hidden="true"><path d="M6 3.5l11 6.5-11 6.5z" fill="${fg}"/></svg></span>`;
export const playBtn = play;
const stars = (n = 5, color = "#c9822b", size = 14) => `<span class="st" role="img" aria-label="${n} out of 5">${[0, 1, 2, 3, 4].map((i) => `<svg width="${size}" height="${size}" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z" fill="${i < n ? color : "none"}" stroke="${color}" stroke-width="1.2"/></svg>`).join("")}</span>`;
export const starRow = stars;
const wave = (n = 34, color = "currentColor") => `<svg viewBox="0 0 ${n * 5} 28" width="${n * 4}" height="24" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const h = 6 + Math.round(Math.abs(Math.sin(i * 1.7) * 9 + Math.cos(i * 0.6) * 7)); return `<rect x="${i * 5}" y="${14 - h / 2}" width="2.6" height="${h}" rx="1.3" fill="${color}"/>`; }).join("")}</svg>`;
export const waveform = wave;
/** A chat reaction: a small drawn heart or star with its count and a label for screen readers. */
export const react = (list) => `<span class="re" role="img" aria-label="${list.map(([k, n]) => `${n} ${k === "h" ? "hearts" : "stars"}`).join(", ")}">${list.map(([k, n]) => `${k === "h" ? `<svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true"><path d="M10 17s-6.5-4-6.5-8.5A3.6 3.6 0 0110 6.4a3.6 3.6 0 016.5 2.1C16.5 13 10 17 10 17z" fill="#e0475b"/></svg>` : `<svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true"><path d="M10 2l2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z" fill="#f2b22e"/></svg>`} ${n}`).join(" ")}</span>`;

export const RENDERS = {
  // ---------------- one-voice ----------------
  "giant-quote": () => ({
    css: `.z1 { background: #f2eee6; color: #1c1a16; }
.z1 .lb { position: absolute; left: 168px; top: 120px; color: #7a7263; }
.z1 blockquote { position: absolute; left: 168px; right: 130px; top: 176px; font: 400 88px/1.04 "Instrument Serif"; letter-spacing: -.015em; text-indent: -.42em; }
.z1 blockquote::before { content: "\\201C"; } .z1 blockquote::after { content: "\\201D"; }
.z1 .sig { position: absolute; left: 168px; right: 150px; bottom: 112px; display: flex; align-items: center; gap: 16px; padding-top: 28px; border-top: 1px solid #d5cebf; font-size: 17px; }
.z1 .sig b { font-weight: 600; } .z1 .sig span { color: #7a7263; }
.z1 .sig .wm { margin-left: auto; font: 800 22px/1 "Archivo"; font-stretch: 125%; letter-spacing: .04em; color: #1c1a16; }`,
    html: `<div class="stage z1">
  <p class="lb cap">Client · 2026</p>
  <blockquote>Northline asked what we wanted the shop to feel like on a slow Tuesday afternoon, and that one question rewrote the whole brief for us.</blockquote>
  <div class="sig">${face("denim", 48)}<div><b>Saima Rauf</b><br><span>Founder, Daftari Stationers, Lahore</span></div><span class="wm">DAFTARI</span></div>
</div>`,
  }),

  "photo-strip-quote": () => ({
    css: `.z2 { background: #18271e; }
.z2 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 60%; }
.z2 .sh { position: absolute; inset: 55% 0 0; background: linear-gradient(transparent, rgba(10, 20, 14, .55)); }
.z2 .lb { position: absolute; left: 64px; top: 56px; color: #1f3b2c; background: rgba(241,236,217,.85); padding: 8px 12px; border-radius: 4px; }
.z2 .strip { position: absolute; left: 0; bottom: 0; width: 820px; background: #1f3b2c; color: #f1ecd9; padding: 48px 64px 52px; }
.z2 .strip blockquote { font: 500 32px/1.25 "Instrument Sans"; letter-spacing: -.015em; }
.z2 .strip p { margin-top: 22px; color: #b9c7a8; }`,
    html: `<div class="stage z2">
  ${img("wheat", "bg", 1800, "", "Two farmers walking through a ripe wheat field")}
  <div class="sh"></div>
  <p class="lb cap">From the field · Badin, Sindh</p>
  <div class="strip"><blockquote>“The loan reached my account three days before sowing, so I bought seed at the March price instead of borrowing from the trader.”</blockquote><p class="cap">Rubina Bibi · grows wheat on 6 acres · Zameen Credit member since 2024</p></div>
</div>`,
  }),

  "portrait-and-quote": () => ({
    css: `.z3 { background: #f6f4ef; color: #1b2a2a; }
.z3 .pt { position: absolute; left: 96px; top: 96px; width: 520px; height: 708px; object-fit: cover; border-radius: 6px; }
.z3 .lb { position: absolute; left: 740px; top: 150px; color: #5f7a76; }
.z3 blockquote { position: absolute; left: 740px; right: 112px; top: 196px; font: 400 42px/1.2 "Instrument Serif"; letter-spacing: -.005em; }
.z3 .who { position: absolute; left: 740px; top: 470px; font-size: 17px; } .z3 .who b { font-weight: 600; } .z3 .who span { color: #6b7d7a; }
.z3 .tabs { position: absolute; left: 740px; right: 112px; bottom: 96px; display: flex; gap: 0; border-top: 1px solid #d8d5cc; }
.z3 .tabs span { flex: 1; display: flex; align-items: center; gap: 12px; padding-top: 18px; font-size: 16px; color: #7f8b89; position: relative; }
.z3 .tabs span.on { color: #1b2a2a; font-weight: 600; } .z3 .tabs span.on::before { content: ""; position: absolute; left: 0; right: 24px; top: -2px; height: 3px; background: #2f6f68; }
.z3 .tabs .fc { opacity: .75; } .z3 .tabs .on .fc { opacity: 1; }`,
    html: `<div class="stage z3">
  ${img("smile", "pt", 1000, "&h=1360&crop=faces", "Naila Shah smiling, in a black top")}
  <p class="lb cap">Patients · Mehr Dental, Lahore</p>
  <blockquote>“I'd put off the implant for six years. Dr Mehr showed me the scan, the plan and the full price on the first visit, and I booked before I left the chair.”</blockquote>
  <p class="who"><b>Naila Shah</b> <span>· implant, March 2026 · Gulberg</span></p>
  <div class="tabs"><span class="on">${face("smile", 36)}Naila</span><span>${face("shirt", 36)}Owais</span><span>${face("bangs", 36)}Farah</span><span>${face("laugh", 36)}Bilal</span></div>
</div>`,
  }),

  // ---------------- wall ----------------
  "masonry-wall": () => {
    const cards = [
      ["bun", "Ayesha Malik", "@ayeshateaches", "x", "Marked 120 Class 6 papers on Sunday in under two hours. The rubric does the boring bit and I still write the comments myself.", "12 Mar"],
      ["specs", "Usman Tariq", "Google review", "g", "Our school had three different gradebooks. Sabaq replaced all of them in a term, and parents stopped calling the office for results.", "2 Feb"],
      ["denim", "Hina Javed", "App Store", "app", "My Class 4 asks to do the quiz on Friday. That has never happened with a worksheet.", "28 Jan"],
      ["elder", "Mr. Shafiq Ahmed", "Email", "mail", "I am 61 and not good with computers. My granddaughter set it up in 10 minutes and now I make the weekly tests on my phone.", "19 Jan"],
      ["blazer", "Sara Qureshi", "@saraq_maths", "x", "Printed the term report straight from it. Principal asked which company made it.", "9 Jan"],
      ["laugh", "Faisal Iqbal", "Google review", "g", "Works on the staffroom's old laptop and on the slow Wi-Fi, which is the real test in our school.", "4 Jan"],
      ["darkHair", "Mehwish Ali", "App Store", "app", "Attendance, homework and marks in one place, in Urdu too.", "30 Dec"],
      ["sweater", "Kamran Raza", "Email", "mail", "We moved 900 students over the winter break. Support answered on a Saturday night.", "21 Dec"],
      ["smile", "Rabia Noor", "@rabia.reads", "x", "The reading-age check showed me in the second week of September which children were behind.", "14 Dec"],
      ["shirt", "Ali Haider", "Google review", "g", "Our science teachers share one bank of 2,000 questions now instead of retyping the same test every year.", "2 Dec"],
      ["bangs", "Nadia Khan", "App Store", "app", "The parent app shows my son's homework before he tells me it doesn't exist.", "27 Nov"],
      ["cap", "Zeeshan Butt", "@zee_pe", "x", "Even the PE register lives here now.", "20 Nov"],
    ];
    return {
      css: `.z4 { background: #f5f3ee; color: #1e1d1a; }
.z4 h2 { position: absolute; left: 0; right: 0; top: 64px; text-align: center; font: 500 46px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.z4 .sub { position: absolute; left: 0; right: 0; top: 128px; text-align: center; color: #78736a; font-size: 17px; }
.z4 .wall { position: absolute; left: 96px; right: 96px; top: 196px; columns: 4; column-gap: 18px; }
.z4 .cd { break-inside: avoid; margin-bottom: 18px; background: #fff; border: 1px solid #e4dfd4; border-radius: 16px; padding: 20px; }
.z4 .hd { display: flex; align-items: center; gap: 10px; font-size: 14px; } .z4 .hd b { display: block; font-weight: 600; } .z4 .hd span { color: #8a8478; font-size: 13px; }
.z4 .hd svg { margin-left: auto; align-self: flex-start; }
.z4 .cd p { margin-top: 12px; font-size: 15px; line-height: 1.45; } .z4 .cd small { display: block; margin-top: 12px; color: #a29b8d; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; }
.z4 .fade { position: absolute; left: 0; right: 0; bottom: 0; height: 260px; background: linear-gradient(rgba(245,243,238,0), #f5f3ee 72%); }
.z4 .more { position: absolute; left: 50%; bottom: 52px; transform: translateX(-50%); height: 52px; padding: 0 28px; border-radius: 999px; background: #1e1d1a; color: #f5f3ee; display: flex; align-items: center; font-weight: 500; font-size: 16px; }`,
      html: `<div class="stage z4">
  <h2>2,400 teachers wrote to us this year</h2>
  <p class="sub">A few of them, from X, Google, the App Store and our inbox.</p>
  <div class="wall">${cards.map(([k, n, h, s, q, d]) => `<figure class="cd"><div class="hd">${face(k, 32)}<div><b>${n}</b><span>${h}</span></div>${SRC[s]}</div><p>${q}</p><small>${d}</small></figure>`).join("")}</div>
  <div class="fade"></div><span class="more">Show 40 more</span>
</div>`,
    };
  },

  "drifting-rows": () => {
    const chip = ([k, n, h, q]) => `<figure class="ch">${face(k, 28)}<div><p class="nm"><b>${n}</b> <span>${h}</span></p><p>${q}</p></div></figure>`;
    const r1 = [["tee", "Nabeel", "@nabeel.dev", "First deploy took 41 seconds, including reading the docs."], ["darkHair", "Sara K", "@sarak", "Rolled back a bad release from my phone in a taxi."], ["specs", "Umer", "@umer_ops", "pipeyard logs is the command I didn't know I needed."], ["blueLight", "Hira", "@hira.codes", "Preview URLs on every PR and the designers finally review on time."], ["hoodie", "Jun", "@junpark", "Moved 14 services over a weekend. Nothing paged."]];
    const r2 = [["curly", "Theo", "@theo_b", "Our bill went from $1,900 to $640 a month and nothing got slower."], ["bun", "Maryam", "@maryamz", "The CLI explains its errors in sentences."], ["stripedTee", "Dele", "@deleo", "Secrets per branch is the feature."], ["ginger", "Ellie", "@ellie.sh", "Set it up between two meetings, still using it 18 months later."], ["laugh", "Ahsan", "@ahsan_k", "Zero-downtime deploys for a Django monolith. I was told it couldn't be done."]];
    const r3 = [["red", "Lucia", "@luciam", "Health checks that actually check health."], ["arms", "Omar", "@omar.f", "Canary to 5% then 100% with one flag."], ["afro", "Ama", "@ama_writes", "Our interns ship on day two now."], ["knit", "Rafael", "@rafa", "The status page alone saved us a support hire."], ["smile", "Zainab", "@zainab", "Logs, metrics and deploys in one terminal tab."]];
    const row = (r, cls) => `<div class="row ${cls}"><div class="tr">${[...r, ...r].map(chip).join("")}</div></div>`;
    return {
      css: `.z5 { background: #0d0f12; color: #e9ecf1; }
.z5 h2 { position: absolute; left: 0; right: 0; top: 92px; text-align: center; font: 500 50px/1.08 "Instrument Sans"; letter-spacing: -.035em; }
.z5 h2 em { font-style: normal; color: #7ce0b4; }
.z5 .sub { position: absolute; left: 0; right: 0; top: 162px; text-align: center; color: #8b93a1; font-size: 17px; }
.z5 .row { position: absolute; left: 0; right: 0; height: 150px; overflow: hidden; -webkit-mask: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.z5 .r1 { top: 262px; } .z5 .r2 { top: 432px; } .z5 .r3 { top: 602px; }
.z5 .tr { display: flex; gap: 16px; width: max-content; animation: z5d 60s linear infinite; }
.z5 .r2 .tr { animation-direction: reverse; animation-duration: 75s; margin-left: -180px; } .z5 .r3 .tr { margin-left: -90px; animation-duration: 68s; }
.z5:hover .tr { animation-play-state: paused; }
@keyframes z5d { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .z5 .tr { animation: none; } }
.z5 .ch { display: flex; gap: 12px; width: 380px; padding: 18px 20px; border-radius: 16px; background: #161a20; border: 1px solid #252b34; }
.z5 .ch .nm { font-size: 14px; margin-bottom: 4px; } .z5 .ch .nm span { color: #7d8594; }
.z5 .ch p { font-size: 15px; line-height: 1.4; color: #d3d8e0; }
.z5 .pause { position: absolute; right: 64px; bottom: 44px; display: flex; align-items: center; gap: 8px; color: #8b93a1; font-size: 14px; border: 1px solid #2b313b; border-radius: 999px; height: 38px; padding: 0 16px; }`,
      html: `<div class="stage z5">
  <h2>9,214 developers wrote back after their first deploy</h2>
  <p class="sub">Unedited, from X and our Discord. <u>Read all of them</u></p>
  ${row(r1, "r1")}${row(r2, "r2")}${row(r3, "r3")}
  <span class="pause">❚❚ Pause</span>
</div>`,
    };
  },

  "message-thread": () => ({
    css: `.z6 { background: #f7f4ee; color: #20201c; }
.z6 h2 { position: absolute; left: 112px; top: 210px; width: 470px; font: 400 64px/1.02 "Instrument Serif"; letter-spacing: -.01em; }
.z6 .note { position: absolute; left: 112px; top: 470px; width: 420px; color: #6e695f; font-size: 17px; line-height: 1.5; }
.z6 .note b { color: #20201c; font-weight: 600; }
.z6 .win { position: absolute; left: 700px; top: 72px; width: 620px; height: 756px; border-radius: 28px; background: #e9e4d8; overflow: hidden; box-shadow: 0 1px 0 #d8d1c2; }
.z6 .top { height: 74px; display: flex; align-items: center; gap: 14px; padding: 0 24px; background: #2d5a46; color: #fff; }
.z6 .top .g { width: 42px; height: 42px; border-radius: 50%; background: #f2c14e; display: grid; place-items: center; color: #2d5a46; font: 700 16px/1 "Instrument Sans"; }
.z6 .top b { display: block; font-size: 17px; font-weight: 600; } .z6 .top span { font-size: 13px; opacity: .75; }
.z6 .msgs { padding: 22px 24px; display: grid; gap: 22px; }
.z6 .m { position: relative; max-width: 430px; background: #fff; border-radius: 4px 16px 16px 16px; padding: 10px 14px 20px; font-size: 16px; line-height: 1.4; }
.z6 .m.r { justify-self: end; background: #dcf2d6; border-radius: 16px 4px 16px 16px; }
.z6 .m .n { display: block; font-size: 13px; font-weight: 600; margin-bottom: 3px; }
.z6 .m time { position: absolute; right: 10px; bottom: 5px; font-size: 11px; color: #8d877b; }
.z6 .m .re { position: absolute; left: 12px; bottom: -14px; display: flex; align-items: center; gap: 4px; background: #fff; border: 1px solid #e5dfd2; border-radius: 999px; padding: 3px 8px; font-size: 13px; }
.z6 .m.vn { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; padding: 10px 14px 22px; color: #2d5a46; } .z6 .m.vn .n { flex-basis: 100%; margin: 0; }
.z6 .m.vn .pl { width: 36px; height: 36px; border-radius: 50%; background: #2d5a46; color: #fff; display: grid; place-items: center; font-size: 13px; }
.z6 .m.vn small { color: #8d877b; font-size: 12px; }
.z6 .day { justify-self: center; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; background: #ddd6c6; padding: 6px 10px; border-radius: 6px; color: #6e695f; }`,
    html: `<div class="stage z6">
  <h2>Parents message us every Sunday night</h2>
  <p class="note">From the <b>Bloom Maths</b> Class 4 parents' group, March 2026. Shared with each parent's permission; names as they wrote them.</p>
  <div class="win">
    <div class="top"><span class="g">B4</span><div><b>Class 4 parents · Bloom Maths</b><span>38 members</span></div></div>
    <div class="msgs">
      <span class="day">Sunday</span>
      <div class="m"><span class="n" style="color:#b0548a">Hina (Zara's mum)</span>Zara did all 5 lessons on the bus to her nani's house. She wants to know when the fractions ones come out<time>9:12 pm</time>${react([["h", 6]])}</div>
      <div class="m vn"><span class="n" style="color:#2f73b8">Asad</span><span class="pl">▶</span>${wave(30, "#2d5a46")}<small>0:14</small><time>9:20 pm</time></div>
      <div class="m"><span class="n" style="color:#c9722c">Mehr Bano</span>First A in maths this term. Her teacher asked what changed at home and I sent her your link.<time>9:41 pm</time>${react([["s", 11]])}</div>
      <div class="m r">Mehr, please tell her we said well done! New fractions unit is out Thursday.<time>9:44 pm</time></div>
      <div class="m"><span class="n" style="color:#5a8f3a">Faisal Rana</span>Ahmed stopped crying at homework time. That's the whole review from our house.<time>10:02 pm</time>${react([["s", 4], ["h", 9]])}</div>
    </div>
  </div>
</div>`,
  }),

  // ---------------- results ----------------
  "result-cards": () => {
    const card = (cls, n, l, q, k, who, wm) => `<figure class="cd ${cls}"><p class="n">${n}</p><p class="l">${l}</p><blockquote>${q}</blockquote><figcaption>${face(k, 40)}<span><b>${who[0]}</b>${who[1]}</span><span class="wm">${wm}</span></figcaption></figure>`;
    return {
      css: `.z7 { background: #eef1f5; color: #0f1a2c; }
.z7 h2 { position: absolute; left: 80px; top: 76px; width: 760px; font: 500 52px/1.06 "Instrument Sans"; letter-spacing: -.035em; }
.z7 .sub { position: absolute; left: 80px; top: 214px; width: 560px; color: #687387; font-size: 17px; line-height: 1.5; }
.z7 .grid { position: absolute; left: 80px; right: 80px; top: 300px; bottom: 72px; display: grid; grid-template-columns: 1fr 1fr 1.15fr; gap: 20px; }
.z7 .cd { position: relative; background: #fff; border: 1px solid #dfe4ec; border-radius: 22px; padding: 32px; display: flex; flex-direction: column; }
.z7 .cd .n { font: 500 84px/1 "Instrument Sans"; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.z7 .cd .l { margin-top: 10px; font-size: 15px; color: #687387; padding-bottom: 22px; border-bottom: 1px solid #e5e9ef; }
.z7 .cd blockquote { margin-top: 22px; font-size: 17px; line-height: 1.45; flex: 1; }
.z7 figcaption { display: flex; align-items: center; gap: 12px; font-size: 14px; color: #687387; } .z7 figcaption b { display: block; color: #0f1a2c; font-weight: 600; }
.z7 .wm { margin-left: auto; font: 700 15px/1 "Archivo"; letter-spacing: .04em; color: #0f1a2c; opacity: .6; }
.z7 .dk { background: #0f1a2c; color: #eef1f5; border: 0; } .z7 .dk .n { color: #7fe0a8; } .z7 .dk .l { color: #98a3b8; border-color: #23304a; } .z7 .dk figcaption, .z7 .dk figcaption b { color: #c9d1de; } .z7 .dk .wm { color: #fff; }`,
      html: `<div class="stage z7">
  <h2>Freelancers who stopped chasing invoices</h2>
  <p class="sub">Measured in each account over the first 90 days on Ledgerly, and checked with the customer before we printed it.</p>
  <div class="grid">
    ${card("", "4.2 d", "average time to get paid, down from 31 days", "“Every invoice goes out with a pay link now. Most clients pay the same week, some the same hour.”", "blazer", ["Sana Mirza", "Brand designer, Karachi"], "STUDIO RANG")}
    ${card("", "−31%", "late invoices in the first quarter", "“The reminders go out on their own, politely, so I never have to write that awkward email again.”", "specs", ["Ali Raza", "Developer, Lahore"], "KORA LABS")}
    ${card("dk", "12 h", "a week given back to the team", "“We used to reconcile payments in a spreadsheet every Friday. Now the books match the bank by themselves and Friday is for client work.”", "beard", ["Omar Siddiqui", "Partner, Hamid &amp; Co"], "HAMID &amp; CO")}
  </div>
</div>`,
    };
  },

  "case-story-panel": () => ({
    css: `.z8 { background: #f4f2ee; color: #181715; }
.z8 h2 { position: absolute; left: 80px; top: 70px; font: 500 44px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.z8 .tabs { position: absolute; right: 80px; top: 74px; display: flex; gap: 10px; }
.z8 .tabs span { height: 48px; padding: 0 22px; border-radius: 999px; display: flex; align-items: center; font: 700 15px/1 "Archivo"; letter-spacing: .06em; color: #8f8a80; border: 1px solid #dcd7cc; }
.z8 .tabs .on { color: #181715; background: #fff; border-color: #181715; }
.z8 .panel { position: absolute; left: 80px; right: 80px; top: 170px; bottom: 72px; border-radius: 26px; background: #fff; overflow: hidden; display: grid; grid-template-columns: 1fr 1fr; }
.z8 .pic { width: 100%; height: 100%; object-fit: cover; }
.z8 .ct { padding: 48px 56px; display: flex; flex-direction: column; }
.z8 .lg { font: 800 18px/1 "Archivo"; font-stretch: 125%; letter-spacing: .1em; }
.z8 h3 { margin-top: 28px; font: 500 40px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.z8 .facts { margin-top: 30px; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid #e7e3da; border-bottom: 1px solid #e7e3da; }
.z8 .facts div { padding: 16px 0; } .z8 .facts .cap { color: #8f8a80; font-size: 11px; } .z8 .facts b { display: block; margin-top: 8px; font-size: 17px; font-weight: 600; }
.z8 blockquote { margin-top: 28px; font-size: 18px; line-height: 1.5; color: #39362f; }
.z8 .who { margin-top: 16px; display: flex; align-items: center; gap: 12px; font-size: 14px; color: #8f8a80; } .z8 .who b { color: #181715; font-weight: 600; display: block; }
.z8 .rd { margin-top: auto; font-weight: 600; font-size: 16px; color: #2453d6; }`,
    html: `<div class="stage z8">
  <h2>Stories from finance teams</h2>
  <div class="tabs"><span class="on">DAFTAR</span><span>ZARAAT</span><span>KORA</span><span>LUMEN</span></div>
  <div class="panel">
    ${img("meeting", "pic", 1100, "", "Daftar's finance team around a meeting table")}
    <div class="ct">
      <p class="lg">DAFTAR</p>
      <h3>Daftar closes the month in 2 days, down from 9</h3>
      <div class="facts"><div><p class="cap">Industry</p><b>Logistics</b></div><div><p class="cap">Finance team</p><b>6 of 140</b></div><div><p class="cap">With Ledgerline</p><b>Since 2024</b></div></div>
      <blockquote>“We used to lose the first week of every month to matching receipts. Now the books are closed by the 2nd and the board pack goes out on the 3rd.”</blockquote>
      <p class="who">${face("arms", 40)}<span><b>Hamid Akhtar</b>CFO, Daftar Logistics</span></p>
      <p class="rd">Read Daftar's story →</p>
    </div>
  </div>
</div>`,
  }),

  "before-after-readouts": () => {
    const gauge = (pct) => `<svg viewBox="0 0 120 70" width="120" height="70" aria-hidden="true"><path d="M10 64a50 50 0 01100 0" fill="none" stroke="#d9d4c8" stroke-width="8" stroke-linecap="round"/><path d="M10 64a50 50 0 01100 0" fill="none" stroke="#d2552e" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100"/></svg>`;
    const story = (k, name, rs, q, who) => `<div class="sy"><figure class="pt">${img(k, "", 520, "&h=660&crop=faces", name)}<figcaption>${name}</figcaption></figure><div class="rs">${rs.map(([lab, a, b, u, w, p]) => `<div class="r"><p class="cap">${lab}</p>${gauge(p)}<p class="ba"><s>${a}</s> → <b>${b}</b> <span>${u}</span></p><p class="w">${w}</p></div>`).join("")}</div><blockquote>${q}<span>${who}</span></blockquote></div>`;
    return {
      css: `.z9 { background: #f3f0e9; color: #1e1b17; }
.z9 h2 { position: absolute; left: 80px; top: 64px; font: 500 46px/1.08 "Instrument Sans"; letter-spacing: -.03em; }
.z9 .note { position: absolute; right: 80px; top: 76px; width: 380px; color: #7c766b; font-size: 14px; line-height: 1.5; text-align: right; }
.z9 .list { position: absolute; left: 80px; right: 80px; top: 176px; display: grid; gap: 0; }
.z9 .sy { display: grid; grid-template-columns: 200px 1fr 330px; gap: 44px; align-items: center; padding: 30px 0; border-top: 1px solid #d9d4c8; }
.z9 .pt img { width: 200px; height: 250px; object-fit: cover; border-radius: 10px; } .z9 .pt figcaption { margin-top: 10px; font-size: 14px; font-weight: 600; }
.z9 .rs { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.z9 .r .cap { color: #7c766b; margin-bottom: 10px; } .z9 .ba { margin-top: 4px; font-size: 20px; color: #8f897d; }
.z9 .ba s { text-decoration: none; } .z9 .ba b { font: 500 48px/1 "Instrument Sans"; letter-spacing: -.04em; color: #d2552e; font-variant-numeric: tabular-nums; } .z9 .ba span { font-size: 16px; }
.z9 .w { margin-top: 6px; font: 500 12px/1 "JetBrains Mono"; color: #7c766b; }
.z9 blockquote { font: 400 26px/1.25 "Instrument Serif"; } .z9 blockquote span { display: block; margin-top: 12px; font: 400 14px/1.4 "Instrument Sans"; color: #7c766b; }`,
      html: `<div class="stage z9">
  <h2>Numbers our members brought back</h2>
  <p class="note">Measured by our coaches at intake and again at week 16. Results depend on attendance; these two came four mornings a week.</p>
  <div class="list">
    ${story("bangs", "Sadia, 34", [["Deadlift", "60", "110", "kg", "16 weeks", 78], ["Resting heart rate", "82", "64", "bpm", "16 weeks", 64]], "“I came for my back pain. I stayed for the 6 am group and the coach who remembers my kids' names.”", "Sadia Rehman · Koh Strength, Gulberg")}
    ${story("cap", "Bilal, 41", [["Waist", "102", "91", "cm", "16 weeks", 58], ["5 km run", "34:10", "26:40", "min", "16 weeks", 72]], "“My doctor asked what I was doing differently. I showed him the programme card from the front desk.”", "Bilal Chaudhry · Koh Strength, DHA")}
  </div>
</div>`,
    };
  },

  // ---------------- selector ----------------
  "avatar-picker": () => {
    const ks = ["shirt", "darkHair", "boy", "laugh", "bun", "specs", "denim", "hoodie"];
    return {
      css: `.z10 { background: linear-gradient(180deg, #efeaf8, #f8f4ea); color: #221d33; text-align: center; }
.z10 .lb { position: absolute; left: 0; right: 0; top: 130px; color: #7a6f99; }
.z10 blockquote { position: absolute; left: 200px; right: 200px; top: 200px; font: 400 68px/1.1 "Instrument Serif"; letter-spacing: -.01em; }
.z10 .who { position: absolute; left: 0; right: 0; top: 520px; font-size: 18px; } .z10 .who b { font-weight: 600; } .z10 .who span { color: #7a6f99; }
.z10 .row { position: absolute; left: 0; right: 0; top: 610px; display: flex; justify-content: center; align-items: center; gap: 18px; }
.z10 .row .fc { opacity: .72; } .z10 .row .on { opacity: 1; box-shadow: 0 0 0 4px #f8f4ea, 0 0 0 6px #6a4fd8; }`,
      html: `<div class="stage z10">
  <p class="lb cap">Students · Saturday Maths, Multan</p>
  <blockquote>“I failed maths in Class 9. I went to the Saturday sessions for one term and got an A in the boards.”</blockquote>
  <p class="who"><b>Hamza Ali</b> <span>· Class 10, Multan · 2025 boards</span></p>
  <div class="row">${ks.map((k, i) => face(k, i === 2 ? 76 : 52, `fc${i === 2 ? " on" : ""}`)).join("")}</div>
</div>`,
    };
  },

  "logo-tabs-panel": () => ({
    css: `.z11 { background: #f6f6f3; color: #111; }
.z11 h2 { position: absolute; left: 0; right: 0; top: 70px; text-align: center; font: 500 44px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.z11 .logos { position: absolute; left: 260px; right: 260px; top: 160px; display: flex; justify-content: space-between; border-bottom: 1px solid #dcdcd6; font-size: 22px; color: #9a9a92; }
.z11 .logos span { padding: 0 6px 18px; position: relative; } .z11 .logos .on { color: #111; } .z11 .logos .on::after { content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 3px; background: #111; }
.z11 .panel { position: absolute; left: 120px; right: 120px; top: 252px; bottom: 80px; display: grid; grid-template-columns: 5fr 7fr; border-radius: 24px; overflow: hidden; }
.z11 .pt { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
.z11 .bl { background: #2843d1; color: #eef0ff; padding: 52px 60px; display: flex; flex-direction: column; }
.z11 blockquote { font: 400 38px/1.18 "Instrument Serif"; }
.z11 .who { margin-top: 22px; font-size: 16px; color: #c2c9ff; } .z11 .who b { color: #fff; font-weight: 600; }
.z11 .nums { margin-top: auto; display: flex; gap: 56px; padding-top: 26px; border-top: 1px solid rgba(255,255,255,.22); }
.z11 .nums b { display: block; font: 500 44px/1 "Instrument Sans"; letter-spacing: -.04em; } .z11 .nums span { font-size: 14px; color: #c2c9ff; }
.z11 .nums a { margin-left: auto; align-self: end; color: #fff; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }`,
    html: `<div class="stage z11">
  <h2>Support teams that answer before the customer refreshes</h2>
  <div class="logos"><span class="on" style="font:800 22px/1 Archivo;font-stretch:125%">TEZPAY</span><span style="font:italic 400 26px/1 'Bodoni Moda'">Qissa</span><span style="font:700 22px/1 'Bricolage Grotesque'">lumen</span><span style="font:300 20px/1 Archivo;letter-spacing:.3em">RANGREZ</span></div>
  <div class="panel">
    ${img("blazer", "pt", 900, "&h=1100&crop=faces", "Areeba Khan in a grey blazer")}
    <div class="bl">
      <blockquote>“First replies dropped from four hours to six minutes, and the team stopped working Sundays to clear the queue.”</blockquote>
      <p class="who"><b>Areeba Khan</b> · Head of Support, Tezpay</p>
      <div class="nums"><div><b>6 min</b><span>first reply, was 4 h</span></div><div><b>38%</b><span>tickets solved by the assistant</span></div><a>Read Tezpay's story</a></div>
    </div>
  </div>
</div>`,
  }),

  "card-deck": () => ({
    css: `.z12 { background: #f4efe7; color: #2a211b; }
.z12 h2 { position: absolute; left: 112px; top: 250px; width: 460px; font: 400 66px/1.02 "Instrument Serif"; }
.z12 .sub { position: absolute; left: 112px; top: 420px; width: 400px; color: #7d7064; font-size: 17px; line-height: 1.5; }
.z12 .ctl { position: absolute; left: 112px; top: 560px; display: flex; align-items: center; gap: 14px; }
.z12 .ctl .cap { margin-right: 18px; } .z12 .ctl span.b { width: 52px; height: 52px; border-radius: 50%; border: 1px solid #2a211b; display: grid; place-items: center; font-size: 20px; }
.z12 .ctl span.b.f { background: #2a211b; color: #f4efe7; }
.z12 .card { position: absolute; left: 720px; top: 150px; width: 560px; height: 600px; border-radius: 26px; padding: 52px 52px 44px; display: flex; flex-direction: column; }
.z12 .c3 { background: #d9e2d0; transform: rotate(6deg) translate(46px, 10px); } .z12 .c2 { background: #efcfc0; transform: rotate(-4.5deg) translate(-36px, 6px); }
.z12 .c1 { background: #fffaf2; box-shadow: 0 30px 60px -30px rgba(60,40,20,.35); }
.z12 .c1 .qm { font: 400 120px/.6 "Instrument Serif"; color: #c98b6b; height: 56px; }
.z12 .c1 blockquote { font: 400 42px/1.16 "Instrument Serif"; }
.z12 .c1 .who { margin-top: auto; padding-top: 24px; border-top: 1px solid #e8dfd2; display: flex; align-items: center; gap: 14px; font-size: 16px; } .z12 .c1 .who b { display: block; font-weight: 600; } .z12 .c1 .who span { color: #7d7064; font-size: 14px; }`,
    html: `<div class="stage z12">
  <h2>Notes from couples we photographed</h2>
  <p class="sub">Sana Ilyas Photography · weddings in Lahore and Islamabad since 2017.</p>
  <div class="ctl"><span class="cap">02 / 06</span><span class="b">←</span><span class="b f">→</span></div>
  <div class="card c3"></div><div class="card c2"></div>
  <figure class="card c1"><span class="qm">“</span><blockquote>We cried at the album. Sana caught my father fixing my dupatta before the rukhsati, a moment none of us saw happen.</blockquote><figcaption class="who">${face("ruffle", 52)}<span><b>Amna &amp; Ali</b><span>Barat at Lahore Fort, December 2025</span></span></figcaption></figure>
</div>`,
  }),

  // ---------------- faces ----------------
  "portrait-row": () => {
    const p = [["polo", "Graham Holt", "Graham", "Retired pilot · knee replacement", "I was walking the Marina without a stick eleven weeks after the surgery."], ["silver", "Lena Fischer", "Lena", "Teacher · frozen shoulder", "They gave me five exercises, not fifty, and checked I was doing them right."], ["afro", "Amara Okafor", "Amara", "Runner · Achilles tendon", "Back to my Saturday 10 km before the season started, without the pain."], ["laugh", "Imran Qadir", "Imran", "Engineer · lower back", "The first physio who asked how I sit at work, then fixed my desk."]];
    return {
      css: `.z13 { background: #f7f5f1; color: #1d2422; }
.z13 h2 { position: absolute; left: 80px; top: 60px; font: 500 44px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.z13 .sub { position: absolute; right: 80px; top: 74px; color: #77807c; font-size: 16px; }
.z13 .row { position: absolute; left: 80px; right: 80px; top: 150px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.z13 .pt { width: 100%; height: 450px; object-fit: cover; border-radius: 6px; filter: saturate(.85); }
.z13 blockquote { margin-top: 22px; font-size: 19px; line-height: 1.42; min-height: 110px; }
.z13 .sg { margin-top: 10px; font: 400 40px/1 "Caveat"; color: #2b5a8a; }
.z13 .rl { margin-top: 6px; color: #77807c; }`,
      html: `<div class="stage z13">
  <h2>Patients, in their own words</h2>
  <p class="sub">Marina Physio, Dubai · shared with consent</p>
  <div class="row">${p.map(([k, full, s, role, q]) => `<figure>${img(k, "pt", 600, "&h=760&crop=faces", full)}<blockquote>“${q}”</blockquote><p class="sg" aria-label="${full}">${s}</p><p class="rl cap">${role}</p></figure>`).join("")}</div>
</div>`,
    };
  },

  "video-wall": () => {
    const side = [["hoodie", "Jun Park", "Software engineer, Seoul", "I ordered coffee in Arabic on my first day in Amman.", "1:12"], ["afro", "Ama Mensah", "Nurse, Leeds", "My patients' families finally talk to me, not past me.", "0:58"], ["nurse", "Daniel Roy", "Paramedic, Toronto", "Eight months, twice a week, before my shift.", "1:34"]];
    return {
      css: `.z14 { background: #111214; color: #f1efe9; }
.z14 h2 { position: absolute; left: 72px; top: 60px; font: 500 42px/1.1 "Instrument Sans"; letter-spacing: -.03em; } .z14 h2 span { color: #8f8c84; }
.z14 .v { position: absolute; border-radius: 20px; overflow: hidden; background: #222; }
.z14 .v img { width: 100%; height: 100%; object-fit: cover; }
.z14 .v .gr { position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgba(0,0,0,.78)); }
.z14 .v .play { position: absolute; display: grid; place-items: center; border-radius: 50%; }
.z14 .v .t { position: absolute; left: 22px; right: 22px; bottom: 20px; } .z14 .v .t p { font-weight: 600; font-size: 17px; line-height: 1.3; } .z14 .v .t span { display: block; margin-top: 8px; font-size: 13px; color: #c3c0b8; }
.z14 .v .d { position: absolute; right: 16px; top: 16px; font: 500 12px/1 "JetBrains Mono"; background: rgba(0,0,0,.55); padding: 6px 8px; border-radius: 6px; }
.z14 .ft { left: 72px; top: 150px; width: 712px; height: 680px; } .z14 .ft .play { left: 50%; top: 44%; transform: translate(-50%, -50%); }
.z14 .ft .t p { font: 400 36px/1.15 "Instrument Serif"; font-weight: 400; } .z14 .ft .t { left: 36px; bottom: 32px; right: 36px; }
.z14 .sd { top: 150px; width: 176px; height: 680px; } .z14 .sd .play { left: 50%; top: 38%; transform: translate(-50%, -50%); }`,
      html: `<div class="stage z14">
  <h2>Hear it from our students <span>· 14 minutes of video</span></h2>
  <figure class="v ft">${img("denim", "", 1200, "&h=1100&crop=faces", "Video of Mariam Saeed")}<div class="gr"></div>${play(84)}<span class="d">2:20</span><figcaption class="t"><p>“I passed the B2 exam on my first try and got the job in Riyadh.”</p><span>Mariam Saeed · Pharmacist, Karachi · captions on</span></figcaption></figure>
  ${side.map(([k, n, r, q, d], i) => `<figure class="v sd" style="left:${812 + i * 190}px">${img(k, "", 420, "&h=1500&crop=faces", `Video of ${n}`)}<div class="gr"></div>${play(52)}<span class="d">${d}</span><figcaption class="t"><p>“${q}”</p><span>${n} · ${r}</span></figcaption></figure>`).join("")}
</div>`,
    };
  },

  "name-spines": () => {
    const sp = [["AMNA", "01", "#2c2723"], ["SANA", "02", "#3a2e28"], ["HIRA", "03", "#2a3029"]];
    const sp2 = [["MEHR", "05", "#33282e"], ["ZOYA", "06", "#2b2a33"]];
    const spine = ([n, i, bg]) => `<div class="sp" style="background:${bg}"><span class="i">${i}</span><span class="nm">${n}</span></div>`;
    return {
      css: `.z15 { background: #151311; color: #efe7dc; }
.z15 h2 { position: absolute; left: 80px; top: 64px; font: 400 52px/1.05 "Instrument Serif"; } .z15 .sub { position: absolute; right: 80px; top: 84px; color: #9a9184; font-size: 15px; }
.z15 .shelf { position: absolute; left: 80px; right: 80px; top: 170px; bottom: 72px; display: flex; gap: 10px; }
.z15 .sp { width: 92px; border-radius: 14px; position: relative; }
.z15 .sp .i { position: absolute; left: 0; right: 0; top: 22px; text-align: center; font: 500 12px/1 "JetBrains Mono"; color: #9a9184; }
.z15 .sp .nm { position: absolute; left: 50%; bottom: 30px; transform: translateX(-50%) rotate(180deg); writing-mode: vertical-rl; font: 800 30px/1 "Archivo"; font-stretch: 70%; letter-spacing: .12em; color: #efe7dc; }
.z15 .op { flex: 1; position: relative; border-radius: 14px; overflow: hidden; }
.z15 .op img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; }
.z15 .op .q { position: absolute; left: 0; right: 0; bottom: 0; padding: 120px 40px 36px; background: linear-gradient(transparent, rgba(12,10,8,.9) 45%); }
.z15 .op blockquote { font: 400 36px/1.15 "Instrument Serif"; max-width: 640px; }
.z15 .op p { margin-top: 14px; color: #c9bfb1; font-size: 15px; } .z15 .op .i { position: absolute; left: 24px; top: 22px; font: 500 12px/1 "JetBrains Mono"; color: #fff; }`,
      html: `<div class="stage z15">
  <h2>The brides behind the shoots</h2><p class="sub">Laila Studio · Lahore · 2019–2026</p>
  <div class="shelf">${sp.map(spine).join("")}<figure class="op">${img("ruffle", "", 1200, "&h=1300&crop=faces", "Laiba Tariq in a white ruffled top")}<span class="i">04 · LAIBA</span><figcaption class="q"><blockquote>“They shot our nikah in the rain and the photos under the umbrellas are the best part of the album.”</blockquote><p>Laiba Tariq · nikah in Model Town, July 2025</p></figcaption></figure>${sp2.map(spine).join("")}</div>
</div>`,
    };
  },

  "framed-wall": () => {
    const fr = [["latte", 210, 260, 660, 100, "Hira &amp; Taimur, March", "#1b1915", 1.5], ["peaks", 290, 210, 910, 80, "The view from table 6", "#8a6a45", -1], ["cafe", 200, 170, 1220, 130, "Our 40th, by Asad", "#1b1915", 2], ["pour", 190, 240, 690, 470, "Zoya, first pour-over", "#8a6a45", -2], ["ridge", 300, 220, 930, 440, "Snow day, January", "#1b1915", .5], ["lake", 170, 210, 1250, 480, "Dad's 70th walk", "#8a6a45", -1.5]];
    return {
      css: `.z16 { background: #ece3d4; color: #2a231b; }
.z16 .lb { position: absolute; left: 96px; top: 210px; color: #8a7a62; }
.z16 blockquote { position: absolute; left: 96px; top: 252px; width: 470px; font: 400 44px/1.14 "Instrument Serif"; }
.z16 .who { position: absolute; left: 96px; top: 560px; width: 440px; font-size: 16px; color: #6e6152; } .z16 .who b { color: #2a231b; font-weight: 600; }
.z16 .fr { position: absolute; padding: 14px; background: #fbf8f1; box-shadow: 0 0 0 5px var(--m), 0 18px 30px -18px rgba(40,25,10,.5); }
.z16 .fr img { width: 100%; height: 100%; object-fit: cover; }
.z16 .fr figcaption { position: absolute; left: 0; right: 0; top: calc(100% + 16px); text-align: center; font: 500 25px/1 "Caveat"; color: #4a3f31; }`,
      html: `<div class="stage z16">
  <p class="lb cap">From the guestbook · Kahwa House, Nathia Gali</p>
  <blockquote>“We came up for a weekend in 2019 and now we bring the whole family every winter, because table 6 is still ours.”</blockquote>
  <p class="who"><b>The Qureshis</b>, Karachi · photos sent in by guests, hung by the fireplace</p>
  ${fr.map(([k, w, h, x, y, c, m, r]) => `<figure class="fr" style="left:${x - 40}px;top:${y + 30}px;width:${w}px;height:${h}px;--m:${m};transform:rotate(${r}deg)">${img(k, "", 520, "", c.replace("&amp;", "and"))}<figcaption>${c}</figcaption></figure>`).join("")}
</div>`,
    };
  },

  // ---------------- editorial ----------------
  "newspaper-columns": () => {
    const cols = [["Nine days instead of two", "KARACHI, MARCH", "We came for a weekend and stayed for nine days. Nobody at the front desk minded rearranging three bookings so we could keep the corner room with the view of Rakaposhi, and the cook learned that our son eats his apricots without the stones.", "The Qureshi family"], ["Bread from the clay oven", "LAHORE, JUNE", "Every morning there was bread from the tandoor in the courtyard and a pot of salt tea that the owner's mother makes herself. I have stayed in hotels with ten times the rooms and none of them fed me like this.", "Amna Rafiq"], ["They knew our names", "DUBAI, OCTOBER", "By the second day the staff knew our names and our coffee. When the road to Khunjerab closed, they called a driver they trust and packed us lunch, then refused to add it to the bill at checkout.", "Faisal &amp; Noor Kazmi"]];
    return {
      css: `.z17 { background: #f1ece1; color: #1e1a15; }
.z17 .mh { position: absolute; left: 96px; right: 96px; top: 48px; text-align: center; font: 500 136px/1 "Bodoni Moda"; letter-spacing: -.02em; }
.z17 .is { position: absolute; left: 96px; right: 96px; top: 206px; display: flex; justify-content: space-between; padding: 10px 0; border-top: 3px double #1e1a15; border-bottom: 1px solid #1e1a15; }
.z17 .cols { position: absolute; left: 96px; right: 96px; top: 286px; display: grid; grid-template-columns: repeat(3, 1fr); }
.z17 article { padding: 0 32px; border-left: 1px solid #c9c0ae; } .z17 article:first-child { padding-left: 0; border: 0; } .z17 article:last-child { padding-right: 0; }
.z17 h3 { font: 600 38px/1.06 "Bodoni Moda"; letter-spacing: -.01em; }
.z17 .dl { margin: 14px 0 16px; color: #7a705f; }
.z17 article p.t { font: 400 23px/1.5 "Instrument Serif"; text-align: justify; hyphens: auto; }
.z17 article p.t::first-letter { float: left; font: 600 76px/.8 "Bodoni Moda"; margin: 6px 8px 0 0; color: #8b3a1f; }
.z17 .by { margin-top: 16px; font: italic 400 18px/1.3 "Instrument Serif"; }`,
      html: `<div class="stage z17">
  <p class="mh">Kind Words</p>
  <div class="is cap"><span>Hunza Serai · Karimabad</span><span>Letters from guests</span><span>Spring 2026</span></div>
  <div class="cols">${cols.map(([h, d, t, b]) => `<article><h3>${h}</h3><p class="dl cap">${d}</p><p class="t">${t}</p><p class="by">— ${b}</p></article>`).join("")}</div>
</div>`,
    };
  },

  "framed-letter": () => ({
    css: `.z18 { background: #e6e1d8; color: #24211c; }
.z18 .ppr { position: absolute; left: 150px; top: 96px; width: 520px; height: 690px; background: #fdfaf2; transform: rotate(-3deg); box-shadow: 0 30px 50px -28px rgba(40,30,15,.5), 0 2px 0 #e9e2d2; padding: 64px 56px; background-image: linear-gradient(transparent 45px, #e7eef6 45px, #e7eef6 46px, transparent 46px); background-size: 100% 46px; background-position: 0 50px; }
.z18 .ppr::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: rgba(0,0,0,.06); box-shadow: 0 1px 6px rgba(0,0,0,.05); }
.z18 .ppr p { font: 400 34px/46px "Caveat"; color: #2b3a66; }
.z18 .pin { position: absolute; left: 96px; top: 640px; width: 150px; height: 190px; padding: 8px 8px 30px; background: #fff; transform: rotate(-7deg); box-shadow: 0 14px 24px -14px rgba(0,0,0,.45); }
.z18 .pin img { width: 100%; height: 100%; object-fit: cover; }
.z18 .lb { position: absolute; left: 830px; top: 200px; color: #857c6c; }
.z18 blockquote { position: absolute; left: 830px; right: 120px; top: 244px; font: 400 25px/1.55 "Instrument Serif"; font-size: 26px; }
.z18 .who { position: absolute; left: 830px; top: 640px; font: italic 400 20px/1.3 "Instrument Serif"; } .z18 .who span { display: block; font: 400 14px/1.4 "Instrument Sans"; color: #857c6c; font-style: normal; margin-top: 6px; }
.z18 .vw { position: absolute; left: 830px; top: 724px; height: 48px; padding: 0 22px; border: 1px solid #24211c; border-radius: 999px; display: flex; align-items: center; font-size: 15px; }`,
    html: `<div class="stage z18">
  <div class="ppr" role="img" aria-label="Handwritten letter from the Hashmi family, transcript beside it"><p>Dear Sana,<br>we have looked at our wedding album every night this week. My father, who never cries, held the photo of the mehndi for a long time and then asked for a copy for his office. Thank you for being quiet when we needed it and loud when the dhol started.<br>With love, the Hashmis</p></div>
  <div class="pin">${img("bride", "", 400, "&h=520&crop=faces", "")}</div>
  <p class="lb cap">A letter from the Hashmis</p>
  <blockquote>“Dear Sana, we have looked at our wedding album every night this week. My father, who never cries, held the photo of the mehndi for a long time and then asked for a copy for his office. Thank you for being quiet when we needed it and loud when the dhol started.”</blockquote>
  <p class="who">The Hashmi family<span>Wedding in Islamabad · letter received May 2026</span></p>
  <span class="vw">View the letter</span>
</div>`,
  }),

  "press-clippings": () => {
    const cl = [["THE LAHORE LEDGER", "Food, Sunday edition", "“The nihari is slow-cooked for eleven hours and tastes like it.”", "Ayesha Siddiqa", "Jan 2026", 0, 150, 280, -2, "#fbf8f0"], ["CITY FOOD REVIEW", "Best of the old city", "“The best breakfast inside the walled city, and the only one with a queue at 6 am that moves this fast.”", "Hamza Gilani", "Mar 2025", 310, 100, 390, 2, "#f6f2e6"], ["WEEKEND HERALD", "Where to eat now", "“Worth the walk through Delhi Gate on its own.”", "Nida Hassan", "Nov 2024", 730, 190, 270, -1, "#eceae3"], ["TABLE MAGAZINE", "Issue 41", "“A room full of families at midnight on a Tuesday, which tells you everything.”", "Omar Latif", "Aug 2025", 1030, 130, 270, 1.5, "#fbf8f0"]];
    return {
      css: `.z19 { background: #d9d2c4; color: #1d1a16; }
.z19 h2 { position: absolute; left: 96px; top: 64px; font: 400 54px/1 "Instrument Serif"; } .z19 .sub { position: absolute; right: 96px; top: 82px; color: #6f6656; font-size: 15px; }
.z19 .cl { position: absolute; padding: 26px 26px 24px; box-shadow: 0 16px 30px -18px rgba(30,20,10,.45); clip-path: polygon(0 2%, 6% 0, 14% 1.5%, 23% 0, 33% 1.2%, 44% 0, 55% 1.5%, 66% .2%, 77% 1.4%, 88% 0, 100% 1.5%, 100% 100%, 0 100%); }
.z19 .cl .mh { font: 800 15px/1 "Archivo"; font-stretch: 112%; letter-spacing: .14em; padding-bottom: 10px; border-bottom: 2px solid #1d1a16; }
.z19 .cl .sec { margin: 8px 0 18px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #6f6656; }
.z19 .cl blockquote { font: 400 30px/1.18 "Bodoni Moda"; letter-spacing: -.01em; }
.z19 .cl.big blockquote { font-size: 40px; }
.z19 .cl p.by { margin-top: 18px; font-size: 13px; color: #6f6656; display: flex; justify-content: space-between; }`,
      html: `<div class="stage z19">
  <h2>Dera Kitchen in print</h2><p class="sub">Inside Delhi Gate, Lahore · since 1987</p>
  ${cl.map(([m, s, q, w, d, x, y, wd, r, bg], i) => `<figure class="cl${i === 1 ? " big" : ""}" style="left:${80 + x}px;top:${y + 90}px;width:${wd}px;transform:rotate(${r}deg);background:${bg}"><p class="mh">${m}</p><p class="sec">${s}</p><blockquote>${q}</blockquote><p class="by"><span>${w}</span><span>${d}</span></p></figure>`).join("")}
</div>`,
    };
  },

  // ---------------- playful ----------------
  "sticky-notes": () => {
    const n = [["I made the robot say my name and then it said my sister's name wrong on purpose!", "Zara, 7", "#ffe77a", -5, 190, 330], ["We built the line-follower on Saturday and it went round the kitchen 40 times.", "Musa's dad", "#ffc4d6", 3, 470, 300], ["First toy he hasn't got bored of by Eid.", "Rabia, mum of 2", "#bdf0cf", -2, 750, 350], ["My class used 6 Bitbots for the science fair and we came second!!", "Ibrahim, 11", "#ffe77a", 5, 1030, 310], ["The instructions have pictures, so my 6 year old builds it alone.", "Hamid, Karachi", "#bdf0cf", 4, 330, 590], ["I can count to 100 in code now.", "Aliza, 8", "#ffc4d6", -4, 640, 600], ["Batteries last a whole term of after-school club.", "Ms. Fatima, teacher", "#ffe77a", -1, 930, 590]];
    return {
      css: `.z20 { background: #ffd4c2; color: #2b1d14; }
.z20 .big { position: absolute; left: -40px; right: -40px; top: 40px; text-align: center; font: 400 330px/1 "Pinyon Script"; color: #f5b69d; white-space: nowrap; }
.z20 .nt { position: absolute; width: 250px; height: 230px; padding: 24px 22px; box-shadow: 0 14px 18px -12px rgba(60,30,10,.35); display: flex; flex-direction: column; justify-content: space-between; }
.z20 .nt p { font: 600 25px/1.12 "Caveat"; } .z20 .nt span { font: 500 15px/1 "Instrument Sans"; opacity: .7; }
.z20 .tp { position: absolute; left: 50%; top: -12px; width: 90px; height: 26px; margin-left: -45px; background: rgba(255,255,255,.55); transform: rotate(-3deg); }`,
      html: `<div class="stage z20">
  <p class="big" aria-hidden="true">thank you</p>
  ${n.map(([q, w, c, r, x, y], i) => `<figure class="nt" style="left:${x}px;top:${y}px;background:${c};transform:rotate(${r}deg)">${i % 3 === 0 ? `<span class="tp"></span>` : ""}<p>${q}</p><span>${w}</span></figure>`).join("")}
</div>`,
    };
  },

  "avatar-orbit": () => {
    const at = (r, deg, k, s, on) => { const a = (deg * Math.PI) / 180; return `<span class="o${on ? " on" : ""}" style="left:${Math.round(260 + r * Math.cos(a) - s / 2)}px;top:${Math.round(260 + r * Math.sin(a) - s / 2)}px">${face(k, s)}</span>`; };
    const dots = [[150, 200, "#f2c14e"], [230, 30, "#7ce0b4"], [230, 260, "#ff8fab"], [150, 330, "#7ce0b4"], [230, 140, "#f2c14e"]];
    return {
      css: `.z21 { background: #0f1115; color: #eef0f4; }
.z21 h2 { position: absolute; left: 80px; top: 300px; width: 380px; font: 500 46px/1.08 "Instrument Sans"; letter-spacing: -.035em; }
.z21 .sub { position: absolute; left: 80px; top: 470px; width: 340px; color: #8c93a1; font-size: 16px; line-height: 1.5; }
.z21 .orb { position: absolute; left: 470px; top: 190px; width: 520px; height: 520px; }
.z21 .ring { position: absolute; border-radius: 50%; border: 1px solid rgba(255,255,255,.14); }
.z21 .mk { position: absolute; left: 210px; top: 210px; width: 100px; height: 100px; border-radius: 28px; background: #eef0f4; color: #0f1115; display: grid; place-items: center; font: 600 46px/1 "Instrument Serif"; }
.z21 .o { position: absolute; } .z21 .o .fc { box-shadow: 0 0 0 3px #0f1115; opacity: .85; } .z21 .o.on .fc { opacity: 1; box-shadow: 0 0 0 3px #0f1115, 0 0 0 5px #7ce0b4; }
.z21 .dt { position: absolute; width: 10px; height: 10px; border-radius: 50%; }
.z21 .ln { position: absolute; left: 920px; top: 448px; width: 110px; height: 1px; background: #7ce0b4; opacity: .6; }
.z21 .qc { position: absolute; left: 1030px; top: 340px; width: 330px; padding: 28px; border-radius: 20px; background: #181b21; border: 1px solid #2a2f38; }
.z21 .qc blockquote { font-size: 19px; line-height: 1.42; } .z21 .qc p { margin-top: 18px; font-size: 14px; color: #8c93a1; } .z21 .qc p b { color: #eef0f4; font-weight: 600; display: block; }`,
      html: `<div class="stage z21">
  <h2>9,000 teams plan their week on Tidewell</h2>
  <p class="sub">Hover or tab through the faces to read what each one wrote to us.</p>
  <div class="orb"><span class="ring" style="inset:0"></span><span class="ring" style="inset:80px"></span><span class="ring" style="inset:160px"></span><span class="mk">T</span>
    ${dots.map(([r, d, c]) => { const a = (d * Math.PI) / 180; return `<span class="dt" style="left:${Math.round(255 + r * Math.cos(a))}px;top:${Math.round(255 + r * Math.sin(a))}px;background:${c}"></span>`; }).join("")}
    ${[[260, 300, "tee", 56], [260, 15, "specs", 64, 1], [260, 95, "bun", 48], [260, 170, "afro", 56], [260, 230, "hoodie", 44], [180, 250, "darkHair", 48], [180, 60, "beard", 44], [180, 140, "ginger", 52], [100, 330, "laugh", 40], [100, 170, "stripes", 40]].map(([r, d, k, s, on]) => at(r, d, k, s, on)).join("")}
  </div>
  <span class="ln"></span>
  <figure class="qc"><blockquote>“We stopped holding Monday planning meetings. Everyone drags their week into Tidewell by 10 and we only talk about what's blocked.”</blockquote><p><b>Umer Farooq</b>Product lead, Qissa · team of 22</p></figure>
</div>`,
    };
  },

  // ---------------- ratings ----------------
  "rating-summary": () => {
    const bars = [[5, 82], [4, 12], [3, 4], [2, 1], [1, 1]];
    const rv = [["Fits a small balcony perfectly", "Hina Aslam", "Karachi", "Sheesham · natural oil · 2 chairs", "March 2026", 5, "Ordered two for a 4-foot balcony and they fit with room for the plant. The oil finish has survived one monsoon so far without going grey.", ["niches", "courtyard"], 14], ["Solid on an uneven floor", "Usman Sheikh", "Lahore", "Walnut stain · single", "February 2026", 4, "Solid and doesn't wobble on our uneven floor. Took 9 days to arrive instead of 7, but they called to tell me before I had to ask.", [], 6]];
    return {
      css: `.z22 { background: #f7f4ee; color: #1f1b15; }
.z22 h2 { position: absolute; left: 96px; top: 64px; font: 500 40px/1 "Instrument Sans"; letter-spacing: -.03em; } .z22 h2 span { color: #8a8273; font-size: 22px; letter-spacing: 0; }
.z22 .sum { position: absolute; left: 96px; top: 150px; width: 360px; }
.z22 .sc { font: 500 96px/1 "Instrument Sans"; letter-spacing: -.05em; } .z22 .sc small { font-size: 28px; color: #8a8273; letter-spacing: 0; }
.z22 .src { margin: 12px 0 28px; font-size: 15px; color: #6e665a; }
.z22 .br { display: grid; grid-template-columns: 22px 1fr 44px; align-items: center; gap: 12px; margin-bottom: 10px; font-size: 14px; color: #6e665a; }
.z22 .br i { height: 8px; border-radius: 4px; background: #e6dfd2; position: relative; overflow: hidden; } .z22 .br i b { position: absolute; inset: 0 auto 0 0; background: #c9822b; border-radius: 4px; }
.z22 .chips { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 8px; } .z22 .chips span { height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid #d8d0c1; display: flex; align-items: center; font-size: 14px; } .z22 .chips .on { background: #1f1b15; color: #f7f4ee; border-color: #1f1b15; }
.z22 .list { position: absolute; left: 560px; right: 96px; top: 150px; }
.z22 .rw { padding: 0 0 30px; margin-bottom: 30px; border-bottom: 1px solid #e3dccf; }
.z22 .rw h3 { margin-top: 10px; font: 600 20px/1.2 "Instrument Sans"; }
.z22 .meta { margin-top: 8px; font-size: 14px; color: #8a8273; } .z22 .meta .vf { color: #3d7a4c; font-weight: 500; }
.z22 .rw p.t { margin-top: 14px; font-size: 16px; line-height: 1.5; max-width: 700px; }
.z22 .ft { margin-top: 16px; display: flex; align-items: center; gap: 10px; font-size: 14px; color: #8a8273; }
.z22 .ft img { width: 64px; height: 64px; border-radius: 8px; object-fit: cover; } .z22 .ft .h { margin-left: auto; border: 1px solid #d8d0c1; border-radius: 999px; padding: 8px 14px; }`,
      html: `<div class="stage z22">
  <h2>Reviews <span>1,284 for the Kaath balcony chair</span></h2>
  <div class="sum"><p class="sc">4.7<small> / 5</small></p>${stars(5, "#c9822b", 20)}<p class="src">From 1,284 verified buyers on kaath.pk, since 2023</p>
    ${bars.map(([s, p]) => `<div class="br"><span>${s}★</span><i><b style="width:${p}%"></b></i><span>${p}%</span></div>`).join("")}
    <div class="chips"><span class="on">All</span><span>Fit &amp; size</span><span>Finish</span><span>Delivery</span><span>With photos</span></div></div>
  <div class="list">${rv.map(([t, n, c, v, d, s, q, ph, h]) => `<article class="rw">${stars(s)}<h3>${t}</h3><p class="meta">${n} · ${c} · <span class="vf">Verified buyer</span> · ${v} · ${d}</p><p class="t">${q}</p><div class="ft">${ph.map((k) => img(k, "", 200, "&h=200", "Customer photo")).join("")}<span class="h">Helpful (${h})</span></div></article>`).join("")}</div>
</div>`,
    };
  },

  "stay-reviews": () => {
    const cards = [["villaPool", ["March", "3 nights", "2 adults", "Sea-view room"], "9", "Booking.com", "Woke up to the sea every morning and the staff had my coffee waiting by the pool before I asked.", "Amna R., Lahore"], ["beach", ["January", "5 nights", "2 adults, 2 kids", "Family villa"], "10", "Google", "The kids were in the water by 8 every day. Someone on the team always had an eye on them while we read.", "Faisal K., Dubai"], ["dining", ["December", "2 nights", "2 adults", "Garden room"], "9", "Tripadvisor", "Grilled hamour on the roof at sunset, then the chef came up to ask how we wanted it next time.", "Sarah M., London"]];
    return {
      css: `.z23 { background: #f4f1ea; color: #1c2321; }
.z23 .hd { position: absolute; left: 80px; top: 96px; width: 290px; }
.z23 .hd h2 { font: 400 52px/1.02 "Instrument Serif"; }
.z23 .hd .sc { margin-top: 44px; font: 500 88px/1 "Instrument Sans"; letter-spacing: -.05em; color: #1f6b5c; } .z23 .hd .sc small { font-size: 26px; color: #7d8682; letter-spacing: 0; }
.z23 .hd .src { margin-top: 12px; font-size: 15px; color: #66706c; line-height: 1.5; }
.z23 .hd a { display: inline-block; margin-top: 28px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
.z23 .row { position: absolute; left: 420px; right: 80px; top: 96px; align-items: start; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.z23 .cd { background: #fff; border-radius: 18px; overflow: hidden; display: flex; flex-direction: column; border: 1px solid #e4e0d6; }
.z23 .cd img { width: 100%; height: 330px; object-fit: cover; }
.z23 .cd .bd { padding: 20px 22px 24px; display: flex; flex-direction: column; flex: 1; }
.z23 .chips { display: flex; flex-wrap: wrap; gap: 6px; } .z23 .chips span { font-size: 12px; padding: 5px 9px; border-radius: 6px; background: #f0ece3; color: #4f5855; }
.z23 .s { margin-top: 18px; display: flex; align-items: baseline; gap: 10px; } .z23 .s b { font: 600 24px/1 "Instrument Sans"; color: #1f6b5c; } .z23 .s span { font-size: 13px; color: #7d8682; }
.z23 .cd p.q { margin-top: 12px; font-size: 18px; line-height: 1.48; flex: 1; } .z23 .cd .n { margin-top: 16px; font-size: 14px; font-weight: 600; }`,
      html: `<div class="stage z23">
  <div class="hd"><h2>Guests this season</h2><p class="sc">9.2<small> /10</small></p><p class="src">On Booking.com, from 640 reviews of stays in the last 12 months</p><a>Read all reviews</a></div>
  <div class="row">${cards.map(([k, ch, s, sr, q, n]) => `<figure class="cd">${img(k, "", 700, "&h=500", `Guest photo: ${ch[3]}`)}<div class="bd"><div class="chips">${ch.map((c) => `<span>${c}</span>`).join("")}</div><p class="s"><b>${s}/10</b><span>on ${sr}</span></p><p class="q">“${q}”</p><p class="n">${n}</p></div></figure>`).join("")}</div>
</div>`,
    };
  },
};
