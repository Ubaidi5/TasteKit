// Live renders of every work recipe for the Gallery Lab, drawn on the same 1440×900 stage as the hero renders
// (BASE_CSS), with real photos from Unsplash (each one checked by eye on a contact sheet) and CSS/SVG drawings. Every
// class inside a render starts with `wk` (desktop) so nothing collides with the shared lab chrome or other labs.
// Businesses, clients, prices and figures are invented placeholders; the photos stand in for the client's own work,
// and the before-and-after pairs are placeholders for consented photos taken the same way.

const U = (id, w = 900, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  // buildings and rooms
  arch1: "photo-1487958449943-2429e8be8625", ext1: "photo-1600585154526-990dced4db0d", ext2: "photo-1600596542815-ffad4c1539a9",
  villa2: "photo-1613490493576-7fde63acd811", house5: "photo-1580587771525-78b9dba3b914", house6: "photo-1523217582562-09d0def993a6",
  apt1: "photo-1545324418-cc1a3fa10c00", stair: "photo-1574958269340-fa927503f3dd", tower: "photo-1486406146926-c627a92ad1ab",
  int1: "photo-1600607687939-ce8a6c25118c", int2: "photo-1600607687920-4e2a09cf159d", int3: "photo-1502005229762-cf1b2da7c5d6",
  int4: "photo-1586023492125-27b2c045efd7", int5: "photo-1600607686527-6fb886090705", kit3: "photo-1484154218962-a197022b5858",
  bed2: "photo-1616594039964-ae9021a400a0", livNew: "photo-1618220179428-22790b461013", livNew2: "photo-1615529182904-14819c35db37",
  office1: "photo-1524758631624-e2822e304c36", studio2: "photo-1497366811353-6870744d04b2", haveli: "photo-1688850771112-57db075cca0c",
  courtyard: "photo-1600566753190-17f0baa2a6c3", brick: "photo-1600585154340-be6161a56a0c", suite: "photo-1582719478250-c89cae4dc85b",
  bathNew2: "photo-1620626011761-996317b8d101", palmsPool: "photo-1551882547-ff40c63fe5fa", duskPool: "photo-1571896349842-33c89424de2d",
  // before, during, after
  bath: "photo-1552321554-5fefe8c9ef14", bathNew1: "photo-1584622650111-993a426fbf0a", oldroom: "photo-1513694203232-719a280e022f",
  conc: "photo-1517581177682-a085bb7ffb15", paint: "photo-1581578731548-c64695cc6952", site1: "photo-1504307651254-35680f356dfd",
  reno4: "photo-1589939705384-5185137a7f0f", classroom: "photo-1509062522246-3755977927d7", kitOld2: "photo-1600489000022-c2086d79f9d4", kit2: "photo-1556911220-bff31c812dba",
  // studio work
  bags1: "photo-1607082348824-0a96f2a4b9da", note1: "photo-1544816155-12df9643f363", app2: "photo-1551650975-87deedd944c3",
  poster1: "photo-1572044162444-ad60f128bdea", poster2: "photo-1586953208448-b95a79798f07", dash: "photo-1460925895917-afdab827c52f",
  abs1: "photo-1618005182384-a83a8bd57fbe", abs3: "photo-1550684848-fac1c5b4e853", abs5: "photo-1579546929518-9e396f3cc809",
  abs6: "photo-1634017839464-5c339ebe3cb4", box1: "photo-1600132806370-bf17e65e942f", ui1: "photo-1581291518857-4e27b48ff24e",
  // photographs
  wedding: "photo-1606216794074-735e91aa2c92", bride: "photo-1610173827043-9db50e0d8ef9", veil: "photo-1600685890506-593fdf55949b",
  wed2: "photo-1519741497674-611481863552", wed3: "photo-1511285560929-80b456fea0bc", wed4: "photo-1465495976277-4387d4b0b4c6",
  wed5: "photo-1583939003579-730e3918a45a", wed6: "photo-1537633552985-df8429e8048b", mtn: "photo-1469474968028-56623f02e42e",
  peaks: "photo-1506905925346-21bda4d32df4", lake: "photo-1501785888041-af3ef285b470", forest: "photo-1441974231531-c6227db76b6e",
  desert: "photo-1509316785289-025f5b846b35", ridge: "photo-1464822759023-fed622ff2c3b",
  // films
  film1: "photo-1485846234645-a62644f84728", film2: "photo-1492691527719-9d1e07e534b4", concert: "photo-1501386761578-eac5c94b800a",
  stage: "photo-1470229722913-7c0e2dbbafd3", mic: "photo-1516280440614-37939bbacd81",
  // shop
  fash1: "photo-1515886657613-9f3515b0c78f", fash4: "photo-1509631179647-0177331693ae", fash5: "photo-1496747611176-843222e1e57c",
  clothes1: "photo-1434389677669-e08b4cac3105", kurta: "photo-1490481651871-ab68de25d43d", knit: "photo-1556905055-8f358a7a47b2",
  shirt: "photo-1602810318383-e386cc2a3ccf", rails: "photo-1445205170230-053b83016050", sage: "photo-1523381210434-271e8be1f52b",
  jew1: "photo-1515562141207-7a88fb7ce338", jew2: "photo-1599643478518-a784e5dc4c8f", jew3: "photo-1611591437281-460bfbe1220a",
  // food
  food8: "photo-1585937421612-70a008356fbe", food9: "photo-1631515243349-e0cb75fb8d3a", food10: "photo-1601050690597-df0568f70950",
  food11: "photo-1588166524941-3bf61a9c41db", food12: "photo-1599487488170-d11ec9c172f0", food13: "photo-1563379091339-03b21ab4a4f8",
  food14: "photo-1606491956689-2ea866880c84", naan: "photo-1626074353765-517a681e40be", karahi: "photo-1603894584373-5ac82b2ae398",
  dal: "photo-1546833999-b9f581a1996d", chai: "photo-1571934811356-5cc061b6821f", mangoLassi: "photo-1546173159-315724a31696",
};
export const WPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls = "", w = 700, alt = "", extra = "") => `<img class="${cls}" src="${WPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;

/** Two extra faces for the Gallery Lab renders: Cormorant for the photographers and the kitchen, Syne for the studios. */
export const WORK_FONTS = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Syne:wght@500;600;700;800&display=swap";

export const WORK_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure, .stage dl, .stage dd, .stage dt, .stage table { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .wkx-cap { font: 500 12px/1.3 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .wkx-tn { font-variant-numeric: tabular-nums; }
.stage .wkx-chip { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 14px; border-radius: 99px; font-size: 14px; font-weight: 500; white-space: nowrap; }
.stage .wkx-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 48px; padding: 0 22px; border-radius: 999px; font-weight: 600; font-size: 15px; }
.stage .wkx-cover { width: 100%; height: 100%; object-fit: cover; }
.stage .wkx-play { width: 56px; height: 56px; border-radius: 50%; background: #fff; display: grid; place-items: center; box-shadow: 0 8px 20px -8px rgba(0,0,0,.5); }
.stage .wkx-play::before { content: ""; margin-left: 4px; border-left: 15px solid #111; border-top: 9px solid transparent; border-bottom: 9px solid transparent; }
`;

/** A simple drawn plan (SVG), for the drawing-sheet recipe and its phone render. */
export const PLAN = `<svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
<rect x="20" y="20" width="260" height="260" stroke-width="5"/><path d="M20 130h110M130 20v240M130 190h150M200 190v90M20 200h70" stroke-width="3"/>
<path d="M150 40h110v130H150z" stroke-dasharray="4 5" stroke-width="1.4"/><circle cx="205" cy="105" r="30" stroke-width="1.4"/>
<path d="M90 200a40 40 0 0 1 40 -40" stroke-width="1.2"/><path d="M40 150h60M40 165h60M40 180h60" stroke-width="1"/>
<path d="M215 210h50v55h-50z" stroke-width="1.2"/><path d="M30 290h80" stroke-width="2"/><path d="M30 286v8M70 286v8M110 286v8" stroke-width="1.2"/>
</svg>`;

/** A drawn outline map (SVG) for the project map: a stylised country outline with a river, no tiles. */
export const MAP = `<svg viewBox="0 0 600 520" fill="none" aria-hidden="true">
<path d="M330 20l60 30 40-10 50 40-20 60 30 40-40 50 10 60-60 40-30 70-70 40-60-20-70 30-50-50 10-60-60-40 30-60 70-20 40-70 60-30 20-60z" fill="currentColor" fill-opacity=".07" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/>
<path d="M360 60c-20 60 10 90-20 150s-60 80-50 140-40 90-60 120" stroke="currentColor" stroke-opacity=".3" stroke-width="2.5"/>
<path d="M240 150l60 20 80-10M200 300l90-10 60 30" stroke="currentColor" stroke-opacity=".18" stroke-width="1.5" stroke-dasharray="5 6"/>
</svg>`;

export const RENDERS = {
  // ---------------- index ----------------
  "index-hover-preview": () => ({
    css: `.wk01 { background: #efece5; color: #171614; }
.wk01 .wk-hd { position: absolute; left: 72px; right: 72px; top: 64px; display: flex; justify-content: space-between; color: #77736b; }
.wk01 ol { position: absolute; left: 72px; right: 72px; top: 132px; border-top: 1px solid #171614; }
.wk01 li { display: grid; grid-template-columns: 1fr 210px 190px 80px; align-items: center; height: 106px; border-bottom: 1px solid rgba(23,22,20,.2); }
.wk01 li b { font: 500 52px/1 "Syne"; letter-spacing: -.045em; } .wk01 li span { font-size: 15px; color: #5d5951; } .wk01 li .wkx-tn { text-align: right; font: 500 14px "JetBrains Mono"; }
.wk01 li.dim b { color: rgba(23,22,20,.3); } .wk01 li.on b { transform: translateX(14px); } .wk01 li.on { border-bottom-color: #171614; }
.wk01 .wk-pv { position: absolute; left: 640px; top: 218px; width: 400px; height: 300px; border-radius: 4px; overflow: hidden; box-shadow: 0 30px 60px -30px rgba(0,0,0,.5); transform: rotate(-2deg); }
.wk01 .wk-cur { position: absolute; left: 1010px; top: 470px; height: 32px; padding: 0 14px; border-radius: 99px; background: #171614; color: #fff; font: 500 12px/32px "JetBrains Mono"; letter-spacing: .06em; }`,
    html: `<div class="stage wk01">
  <div class="wk-hd wkx-cap"><span>Noor Studio · Selected work, 2016–2025</span><span>(24 projects)</span></div>
  <ol>${[["Haveli Courtyard House", "Private client", "Residential", "2024", "dim"], ["Gulberg Library", "City library board", "Civic", "2023", "on"], ["Ravi Riverfront Pavilion", "Parks department", "Landscape", "2022", "dim"], ["Model Town Clinic", "Shifa Trust", "Healthcare", "2021", "dim"], ["F-7 Studio Offices", "Daftar", "Workplace", "2020", "dim"], ["Clifton School Wing", "The Learning Trust", "Education", "2019", "dim"]].map(([n, c, s, y, k]) => `<li class="${k}"><b>${n}</b><span>${c}</span><span>${s}</span><span class="wkx-tn">${y}</span></li>`).join("")}</ol>
  <div class="wk-pv">${img("stair", "wkx-cover", 800, "Gulberg Library at dusk")}</div><span class="wk-cur">View case →</span>
</div>`,
  }),

  "archive-table": () => ({
    css: `.wk02 { background: #fbfaf7; color: #1c1d1f; padding: 56px 72px; }
.wk02 .wk-top { display: flex; align-items: end; justify-content: space-between; } .wk02 h2 { font: 500 40px/1 "Instrument Sans"; letter-spacing: -.03em; } .wk02 h2 span { color: #8a8c90; }
.wk02 .wk-tools { display: flex; gap: 10px; } .wk02 .wk-s { width: 300px; height: 44px; border: 1px solid #d5d6d8; border-radius: 8px; padding: 0 14px; display: flex; align-items: center; color: #8a8c90; font-size: 15px; }
.wk02 .wkx-chip { border: 1px solid #d5d6d8; height: 44px; border-radius: 8px; } .wk02 .wkx-chip.on { background: #1c1d1f; color: #fff; border-color: #1c1d1f; }
.wk02 table { width: 100%; margin-top: 34px; border-collapse: collapse; font-size: 16px; }
.wk02 th { text-align: left; font: 500 11.5px "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #8a8c90; padding: 0 12px 12px 0; border-bottom: 1px solid #1c1d1f; }
.wk02 td { padding: 0 12px 0 0; height: 58px; border-bottom: 1px solid #e6e6e4; } .wk02 td.y { font: 500 14px "JetBrains Mono"; width: 80px; }
.wk02 td.t { width: 72px; } .wk02 td.t img { width: 56px; height: 40px; border-radius: 4px; object-fit: cover; } .wk02 td.p { font-weight: 600; }
.wk02 .wk-case { margin-left: 10px; font: 500 11px "JetBrains Mono"; letter-spacing: .06em; color: #b4532a; } .wk02 td.m { color: #55575b; }
.wk02 .wk-more { margin-top: 18px; display: flex; justify-content: space-between; color: #8a8c90; font-size: 14px; }`,
    html: `<div class="stage wk02">
  <div class="wk-top"><h2>Every project since 2004 <span>· 186</span></h2><div class="wk-tools"><span class="wk-s">Search projects, clients, cities…</span><span class="wkx-chip on">Year ↓</span><span class="wkx-chip">Service</span><span class="wkx-chip">City</span></div></div>
  <table><thead><tr><th>Year</th><th></th><th>Project</th><th>Client</th><th>Service</th><th>City</th></tr></thead><tbody>
  ${[["2025", "stair", "Gulberg Library", "City library board", "Civic", "Lahore", 1], ["2024", "", "Textile mill offices", "Private client", "Workplace", "Faisalabad"], ["2024", "ext1", "DHA Phase 6 house", "Private client", "Residential", "Lahore", 1], ["2023", "", "Clifton school extension", "The Learning Trust", "Education", "Karachi"], ["2023", "", "Blue Area showroom", "Daftar", "Retail", "Islamabad"], ["2022", "courtyard", "Haveli courtyard restoration", "Heritage trust", "Heritage", "Lahore", 1], ["2022", "", "Ravi riverfront pavilion", "Parks department", "Landscape", "Lahore"], ["2021", "", "Model Town clinic", "Shifa Trust", "Healthcare", "Lahore"], ["2021", "", "Multan cold store", "Private client", "Industrial", "Multan"], ["2020", "haveli", "Anarkali haveli survey", "Heritage trust", "Heritage", "Lahore", 1], ["2020", "", "Saddar bookshop", "Private client", "Retail", "Karachi"]].map(([y, t, p, c, s, ci, cs]) => `<tr><td class="y">${y}</td><td class="t">${t ? img(t, "", 160, "") : ""}</td><td class="p">${p}${cs ? '<span class="wk-case">★ CASE</span>' : ""}</td><td class="m">${c}</td><td class="m">${s}</td><td class="m">${ci}</td></tr>`).join("")}
  </tbody></table>
  <div class="wk-more"><span>Showing 11 of 186 · client names shown with permission</span><span>Show 25 more ↓</span></div>
</div>`,
  }),

  "logo-wall-cases": () => ({
    css: `.wk03 { background: #f4f2ee; color: #141518; padding: 64px 80px; } .wk03 .wk-ft { margin-top: 22px; display: flex; justify-content: space-between; font-size: 15px; color: #6b6d72; } .wk03 .wk-ft b { color: #141518; }
.wk03 .wk-hd { display: flex; justify-content: space-between; align-items: end; } .wk03 h2 { font: 600 46px/1.05 "Bricolage Grotesque"; letter-spacing: -.035em; width: 620px; } .wk03 .wk-hd p { color: #6b6d72; font-size: 15px; }
.wk03 .wk-g { margin-top: 44px; display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid #d9d6cf; border-left: 1px solid #d9d6cf; }
.wk03 .wk-t { position: relative; height: 232px; border-right: 1px solid #d9d6cf; border-bottom: 1px solid #d9d6cf; display: grid; place-items: center; }
.wk03 .wk-l { font-size: 26px; color: #2b2c30; } .wk03 .wk-t.case::after { content: "↗"; position: absolute; right: 16px; top: 12px; font-size: 16px; color: #2f5bea; }
.wk03 .wk-t.plain .wk-l { opacity: .45; } .wk03 .wk-t .wk-pl { position: absolute; left: 16px; bottom: 12px; font: 500 10.5px "JetBrains Mono"; letter-spacing: .06em; color: #9a9890; }
.wk03 .wk-t.on { background: #2f5bea; color: #fff; place-items: stretch; padding: 22px; } .wk03 .wk-t.on::after { color: #fff; }
.wk03 .wk-t.on small { font: 500 11px "JetBrains Mono"; letter-spacing: .06em; opacity: .8; } .wk03 .wk-t.on b { display: block; margin-top: 10px; font: 600 24px/1.15 "Bricolage Grotesque"; letter-spacing: -.02em; } .wk03 .wk-t.on span { align-self: end; font-size: 14px; font-weight: 600; }`,
    html: `<div class="stage wk03">
  <div class="wk-hd"><h2>Teams that run their books on Ledgerly.</h2><p>9 of these are written up as cases. Logos shown with each company's permission.</p></div>
  <div class="wk-g">
    <div class="wk-t case"><span class="wk-l" style="font:800 26px Archivo;font-stretch:125%">NOORI TEX</span></div>
    <div class="wk-t on"><small>DAFTAR · 40 PEOPLE</small><b>Month-end close from 9 days to 2</b><span>Read the case →</span></div>
    <div class="wk-t case"><span class="wk-l" style="font:italic 600 30px 'Bodoni Moda'">Dawakhana</span></div>
    <div class="wk-t case"><span class="wk-l" style="font:700 28px 'Bricolage Grotesque';letter-spacing:-.04em">bakeri.</span></div>
    <div class="wk-t case"><span class="wk-l" style="font:500 26px Syne;letter-spacing:.02em">RAVI FM</span></div>
    <div class="wk-t case"><span class="wk-l" style="font:600 28px Fraunces">Chaiwala &amp; Co</span></div>
    <div class="wk-t plain"><span class="wk-l" style="font:300 24px Archivo;letter-spacing:.3em">SAFAR</span><span class="wk-pl">NO CASE YET</span></div>
    <div class="wk-t plain"><span class="wk-l" style="font:700 26px 'Instrument Sans'">kitaab.pk</span><span class="wk-pl">NO CASE YET</span></div>
  </div>
  <div class="wk-ft"><span>Tiles with ↗ open a written case; the rest are clients without one yet.</span><b>All 9 cases →</b></div>
</div>`,
  }),

  // ---------------- cases ----------------
  "outcome-cards": () => ({
    css: `.wk04 { background: #f3efe6; color: #16140f; padding: 60px 80px; }
.wk04 .wk-hd { display: flex; justify-content: space-between; align-items: baseline; } .wk04 h2 { font: 700 44px/1 Syne; letter-spacing: -.04em; } .wk04 .wk-hd a { font-weight: 600; border-bottom: 1.5px solid; padding-bottom: 3px; }
.wk04 .wk-g { margin-top: 40px; display: grid; grid-template-columns: 7fr 5fr; gap: 48px; align-items: start; }
.wk04 .wk-c:nth-child(2) { margin-top: 80px; } .wk04 .wk-f { border-radius: 12px; overflow: hidden; } .wk04 .wk-c:first-child .wk-f { height: 470px; } .wk04 .wk-c:nth-child(2) .wk-f { height: 390px; }
.wk04 .wkx-cap { margin-top: 18px; color: #7d776b; } .wk04 h3 { margin-top: 6px; font: 600 22px/1.2 "Instrument Sans"; letter-spacing: -.01em; }
.wk04 .wk-o { margin-top: 10px; display: flex; align-items: baseline; gap: 14px; } .wk04 .wk-o b { font: 700 52px/1 Syne; letter-spacing: -.04em; color: #c2410c; } .wk04 .wk-o span { font-size: 14px; color: #5f5a50; line-height: 1.4; }`,
    html: `<div class="stage wk04">
  <div class="wk-hd"><h2>Brands we grew, and by how much.</h2><a>All 18 projects →</a></div>
  <div class="wk-g">
    <article class="wk-c"><div class="wk-f">${img("bags1", "wkx-cover", 1000, "Black and red shopping bags with rope handles, packaging for Noori Textiles")}</div><p class="wkx-cap">Noori Textiles · Identity, packaging, web</p><h3>From a market stall to an online store</h3><div class="wk-o"><b class="wkx-tn">+38%</b><span>online orders in six months<br>Shopify data, Jan–Jun 2025</span></div></article>
    <article class="wk-c"><div class="wk-f">${img("app2", "wkx-cover", 800, "The Daftar app's dashboard on a phone held over a desk")}</div><p class="wkx-cap">Daftar · Product design</p><h3>An accounts app shop owners finish</h3><div class="wk-o"><b class="wkx-tn">71%</b><span>finish setup on day one<br>was 32% · in-app data</span></div></article>
  </div>
</div>`,
  }),

  "fullbleed-stack": () => ({
    css: `.wk05 { background: #0f0f0e; color: #fff; }
.wk05 .wk-p { position: absolute; inset: 0 0 90px 0; overflow: hidden; } .wk05 .wk-p::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 45%, rgba(0,0,0,.62)); }
.wk05 .wk-tx { position: absolute; z-index: 2; left: 64px; bottom: 140px; } .wk05 .wkx-cap { opacity: .8; } .wk05 h2 { margin-top: 14px; font: 600 118px/.9 Syne; letter-spacing: -.055em; }
.wk05 .wk-m { margin-top: 18px; display: flex; gap: 24px; align-items: center; font-size: 16px; } .wk05 .wkx-btn { background: #fff; color: #111; }
.wk05 .wk-n { position: absolute; z-index: 2; right: 64px; bottom: 148px; font: 500 15px "JetBrains Mono"; }
.wk05 .wk-next { position: absolute; left: 0; right: 0; bottom: 0; height: 110px; overflow: hidden; border-radius: 18px 18px 0 0; box-shadow: 0 -20px 40px rgba(0,0,0,.5); }
.wk05 .wk-next img { height: 900px; object-position: center 30%; } .wk05 .wk-next span { position: absolute; left: 64px; top: 26px; font: 600 34px Syne; letter-spacing: -.04em; text-shadow: 0 2px 12px rgba(0,0,0,.5); } .wk05 .wk-next i { position: absolute; right: 64px; top: 34px; font: 500 15px "JetBrains Mono"; font-style: normal; }`,
    html: `<div class="stage wk05">
  <div class="wk-p">${img("ext1", "wkx-cover", 1600, "The DHA Phase 6 house at dusk, timber screens lit from inside")}</div>
  <div class="wk-tx"><p class="wkx-cap">Selected work · Residential</p><h2>DHA Phase 6 House</h2><div class="wk-m"><span>Private client · Lahore · 2024</span><span class="wkx-btn">View project →</span></div></div>
  <span class="wk-n">01 / 05</span>
  <div class="wk-next">${img("brick", "wkx-cover", 1600, "")}<span>Haveli Courtyard Restoration</span><i>02 / 05</i></div>
</div>`,
  }),

  "feature-plus-list": () => ({
    css: `.wk06 { background: #fafaf7; color: #121316; padding: 64px 72px; display: grid; grid-template-columns: 7fr 5fr; gap: 56px; }
.wk06 .wkx-cap { color: #7a7c80; } .wk06 .wk-f { margin-top: 18px; height: 440px; border-radius: 10px; overflow: hidden; }
.wk06 .wk-tag { display: inline-block; margin-top: 22px; padding: 5px 10px; border-radius: 99px; background: #e9f74a; font: 500 11px "JetBrains Mono"; letter-spacing: .06em; }
.wk06 h2 { margin-top: 12px; font: 600 36px/1.05 "Bricolage Grotesque"; letter-spacing: -.03em; } .wk06 .wk-s { margin-top: 10px; font-size: 16.5px; line-height: 1.55; color: #45474c; max-width: 640px; }
.wk06 aside { margin-top: 32px; background: #f0efe9; border-radius: 12px; padding: 10px 24px; align-self: start; }
.wk06 aside li { display: grid; grid-template-columns: 84px 1fr auto; gap: 16px; align-items: center; height: 104px; border-bottom: 1px solid #dddbd2; } .wk06 aside li:last-child { border: 0; }
.wk06 aside img { width: 84px; height: 64px; border-radius: 6px; object-fit: cover; } .wk06 aside b { display: block; font-size: 17px; } .wk06 aside span { font-size: 14px; color: #6d6f73; } .wk06 aside i { font-style: normal; font: 500 13px "JetBrains Mono"; color: #6d6f73; }
.wk06 .wk-all { margin: 14px 0 6px; font-weight: 600; }`,
    html: `<div class="stage wk06">
  <article><p class="wkx-cap">Latest work</p><div class="wk-f">${img("note1", "wkx-cover", 1000, "A plain canvas tote bag hanging on a pale wall")}</div><span class="wk-tag">NEW · 2025</span><h2>Noori Textiles goes online</h2><p class="wk-s">A Faisalabad mill sold only to wholesalers. We named the retail line, drew the identity and built a shop that ships the same fabric to homes across Pakistan. Online orders rose 38% in six months.</p></article>
  <aside><ul>${[["bags1", "Bakeri packaging", "Bakeri · Packaging", "2025"], ["app2", "Daftar app", "Daftar · Product", "2024"], ["poster1", "Ravi FM rebrand", "Ravi FM · Identity", "2024"], ["box1", "Mimar wayfinding", "Mimar · Signage", "2023"]].map(([k, n, c, y]) => `<li>${img(k, "", 200, "")}<div><b>${n}</b><span>${c}</span></div><i>${y}</i></li>`).join("")}</ul><p class="wk-all">All 18 projects →</p></aside>
</div>`,
  }),

  // ---------------- grids ----------------
  "filter-grid": () => ({
    css: `.wk07 { background: #f6f4ef; color: #1a1915; padding: 52px 72px; }
.wk07 .wk-hd { display: flex; justify-content: space-between; align-items: end; } .wk07 h2 { font: 400 54px/1 "Instrument Serif"; letter-spacing: -.02em; } .wk07 .wk-n { font: 500 13px "JetBrains Mono"; color: #7a766c; }
.wk07 .wk-f { margin-top: 22px; display: flex; gap: 8px; } .wk07 .wkx-chip { border: 1px solid #c9c4b8; } .wk07 .wkx-chip i { font-style: normal; font: 500 11px "JetBrains Mono"; opacity: .6; }
.wk07 .wkx-chip.on { background: #1a1915; color: #f6f4ef; border-color: #1a1915; }
.wk07 .wk-g { margin-top: 28px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px 24px; }
.wk07 figure > span { display: block; height: 262px; border-radius: 4px; overflow: hidden; } .wk07 figcaption { margin-top: 12px; display: flex; justify-content: space-between; font-size: 16px; } .wk07 figcaption b { font-weight: 600; } .wk07 figcaption span { color: #7a766c; font-size: 14px; }`,
    html: `<div class="stage wk07">
  <div class="wk-hd"><h2>Interiors, homes and workplaces</h2><span class="wk-n">11 of 34 shown</span></div>
  <div class="wk-f"><span class="wkx-chip">All <i>34</i></span><span class="wkx-chip">Residential <i>14</i></span><span class="wkx-chip">Workplace <i>9</i></span><span class="wkx-chip on">Interiors <i>11</i></span><span class="wkx-chip">Hospitality <i>6</i></span></div>
  <div class="wk-g">${[["int1", "Model Town living room", "Interiors · 2024"], ["int2", "Gulberg dining and stair", "Interiors · 2024"], ["kit3", "Bahria Town kitchen", "Interiors · 2023"], ["int4", "DHA reading corner", "Interiors · 2023"], ["bed2", "Clifton guest suite", "Interiors · 2022"], ["livNew2", "F-7 apartment", "Interiors · 2022"]].map(([k, n, m]) => `<figure><span>${img(k, "wkx-cover", 700, n)}</span><figcaption><b>${n}</b><span>${m}</span></figcaption></figure>`).join("")}</div>
</div>`,
  }),

  "masonry-gallery": () => ({
    css: `.wk08 { background: #fff; color: #222; }
.wk08 .wk-hd { position: absolute; left: 60px; top: 40px; right: 60px; display: flex; justify-content: space-between; align-items: baseline; z-index: 2; } .wk08 h2 { font: 400 italic 40px "Cormorant Garamond"; } .wk08 .wkx-cap { color: #8b8b8b; }
.wk08 .wk-m { position: absolute; left: 60px; right: 60px; top: 104px; columns: 4; column-gap: 8px; } .wk08 .wk-m img { width: 100%; margin-bottom: 8px; break-inside: avoid; object-fit: cover; }
.wk08 .wk-fade { position: absolute; left: 0; right: 0; bottom: 0; height: 170px; background: linear-gradient(rgba(255,255,255,0), #fff 70%); z-index: 2; display: flex; align-items: end; justify-content: center; padding-bottom: 34px; } .wk08 .wkx-btn { border: 1px solid #222; background: #fff; }`,
    html: `<div class="stage wk08">
  <div class="wk-hd"><h2>Weddings, 2024</h2><span class="wkx-cap">Sana Rauf Photography · 64 photographs</span></div>
  <div class="wk-m">${[["wed5", "3/4"], ["wedding", "4/3"], ["bride", "4/5"], ["wed3", "3/2"], ["veil", "2/3"], ["wed4", "1/1"], ["wed6", "4/5"], ["wed2", "3/4"], ["lake", "3/2"], ["wed5", "1/1"], ["wedding", "4/5"], ["veil", "3/2"]].map(([k, r], i) => img(k, "", 520, "", "").replace('class=""', `style="aspect-ratio:${r}"`) ).join("")}</div>
  <div class="wk-fade"><span class="wkx-btn">More photographs</span></div>
</div>`,
  }),

  "bento-mixed": () => ({
    css: `.wk09 { background: #ecebe8; color: #111; padding: 40px 48px; display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: 250px 250px 270px; gap: 16px; }
.wk09 > * { position: relative; border-radius: 16px; overflow: hidden; } .wk09 .wk-i { background: #fff; padding: 30px; display: flex; flex-direction: column; justify-content: space-between; }
.wk09 .wk-i h2 { font: 700 40px/1 Syne; letter-spacing: -.04em; } .wk09 .wk-i p { font-size: 16px; color: #56575a; line-height: 1.5; }
.wk09 .wk-c { position: absolute; left: 14px; bottom: 14px; background: #fff; border-radius: 99px; padding: 7px 13px; font-size: 13px; font-weight: 600; }
.wk09 .a { grid-column: 1 / span 4; grid-row: 1; } .wk09 .b { grid-column: 1 / span 4; grid-row: 2 / span 2; } .wk09 .c { grid-column: 5 / span 4; grid-row: 1 / span 2; } .wk09 .d { grid-column: 9 / span 4; grid-row: 1 / span 2; }
.wk09 .e { grid-column: 5 / span 3; grid-row: 3; } .wk09 .f { grid-column: 8 / span 5; grid-row: 3; }`,
    html: `<div class="stage wk09">
  <div class="wk-i a"><h2>Hiba Noor,<br>product designer</h2><p>Eight projects from five years: two apps, a dashboard, three identities and a type system.</p></div>
  <a class="b">${img("abs1", "wkx-cover", 700, "Lilac and orange wave artwork from the Daftar identity")}<span class="wk-c">Daftar identity · 2024</span></a>
  <a class="c">${img("poster2", "wkx-cover", 700, "The Ravi FM app on a phone resting on a laptop")}<span class="wk-c">Ravi FM app · 2025</span></a>
  <a class="d">${img("abs6", "wkx-cover", 700, "Blue line waves, the Safar booking illustration system")}<span class="wk-c">Safar illustrations · 2023</span></a>
  <a class="e">${img("dash", "wkx-cover", 600, "Ledgerly reports dashboard on a laptop")}<span class="wk-c">Ledgerly · 2023</span></a>
  <a class="f">${img("abs3", "wkx-cover", 800, "Colourful bubbles, packaging artwork for Bakeri")}<span class="wk-c">Bakeri packaging · 2022</span></a>
</div>`,
  }),

  "series-covers": () => ({
    css: `.wk10 { background: #121110; color: #ece6dc; padding: 58px 80px; }
.wk10 .wk-hd { display: flex; justify-content: space-between; align-items: baseline; } .wk10 h2 { font: 400 50px/1 "Cormorant Garamond"; } .wk10 .wkx-cap { color: #8f877a; }
.wk10 .wk-g { margin-top: 40px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.wk10 .wk-st { position: relative; height: 470px; } .wk10 .wk-st img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.wk10 .wk-st .bk { transform: rotate(-5deg) translate(-14px, 6px); opacity: .55; } .wk10 .wk-st .bk2 { transform: rotate(4deg) translate(14px, 4px); opacity: .45; } .wk10 .wk-st .fr { box-shadow: 0 24px 40px -20px #000; }
.wk10 h3 { margin-top: 20px; font: 500 28px/1.1 "Cormorant Garamond"; } .wk10 .wk-m { margin-top: 6px; display: flex; justify-content: space-between; font: 500 12px "JetBrains Mono"; letter-spacing: .06em; color: #a39b8d; text-transform: uppercase; }`,
    html: `<div class="stage wk10">
  <div class="wk-hd"><h2>Stories</h2><span class="wkx-cap">18 series · 1,240 photographs</span></div>
  <div class="wk-g">${[["wed5", "wed3", "Sana &amp; Ali, a garden Nikah", "Lahore · Mar 2024", "48 photographs", 1], ["mtn", "peaks", "Hunza in October", "Hunza · Oct 2023", "36 photographs"], ["wed6", "veil", "Mehreen &amp; Omer by the sea", "Karachi · Dec 2024", "52 photographs"]].map(([a, b, t, p, n, on]) => `<a><div class="wk-st">${on ? img(b, "bk", 500, "") + img(a, "bk2", 500, "") : ""}${img(a, "fr", 700, t.replace("&amp;", "and"))}</div><h3>${t}</h3><p class="wk-m"><span>${p}</span><span>${n}</span></p></a>`).join("")}</div>
</div>`,
  }),

  // ---------------- sideways ----------------
  "horizontal-strip": () => ({
    css: `.wk11 { background: #141a17; color: #eef0ea; }
.wk11 .wk-hd { position: absolute; left: 72px; top: 110px; width: 350px; } .wk11 .wkx-cap { color: #93a39a; } .wk11 h2 { margin-top: 16px; font: 400 56px/.98 "Instrument Serif"; letter-spacing: -.02em; } .wk11 .wk-p { margin-top: 18px; color: #b6c0b9; line-height: 1.5; }
.wk11 .wk-s { position: absolute; left: 460px; top: 110px; display: flex; gap: 32px; } .wk11 .wk-c { width: 420px; flex: none; } .wk11 .wk-c > span { display: block; height: 520px; border-radius: 6px; overflow: hidden; }
.wk11 .wk-c b { display: block; margin-top: 16px; font: 500 22px "Instrument Sans"; } .wk11 .wk-c i { font-style: normal; color: #9aa79f; font-size: 15px; }
.wk11 .wk-bar { position: absolute; left: 72px; right: 72px; bottom: 56px; height: 2px; background: rgba(238,240,234,.18); } .wk11 .wk-bar i { position: absolute; left: 0; top: 0; bottom: 0; width: 38%; background: #c9f06b; }
.wk11 .wk-ct { position: absolute; right: 72px; bottom: 74px; font: 500 14px "JetBrains Mono"; } .wk11 .wk-scr { position: absolute; left: 72px; bottom: 74px; font: 500 12px "JetBrains Mono"; color: #93a39a; letter-spacing: .06em; }`,
    html: `<div class="stage wk11">
  <div class="wk-hd"><p class="wkx-cap">Handed over in 2024</p><h2>Seven homes, built and lived in.</h2><p class="wk-p">Every one photographed after the family moved in, not on the day we finished.</p></div>
  <div class="wk-s">${[["house5", "Bahria Town villa", "1 kanal · handed over May 2024"], ["villa2", "DHA Phase 7 house", "2 kanal · handed over Aug 2024"], ["ext2", "Gulberg corner house", "1 kanal · Oct 2024"]].map(([k, n, m]) => `<a class="wk-c"><span>${img(k, "wkx-cover", 900, n)}</span><b>${n}</b><i>${m}</i></a>`).join("")}</div>
  <span class="wk-scr">SCROLL ↓ MOVES THE STRIP →</span><span class="wk-ct">03 / 07</span><div class="wk-bar"><i></i></div>
</div>`,
  }),

  "filmstrip-viewer": () => ({
    css: `.wk12 { background: #f5f1ea; color: #20201c; padding: 44px 72px; display: grid; grid-template-columns: 1fr 300px; gap: 48px; }
.wk12 .wkx-cap { color: #807a6c; } .wk12 h2 { margin-top: 8px; font: 500 40px/1 "Cormorant Garamond"; }
.wk12 .wk-st { position: relative; margin-top: 18px; height: 620px; border-radius: 6px; overflow: hidden; }
.wk12 .wk-ar { position: absolute; top: 50%; width: 52px; height: 52px; margin-top: -26px; border-radius: 50%; background: rgba(255,255,255,.92); display: grid; place-items: center; font-size: 20px; } .wk12 .l { left: 18px; } .wk12 .r { right: 18px; }
.wk12 .wk-cp { margin-top: 12px; display: flex; justify-content: space-between; font-size: 15px; color: #5f5a4f; } .wk12 .wk-cp span:last-child { font: 500 13px "JetBrains Mono"; }
.wk12 .wk-fs { margin-top: 14px; display: flex; gap: 10px; } .wk12 .wk-fs img { width: 96px; height: 64px; border-radius: 4px; object-fit: cover; opacity: .7; } .wk12 .wk-fs img.on { opacity: 1; outline: 2px solid #20201c; outline-offset: 2px; }
.wk12 aside { padding-top: 78px; } .wk12 dl div { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid #ddd6c8; font-size: 15px; } .wk12 dt { color: #807a6c; }
.wk12 .wkx-btn { margin-top: 28px; width: 100%; background: #20201c; color: #f5f1ea; } .wk12 .wk-n { margin-top: 12px; font-size: 13px; color: #807a6c; }`,
    html: `<div class="stage wk12">
  <div><p class="wkx-cap">Rooms · Karimabad Lodge, Hunza</p><h2>The Garden Suite</h2>
    <div class="wk-st">${img("suite", "wkx-cover", 1200, "The Garden Suite: king bed facing the terrace doors")}<span class="wk-ar l">‹</span><span class="wk-ar r">›</span></div>
    <div class="wk-cp"><span>King bed facing the terrace doors, morning light</span><span>4 / 12</span></div>
    <div class="wk-fs">${["bed2", "livNew", "bathNew2", "suite", "palmsPool", "duskPool", "int3", "courtyard"].map((k, i) => img(k, i === 3 ? "on" : "", 200, "")).join("")}</div></div>
  <aside><dl><div><dt>Size</dt><dd>42 m²</dd></div><div><dt>Bed</dt><dd>King</dd></div><div><dt>Sleeps</dt><dd>2 + 1 child</dd></div><div><dt>Outside</dt><dd>Garden terrace</dd></div><div><dt>From</dt><dd class="wkx-tn">PKR 38,000 / night</dd></div></dl><span class="wkx-btn">Check dates</span><p class="wk-n">Every photo is this suite. Nothing staged or rendered.</p></aside>
</div>`,
  }),

  "reel-grid": () => ({
    css: `.wk13 { background: #0c0c0d; color: #f1f0ec; padding: 50px 64px; }
.wk13 .wk-hd { display: flex; justify-content: space-between; align-items: baseline; } .wk13 h2 { font: 700 44px/1 Syne; letter-spacing: -.04em; } .wk13 .wkx-cap { color: #8b8a86; }
.wk13 .wk-g { margin-top: 30px; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: 236px 236px 236px; gap: 16px 16px; }
.wk13 .wk-v { position: relative; border-radius: 8px; overflow: hidden; } .wk13 .wk-v.big { grid-column: 1 / span 2; grid-row: 1 / span 2; }
.wk13 .wk-v::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 50%, rgba(0,0,0,.65)); }
.wk13 .wkx-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2; } .wk13 .wk-v:not(.big) .wkx-play { width: 44px; height: 44px; } .wk13 .wk-v:not(.big) .wkx-play::before { border-left-width: 12px; border-top-width: 7px; border-bottom-width: 7px; }
.wk13 .wk-d { position: absolute; right: 10px; top: 10px; z-index: 2; background: rgba(0,0,0,.6); padding: 4px 8px; border-radius: 4px; font: 500 12px "JetBrains Mono"; }
.wk13 .wk-t { position: absolute; left: 16px; bottom: 12px; z-index: 2; } .wk13 .wk-t b { display: block; font-size: 16px; } .wk13 .wk-t span { font-size: 13px; color: #c8c6bf; } .wk13 .big .wk-t b { font: 700 30px Syne; letter-spacing: -.03em; }`,
    html: `<div class="stage wk13">
  <div class="wk-hd"><h2>Films</h2><span class="wkx-cap">Lantern Films, Karachi · captions on every film</span></div>
  <div class="wk-g">
    <a class="wk-v big">${img("film2", "wkx-cover", 1000, "")}<span class="wkx-play"></span><span class="wk-d">02:10</span><span class="wk-t"><b>Showreel 2025</b><span>Nine clients, two minutes</span></span></a>
    ${[["stage", "Ravi FM live sessions", "Ravi FM · 2025", "03:05"], ["film1", "Behind the shoot", "Bakeri · 2024", "00:45"], ["concert", "Lahore Music Meet", "LMM · 2024", "01:42"], ["mic", "A voice for Chaiwala", "Chaiwala &amp; Co · 2024", "00:30"], ["wed6", "Mehreen &amp; Omer", "Wedding film · 2023", "04:20"]].map(([k, t, c, d]) => `<a class="wk-v">${img(k, "wkx-cover", 600, "")}<span class="wkx-play"></span><span class="wk-d">${d}</span><span class="wk-t"><b>${t}</b><span>${c}</span></span></a>`).join("")}
  </div>
</div>`,
  }),

  // ---------------- listings ----------------
  "property-listings": () => ({
    css: `.wk14 { background: #f4f5f2; color: #17201b; padding: 44px 64px; }
.wk14 .wk-hd { display: flex; justify-content: space-between; align-items: center; } .wk14 h2 { font: 600 34px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .wk14 h2 span { color: #7b847e; font-weight: 500; }
.wk14 .wk-fb { margin-top: 20px; display: flex; gap: 10px; padding: 10px; background: #fff; border-radius: 12px; box-shadow: 0 1px 0 rgba(0,0,0,.06); } .wk14 .wk-fb > span { flex: 1; height: 48px; border: 1px solid #e0e3df; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-size: 15px; } .wk14 .wk-fb small { color: #7b847e; font-size: 12px; display: block; }
.wk14 .wk-fb > .go { flex: none; width: 150px; justify-content: center; background: #17201b; color: #fff; font-weight: 600; border: 0; }
.wk14 .wk-g { margin-top: 24px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; } .wk14 .wk-c { background: #fff; border-radius: 12px; overflow: hidden; }
.wk14 .wk-ph { position: relative; height: 420px; }
.wk14 .wk-ft { margin-top: 26px; display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: #7b847e; } .wk14 .wk-ft b { height: 48px; padding: 0 22px; display: inline-grid; place-items: center; border: 1px solid #17201b; border-radius: 8px; color: #17201b; font-weight: 600; } .wk14 .wk-st { position: absolute; left: 12px; top: 12px; padding: 5px 10px; border-radius: 6px; font: 600 11.5px "JetBrains Mono"; letter-spacing: .05em; }
.wk14 .s1 { background: #dff3e4; color: #1c6b37; } .wk14 .s2 { background: #fdf0d2; color: #8a5a00; } .wk14 .s3 { background: #e8e8e6; color: #555; }
.wk14 .wk-sv { position: absolute; right: 12px; top: 12px; width: 44px; height: 44px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 18px; }
.wk14 .wk-b { padding: 16px 18px 18px; } .wk14 .wk-pr { font: 700 23px "Instrument Sans"; letter-spacing: -.01em; } .wk14 .wk-pr small { font-size: 13px; font-weight: 500; color: #7b847e; }
.wk14 .wk-fx { margin-top: 8px; display: flex; gap: 14px; font-size: 14.5px; color: #3d4741; } .wk14 .wk-loc { margin-top: 6px; font-size: 14px; color: #7b847e; } .wk14 .sold .wk-ph img { filter: grayscale(.6); }`,
    html: `<div class="stage wk14">
  <div class="wk-hd"><h2>Homes for sale in DHA Lahore <span>· 28</span></h2><span style="font-size:15px">Sort: <b>Newest</b></span></div>
  <div class="wk-fb"><span><span><small>Type</small>House</span>▾</span><span><span><small>Area</small>DHA, all phases</span>▾</span><span><span><small>Price</small>PKR 3–10 crore</span>▾</span><span><span><small>Beds</small>3+</span>▾</span><span class="go">Show 28</span></div>
  <div class="wk-g">${[["house5", "s1", "FOR SALE", "PKR 9.5 crore", "5 bd", "6 ba", "1 kanal", "Phase 6, Block C"], ["villa2", "s2", "UNDER OFFER", "PKR 6.1 crore", "4 bd", "5 ba", "1 kanal", "Phase 7, Block U"], ["house6", "s3", "SOLD", "PKR 4.2 crore", "3 bd", "4 ba", "10 marla", "Phase 8, Air Avenue", "sold"]].map(([k, s, st, p, b1, b2, a, l, x]) => `<article class="wk-c ${x ?? ""}"><div class="wk-ph">${img(k, "wkx-cover", 700, "")}<span class="wk-st ${s}">${st}</span><span class="wk-sv">♡</span></div><div class="wk-b"><p class="wk-pr wkx-tn">${p}</p><p class="wk-fx"><span>${b1}</span><span>·</span><span>${b2}</span><span>·</span><span>${a}</span></p><p class="wk-loc">${l}, DHA Lahore</p></div></article>`).join("")}</div>
  <div class="wk-ft"><span>Showing 3 of 28 · prices and status checked this week</span><b>Show more homes</b></div>
</div>`,
  }),

  "product-collection": () => ({
    css: `.wk15 { background: #fbf8f4; color: #1f1a17; padding: 46px 64px; }
.wk15 .wk-hd { display: flex; justify-content: space-between; align-items: baseline; } .wk15 h2 { font: 500 40px/1 "Cormorant Garamond"; } .wk15 .wk-hd a { font-size: 15px; border-bottom: 1px solid; }
.wk15 .wk-t { margin-top: 18px; display: flex; gap: 26px; border-bottom: 1px solid #e7ded3; } .wk15 .wk-t span { padding: 12px 0; font-size: 15px; color: #7c7067; } .wk15 .wk-t span.on { color: #1f1a17; box-shadow: inset 0 -2px 0 #1f1a17; }
.wk15 .wk-g { margin-top: 26px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; } .wk15 .wk-ph { position: relative; height: 520px; background: #efe8de; overflow: hidden; }
.wk15 .wk-ph img { height: 100%; } .wk15 .wk-badge { position: absolute; left: 10px; top: 10px; background: #fff; padding: 4px 8px; font: 600 10.5px "JetBrains Mono"; letter-spacing: .06em; }
.wk15 .wk-q { position: absolute; left: 10px; right: 10px; bottom: 10px; height: 44px; background: #1f1a17; color: #fff; display: grid; place-items: center; font-size: 14px; font-weight: 600; }
.wk15 .wk-n { margin-top: 12px; display: flex; justify-content: space-between; font-size: 15px; } .wk15 .wk-n s { color: #a3978c; margin-right: 6px; } .wk15 .wk-n .sale { color: #a33a26; }
.wk15 .wk-sw { margin-top: 8px; display: flex; gap: 6px; } .wk15 .wk-sw i { width: 16px; height: 16px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.15); }`,
    html: `<div class="stage wk15">
  <div class="wk-hd"><h2>New in: Lawn 2025</h2><a>Shop all 64 →</a></div>
  <div class="wk-t"><span class="on">All</span><span>Unstitched</span><span>Ready to wear</span><span>Dupattas</span><span>Kids</span></div>
  <div class="wk-g">${[["kurta", "Gulnar 3-piece", "Rs 8,950", "", "NEW", ["#c9a27e", "#5b6b4f", "#e9e2d6"]], ["fash5", "Zeba printed kurta", "Rs 5,450", "", "", ["#f1ede6", "#3a4f74"]], ["knit", "Noor knit dupatta", "Rs 3,200", "Rs 4,000", "SALE", ["#d8c8b0", "#7c5b47", "#222"], true], ["clothes1", "Sehar crochet top", "Rs 4,750", "", "LOW STOCK", ["#efe4cf"]]].map(([k, n, p, was, b, sw, q]) => `<article><div class="wk-ph">${img(k, "wkx-cover", 600, n)}${b ? `<span class="wk-badge">${b}</span>` : ""}${q ? '<span class="wk-q">Quick add · S M L</span>' : ""}</div><p class="wk-n"><span>${n}</span><span class="wkx-tn">${was ? `<s>${was}</s><span class="sale">${p}</span>` : p}</span></p><p class="wk-sw">${sw.map((c) => `<i style="background:${c}"></i>`).join("")}</p></article>`).join("")}</div>
</div>`,
  }),

  "lookbook-shop": () => ({
    css: `.wk16 { background: #e9e3d8; color: #231d17; }
.wk16 .wk-ph { position: absolute; left: 72px; top: 56px; width: 640px; height: 788px; overflow: hidden; }
.wk16 .wk-mk { position: absolute; width: 34px; height: 34px; border-radius: 50%; background: #fff; color: #231d17; display: grid; place-items: center; font: 600 14px "Instrument Sans"; box-shadow: 0 0 0 6px rgba(255,255,255,.35); }
.wk16 .wk-tx { position: absolute; left: 790px; top: 92px; right: 80px; } .wk16 .wkx-cap { color: #7d7266; } .wk16 h2 { margin-top: 14px; font: 400 64px/.95 "Cormorant Garamond"; } .wk16 h2 em { display: block; }
.wk16 ol { margin-top: 40px; border-top: 1px solid #231d17; } .wk16 li { display: grid; grid-template-columns: 40px 1fr auto 24px; align-items: center; height: 72px; border-bottom: 1px solid rgba(35,29,23,.18); font-size: 17px; }
.wk16 li i { font-style: normal; width: 28px; height: 28px; border-radius: 50%; border: 1px solid #231d17; display: grid; place-items: center; font-size: 13px; } .wk16 li .wkx-tn { color: #5d5248; } .wk16 li.on { background: rgba(255,255,255,.4); }
.wk16 .wkx-btn { margin-top: 30px; background: #231d17; color: #e9e3d8; }`,
    html: `<div class="stage wk16">
  <div class="wk-ph">${img("fash5", "wkx-cover", 900, "A woman in a long floral wrap dress and woven bag on a beach path")}${[[52, 30, 1], [40, 56, 2], [64, 66, 3], [44, 86, 4]].map(([x, y, n]) => `<span class="wk-mk" style="left:${x}%;top:${y}%">${n}</span>`).join("")}</div>
  <div class="wk-tx"><p class="wkx-cap">Look 03 of 08</p><h2>Summer by the sea,<em>SS25</em></h2>
  <ol>${[["Gul wrap dress, printed lawn", "Rs 9,800"], ["Linen shoulder tie", "Rs 1,900"], ["Woven palm tote", "Rs 4,200", 1], ["Kolhapuri flats, tan", "Rs 5,600"]].map(([n, p, on], i) => `<li${on ? ' class="on"' : ""}><i>${i + 1}</i><span>${n}</span><span class="wkx-tn">${p}</span><span>→</span></li>`).join("")}</ol>
  <span class="wkx-btn">Shop the look · Rs 21,500</span></div>
</div>`,
  }),

  // ---------------- proof ----------------
  "before-after-slider": () => ({
    css: `.wk17 { background: #f3f1ec; color: #1d1f1e; padding: 52px 72px; display: grid; grid-template-columns: 860px 1fr; gap: 56px; }
.wk17 .wk-tabs { display: flex; gap: 8px; margin-bottom: 18px; } .wk17 .wkx-chip { border: 1px solid #c8c6bf; } .wk17 .wkx-chip.on { background: #1d1f1e; color: #fff; border-color: #1d1f1e; }
.wk17 .wk-cmp { position: relative; height: 700px; border-radius: 8px; overflow: hidden; } .wk17 .wk-cmp img { position: absolute; inset: 0; }
.wk17 .wk-bf { position: absolute; inset: 0; clip-path: inset(0 48% 0 0); } .wk17 .wk-bf img { filter: saturate(.85); }
.wk17 .wk-dv { position: absolute; top: 0; bottom: 0; left: 52%; width: 2px; background: #fff; } .wk17 .wk-h { position: absolute; left: 52%; top: 50%; width: 52px; height: 52px; margin: -26px 0 0 -26px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 15px; box-shadow: 0 0 0 4px rgba(0,0,0,.12), 0 8px 20px -6px rgba(0,0,0,.4); }
.wk17 .wk-lb { position: absolute; top: 16px; padding: 6px 10px; background: rgba(0,0,0,.6); color: #fff; font: 600 11px "JetBrains Mono"; letter-spacing: .08em; } .wk17 .l { left: 16px; } .wk17 .r { right: 16px; }
.wk17 aside { padding-top: 54px; } .wk17 .wkx-cap { color: #7b7a73; } .wk17 h2 { margin-top: 12px; font: 600 34px/1.08 "Instrument Sans"; letter-spacing: -.025em; }
.wk17 dl { margin-top: 26px; } .wk17 dl div { padding: 13px 0; border-top: 1px solid #dbd8d0; font-size: 15.5px; line-height: 1.45; } .wk17 dt { font: 500 11px "JetBrains Mono"; letter-spacing: .07em; text-transform: uppercase; color: #7b7a73; margin-bottom: 3px; }
.wk17 .wk-cs { margin-top: 18px; padding: 12px 14px; background: #e6efe7; border-radius: 8px; font-size: 14px; color: #2c5134; line-height: 1.45; }`,
    html: `<div class="stage wk17">
  <div><div class="wk-tabs"><span class="wkx-chip on">Bathroom</span><span class="wkx-chip">Kitchen</span><span class="wkx-chip">Roof terrace</span></div>
    <div class="wk-cmp">${img("bathNew1", "wkx-cover", 1200, "After: walk-in shower, grey porcelain floor, timber vanity")}<div class="wk-bf">${img("bath", "wkx-cover", 1200, "Before: the old bathroom with a pedestal basin")}</div><span class="wk-dv"></span><span class="wk-h" role="slider" aria-label="Before and after" aria-valuenow="52">◀▶</span><span class="wk-lb l">BEFORE</span><span class="wk-lb r">AFTER</span></div></div>
  <aside><p class="wkx-cap">Ghar Studio · Renovations</p><h2>A bathroom in Model Town, six weeks</h2>
    <dl><div><dt>What we did</dt><dd>Stripped to brick, new drainage, walk-in shower, porcelain floor, timber vanity.</dd></div><div><dt>Time</dt><dd>Six weeks, family living at home</dd></div><div><dt>Cost band</dt><dd class="wkx-tn">Rs 9–11 lakh</dd></div></dl>
    <p class="wk-cs">Shown with the owners' written consent. Both photos from the same corner, same lens, not retouched. Every house is different; so is every result.</p></aside>
</div>`,
  }),

  "results-pairs": () => ({
    css: `.wk18 { background: #fff; color: #18202a; padding: 52px 64px; }
.wk18 h2 { font: 600 38px/1.05 "Bricolage Grotesque"; letter-spacing: -.03em; } .wk18 .wk-sub { margin-top: 8px; color: #5c6672; font-size: 15.5px; }
.wk18 .wk-f { margin-top: 20px; display: flex; gap: 8px; } .wk18 .wkx-chip { background: #f0f3f6; } .wk18 .wkx-chip.on { background: #18202a; color: #fff; }
.wk18 .wk-g { margin-top: 26px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; } .wk18 .wk-pr { display: grid; grid-template-columns: 1fr 1fr; gap: 3px; border-radius: 10px; overflow: hidden; }
.wk18 .wk-pr span { position: relative; height: 420px; } .wk18 .wk-pr b { position: absolute; left: 8px; top: 8px; background: rgba(255,255,255,.92); padding: 3px 7px; border-radius: 4px; font: 600 10.5px "JetBrains Mono"; letter-spacing: .06em; }
.wk18 figcaption { margin-top: 12px; } .wk18 figcaption strong { display: block; font-size: 17px; } .wk18 figcaption span { font-size: 14px; color: #5c6672; } .wk18 .wk-ok { margin-left: 8px; color: #1f7a45; font-weight: 600; }
.wk18 .wk-n { margin-top: 26px; font-size: 13.5px; color: #5c6672; }`,
    html: `<div class="stage wk18">
  <h2>Results, shown with consent</h2><p class="wk-sub">Same corner, same lens, same time of day, not retouched. Every house is different.</p>
  <div class="wk-f"><span class="wkx-chip on">All 14</span><span class="wkx-chip">Kitchens 5</span><span class="wkx-chip">Bathrooms 4</span><span class="wkx-chip">Living rooms 5</span></div>
  <div class="wk-g">${[["oldroom", "livNew", "Living room, Johar Town", "4 weeks"], ["kitOld2", "kit2", "Kitchen refit, Cantt", "8 weeks"], ["bath", "bathNew2", "Bathroom, Model Town", "6 weeks"]].map(([a, b, t, w]) => `<figure><div class="wk-pr"><span>${img(a, "wkx-cover", 420, "Before: " + t)}<b>BEFORE</b></span><span>${img(b, "wkx-cover", 420, "After: " + t)}<b>AFTER</b></span></div><figcaption><strong>${t}</strong><span>${w} between photos<span class="wk-ok">✓ consent on file</span></span></figcaption></figure>`).join("")}</div>
  <p class="wk-n">Placeholder pairs: on the real site both photos of a pair come from the same room, shot the same way.</p>
</div>`,
  }),

  "renovation-progress": () => ({
    css: `.wk19 { background: #f4f1ea; color: #1e1c18; padding: 60px 72px; }
.wk19 .wkx-cap { color: #7f786b; } .wk19 h2 { margin-top: 12px; font: 400 48px/1.02 "Instrument Serif"; letter-spacing: -.02em; max-width: 900px; }
.wk19 .wk-tl { position: relative; margin-top: 46px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; } .wk19 .wk-tl::before { content: ""; position: absolute; left: 7px; right: 0; top: 7px; height: 2px; background: #1e1c18; opacity: .8; }
.wk19 .wk-s { position: relative; padding-top: 34px; } .wk19 .wk-s::before { content: ""; position: absolute; left: 0; top: 0; width: 16px; height: 16px; border-radius: 50%; background: #f4f1ea; box-shadow: inset 0 0 0 2px #1e1c18; } .wk19 .wk-s.last::before { background: #d9531e; box-shadow: none; }
.wk19 .wk-s time { font: 500 12px "JetBrains Mono"; letter-spacing: .07em; text-transform: uppercase; color: #7f786b; } .wk19 .wk-s h3 { margin-top: 4px; font-size: 19px; font-weight: 600; }
.wk19 .wk-s span { display: block; margin-top: 14px; height: 380px; border-radius: 4px; overflow: hidden; } .wk19 .wk-s p { margin-top: 12px; font-size: 15px; line-height: 1.5; color: #4c473e; }`,
    html: `<div class="stage wk19">
  <p class="wkx-cap">Taleem Foundation · School 14 of 20</p><h2>Clifton school: eleven months from slab to first class.</h2>
  <div class="wk-tl">${[["Mar 2024", "Site", "site1", "Slab poured after soil tests; steel from a Karachi mill."], ["Jun 2024", "Frame", "reno4", "Roof on before the monsoon, two weeks late after a steel delay."], ["Oct 2024", "Finishing", "paint", "Plaster, floors and paint; solar panels fitted on the roof."], ["Feb 2025", "Open", "classroom", "320 pupils on the first day, six classrooms and a library.", 1]].map(([d, t, k, p, l]) => `<div class="wk-s${l ? " last" : ""}"><time>${d}</time><h3>${t}</h3><span>${img(k, "wkx-cover", 500, t + " stage")}</span><p>${p}</p></div>`).join("")}</div>
</div>`,
  }),

  // ---------------- table ----------------
  "dish-gallery": () => ({
    css: `.wk20 { background: #1b1410; color: #f2e6d4; padding: 48px 64px; }
.wk20 .wk-hd { display: flex; justify-content: space-between; align-items: baseline; } .wk20 h2 { font: 500 48px/1 "Cormorant Garamond"; } .wk20 .wk-hd a { color: #e0a25a; font-size: 15px; }
.wk20 .wk-t { margin-top: 20px; display: flex; gap: 8px; } .wk20 .wkx-chip { border: 1px solid rgba(242,230,212,.3); } .wk20 .wkx-chip.on { background: #e0a25a; color: #1b1410; border-color: #e0a25a; }
.wk20 .wk-g { margin-top: 26px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px 22px; } .wk20 figure > span { display: block; aspect-ratio: 4 / 3; border-radius: 4px; overflow: hidden; }
.wk20 figcaption { margin-top: 12px; } .wk20 .wk-n { display: flex; justify-content: space-between; gap: 10px; font: 500 21px/1.1 "Cormorant Garamond"; } .wk20 .wk-n i { font-style: normal; color: #e0a25a; font: 500 15px "Instrument Sans"; white-space: nowrap; }
.wk20 .wk-d { margin-top: 4px; font-size: 13.5px; color: #b9a891; } .wk20 .wk-m { margin-left: 6px; font: 600 10px "JetBrains Mono"; letter-spacing: .05em; color: #e9795a; }`,
    html: `<div class="stage wk20">
  <div class="wk-hd"><h2>From the kitchen</h2><a>Full menu →</a></div>
  <div class="wk-t"><span class="wkx-chip">Small plates</span><span class="wkx-chip on">Karahi &amp; curries</span><span class="wkx-chip">From the tandoor</span><span class="wkx-chip">Sweet</span></div>
  <div class="wk-g">${[["food8", "Chicken karahi", "Rs 2,450", "Tomato, ginger, green chilli", "SPICY"], ["food11", "Paneer makhni", "Rs 1,650", "Butter, cream, fenugreek", "V"], ["karahi", "Mutton handi", "Rs 2,950", "Slow-cooked in clay", ""], ["dal", "Dal and roti thali", "Rs 1,100", "Daal, sabzi, raita, two rotis", "V"], ["food13", "Sindhi biryani", "Rs 1,350", "Potato, plum, fried onion", "SPICY"], ["food9", "Chicken pulao", "Rs 1,250", "Yakhni rice, a whole leg", ""], ["food14", "Pav bhaji", "Rs 850", "Butter pav, mashed sabzi", "V"], ["food10", "Samosa chaat", "Rs 650", "Chickpeas, tamarind, yoghurt", "V"]].map(([k, n, p, d, m]) => `<figure><span>${img(k, "wkx-cover", 500, n)}</span><figcaption><p class="wk-n"><span>${n}</span><i class="wkx-tn">${p}</i></p><p class="wk-d">${d}${m ? `<span class="wk-m">${m}</span>` : ""}</p></figcaption></figure>`).join("")}</div>
</div>`,
  }),

  "signature-dishes": () => ({
    css: `.wk21 { background: #2a1712; color: #f4e5cf; padding: 50px 80px; text-align: center; }
.wk21 .wkx-cap { color: #c9a07a; } .wk21 h2 { margin-top: 10px; font: 400 italic 54px/1 "Cormorant Garamond"; }
.wk21 .wk-g { margin-top: 36px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; align-items: start; text-align: left; } .wk21 .wk-c:nth-child(2) { margin-top: -10px; } .wk21 .wk-c:nth-child(1), .wk21 .wk-c:nth-child(3) { margin-top: 40px; }
.wk21 .wk-c > span { display: block; height: 400px; border-radius: 200px 200px 6px 6px; overflow: hidden; } .wk21 .wk-c:nth-child(2) > span { height: 440px; }
.wk21 h3 { margin-top: 18px; font: 500 32px/1 "Cormorant Garamond"; } .wk21 .wk-c p { margin-top: 8px; font-size: 15px; line-height: 1.5; color: #d7c2a6; } .wk21 .wk-c b { display: block; margin-top: 8px; color: #f0a95c; font-weight: 600; }`,
    html: `<div class="stage wk21">
  <p class="wkx-cap">Signature dishes · Dera Nihari, Gawalmandi</p><h2>What people come back for</h2>
  <div class="wk-g">${[["naan", "Tandoori tikka", "Marinated overnight in yoghurt and our own masala, charred in the tandoor.", "Rs 1,450"], ["food8", "Nihari", "Slow overnight on a low flame, bone marrow on request, since 1974.", "Rs 1,650"], ["food12", "Seekh kebab", "Four hand-pressed skewers with mint chutney and onions.", "Rs 1,350"]].map(([k, n, d, p]) => `<article class="wk-c"><span>${img(k, "wkx-cover", 600, n)}</span><h3>${n}</h3><p>${d}</p><b class="wkx-tn">${p}</b></article>`).join("")}</div>
</div>`,
  }),

  // ---------------- place ----------------
  "project-map": () => ({
    css: `.wk22 { background: #f2f0ea; color: #1c1f22; padding: 50px 64px; }
.wk22 h2 { font: 600 36px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .wk22 .wk-ct { margin-top: 10px; display: flex; gap: 18px; font: 500 13px "JetBrains Mono"; color: #6b6f73; }
.wk22 .wk-map { position: absolute; left: 64px; top: 170px; width: 800px; height: 680px; border-radius: 12px; background: #e8e5dc; color: #1c1f22; overflow: hidden; } .wk22 .wk-map svg { position: absolute; left: 80px; top: 30px; width: 640px; }
.wk22 .wk-pin { position: absolute; width: 16px; height: 16px; border-radius: 50%; background: #d9542b; box-shadow: 0 0 0 4px rgba(217,84,43,.2); } .wk22 .wk-pin.on { width: 24px; height: 24px; margin: -4px; background: #1c1f22; box-shadow: 0 0 0 6px rgba(28,31,34,.18); }
.wk22 .wk-card { position: absolute; left: 470px; top: 280px; width: 250px; background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 20px 40px -20px rgba(0,0,0,.45); } .wk22 .wk-card span { display: block; height: 140px; } .wk22 .wk-card div { padding: 12px 14px; } .wk22 .wk-card b { display: block; } .wk22 .wk-card small { color: #6b6f73; font-size: 13px; }
.wk22 aside { position: absolute; left: 904px; right: 64px; top: 170px; height: 680px; overflow: hidden; } .wk22 aside h3 { font: 500 11.5px "JetBrains Mono"; letter-spacing: .08em; color: #6b6f73; padding: 14px 0 8px; }
.wk22 aside li { display: flex; justify-content: space-between; align-items: center; height: 54px; border-bottom: 1px solid #dcd8ce; font-size: 15.5px; } .wk22 aside li span { color: #6b6f73; font-size: 13.5px; } .wk22 aside li.on { font-weight: 600; box-shadow: inset 3px 0 0 #1c1f22; padding-left: 12px; }`,
    html: `<div class="stage wk22">
  <h2>Where our buildings stand</h2><p class="wk-ct"><span>LAHORE 24</span><span>KARACHI 11</span><span>ISLAMABAD 6</span><span>· 41 BUILT</span></p>
  <div class="wk-map">${MAP}${[[370, 170], [340, 215], [395, 240, 1], [360, 260], [300, 430], [275, 470], [320, 455], [415, 120], [430, 95]].map(([x, y, on]) => `<span class="wk-pin${on ? " on" : ""}" style="left:${x + 80}px;top:${y + 30}px"></span>`).join("")}
    <div class="wk-card"><span>${img("stair", "wkx-cover", 500, "Gulberg Library")}</span><div><b>Gulberg Library</b><small>Lahore · 2023 · Civic</small></div></div></div>
  <aside><h3>LAHORE</h3><ul>${[["Gulberg Library", "2023", 1], ["DHA Phase 6 house", "2024"], ["Haveli courtyard", "2022"], ["Model Town clinic", "2021"]].map(([n, y, on]) => `<li${on ? ' class="on"' : ""}>${n}<span>${y}</span></li>`).join("")}</ul><h3>KARACHI</h3><ul>${[["Clifton school wing", "2025"], ["Korangi warehouse", "2022"], ["Saddar bookshop", "2020"]].map(([n, y]) => `<li>${n}<span>${y}</span></li>`).join("")}</ul><h3>ISLAMABAD</h3><ul>${[["F-7 studio offices", "2022"], ["Margalla house", "2019"]].map(([n, y]) => `<li>${n}<span>${y}</span></li>`).join("")}</ul></aside>
</div>`,
  }),

  "drawing-sheet": () => ({
    css: `.wk23 { background: #fdfdfb; color: #1a1a1a; padding: 40px 56px; }
.wk23 .wk-tabs { display: flex; gap: 30px; font: 500 13px "JetBrains Mono"; letter-spacing: .05em; } .wk23 .wk-tabs span { padding-bottom: 10px; color: #8b8b86; } .wk23 .wk-tabs span.on { color: #1a1a1a; box-shadow: inset 0 -2px 0 #c2410c; }
.wk23 .wk-sh { position: absolute; left: 56px; right: 56px; top: 96px; bottom: 40px; border: 1.5px solid #1a1a1a; display: grid; grid-template-columns: 6fr 4fr 3fr; grid-template-rows: 1fr 58px; }
.wk23 .wk-ph { grid-row: 1; border-right: 1px solid #1a1a1a; overflow: hidden; } .wk23 .wk-dr { border-right: 1px solid #1a1a1a; padding: 34px; display: flex; flex-direction: column; justify-content: center; color: #1a1a1a; } .wk23 .wk-dr small { margin-top: 12px; font: 500 11px "JetBrains Mono"; letter-spacing: .06em; color: #6b6b66; }
.wk23 .wk-fx { padding: 26px 22px; } .wk23 h2 { font: 700 30px/1 Syne; letter-spacing: -.04em; } .wk23 dl { margin-top: 22px; } .wk23 dl div { padding: 10px 0; border-top: 1px solid #d8d8d3; } .wk23 dt { font: 500 10.5px "JetBrains Mono"; letter-spacing: .07em; color: #6b6b66; } .wk23 dd { margin-top: 3px; font-size: 15px; }
.wk23 .wk-fx a { display: inline-block; margin-top: 18px; font-weight: 600; border-bottom: 1.5px solid; }
.wk23 .wk-tb { grid-column: 1 / -1; border-top: 1px solid #1a1a1a; display: flex; align-items: center; gap: 40px; padding: 0 20px; font: 500 11.5px "JetBrains Mono"; letter-spacing: .07em; text-transform: uppercase; }`,
    html: `<div class="stage wk23">
  <div class="wk-tabs"><span class="on">01 Gulberg house</span><span>02 Haveli courtyard</span><span>03 Clifton school</span><span>04 F-7 offices</span></div>
  <div class="wk-sh"><div class="wk-ph">${img("house6", "wkx-cover", 900, "The Gulberg house: white walls, a stair window and a lawn")}</div>
    <div class="wk-dr">${PLAN}<small>GROUND FLOOR · 1:200</small></div>
    <div class="wk-fx"><h2>Gulberg house</h2><dl><div><dt>SITE</dt><dd>Gulberg III, Lahore</dd></div><div><dt>AREA</dt><dd class="wkx-tn">520 m² · 5,600 sq ft</dd></div><div><dt>YEAR</dt><dd>2023</dd></div><div><dt>TEAM</dt><dd>Noor Studio with Hamid Engineers</dd></div><div><dt>STATUS</dt><dd>Built</dd></div></dl><a>Full case →</a></div>
    <div class="wk-tb"><span>Noor Studio</span><span>Project 01 / 06</span><span>Drawn 2023</span><span style="margin-left:auto">Sheet A-101</span></div></div>
</div>`,
  }),
};
