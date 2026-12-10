// Live renders of every nav recipe for the Nav Lab: the header on the same 1440×900 stage as the hero renders
// (BASE_CSS) with a bit of the hero under it, real photos from Unsplash (each one checked by eye) and CSS/SVG drawings.
// Menus, panels and palettes really open and close: a [data-nv-toggle] button toggles .is-open on its [data-nv]
// root (the lab adds the script). Every class inside a render starts with `nv` so nothing collides with the shared
// lab chrome. Brands, people and prices are invented placeholders; real products are named as what they are.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  dental: "photo-1629909613654-28e377c37b09", kurta: "photo-1490481651871-ab68de25d43d", courtyard: "photo-1600566753190-17f0baa2a6c3",
  brick: "photo-1600585154340-be6161a56a0c", swatches: "photo-1561070791-2526d30994b5", sketch: "photo-1790861878557-ceac982b7c4b",
  notes: "photo-1702294469103-d684deb28316", wheat: "photo-1500937386664-56d1dfef3854", peaks: "photo-1506905925346-21bda4d32df4",
  suite: "photo-1582719478250-c89cae4dc85b", meeting: "photo-1517048676732-d65bc937f952", suit: "photo-1560250097-0b93528c311a",
  ruffle: "photo-1609505848912-b7c3b8b4beda", rose: "photo-1594633312681-425c7b97ccd1", dining: "photo-1414235077428-338989a2e8c0",
  niches: "photo-1618221195710-dd6b41faaea6", house: "photo-1512917774080-9991f1c4c750", villa: "photo-1566073771259-6a8506099945",
  cafe: "photo-1453614512568-c4024d13c247", pour: "photo-1442512595331-e89e73853f31", beans: "photo-1561986810-4f3ba2f46ceb",
  latte: "photo-1509042239860-f550ce710b93", dance: "photo-1524594152303-9fd13543fe6e", night: "photo-1519681393784-d120267933ba",
  lake: "photo-1501785888041-af3ef285b470", ridge: "photo-1464822759023-fed622ff2c3b", ev: "photo-1560958089-b8a1929cea89",
  library: "photo-1521587760476-6c12a4b040da", window: "photo-1738511980236-c670a95a3970",
};
export const NPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 1200, extra = "", alt = "") => `<img class="${cls}" src="${NPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;

/** A second text face for the Nav renders: Newsreader for mastheads and editorial menus. */
export const NAV_FONTS = "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&display=swap";

/** Line icons, shared with the phone renders. */
const sv = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
export const NICON = {
  search: sv(`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>`),
  bag: sv(`<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>`),
  user: sv(`<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5"/>`),
  heart: sv(`<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>`),
  phone: sv(`<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 005.2 5.2l1.3-2 4 1.5v3a2 2 0 01-2 2A16 16 0 014.5 5.5a2 2 0 012-2z"/>`),
  clock: sv(`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`),
  pin: sv(`<path d="M12 21s-6.5-6-6.5-11.2a6.5 6.5 0 0113 0C18.5 15 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>`),
  home: sv(`<path d="M4 11l8-6.5 8 6.5"/><path d="M6 10v10h12V10"/>`),
  cup: sv(`<path d="M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 010 5H16M8 3.5v2M11 3v2.5"/>`),
  star: sv(`<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>`),
  ticket: sv(`<path d="M4 8V5.5h16V8a2.5 2.5 0 000 5v5.5H4V13a2.5 2.5 0 000-5z"/><path d="M14 6v12" stroke-dasharray="2 2"/>`),
  menu: sv(`<path d="M4 8h16M4 16h16"/>`),
  more: sv(`<circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/>`),
  chev: sv(`<path d="M9 6l6 6-6 6"/>`),
  down: sv(`<path d="M6 9l6 6 6-6"/>`),
  back: sv(`<path d="M15 6l-6 6 6 6"/>`),
  close: sv(`<path d="M6 6l12 12M18 6L6 18"/>`),
  arrow: sv(`<path d="M5 12h14M13 6l6 6-6 6"/>`),
  gh: sv(`<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.4a3 3 0 00-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 00-1.3-3.2 4.3 4.3 0 00-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 00-6 0C6.5 2.6 5.5 2.9 5.5 2.9a4.3 4.3 0 00-.1 3.2A4.6 4.6 0 004.1 9.3c0 4.7 2.8 5.7 5.5 6a3 3 0 00-.8 2.3V21"/>`),
  doc: sv(`<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>`),
  grid: sv(`<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>`),
  card: sv(`<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>`),
  users: sv(`<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M16 6.5a3 3 0 010 5.6M18 14.8c1.3.7 2.1 2 2.5 4.2"/>`),
  chart: sv(`<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/>`),
};

export const NAV_BASE_CSS = `
.stage p, .stage h1, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage svg { display: block; width: 22px; height: 22px; flex: none; }
.stage button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
.stage .nvx-h { position: absolute; left: 0; right: 0; top: 0; z-index: 6; display: flex; align-items: center; }
.stage .nvx-l { display: flex; align-items: center; }
.stage .nvx-cur { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 9px; }
.stage .nvx-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 44px; padding: 0 22px; font-weight: 600; font-size: 15px; white-space: nowrap; }
.stage .nvx-ic { display: inline-flex; align-items: center; gap: 8px; }
.stage .nvx-badge { display: inline-grid; place-items: center; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 10px; font: 700 11px/1 "Instrument Sans"; }
.stage .nvx-tag { position: absolute; z-index: 20; display: inline-flex; align-items: center; gap: 8px; padding: 7px 11px; border-radius: 4px; background: #15130f; color: #f1eee7; font: 500 12px/1.2 "JetBrains Mono", monospace; letter-spacing: .04em; white-space: nowrap; }
.stage .nvx-tag::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #d24f29; }
.stage .nvx-ov { visibility: hidden; opacity: 0; transition: opacity .25s ease, visibility 0s .25s, transform .3s cubic-bezier(.22,1,.36,1); }
.stage.is-open .nvx-ov { visibility: visible; opacity: 1; transition: opacity .25s ease, transform .35s cubic-bezier(.22,1,.36,1); }
.stage .nvx-shut { transition: opacity .25s ease; } .stage.is-open .nvx-shut { opacity: 0; pointer-events: none; }
.stage .nvx-lo { display: none; } .stage.is-open .nvx-lo { display: inline; } .stage.is-open .nvx-lc { display: none; }
.stage .nvx-mono { font-family: "JetBrains Mono", monospace; }
@media (prefers-reduced-motion: reduce) { .stage .nvx-ov, .stage.is-open .nvx-ov { transition: none; } }
`;

const tag = (text, pos) => `<span class="nvx-tag" style="${pos}">${text}</span>`;
const tog = (cls, label = "Menu", extra = "") => `<button type="button" class="${cls}" data-nv-toggle aria-expanded="false"${extra}><span class="nvx-lc">${label}</span><span class="nvx-lo">Close</span></button>`;

export const RENDERS = {
  // ---------------- bar ----------------
  "ruled-classic": () => ({
    css: `.nv01 { background: #f5f3ee; color: #14302c; }
.nv01 .nvx-h { height: 84px; margin: 0 96px; border-bottom: 1px solid rgba(20,48,44,.14); justify-content: space-between; }
.nv01 .nv-w { font: 600 23px/1 Fraunces; letter-spacing: -.02em; } .nv01 .nv-w span { color: #2c7a6f; }
.nv01 .nvx-l { gap: 34px; font-size: 15.5px; font-weight: 500; } .nv01 .nvx-cur { text-decoration-color: #2c7a6f; }
.nv01 .nvx-btn { margin-left: 10px; background: #14302c; color: #f5f3ee; border-radius: 6px; }
.nv01 .nv-hero { position: absolute; left: 96px; right: 96px; top: 150px; bottom: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
.nv01 h1 { margin-top: 70px; font: 400 66px/1.02 Fraunces; letter-spacing: -.035em; } .nv01 .nv-p { margin-top: 26px; max-width: 470px; font-size: 18px; line-height: 1.55; color: #4a5f5b; }
.nv01 .nv-img { width: 100%; height: 100%; object-fit: cover; border-radius: 10px 10px 0 0; }`,
    html: `<div class="stage nv01" data-nv>
  <header class="nvx-h"><span class="nv-w">Shifa <span>Dental</span></span><nav class="nvx-l" aria-label="Main"><span>Treatments</span><span>Our dentists</span><span class="nvx-cur" aria-current="page">Prices</span><span>Visit</span><span class="nvx-btn">Book a visit</span></nav></header>
  <div class="nv-hero"><div><h1>Prices, written down before you sit in the chair.</h1><p class="nv-p">Every treatment at the Gulberg clinic with its price in rupees, what it includes and how long it takes.</p></div>${img("dental", "nv-img", 1100, "", "A treatment room at the clinic")}</div>
  ${tag("Sticky · hairline appears after 8px of scroll", "left:96px;top:96px")}
</div>`,
  }),

  "centred-split": () => ({
    css: `.nv02 { background: #2a211c; color: #fbf6ef; }
.nv02 .nv-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
.nv02 .nv-scrim { position: absolute; inset: 0; background: linear-gradient(rgba(20,14,10,.55), rgba(20,14,10,0) 26%, rgba(20,14,10,0) 55%, rgba(20,14,10,.55)); }
.nv02 .nvx-h { height: 92px; padding: 0 56px; display: grid; grid-template-columns: 1fr auto 1fr; border-bottom: 1px solid rgba(251,246,239,.28); font: 500 12.5px/1 "Instrument Sans"; letter-spacing: .14em; text-transform: uppercase; }
.nv02 .nvx-l { gap: 36px; } .nv02 .nv-r { justify-content: flex-end; } .nv02 .nvx-cur { text-decoration-thickness: 1px; text-underline-offset: 8px; }
.nv02 .nv-logo { font: 400 34px/1 "Bodoni Moda"; letter-spacing: .32em; text-transform: uppercase; padding-left: .32em; }
.nv02 .nvx-badge { background: #fbf6ef; color: #2a211c; margin-left: 6px; }
.nv02 .nv-cap { position: absolute; left: 56px; bottom: 64px; } .nv02 .nv-cap p { font: 500 12px/1 "JetBrains Mono"; letter-spacing: .12em; text-transform: uppercase; }
.nv02 .nv-cap h1 { margin-top: 18px; font: 400 76px/.98 "Bodoni Moda"; } .nv02 .nv-cap h1 em { display: block; font-style: italic; }`,
    html: `<div class="stage nv02" data-nv>
  ${img("kurta", "nv-bg", 1600, "", "")}<div class="nv-scrim"></div>
  <header class="nvx-h"><nav class="nvx-l" aria-label="Shop"><span class="nvx-cur">Women</span><span>Bridal</span><span>Unstitched</span></nav><span class="nv-logo">Zarnish</span><div class="nvx-l nv-r"><span>Stories</span><span>Search</span><span>Account</span><span class="nvx-ic">Bag<span class="nvx-badge">2</span></span></div></header>
  <div class="nv-cap"><p>Winter 2026 · hand-block printed</p><h1>The Indigo<em>Edit</em></h1></div>
  ${tag("Logo truly centred: grid 1fr auto 1fr", "right:56px;top:112px")}
</div>`,
  }),

  "index-numbered": () => ({
    css: `.nv03 { background: #eceae4; color: #161616; }
.nv03 .nvx-h { height: 64px; padding: 0 40px; display: grid; grid-template-columns: repeat(12, 1fr); gap: 0 20px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .02em; }
.nv03 .nv-n { color: rgba(22,22,22,.45); margin-right: 8px; } .nv03 .on, .nv03 .on .nv-n { color: #c4421a; }
.nv03 .nv-name { grid-column: 1 / span 3; font: 600 15px/1 "Instrument Sans"; letter-spacing: 0; } .nv03 .nv-t { grid-column: 12; text-align: right; color: rgba(22,22,22,.55); }
.nv03 .nv-img { position: absolute; left: 40px; right: 40px; top: 64px; height: 640px; width: calc(100% - 80px); object-fit: cover; }
.nv03 .nv-foot { position: absolute; left: 40px; right: 40px; top: 726px; display: grid; grid-template-columns: repeat(12, 1fr); gap: 20px; }
.nv03 h1 { grid-column: 1 / span 7; font: 500 58px/1 Archivo; font-stretch: 85%; letter-spacing: -.02em; } .nv03 .nv-meta { grid-column: 9 / -1; font: 500 13px/1.6 "JetBrains Mono"; color: rgba(22,22,22,.6); }`,
    html: `<div class="stage nv03" data-nv>
  <header class="nvx-h"><span class="nv-name">Noor Studio</span><span style="grid-column:4 / span 2" class="on" aria-current="page"><span class="nv-n">01</span>Work</span><span style="grid-column:6 / span 2"><span class="nv-n">02</span>Studio</span><span style="grid-column:8 / span 2"><span class="nv-n">03</span>Journal</span><span style="grid-column:10 / span 2"><span class="nv-n">04</span>Contact</span><span class="nv-t">LHR 14:32</span></header>
  ${img("courtyard", "nv-img", 1600, "", "A courtyard house by the studio")}
  <div class="nv-foot"><h1>Courtyard House, DHA</h1><p class="nv-meta">Residence · 2025<br>420 m² on a 1-kanal plot<br>Brick, lime plaster, teak</p></div>
</div>`,
  }),

  "plain-text-row": () => ({
    css: `.nv04 { background: #fbfaf7; color: #1b1b1b; font: 400 18px/1.55 Newsreader, Georgia, serif; }
.nv04 .nvx-h { position: absolute; left: 160px; right: 160px; top: 48px; gap: 28px; }
.nv04 .nv-me { font-weight: 600; margin-right: 22px; } .nv04 .nv-a { color: #1b1b1b; text-decoration: underline; text-decoration-color: rgba(27,27,27,.35); text-underline-offset: 4px; }
.nv04 .nv-a.on { text-decoration: none; font-weight: 600; } .nv04 .nv-dot { color: rgba(27,27,27,.4); }
.nv04 .nv-intro { position: absolute; left: 160px; top: 170px; width: 700px; font-size: 30px; line-height: 1.35; letter-spacing: -.01em; }
.nv04 .nv-grid { position: absolute; left: 160px; right: 160px; top: 380px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.nv04 .nv-grid img { width: 100%; height: 340px; object-fit: cover; } .nv04 .nv-grid p { margin-top: 10px; font-size: 15px; color: #6b6b6b; }`,
    html: `<div class="stage nv04" data-nv>
  <header class="nvx-h"><span class="nv-me">Hina Qureshi</span><nav class="nvx-l" style="gap:22px" aria-label="Main"><span class="nv-a on" aria-current="page">Work</span><span class="nv-dot">·</span><span class="nv-a">Writing</span><span class="nv-dot">·</span><span class="nv-a">About</span><span class="nv-dot">·</span><span class="nv-a">hina@qureshi.studio</span></nav></header>
  <p class="nv-intro">I design typefaces and identities for Urdu and Latin together. Currently drawing a Naskh for a Karachi newspaper.</p>
  <div class="nv-grid"><figure>${img("swatches", "", 700, "", "")}<p>Rang paint identity, 2025</p></figure><figure>${img("sketch", "", 700, "", "")}<p>Qalam Naskh, in progress</p></figure><figure>${img("notes", "", 700, "", "")}<p>Notes on bilingual menus</p></figure></div>
  ${tag("No bar, no button: links are words", "right:160px;top:52px")}
</div>`,
  }),

  "masthead-condense": () => ({
    css: `.nv05 { background: #f3efe6; color: #1c1a16; }
.nv05 .nv-mh { position: absolute; left: 80px; right: 80px; top: 34px; text-align: center; }
.nv05 .nv-name { font: 500 98px/.9 Newsreader; letter-spacing: -.035em; } .nv05 .nv-date { margin-top: 14px; font: 500 12.5px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #6d665a; }
.nv05 .nv-rule { margin-top: 18px; border-top: 3px double #1c1a16; border-bottom: 1px solid #1c1a16; height: 5px; }
.nv05 .nv-sec { display: flex; justify-content: center; gap: 44px; padding: 16px 0; border-bottom: 1px solid rgba(28,26,22,.2); font: 600 13px/1 "Instrument Sans"; letter-spacing: .12em; text-transform: uppercase; align-items: center; }
.nv05 .nv-sec .on { box-shadow: 0 -17px 0 -14px #b3261e; } .nv05 .nv-don { margin-left: 30px; border: 1.5px solid #1c1a16; height: 38px; padding: 0 18px; display: inline-flex; align-items: center; }
.nv05 .nv-lead { position: absolute; left: 80px; right: 80px; top: 296px; display: grid; grid-template-columns: 1.3fr 1fr; gap: 48px; }
.nv05 .nv-lead img { width: 100%; height: 420px; object-fit: cover; } .nv05 .nv-k { font: 600 12px/1 "Instrument Sans"; letter-spacing: .12em; text-transform: uppercase; color: #b3261e; }
.nv05 .nv-lead h1 { margin-top: 16px; font: 400 46px/1.05 Newsreader; letter-spacing: -.02em; } .nv05 .nv-lead .nv-p { margin-top: 18px; font: 400 18px/1.6 Newsreader; color: #4b463d; }
.nv05 .nv-slim { position: absolute; left: 80px; right: 80px; bottom: 26px; height: 54px; display: flex; align-items: center; justify-content: space-between; padding: 0 22px; background: #f3efe6; box-shadow: 0 10px 30px -12px rgba(28,26,22,.35), 0 0 0 1px rgba(28,26,22,.15); font: 600 12px/1 "Instrument Sans"; letter-spacing: .1em; text-transform: uppercase; }
.nv05 .nv-slim b { font: 500 22px/1 Newsreader; letter-spacing: -.02em; text-transform: none; } .nv05 .nv-slim span { display: flex; gap: 28px; }`,
    html: `<div class="stage nv05" data-nv>
  <header class="nv-mh"><p class="nv-name">The Khaka Report</p><p class="nv-date">Vol. 4 · Lahore · Thursday 10 December 2026</p><div class="nv-rule"></div>
  <nav class="nv-sec" aria-label="Sections"><span class="on" aria-current="page">Field notes</span><span>Water</span><span>Schools</span><span>Health</span><span>The numbers</span><span class="nv-don">Donate</span></nav></header>
  <div class="nv-lead">${img("wheat", "", 1000, "", "")}<div><p class="nv-k">Field notes · Okara</p><h1>Forty farmers, one shared thresher, and no middleman this harvest.</h1><p class="nv-p">How smallholders outside Okara pooled their wheat and sold it at the mandi rate for the first time.</p></div></div>
  <div class="nv-slim" aria-hidden="true"><b>The Khaka Report</b><span><i style="font-style:normal;color:#b3261e">Field notes</i><i style="font-style:normal">Water</i><i style="font-style:normal">Schools</i><i style="font-style:normal">Health</i><i style="font-style:normal">Donate</i></span></div>
  ${tag("After scroll: the masthead condenses to this slim bar", "left:80px;bottom:92px")}
</div>`,
  }),

  // ---------------- float ----------------
  "floating-pill": () => ({
    css: `.nv06 { background: #f4f4f1; color: #10141c; }
.nv06 .nv-pill { position: absolute; left: 50%; top: 18px; transform: translateX(-50%); z-index: 6; display: flex; align-items: center; gap: 28px; height: 60px; padding: 0 8px 0 22px; border-radius: 999px; background: rgba(255,255,255,.72); backdrop-filter: blur(14px) saturate(1.4); box-shadow: 0 0 0 1px rgba(16,20,28,.1), 0 18px 40px -20px rgba(16,20,28,.35); font-size: 15px; font-weight: 500; }
.nv06 .nv-logo { display: flex; align-items: center; gap: 8px; font-weight: 700; letter-spacing: -.02em; font-size: 17px; } .nv06 .nv-logo i { width: 20px; height: 20px; border-radius: 6px; background: #1f6f5c; }
.nv06 .nv-chip { background: #10141c; color: #fff; padding: 9px 14px; border-radius: 999px; } .nv06 .nvx-btn { height: 44px; border-radius: 999px; background: #1f6f5c; color: #fff; }
.nv06 .nv-hero { position: absolute; left: 120px; top: 190px; width: 560px; } .nv06 h1 { font: 600 62px/1.02 "Bricolage Grotesque"; letter-spacing: -.04em; }
.nv06 .nv-p { margin-top: 22px; font-size: 18px; line-height: 1.55; color: #4a5160; }
.nv06 .nv-app { position: absolute; left: 760px; right: -40px; top: 150px; bottom: -40px; border-radius: 16px; background: #fff; box-shadow: 0 0 0 1px rgba(16,20,28,.08), 0 40px 80px -40px rgba(16,20,28,.4); padding: 34px; }
.nv06 .nv-row { display: grid; grid-template-columns: 1.6fr 1fr 1fr .8fr; gap: 16px; padding: 16px 0; border-bottom: 1px solid #eceef1; font-size: 15px; } .nv06 .nv-row b { font-weight: 600; } .nv06 .nv-ok { color: #1f6f5c; font-weight: 600; } .nv06 .nv-due { color: #b5531d; font-weight: 600; }
.nv06 .nv-th { color: #7a8190; font-size: 12.5px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }`,
    html: `<div class="stage nv06" data-nv>
  <header class="nv-pill"><span class="nv-logo"><i></i>Ledgerly</span><span class="nv-chip" aria-current="page">Product</span><span>Pricing</span><span>Customers</span><span>Changelog</span><span class="nvx-btn">Try it free</span></header>
  <div class="nv-hero"><h1>Invoices your accountant won't send back.</h1><p class="nv-p">FBR-ready invoices, payroll on the 1st and a P&amp;L that adds up, for shops of 2 to 50 people.</p></div>
  <div class="nv-app"><div class="nv-row nv-th"><span>Invoice</span><span>Amount</span><span>Due</span><span>Status</span></div>${[["INV-0412 · Chenab Textiles", "Rs 184,000", "12 Dec", "Paid", 1], ["INV-0413 · Mehran Foods", "Rs 62,500", "15 Dec", "Due", 0], ["INV-0414 · Saeed & Sons", "Rs 9,800", "18 Dec", "Paid", 1], ["INV-0415 · Rang Paints", "Rs 241,300", "20 Dec", "Due", 0], ["INV-0416 · Nawab Bakers", "Rs 33,150", "22 Dec", "Paid", 1]].map(([a, b, c, d, ok]) => `<div class="nv-row"><b>${a}</b><span>${b}</span><span>${c}</span><span class="${ok ? "nv-ok" : "nv-due"}">${d}</span></div>`).join("")}</div>
  ${tag("Fixed 18px from the top · the page scrolls under it", "left:120px;top:110px")}
</div>`,
  }),

  "transparent-solidify": () => ({
    css: `.nv07 { background: #1a1d1f; color: #fff; }
.nv07 .nv-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nv07 .nv-scrim { position: absolute; left: 0; right: 0; top: 0; height: 200px; background: linear-gradient(rgba(10,12,14,.55), rgba(10,12,14,0)); }
.nv07 .nv-scrim2 { position: absolute; left: 0; right: 0; bottom: 0; height: 420px; background: linear-gradient(rgba(10,12,14,0), rgba(10,12,14,.6)); }
.nv07 .nvx-h { height: 96px; padding: 0 64px; justify-content: space-between; font-size: 16px; font-weight: 500; }
.nv07 .nv-logo { font: 400 30px/1 Fraunces; letter-spacing: -.02em; } .nv07 .nvx-l { gap: 38px; } .nv07 .nvx-btn { border: 1.5px solid rgba(255,255,255,.85); border-radius: 999px; margin-left: 8px; }
.nv07 .nv-hero { position: absolute; left: 64px; bottom: 150px; } .nv07 h1 { font: 300 84px/.98 Fraunces; letter-spacing: -.035em; } .nv07 .nv-p { margin-top: 18px; font-size: 18px; opacity: .9; }
.nv07 .nv-solid { position: absolute; left: 64px; right: 64px; bottom: 34px; height: 70px; padding: 0 28px; display: flex; align-items: center; justify-content: space-between; background: #f6f2ea; color: #1f2420; border-radius: 4px; box-shadow: 0 20px 40px -20px rgba(0,0,0,.6); font-size: 15px; font-weight: 500; }
.nv07 .nv-solid .nvx-btn { background: #8b3a1e; color: #fff; border: 0; border-radius: 999px; height: 42px; }`,
    html: `<div class="stage nv07" data-nv>
  ${img("peaks", "nv-bg", 1700, "", "")}<div class="nv-scrim"></div><div class="nv-scrim2"></div>
  <header class="nvx-h"><span class="nv-logo">Dera Hunza</span><nav class="nvx-l" aria-label="Main"><span class="nvx-cur" aria-current="page">Rooms</span><span>Dining</span><span>Treks</span><span>Weddings</span><span>Getting here</span><span class="nvx-btn">Reserve</span></nav></header>
  <div class="nv-hero"><h1>Twelve rooms<br>facing Rakaposhi.</h1><p class="nv-p">Karimabad, 2,438 m · open April to November</p></div>
  <div class="nv-solid" aria-hidden="true"><span style="font:400 24px/1 Fraunces">Dera Hunza</span><span style="display:flex;gap:34px;align-items:center"><span>Rooms</span><span>Dining</span><span>Treks</span><span>Weddings</span><span>Getting here</span><span class="nvx-btn">Reserve</span></span></div>
  ${tag("Over the photo: white on a top scrim → after the hero: solid, 64px", "right:64px;bottom:120px")}
</div>`,
  }),

  "slim-autohide": () => ({
    css: `.nv08 { background: #f2f1ed; color: #141414; }
.nv08 .nvx-h { height: 52px; padding: 0 40px; justify-content: space-between; background: #f2f1ed; border-bottom: 1px solid rgba(20,20,20,.12); font-size: 14px; font-weight: 500; }
.nv08 .nv-logo { font: 700 18px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .nv08 .nvx-l { gap: 30px; } .nv08 .on::before { content: "●"; font-size: 8px; vertical-align: 2px; margin-right: 8px; color: #e0451f; }
.nv08 .nv-prog { position: absolute; left: 0; top: 50px; height: 2px; width: 38%; background: #e0451f; z-index: 7; }
.nv08 .nv-k { position: absolute; left: 40px; top: 110px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #6c6a64; }
.nv08 h1 { position: absolute; left: 40px; top: 140px; width: 1000px; font: 600 74px/.98 "Bricolage Grotesque"; letter-spacing: -.045em; }
.nv08 .nv-img { position: absolute; left: 40px; right: 40px; top: 330px; height: 570px; width: calc(100% - 80px); object-fit: cover; }
.nv08 .nv-ghost { position: absolute; right: 40px; top: 110px; text-align: right; font: 500 13px/1.7 "JetBrains Mono"; color: #6c6a64; }`,
    html: `<div class="stage nv08" data-nv>
  <header class="nvx-h"><span class="nv-logo">Ringsix</span><nav class="nvx-l" aria-label="Main"><span class="on" aria-current="page">Work</span><span>Approach</span><span>Journal</span><span>About</span></nav><span>Start a project →</span></header><i class="nv-prog" aria-hidden="true"></i>
  <p class="nv-k">Case study · Rahbar Health · 9 min read</p><h1>How a clinic chain cut its no-shows by a third.</h1>
  <p class="nv-ghost">Strategy · Product design<br>2025 · Lahore and Multan</p>
  ${img("meeting", "nv-img", 1600, "", "")}
  ${tag("Hides on scroll down · back on scroll up · 2px reading progress", "left:470px;top:62px")}
</div>`,
  }),

  // ---------------- utility ----------------
  "utility-strip": () => ({
    css: `.nv09 { background: #f7f5f0; color: #1b2433; }
.nv09 .nv-strip { position: absolute; left: 0; right: 0; top: 0; height: 40px; padding: 0 72px; display: flex; align-items: center; gap: 34px; background: #1b2433; color: #e9e6df; font-size: 13.5px; }
.nv09 .nv-strip svg { width: 16px; height: 16px; opacity: .8; } .nv09 .nv-strip .nvx-ic { gap: 8px; } .nv09 .nv-lang { margin-left: auto; display: flex; gap: 14px; } .nv09 .nv-lang b { font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
.nv09 .nvx-h { top: 40px; height: 84px; padding: 0 72px; justify-content: space-between; border-bottom: 1px solid rgba(27,36,51,.14); background: #f7f5f0; }
.nv09 .nv-logo { font: 500 26px/1 "Bodoni Moda"; letter-spacing: -.01em; } .nv09 .nv-logo small { display: block; margin-top: 5px; font: 500 10.5px/1 "Instrument Sans"; letter-spacing: .2em; text-transform: uppercase; color: #6b7280; }
.nv09 .nvx-l { gap: 32px; font-size: 15.5px; font-weight: 500; } .nv09 .nv-dd { display: inline-flex; align-items: center; gap: 4px; } .nv09 .nv-dd svg { width: 16px; height: 16px; }
.nv09 .nvx-btn { background: #7a2e2a; color: #fff; border-radius: 4px; margin-left: 6px; }
.nv09 .nv-hero { position: absolute; left: 72px; top: 200px; width: 620px; } .nv09 h1 { font: 400 62px/1.04 "Bodoni Moda"; letter-spacing: -.02em; } .nv09 .nv-p { margin-top: 24px; font-size: 18px; line-height: 1.55; color: #4b5563; }
.nv09 .nv-img { position: absolute; right: 72px; top: 170px; width: 520px; height: 730px; object-fit: cover; }`,
    html: `<div class="stage nv09" data-nv>
  <div class="nv-strip"><span class="nvx-ic">${NICON.phone}021 3587 2200</span><span class="nvx-ic">${NICON.clock}Open today 9:00–18:00</span><span class="nvx-ic">${NICON.pin}Clifton Block 5, Karachi</span><span class="nv-lang"><b lang="en">English</b><span lang="ur">اردو</span></span></div>
  <header class="nvx-h"><span class="nv-logo">Saya &amp; Co.<small>Advocates · since 1998</small></span><nav class="nvx-l" aria-label="Main"><span class="nv-dd">Practice areas${NICON.down}</span><span>Our lawyers</span><span class="nvx-cur" aria-current="page">Fees</span><span>Insights</span><span class="nvx-btn">Free 20-minute consultation</span></nav></header>
  <div class="nv-hero"><h1>Fixed fees for family and property cases.</h1><p class="nv-p">Khula, inheritance and tenancy, with the fee agreed in writing at the first meeting. Call the desk or book online.</p></div>
  ${img("suit", "nv-img", 900, "", "")}
  ${tag("Strip scrolls away · main bar sticks", "left:72px;top:140px")}
</div>`,
  }),

  "announcement-shop": () => ({
    css: `.nv10 { background: #fbf8f4; color: #231a16; }
.nv10 .nv-ann { position: absolute; left: 0; right: 0; top: 0; height: 38px; display: flex; align-items: center; justify-content: center; background: #5b2333; color: #fbeee9; font-size: 13.5px; font-weight: 500; }
.nv10 .nv-ann u { margin-left: 10px; text-underline-offset: 4px; } .nv10 .nv-x { position: absolute; right: 18px; top: 0; width: 38px; height: 38px; display: grid; place-items: center; } .nv10 .nv-x svg { width: 16px; height: 16px; }
.nv10 .nvx-h { top: 38px; height: 76px; padding: 0 48px; gap: 40px; border-bottom: 1px solid rgba(35,26,22,.12); background: #fbf8f4; font-size: 15px; font-weight: 500; }
.nv10 .nv-logo { font: 600 25px/1 "Bodoni Moda"; letter-spacing: .14em; } .nv10 .nvx-l { gap: 28px; } .nv10 .nv-sale { color: #b3261e; }
.nv10 .nv-search { margin-left: auto; display: flex; align-items: center; gap: 10px; width: 320px; height: 44px; padding: 0 16px; border-radius: 999px; background: #f0ebe4; color: #7a6d64; font-size: 14.5px; } .nv10 .nv-search svg { width: 18px; height: 18px; }
.nv10 .nv-ut { display: flex; gap: 22px; align-items: center; } .nv10 .nvx-badge { background: #5b2333; color: #fff; margin-left: -6px; margin-top: -14px; }
.nv10 .nv-grid { position: absolute; left: 48px; right: 48px; top: 146px; display: grid; grid-template-columns: 1.25fr 1fr 1fr; gap: 16px; height: 754px; }
.nv10 .nv-grid figure { position: relative; overflow: hidden; } .nv10 .nv-grid img { width: 100%; height: 100%; object-fit: cover; }
.nv10 .nv-grid figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 90px 22px 22px; background: linear-gradient(transparent, rgba(20,12,10,.62)); color: #fff; font-size: 15px; text-shadow: 0 1px 10px rgba(0,0,0,.4); } .nv10 .nv-grid figcaption b { display: block; font: 400 36px/1.05 "Bodoni Moda"; margin-bottom: 6px; }`,
    html: `<div class="stage nv10" data-nv>
  <div class="nv-ann">Free delivery across Pakistan over Rs 5,000 · Returns within 14 days<u>Details</u><span class="nv-x" aria-label="Dismiss">${NICON.close}</span></div>
  <header class="nvx-h"><span class="nv-logo">MAHRANG</span><nav class="nvx-l" aria-label="Main"><span>New in</span><span class="nvx-cur" aria-current="page">Women</span><span>Men</span><span>Unstitched</span><span class="nv-sale">Sale</span></nav><span class="nv-search">${NICON.search}Search lawn, kurta, dupatta…</span><span class="nv-ut">${NICON.user}${NICON.heart}<span class="nvx-ic">${NICON.bag}<span class="nvx-badge">2</span></span></span></header>
  <div class="nv-grid"><figure>${img("kurta", "", 1000, "", "")}<figcaption><b>Winter lawn</b>Three-piece, from Rs 8,490</figcaption></figure><figure>${img("ruffle", "", 800, "", "")}<figcaption><b>Co-ords</b>Shop 42 styles</figcaption></figure><figure>${img("rose", "", 800, "", "")}<figcaption><b>Dupattas</b>Hand-dyed chiffon</figcaption></figure></div>
  ${tag("Bag count: 'Bag, 2 items' for screen readers", "right:48px;top:126px")}
</div>`,
  }),

  "reserve-header": () => ({
    css: `.nv11 { background: #16110d; color: #f6ede1; }
.nv11 .nv-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .82; }
.nv11 .nv-scrim { position: absolute; inset: 0; background: linear-gradient(rgba(22,17,13,.75), rgba(22,17,13,.1) 30%, rgba(22,17,13,.2) 60%, rgba(22,17,13,.85)); }
.nv11 .nvx-h { height: 92px; padding: 0 60px; gap: 44px; font-size: 16px; font-weight: 500; }
.nv11 .nv-logo { font: 700 30px/1 Fraunces; letter-spacing: -.03em; font-variation-settings: "SOFT" 100; color: #f2b35b; } .nv11 .nvx-l { gap: 32px; }
.nv11 .nv-st { margin-left: auto; display: inline-flex; align-items: center; gap: 9px; height: 40px; padding: 0 16px; border-radius: 999px; background: rgba(246,237,225,.12); font-size: 14px; } .nv11 .nv-st i { width: 8px; height: 8px; border-radius: 50%; background: #5fd07a; box-shadow: 0 0 0 4px rgba(95,208,122,.2); }
.nv11 .nvx-btn { background: #f2b35b; color: #16110d; border-radius: 999px; }
.nv11 .nv-hero { position: absolute; left: 60px; bottom: 90px; } .nv11 h1 { font: 600 92px/.92 Fraunces; letter-spacing: -.045em; } .nv11 .nv-p { margin-top: 20px; font-size: 18px; opacity: .85; }`,
    html: `<div class="stage nv11" data-nv>
  ${img("dining", "nv-bg", 1700, "", "")}<div class="nv-scrim"></div>
  <header class="nvx-h"><span class="nv-logo">Koyla House</span><nav class="nvx-l" aria-label="Main"><span class="nvx-cur" aria-current="page">Menu</span><span>Visit</span><span>Private dining</span><span>Gift cards</span></nav><span class="nv-st"><i aria-hidden="true"></i>Open now · until 11:30pm</span><span class="nvx-btn">Reserve</span></header>
  <div class="nv-hero"><h1>Charcoal since 1986.</h1><p class="nv-p">Seekh, chops and karahi on MM Alam Road · tables for 2 to 40</p></div>
  ${tag("Status in words, not just a dot · phones get Call / Directions / Reserve at the bottom", "left:60px;top:108px")}
</div>`,
  }),

  // ---------------- mega ----------------
  "mega-columns": () => ({
    css: `.nv12 { background: #f4efe7; color: #2a2620; }
.nv12 .nv-bg { position: absolute; left: 0; right: 0; top: 80px; bottom: 0; width: 100%; height: calc(100% - 80px); object-fit: cover; }
.nv12 .nv-dim { position: absolute; left: 0; right: 0; top: 80px; bottom: 0; background: rgba(30,26,20,.28); }
.nv12 .nvx-h { height: 80px; padding: 0 56px; gap: 40px; background: #f4efe7; border-bottom: 1px solid rgba(42,38,32,.12); font-size: 15px; font-weight: 500; }
.nv12 .nv-logo { font: 500 26px/1 Fraunces; letter-spacing: -.02em; } .nv12 .nvx-l { gap: 30px; } .nv12 .nv-dd { display: inline-flex; align-items: center; gap: 5px; } .nv12 .nv-dd svg { width: 16px; height: 16px; transition: transform .25s; }
.nv12.is-open .nv-open svg { transform: rotate(180deg); } .nv12.is-open .nv-open { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 10px; }
.nv12 .nv-ut { margin-left: auto; display: flex; gap: 22px; align-items: center; } .nv12 .nvx-badge { background: #2a2620; color: #fff; margin-left: -6px; margin-top: -14px; }
.nv12 .nv-panel { position: absolute; left: 0; right: 0; top: 80px; z-index: 5; display: grid; grid-template-columns: repeat(3, 1fr) 1.15fr; gap: 40px; padding: 40px 56px 44px; background: #f4efe7; box-shadow: 0 30px 50px -30px rgba(30,26,20,.6); transform: translateY(-8px); }
.nv12.is-open .nv-panel { transform: none; }
.nv12 .nv-col h3 { font: 600 11.5px/1 "Instrument Sans"; letter-spacing: .14em; text-transform: uppercase; color: #8a7f70; margin-bottom: 16px; } .nv12 .nv-col li { padding: 8px 0; font-size: 15.5px; } .nv12 .nv-col li:first-of-type { font-weight: 600; }
.nv12 .nv-card { position: relative; height: 300px; overflow: hidden; } .nv12 .nv-card img { width: 100%; height: 100%; object-fit: cover; } .nv12 .nv-card p { position: absolute; left: 18px; bottom: 16px; color: #fff; font: 400 26px/1.1 Fraunces; text-shadow: 0 1px 12px rgba(0,0,0,.4); }`,
    html: `<div class="stage nv12 is-open" data-nv>
  ${img("niches", "nv-bg", 1600, "", "")}<div class="nv-dim nvx-ov"></div>
  <header class="nvx-h"><span class="nv-logo">Lakri &amp; Co.</span><nav class="nvx-l" aria-label="Main"><span>New in</span><button type="button" class="nv-dd nv-open" data-nv-toggle aria-expanded="true">Living${NICON.down}</button><span class="nv-dd">Dining${NICON.down}</span><span class="nv-dd">Bedroom${NICON.down}</span><span>Outdoor</span><span>Trade</span></nav><span class="nv-ut">${NICON.search}${NICON.user}<span class="nvx-ic">${NICON.bag}<span class="nvx-badge">1</span></span></span></header>
  <div class="nv-panel nvx-ov"><div class="nv-col"><h3>Seating</h3><ul><li>Shop all living</li><li>Sofas</li><li>Armchairs</li><li>Divans &amp; takhts</li><li>Ottomans</li></ul></div><div class="nv-col"><h3>Tables &amp; storage</h3><ul><li>Coffee tables</li><li>Side tables</li><li>Sheesham sideboards</li><li>Bookshelves</li></ul></div><div class="nv-col"><h3>Finish the room</h3><ul><li>Rugs</li><li>Lamps</li><li>Cushions</li><li>Brass &amp; ceramics</li></ul></div><div class="nv-card">${img("courtyard", "", 700, "", "")}<p>The courtyard edit →</p></div></div>
  ${tag("Opens on click (hover after 200ms) · Esc closes", "right:56px;bottom:40px")}
</div>`,
  }),

  "mega-products": () => ({
    css: `.nv13 { background: #fbfbfa; color: #111827; }
.nv13 .nvx-h { height: 68px; padding: 0 56px; gap: 36px; border-bottom: 1px solid #ebecef; background: #fbfbfa; font-size: 15px; font-weight: 500; }
.nv13 .nv-logo { display: flex; align-items: center; gap: 9px; font: 700 19px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .nv13 .nv-logo i { width: 22px; height: 22px; border-radius: 6px; background: #c2410c; }
.nv13 .nvx-l { gap: 28px; } .nv13 .nv-dd { display: inline-flex; align-items: center; gap: 4px; } .nv13 .nv-dd svg { width: 15px; height: 15px; transition: transform .2s; } .nv13.is-open .nv-open { color: #c2410c; } .nv13.is-open .nv-open svg { transform: rotate(180deg); }
.nv13 .nv-end { margin-left: auto; display: flex; gap: 22px; align-items: center; } .nv13 .nvx-btn { background: #111827; color: #fff; border-radius: 8px; height: 42px; }
.nv13 .nv-hero { position: absolute; left: 56px; top: 330px; width: 640px; } .nv13 h1 { font: 600 60px/1.02 "Bricolage Grotesque"; letter-spacing: -.04em; } .nv13 .nv-p { margin-top: 20px; font-size: 18px; color: #4b5563; line-height: 1.55; }
.nv13 .nv-shot { position: absolute; left: 760px; top: 310px; right: 56px; bottom: -30px; border-radius: 12px; background: #fff; box-shadow: 0 0 0 1px #ebecef, 0 30px 60px -30px rgba(17,24,39,.3); padding: 28px; }
.nv13 .nv-shot i { display: block; height: 12px; border-radius: 6px; background: #eef0f3; margin-bottom: 16px; } .nv13 .nv-shot i:nth-child(1) { width: 40%; background: #111827; opacity: .8; } .nv13 .nv-shot b { display: block; height: 180px; border-radius: 8px; background: linear-gradient(#fff7ed, #fed7aa); margin: 26px 0; }
.nv13 .nv-panel { position: absolute; left: 190px; top: 76px; width: 860px; z-index: 7; display: grid; grid-template-columns: 1fr 1fr 250px; gap: 8px 18px; padding: 22px; border-radius: 14px; background: #fff; box-shadow: 0 0 0 1px #e5e7eb, 0 30px 60px -24px rgba(17,24,39,.35); transform: translateY(-6px); }
.nv13.is-open .nv-panel { transform: none; }
.nv13 .nv-it { display: grid; grid-template-columns: 40px 1fr; gap: 0 14px; padding: 12px; border-radius: 10px; } .nv13 .nv-it:first-child { background: #fff7ed; }
.nv13 .nv-it span { grid-row: span 2; width: 40px; height: 40px; border-radius: 9px; display: grid; place-items: center; background: #fff1e6; color: #c2410c; } .nv13 .nv-it b { font-size: 15px; font-weight: 600; } .nv13 .nv-it small { font-size: 13.5px; color: #6b7280; }
.nv13 .nv-feat { grid-column: 3; grid-row: 1 / span 3; border-radius: 10px; background: #111827; color: #fff; padding: 20px; font-size: 14px; line-height: 1.5; } .nv13 .nv-feat b { display: block; margin: 70px 0 8px; font: 600 20px/1.2 "Bricolage Grotesque"; }
.nv13 .nv-pf { grid-column: 1 / span 2; padding: 12px 12px 2px; border-top: 1px solid #f0f1f3; font-size: 14px; font-weight: 600; color: #c2410c; }`,
    html: `<div class="stage nv13 is-open" data-nv>
  <header class="nvx-h"><span class="nv-logo"><i></i>Hisaab</span><nav class="nvx-l" aria-label="Main"><button type="button" class="nv-dd nv-open" data-nv-toggle aria-expanded="true">Product${NICON.down}</button><span class="nv-dd">Solutions${NICON.down}</span><span>Customers</span><span>Pricing</span><span>Docs</span></nav><span class="nv-end"><span>Sign in</span><span class="nvx-btn">Start free</span></span></header>
  <div class="nv-hero"><h1>Books, payroll and tax in one ledger.</h1><p class="nv-p">For Pakistani businesses with 5 to 200 staff.</p></div>
  <div class="nv-shot"><i></i><i style="width:70%"></i><b></b><i style="width:85%"></i><i style="width:60%"></i></div>
  <div class="nv-panel nvx-ov">${[[NICON.doc, "Invoicing", "FBR-ready invoices in two clicks"], [NICON.users, "Payroll", "Salaries and EOBI on the 1st"], [NICON.card, "Expenses", "Snap a receipt, it's filed"], [NICON.chart, "Reports", "A P&L your accountant likes"], [NICON.grid, "Integrations", "Banks, POS and Shopify"], [NICON.clock, "Approvals", "Sign off spend from your phone"]].map(([i, a, b]) => `<div class="nv-it"><span>${i}</span><b>${a}</b><small>${b}</small></div>`).join("")}<div class="nv-feat">New in December<b>Bank feeds from Meezan and HBL →</b>Transactions arrive every morning, already matched.</div><div class="nv-pf">See all 14 integrations →</div></div>
  ${tag("A disclosure button, not role=menu · click to close", "left:56px;bottom:36px")}
</div>`,
  }),

  "category-rail": () => ({
    css: `.nv14 { background: #fff; color: #1d2433; }
.nv14 .nvx-h { height: 76px; padding: 0 48px; gap: 36px; font-size: 15px; font-weight: 500; }
.nv14 .nv-logo { font: 800 26px/1 Archivo; letter-spacing: -.04em; color: #0f766e; } .nv14 .nv-logo span { color: #1d2433; }
.nv14 .nv-search { flex: 1; max-width: 560px; display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 8px 0 18px; border-radius: 10px; border: 1.5px solid #d6dbe3; color: #6b7280; } .nv14 .nv-search em { margin-left: auto; font-style: normal; height: 36px; padding: 0 16px; border-radius: 7px; background: #0f766e; color: #fff; display: grid; place-items: center; font-weight: 600; }
.nv14 .nv-end { margin-left: auto; display: flex; gap: 26px; align-items: center; } .nv14 .nv-list { border: 1.5px solid #1d2433; border-radius: 8px; height: 42px; padding: 0 16px; display: inline-flex; align-items: center; font-weight: 600; }
.nv14 .nv-rail { position: absolute; left: 0; right: 0; top: 76px; height: 50px; padding: 0 48px; display: flex; gap: 32px; align-items: stretch; border-top: 1px solid #edf0f4; border-bottom: 1px solid #e3e7ee; font-size: 14.5px; }
.nv14 .nv-rail span { display: flex; align-items: center; } .nv14 .nv-rail .on { font-weight: 700; box-shadow: inset 0 -2.5px 0 #0f766e; }
.nv14 .nv-res { position: absolute; left: 48px; right: 48px; top: 160px; display: flex; justify-content: space-between; align-items: baseline; } .nv14 .nv-res h1 { font: 700 30px/1.1 Archivo; letter-spacing: -.03em; } .nv14 .nv-res p { color: #6b7280; }
.nv14 .nv-cards { position: absolute; left: 48px; right: 48px; top: 220px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.nv14 .nv-cards img { width: 100%; height: 300px; object-fit: cover; border-radius: 10px; } .nv14 .nv-cards b { display: block; margin-top: 14px; font: 700 21px/1 Archivo; } .nv14 .nv-cards p { margin-top: 8px; color: #4b5563; font-size: 15px; }`,
    html: `<div class="stage nv14" data-nv>
  <header class="nvx-h"><span class="nv-logo">ghar<span>.pk</span></span><span class="nv-search">${NICON.search}Area, project or developer<em>Search</em></span><span class="nv-end"><span class="nvx-ic">${NICON.heart}Saved</span><span>Sign in</span><span class="nv-list">List a property</span></span></header>
  <nav class="nv-rail" aria-label="Categories"><span>For sale</span><span class="on" aria-current="page">For rent</span><span>New projects</span><span>Plots</span><span>Commercial</span><span>DHA</span><span>Bahria Town</span><span>Gulberg</span><span>Johar Town</span><span>Agents</span></nav>
  <div class="nv-res"><h1>Houses for rent in Lahore</h1><p>1,284 listings · updated today</p></div>
  <div class="nv-cards"><div>${img("house", "", 700, "", "")}<b>Rs 3.2 lakh / month</b><p>1 kanal · 5 beds · DHA Phase 6</p></div><div>${img("villa", "", 700, "", "")}<b>Rs 1.85 lakh / month</b><p>10 marla · 4 beds · Bahria Town</p></div><div>${img("brick", "", 700, "", "")}<b>Rs 95,000 / month</b><p>5 marla · 3 beds · Johar Town</p></div></div>
  ${tag("Categories are the menu: one row, nothing hidden", "right:48px;top:136px")}
</div>`,
  }),

  // ---------------- overlay ----------------
  "fullscreen-type": () => ({
    css: `.nv15 { background: #111; color: #f2efe8; }
.nv15 .nv-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nv15 .nvx-h { height: 84px; padding: 0 48px; justify-content: space-between; background: linear-gradient(rgba(10,8,6,.62), rgba(10,8,6,0)); text-shadow: 0 1px 8px rgba(0,0,0,.35); color: #fff; font: 600 18px/1 "Instrument Sans"; letter-spacing: -.01em; z-index: 9; }
.nv15 .nv-m { display: inline-flex; gap: 10px; align-items: center; height: 44px; font: inherit; } .nv15 .nv-m::after { content: "+"; font-weight: 400; font-size: 24px; transition: transform .3s; } .nv15.is-open .nv-m::after { transform: rotate(45deg); }
.nv15 .nv-cap { position: absolute; left: 48px; bottom: 44px; font: 500 14px/1.5 "JetBrains Mono"; letter-spacing: .04em; color: #fff; text-shadow: 0 1px 8px rgba(0,0,0,.5); }
.nv15 .nv-ov { position: absolute; inset: 0; z-index: 8; background: #d9482b; color: #160f0c; clip-path: inset(0 0 100% 0); }
.nv15.is-open .nv-ov { clip-path: inset(0 0 0 0); transition: clip-path .5s cubic-bezier(.76,0,.24,1), opacity .2s, visibility 0s; }
.nv15 .nv-links { position: absolute; left: 48px; top: 120px; font: 800 118px/.92 Archivo; font-stretch: 75%; letter-spacing: -.035em; text-transform: uppercase; }
.nv15 .nv-links li.on::before { content: "— "; } .nv15 .nv-links:hover li { opacity: .35; } .nv15 .nv-links li:hover { opacity: 1; }
.nv15 .nv-c { position: absolute; right: 48px; bottom: 48px; text-align: right; font-size: 17px; line-height: 1.7; } .nv15 .nv-c b { display: block; font-size: 26px; font-weight: 600; margin-bottom: 8px; }`,
    html: `<div class="stage nv15" data-nv>
  ${img("swatches", "nv-bg", 1700, "", "")}
  <header class="nvx-h"><span>Kaarkhana</span>${tog("nv-m")}</header>
  <p class="nv-cap nvx-shut">Rang Paints · identity, packaging and 340 colour names · 2025</p>
  <div class="nv-ov nvx-ov" role="dialog" aria-label="Menu"><nav aria-label="Main"><ul class="nv-links"><li class="on">Work</li><li>Studio</li><li>Services</li><li>Journal</li><li>Contact</li></ul></nav><div class="nv-c"><b>hello@kaarkhana.pk</b>Instagram · Behance<br>Lahore 14:32</div></div>
  ${tag("Click Menu + → full-screen overlay (Esc closes)", "right:48px;top:96px")}
</div>`,
  }),

  "overlay-preview": () => ({
    css: `.nv16 { background: #20150f; color: #f7efe4; }
.nv16 .nv-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nv16 .nv-scrim { position: absolute; inset: 0; background: linear-gradient(rgba(25,16,10,.6), rgba(25,16,10,0) 28%, rgba(25,16,10,.1) 60%, rgba(25,16,10,.7)); }
.nv16 .nvx-h { height: 92px; padding: 0 56px; justify-content: space-between; z-index: 9; font-size: 16px; font-weight: 500; }
.nv16 .nv-logo { font: 400 30px/1 "Bodoni Moda"; font-style: italic; } .nv16 .nv-end { display: flex; gap: 24px; align-items: center; } .nv16 .nv-b { height: 44px; padding: 0 20px; border: 1.5px solid currentColor; border-radius: 999px; display: inline-flex; align-items: center; }
.nv16 .nv-m { height: 44px; display: inline-flex; align-items: center; gap: 10px; font-weight: 600; } .nv16 .nv-m svg { width: 20px; height: 20px; }
.nv16 .nv-hero { position: absolute; left: 56px; bottom: 70px; } .nv16 h1 { font: 400 88px/.95 "Bodoni Moda"; letter-spacing: -.02em; } .nv16 .nv-p { margin-top: 16px; font-size: 18px; opacity: .85; }
.nv16 .nv-ov { position: absolute; inset: 0; z-index: 8; background: #2a1a10; display: grid; grid-template-columns: 1fr 520px; gap: 60px; padding: 150px 56px 56px; }
.nv16 .nv-links { font: 400 64px/1.12 "Bodoni Moda"; } .nv16 .nv-links li { transition: opacity .3s; } .nv16 .nv-links:hover li { opacity: .35; } .nv16 .nv-links li:hover { opacity: 1; } .nv16 .nv-links li.on::after { content: " ●"; font-size: 14px; vertical-align: 24px; color: #e3a35a; }
.nv16 .nv-addr { margin-top: 40px; font-size: 16px; line-height: 1.7; color: #cdbba6; }
.nv16 .nv-pv { position: relative; height: 640px; overflow: hidden; border-radius: 4px; } .nv16 .nv-pv img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.04); transition: opacity .4s, transform .6s; }
.nv16 .nv-pv img:nth-child(1) { opacity: 1; transform: none; }
.nv16 .nv-ov:has(.nv-links li:nth-child(2):hover) .nv-pv img:nth-child(1), .nv16 .nv-ov:has(.nv-links li:nth-child(3):hover) .nv-pv img:nth-child(1), .nv16 .nv-ov:has(.nv-links li:nth-child(4):hover) .nv-pv img:nth-child(1) { opacity: 0; }
.nv16 .nv-ov:has(.nv-links li:nth-child(2):hover) .nv-pv img:nth-child(2), .nv16 .nv-ov:has(.nv-links li:nth-child(3):hover) .nv-pv img:nth-child(3), .nv16 .nv-ov:has(.nv-links li:nth-child(4):hover) .nv-pv img:nth-child(4) { opacity: 1; transform: none; }`,
    html: `<div class="stage nv16" data-nv>
  ${img("cafe", "nv-bg", 1700, "", "")}<div class="nv-scrim"></div>
  <header class="nvx-h"><span class="nv-logo">Qahwa Roasters</span><span class="nv-end"><span class="nv-b">Book a tasting</span><button type="button" class="nv-m" data-nv-toggle aria-expanded="false">${NICON.menu}<span class="nvx-lc">Menu</span><span class="nvx-lo">Close</span></button></span></header>
  <div class="nv-hero nvx-shut"><h1>Roasted on<br>MM Alam Road.</h1><p class="nv-p">Single-origin beans, slow pours, open 8am to 11pm</p></div>
  <div class="nv-ov nvx-ov" role="dialog" aria-label="Menu"><div><nav aria-label="Main"><ul class="nv-links"><li class="on">Coffee</li><li>Roastery</li><li>Cafés</li><li>Wholesale</li><li>Journal</li></ul></nav><p class="nv-addr">12 MM Alam Road, Gulberg III, Lahore · Open 8:00–23:00<br>0300 852 1144 · hello@qahwa.pk</p></div><div class="nv-pv" aria-hidden="true">${img("latte", "", 900, "", "")}${img("beans", "", 900, "", "")}${img("cafe", "", 900, "", "")}${img("pour", "", 900, "", "")}</div></div>
  ${tag("Click Menu → hover or focus a link to swap its photo", "right:56px;top:110px")}
</div>`,
  }),

  "side-panel-chapters": () => ({
    css: `.nv17 { background: #0d0b14; color: #f4f0ff; }
.nv17 .nv-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nv17 .nv-dim { position: absolute; inset: 0; background: rgba(8,6,14,.55); }
.nv17 .nvx-h { height: 88px; padding: 0 48px; gap: 26px; z-index: 9; font-size: 15px; font-weight: 600; }
.nv17 .nv-logo { margin-right: auto; font: 800 28px/1 Archivo; font-stretch: 70%; letter-spacing: .02em; text-transform: uppercase; } .nv17 .nv-t { height: 44px; padding: 0 22px; border-radius: 999px; background: #ff5a36; color: #0d0b14; display: inline-flex; align-items: center; }
.nv17 .nv-lang { display: flex; gap: 10px; opacity: .85; } .nv17 .nv-lang b { text-decoration: underline; text-underline-offset: 5px; } .nv17 .nv-m { height: 44px; padding: 0 4px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.nv17 .nv-hero { position: absolute; left: 48px; bottom: 60px; } .nv17 h1 { font: 800 150px/.82 Archivo; font-stretch: 68%; text-transform: uppercase; letter-spacing: -.01em; } .nv17 .nv-p { margin-top: 18px; font-size: 18px; }
.nv17 .nv-panel { position: absolute; right: 0; top: 0; bottom: 0; width: 560px; z-index: 8; background: #ff5a36; color: #0d0b14; padding: 120px 48px 44px; transform: translateX(40px); }
.nv17.is-open .nv-panel { transform: none; }
.nv17 .nv-ch li { display: grid; grid-template-columns: 56px 1fr; align-items: baseline; padding: 10px 0; border-bottom: 1.5px solid rgba(13,11,20,.25); font: 800 50px/1 Archivo; font-stretch: 70%; text-transform: uppercase; } .nv17 .nv-ch small { font: 500 14px/1 "JetBrains Mono"; }
.nv17 .nv-ch li.on { color: #fff; } .nv17 .nv-pl { margin-top: 26px; display: flex; gap: 20px; font-size: 16px; font-weight: 600; } .nv17 .nv-so { position: absolute; left: 48px; bottom: 40px; font-size: 15px; font-weight: 600; }`,
    html: `<div class="stage nv17 is-open" data-nv>
  ${img("dance", "nv-bg", 1700, "", "")}<div class="nv-dim nvx-ov"></div>
  <header class="nvx-h"><span class="nv-logo">Safar Fest '27</span><span class="nv-t">Tickets</span><span class="nv-lang"><b lang="en">EN</b><span lang="ur">اردو</span></span>${tog("nv-m", "Menu", "")}</header>
  <div class="nv-hero"><h1>Safar<br>Fest</h1><p class="nv-p">Three nights · Hunza · 14–16 August 2027</p></div>
  <aside class="nv-panel nvx-ov" role="dialog" aria-label="Menu"><nav aria-label="Main"><ol class="nv-ch"><li><small>01</small>Line-up</li><li class="on"><small>02</small>Venue &amp; travel</li><li><small>03</small>Tickets</li><li><small>04</small>Camping</li></ol><p class="nv-pl"><span>About</span><span>Press</span><span>Volunteer</span><span>Contact</span></p></nav><p class="nv-so">Instagram · YouTube · Spotify</p></aside>
  ${tag("Panel 40vw from the right · page dimmed · Esc closes", "left:48px;top:104px")}
</div>`,
  }),

  // ---------------- side ----------------
  "fixed-sidebar": () => ({
    css: `.nv18 { background: #f6f5f1; color: #1c1c1a; }
.nv18 .nv-side { position: absolute; left: 0; top: 0; bottom: 0; width: 280px; padding: 44px 36px; border-right: 1px solid rgba(28,28,26,.12); display: flex; flex-direction: column; }
.nv18 .nv-name { font: 600 21px/1.15 "Instrument Sans"; letter-spacing: -.01em; } .nv18 .nv-bio { margin-top: 10px; font-size: 15px; line-height: 1.5; color: #67655f; }
.nv18 .nv-l { margin-top: 48px; font-size: 16px; } .nv18 .nv-l li { padding: 7px 0; } .nv18 .nv-l li.on { font-weight: 600; } .nv18 .nv-l li.on::before { content: "— "; }
.nv18 .nv-pr { margin-top: 30px; font-size: 14px; color: #67655f; } .nv18 .nv-pr li { display: flex; justify-content: space-between; padding: 5px 0; }
.nv18 .nv-foot { margin-top: auto; font-size: 14.5px; line-height: 1.7; } .nv18 .nv-foot b { font-weight: 600; } .nv18 .nv-av { display: inline-flex; gap: 8px; align-items: center; color: #3f7a3a; } .nv18 .nv-av::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.nv18 .nv-work { position: absolute; left: 280px; right: 0; top: 0; bottom: 0; padding: 44px; display: grid; grid-template-columns: 1.4fr 1fr; grid-template-rows: 1fr auto; gap: 20px 24px; }
.nv18 .nv-work img { width: 100%; height: 100%; object-fit: cover; min-height: 0; } .nv18 .nv-work .a { grid-row: 1; } .nv18 .nv-work p { font-size: 14px; color: #67655f; }`,
    html: `<div class="stage nv18" data-nv>
  <header class="nv-side"><p class="nv-name">Mehr Ali</p><p class="nv-bio">Landscape and expedition photographer, Gilgit.</p>
  <nav aria-label="Main"><ul class="nv-l"><li class="on" aria-current="page">Work</li><li>Index</li><li>Commissions</li><li>About</li></ul></nav>
  <ul class="nv-pr"><li><span>Karakoram, winter</span><span>2026</span></li><li><span>Deosai</span><span>2025</span></li><li><span>Shandur polo</span><span>2024</span></li></ul>
  <div class="nv-foot"><span class="nv-av">Available from March</span><br><b>mehr@mehrali.photo</b><br>Instagram · Prints</div></header>
  <div class="nv-work">${img("ridge", "a", 1000, "", "")}${img("lake", "", 800, "", "")}<p>Karakoram, winter · 01 / 24</p><p>Attabad, 06:40</p></div>
  ${tag("Column fixed · the work scrolls past it", "left:300px;top:60px")}
</div>`,
  }),

  "scrollspy-index": () => ({
    css: `.nv19 { background: #f1efe9; color: #191919; }
.nv19 .nvx-h { height: 64px; padding: 0 48px; justify-content: space-between; border-bottom: 1px solid rgba(25,25,25,.12); background: #f1efe9; }
.nv19 .nv-logo { font: 800 22px/1 Archivo; letter-spacing: -.03em; } .nv19 .nv-logo span { color: #e1361f; } .nv19 .nvx-btn { background: #e1361f; color: #fff; border-radius: 4px; height: 42px; }
.nv19 .nv-idx { position: absolute; left: 48px; top: 300px; font-size: 14px; } .nv19 .nv-idx li { display: flex; align-items: center; gap: 12px; padding: 8px 0; color: rgba(25,25,25,.5); }
.nv19 .nv-idx li::before { content: ""; width: 14px; height: 1.5px; background: currentColor; transition: width .2s; } .nv19 .nv-idx li.on { color: #191919; font-weight: 600; } .nv19 .nv-idx li.on::before { width: 36px; }
.nv19 .nv-sec { position: absolute; left: 300px; right: 120px; top: 120px; } .nv19 .nv-sec h2 { font: 800 64px/1 Archivo; font-stretch: 80%; letter-spacing: -.02em; text-transform: uppercase; } .nv19 .nv-day { margin-top: 10px; color: #6c6a64; }
.nv19 .nv-row { display: grid; grid-template-columns: 140px 1fr 260px; gap: 24px; padding: 22px 0; border-top: 1px solid rgba(25,25,25,.16); font-size: 17px; } .nv19 .nv-row:first-of-type { margin-top: 36px; }
.nv19 .nv-row time { font: 500 15px/1.5 "JetBrains Mono"; color: #e1361f; } .nv19 .nv-row b { font-weight: 600; font-size: 20px; } .nv19 .nv-row span { color: #6c6a64; }`,
    html: `<div class="stage nv19" data-nv>
  <header class="nvx-h"><span class="nv-logo">Sheher Talks <span>'27</span></span><span class="nvx-btn">Get tickets · Rs 4,500</span></header>
  <nav class="nv-idx" aria-label="On this page"><ul><li>Speakers</li><li class="on" aria-current="true">Programme</li><li>Venue</li><li>Partners</li><li>FAQ</li></ul></nav>
  <section class="nv-sec"><h2>Programme</h2><p class="nv-day">Saturday 20 March 2027 · Alhamra Hall 2, Lahore</p>
  ${[["10:00", "Doors and chai", "Lobby"], ["10:30", "A city that walks: fixing Mall Road for people", "Ayesha Siddiqa, urbanist"], ["11:15", "Why our buses stopped at Kalma Chowk", "Bilal Raza, transit planner"], ["12:00", "Lunch on the lawn", "Bring a card or cash"], ["13:30", "The canal as a park", "Sana Mir Ansari, landscape architect"]].map(([a, b, c]) => `<div class="nv-row"><time>${a}</time><b>${b}</b><span>${c}</span></div>`).join("")}</section>
  ${tag("Marks the section on screen as you scroll", "left:48px;top:780px")}
</div>`,
  }),

  // ---------------- search ----------------
  "search-first": () => ({
    css: `.nv20 { background: #f7f7f5; color: #121417; }
.nv20 .nvx-h { height: 92px; padding: 0 48px; gap: 30px; background: #fff; border-bottom: 1px solid #e6e7ea; font-size: 15px; font-weight: 500; }
.nv20 .nv-logo { font: 800 25px/1 Archivo; letter-spacing: -.04em; } .nv20 .nv-logo span { color: #d4351c; }
.nv20 .nv-s { margin: 0 auto; display: flex; align-items: center; height: 62px; border-radius: 999px; border: 1px solid #dcdee3; box-shadow: 0 8px 24px -14px rgba(18,20,23,.3); background: #fff; }
.nv20 .nv-seg { padding: 0 26px; border-right: 1px solid #e6e7ea; } .nv20 .nv-seg:nth-child(3) { border: 0; } .nv20 .nv-seg small { display: block; font-size: 11.5px; font-weight: 700; letter-spacing: .04em; color: #121417; } .nv20 .nv-seg span { color: #5f6570; font-size: 15px; }
.nv20 .nv-seg.on { background: #f1f2f4; border-radius: 999px; height: 62px; display: flex; flex-direction: column; justify-content: center; }
.nv20 .nv-go { width: 48px; height: 48px; margin: 0 7px; border-radius: 50%; background: #d4351c; color: #fff; display: grid; place-items: center; } .nv20 .nv-go svg { width: 20px; height: 20px; }
.nv20 .nv-end { display: flex; gap: 22px; align-items: center; } .nv20 .nv-sell { height: 42px; padding: 0 16px; border: 1.5px solid #121417; border-radius: 999px; display: inline-flex; align-items: center; font-weight: 600; }
.nv20 .nv-sug { position: absolute; left: 418px; top: 84px; width: 330px; z-index: 7; padding: 12px; border-radius: 16px; background: #fff; box-shadow: 0 0 0 1px #e6e7ea, 0 24px 50px -20px rgba(18,20,23,.35); transform: translateY(-6px); }
.nv20.is-open .nv-sug { transform: none; } .nv20 .nv-sug p { padding: 6px 10px; font-size: 12px; font-weight: 700; color: #6b7280; letter-spacing: .04em; text-transform: uppercase; } .nv20 .nv-sug li { display: flex; justify-content: space-between; padding: 11px 10px; border-radius: 8px; font-size: 15px; } .nv20 .nv-sug li:first-of-type { background: #f4f5f7; } .nv20 .nv-sug li span { color: #6b7280; }
.nv20 .nv-main { position: absolute; left: 48px; right: 48px; top: 140px; display: grid; grid-template-columns: 1.3fr 1fr; gap: 28px; }
.nv20 .nv-main img { width: 100%; height: 520px; object-fit: cover; border-radius: 14px; } .nv20 .nv-k { font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #d4351c; } .nv20 h1 { margin-top: 14px; font: 800 46px/1.02 Archivo; letter-spacing: -.035em; }
.nv20 .nv-sp { margin-top: 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; } .nv20 .nv-sp div { padding: 14px 16px; border-radius: 10px; background: #fff; box-shadow: 0 0 0 1px #e6e7ea; } .nv20 .nv-sp small { display: block; color: #6b7280; font-size: 12.5px; } .nv20 .nv-sp b { font-size: 18px; }`,
    html: `<div class="stage nv20 is-open" data-nv>
  <header class="nvx-h"><span class="nv-logo">gaari<span>.</span>pk</span><form class="nv-s" role="search"><button type="button" class="nv-seg on" data-nv-toggle aria-expanded="true"><small>Make or model</small><span>Tesla Model 3</span></button><span class="nv-seg"><small>City</small><span>Islamabad</span></span><span class="nv-seg"><small>Budget</small><span>Up to Rs 1.6 crore</span></span><span class="nv-go">${NICON.search}</span></form><span class="nv-end"><span>Saved</span><span>Sign in</span><span class="nv-sell">Sell your car</span></span></header>
  <div class="nv-sug nvx-ov"><p>Suggestions</p><ul><li>Tesla Model 3<span>4 listed</span></li><li>Tesla Model Y<span>2 listed</span></li><li>Toyota Corolla Cross<span>61 listed</span></li><li>Honda Civic RS<span>38 listed</span></li></ul></div>
  <div class="nv-main">${img("ev", "", 1100, "", "A pre-owned Tesla Model 3 at a charger")}<div><p class="nv-k">Pre-owned · dealer listing</p><h1>Tesla Model 3 Long Range, 2021</h1><div class="nv-sp"><div><small>Price</small><b>Rs 1.45 crore</b></div><div><small>Mileage</small><b>38,400 km</b></div><div><small>Battery health</small><b>91%</b></div><div><small>Registered</small><b>Islamabad</b></div></div></div></div>
  ${tag("Combobox: arrows move, Enter searches, Esc closes", "right:48px;bottom:40px")}
</div>`,
  }),

  "command-palette": () => ({
    css: `.nv21 { background: #0b0c0e; color: #e8e9ec; }
.nv21 .nvx-h { height: 60px; padding: 0 40px; gap: 30px; border-bottom: 1px solid #1d2026; font-size: 14px; }
.nv21 .nv-logo { display: flex; align-items: center; gap: 10px; font: 700 17px/1 "Instrument Sans"; } .nv21 .nv-logo i { width: 0; height: 0; border-left: 9px solid transparent; border-right: 9px solid transparent; border-bottom: 16px solid #e8e9ec; } .nv21 .nv-v { padding: 3px 7px; border-radius: 4px; border: 1px solid #2a2e36; font: 500 11.5px/1 "JetBrains Mono"; color: #9aa0ab; }
.nv21 .nvx-l { gap: 26px; color: #9aa0ab; } .nv21 .nvx-l .on { color: #fff; }
.nv21 .nv-k { margin-left: auto; display: flex; align-items: center; gap: 10px; width: 250px; height: 36px; padding: 0 8px 0 12px; border-radius: 8px; border: 1px solid #2a2e36; background: #121418; color: #7c828d; } .nv21 .nv-k svg { width: 16px; height: 16px; } .nv21 .nv-k kbd { margin-left: auto; font: 500 11.5px/1 "JetBrains Mono"; padding: 4px 6px; border: 1px solid #2a2e36; border-radius: 4px; }
.nv21 .nv-gh { display: flex; align-items: center; gap: 7px; color: #c3c7cf; } .nv21 .nv-gh svg { width: 18px; height: 18px; } .nv21 .nvx-btn { height: 36px; padding: 0 14px; border-radius: 7px; background: #e8e9ec; color: #0b0c0e; font-size: 14px; }
.nv21 .nv-hero { position: absolute; left: 40px; top: 150px; width: 620px; } .nv21 h1 { font: 600 56px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .nv21 .nv-p { margin-top: 20px; font-size: 18px; color: #9aa0ab; line-height: 1.55; }
.nv21 .nv-code { position: absolute; left: 40px; top: 440px; width: 620px; padding: 22px 24px; border-radius: 10px; background: #121418; border: 1px solid #1d2026; font: 400 15px/1.8 "JetBrains Mono"; color: #c3c7cf; } .nv21 .nv-code b { color: #7ee2b8; font-weight: 400; } .nv21 .nv-code i { color: #6b7280; font-style: normal; }
.nv21 .nv-dim { position: absolute; inset: 60px 0 0 0; background: rgba(5,6,8,.6); z-index: 6; }
.nv21 .nv-pal { position: absolute; left: 760px; top: 130px; width: 600px; z-index: 7; border-radius: 12px; background: #15171b; border: 1px solid #2a2e36; box-shadow: 0 40px 80px -20px rgba(0,0,0,.8); transform: scale(.98); }
.nv21.is-open .nv-pal { transform: none; }
.nv21 .nv-in { display: flex; align-items: center; gap: 12px; height: 56px; padding: 0 18px; border-bottom: 1px solid #23262d; font-size: 17px; } .nv21 .nv-in span::after { content: ""; display: inline-block; width: 1.5px; height: 20px; background: #7ee2b8; vertical-align: -4px; margin-left: 2px; }
.nv21 .nv-gr { padding: 10px 10px 4px; } .nv21 .nv-gr p { padding: 6px 10px; font: 500 11.5px/1 "JetBrains Mono"; letter-spacing: .06em; color: #6b7280; text-transform: uppercase; }
.nv21 .nv-gr li { display: flex; justify-content: space-between; align-items: center; height: 44px; padding: 0 12px; border-radius: 7px; font-size: 15px; } .nv21 .nv-gr li.on { background: #23262d; } .nv21 .nv-gr li small { color: #6b7280; font-size: 13px; }
.nv21 .nv-pf { display: flex; gap: 18px; padding: 12px 20px; border-top: 1px solid #23262d; font: 500 12px/1 "JetBrains Mono"; color: #6b7280; }`,
    html: `<div class="stage nv21 is-open" data-nv>
  <header class="nvx-h"><span class="nv-logo"><i></i>Kalam<span class="nv-v">v2.4</span></span><nav class="nvx-l" aria-label="Main"><span class="on" aria-current="page">Docs</span><span>Changelog</span><span>Pricing</span><span>Blog</span></nav><button type="button" class="nv-k" data-nv-toggle aria-expanded="true">${NICON.search}Search docs…<kbd>⌘K</kbd></button><span class="nv-gh">${NICON.gh}12.4k</span><span class="nvx-btn">Install</span></header>
  <div class="nv-hero"><h1>Webhooks that retry, sign and replay.</h1><p class="nv-p">An open-source CLI and server for sending webhooks you can trust. MIT licensed.</p></div>
  <pre class="nv-code"><i>$</i> npm i -g kalam
<i>$</i> kalam listen --port 4000
<b>✓</b> signing key loaded <i>(KALAM_SECRET)</i>
<b>✓</b> retries: 5 with backoff, max 24h</pre>
  <div class="nv-dim nvx-ov"></div>
  <div class="nv-pal nvx-ov" role="dialog" aria-label="Search docs"><div class="nv-in">${NICON.search}<span>webhooks</span></div><div class="nv-gr"><p>Docs</p><ul><li class="on">Webhooks: sending your first event<small>Guide</small></li><li>Retries and backoff<small>Guide</small></li><li>Verifying signatures<small>Security</small></li></ul></div><div class="nv-gr"><p>API</p><ul><li>POST /v1/webhooks<small>Reference</small></li><li>GET /v1/webhooks/:id/attempts<small>Reference</small></li></ul></div><div class="nv-pf"><span>↑↓ move</span><span>↵ open</span><span>esc close</span></div></div>
</div>`,
  }),

  // ---------------- thumb ----------------
  "bottom-tab-bar": () => ({
    css: `.nv22 { background: #f6efe6; color: #2b1d14; }
.nv22 .nvx-h { height: 80px; padding: 0 56px; gap: 40px; font-size: 16px; font-weight: 600; }
.nv22 .nv-logo { font: 800 27px/1 "Bricolage Grotesque"; letter-spacing: -.04em; color: #a5401c; } .nv22 .nvx-l { gap: 34px; } .nv22 .nvx-cur { text-decoration-color: #a5401c; }
.nv22 .nvx-btn { margin-left: auto; background: #a5401c; color: #fff; border-radius: 999px; }
.nv22 .nv-hero { position: absolute; left: 56px; top: 170px; width: 560px; } .nv22 h1 { font: 800 76px/.95 "Bricolage Grotesque"; letter-spacing: -.05em; } .nv22 .nv-p { margin-top: 22px; font-size: 19px; line-height: 1.5; color: #6b5444; }
.nv22 .nv-ph { position: absolute; right: 56px; top: 120px; display: grid; grid-template-columns: 1fr 1fr; gap: 18px; width: 700px; }
.nv22 .nv-ph img { width: 100%; height: 330px; object-fit: cover; border-radius: 18px; } .nv22 .nv-ph img:nth-child(2) { margin-top: 70px; }
.nv22 .nv-mini { position: absolute; left: 56px; bottom: 40px; width: 380px; height: 74px; display: grid; grid-template-columns: repeat(5, 1fr); align-items: center; background: #fff; border-radius: 16px; box-shadow: 0 0 0 1px rgba(43,29,20,.08), 0 20px 40px -20px rgba(43,29,20,.4); font-size: 11.5px; font-weight: 600; text-align: center; }
.nv22 .nv-mini span { display: flex; flex-direction: column; align-items: center; gap: 4px; color: #8a7565; } .nv22 .nv-mini span.on { color: #a5401c; } .nv22 .nv-mini svg { width: 22px; height: 22px; }`,
    html: `<div class="stage nv22" data-nv>
  <header class="nvx-h"><span class="nv-logo">chai khana</span><nav class="nvx-l" aria-label="Main"><span class="nvx-cur" aria-current="page">Menu</span><span>Order</span><span>Locations</span><span>Rewards</span></nav><span class="nvx-btn">Order now</span></header>
  <div class="nv-hero"><h1>Doodh patti in four minutes.</h1><p class="nv-p">Order ahead from any of our six cafés in Karachi and skip the line at the counter.</p></div>
  <div class="nv-ph">${img("latte", "", 700, "", "")}${img("pour", "", 700, "", "")}</div>
  <div class="nv-mini" aria-hidden="true"><span class="on">${NICON.cup}Menu</span><span>${NICON.bag}Order</span><span>${NICON.pin}Visit</span><span>${NICON.star}Rewards</span><span>${NICON.more}More</span></div>
  ${tag("Same four places on phones, as a bottom tab bar", "left:56px;bottom:126px")}
</div>`,
  }),

  "thumb-dock": () => ({
    css: `.nv23 { background: #101010; color: #fff; }
.nv23 .nv-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nv23 .nv-logo { position: absolute; left: 48px; top: 40px; font: 700 22px/1 "Bricolage Grotesque"; letter-spacing: -.03em; text-shadow: 0 1px 10px rgba(0,0,0,.35); }
.nv23 .nv-cap { position: absolute; left: 48px; bottom: 48px; font: 400 54px/.98 "Bricolage Grotesque"; letter-spacing: -.045em; text-shadow: 0 2px 20px rgba(0,0,0,.35); width: 430px; }
.nv23 .nv-dock { position: absolute; left: 50%; bottom: 34px; transform: translateX(-50%); z-index: 9; width: 420px; display: flex; align-items: center; gap: 14px; height: 60px; padding: 0 8px 0 18px; border-radius: 18px; background: rgba(20,20,20,.78); backdrop-filter: blur(16px); box-shadow: 0 0 0 1px rgba(255,255,255,.12), 0 20px 40px -16px rgba(0,0,0,.6); font-weight: 600; }
.nv23 .nv-mk { width: 26px; height: 26px; border-radius: 8px; background: linear-gradient(135deg, #f0c24b, #e2582e); } .nv23 .nv-m { height: 44px; padding: 0 12px; display: inline-flex; align-items: center; gap: 8px; } .nv23 .nv-m::after { content: "⌃"; transition: transform .3s; } .nv23.is-open .nv-m::after { transform: rotate(180deg); }
.nv23 .nv-talk { margin-left: auto; height: 44px; padding: 0 18px; border-radius: 12px; background: #f0c24b; color: #101010; display: inline-flex; align-items: center; }
.nv23 .nv-sheet { position: absolute; left: 50%; bottom: 106px; width: 420px; z-index: 9; transform: translate(-50%, 14px); padding: 26px 28px; border-radius: 18px; background: rgba(20,20,20,.86); backdrop-filter: blur(16px); box-shadow: 0 0 0 1px rgba(255,255,255,.12); }
.nv23.is-open .nv-sheet { transform: translate(-50%, 0); } .nv23 .nv-sheet li { font: 500 34px/1.3 "Bricolage Grotesque"; letter-spacing: -.03em; } .nv23 .nv-sheet li.on::after { content: " •"; color: #f0c24b; } .nv23 .nv-sheet p { margin-top: 16px; font-size: 14px; color: #bdbdbd; }`,
    html: `<div class="stage nv23 is-open" data-nv>
  ${img("window", "nv-bg", 1700, "", "")}
  <span class="nv-logo">Studio Rang</span>
  <p class="nv-cap">Interiors that keep the old windows.</p>
  <div class="nv-sheet nvx-ov" role="dialog" aria-label="Menu"><nav aria-label="Main"><ul><li class="on">Projects</li><li>Studio</li><li>Process</li><li>Contact</li></ul></nav><p>hello@studiorang.pk · Instagram</p></div>
  <nav class="nv-dock" aria-label="Quick"><span class="nv-mk" aria-hidden="true"></span>${tog("nv-m")}<span class="nv-talk">Let's talk</span></nav>
  ${tag("Dock at the bottom on every width · Menu opens a sheet upward", "right:48px;top:40px")}
</div>`,
  }),
};
