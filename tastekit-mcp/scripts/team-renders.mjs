// Live renders of every team recipe for the Team Lab, drawn on the same 1440×900 stage as the hero renders
// (BASE_CSS), with real photos from Unsplash (each one checked by eye) and CSS/SVG drawings. Every class inside a
// render starts with `kt` (desktop) so nothing collides with the shared lab chrome. Businesses, people, credentials
// and registration numbers are invented placeholders; recipes that work without photos are drawn without faces, the
// way the catalog asks a builder to ship them when the client has none.

const U = (id, w = 900, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  // portraits
  ayesha: "photo-1607746882042-944635dfe10e", hamza: "photo-1595152772835-219674b2a8a6", mehwish: "photo-1488426862026-3ee34a7d66df",
  bilal: "photo-1544723795-3fb6469f5b39", zara: "photo-1580489944761-15a19d654956", saad: "photo-1500648767791-00dcc994a43e",
  rauf: "photo-1618077360395-f3068be8e001", nadia: "photo-1573496359142-b8d87734a5a2", omer: "photo-1506794778202-cad84cf45f1d",
  hiba: "photo-1517462964-21fdcec3f25b", sana: "photo-1520813792240-56fc4a3765a7", ali: "photo-1633332755192-727a05c4013d",
  amna: "photo-1611432579699-484f7990b127", daniyal: "photo-1507003211169-0a1dd7228f2d", sadia: "photo-1531123897727-8f129e1688ce",
  zoya: "photo-1567532939604-b6b5b0db2604", fawad: "photo-1552058544-f2b08422138a",
  // professionals
  drImran: "photo-1612349317150-e413f6a5b16d", drSara: "photo-1559839734-2b71ea197ec2", usman: "photo-1622253692010-333f2da6031d",
  // at work
  chefFire: "photo-1600565193348-f74bd3c7ccdf", chefPlate: "photo-1577219491135-ce391730fb2c", chefPrep: "photo-1622021142947-da7dedc7c39a",
  dinner: "photo-1528605248644-14dd04022da1", table: "photo-1543269865-cbf427effbad", whiteboard: "photo-1557804506-669a67965ba0",
  sticky: "photo-1552664730-d307ca884978", laptops: "photo-1531545514256-b1400bc00f31", drafting: "photo-1581092160562-40aa08e78837",
  focus: "photo-1531482615713-2afd69097998", lifter: "photo-1517836357463-d25dfeac3438", boxer: "photo-1517438322307-e67111335449",
  yoga: "photo-1575052814086-f385e2e2ad1b", coach: "photo-1594381898411-846e7d193883", wedding: "photo-1606216794074-735e91aa2c92",
  volunteers: "photo-1593113598332-cd288d649433",
};
export const TPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 700, extra = "", alt = "") => `<img class="${cls}" src="${TPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
const face = (k, cls, w = 500, alt = "") => img(k, cls, w, "&h=" + Math.round(w * 1.25) + "&crop=faces", alt);

/** Two extra faces for the Team renders: Newsreader for letters and quotes, Big Shoulders for the line-up poster. */
export const TEAM_FONTS = "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&family=Big+Shoulders+Display:wght@500;700;900&display=swap";

export const TEAM_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure, .stage dl, .stage dd, .stage dt, .stage blockquote { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .ktx-in { position: absolute; inset: 0; padding: 84px 96px; }
.stage .ktx-cap { font: 500 12px/1.3 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .ktx-ini { display: grid; place-items: center; font-weight: 600; letter-spacing: -.02em; }
.stage .ktx-chip { display: inline-flex; align-items: center; height: 26px; padding: 0 10px; border-radius: 99px; font-size: 12.5px; font-weight: 500; }
.stage .ktx-btn { display: flex; align-items: center; justify-content: center; height: 46px; border-radius: 999px; font-weight: 600; font-size: 15px; }
.stage .ktx-tn { font-variant-numeric: tabular-nums; }
`;

/** A drawn portrait in one consistent hand (line SVG), for the drawn-portraits recipe and its phone render. */
export const DRAWN = (hair = "short", glasses = false, beard = false) => `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<path d="M28 118c2-20 14-30 32-30s30 10 32 30"/><path d="M50 86l-2 10M70 86l2 10"/>
<ellipse cx="60" cy="56" rx="22" ry="27"/>
${hair === "long" ? `<path d="M37 52c-2-22 12-32 25-32s25 8 23 32c4 12 2 30-4 38M37 52c-4 14-2 30 4 38M40 44c10-2 22-10 26-20"/>` : hair === "bun" ? `<path d="M38 50c0-18 10-28 22-28s22 10 22 28M40 46c8-6 22-8 40 0"/><circle cx="60" cy="16" r="8"/>` : hair === "cap" ? `<path d="M36 46c2-16 12-24 24-24s22 8 24 24z"/><path d="M84 46h14"/>` : `<path d="M38 50c-2-18 10-28 22-28 14 0 24 10 22 28M42 40c8 2 22 0 30-8"/>`}
<path d="M50 56h.5M70 56h.5" stroke-width="4"/><path d="M60 58v9l-3 2"/><path d="M52 75c5 4 11 4 16 0"/>
${glasses ? `<circle cx="50" cy="56" r="7"/><circle cx="70" cy="56" r="7"/><path d="M57 56h6"/>` : ""}
${beard ? `<path d="M39 64c2 16 10 22 21 22s19-6 21-22" stroke-dasharray="2 4"/>` : ""}
</svg>`;

export const RENDERS = {
  // ---------------- faces ----------------
  "portrait-grid-sheet": () => ({
    css: `.kt01 { background: #f2efe8; color: #1b1d1f; }
.kt01 .kt-hd { position: absolute; left: 96px; top: 76px; width: 560px; } .kt01 .ktx-cap { color: #6a6f73; }
.kt01 h2 { margin-top: 14px; font: 600 46px/1.04 "Bricolage Grotesque"; letter-spacing: -.035em; } .kt01 .kt-sub { position: absolute; right: 520px; top: 134px; width: 260px; font-size: 15px; line-height: 1.5; color: #5c6266; }
.kt01 .kt-g { position: absolute; left: 96px; top: 250px; width: 800px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 34px 22px; }
.kt01 .kt-p .kt-f { display: block; border-radius: 10px; overflow: hidden; background: #c9d7de; } .kt01 .kt-p img { width: 100%; aspect-ratio: 4 / 4.4; object-fit: cover; filter: grayscale(1) contrast(1.05) brightness(1.08); mix-blend-mode: multiply; }
.kt01 .kt-p b { display: block; margin-top: 12px; font-size: 16px; font-weight: 600; } .kt01 .kt-p span { font-size: 14px; color: #6a6f73; }
.kt01 .kt-p.on .kt-f { outline: 3px solid #2f5bea; outline-offset: 3px; }
.kt01 .kt-sh { position: absolute; right: 0; top: 0; bottom: 0; width: 440px; background: #fff; box-shadow: -30px 0 60px -30px rgba(0,0,0,.25); padding: 40px 40px; }
.kt01 .kt-sh .kt-f { display: block; width: 120px; height: 120px; border-radius: 50%; overflow: hidden; background: #c9d7de; } .kt01 .kt-sh img { width: 120px; height: 120px; object-fit: cover; filter: grayscale(1) brightness(1.08); mix-blend-mode: multiply; } .kt01 .kt-x { position: absolute; right: 28px; top: 28px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid #dcdfe1; display: grid; place-items: center; font-size: 18px; }
.kt01 .kt-sh h3 { margin-top: 22px; font: 600 28px/1.1 "Bricolage Grotesque"; letter-spacing: -.02em; } .kt01 .kt-sh .kt-r { margin-top: 6px; color: #5c6266; }
.kt01 .kt-sh p.kt-b { margin-top: 22px; font-size: 16px; line-height: 1.6; color: #34393c; } .kt01 .kt-sh dl { margin-top: 26px; border-top: 1px solid #e6e8ea; }
.kt01 .kt-sh dl div { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e6e8ea; font-size: 14px; } .kt01 .kt-sh dt { color: #6a6f73; }
.kt01 .kt-dim { position: absolute; inset: 0 440px 0 0; background: rgba(27,29,31,.12); }`,
    html: `<div class="stage kt01">
  <div class="kt-hd"><p class="ktx-cap">The team · Ledgerly</p><h2>The twelve people<br>who ship Ledgerly.</h2></div>
  <p class="kt-sub">Lahore and remote, since 2019. Click anyone to read what they do for you.</p>
  <div class="kt-g">
    ${[["hamza", "Hamza Qureshi", "Head of support", true], ["mehwish", "Mehwish Anjum", "Product lead"], ["bilal", "Bilal Raza", "Backend engineer"], ["zara", "Zara Khan", "Product designer"], ["saad", "Saad Malik", "Payments engineer"], ["sana", "Sana Iqbal", "Onboarding"], ["ali", "Ali Haider", "Frontend engineer"], ["zoya", "Zoya Ahmed", "Finance ops"]].map(([k, n, r, on]) => `<figure class="kt-p${on ? " on" : ""}"><span class="kt-f">${face(k, "", 360, n)}</span><b>${n}</b><span>${r}</span></figure>`).join("")}
  </div>
  <div class="kt-dim"></div>
  <aside class="kt-sh"><span class="kt-x">✕</span><span class="kt-f">${face("hamza", "", 240, "Hamza Qureshi")}</span><h3>Hamza Qureshi</h3><p class="kt-r">Head of support · Lahore</p>
    <p class="kt-b">Answers every bank-reconciliation ticket himself before it reaches an engineer. Spent six years on the help desk at a Lahore bank, so he knows what your statement looks like.</p>
    <dl><div><dt>Joined</dt><dd>2020</dd></div><div><dt>Speaks</dt><dd>Urdu, English, Punjabi</dd></div><div><dt>Reach him</dt><dd>support@ledgerly.pk</dd></div></dl></aside>
</div>`,
  }),

  "offset-portrait-wall": () => ({
    css: `.kt02 { background: #ebe6dc; color: #161412; }
.kt02 h2 { position: absolute; left: 96px; top: 96px; width: 420px; font: 400 60px/1 "Instrument Serif"; letter-spacing: -.02em; } .kt02 h2 em { color: #a2412b; }
.kt02 .kt-l { position: absolute; left: 96px; top: 380px; width: 360px; font-size: 16px; line-height: 1.55; color: #4f4a42; } .kt02 .kt-l a { display: inline-block; margin-top: 18px; color: #161412; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
.kt02 .kt-c { position: absolute; top: 0; width: 230px; display: flex; flex-direction: column; gap: 26px; }
.kt02 figure img { width: 230px; height: 300px; object-fit: cover; filter: grayscale(1) contrast(1.08); }
.kt02 figcaption { margin-top: 10px; font: 500 11.5px/1.4 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; } .kt02 figcaption span { display: block; color: #7a7266; }`,
    html: `<div class="stage kt02">
  <h2>Nine people, one table, <em>no account managers.</em></h2>
  <p class="kt-l">Kaarkhana is a branding studio in Lahore. Whoever you meet on the first call is who designs your work.<br><a>Studio and careers →</a></p>
  ${[[560, 70, [["omer", "Omer Khalid", "Motion"], ["hiba", "Hiba Noor", "Design"]]], [820, 210, [["sana", "Sana Mirza", "Writing"], ["fawad", "Fawad Ali", "Type"]]], [1080, 0, [["ali", "Ali Raza", "Identity"], ["amna", "Amna Riaz", "Studio lead"], ["daniyal", "Daniyal S.", "Producer"]]]].map(([l, t, ps]) => `<div class="kt-c" style="left:${l}px;top:${t}px">${ps.map(([k, n, r]) => `<figure>${face(k, "", 460, n + ", " + r)}<figcaption>${n}<span>${r}</span></figcaption></figure>`).join("")}</div>`).join("")}
</div>`,
  }),

  "hover-name-list": () => ({
    css: `.kt03 { background: #121212; color: #efe9df; }
.kt03 .ktx-cap { position: absolute; left: 96px; top: 84px; color: #8c857a; } .kt03 h2 { position: absolute; left: 96px; top: 110px; font: 500 24px/1.2 "Instrument Sans"; }
.kt03 .kt-l { position: absolute; left: 96px; top: 196px; width: 820px; border-top: 1px solid rgba(239,233,223,.2); }
.kt03 .kt-r { display: grid; grid-template-columns: 1fr 140px 120px; align-items: baseline; height: 98px; padding-top: 22px; border-bottom: 1px solid rgba(239,233,223,.2); color: rgba(239,233,223,.38); }
.kt03 .kt-r b { font: 400 50px/1 "Instrument Serif"; letter-spacing: -.01em; } .kt03 .kt-r span { font: 500 12px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; }
.kt03 .kt-r.on { color: #efe9df; } .kt03 .kt-r.on b { font-style: italic; }
.kt03 .kt-pic { position: absolute; right: 96px; top: 196px; width: 330px; } .kt03 .kt-pic img { width: 330px; height: 412px; object-fit: cover; }
.kt03 .kt-pic p { margin-top: 14px; font-size: 15px; line-height: 1.5; color: #b9b2a6; }`,
    html: `<div class="stage kt03"><p class="ktx-cap">Kaarkhana · people</p><h2>Who you'll work with</h2>
  <div class="kt-l">${[["Sana Mirza", "Writer", "Lahore"], ["Ali Raza", "Identity", "Karachi", true], ["Omer Khalid", "Motion", "Lahore"], ["Hiba Noor", "Design", "Lahore"], ["Fawad Ali", "Type", "Islamabad"], ["Amna Riaz", "Studio lead", "Lahore"]].map(([n, r, c, on]) => `<div class="kt-r${on ? " on" : ""}"><b>${n}</b><span>${r}</span><span>${c}</span></div>`).join("")}</div>
  <div class="kt-pic">${face("ali", "", 660, "Ali Raza")}<p>Ali leads identity work. Twelve years of logos, from a Karachi bakery to a national bank.</p></div>
</div>`,
  }),

  "spotlight-slider": () => ({
    css: `.kt04 { background: #f4f2ee; color: #1c2423; }
.kt04 .ktx-cap { position: absolute; left: 96px; top: 96px; color: #3b7a6e; } .kt04 h2 { position: absolute; left: 96px; top: 124px; width: 380px; font: 300 44px/1.05 Fraunces; letter-spacing: -.03em; }
.kt04 .kt-l { position: absolute; left: 96px; top: 330px; width: 340px; } .kt04 .kt-l li { display: flex; gap: 16px; align-items: baseline; padding: 16px 0; border-bottom: 1px solid rgba(28,36,35,.14); font-size: 19px; color: rgba(28,36,35,.42); }
.kt04 .kt-l li span { font: 500 12px/1 "JetBrains Mono"; } .kt04 .kt-l li.on { color: #1c2423; font-weight: 600; border-bottom: 2px solid #1c2423; }
.kt04 .kt-ar { position: absolute; left: 96px; top: 640px; display: flex; gap: 10px; } .kt04 .kt-ar span { width: 48px; height: 48px; border-radius: 50%; border: 1px solid rgba(28,36,35,.3); display: grid; place-items: center; }
.kt04 .kt-ph { position: absolute; left: 560px; top: 96px; width: 400px; height: 500px; object-fit: cover; border-radius: 4px; background: #dfe7e4; }
.kt04 .kt-t { position: absolute; left: 1000px; top: 120px; width: 340px; } .kt04 .kt-t h3 { font: 400 38px/1.05 Fraunces; letter-spacing: -.02em; }
.kt04 .kt-t .kt-cr { margin-top: 14px; font-size: 15px; line-height: 1.55; color: #4c5755; } .kt04 .kt-t .kt-cr b { color: #1c2423; }
.kt04 blockquote { margin-top: 30px; font: italic 300 23px/1.4 Newsreader; } .kt04 .ktx-btn { margin-top: 30px; width: 230px; background: #1c2423; color: #f4f2ee; }`,
    html: `<div class="stage kt04"><p class="ktx-cap">Shifa Dental · people</p><h2>The people behind Shifa.</h2>
  <ol class="kt-l">${["Dr Ayesha Malik", "Dr Imran Bashir", "Dr Sara Iqbal", "Usman Shah"].map((n, i) => `<li${i === 0 ? ' class="on"' : ""}><span>0${i + 1}</span>${n}</li>`).join("")}</ol>
  <div class="kt-ar"><span>←</span><span>→</span></div>
  ${face("ayesha", "kt-ph", 800, "Dr Ayesha Malik")}
  <div class="kt-t"><h3>Dr Ayesha Malik</h3><p class="kt-cr"><b>Orthodontist</b><br>BDS (KEMU), FCPS Orthodontics<br>PMDC 00000-D · at Shifa since 2014</p>
    <blockquote>"Most adults think braces are for teenagers. Half my patients are over thirty, and nobody at their office has noticed."</blockquote><span class="ktx-btn">Book with Dr Ayesha →</span></div>
</div>`,
  }),

  "speaker-lineup": () => ({
    css: `.kt05 { background: #0f0e1a; color: #f3eee6; }
.kt05 .kt-hd { position: absolute; left: 80px; right: 80px; top: 64px; display: flex; justify-content: space-between; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .12em; color: #c8ff3c; }
.kt05 .kt-h { position: absolute; left: 80px; right: 80px; top: 112px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.kt05 .kt-h > div { display: grid; grid-template-columns: 210px 1fr; gap: 26px; align-items: end; }
.kt05 .kt-h img { width: 210px; height: 250px; object-fit: cover; filter: grayscale(1) contrast(1.1); mix-blend-mode: screen; background: #c8ff3c; }
.kt05 .kt-h .kt-w { position: relative; } .kt05 .kt-h .kt-w::after { content: ""; position: absolute; inset: 0; background: #c8ff3c; mix-blend-mode: multiply; }
.kt05 .kt-h b { display: block; font: 900 92px/.86 "Big Shoulders Display"; text-transform: uppercase; } .kt05 .kt-h p { margin-top: 10px; font-size: 15px; line-height: 1.4; color: #b8b3c9; }
.kt05 .kt-2 { position: absolute; left: 80px; right: 80px; top: 420px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; border-top: 1px solid rgba(243,238,230,.18); padding-top: 26px; }
.kt05 .kt-2 b { display: block; margin-top: 10px; font: 700 46px/.9 "Big Shoulders Display"; text-transform: uppercase; } .kt05 .kt-2 p { margin-top: 10px; font-size: 15px; line-height: 1.4; color: #b8b3c9; } .kt05 .kt-2 span { display: block; color: #c8ff3c; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; }
.kt05 .kt-3 { position: absolute; left: 80px; right: 80px; top: 630px; border-top: 1px solid rgba(243,238,230,.18); padding-top: 26px; font: 500 30px/1.35 "Big Shoulders Display"; text-transform: uppercase; color: #d9d4e6; text-align: justify; }
.kt05 .kt-3 i { font-style: normal; color: #c8ff3c; padding: 0 10px; }
.kt05 .kt-s { position: absolute; left: 80px; bottom: 56px; display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 22px; border-radius: 99px; background: #c8ff3c; color: #0f0e1a; font-weight: 600; font-size: 15px; }`,
    html: `<div class="stage kt05"><div class="kt-hd"><span>LINE-UP · DEVFEST LAHORE</span><span>14–15 MARCH · EXPO CENTRE</span></div>
  <div class="kt-h">${[["amna", "Amna Riaz", "Building payments for the next 100 million · Day 1, 10:00"], ["daniyal", "Daniyal Sheikh", "Shipping a design system with four people · Day 2, 10:00"]].map(([k, n, t]) => `<div><span class="kt-w">${face(k, "", 300, n)}</span><div><b>${n.replace(" ", "<br>")}</b><p>${t}</p></div></div>`).join("")}</div>
  <div class="kt-2">${[["Hira Lodhi", "Postgres at 10k writes a second", "Day 1"], ["Fawad Ali", "Urdu type on the web, properly", "Day 1"], ["Sadia Khan", "Hiring your first five engineers", "Day 2"], ["Talha Aziz", "Offline-first apps for bad networks", "Day 2"]].map(([n, t, d]) => `<div><span>${d}</span><b>${n}</b><p>${t}</p></div>`).join("")}</div>
  <p class="kt-3">Maryam Tariq<i>·</i>Usman Ghani<i>·</i>Rabia Noor<i>·</i>Saad Haroon<i>·</i>Nimra Ali<i>·</i>Bilal Ch.<i>·</i>Zainab M.<i>·</i>and 14 more</p>
  <span class="kt-s">Full schedule →</span>
</div>`,
  }),

  // ---------------- credentials ----------------
  "clinician-cards": () => ({
    css: `.kt06 { background: #e9f0ee; color: #12302b; }
.kt06 .kt-hd { position: absolute; left: 96px; right: 96px; top: 84px; display: flex; justify-content: space-between; align-items: flex-end; }
.kt06 .ktx-cap { color: #2b7a6b; } .kt06 h2 { margin-top: 12px; font: 600 46px/1.05 "Bricolage Grotesque"; letter-spacing: -.03em; } .kt06 .kt-lic { font: 500 12.5px/1.5 "JetBrains Mono"; color: #557a72; text-align: right; }
.kt06 .kt-cs { position: absolute; left: 96px; right: 96px; top: 236px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.kt06 .kt-c { background: #fff; border-radius: 18px; padding: 32px 30px; display: flex; flex-direction: column; gap: 18px; }
.kt06 .kt-top { display: flex; gap: 18px; align-items: center; } .kt06 .kt-top img, .kt06 .kt-top .ktx-ini { width: 104px; height: 104px; border-radius: 50%; object-fit: cover; flex: none; } .kt06 .ktx-ini { background: #cfe5df; color: #1f6b5d; font-size: 28px; }
.kt06 h3 { font: 600 23px/1.2 "Instrument Sans"; } .kt06 .kt-q { margin-top: 6px; font-size: 15.5px; line-height: 1.4; color: #3e5a55; } .kt06 .kt-reg { font: 500 13.5px/1 "JetBrains Mono"; color: #557a72; } .kt06 .ktx-chip { height: 30px; font-size: 13.5px; padding: 0 12px; }
.kt06 .kt-chk { position: absolute; left: 96px; bottom: 64px; font-size: 14.5px; color: #3e5a55; } .kt06 .kt-chk b { color: #12302b; }
.kt06 .kt-chips { display: flex; flex-wrap: wrap; gap: 6px; } .kt06 .ktx-chip { background: #e2f1ed; color: #1f6b5d; }
.kt06 .kt-meta { font-size: 15px; line-height: 1.6; color: #3e5a55; border-top: 1px solid #e3ecea; padding-top: 12px; } .kt06 .kt-meta b { color: #12302b; font-weight: 600; }
.kt06 .ktx-btn { background: #1f6b5d; color: #fff; margin-top: 4px; height: 50px; }`,
    html: `<div class="stage kt06"><div class="kt-hd"><div><p class="ktx-cap">Shifa Dental · your dentists</p><h2>Three dentists, one chair each.</h2></div><p class="kt-lic">Punjab Healthcare Commission<br>licence R-04412</p></div>
  <div class="kt-cs">${[["ayesha", "Dr Ayesha Malik", "BDS (KEMU), FCPS Orthodontics", "PMDC 00000-D", ["Braces", "Clear aligners"], "Urdu, English, Punjabi", "Mon, Wed, Sat · 4–8 pm"], [null, "Dr Ahmed Nawaz", "BDS, MSc Endodontics (UK)", "PMDC 00000-D", ["Root canals", "Re-treatment"], "Urdu, English", "Tue, Thu · 10 am–2 pm"], ["drSara", "Dr Sara Iqbal", "BDS, MDS Periodontology", "PMDC 00000-D", ["Gum care", "Implants"], "Urdu, English, Pashto", "Fri, Sat · 11 am–5 pm"]].map(([k, n, q, r, ch, l, d]) => `<article class="kt-c"><div class="kt-top">${k ? face(k, "", 200, n) : `<span class="ktx-ini" aria-hidden="true">AN</span>`}<div><h3>${n}</h3><p class="kt-q">${q}</p></div></div><p class="kt-reg">${r}</p><div class="kt-chips">${ch.map((c) => `<span class="ktx-chip">${c}</span>`).join("")}</div><p class="kt-meta"><b>Speaks</b> ${l}<br><b>Sees patients</b> ${d}</p><span class="ktx-btn">Book with ${n.split(" ").slice(0, 2).join(" ")}</span></article>`).join("")}</div>
  <p class="kt-chk"><b>Check us:</b> every registration number above can be looked up on the PMDC register. Two hygienists and the front desk are on the care team page.</p>
</div>`,
  }),

  "partner-profiles": () => ({
    css: `.kt07 { background: #f3f0ea; color: #1a1c24; }
.kt07 .kt-hd { position: absolute; left: 96px; right: 96px; top: 70px; display: flex; justify-content: space-between; align-items: baseline; }
.kt07 h2 { font: 400 46px/1 "Bodoni Moda"; letter-spacing: -.01em; } .kt07 .kt-hd p { font: 500 12.5px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #6b6a66; }
.kt07 .kt-l { position: absolute; left: 96px; right: 96px; top: 150px; border-top: 2px solid #1a1c24; }
.kt07 .kt-r { display: grid; grid-template-columns: 150px 270px 300px 230px 1fr; gap: 24px; padding: 26px 0; border-bottom: 1px solid rgba(26,28,36,.18); font-size: 15px; line-height: 1.55; }
.kt07 .kt-r img, .kt07 .kt-r .ktx-ini { width: 150px; height: 186px; object-fit: cover; filter: grayscale(.6); } .kt07 .ktx-ini { background: #e2ddd2; color: #6d2a2a; font: 400 44px/1 "Bodoni Moda"; }
.kt07 h3 { font: 400 28px/1.1 "Bodoni Moda"; } .kt07 .kt-t { margin-top: 6px; color: #6b6a66; } .kt07 .kt-lab { display: block; margin-bottom: 6px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #8b8780; }
.kt07 .kt-ct a { display: block; color: #6d2a2a; text-decoration: underline; text-underline-offset: 4px; } .kt07 .kt-ct .kt-more { margin-top: 12px; color: #1a1c24; font-weight: 600; text-decoration: none; }`,
    html: `<div class="stage kt07"><div class="kt-hd"><h2>The partners</h2><p>Rehman Kazmi &amp; Co · Karachi · Lahore · since 1998</p></div>
  <div class="kt-l">${[["saad", "Saad Rehman", "Senior Partner", "Advocate, Supreme Court of Pakistan · enrolled 2004", "LLB (Punjab), LLM (UCL)", "Banking disputes<br>Arbitration<br>Debt recovery", "saad@rkco.pk", "021 3587 2210"], [null, "Nadia Kazmi", "Partner", "Advocate, High Court (Sindh) · enrolled 2011", "LLB (SM Law College), BCL (Oxford)", "Family law<br>Inheritance<br>Guardianship", "nadia@rkco.pk", "021 3587 2214"], ["rauf", "Tariq Hassan", "Partner", "Advocate, High Court (Lahore) · enrolled 1996", "LLB (Punjab), Barrister (Lincoln's Inn)", "Property<br>Land revenue<br>Tenancy", "tariq@rkco.pk", "042 3576 1180"]].map(([k, n, t, en, ed, ar, em, ph]) => `<article class="kt-r">${k ? face(k, "", 300, n) : `<span class="ktx-ini" aria-hidden="true">NK</span>`}<div><h3>${n}</h3><p class="kt-t">${t}</p></div><div><span class="kt-lab">Enrolment</span>${en}<br><span class="kt-lab" style="margin-top:12px">Education</span>${ed}</div><div><span class="kt-lab">Leads on</span>${ar}</div><div class="kt-ct"><span class="kt-lab">Direct</span><a>${em}</a><a class="ktx-tn">${ph}</a><a class="kt-more">Full profile →</a></div></article>`).join("")}</div>
</div>`,
  }),

  "specialist-directory": () => ({
    css: `.kt08 { background: #f6f7f9; color: #14213a; }
.kt08 .kt-hd { position: absolute; left: 96px; right: 96px; top: 70px; display: flex; justify-content: space-between; align-items: flex-end; } .kt08 h2 { font: 600 42px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .kt08 .kt-n { font-size: 16px; color: #56627a; }
.kt08 .kt-s { position: absolute; left: 96px; right: 96px; top: 150px; height: 56px; border-radius: 12px; background: #fff; border: 1.5px solid #d6dbe4; display: flex; align-items: center; gap: 14px; padding: 0 20px; color: #7a8499; font-size: 16px; }
.kt08 .kt-ch { position: absolute; left: 96px; right: 96px; top: 226px; display: flex; gap: 8px; } .kt08 .kt-ch span { height: 40px; padding: 0 16px; border-radius: 99px; border: 1px solid #ccd3de; display: inline-flex; align-items: center; font-size: 14px; font-weight: 500; background: #fff; }
.kt08 .kt-ch .on { background: #14213a; color: #fff; border-color: #14213a; } .kt08 .kt-ch i { width: 1px; background: #ccd3de; margin: 0 6px; }
.kt08 .kt-l { position: absolute; left: 96px; right: 96px; top: 296px; background: #fff; border-radius: 14px; border: 1px solid #e1e5ec; }
.kt08 .kt-r { display: grid; grid-template-columns: 64px 1fr 320px 180px 150px; align-items: center; gap: 18px; padding: 16px 24px; border-bottom: 1px solid #edf0f4; font-size: 15px; }
.kt08 .kt-r:last-child { border: 0; } .kt08 .kt-r img, .kt08 .kt-r .ktx-ini { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; } .kt08 .ktx-ini { background: #e3e9f6; color: #2a4a9a; font-size: 18px; }
.kt08 .kt-r b { font-size: 17px; } .kt08 .kt-r .kt-sp { color: #56627a; } .kt08 .kt-r .kt-bk { justify-self: end; height: 42px; padding: 0 20px; border-radius: 99px; background: #2a4a9a; color: #fff; display: inline-flex; align-items: center; font-weight: 600; }
.kt08 .kt-ft { position: absolute; left: 96px; right: 96px; top: 812px; display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: #56627a; } .kt08 .kt-ft span:last-child { height: 44px; padding: 0 22px; border-radius: 99px; border: 1px solid #14213a; color: #14213a; display: inline-flex; align-items: center; font-weight: 600; }`,
    html: `<div class="stage kt08"><div class="kt-hd"><h2>Find a specialist</h2><p class="kt-n ktx-tn">46 consultants · 3 hospitals · Lahore and Islamabad</p></div>
  <div class="kt-s">⌕ <span>Search by name or condition (knee pain, asthma, braces)</span></div>
  <div class="kt-ch"><span class="on">All 46</span><span>Cardiology</span><span>Paediatrics</span><span>Orthopaedics</span><span>Dermatology</span><span>ENT</span><i></i><span>Lahore</span><span>Islamabad</span></div>
  <div class="kt-l">${[["drImran", "Dr Imran Bashir", "Consultant cardiologist · FCPS, FRCP (Edin)", "Lahore · Gulberg", "Mon–Thu"], [null, "Dr Rabia Saeed", "Paediatrician · MRCPCH (UK)", "Islamabad · F-8", "Daily"], ["drSara", "Dr Hina Javed", "Dermatologist · FCPS Dermatology", "Lahore · DHA", "Tue, Fri"], [null, "Dr Kamran Yousaf", "Orthopaedic surgeon · FRCS (Glasgow)", "Lahore · Gulberg", "Wed, Sat"], ["usman", "Dr Usman Ghani", "ENT surgeon · FCPS ENT", "Islamabad · F-8", "Mon, Thu"]].map(([k, n, sp, loc, d]) => `<div class="kt-r">${k ? face(k, "", 160, n) : `<span class="ktx-ini" aria-hidden="true">${n.split(" ").slice(1).map((x) => x[0]).join("")}</span>`}<div><b>${n}</b></div><span class="kt-sp">${sp}</span><span class="kt-sp">${loc} · ${d}</span><span class="kt-bk">Book</span></div>`).join("")}</div>
  <div class="kt-ft"><span>Showing 5 of 46</span><span>Show more</span></div>
</div>`,
  }),

  "care-team-by-role": () => ({
    css: `.kt09 { background: #fbeee4; color: #2b1d16; }
.kt09 .ktx-cap { position: absolute; left: 96px; top: 84px; color: #b4552d; } .kt09 h2 { position: absolute; left: 96px; top: 110px; font: 400 48px/1.05 Fraunces; letter-spacing: -.03em; } .kt09 .kt-sub { position: absolute; right: 96px; top: 140px; width: 360px; font-size: 16px; line-height: 1.5; color: #6a5547; }
.kt09 .kt-g { position: absolute; left: 96px; right: 96px; top: 250px; }
.kt09 .kt-row { display: grid; grid-template-columns: 290px 1fr; padding: 40px 0; border-top: 1px solid rgba(43,29,22,.16); }
.kt09 .kt-row h3 { font: 400 34px/1.1 Fraunces; } .kt09 .kt-row h3 span { display: block; margin-top: 6px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; color: #8e7464; text-transform: uppercase; }
.kt09 .kt-ps { display: flex; gap: 30px; } .kt09 .kt-p { display: flex; gap: 16px; align-items: center; width: 290px; }
.kt09 .kt-p img, .kt09 .kt-p .ktx-ini { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; flex: none; } .kt09 .ktx-ini { background: #f3d6c3; color: #9a4423; font-size: 22px; }
.kt09 .kt-p b { display: block; font-size: 18px; } .kt09 .kt-p span { font-size: 15px; color: #6a5547; line-height: 1.4; }`,
    html: `<div class="stage kt09"><p class="ktx-cap">Shifa Dental · care team</p><h2>Who looks after you</h2><p class="kt-sub">From the voice on the phone to the hands at the chair: eight people, each named.</p>
  <div class="kt-g">
    <div class="kt-row"><h3>Dentists<span>3 · PMDC registered</span></h3><div class="kt-ps">${[["ayesha", "Dr Ayesha Malik", "Orthodontist · FCPS"], [null, "Dr Ahmed Nawaz", "Endodontist · MSc", "AN"], ["drSara", "Dr Sara Iqbal", "Periodontist · MDS"]].map(([k, n, r, i]) => `<div class="kt-p">${k ? face(k, "", 160, n) : `<span class="ktx-ini" aria-hidden="true">${i}</span>`}<div><b>${n}</b><span>${r}</span></div></div>`).join("")}</div></div>
    <div class="kt-row"><h3>Hygienists<span>2</span></h3><div class="kt-ps">${[["usman", "Usman Shah", "Dental hygienist · 9 years"], [null, "Mariam Butt", "Dental hygienist · 4 years", "MB"]].map(([k, n, r, i]) => `<div class="kt-p">${k ? face(k, "", 160, n) : `<span class="ktx-ini" aria-hidden="true">${i}</span>`}<div><b>${n}</b><span>${r}</span></div></div>`).join("")}</div></div>
    <div class="kt-row"><h3>Front desk<span>3</span></h3><div class="kt-ps">${[["amna", "Amna Yousaf", "Answers 042 3571 8800"], [null, "Faisal Ali", "Insurance and billing", "FA"], [null, "Iqra Shah", "Saturday desk", "IS"]].map(([k, n, r, i]) => `<div class="kt-p">${k ? face(k, "", 160, n) : `<span class="ktx-ini" aria-hidden="true">${i}</span>`}<div><b>${n}</b><span>${r}</span></div></div>`).join("")}</div></div>
  </div>
</div>`,
  }),

  // ---------------- founder ----------------
  "founder-letter": () => ({
    css: `.kt10 { background: #f5efe3; color: #2a241c; }
.kt10 .kt-ph { position: absolute; left: 130px; top: 96px; width: 400px; height: 520px; object-fit: cover; } .kt10 .kt-pc { position: absolute; left: 130px; top: 634px; width: 400px; font: 500 12px/1.5 "JetBrains Mono"; letter-spacing: .06em; color: #85796a; text-transform: uppercase; }
.kt10 .kt-l { position: absolute; left: 640px; top: 90px; width: 660px; font: 400 21.5px/1.6 Newsreader; }
.kt10 .ktx-cap { color: #b0532d; margin-bottom: 26px; } .kt10 .kt-l p + p { margin-top: 16px; }
.kt10 .kt-sig { margin-top: 28px; font: 400 60px/1 "Pinyon Script"; color: #22305a; } .kt10 .kt-by { margin-top: 6px; font: 500 14px/1.5 "Instrument Sans"; color: #6c6152; }
.kt10 .kt-ps { margin-top: 22px; padding-top: 16px; border-top: 1px solid rgba(42,36,28,.16); font: 400 16px/1.5 "Instrument Sans"; } .kt10 .kt-ps a { text-decoration: underline; text-underline-offset: 4px; font-weight: 600; }`,
    html: `<div class="stage kt10">${face("zara", "kt-ph", 680, "Hina Javed in her studio")}<p class="kt-pc">Hina at the first press, Garden Town, 2017</p>
  <div class="kt-l"><p class="ktx-cap">A note from Hina</p>
    <p>Dear reader,</p>
    <p>I started Kaghaz in my mother's garage in 2017 with one screen printer, a borrowed table and a list of forty Lahore cafés that I thought deserved better menus. Eleven of them said yes that first year.</p>
    <p>We are six people now, and we still print every order in Lahore, on paper made in Hattar. If a card arrives smudged, I want to hear about it from you, not from a review.</p>
    <p class="kt-sig">Hina Javed</p><p class="kt-by">Hina Javed, founder · Lahore, March 2025</p>
    <p class="kt-ps">P.S. I read every email myself: <a>hina@kaghaz.pk</a></p></div>
</div>`,
  }),

  "small-team-photo": () => ({
    css: `.kt11 { background: #f1ece3; color: #251f18; }
.kt11 .kt-t { position: absolute; left: 96px; top: 64px; font: 400 34px/1.1 Fraunces; letter-spacing: -.02em; } .kt11 .kt-t em { color: #8a5a32; }
.kt11 .kt-ph { position: absolute; left: 96px; right: 96px; top: 136px; height: 520px; } .kt11 .kt-ph img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; border-radius: 4px; }
.kt11 .kt-pin { position: absolute; width: 30px; height: 30px; border-radius: 50%; background: #f1ece3; color: #251f18; display: grid; place-items: center; font: 600 13px/1 "JetBrains Mono"; box-shadow: 0 4px 14px rgba(0,0,0,.3); }
.kt11 .kt-n { position: absolute; left: 96px; right: 96px; top: 686px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; border-top: 1px solid rgba(37,31,24,.2); padding-top: 18px; font-size: 16px; }
.kt11 .kt-n b { font-weight: 600; } .kt11 .kt-n span { display: block; color: #6e6355; font-size: 14.5px; } .kt11 .kt-n i { font: 600 12px/1 "JetBrains Mono"; font-style: normal; margin-right: 8px; color: #8a5a32; }
.kt11 .kt-note { position: absolute; left: 96px; right: 96px; top: 790px; font-size: 15px; color: #6e6355; }`,
    html: `<div class="stage kt11"><p class="kt-t">The four of us at the roastery, <em>Gulberg III.</em></p>
  <div class="kt-ph">${img("table", "", 1400, "&h=560", "The GoofyJin team around the cupping table: Zain, Mahnoor, Faisal and Iqra, left to right")}${[[21, 9], [40, 6], [71, 5], [90, 14]].map(([l, t], i) => `<span class="kt-pin" style="left:${l}%;top:${t}%">${i + 1}</span>`).join("")}</div>
  <div class="kt-n">${[["Zain", "roasts every batch, 6 am"], ["Mahnoor", "front of house and the menu"], ["Faisal", "pastry, from his nani's recipes"], ["Iqra", "barista, Latte art champion 2024"]].map(([n, r], i) => `<p><i>0${i + 1}</i><b>${n}</b><span>${r}</span></p>`).join("")}</div>
  <p class="kt-note">And Hassan, who does the deliveries and took this photo.</p>
</div>`,
  }),

  "duo-portrait-note": () => ({
    css: `.kt12 { background: #efe7e1; color: #2c2420; }
.kt12 .kt-a { position: absolute; left: 110px; top: 90px; width: 300px; height: 400px; object-fit: cover; } .kt12 .kt-b { position: absolute; left: 330px; top: 300px; width: 280px; height: 370px; object-fit: cover; box-shadow: -18px 0 0 #efe7e1; }
.kt12 .kt-w { position: absolute; left: 110px; top: 720px; display: flex; gap: 14px; align-items: center; font: 500 12px/1.4 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #8b7b71; } .kt12 .kt-w img { width: 120px; height: 80px; object-fit: cover; }
.kt12 .kt-t { position: absolute; left: 720px; top: 130px; width: 560px; }
.kt12 h2 { font: 400 76px/.95 "Bodoni Moda"; letter-spacing: -.02em; } .kt12 h2 em { font-style: italic; color: #a0564a; }
.kt12 .kt-p { margin-top: 30px; font: 400 20px/1.6 Newsreader; }
.kt12 .kt-who { margin-top: 26px; display: grid; gap: 10px; font-size: 16px; } .kt12 .kt-who b { font-weight: 600; }
.kt12 .ktx-btn { margin-top: 34px; width: 220px; background: #2c2420; color: #efe7e1; }`,
    html: `<div class="stage kt12">${face("hamza", "kt-a", 600, "Ali Raza")}${face("ayesha", "kt-b", 560, "Sana Raza")}
  <p class="kt-w">${img("wedding", "", 300, "&h=200", "A couple walking under a palm tree, photographed by Ali and Sana")}Their work · Bhurban, 2024</p>
  <div class="kt-t"><h2>We're Ali <em>&amp; Sana.</em></h2>
    <p class="kt-p">We've photographed 140 weddings across Punjab since 2016, always the two of us, never a second team. We met on a shoot in Murree and have argued about light ever since.</p>
    <div class="kt-who"><p><b>Ali</b> shoots: the baraat, the portraits, the dance floor.</p><p><b>Sana</b> plans your day with you, then edits every frame herself.</p></div>
    <span class="ktx-btn">Check our 2025 dates</span></div>
</div>`,
  }),

  // ---------------- craft ----------------
  "kitchen-story": () => ({
    css: `.kt13 { background: #191512; color: #f2e9dc; }
.kt13 .kt-ph { position: absolute; left: 0; top: 0; width: 640px; height: 900px; object-fit: cover; object-position: 60% center; }
.kt13 .kt-t { position: absolute; left: 720px; top: 80px; width: 620px; }
.kt13 .ktx-cap { color: #e0874a; } .kt13 h2 { margin-top: 14px; font: 400 52px/1 Newsreader; letter-spacing: -.02em; }
.kt13 .kt-p { margin-top: 22px; font: 400 18.5px/1.6 Newsreader; color: #d8ccbb; } .kt13 .kt-p + .kt-p { margin-top: 12px; }
.kt13 blockquote { margin-top: 24px; padding-left: 20px; border-left: 2px solid #e0874a; font: italic 400 27px/1.3 Newsreader; }
.kt13 .kt-s { position: absolute; left: 720px; top: 560px; display: flex; gap: 16px; } .kt13 .kt-s figure { width: 200px; } .kt13 .kt-s img { width: 200px; height: 210px; object-fit: cover; }
.kt13 figcaption { margin-top: 8px; font: 500 11.5px/1.45 "JetBrains Mono"; letter-spacing: .04em; color: #a8998a; }`,
    html: `<div class="stage kt13">${img("chefFire", "kt-ph", 1100, "&h=1500", "Chef Usman Tariq at the flame in the Waris kitchen")}
  <div class="kt-t"><p class="ktx-cap">The kitchen · Waris Nihari, Gowalmandi</p><h2>Chef Usman Tariq,<br>at the pot since 2014.</h2>
    <p class="kt-p">Usman trained on the line at a Lahore hotel, then spent three years at his uncle's dhaba in Peshawar learning what a slow fire does to bone marrow. He came back with one recipe and has changed nothing since.</p>
    <blockquote>"Nihari is a night's work. We light the fire at 11 pm and open the pot at 7."</blockquote></div>
  <div class="kt-s">${[["chefPrep", "Bilal at the prep line, 6 am"], ["chefPlate", "Hamid plating the nalli"], ["dinner", "Staff meal before service"]].map(([k, c]) => `<figure>${img(k, "", 400, "&h=300", c)}<figcaption>${c}</figcaption></figure>`).join("")}</div>
</div>`,
  }),

  "work-collage": () => ({
    css: `.kt14 { background: #f4f3ef; color: #1a1a17; }
.kt14 .kt-g { position: absolute; inset: 56px 80px 56px; display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: repeat(3, 1fr); gap: 14px; }
.kt14 figure { position: relative; overflow: hidden; } .kt14 figure img { width: 100%; height: 100%; object-fit: cover; }
.kt14 figcaption { position: absolute; left: 10px; bottom: 10px; padding: 6px 10px; background: rgba(244,243,239,.94); font: 500 11.5px/1.3 "JetBrains Mono"; letter-spacing: .02em; }
.kt14 .kt-txt { grid-column: 9 / 13; grid-row: 2; display: flex; flex-direction: column; justify-content: center; padding: 0 10px; }
.kt14 .kt-txt h2 { font: 600 36px/1.06 "Bricolage Grotesque"; letter-spacing: -.03em; } .kt14 .kt-txt p { margin-top: 12px; font-size: 15px; line-height: 1.5; color: #5e5c55; }`,
    html: `<div class="stage kt14"><div class="kt-g">
  <figure style="grid-column:1/7;grid-row:1/3">${img("whiteboard", "", 1000, "", "Sana mapping a client workshop on the whiteboard")}<figcaption>Sana mapping the Haveli workshop, Oct 2024</figcaption></figure>
  <figure style="grid-column:7/10;grid-row:1">${img("sticky", "", 600, "", "Hiba sorting research notes on a wall")}<figcaption>Hiba sorting interview notes</figcaption></figure>
  <figure style="grid-column:10/13;grid-row:1">${img("drafting", "", 600, "", "Omer drafting packaging dielines")}<figcaption>Omer on the dielines</figcaption></figure>
  <div class="kt-txt"><h2>How a Tuesday looks at Kaarkhana.</h2><p>Nine people, one floor in Gulberg. Every photo here is from this year.</p></div>
  <figure style="grid-column:7/9;grid-row:2">${img("focus", "", 500, "", "Zoya at her desk")}<figcaption>Zoya, heads down</figcaption></figure>
  <figure style="grid-column:1/4;grid-row:3">${img("laptops", "", 600, "", "Design review around a laptop")}<figcaption>Friday design review</figcaption></figure>
  <figure style="grid-column:4/8;grid-row:3">${img("dinner", "", 800, "", "The team at a long dinner table")}<figcaption>Launch dinner for Rozgar</figcaption></figure>
  <figure style="grid-column:8/13;grid-row:3">${img("table", "", 900, "", "A client call around the studio table")}<figcaption>First call with a new client</figcaption></figure>
</div></div>`,
  }),

  "trainer-cards": () => ({
    css: `.kt15 { background: #0d0d0c; color: #f1efe9; }
.kt15 .kt-hd { position: absolute; left: 80px; right: 80px; top: 64px; display: flex; justify-content: space-between; align-items: flex-end; }
.kt15 h2 { font: 800 64px/.9 Archivo; font-stretch: 70%; text-transform: uppercase; letter-spacing: -.01em; } .kt15 h2 span { color: #ff5a1f; } .kt15 .kt-hd p { margin-top: 12px; color: #a9a59b; font-size: 15px; }
.kt15 .kt-ar { display: flex; gap: 10px; align-items: center; font: 500 13px/1 "JetBrains Mono"; color: #a9a59b; } .kt15 .kt-ar span { width: 48px; height: 48px; border-radius: 50%; border: 1px solid #3a3935; display: grid; place-items: center; color: #f1efe9; font-size: 18px; }
.kt15 .kt-row { position: absolute; left: 80px; top: 230px; display: flex; gap: 20px; }
.kt15 .kt-c { width: 300px; background: #1b1a18; border-radius: 6px; overflow: hidden; } .kt15 .kt-c img { width: 300px; height: 260px; object-fit: cover; }
.kt15 .kt-b { padding: 18px 20px 20px; } .kt15 .kt-c h3 { font: 800 30px/.95 Archivo; font-stretch: 72%; text-transform: uppercase; }
.kt15 .kt-chips { margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap; } .kt15 .ktx-chip { border: 1px solid #ff5a1f; color: #ff9b73; }
.kt15 .kt-cert { margin-top: 10px; font: 500 12px/1.4 "JetBrains Mono"; color: #a9a59b; } .kt15 .kt-cls { margin-top: 10px; font-size: 14px; line-height: 1.55; color: #d6d2c8; }
.kt15 .ktx-btn { margin-top: 14px; background: #ff5a1f; color: #0d0d0c; }`,
    html: `<div class="stage kt15"><div class="kt-hd"><div><h2>Meet your <span>coaches</span></h2><p>Six coaches, all certified. Book the class, or book the person.</p></div><div class="kt-ar"><span>←</span><span>→</span>&nbsp;1 / 6</div></div>
  <div class="kt-row">${[["lifter", "Ali Khan", ["Strength", "Powerlifting"], "REPs Level 3 · 8 years", "Strength · Mon 7 am<br>Lifting 101 · Thu 6 pm"], ["coach", "Hira Shah", ["Conditioning", "Core"], "NASM CPT · 5 years", "HIIT · Tue 6 pm<br>Core · Sat 9 am"], ["boxer", "Saad Javed", ["Boxing", "Pads"], "PBF coach · 6 years", "Boxing · Wed 8 pm<br>Pads 1:1 · by booking"], ["yoga", "Mina Rauf", ["Yoga", "Mobility"], "RYT 200 · 4 years", "Mobility · Mon 8 am<br>Vinyasa · Fri 7 pm"], ["lifter", "Omar Ch.", ["Strength"], "REPs Level 2", "Open gym · daily"]].map(([k, n, ch, c, cl]) => `<article class="kt-c">${img(k, "", 600, "&h=520", n + " coaching")}<div class="kt-b"><h3>${n}</h3><div class="kt-chips">${ch.map((x) => `<span class="ktx-chip">${x}</span>`).join("")}</div><p class="kt-cert">${c}</p><p class="kt-cls">${cl}</p><span class="ktx-btn">Train with ${n.split(" ")[0]}</span></div></article>`).join("")}</div>
</div>`,
  }),

  // ---------------- story ----------------
  "company-timeline": () => ({
    css: `.kt16 { background: #f3ede2; color: #2a2016; }
.kt16 .ktx-cap { position: absolute; left: 96px; top: 76px; color: #9c6b2f; } .kt16 h2 { position: absolute; left: 96px; top: 100px; font: 400 52px/1 "Bodoni Moda"; letter-spacing: -.02em; } .kt16 h2 em { font-style: italic; color: #9c6b2f; }
.kt16 .kt-ar { position: absolute; right: 96px; top: 120px; display: flex; gap: 10px; } .kt16 .kt-ar span { width: 48px; height: 48px; border-radius: 50%; border: 1px solid rgba(42,32,22,.3); display: grid; place-items: center; }
.kt16 .kt-rail { position: absolute; left: 96px; right: 0; top: 236px; height: 1px; background: rgba(42,32,22,.35); }
.kt16 .kt-ys { position: absolute; left: 96px; top: 218px; display: flex; gap: 40px; }
.kt16 .kt-y { width: 300px; } .kt16 .kt-y i { display: block; width: 14px; height: 14px; border-radius: 50%; background: #f3ede2; border: 2px solid #2a2016; margin-top: 5px; } .kt16 .kt-y.on i { background: #9c6b2f; border-color: #9c6b2f; }
.kt16 .kt-y b { display: block; margin-top: 22px; font: 400 62px/1 "Bodoni Moda"; } .kt16 .kt-y.on b { color: #9c6b2f; }
.kt16 .kt-y img { margin-top: 18px; width: 300px; height: 270px; object-fit: cover; } .kt16 .kt-y .kt-old { filter: sepia(.75) grayscale(.35) contrast(.95); }
.kt16 .kt-y .kt-noph { margin-top: 18px; height: 270px; border: 1px dashed rgba(42,32,22,.3); display: grid; place-items: center; font: italic 400 20px/1.3 "Bodoni Moda"; color: #8d7a66; text-align: center; padding: 20px; }
.kt16 .kt-y p { margin-top: 16px; font-size: 16.5px; line-height: 1.5; color: #574838; } .kt16 .kt-y p strong { color: #2a2016; }`,
    html: `<div class="stage kt16"><p class="ktx-cap">Rauf Jewellers · Anarkali</p><h2>Since 1962, <em>three generations.</em></h2><div class="kt-ar"><span>←</span><span>→</span></div>
  <div class="kt-rail"></div>
  <div class="kt-ys">
    <div class="kt-y"><i></i><b>1962</b>${face("rauf", "kt-old", 600, "Haji Abdul Rauf, about 1965")}<p><strong>Haji Abdul Rauf</strong> opens a two-metre counter in Anarkali with one balance and a box of silver.</p></div>
    <div class="kt-y"><i></i><b>1988</b><div class="kt-noph">No photo from this year; the words carry it.</div><p><strong>Tariq Rauf</strong>, his son, adds gold and the first kundan work, made upstairs by two karigars.</p></div>
    <div class="kt-y"><i></i><b>2009</b>${face("saad", "kt-old", 600, "Tariq Rauf at the Gulberg branch opening")}<p>The <strong>Gulberg branch</strong> opens. The Anarkali counter stays exactly where it was.</p></div>
    <div class="kt-y on"><i></i><b>2024</b>${face("hamza", "", 600, "Hamza Rauf today")}<p><strong>Hamza Rauf</strong> takes orders online; the same karigars, now six of them, make every piece.</p></div>
  </div>
</div>`,
  }),

  "values-and-team": () => ({
    css: `.kt17 { background: #eeece6; color: #151513; }
.kt17 h2 { position: absolute; left: 96px; top: 80px; width: 1000px; font: 500 62px/1.02 "Instrument Sans"; letter-spacing: -.035em; }
.kt17 .kt-l { position: absolute; left: 96px; right: 96px; top: 270px; border-top: 1px solid #151513; }
.kt17 .kt-r { display: grid; grid-template-columns: 90px 600px 1fr; align-items: baseline; padding: 28px 0; border-bottom: 1px solid rgba(21,21,19,.18); }
.kt17 .kt-r span { font: 500 13px/1 "JetBrains Mono"; color: #c2401c; } .kt17 .kt-r b { font: 400 38px/1.1 "Instrument Serif"; } .kt17 .kt-r p { font-size: 17px; line-height: 1.5; color: #5b5a55; }
.kt17 .kt-team { position: absolute; left: 96px; right: 96px; top: 740px; display: flex; align-items: center; gap: 22px; }
.kt17 .kt-fs { display: flex; } .kt17 .kt-fs img { width: 76px; height: 76px; border-radius: 50%; object-fit: cover; margin-left: -10px; box-shadow: 0 0 0 3px #eeece6; } .kt17 .kt-fs img:first-child { margin: 0; }
.kt17 .kt-team p { font-size: 16px; line-height: 1.5; color: #5b5a55; } .kt17 .kt-team p b { color: #151513; } .kt17 .kt-team a { margin-left: auto; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }`,
    html: `<div class="stage kt17"><h2>We'd rather do eight projects a year, properly.</h2>
  <ol class="kt-l">${[["A partner on every project", "From the brief to the launch. Nobody hands you over to a junior after the pitch."], ["We publish our prices", "On this site, in rupees, for every kind of project we take."], ["We say no", "To work we can't do well; last year that was 31 enquiries."], ["We teach what we know", "Every Thursday, free, for anyone studying design in Lahore."]].map(([b, p], i) => `<li class="kt-r"><span>0${i + 1}</span><b>${b}</b><p>${p}</p></li>`).join("")}</ol>
  <div class="kt-team"><div class="kt-fs">${["sana", "ali", "omer", "hiba", "zoya", "fawad", "amna"].map((k) => face(k, "", 140, "")).join("")}</div><p><b>Sana, Ali, Omer, Hiba, Zoya, Fawad and Amna.</b><br>Seven people in Lahore, two in Karachi.</p><a>Meet everyone →</a></div>
</div>`,
  }),

  // ---------------- words ----------------
  "credits-roster": () => ({
    css: `.kt18 { background: #121110; color: #efe8da; }
.kt18 .kt-hd { position: absolute; left: 0; right: 0; top: 70px; text-align: center; font: 500 12.5px/1 "JetBrains Mono"; letter-spacing: .3em; color: #8f887b; }
.kt18 .kt-l { position: absolute; left: 0; right: 0; top: 140px; display: grid; grid-template-columns: 1fr 1fr; column-gap: 56px; row-gap: 22px; }
.kt18 dt { text-align: right; font: 500 13px/3.6 "JetBrains Mono"; letter-spacing: .2em; color: #8f887b; text-transform: uppercase; } .kt18 dd { font: 400 40px/1.2 Newsreader; }
.kt18 dd span { color: #8f887b; font-size: 18px; font-style: italic; }`,
    html: `<div class="stage kt18"><p class="kt-hd">KAARKHANA · THE STUDIO · 2025</p>
  <dl class="kt-l">${[["Direction", "Amna Riaz"], ["Identity", "Ali Raza<br>Hiba Noor"], ["Writing", "Sana Mirza"], ["Motion", "Omer Khalid"], ["Type", "Fawad Ali"], ["Production", "Daniyal Sheikh"], ["Studio", "Zoya Ahmed"], ["With", "Raza Haider <span>(photography, freelance)</span>"]].map(([r, n]) => `<dt>${r}</dt><dd>${n}</dd>`).join("")}</dl>
</div>`,
  }),

  "initials-monograms": () => ({
    css: `.kt19 { background: #f7f6f2; color: #171a1f; }
.kt19 .kt-hd { position: absolute; left: 96px; right: 96px; top: 76px; display: flex; justify-content: space-between; align-items: flex-end; }
.kt19 .ktx-cap { color: #5b6170; } .kt19 h2 { margin-top: 12px; font: 600 44px/1.05 "Instrument Sans"; letter-spacing: -.035em; } .kt19 .kt-hd > p { width: 340px; font-size: 15px; line-height: 1.5; color: #5b6170; }
.kt19 .kt-g { position: absolute; left: 96px; right: 96px; top: 230px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px 22px; }
.kt19 .kt-p .kt-t { aspect-ratio: 1.45; border-radius: 14px; font: 600 64px/1 "Bricolage Grotesque"; letter-spacing: -.05em; }
.kt19 .kt-p b { display: block; margin-top: 14px; font-size: 17px; } .kt19 .kt-p span { font-size: 14px; color: #5b6170; } .kt19 .kt-p p { margin-top: 6px; font-size: 14px; line-height: 1.45; color: #3c414c; }`,
    html: `<div class="stage kt19"><div class="kt-hd"><div><p class="ktx-cap">The team · Ledgerly</p><h2>Nine people, Lahore and remote.</h2></div><p>No photoshoot yet, so no faces: just who does what. Real portraits replace these all at once.</p></div>
  <div class="kt-g">${[["HQ", "Hamza Qureshi", "Head of support", "Answers every reconciliation ticket first.", "#dfe9f7", "#244a86"], ["MA", "Mehwish Anjum", "Product lead", "Talks to ten customers a week.", "#f6e3d3", "#9a4a1c"], ["BR", "Bilal Raza", "Backend", "Owns the bank feeds.", "#e1efe2", "#2c6a37"], ["ZK", "Zara Khan", "Design", "Draws every screen twice.", "#efe3f1", "#743a7c"], ["SM", "Saad Malik", "Payments", "Keeps Raast payouts on time.", "#f6e3d3", "#9a4a1c"], ["SI", "Sana Iqbal", "Onboarding", "Sets up your first month.", "#e1efe2", "#2c6a37"], ["AH", "Ali Haider", "Frontend", "Makes it fast on old phones.", "#efe3f1", "#743a7c"], ["ZA", "Zoya Ahmed", "Finance ops", "Closes our own books first.", "#dfe9f7", "#244a86"]].map(([i, n, r, l, bg, fg]) => `<div class="kt-p"><span class="kt-t ktx-ini" style="background:${bg};color:${fg}" aria-hidden="true">${i}</span><b>${n}</b><span>${r}</span><p>${l}</p></div>`).join("")}</div>
</div>`,
  }),

  "drawn-portraits": () => ({
    css: `.kt20 { background: #ffe9a8; color: #2a1f12; }
.kt20 .kt-hd { position: absolute; left: 0; right: 0; top: 80px; text-align: center; } .kt20 .ktx-cap { color: #b2481b; } .kt20 h2 { margin-top: 12px; font: 700 54px/1 "Bricolage Grotesque"; letter-spacing: -.04em; }
.kt20 .kt-g { position: absolute; left: 110px; right: 110px; top: 240px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px; text-align: center; }
.kt20 .kt-d { width: 260px; height: 260px; margin: 0 auto; border-radius: 50%; display: grid; place-items: center; } .kt20 .kt-d svg { width: 216px; height: 216px; }
.kt20 .kt-by { position: absolute; left: 0; right: 0; bottom: 72px; text-align: center; font-size: 15px; color: #6c5640; }
.kt20 b { display: block; margin-top: 24px; font: 700 25px/1.1 "Bricolage Grotesque"; } .kt20 .kt-r { display: block; margin-top: 4px; font-size: 15px; color: #6c5640; } .kt20 .kt-f { margin-top: 10px; font-size: 14.5px; line-height: 1.45; }`,
    html: `<div class="stage kt20"><div class="kt-hd"><p class="ktx-cap">Khel Khilona · Lahore</p><h2>Who's behind the toys</h2></div>
  <div class="kt-g">${[["long", false, false, "Amna Tariq", "Founder", "Sews every prototype herself", "#ff9f7a"], ["short", true, true, "Faraz Ali", "Toy design", "Tests each toy on his niece first", "#9fd7c7"], ["bun", false, false, "Laiba Noor", "Packing", "Wraps 200 orders a week", "#b8c4ff"], ["cap", false, true, "Junaid Shah", "Deliveries", "Knows every lane in Lahore", "#ffc76b"]].map(([h, g, bd, n, r, f, bg]) => `<div><span class="kt-d" style="background:${bg}">${DRAWN(h, g, bd)}</span><b>${n}</b><span class="kt-r">${r}</span><p class="kt-f">${f}</p></div>`).join("")}</div>
  <p class="kt-by">All four drawn by Maham Zaidi, who draws our boxes too. No photos needed, no stock faces.</p>
</div>`,
  }),

  // ---------------- circle ----------------
  "backers-row": () => ({
    css: `.kt21 { background: #f5f6f4; color: #161a17; }
.kt21 .kt-hd { position: absolute; left: 96px; right: 96px; top: 110px; display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #d8dcd7; padding-bottom: 18px; }
.kt21 .kt-hd b { font: 600 22px/1 "Instrument Sans"; } .kt21 .kt-hd span { font: 500 12.5px/1 "JetBrains Mono"; letter-spacing: .08em; color: #6c736c; }
.kt21 .kt-lg { position: absolute; left: 96px; right: 96px; top: 190px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.kt21 .kt-lg span { height: 120px; display: grid; place-items: center; border: 1px solid #e1e4e0; border-radius: 10px; color: #6c736c; font: 600 22px/1 "Instrument Sans"; letter-spacing: -.02em; filter: grayscale(1); }
.kt21 .kt-lg span:nth-child(2) { font: 400 26px/1 "Instrument Serif"; letter-spacing: 0; } .kt21 .kt-lg span:nth-child(3) { font: 800 20px/1 Archivo; font-stretch: 75%; text-transform: uppercase; letter-spacing: .06em; } .kt21 .kt-lg span:nth-child(4) { font: 500 18px/1 "JetBrains Mono"; }
.kt21 .kt-cols { position: absolute; left: 96px; right: 96px; top: 380px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
.kt21 h3 { font: 500 12.5px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #6c736c; margin-bottom: 14px; }
.kt21 .kt-p { display: flex; gap: 16px; padding: 22px 0; border-top: 1px solid #e1e4e0; font-size: 16.5px; line-height: 1.45; } .kt21 .kt-p b { display: block; font-size: 19px; margin-bottom: 4px; }
.kt21 .kt-p span { color: #575e57; } .kt21 .kt-note { position: absolute; left: 96px; bottom: 72px; font-size: 14px; color: #6c736c; }`,
    html: `<div class="stage kt21"><div class="kt-hd"><b>Backed by</b><span>SEED ROUND · AUGUST 2024</span></div>
  <div class="kt-lg"><span>Indus Ventures</span><span>Ravi Capital</span><span>Margalla Fund</span><span>karachi.angels</span></div>
  <div class="kt-cols">
    <div><h3>Angel investors</h3>${[["Aisha Chaudhry", "founded a hiring marketplace used by 2 million job seekers"], ["Omar Siddiqui", "former CTO of a ride-hailing app in Pakistan"], ["Farah Naqvi", "ran merchant payments at a large Pakistani bank"]].map(([n, l]) => `<div class="kt-p"><div><b>${n}</b><span>${l}</span></div></div>`).join("")}</div>
    <div><h3>Advisors</h3>${[["Dr Faisal Khan", "spent 14 years on payment systems at the State Bank"], ["Nida Rauf", "fintech compliance lawyer, Lahore High Court"], ["Kamran Lodhi", "chartered accountant, ACCA, audits small businesses"]].map(([n, l]) => `<div class="kt-p"><div><b>${n}</b><span>${l}</span></div></div>`).join("")}</div>
  </div>
  <p class="kt-note">Every name here agreed to be listed. Fund names are placeholders for the lab.</p>
</div>`,
  }),

  "board-directory": () => ({
    css: `.kt22 { background: #f1f3ef; color: #1a2a22; }
.kt22 .ktx-cap { position: absolute; left: 96px; top: 76px; color: #3d7a55; } .kt22 h2 { position: absolute; left: 96px; top: 100px; font: 400 46px/1.05 Fraunces; letter-spacing: -.03em; } .kt22 .kt-sub { position: absolute; left: 96px; top: 160px; font-size: 16px; color: #56685d; }
.kt22 .kt-l { position: absolute; left: 96px; right: 96px; top: 230px; border-top: 1px solid #1a2a22; }
.kt22 .kt-g { border-bottom: 1px solid rgba(26,42,34,.18); }
.kt22 .kt-gh { display: flex; justify-content: space-between; align-items: center; height: 76px; font: 400 26px/1 Fraunces; } .kt22 .kt-gh span { font: 400 26px/1 "Instrument Sans"; width: 36px; text-align: center; }
.kt22 .kt-gh small { font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; color: #56685d; margin-left: 14px; }
.kt22 .kt-rows { display: grid; grid-template-columns: 1fr 1fr; column-gap: 48px; padding-bottom: 18px; }
.kt22 .kt-r { display: grid; grid-template-columns: 60px 1fr auto; gap: 16px; align-items: center; padding: 16px 0; border-top: 1px solid rgba(26,42,34,.08); font-size: 15px; }
.kt22 .kt-r img, .kt22 .kt-r .ktx-ini { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; } .kt22 .ktx-ini { background: #dde8df; color: #3d7a55; font-size: 15px; }
.kt22 .kt-r b { display: block; font-size: 17.5px; } .kt22 .kt-r span { color: #56685d; } .kt22 .kt-r em { font: 500 12px/1 "JetBrains Mono"; font-style: normal; color: #56685d; }`,
    html: `<div class="stage kt22"><p class="ktx-cap">Roshni Schools Trust · governance</p><h2>Our people</h2><p class="kt-sub">A board of seven trustees, elected for three-year terms · 42 staff in 4 districts of Sindh.</p>
  <div class="kt-l">
    <div class="kt-g"><p class="kt-gh">Board of trustees<span>−</span></p><div class="kt-rows">${[["nadia", "Justice (r) Shahida Parveen", "Chair", "since 2019"], [null, "Kamran Lodhi", "Treasurer · ACCA", "since 2021", "KL"], ["amna", "Dr Mehreen Baig", "Trustee · education researcher", "since 2020"], [null, "Asad Memon", "Trustee · founder, Memon Textiles", "since 2022", "AM"], ["saad", "Haris Jamil", "Trustee · civil engineer", "since 2023"], [null, "Sobia Khatri", "Trustee · teacher, 22 years", "since 2019", "SK"]].map(([k, n, r, s, i]) => `<div class="kt-r">${k ? face(k, "", 120, n) : `<span class="ktx-ini" aria-hidden="true">${i}</span>`}<div><b>${n}</b><span>${r}</span></div><em>${s}</em></div>`).join("")}</div></div>
    <div class="kt-g"><p class="kt-gh">Leadership<small>4 PEOPLE</small><span>+</span></p></div>
    <div class="kt-g"><p class="kt-gh">Field staff<small>34 TEACHERS AND COORDINATORS</small><span>+</span></p></div>
  </div>
</div>`,
  }),

  "careers-teaser": () => ({
    css: `.kt23 { background: #2546d8; color: #f2f4ff; }
.kt23 .kt-a { position: absolute; left: 96px; top: 110px; width: 480px; }
.kt23 .ktx-cap { color: #c7d0ff; } .kt23 h2 { margin-top: 14px; font: 600 64px/1 "Bricolage Grotesque"; letter-spacing: -.04em; } .kt23 .kt-a p.kt-p { margin-top: 18px; font-size: 17px; line-height: 1.55; color: #dfe4ff; }
.kt23 .kt-s { margin-top: 34px; display: flex; gap: 12px; } .kt23 .kt-s figure { width: 150px; } .kt23 .kt-s img { width: 150px; height: 180px; object-fit: cover; border-radius: 8px; } .kt23 figcaption { margin-top: 8px; font: 500 11px/1.3 "JetBrains Mono"; color: #c7d0ff; }
.kt23 .kt-l { position: absolute; left: 660px; right: 96px; top: 150px; border-top: 1px solid rgba(242,244,255,.4); }
.kt23 .kt-r { display: grid; grid-template-columns: 1fr auto; align-items: center; padding: 34px 0; border-bottom: 1px solid rgba(242,244,255,.25); }
.kt23 .kt-r b { font: 600 27px/1.2 "Instrument Sans"; letter-spacing: -.01em; } .kt23 .kt-r p { margin-top: 6px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .04em; color: #c7d0ff; } .kt23 .kt-r span { font-size: 26px; }
.kt23 .kt-all { position: absolute; left: 660px; top: 640px; display: inline-flex; align-items: center; height: 50px; padding: 0 26px; border-radius: 99px; background: #f2f4ff; color: #2546d8; font-weight: 600; }`,
    html: `<div class="stage kt23"><div class="kt-a"><p class="ktx-cap">We're hiring · 3 open roles</p><h2>Small team,<br>real ownership.</h2><p class="kt-p">Twelve of us ship Ledgerly. You'd own a whole part of it from your first month, and talk to the shopkeepers who use it.</p>
    <div class="kt-s">${[["laptops", "Friday demo"], ["dinner", "Launch dinner"], ["focus", "Zara, Tuesday"]].map(([k, c]) => `<figure>${img(k, "", 300, "&h=300", c)}<figcaption>${c}</figcaption></figure>`).join("")}</div></div>
  <div class="kt-l">${[["Senior backend engineer", "Payments · Lahore · Full-time"], ["Product designer", "Core app · Remote (Pakistan) · Full-time"], ["Support lead, Urdu and English", "Support · Karachi · Full-time"]].map(([b, p]) => `<div class="kt-r"><div><b>${b}</b><p>${p}</p></div><span aria-hidden="true">→</span></div>`).join("")}</div>
  <span class="kt-all">See all roles and how we hire</span>
</div>`,
  }),
};
