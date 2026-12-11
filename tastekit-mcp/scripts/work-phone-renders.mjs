// Phone renders of every work recipe for the Gallery Lab: each section rebuilt for a 375px screen from its `mobile`
// plan, in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS). Hover previews become
// thumbnails in the rows, filters a chip row that scrolls inside itself, masonry two columns, every item a 44px+
// target, and the only thing that moves sideways is a contained scroll-snap row (data-swipe) with a count; the page
// never scrolls sideways. Every class inside a render starts with `wq`.
import { MAP, PLAN, WPHOTO } from "./work-renders.mjs";

const img = (k, cls = "", w = 600, alt = "") => `<img class="${cls}" src="${WPHOTO(k, w)}" alt="${alt}" loading="lazy" decoding="async">`;
const cnt = (a, b) => `<div class="wqx-cnt"><span>${a} / ${b}</span><span class="wqx-arr" aria-hidden="true"><i>←</i><i>→</i></span></div>`;
const chips = (list, on = 0, cls = "") => `<div class="wqx-chips ${cls}" data-swipe>${list.map((c, i) => `<span class="wqx-chip${i === on ? " on" : ""}">${c}</span>`).join("")}</div>`;

export const WORK_PHONE_CSS = `
.ph[class*=" wq"] { box-sizing: border-box; }
.ph h2, .ph h3, .ph ul, .ph ol, .ph figure, .ph dl, .ph dd, .ph dt { margin: 0; padding: 0; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .wqx-cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .wqx-tn { font-variant-numeric: tabular-nums; }
.ph .wqx-cover { width: 100%; height: 100%; object-fit: cover; }
.ph .wqx-btn { display: flex; align-items: center; justify-content: center; min-height: 48px; border-radius: 999px; font-weight: 600; font-size: 15.5px; }
.ph .wqx-chips { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; margin: 0 -20px; padding: 0 20px; } .ph .wqx-chips::-webkit-scrollbar { display: none; }
.ph .wqx-chip { flex: none; display: inline-flex; align-items: center; height: 44px; padding: 0 16px; border-radius: 99px; font-size: 14.5px; font-weight: 500; border: 1px solid rgba(0,0,0,.18); white-space: nowrap; }
.ph .wqx-chip.on { background: #17181a; color: #fff; border-color: #17181a; }
.ph .wqx-sw { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; margin: 0 -20px; padding: 0 20px; scrollbar-width: none; } .ph .wqx-sw::-webkit-scrollbar { display: none; }
.ph .wqx-sw > * { flex: none; width: 82%; scroll-snap-align: start; scroll-margin-left: 20px; }
.ph .wqx-cnt { display: flex; justify-content: space-between; align-items: center; padding-top: 14px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; }
.ph .wqx-arr { display: flex; gap: 8px; } .ph .wqx-arr i { font-style: normal; width: 44px; height: 44px; border-radius: 50%; border: 1px solid currentColor; display: grid; place-items: center; opacity: .7; }
.ph .wqx-row { display: flex; align-items: center; gap: 14px; min-height: 76px; padding: 8px 0; border-bottom: 1px solid rgba(0, 0, 0, .12); }
.ph .wqx-row .wqx-th { width: 64px; height: 48px; border-radius: 4px; overflow: hidden; flex: none; }
.ph .wqx-row .wqx-go { margin-left: auto; font-size: 18px; opacity: .5; }
`;

export const PHONES = {
  // ---------------- index ----------------
  "index-hover-preview": () => ({
    css: `.wq01 { background: #efece5; color: #171614; padding: 34px 20px 28px; }
.wq01 .wq-hd { display: flex; justify-content: space-between; color: #77736b; padding-bottom: 14px; border-bottom: 1px solid #171614; }
.wq01 .wqx-row b { display: block; font: 600 20px/1.05 Syne; letter-spacing: -.035em; } .wq01 .wqx-row span { font-size: 13px; color: #6d695f; }
.wq01 .wqx-btn { margin-top: 22px; border: 1px solid #171614; }`,
    html: `<div class="ph wq01"><div class="wq-hd wqx-cap"><span>Selected work, 2016–2025</span><span>(24)</span></div>
  <ul>${[["haveli", "Haveli Courtyard House", "Private client · 2024"], ["stair", "Gulberg Library", "Library board · 2023"], ["courtyard", "Ravi Riverfront Pavilion", "Parks department · 2022"], ["int5", "Model Town Clinic", "Shifa Trust · 2021"], ["studio2", "F-7 Studio Offices", "Daftar · 2020"], ["brick", "Clifton School Wing", "The Learning Trust · 2019"]].map(([k, n, m]) => `<li class="wqx-row"><span class="wqx-th">${img(k, "wqx-cover", 200, "")}</span><span><b>${n}</b><span>${m}</span></span><i class="wqx-go">→</i></li>`).join("")}</ul>
  <span class="wqx-btn">See the full index · 24</span></div>`,
  }),

  "archive-table": () => ({
    css: `.wq02 { background: #fbfaf7; color: #1c1d1f; padding: 32px 20px 28px; }
.wq02 h2 { font: 600 27px/1.08 "Instrument Sans"; letter-spacing: -.03em; } .wq02 h2 span { color: #8a8c90; }
.wq02 .wq-s { margin-top: 16px; height: 48px; border: 1px solid #d5d6d8; border-radius: 10px; display: flex; align-items: center; padding: 0 14px; color: #8a8c90; }
.wq02 .wq-t { margin-top: 10px; display: flex; gap: 8px; } .wq02 .wq-t span { flex: 1; height: 44px; border: 1px solid #d5d6d8; border-radius: 10px; display: grid; place-items: center; font-size: 14.5px; font-weight: 500; }
.wq02 ul { margin-top: 12px; } .wq02 li { padding: 12px 0; border-bottom: 1px solid #e6e6e4; display: flex; gap: 12px; align-items: center; min-height: 64px; }
.wq02 li .wqx-th { width: 56px; height: 42px; border-radius: 4px; overflow: hidden; flex: none; } .wq02 li b { display: block; font-size: 16px; } .wq02 li small { font-size: 13px; color: #6d6f73; }
.wq02 .wq-c { display: inline-block; margin-left: 6px; font: 600 10px "JetBrains Mono"; color: #b4532a; letter-spacing: .05em; } .wq02 .wq-y { font: 500 13px "JetBrains Mono"; width: 40px; flex: none; color: #55575b; }
.wq02 .wqx-btn { margin-top: 18px; border: 1px solid #1c1d1f; }`,
    html: `<div class="ph wq02"><h2>Every project since 2004 <span>· 186</span></h2><div class="wq-s">Search projects…</div><div class="wq-t"><span>Sort: Year ↓</span><span>Filter · 0</span></div>
  <ul>${[["2025", "stair", "Gulberg Library", "Library board · Civic · Lahore", 1], ["2024", "", "Textile mill offices", "Private client · Workplace · Faisalabad"], ["2024", "ext1", "DHA Phase 6 house", "Private client · Residential · Lahore", 1], ["2023", "", "Clifton school extension", "The Learning Trust · Education · Karachi"], ["2023", "", "Blue Area showroom", "Daftar · Retail · Islamabad"], ["2022", "courtyard", "Haveli courtyard restoration", "Heritage trust · Heritage · Lahore", 1]].map(([y, k, n, m, c]) => `<li><span class="wq-y">${y}</span>${k ? `<span class="wqx-th">${img(k, "wqx-cover", 160, "")}</span>` : ""}<span><b>${n}${c ? '<span class="wq-c">CASE</span>' : ""}</b><small>${m}</small></span></li>`).join("")}</ul>
  <span class="wqx-btn">Show 20 more</span></div>`,
  }),

  "logo-wall-cases": () => ({
    css: `.wq03 { background: #f4f2ee; color: #141518; padding: 34px 20px 30px; }
.wq03 h2 { font: 600 29px/1.05 "Bricolage Grotesque"; letter-spacing: -.035em; } .wq03 .wq-p { margin-top: 8px; font-size: 14px; color: #6b6d72; }
.wq03 .wq-g { margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .wq03 .wq-t { background: #fff; border-radius: 10px; padding: 14px; min-height: 150px; display: flex; flex-direction: column; justify-content: space-between; }
.wq03 .wq-l { font-size: 20px; } .wq03 .wq-t p { font-size: 14px; line-height: 1.35; font-weight: 600; } .wq03 .wq-t i { font-style: normal; font-size: 13px; color: #2f5bea; font-weight: 600; }
.wq03 .wq-pl { margin-top: 16px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .wq03 .wq-pl span { height: 56px; border: 1px solid #dedad2; border-radius: 8px; display: grid; place-items: center; font-size: 14px; color: #8b8d92; }`,
    html: `<div class="ph wq03"><h2>Teams that run their books on Ledgerly.</h2><p class="wq-p">9 written up as cases · logos shown with permission</p>
  <div class="wq-g">${[["font:800 18px Archivo;font-stretch:125%", "NOORI TEX", "Stock counts reconcile daily"], ["font:700 20px 'Bricolage Grotesque'", "daftar.", "Month-end close from 9 days to 2"], ["font:italic 600 21px 'Bodoni Moda'", "Dawakhana", "Three branches on one ledger"], ["font:700 20px 'Bricolage Grotesque';letter-spacing:-.04em", "bakeri.", "GST filing in an afternoon"]].map(([st, n, r]) => `<a class="wq-t"><span class="wq-l" style="${st}">${n}</span><p>${r}</p><i>Read the case →</i></a>`).join("")}</div>
  <div class="wq-pl"><span style="font:300 13px Archivo;letter-spacing:.25em">SAFAR</span><span style="font-weight:700">kitaab.pk</span><span style="font:600 15px Fraunces">Chaiwala</span></div></div>`,
  }),

  // ---------------- cases ----------------
  "outcome-cards": () => ({
    css: `.wq04 { background: #f3efe6; color: #16140f; padding: 34px 20px 28px; }
.wq04 h2 { font: 700 30px/1.02 Syne; letter-spacing: -.04em; } .wq04 article { margin-top: 24px; } .wq04 .wq-f { height: 250px; border-radius: 10px; overflow: hidden; }
.wq04 .wqx-cap { margin-top: 12px; color: #7d776b; } .wq04 h3 { margin-top: 4px; font-size: 19px; } .wq04 .wq-o { margin-top: 6px; display: flex; gap: 10px; align-items: baseline; }
.wq04 .wq-o b { font: 700 36px/1 Syne; letter-spacing: -.04em; color: #c2410c; } .wq04 .wq-o span { font-size: 13px; color: #5f5a50; line-height: 1.35; } .wq04 .wqx-btn { margin-top: 26px; border: 1px solid #16140f; }`,
    html: `<div class="ph wq04"><h2>Brands we grew, and by how much.</h2>
  <article><div class="wq-f">${img("bags1", "wqx-cover", 700, "Packaging for Noori Textiles")}</div><p class="wqx-cap">Noori Textiles · Identity, web</p><h3>From a market stall to an online store</h3><div class="wq-o"><b class="wqx-tn">+38%</b><span>online orders in six months<br>Shopify data, Jan–Jun 2025</span></div></article>
  <article><div class="wq-f">${img("app2", "wqx-cover", 700, "The Daftar app")}</div><p class="wqx-cap">Daftar · Product design</p><h3>An accounts app shop owners finish</h3><div class="wq-o"><b class="wqx-tn">71%</b><span>finish setup on day one<br>was 32% · in-app data</span></div></article>
  <span class="wqx-btn">All 18 projects</span></div>`,
  }),

  "fullbleed-stack": () => ({
    css: `.wq05 { background: #0f0f0e; color: #fff; padding: 0 0 20px; }
.wq05 .wq-p { position: relative; height: 560px; overflow: hidden; margin-bottom: 10px; } .wq05 .wq-p::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 45%, rgba(0,0,0,.7)); }
.wq05 .wq-t { position: absolute; left: 20px; right: 20px; bottom: 22px; z-index: 2; } .wq05 .wqx-cap { opacity: .8; } .wq05 h2 { margin-top: 8px; font: 600 34px/.95 Syne; letter-spacing: -.045em; }
.wq05 .wq-m { margin-top: 12px; display: flex; justify-content: space-between; align-items: center; font-size: 14px; } .wq05 .wq-m i { font-style: normal; font: 500 13px "JetBrains Mono"; }
.wq05 .wqx-btn { margin-top: 14px; background: #fff; color: #111; } .wq05 .wq-ix { margin: 6px 20px 0; border: 1px solid rgba(255,255,255,.4); }`,
    html: `<div class="ph wq05">${[["ext1", "DHA Phase 6 House", "Private client · Lahore · 2024", "01 / 05", 1], ["brick", "Haveli Courtyard Restoration", "Heritage trust · Lahore · 2022", "02 / 05"]].map(([k, n, m, c, b]) => `<a class="wq-p">${img(k, "wqx-cover", 700, n)}<div class="wq-t"><p class="wqx-cap">Selected work</p><h2>${n}</h2><div class="wq-m"><span>${m}</span><i>${c}</i></div>${b ? '<span class="wqx-btn">View project</span>' : ""}</div></a>`).join("")}<span class="wqx-btn wq-ix">See all 24 projects</span></div>`,
  }),

  "feature-plus-list": () => ({
    css: `.wq06 { background: #fafaf7; color: #121316; padding: 30px 20px 28px; }
.wq06 .wqx-cap { color: #7a7c80; } .wq06 .wq-f { margin-top: 12px; height: 260px; border-radius: 10px; overflow: hidden; }
.wq06 .wq-tag { display: inline-block; margin-top: 16px; padding: 4px 9px; border-radius: 99px; background: #e9f74a; font: 500 10.5px "JetBrains Mono"; letter-spacing: .06em; }
.wq06 h2 { margin-top: 8px; font: 600 27px/1.05 "Bricolage Grotesque"; letter-spacing: -.03em; } .wq06 .wq-s { margin-top: 8px; font-size: 15.5px; line-height: 1.5; color: #45474c; }
.wq06 ul { margin-top: 18px; border-top: 1px solid #dddbd2; } .wq06 .wqx-row b { display: block; font-size: 16px; } .wq06 .wqx-row span { font-size: 13px; color: #6d6f73; }`,
    html: `<div class="ph wq06"><p class="wqx-cap">Latest work</p><div class="wq-f">${img("note1", "wqx-cover", 700, "A canvas tote for Noori Textiles")}</div><span class="wq-tag">NEW · 2025</span><h2>Noori Textiles goes online</h2><p class="wq-s">A Faisalabad mill sold only to wholesalers. We named the retail line, drew the identity and built a shop. Online orders rose 38% in six months.</p>
  <ul>${[["bags1", "Bakeri packaging", "Bakeri · 2025"], ["app2", "Daftar app", "Daftar · 2024"], ["poster1", "Ravi FM rebrand", "Ravi FM · 2024"]].map(([k, n, m]) => `<li class="wqx-row"><span class="wqx-th">${img(k, "wqx-cover", 200, "")}</span><span><b>${n}</b><span>${m}</span></span><i class="wqx-go">→</i></li>`).join("")}</ul></div>`,
  }),

  // ---------------- grids ----------------
  "filter-grid": () => ({
    css: `.wq07 { background: #f6f4ef; color: #1a1915; padding: 32px 20px 28px; }
.wq07 h2 { font: 400 36px/1 "Instrument Serif"; letter-spacing: -.02em; } .wq07 .wq-n { margin: 6px 0 14px; font: 500 12px "JetBrains Mono"; color: #7a766c; }
.wq07 .wqx-chips { position: sticky; top: 0; padding-bottom: 6px; background: #f6f4ef; } .wq07 .wqx-chip i { font-style: normal; margin-left: 6px; font: 500 11px "JetBrains Mono"; opacity: .6; }
.wq07 figure { margin-top: 18px; } .wq07 figure > span { display: block; height: 250px; border-radius: 4px; overflow: hidden; } .wq07 figcaption { margin-top: 10px; display: flex; justify-content: space-between; font-size: 15.5px; } .wq07 figcaption span { color: #7a766c; font-size: 13px; }
.wq07 .wqx-btn { margin-top: 22px; border: 1px solid #1a1915; }`,
    html: `<div class="ph wq07"><h2>Interiors, homes and workplaces</h2><p class="wq-n">11 of 34 shown</p>
  ${chips(["Interiors <i>11</i>", "All <i>34</i>", "Residential <i>14</i>", "Workplace <i>9</i>", "Hospitality <i>6</i>"])}
  ${[["int1", "Model Town living room", "2024"], ["int2", "Gulberg dining and stair", "2024"], ["kit3", "Bahria Town kitchen", "2023"]].map(([k, n, y]) => `<figure><span>${img(k, "wqx-cover", 700, n)}</span><figcaption><b>${n}</b><span>${y}</span></figcaption></figure>`).join("")}
  <span class="wqx-btn">Show 8 more</span></div>`,
  }),

  "masonry-gallery": () => ({
    css: `.wq08 { background: #fff; color: #222; padding: 28px 16px 26px; }
.wq08 h2 { font: 400 italic 32px "Cormorant Garamond"; padding: 0 4px; } .wq08 .wqx-cap { margin: 4px 4px 16px; color: #8b8b8b; }
.wq08 .wq-m { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; align-items: start; } .wq08 .wq-c { display: grid; gap: 6px; } .wq08 .wq-m img { width: 100%; object-fit: cover; }
.wq08 .wq-v { position: relative; margin: 16px -16px 0; background: #111; color: #fff; padding: 12px 16px 16px; } .wq08 .wq-v img { height: 240px; width: 100%; object-fit: cover; } .wq08 .wq-x { position: absolute; right: 12px; top: 8px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,.4); display: grid; place-items: center; }
.wq08 .wq-v p { margin-top: 10px; display: flex; justify-content: space-between; font-size: 14px; } .wq08 .wq-v p span:last-child { font: 500 12px "JetBrains Mono"; } .wq08 .wq-v small { display: block; margin-bottom: 10px; font: 500 11px "JetBrains Mono"; letter-spacing: .06em; opacity: .7; }
.wq08 .wqx-btn { margin-top: 18px; border: 1px solid #222; }`,
    html: `<div class="ph wq08"><h2>Weddings, 2024</h2><p class="wqx-cap">Sana Rauf Photography · 64 photographs</p>
  <div class="wq-m"><div class="wq-c">${[["wed5", "3/4"], ["bride", "4/5"], ["wed6", "1/1"]].map(([k, r]) => img(k, "", 360, "").replace('class=""', `style="aspect-ratio:${r}"`)).join("")}</div><div class="wq-c">${[["wedding", "4/3"], ["veil", "2/3"], ["wed4", "1/1"]].map(([k, r]) => img(k, "", 360, "").replace('class=""', `style="aspect-ratio:${r}"`)).join("")}</div></div>
  <span class="wqx-btn">More photographs</span>
  <div class="wq-v" role="dialog" aria-label="Photo viewer"><small>TAP A PHOTO: THE VIEWER</small><span class="wq-x">✕</span>${img("wed3", "", 700, "Sana and Ali under the balloons at their garden Nikah")}<p><span>Sana &amp; Ali, a garden Nikah</span><span>3 / 64</span></p></div></div>`,
  }),

  "bento-mixed": () => ({
    css: `.wq09 { background: #ecebe8; color: #111; padding: 26px 16px 24px; }
.wq09 .wq-i { background: #fff; border-radius: 14px; padding: 20px; } .wq09 h2 { font: 700 28px/1 Syne; letter-spacing: -.04em; } .wq09 .wq-i p { margin-top: 10px; font-size: 14.5px; color: #56575a; line-height: 1.45; }
.wq09 .wq-g { margin-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .wq09 .wq-g a { position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 1; } .wq09 .wq-g a.lead { grid-column: 1 / -1; aspect-ratio: 4 / 3; }
.wq09 .wq-c { position: absolute; left: 10px; bottom: 10px; background: #fff; border-radius: 99px; padding: 6px 11px; font-size: 12.5px; font-weight: 600; } .wq09 .wqx-btn { margin-top: 14px; background: #111; color: #fff; }`,
    html: `<div class="ph wq09"><div class="wq-i"><h2>Hiba Noor, product designer</h2><p>Eight projects from five years: two apps, a dashboard, three identities and a type system.</p></div>
  <div class="wq-g">${[["poster2", "Ravi FM app · 2025", "lead"], ["abs1", "Daftar identity"], ["abs6", "Safar illustrations"], ["dash", "Ledgerly · 2023"], ["abs3", "Bakeri packaging"]].map(([k, c, l]) => `<a class="${l ?? ""}">${img(k, "wqx-cover", 600, c)}<span class="wq-c">${c}</span></a>`).join("")}</div>
  <span class="wqx-btn">All eight projects</span></div>`,
  }),

  "series-covers": () => ({
    css: `.wq10 { background: #121110; color: #ece6dc; padding: 32px 20px 28px; }
.wq10 h2 { font: 400 38px/1 "Cormorant Garamond"; } .wq10 .wqx-cap { margin-top: 6px; color: #8f877a; }
.wq10 a { display: block; margin-top: 24px; } .wq10 a > span { display: block; aspect-ratio: 4 / 5; overflow: hidden; } .wq10 h3 { margin-top: 12px; font: 500 24px/1.1 "Cormorant Garamond"; }
.wq10 .wq-m { margin-top: 4px; display: flex; justify-content: space-between; font: 500 11px "JetBrains Mono"; letter-spacing: .06em; color: #a39b8d; text-transform: uppercase; } .wq10 .wqx-btn { margin-top: 26px; border: 1px solid rgba(236,230,220,.4); }`,
    html: `<div class="ph wq10"><h2>Stories</h2><p class="wqx-cap">18 series · 1,240 photographs</p>
  ${[["wed5", "Sana &amp; Ali, a garden Nikah", "Lahore · Mar 2024", "48 photographs"], ["mtn", "Hunza in October", "Hunza · Oct 2023", "36 photographs"]].map(([k, t, p, n]) => `<a><span>${img(k, "wqx-cover", 700, t.replace("&amp;", "and"))}</span><h3>${t}</h3><p class="wq-m"><span>${p}</span><span>${n}</span></p></a>`).join("")}
  <span class="wqx-btn">All 18 stories</span></div>`,
  }),

  // ---------------- sideways ----------------
  "horizontal-strip": () => ({
    css: `.wq11 { background: #141a17; color: #eef0ea; padding: 34px 20px 30px; }
.wq11 .wqx-cap { color: #93a39a; } .wq11 h2 { margin: 10px 0 8px; font: 400 38px/1 "Instrument Serif"; } .wq11 .wq-p { color: #b6c0b9; font-size: 15px; margin-bottom: 20px; }
.wq11 .wq-c > span { display: block; height: 360px; border-radius: 6px; overflow: hidden; } .wq11 .wq-c b { display: block; margin-top: 12px; font-size: 18px; font-weight: 500; } .wq11 .wq-c i { font-style: normal; font-size: 13.5px; color: #9aa79f; }
.wq11 .wqx-btn { margin-top: 22px; border: 1px solid rgba(238,240,234,.4); }`,
    html: `<div class="ph wq11"><p class="wqx-cap">Handed over in 2024</p><h2>Seven homes, built and lived in.</h2><p class="wq-p">Photographed after the family moved in.</p>
  <div class="wqx-sw" data-swipe>${[["house5", "Bahria Town villa", "1 kanal · May 2024"], ["villa2", "DHA Phase 7 house", "2 kanal · Aug 2024"], ["ext2", "Gulberg corner house", "1 kanal · Oct 2024"]].map(([k, n, m]) => `<a class="wq-c"><span>${img(k, "wqx-cover", 600, n)}</span><b>${n}</b><i>${m}</i></a>`).join("")}</div>
  ${cnt(1, 7)}<span class="wqx-btn">All homes we've built</span></div>`,
  }),

  "filmstrip-viewer": () => ({
    css: `.wq12 { background: #f5f1ea; color: #20201c; padding: 30px 20px 28px; }
.wq12 .wqx-cap { color: #807a6c; } .wq12 h2 { margin-top: 6px; font: 500 32px/1 "Cormorant Garamond"; } .wq12 .wq-f { margin: 8px 0 16px; font-size: 14px; color: #5f5a4f; }
.wq12 .wqx-sw > * { width: 100%; height: 260px; border-radius: 6px; overflow: hidden; } .wq12 .wq-cp { margin-top: 10px; font-size: 14px; color: #5f5a4f; }
.wq12 dl { margin-top: 16px; } .wq12 dl div { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #ddd6c8; font-size: 15px; } .wq12 dt { color: #807a6c; }
.wq12 .wqx-btn { margin-top: 20px; background: #20201c; color: #f5f1ea; }`,
    html: `<div class="ph wq12"><p class="wqx-cap">Rooms · Karimabad Lodge</p><h2>The Garden Suite</h2><p class="wq-f">42 m² · King bed · Garden terrace</p>
  <div class="wqx-sw" data-swipe>${["suite", "bed2", "bathNew2", "palmsPool"].map((k) => `<span>${img(k, "wqx-cover", 700, "")}</span>`).join("")}</div>
  ${cnt(4, 12)}<p class="wq-cp">King bed facing the terrace doors, morning light</p>
  <dl><div><dt>Sleeps</dt><dd>2 + 1 child</dd></div><div><dt>From</dt><dd class="wqx-tn">PKR 38,000 / night</dd></div></dl><span class="wqx-btn">Check dates</span></div>`,
  }),

  "reel-grid": () => ({
    css: `.wq13 { background: #0c0c0d; color: #f1f0ec; padding: 30px 20px 26px; }
.wq13 h2 { font: 700 32px/1 Syne; letter-spacing: -.04em; } .wq13 .wqx-cap { margin-top: 6px; color: #8b8a86; }
.wq13 .wq-v { position: relative; display: block; margin-top: 18px; aspect-ratio: 16 / 9; border-radius: 8px; overflow: hidden; } .wq13 .wq-v::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 50%, rgba(0,0,0,.65)); }
.wq13 .wq-pl { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2; width: 56px; height: 56px; border-radius: 50%; background: #fff; display: grid; place-items: center; } .wq13 .wq-pl::before { content: ""; margin-left: 4px; border-left: 15px solid #111; border-top: 9px solid transparent; border-bottom: 9px solid transparent; }
.wq13 .wq-d { position: absolute; right: 8px; top: 8px; z-index: 2; background: rgba(0,0,0,.6); padding: 3px 7px; border-radius: 4px; font: 500 11px "JetBrains Mono"; }
.wq13 .wq-t { margin-top: 10px; } .wq13 .wq-t b { display: block; font-size: 16px; } .wq13 .wq-t span { font-size: 13px; color: #b8b6af; } .wq13 .wqx-btn { margin-top: 22px; border: 1px solid rgba(241,240,236,.35); }`,
    html: `<div class="ph wq13"><h2>Films</h2><p class="wqx-cap">Posters only · tap to play with sound · captions on</p>
  ${[["film2", "Showreel 2025", "Nine clients, two minutes", "02:10"], ["stage", "Ravi FM live sessions", "Ravi FM · 2025", "03:05"], ["film1", "Behind the shoot", "Bakeri · 2024", "00:45"]].map(([k, t, c, d]) => `<a class="wq-v">${img(k, "wqx-cover", 700, "")}<span class="wq-pl" role="img" aria-label="Play ${t}"></span><span class="wq-d">${d}</span></a><p class="wq-t"><b>${t}</b><span>${c}</span></p>`).join("")}
  <span class="wqx-btn">All 14 films</span></div>`,
  }),

  // ---------------- listings ----------------
  "property-listings": () => ({
    css: `.wq14 { background: #f4f5f2; color: #17201b; padding: 28px 20px 26px; }
.wq14 h2 { font: 600 26px/1.08 "Bricolage Grotesque"; letter-spacing: -.03em; } .wq14 h2 span { color: #7b847e; font-weight: 500; }
.wq14 .wq-t { margin: 14px 0 16px; display: flex; gap: 8px; } .wq14 .wq-t span { flex: 1; height: 48px; border-radius: 10px; background: #fff; border: 1px solid #e0e3df; display: grid; place-items: center; font-weight: 600; font-size: 15px; } .wq14 .wq-t span:first-child { background: #17201b; color: #fff; border-color: #17201b; }
.wq14 article { background: #fff; border-radius: 12px; overflow: hidden; margin-bottom: 14px; } .wq14 .wq-ph { position: relative; height: 220px; }
.wq14 .wq-st { position: absolute; left: 10px; top: 10px; padding: 5px 9px; border-radius: 6px; font: 600 11px "JetBrains Mono"; } .wq14 .s1 { background: #dff3e4; color: #1c6b37; } .wq14 .s2 { background: #fdf0d2; color: #8a5a00; }
.wq14 .wq-sv { position: absolute; right: 10px; top: 10px; width: 44px; height: 44px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 18px; }
.wq14 .wq-b { padding: 14px 16px 16px; } .wq14 .wq-pr { font: 700 21px "Instrument Sans"; } .wq14 .wq-fx { margin-top: 4px; font-size: 14px; color: #3d4741; } .wq14 .wq-l { margin-top: 3px; font-size: 13.5px; color: #7b847e; }`,
    html: `<div class="ph wq14"><h2>Homes for sale in DHA Lahore <span>· 28</span></h2><div class="wq-t"><span>Filters · 2</span><span>Sort: Newest</span></div>
  ${[["house5", "s1", "FOR SALE", "PKR 9.5 crore", "5 bd · 6 ba · 1 kanal", "Phase 6, Block C"], ["villa2", "s2", "UNDER OFFER", "PKR 6.1 crore", "4 bd · 5 ba · 1 kanal", "Phase 7, Block U"]].map(([k, s, st, p, f, l]) => `<article><div class="wq-ph">${img(k, "wqx-cover", 700, "")}<span class="wq-st ${s}">${st}</span><span class="wq-sv">♡</span></div><div class="wq-b"><p class="wq-pr wqx-tn">${p}</p><p class="wq-fx">${f}</p><p class="wq-l">${l}, DHA Lahore</p></div></article>`).join("")}</div>`,
  }),

  "product-collection": () => ({
    css: `.wq15 { background: #fbf8f4; color: #1f1a17; padding: 28px 16px 26px; }
.wq15 h2 { font: 500 32px/1 "Cormorant Garamond"; padding: 0 4px; } .wq15 .wqx-chips { margin: 14px -16px 16px; padding: 0 16px; }
.wq15 .wq-g { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 10px; } .wq15 .wq-ph { position: relative; aspect-ratio: 4 / 5; background: #efe8de; overflow: hidden; }
.wq15 .wq-bag { position: absolute; right: 6px; bottom: 6px; width: 44px; height: 44px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 17px; box-shadow: 0 2px 8px rgba(0,0,0,.15); }
.wq15 .wq-bd { position: absolute; left: 6px; top: 6px; background: #fff; padding: 3px 6px; font: 600 9.5px "JetBrains Mono"; letter-spacing: .05em; }
.wq15 .wq-n { margin-top: 8px; font-size: 14px; } .wq15 .wq-p { font-size: 14px; font-weight: 600; } .wq15 .wq-p s { color: #a3978c; font-weight: 400; margin-right: 4px; } .wq15 .wq-p .sale { color: #a33a26; } .wq15 .wq-c { font-size: 12.5px; color: #7c7067; }
.wq15 .wqx-btn { margin-top: 20px; border: 1px solid #1f1a17; }`,
    html: `<div class="ph wq15"><h2>New in: Lawn 2025</h2>${chips(["All", "Unstitched", "Ready to wear", "Dupattas", "Kids"])}
  <div class="wq-g">${[["kurta", "Gulnar 3-piece", "Rs 8,950", "", "NEW", "+2 colours"], ["fash5", "Zeba printed kurta", "Rs 5,450", "", "", "+1 colour"], ["knit", "Noor knit dupatta", "Rs 3,200", "Rs 4,000", "SALE", "+2 colours"], ["clothes1", "Sehar crochet top", "Rs 4,750", "", "LOW STOCK", "1 colour"]].map(([k, n, p, was, b, c]) => `<a><div class="wq-ph">${img(k, "wqx-cover", 400, n)}${b ? `<span class="wq-bd">${b}</span>` : ""}<span class="wq-bag" role="img" aria-label="Add ${n} to bag">+</span></div><p class="wq-n">${n}</p><p class="wq-p wqx-tn">${was ? `<s>${was}</s><span class="sale">${p}</span>` : p}</p><p class="wq-c">${c}</p></a>`).join("")}</div>
  <span class="wqx-btn">Shop all 64</span></div>`,
  }),

  "lookbook-shop": () => ({
    css: `.wq16 { background: #e9e3d8; color: #231d17; padding: 28px 20px 26px; }
.wq16 .wqx-cap { color: #7d7266; } .wq16 h2 { margin: 8px 0 16px; font: 400 40px/.95 "Cormorant Garamond"; }
.wq16 .wq-ph { position: relative; aspect-ratio: 4 / 5; overflow: hidden; margin: 0 -20px; }
.wq16 .wq-mk { position: absolute; width: 44px; height: 44px; margin: -22px 0 0 -22px; display: grid; place-items: center; } .wq16 .wq-mk::before { content: attr(data-n); width: 30px; height: 30px; border-radius: 50%; background: #fff; display: grid; place-items: center; font: 600 13px "Instrument Sans"; box-shadow: 0 0 0 5px rgba(255,255,255,.35); }
.wq16 ol { margin-top: 14px; border-top: 1px solid #231d17; } .wq16 li { display: grid; grid-template-columns: 34px 1fr auto; align-items: center; min-height: 56px; border-bottom: 1px solid rgba(35,29,23,.18); font-size: 15px; }
.wq16 li i { font-style: normal; width: 26px; height: 26px; border-radius: 50%; border: 1px solid #231d17; display: grid; place-items: center; font-size: 12px; } .wq16 .wqx-btn { margin-top: 18px; background: #231d17; color: #e9e3d8; }`,
    html: `<div class="ph wq16"><p class="wqx-cap">Look 03 of 08</p><h2>Summer by the sea, SS25</h2>
  <div class="wq-ph">${img("fash5", "wqx-cover", 700, "A woman in a floral wrap dress on a beach path")}${[[52, 30, 1], [40, 56, 2], [66, 68, 3], [44, 88, 4]].map(([x, y, n]) => `<span class="wq-mk" data-n="${n}" style="left:${x}%;top:${y}%"></span>`).join("")}</div>
  <ol>${[["Gul wrap dress", "Rs 9,800"], ["Linen shoulder tie", "Rs 1,900"], ["Woven palm tote", "Rs 4,200"], ["Kolhapuri flats", "Rs 5,600"]].map(([n, p], i) => `<li><i>${i + 1}</i><span>${n}</span><span class="wqx-tn">${p} →</span></li>`).join("")}</ol>
  <span class="wqx-btn">Shop the look · Rs 21,500</span></div>`,
  }),

  // ---------------- proof ----------------
  "before-after-slider": () => ({
    css: `.wq17 { background: #f3f1ec; color: #1d1f1e; padding: 28px 20px 26px; }
.wq17 .wqx-cap { color: #7b7a73; } .wq17 h2 { margin: 6px 0 14px; font: 600 25px/1.1 "Instrument Sans"; letter-spacing: -.025em; }
.wq17 .wq-c { position: relative; aspect-ratio: 4 / 3; border-radius: 8px; overflow: hidden; touch-action: pan-y; } .wq17 .wq-c > img, .wq17 .wq-bf img { position: absolute; inset: 0; } .wq17 .wq-bf { position: absolute; inset: 0; clip-path: inset(0 45% 0 0); }
.wq17 .wq-dv { position: absolute; top: 0; bottom: 0; left: 55%; width: 2px; background: #fff; } .wq17 .wq-h { position: absolute; left: 55%; top: 50%; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 13px; box-shadow: 0 4px 14px -4px rgba(0,0,0,.4); }
.wq17 .wq-lb { position: absolute; top: 10px; padding: 4px 8px; background: rgba(0,0,0,.6); color: #fff; font: 600 10px "JetBrains Mono"; letter-spacing: .07em; } .wq17 .l { left: 10px; } .wq17 .r { right: 10px; }
.wq17 .wq-tg { margin-top: 12px; display: grid; grid-template-columns: 1fr 1fr; border: 1px solid #1d1f1e; border-radius: 99px; overflow: hidden; } .wq17 .wq-tg span { height: 44px; display: grid; place-items: center; font-weight: 600; } .wq17 .wq-tg .on { background: #1d1f1e; color: #fff; }
.wq17 dl { margin-top: 16px; } .wq17 dl div { padding: 11px 0; border-top: 1px solid #dbd8d0; font-size: 15px; } .wq17 dt { font: 500 10.5px "JetBrains Mono"; letter-spacing: .07em; text-transform: uppercase; color: #7b7a73; }
.wq17 .wq-cs { margin-top: 12px; padding: 12px 14px; background: #e6efe7; border-radius: 8px; font-size: 13.5px; color: #2c5134; line-height: 1.45; }`,
    html: `<div class="ph wq17"><p class="wqx-cap">Ghar Studio · Renovations</p><h2>A bathroom in Model Town, six weeks</h2>
  ${chips(["Bathroom", "Kitchen", "Roof terrace"])}<div style="height:12px"></div>
  <div class="wq-c">${img("bathNew1", "wqx-cover", 700, "After: walk-in shower and timber vanity")}<div class="wq-bf">${img("bath", "wqx-cover", 700, "Before: the old bathroom")}</div><span class="wq-dv"></span><span class="wq-h" role="slider" aria-label="Before and after" aria-valuenow="55">◀▶</span><span class="wq-lb l">BEFORE</span><span class="wq-lb r">AFTER</span></div>
  <div class="wq-tg"><span>Before</span><span class="on">After</span></div>
  <dl><div><dt>What we did</dt><dd>Stripped to brick, new drainage, walk-in shower, porcelain floor.</dd></div><div><dt>Time · cost band</dt><dd>Six weeks · Rs 9–11 lakh</dd></div></dl>
  <p class="wq-cs">Shown with the owners' written consent. Same corner, same lens, not retouched. Every house is different.</p></div>`,
  }),

  "results-pairs": () => ({
    css: `.wq18 { background: #fff; color: #18202a; padding: 28px 20px 26px; }
.wq18 h2 { font: 600 27px/1.08 "Bricolage Grotesque"; letter-spacing: -.03em; } .wq18 .wq-s { margin: 6px 0 14px; font-size: 14px; color: #5c6672; }
.wq18 figure { margin-top: 18px; } .wq18 .wq-pr { display: grid; grid-template-columns: 1fr 1fr; gap: 3px; border-radius: 10px; overflow: hidden; } .wq18 .wq-pr span { position: relative; aspect-ratio: 1; }
.wq18 .wq-pr b { position: absolute; left: 6px; top: 6px; background: rgba(255,255,255,.92); padding: 2px 6px; border-radius: 4px; font: 600 9.5px "JetBrains Mono"; letter-spacing: .05em; }
.wq18 figcaption { margin-top: 8px; } .wq18 figcaption strong { display: block; font-size: 16px; } .wq18 figcaption span { font-size: 13px; color: #5c6672; } .wq18 .wq-ok { color: #1f7a45; font-weight: 600; margin-left: 6px; }
.wq18 .wqx-btn { margin-top: 20px; border: 1px solid #18202a; }`,
    html: `<div class="ph wq18"><h2>Results, shown with consent</h2><p class="wq-s">Same corner, same lens, not retouched.</p>${chips(["All 14", "Kitchens 5", "Bathrooms 4", "Living rooms 5"])}
  ${[["oldroom", "livNew", "Living room, Johar Town", "4 weeks"], ["kitOld2", "kit2", "Kitchen refit, Cantt", "8 weeks"]].map(([a, b, t, w]) => `<figure><div class="wq-pr"><span>${img(a, "wqx-cover", 360, "Before: " + t)}<b>BEFORE</b></span><span>${img(b, "wqx-cover", 360, "After: " + t)}<b>AFTER</b></span></div><figcaption><strong>${t}</strong><span>${w} between photos<span class="wq-ok">✓ consent</span></span></figcaption></figure>`).join("")}
  <span class="wqx-btn">More results</span></div>`,
  }),

  "renovation-progress": () => ({
    css: `.wq19 { background: #f4f1ea; color: #1e1c18; padding: 30px 20px 26px; }
.wq19 .wqx-cap { color: #7f786b; } .wq19 h2 { margin: 8px 0 22px; font: 400 33px/1.02 "Instrument Serif"; }
.wq19 ol { position: relative; padding-left: 28px; } .wq19 ol::before { content: ""; position: absolute; left: 6px; top: 6px; bottom: 10px; width: 2px; background: #1e1c18; opacity: .7; }
.wq19 li { position: relative; padding-bottom: 22px; } .wq19 li::before { content: ""; position: absolute; left: -28px; top: 2px; width: 14px; height: 14px; border-radius: 50%; background: #f4f1ea; box-shadow: inset 0 0 0 2px #1e1c18; } .wq19 li.last::before { background: #d9531e; box-shadow: none; }
.wq19 time { font: 500 11px "JetBrains Mono"; letter-spacing: .07em; color: #7f786b; } .wq19 h3 { font-size: 18px; } .wq19 li > span { display: block; margin-top: 10px; aspect-ratio: 4 / 3; border-radius: 4px; overflow: hidden; } .wq19 li p { margin-top: 8px; font-size: 14.5px; color: #4c473e; }
.wq19 .wqx-btn { border: 1px solid #1e1c18; }`,
    html: `<div class="ph wq19"><p class="wqx-cap">Taleem Foundation · School 14</p><h2>Clifton school: eleven months, slab to first class.</h2>
  <ol>${[["MAR 2024", "Site", "site1", "Slab poured after soil tests."], ["JUN 2024", "Frame", "reno4", "Roof on before the monsoon, two weeks late."], ["FEB 2025", "Open", "classroom", "320 pupils on the first day.", 1]].map(([d, t, k, p, l]) => `<li${l ? ' class="last"' : ""}><time>${d}</time><h3>${t}</h3><span>${img(k, "wqx-cover", 600, t + " stage")}</span><p>${p}</p></li>`).join("")}</ol>
  <span class="wqx-btn">Read the full build</span></div>`,
  }),

  // ---------------- table ----------------
  "dish-gallery": () => ({
    css: `.wq20 { background: #1b1410; color: #f2e6d4; padding: 30px 16px 26px; }
.wq20 h2 { font: 500 36px/1 "Cormorant Garamond"; padding: 0 4px; } .wq20 .wqx-chips { margin: 14px -16px 18px; padding: 0 16px; } .wq20 .wqx-chip { border-color: rgba(242,230,212,.3); } .wq20 .wqx-chip.on { background: #e0a25a; color: #1b1410; border-color: #e0a25a; }
.wq20 .wq-g { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 10px; } .wq20 .wq-g a > span { display: block; aspect-ratio: 1; border-radius: 4px; overflow: hidden; }
.wq20 .wq-n { margin-top: 8px; font: 500 18px/1.1 "Cormorant Garamond"; } .wq20 .wq-p { margin-top: 2px; font-size: 14px; color: #e0a25a; font-weight: 600; } .wq20 .wq-m { margin-left: 6px; font: 600 9.5px "JetBrains Mono"; color: #e9795a; }
.wq20 .wqx-btn { margin-top: 22px; border: 1px solid rgba(242,230,212,.4); }`,
    html: `<div class="ph wq20"><h2>From the kitchen</h2>${chips(["Karahi &amp; curries", "Small plates", "From the tandoor", "Sweet"])}
  <div class="wq-g">${[["food8", "Chicken karahi", "Rs 2,450", "SPICY"], ["food11", "Paneer makhni", "Rs 1,650", "V"], ["karahi", "Mutton handi", "Rs 2,950", ""], ["dal", "Dal and roti thali", "Rs 1,100", "V"]].map(([k, n, p, m]) => `<a>${`<span>${img(k, "wqx-cover", 400, n)}</span>`}<p class="wq-n">${n}</p><p class="wq-p wqx-tn">${p}${m ? `<span class="wq-m">${m}</span>` : ""}</p></a>`).join("")}</div>
  <span class="wqx-btn">Full menu</span></div>`,
  }),

  "signature-dishes": () => ({
    css: `.wq21 { background: #2a1712; color: #f4e5cf; padding: 32px 20px 28px; }
.wq21 .wqx-cap { color: #c9a07a; } .wq21 h2 { margin: 8px 0 22px; font: 400 italic 38px/1 "Cormorant Garamond"; }
.wq21 .wq-c > span { display: block; height: 340px; border-radius: 160px 160px 6px 6px; overflow: hidden; } .wq21 h3 { margin-top: 14px; font: 500 26px/1 "Cormorant Garamond"; } .wq21 .wq-c p { margin-top: 6px; font-size: 14.5px; color: #d7c2a6; } .wq21 .wq-c b { display: block; margin-top: 6px; color: #f0a95c; }
.wq21 .wqx-cnt { color: #d7c2a6; } .wq21 .wq-bt { margin-top: 20px; display: grid; gap: 10px; } .wq21 .wq-bt span:first-child { background: #f0a95c; color: #2a1712; } .wq21 .wq-bt span:last-child { border: 1px solid rgba(244,229,207,.4); }`,
    html: `<div class="ph wq21"><p class="wqx-cap">Signature dishes · Dera Nihari</p><h2>What people come back for</h2>
  <div class="wqx-sw" data-swipe>${[["food8", "Nihari", "Slow overnight on a low flame, since 1974.", "Rs 1,650"], ["naan", "Tandoori tikka", "Marinated overnight, charred in the tandoor.", "Rs 1,450"], ["food12", "Seekh kebab", "Four hand-pressed skewers, mint chutney.", "Rs 1,350"]].map(([k, n, d, p]) => `<article class="wq-c"><span>${img(k, "wqx-cover", 500, n)}</span><h3>${n}</h3><p>${d}</p><b class="wqx-tn">${p}</b></article>`).join("")}</div>
  ${cnt(1, 3)}<div class="wq-bt"><span class="wqx-btn">Book a table</span><span class="wqx-btn">See the full menu</span></div></div>`,
  }),

  // ---------------- place ----------------
  "project-map": () => ({
    css: `.wq22 { background: #f2f0ea; color: #1c1f22; padding: 28px 20px 26px; }
.wq22 h2 { font: 600 27px/1.08 "Instrument Sans"; letter-spacing: -.03em; } .wq22 .wq-ct { margin-top: 6px; font: 500 11.5px "JetBrains Mono"; color: #6b6f73; }
.wq22 .wq-tg { margin: 14px 0 6px; display: grid; grid-template-columns: 1fr 1fr; border: 1px solid #1c1f22; border-radius: 99px; overflow: hidden; } .wq22 .wq-tg span { height: 44px; display: grid; place-items: center; font-weight: 600; } .wq22 .wq-tg .on { background: #1c1f22; color: #fff; }
.wq22 h3 { margin-top: 14px; font: 500 11px "JetBrains Mono"; letter-spacing: .08em; color: #6b6f73; } .wq22 li { display: flex; justify-content: space-between; align-items: center; min-height: 56px; border-bottom: 1px solid #dcd8ce; font-size: 15.5px; } .wq22 li span { color: #6b6f73; font-size: 13px; }
.wq22 .wq-map { position: relative; margin: 22px -20px 0; height: 330px; background: #e8e5dc; overflow: hidden; } .wq22 .wq-map svg { position: absolute; left: 30px; top: 10px; width: 330px; }
.wq22 .wq-pin { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #d9542b; box-shadow: 0 0 0 15px rgba(217,84,43,0); } .wq22 .wq-pin.on { background: #1c1f22; width: 20px; height: 20px; margin: -3px; }
.wq22 .wq-sh { position: absolute; left: 12px; right: 12px; bottom: 12px; background: #fff; border-radius: 12px; display: flex; gap: 12px; padding: 10px; align-items: center; box-shadow: 0 10px 24px -12px rgba(0,0,0,.4); } .wq22 .wq-sh span { width: 72px; height: 54px; border-radius: 6px; overflow: hidden; flex: none; } .wq22 .wq-sh small { display: block; color: #6b6f73; font-size: 12.5px; } .wq22 .wq-sh i { margin-left: auto; width: 44px; height: 44px; display: grid; place-items: center; font-style: normal; }
.wq22 .wq-nt { margin-top: 8px; font: 500 10.5px "JetBrains Mono"; letter-spacing: .06em; color: #6b6f73; }`,
    html: `<div class="ph wq22"><h2>Where our buildings stand</h2><p class="wq-ct">LAHORE 24 · KARACHI 11 · ISLAMABAD 6</p><div class="wq-tg"><span class="on">List</span><span>Map</span></div>
  <h3>LAHORE</h3><ul>${[["Gulberg Library", "2023"], ["DHA Phase 6 house", "2024"], ["Haveli courtyard", "2022"]].map(([n, y]) => `<li>${n}<span>${y} →</span></li>`).join("")}</ul><h3>KARACHI</h3><ul>${[["Clifton school wing", "2025"]].map(([n, y]) => `<li>${n}<span>${y} →</span></li>`).join("")}</ul>
  <p class="wq-nt" style="margin-top:20px">WITH MAP ON:</p><div class="wq-map">${MAP}${[[190, 95], [175, 120], [205, 135, 1], [160, 230], [145, 255]].map(([x, y, on]) => `<span class="wq-pin${on ? " on" : ""}" style="left:${x + 30}px;top:${y + 10}px"></span>`).join("")}<div class="wq-sh"><span>${img("stair", "wqx-cover", 200, "")}</span><div><b>Gulberg Library</b><small>Lahore · 2023</small></div><i>→</i></div></div></div>`,
  }),

  "drawing-sheet": () => ({
    css: `.wq23 { background: #fdfdfb; color: #1a1a1a; padding: 24px 20px 26px; }
.wq23 .wqx-chip.on { box-shadow: inset 0 -2px 0 #c2410c; } .wq23 h2 { margin-top: 16px; font: 700 28px/1 Syne; letter-spacing: -.04em; }
.wq23 .wq-ph { margin-top: 14px; aspect-ratio: 4 / 3; overflow: hidden; } .wq23 .wq-dr { position: relative; margin-top: 12px; border: 1px solid #1a1a1a; padding: 22px; } .wq23 .wq-dr svg { width: 100%; } .wq23 .wq-dr small { display: block; margin-top: 8px; font: 500 10.5px "JetBrains Mono"; letter-spacing: .06em; color: #6b6b66; }
.wq23 .wq-z { position: absolute; right: 8px; top: 8px; width: 44px; height: 44px; border: 1px solid #d0d0cb; border-radius: 50%; display: grid; place-items: center; font-size: 15px; background: #fff; }
.wq23 dl { margin-top: 14px; } .wq23 dl div { display: flex; justify-content: space-between; gap: 12px; padding: 11px 0; border-top: 1px solid #d8d8d3; font-size: 14.5px; } .wq23 dt { font: 500 10.5px "JetBrains Mono"; letter-spacing: .07em; color: #6b6b66; padding-top: 3px; }
.wq23 .wqx-btn { margin-top: 16px; background: #1a1a1a; color: #fff; }`,
    html: `<div class="ph wq23">${chips(["01 Gulberg house", "02 Haveli courtyard", "03 Clifton school"])}<h2>Gulberg house</h2>
  <div class="wq-ph">${img("house6", "wqx-cover", 700, "The Gulberg house from the lawn")}</div>
  <div class="wq-dr">${PLAN}<small>GROUND FLOOR · 1:200 · TAP TO ZOOM</small><span class="wq-z" aria-hidden="true">⤢</span></div>
  <dl><div><dt>SITE</dt><dd>Gulberg III, Lahore</dd></div><div><dt>AREA</dt><dd class="wqx-tn">520 m² · 5,600 sq ft</dd></div><div><dt>YEAR · STATUS</dt><dd>2023 · Built</dd></div></dl>
  <span class="wqx-btn">Full case</span></div>`,
  }),
};
