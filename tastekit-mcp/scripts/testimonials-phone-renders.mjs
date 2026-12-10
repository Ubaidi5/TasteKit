// Phone renders of every testimonials recipe for the Testimonials Lab: each section rebuilt for a 375px screen
// from its `mobile` plan, in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS).
// Swipe rows really scroll, pickers are real buttons and "Show more" really opens, so the phone view can be tried
// by hand.
import { ZPHOTO, face, src, playBtn, starRow, waveform, react } from "./testimonials-renders.mjs";

const img = (k, cls = "", w = 700, extra = "", alt = "") => `<img class="${cls}" src="${ZPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
const cnt = (a, b) => `<div class="cnt"><span>${a} / ${b}</span><span class="nv"><span aria-hidden="true">←</span><span aria-hidden="true">→</span></span></div>`;
const more = (label, body) => `<details class="mr"><summary>${label}</summary><div class="mb">${body}</div></details>`;

export const TESTI_PHONE_CSS = `
.ph h2, .ph h3, .ph ul, .ph ol, .ph blockquote, .ph figure { margin: 0; padding: 0; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .fc { display: block; border-radius: 50%; object-fit: cover; flex: none; }
.ph .cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .cnt { display: flex; align-items: center; justify-content: space-between; padding: 14px 20px 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; }
.ph .cnt .nv { display: flex; gap: 8px; } .ph .cnt .nv span { width: 44px; height: 44px; border-radius: 50%; border: 1px solid currentColor; display: grid; place-items: center; font-size: 17px; opacity: .8; }
.ph .mr summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: center; height: 48px; border-radius: 999px; font-weight: 600; font-size: 16px; border: 1px solid currentColor; }
.ph .mr summary::-webkit-details-marker { display: none; } .ph .mr[open] summary { display: none; }
.ph .tabs { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 0 20px; } .ph .tabs::-webkit-scrollbar { display: none; }
.ph .tabs > * { flex: none; min-height: 44px; }
.ph .play { display: grid; place-items: center; border-radius: 50%; }
`;

export const PHONES = {
  "giant-quote": () => ({
    css: `.w1 { background: #f2eee6; color: #1c1a16; padding: 56px 20px 48px; }
.w1 blockquote { margin-top: 18px; font: 400 clamp(28px, 8.6vw, 40px)/1.08 "Instrument Serif"; letter-spacing: -.01em; }
.w1 .sig { margin-top: 32px; padding-top: 20px; border-top: 1px solid #d5cebf; display: flex; gap: 12px; align-items: center; font-size: 15px; } .w1 .sig b { display: block; } .w1 .sig span { color: #7a7263; }
.w1 .wm { margin-top: 14px; font: 800 17px/1 "Archivo"; font-stretch: 125%; letter-spacing: .04em; }`,
    html: `<div class="ph w1"><p class="cap" style="color:#7a7263">Client · 2026</p>
  <blockquote>“Northline asked what we wanted the shop to feel like on a slow Tuesday afternoon, and that one question rewrote the whole brief for us.”</blockquote>
  <div class="sig">${face("denim", 40)}<div><b>Saima Rauf</b><span>Founder, Daftari Stationers</span><p class="wm">DAFTARI</p></div></div></div>`,
  }),

  "photo-strip-quote": () => ({
    css: `.w2 { background: #1f3b2c; color: #f1ecd9; }
.w2 .ph-img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 40% 75%; }
.w2 .st { padding: 28px 20px 36px; } .w2 blockquote { font: 500 22px/1.3 "Instrument Sans"; letter-spacing: -.01em; } .w2 .st p { margin-top: 16px; color: #b9c7a8; }`,
    html: `<div class="ph w2">${img("wheat", "ph-img", 800, "&h=1000", "Two farmers walking through a ripe wheat field")}
  <div class="st"><blockquote>“The loan reached my account three days before sowing, so I bought seed at the March price instead of borrowing from the trader.”</blockquote><p class="cap">Rubina Bibi · 6 acres of wheat, Badin · member since 2024</p></div></div>`,
  }),

  "portrait-and-quote": () => ({
    css: `.w3 { background: #f6f4ef; color: #1b2a2a; padding: 40px 0 36px; }
.w3 > .cap { padding: 0 20px 14px; color: #5f7a76; }
.w3 .tabs button { display: flex; align-items: center; gap: 8px; padding: 0 14px 0 6px; border-radius: 999px; border: 1px solid #d8d5cc; background: none; font: 500 15px/1 "Instrument Sans"; color: #1b2a2a; }
.w3 .tabs button[aria-selected="true"] { background: #1b2a2a; color: #f6f4ef; border-color: #1b2a2a; }
.w3 .pt { display: block; width: calc(100% - 40px); margin: 18px 20px 0; aspect-ratio: 1; object-fit: cover; border-radius: 6px; }
.w3 blockquote { padding: 22px 20px 0; font: 400 25px/1.2 "Instrument Serif"; } .w3 .who { padding: 14px 20px 0; font-size: 15px; } .w3 .who span { color: #6b7d7a; }`,
    html: `<div class="ph w3"><p class="cap">Patients · Mehr Dental</p>
  <div class="tabs" role="tablist">${[["smile", "Naila", 1], ["shirt", "Owais"], ["bangs", "Farah"], ["laugh", "Bilal"]].map(([k, n, on]) => `<button role="tab" aria-selected="${!!on}">${face(k, 32)}${n}</button>`).join("")}</div>
  ${img("smile", "pt", 700, "&h=700&crop=faces", "Naila Shah smiling")}
  <blockquote>“I'd put off the implant for six years. Dr Mehr showed me the scan, the plan and the full price on the first visit, and I booked before I left the chair.”</blockquote>
  <p class="who"><b>Naila Shah</b> <span>· implant, March 2026</span></p></div>`,
  }),

  "masonry-wall": () => {
    const c = (k, n, h, s, q) => `<figure class="cd"><div class="hd">${face(k, 32)}<div><b>${n}</b><span>${h}</span></div>${src(s)}</div><p>${q}</p></figure>`;
    return {
      css: `.w4 { background: #f5f3ee; color: #1e1d1a; padding: 40px 16px 32px; }
.w4 h2 { padding: 0 4px; font: 500 29px/1.1 "Instrument Sans"; letter-spacing: -.03em; } .w4 .sub { padding: 8px 4px 20px; color: #78736a; }
.w4 .cd { background: #fff; border: 1px solid #e4dfd4; border-radius: 16px; padding: 16px; margin-bottom: 10px; }
.w4 .hd { display: flex; align-items: center; gap: 10px; font-size: 14px; } .w4 .hd b { display: block; } .w4 .hd span { color: #8a8478; font-size: 13px; } .w4 .hd svg { margin-left: auto; align-self: flex-start; }
.w4 .cd p { margin-top: 10px; font-size: 16px; line-height: 1.45; } .w4 .mr { margin-top: 6px; }`,
      html: `<div class="ph w4"><h2>2,400 teachers wrote to us this year</h2><p class="sub">From X, Google, the App Store and our inbox.</p>
  ${c("bun", "Ayesha Malik", "@ayeshateaches", "x", "Marked 120 Class 6 papers on Sunday in under two hours. The rubric does the boring bit and I still write the comments myself.")}
  ${c("specs", "Usman Tariq", "Google review", "g", "Our school had three gradebooks. Sabaq replaced all of them in a term.")}
  ${c("elder", "Mr. Shafiq Ahmed", "Email", "mail", "I am 61. My granddaughter set it up in 10 minutes and now I make the weekly tests on my phone.")}
  ${c("denim", "Hina Javed", "App Store", "app", "My Class 4 asks to do the quiz on Friday.")}
  ${c("smile", "Rabia Noor", "@rabia.reads", "x", "The reading-age check showed me in September which children were behind.")}
  ${more("Show 43 more", c("laugh", "Faisal Iqbal", "Google review", "g", "Works on the staffroom's old laptop and on slow Wi-Fi.") + c("shirt", "Ali Haider", "Google review", "g", "One bank of 2,000 science questions for the whole department."))}</div>`,
    };
  },

  "drifting-rows": () => ({
    css: `.w5 { background: #0d0f12; color: #e9ecf1; padding: 44px 0 36px; }
.w5 h2 { padding: 0 20px; font: 500 28px/1.12 "Instrument Sans"; letter-spacing: -.03em; } .w5 .sub { padding: 8px 20px 22px; color: #8b93a1; }
.w5 .swipe .ch { width: 84%; display: flex; gap: 12px; padding: 18px; border-radius: 16px; background: #161a20; border: 1px solid #252b34; }
.w5 .ch .nm { font-size: 14px; margin-bottom: 4px; } .w5 .ch .nm span { color: #7d8594; } .w5 .ch p { font-size: 16px; line-height: 1.4; }
.w5 .lk { display: inline-flex; min-height: 44px; align-items: center; margin: 10px 20px 0; text-decoration: underline; text-underline-offset: 5px; }`,
    html: `<div class="ph w5"><h2>9,214 developers wrote back after their first deploy</h2><p class="sub">Unedited, from X and our Discord.</p>
  <div class="swipe">${[["tee", "Nabeel", "@nabeel.dev", "First deploy took 41 seconds, including reading the docs."], ["curly", "Theo", "@theo_b", "Our bill went from $1,900 to $640 a month and nothing got slower."], ["darkHair", "Sara K", "@sarak", "Rolled back a bad release from my phone in a taxi."], ["laugh", "Ahsan", "@ahsan_k", "Zero-downtime deploys for a Django monolith."]].map(([k, n, h, q]) => `<figure class="ch">${face(k, 28)}<div><p class="nm"><b>${n}</b> <span>${h}</span></p><p>${q}</p></div></figure>`).join("")}</div>
  ${cnt(1, 12)}<a class="lk">Read all of them</a></div>`,
  }),

  "message-thread": () => ({
    css: `.w6 { background: #f7f4ee; color: #20201c; padding: 40px 16px 32px; }
.w6 h2 { padding: 0 4px; font: 400 36px/1.02 "Instrument Serif"; } .w6 .note { padding: 10px 4px 20px; color: #6e695f; font-size: 14px; }
.w6 .win { border-radius: 22px; background: #e9e4d8; overflow: hidden; }
.w6 .top { height: 60px; display: flex; align-items: center; gap: 10px; padding: 0 16px; background: #2d5a46; color: #fff; font-size: 15px; font-weight: 600; }
.w6 .top .g { width: 34px; height: 34px; border-radius: 50%; background: #f2c14e; color: #2d5a46; display: grid; place-items: center; font-size: 13px; }
.w6 .msgs { padding: 16px 12px 22px; display: grid; gap: 20px; }
.w6 .m { position: relative; max-width: 88%; background: #fff; border-radius: 4px 14px 14px 14px; padding: 9px 12px 18px; font-size: 15px; line-height: 1.4; }
.w6 .m .n { display: block; font-size: 12px; font-weight: 600; margin-bottom: 2px; } .w6 .m time { position: absolute; right: 9px; bottom: 4px; font-size: 10px; color: #8d877b; }
.w6 .m .re { position: absolute; left: 10px; bottom: -13px; display: flex; align-items: center; gap: 4px; background: #fff; border: 1px solid #e5dfd2; border-radius: 999px; padding: 2px 7px; font-size: 12px; }
.w6 .vn { display: flex; align-items: center; gap: 10px; color: #2d5a46; } .w6 .vn button { width: 44px; height: 44px; border-radius: 50%; border: 0; background: #2d5a46; color: #fff; }
.w6 .tr { font-size: 13px; color: #6e695f; margin-top: 6px; }`,
    html: `<div class="ph w6"><h2>Parents message us every Sunday night</h2><p class="note">From the Bloom Maths Class 4 parents' group, shared with permission.</p>
  <div class="win"><div class="top"><span class="g">B4</span>Class 4 parents</div><div class="msgs">
    <div class="m"><span class="n" style="color:#b0548a">Hina (Zara's mum)</span>Zara did all 5 lessons on the bus to her nani's house<time>9:12 pm</time>${react([["h", 6]])}</div>
    <div class="m"><span class="n" style="color:#2f73b8">Asad</span><div class="vn"><button aria-label="Play Asad's voice note, 14 seconds">▶</button>${waveform(22, "#2d5a46")}</div><p class="tr">“Ahmed explained long division to me at dinner. To me!”</p><time>9:20 pm</time></div>
    <div class="m"><span class="n" style="color:#c9722c">Mehr Bano</span>First A in maths this term. Her teacher asked what changed at home.<time>9:41 pm</time>${react([["s", 11]])}</div>
    <div class="m"><span class="n" style="color:#5a8f3a">Faisal Rana</span>Ahmed stopped crying at homework time. That's the whole review from our house.<time>10:02 pm</time>${react([["s", 4], ["h", 9]])}</div>
  </div></div></div>`,
  }),

  "result-cards": () => ({
    css: `.w7 { background: #eef1f5; color: #0f1a2c; padding: 40px 0 32px; }
.w7 h2 { padding: 0 20px; font: 500 29px/1.08 "Instrument Sans"; letter-spacing: -.03em; } .w7 .sub { padding: 8px 20px 22px; color: #687387; font-size: 14px; }
.w7 .swipe .cd { width: 84%; background: #fff; border: 1px solid #dfe4ec; border-radius: 20px; padding: 24px; }
.w7 .cd .n { font: 500 60px/1 "Instrument Sans"; letter-spacing: -.05em; } .w7 .cd .l { margin-top: 8px; padding-bottom: 16px; border-bottom: 1px solid #e5e9ef; font-size: 14px; color: #687387; }
.w7 .cd blockquote { margin-top: 16px; font-size: 16px; line-height: 1.45; } .w7 .cd p.w { margin-top: 16px; display: flex; gap: 10px; align-items: center; font-size: 13px; color: #687387; } .w7 .cd p.w b { display: block; color: inherit; }
.w7 .dk { background: #0f1a2c !important; color: #eef1f5; border: 0 !important; } .w7 .dk .n { color: #7fe0a8; } .w7 .dk .l { color: #98a3b8; border-color: #23304a; } .w7 .dk p.w b { color: #fff; }`,
    html: `<div class="ph w7"><h2>Freelancers who stopped chasing invoices</h2><p class="sub">Measured over each account's first 90 days.</p>
  <div class="swipe">
    <figure class="cd dk"><p class="n">12 h</p><p class="l">a week given back to the team</p><blockquote>“The books match the bank by themselves and Friday is for client work.”</blockquote><p class="w">${face("beard", 36)}<span><b>Omar Siddiqui</b>Partner, Hamid &amp; Co</span></p></figure>
    <figure class="cd"><p class="n">4.2 d</p><p class="l">average time to get paid, down from 31</p><blockquote>“Every invoice goes out with a pay link now.”</blockquote><p class="w">${face("blazer", 36)}<span><b>Sana Mirza</b>Brand designer</span></p></figure>
    <figure class="cd"><p class="n">−31%</p><p class="l">late invoices in the first quarter</p><blockquote>“The reminders go out on their own, politely.”</blockquote><p class="w">${face("specs", 36)}<span><b>Ali Raza</b>Developer</span></p></figure>
  </div>${cnt(1, 3)}</div>`,
  }),

  "case-story-panel": () => ({
    css: `.w8 { background: #f4f2ee; color: #181715; padding: 40px 0 32px; }
.w8 h2 { padding: 0 20px 16px; font: 500 28px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.w8 .tabs button { height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid #dcd7cc; background: none; font: 700 13px/1 "Archivo"; letter-spacing: .06em; color: #8f8a80; }
.w8 .tabs button[aria-selected="true"] { color: #181715; background: #fff; border-color: #181715; }
.w8 .cd { margin: 16px 16px 0; background: #fff; border-radius: 22px; overflow: hidden; }
.w8 .cd img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; } .w8 .bd { padding: 22px 20px 24px; }
.w8 h3 { font: 500 25px/1.12 "Instrument Sans"; letter-spacing: -.02em; }
.w8 dl { margin: 18px 0 0; border-top: 1px solid #e7e3da; } .w8 dl div { display: flex; justify-content: space-between; padding: 11px 0; border-bottom: 1px solid #e7e3da; font-size: 14px; } .w8 dt { color: #8f8a80; } .w8 dd { margin: 0; font-weight: 600; }
.w8 blockquote { margin-top: 18px; font-size: 16px; line-height: 1.5; } .w8 .who { margin-top: 10px; font-size: 14px; color: #8f8a80; }
.w8 .rd { margin-top: 18px; display: flex; align-items: center; justify-content: space-between; height: 52px; padding: 0 18px; border-radius: 14px; background: #181715; color: #fff; font-weight: 600; }`,
    html: `<div class="ph w8"><h2>Stories from finance teams</h2>
  <div class="tabs" role="tablist">${["DAFTAR", "ZARAAT", "KORA", "LUMEN"].map((n, i) => `<button role="tab" aria-selected="${i === 0}">${n}</button>`).join("")}</div>
  <div class="cd">${img("meeting", "", 800, "&h=500", "Daftar's finance team at a table")}<div class="bd"><h3>Daftar closes the month in 2 days, down from 9</h3>
  <dl><div><dt>Industry</dt><dd>Logistics</dd></div><div><dt>Finance team</dt><dd>6 of 140</dd></div><div><dt>With Ledgerline</dt><dd>Since 2024</dd></div></dl>
  <blockquote>“The books are closed by the 2nd and the board pack goes out on the 3rd.”</blockquote><p class="who"><b style="color:#181715">Hamid Akhtar</b> · CFO</p>
  <a class="rd">Read Daftar's story <span>→</span></a></div></div></div>`,
  }),

  "before-after-readouts": () => {
    const s = (k, n, rs, q) => `<article class="sy"><p class="nm">${face(k, 64)}<span><b>${n[0]}</b>${n[1]}</span></p><div class="rs">${rs.map(([l, a, b, u, p]) => `<div class="r"><p class="cap">${l}</p><p class="ba"><span>${a} →</span> <b>${b}</b> ${u}</p><i><b style="width:${p}%"></b></i></div>`).join("")}</div><blockquote>${q}</blockquote></article>`;
    return {
      css: `.w9 { background: #f3f0e9; color: #1e1b17; padding: 40px 20px 32px; }
.w9 h2 { font: 500 29px/1.08 "Instrument Sans"; letter-spacing: -.03em; } .w9 .note { margin: 10px 0 8px; color: #7c766b; font-size: 13px; }
.w9 .sy { padding: 22px 0; border-top: 1px solid #d9d4c8; } .w9 .nm { display: flex; align-items: center; gap: 12px; font-size: 14px; color: #7c766b; } .w9 .nm b { display: block; color: #1e1b17; font-size: 16px; }
.w9 .rs { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.w9 .r .cap { color: #7c766b; font-size: 10px; } .w9 .ba { margin-top: 6px; color: #8f897d; font-size: 13px; } .w9 .ba b { font: 500 32px/1 "Instrument Sans"; letter-spacing: -.03em; color: #d2552e; }
.w9 .r i { display: block; margin-top: 8px; height: 4px; border-radius: 2px; background: #e0dbd0; } .w9 .r i b { display: block; height: 100%; border-radius: 2px; background: #d2552e; }
.w9 blockquote { margin-top: 16px; font: 400 21px/1.25 "Instrument Serif"; }`,
      html: `<div class="ph w9"><h2>Numbers our members brought back</h2><p class="note">Measured by our coaches at intake and at week 16. Results depend on attendance.</p>
  ${s("bangs", ["Sadia, 34", "Koh Strength, Gulberg"], [["Deadlift", "60", "110", "kg", 78], ["Resting HR", "82", "64", "bpm", 64]], "“I came for my back pain. I stayed for the 6 am group.”")}
  ${s("cap", ["Bilal, 41", "Koh Strength, DHA"], [["Waist", "102", "91", "cm", 58], ["5 km", "34:10", "26:40", "", 72]], "“My doctor asked what I was doing differently.”")}</div>`,
    };
  },

  "avatar-picker": () => ({
    css: `.w10 { background: linear-gradient(180deg, #efeaf8, #f8f4ea); color: #221d33; padding: 44px 0 40px; text-align: center; }
.w10 .tabs { justify-content: flex-start; padding-top: 18px; padding-bottom: 6px; } .w10 .tabs button { width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: none; }
.w10 .tabs button .fc { width: 44px; height: 44px; opacity: .72; } .w10 .tabs button[aria-selected="true"] { width: 56px; height: 56px; } .w10 .tabs button[aria-selected="true"] .fc { width: 56px; height: 56px; opacity: 1; box-shadow: 0 0 0 3px #f3eef2, 0 0 0 5px #6a4fd8; }
.w10 .tabs { align-items: center; }
.w10 blockquote { padding: 22px 20px 0; font: 400 28px/1.15 "Instrument Serif"; } .w10 .who { padding: 16px 20px 0; font-size: 15px; } .w10 .who span { color: #7a6f99; }`,
    html: `<div class="ph w10"><p class="cap" style="color:#7a6f99">Students · Saturday Maths</p>
  <div class="tabs" role="tablist">${["shirt", "darkHair", "boy", "laugh", "bun", "specs", "denim", "hoodie"].map((k, i) => `<button role="tab" aria-selected="${i === 2}" aria-label="Student ${i + 1}">${face(k, 56)}</button>`).join("")}</div>
  <blockquote>“I failed maths in Class 9. I went to the Saturday sessions for one term and got an A in the boards.”</blockquote>
  <p class="who"><b>Hamza Ali</b> <span>· Class 10, Multan</span></p></div>`,
  }),

  "logo-tabs-panel": () => ({
    css: `.w11 { background: #f6f6f3; color: #111; padding: 40px 0 32px; }
.w11 h2 { padding: 0 20px 18px; font: 500 27px/1.12 "Instrument Sans"; letter-spacing: -.03em; }
.w11 .tabs button { height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid #dcdcd6; background: none; color: #9a9a92; font-size: 16px; }
.w11 .tabs button[aria-selected="true"] { color: #111; border-color: #111; box-shadow: inset 0 0 0 1px #111; }
.w11 .pt { display: block; margin: 16px 16px 0; width: calc(100% - 32px); aspect-ratio: 16 / 10; object-fit: cover; object-position: center 25%; border-radius: 18px 18px 0 0; }
.w11 .bl { margin: 0 16px; padding: 24px 20px 26px; background: #2843d1; color: #eef0ff; border-radius: 0 0 18px 18px; }
.w11 blockquote { font: 400 25px/1.18 "Instrument Serif"; } .w11 .who { margin-top: 14px; font-size: 14px; color: #c2c9ff; }
.w11 .nums { margin-top: 20px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.25); display: flex; gap: 28px; } .w11 .nums b { display: block; font: 500 32px/1 "Instrument Sans"; letter-spacing: -.03em; } .w11 .nums span { font-size: 13px; color: #c2c9ff; }
.w11 .lk { display: inline-flex; min-height: 44px; align-items: center; margin-top: 8px; color: #fff; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }`,
    html: `<div class="ph w11"><h2>Support teams that answer before the customer refreshes</h2>
  <div class="tabs" role="tablist"><button role="tab" aria-selected="true" style="font:800 14px/1 Archivo;font-stretch:125%">TEZPAY</button><button role="tab" aria-selected="false" style="font-family:'Bodoni Moda';font-style:italic">Qissa</button><button role="tab" aria-selected="false" style="font-family:'Bricolage Grotesque';font-weight:700">lumen</button><button role="tab" aria-selected="false" style="font-family:Archivo;letter-spacing:.2em;font-size:13px">RANGREZ</button></div>
  ${img("blazer", "pt", 800, "&h=500&crop=faces", "Areeba Khan")}
  <div class="bl"><blockquote>“First replies dropped from four hours to six minutes, and the team stopped working Sundays.”</blockquote><p class="who"><b style="color:#fff">Areeba Khan</b> · Head of Support, Tezpay</p>
  <div class="nums"><div><b>6 min</b><span>first reply</span></div><div><b>38%</b><span>solved by the assistant</span></div></div><a class="lk">Read Tezpay's story</a></div></div>`,
  }),

  "card-deck": () => ({
    css: `.w12 { background: #f4efe7; color: #2a211b; padding: 44px 0 36px; }
.w12 h2 { padding: 0 20px; font: 400 36px/1.02 "Instrument Serif"; } .w12 .sub { padding: 10px 20px 22px; color: #7d7064; font-size: 14px; }
.w12 .swipe .cd { width: 84%; border-radius: 22px; padding: 26px 22px 22px; display: flex; flex-direction: column; min-height: 360px; }
.w12 .cd .qm { font: 400 72px/.6 "Instrument Serif"; color: #c98b6b; height: 34px; } .w12 .cd blockquote { font: 400 23px/1.22 "Instrument Serif"; }
.w12 .cd .who { margin-top: auto; padding-top: 16px; display: flex; gap: 10px; align-items: center; font-size: 14px; } .w12 .cd .who b { display: block; }`,
    html: `<div class="ph w12"><h2>Notes from couples we photographed</h2><p class="sub">Sana Ilyas Photography · Lahore and Islamabad</p>
  <div class="swipe">${[["#fffaf2", "ruffle", "Amna &amp; Ali", "Barat at Lahore Fort", "We cried at the album. Sana caught my father fixing my dupatta before the rukhsati, a moment none of us saw happen."], ["#efcfc0", "bun", "Mahnoor &amp; Saad", "Mehndi in Islamabad", "She shot 40 cousins in 20 minutes and every single one of them looks good."], ["#d9e2d0", "darkHair", "Iqra &amp; Hassan", "Walima at Bahria", "We got the sneak peek the next morning, before the guests had even posted theirs."]].map(([bg, k, n, w, q]) => `<figure class="cd" style="background:${bg}"><span class="qm">“</span><blockquote>${q}</blockquote><figcaption class="who">${face(k, 40)}<span><b>${n}</b>${w}</span></figcaption></figure>`).join("")}</div>
  ${cnt(1, 6)}</div>`,
  }),

  "portrait-row": () => ({
    css: `.w13 { background: #f7f5f1; color: #1d2422; padding: 40px 0 32px; }
.w13 h2 { padding: 0 20px; font: 500 28px/1.1 "Instrument Sans"; letter-spacing: -.03em; } .w13 .sub { padding: 8px 20px 22px; color: #77807c; font-size: 14px; }
.w13 .swipe figure { width: 80%; } .w13 .swipe img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 6px; }
.w13 blockquote { margin-top: 16px; font-size: 16px; line-height: 1.45; } .w13 .sg { margin-top: 8px; font: 400 34px/1 "Caveat"; color: #2b5a8a; } .w13 .rl { margin-top: 4px; color: #77807c; }`,
    html: `<div class="ph w13"><h2>Patients, in their own words</h2><p class="sub">Marina Physio, Dubai · shared with consent</p>
  <div class="swipe">${[["polo", "Graham Holt", "Graham", "Retired pilot · knee", "I was walking the Marina without a stick eleven weeks after the surgery."], ["silver", "Lena Fischer", "Lena", "Teacher · shoulder", "They gave me five exercises, not fifty, and checked I was doing them right."], ["afro", "Amara Okafor", "Amara", "Runner · Achilles", "Back to my Saturday 10 km before the season started."], ["laugh", "Imran Qadir", "Imran", "Engineer · back", "The first physio who asked how I sit at work."]].map(([k, f, s, r, q]) => `<figure>${img(k, "", 600, "&h=750&crop=faces", f)}<blockquote>“${q}”</blockquote><p class="sg" aria-label="${f}">${s}</p><p class="rl cap">${r}</p></figure>`).join("")}</div>
  ${cnt(1, 4)}</div>`,
  }),

  "video-wall": () => ({
    css: `.w14 { background: #111214; color: #f1efe9; padding: 40px 0 32px; }
.w14 h2 { padding: 0 20px 18px; font: 500 27px/1.12 "Instrument Sans"; letter-spacing: -.03em; } .w14 h2 span { color: #8f8c84; }
.w14 .v { position: relative; border-radius: 18px; overflow: hidden; background: #222; }
.w14 .v img { width: 100%; height: 100%; object-fit: cover; } .w14 .v .gr { position: absolute; inset: 50% 0 0; background: linear-gradient(transparent, rgba(0,0,0,.8)); }
.w14 .v .play { position: absolute; left: 50%; top: 42%; transform: translate(-50%, -50%); }
.w14 .v .d { position: absolute; right: 12px; top: 12px; font: 500 11px/1 "JetBrains Mono"; background: rgba(0,0,0,.55); padding: 5px 7px; border-radius: 6px; }
.w14 .v figcaption { position: absolute; left: 16px; right: 16px; bottom: 14px; font-size: 15px; font-weight: 600; line-height: 1.3; } .w14 .v figcaption span { display: block; margin-top: 6px; font-size: 12px; font-weight: 400; color: #c3c0b8; }
.w14 .ft { margin: 0 16px 14px; aspect-ratio: 4 / 5; } .w14 .ft figcaption { font: 400 24px/1.15 "Instrument Serif"; }
.w14 .swipe .v { width: 58%; aspect-ratio: 9 / 16; }`,
    html: `<div class="ph w14"><h2>Hear it from our students <span>· 14 min</span></h2>
  <figure class="v ft">${img("denim", "", 700, "&h=880&crop=faces", "Video of Mariam Saeed")}<div class="gr"></div>${playBtn(56)}<span class="d">2:20</span><figcaption>“I passed the B2 exam on my first try and got the job in Riyadh.”<span>Mariam Saeed · Pharmacist · captions on</span></figcaption></figure>
  <div class="swipe">${[["hoodie", "Jun Park", "I ordered coffee in Arabic on my first day in Amman.", "1:12"], ["afro", "Ama Mensah", "My patients' families finally talk to me.", "0:58"], ["nurse", "Daniel Roy", "Eight months, twice a week, before my shift.", "1:34"]].map(([k, n, q, d]) => `<figure class="v">${img(k, "", 420, "&h=760&crop=faces", `Video of ${n}`)}<div class="gr"></div>${playBtn(48)}<span class="d">${d}</span><figcaption>“${q}”<span>${n}</span></figcaption></figure>`).join("")}</div></div>`,
  }),

  "name-spines": () => ({
    css: `.w15 { background: #151311; color: #efe7dc; padding: 40px 0 32px; }
.w15 h2 { padding: 0 20px; font: 400 34px/1.05 "Instrument Serif"; } .w15 .sub { padding: 8px 20px 18px; color: #9a9184; font-size: 14px; }
.w15 .tabs { gap: 6px; } .w15 .tabs button { height: 44px; padding: 0 9px; border-radius: 10px; border: 0; background: #2a2521; color: #c9bfb1; font: 800 14px/1 "Archivo"; font-stretch: 75%; letter-spacing: .08em; }
.w15 .tabs button small { font: 500 9px/1 "JetBrains Mono"; margin-right: 4px; opacity: .6; } .w15 .tabs button[aria-selected="true"] { background: #efe7dc; color: #151311; }
.w15 .pt { display: block; margin: 16px 16px 0; width: calc(100% - 32px); aspect-ratio: 4 / 5; object-fit: cover; object-position: center 30%; border-radius: 14px; }
.w15 blockquote { padding: 20px 20px 0; font: 400 25px/1.15 "Instrument Serif"; } .w15 .who { padding: 12px 20px 0; color: #c9bfb1; font-size: 14px; }`,
    html: `<div class="ph w15"><h2>The brides behind the shoots</h2><p class="sub">Laila Studio · Lahore</p>
  <div class="tabs" role="tablist">${["AMNA", "SANA", "HIRA", "LAIBA", "MEHR", "ZOYA"].map((n, i) => `<button role="tab" aria-selected="${i === 3}"><small>0${i + 1}</small>${n}</button>`).join("")}</div>
  ${img("ruffle", "pt", 700, "&h=880&crop=faces", "Laiba Tariq")}
  <blockquote>“They shot our nikah in the rain and the photos under the umbrellas are the best part of the album.”</blockquote><p class="who">Laiba Tariq · nikah in Model Town, July 2025</p></div>`,
  }),

  "framed-wall": () => ({
    css: `.w16 { background: #ece3d4; color: #2a231b; padding: 40px 20px 36px; }
.w16 blockquote { margin-top: 14px; font: 400 28px/1.14 "Instrument Serif"; } .w16 .who { margin-top: 14px; font-size: 14px; color: #6e6152; }
.w16 .g { margin-top: 28px; display: grid; grid-template-columns: 1fr 1fr; gap: 28px 18px; }
.w16 figure { text-align: center; } .w16 .fr { padding: 9px; background: #fbf8f1; box-shadow: 0 0 0 4px var(--m), 0 12px 20px -12px rgba(40,25,10,.5); }
.w16 .fr img { width: 100%; aspect-ratio: 1; object-fit: cover; } .w16 figcaption { margin-top: 12px; font: 500 20px/1.1 "Caveat"; color: #4a3f31; }`,
    html: `<div class="ph w16"><p class="cap" style="color:#8a7a62">From the guestbook · Kahwa House</p>
  <blockquote>“We came up for a weekend in 2019 and now we bring the whole family every winter, because table 6 is still ours.”</blockquote><p class="who"><b style="color:#2a231b">The Qureshis</b>, Karachi</p>
  <div class="g">${[["latte", "Hira &amp; Taimur, March", "#1b1915"], ["peaks", "The view from table 6", "#8a6a45"], ["cafe", "Our 40th, by Asad", "#8a6a45"], ["ridge", "Snow day, January", "#1b1915"]].map(([k, c, m]) => `<figure><div class="fr" style="--m:${m}">${img(k, "", 360, "&h=360", c.replace("&amp;", "and"))}</div><figcaption>${c}</figcaption></figure>`).join("")}</div></div>`,
  }),

  "newspaper-columns": () => ({
    css: `.w17 { background: #f1ece1; color: #1e1a15; padding: 40px 20px 32px; }
.w17 .mh { text-align: center; font: 500 54px/1 "Bodoni Moda"; letter-spacing: -.02em; }
.w17 .is { margin-top: 12px; padding: 8px 0; border-top: 3px double #1e1a15; border-bottom: 1px solid #1e1a15; text-align: center; font-size: 10px; }
.w17 article { padding: 24px 0; border-bottom: 3px double #c9c0ae; } .w17 h3 { font: 600 25px/1.1 "Bodoni Moda"; }
.w17 .dl { margin: 10px 0 12px; color: #7a705f; } .w17 p.t { font: 400 18px/1.5 "Instrument Serif"; }
.w17 p.t::first-letter { float: left; font: 600 50px/.8 "Bodoni Moda"; margin: 5px 7px 0 0; color: #8b3a1f; } .w17 .by { margin-top: 12px; font: italic 400 17px/1.3 "Instrument Serif"; }`,
    html: `<div class="ph w17"><p class="mh">Kind Words</p><p class="is cap">Hunza Serai · letters from guests · Spring 2026</p>
  ${[["Nine days instead of two", "Karachi, March", "We came for a weekend and stayed for nine days. Nobody minded rearranging three bookings so we could keep the corner room with the view of Rakaposhi.", "The Qureshi family"], ["Bread from the clay oven", "Lahore, June", "Every morning there was bread from the tandoor in the courtyard and salt tea that the owner's mother makes herself.", "Amna Rafiq"], ["They knew our names", "Dubai, October", "When the road to Khunjerab closed, they called a driver they trust and packed us lunch, then refused to bill it.", "Faisal &amp; Noor Kazmi"]].map(([h, d, t, b]) => `<article><h3>${h}</h3><p class="dl cap">${d}</p><p class="t">${t}</p><p class="by">— ${b}</p></article>`).join("")}</div>`,
  }),

  "framed-letter": () => ({
    css: `.w18 { background: #e6e1d8; color: #24211c; padding: 40px 20px 36px; }
.w18 .ppr { margin-top: 18px; transform: rotate(-1.5deg); background: #fdfaf2; padding: 26px 22px; box-shadow: 0 18px 30px -20px rgba(40,30,15,.5); background-image: linear-gradient(transparent 27px, #e7eef6 27px, #e7eef6 28px, transparent 28px); background-size: 100% 28px; background-position: 0 30px; overflow: hidden; }
.w18 .ppr p { font: 400 21px/28px "Caveat"; color: #2b3a66; }
.w18 .vw { margin-top: 12px; display: flex; align-items: center; justify-content: center; height: 44px; border: 1px solid #24211c; border-radius: 999px; font-size: 15px; }
.w18 blockquote { margin-top: 24px; font: 400 21px/1.5 "Instrument Serif"; } .w18 .who { margin-top: 16px; display: flex; gap: 12px; align-items: center; font: italic 400 18px/1.3 "Instrument Serif"; } .w18 .who span span { display: block; font: 400 13px/1.4 "Instrument Sans"; color: #857c6c; font-style: normal; }`,
    html: `<div class="ph w18"><p class="cap" style="color:#857c6c">A letter from the Hashmis</p>
  <div class="ppr" role="img" aria-label="Handwritten letter from the Hashmi family, transcript below"><p>Dear Sana,<br>we have looked at our wedding album every night this week. My father, who never cries, held the photo of the mehndi for a long time and then asked for a copy for his office. Thank you for being quiet when we needed it and loud when the dhol started.<br>With love, the Hashmis</p></div>
  <span class="vw">View the letter</span>
  <blockquote>“Dear Sana, we have looked at our wedding album every night this week. My father, who never cries, held the photo of the mehndi for a long time and then asked for a copy for his office. Thank you for being quiet when we needed it and loud when the dhol started.”</blockquote>
  <p class="who">${face("bride", 40)}<span>The Hashmi family<span>Wedding in Islamabad · May 2026</span></span></p></div>`,
  }),

  "press-clippings": () => ({
    css: `.w19 { background: #d9d2c4; color: #1d1a16; padding: 40px 0 32px; }
.w19 h2 { padding: 0 20px; font: 400 34px/1 "Instrument Serif"; } .w19 .sub { padding: 8px 20px 20px; color: #6f6656; font-size: 14px; }
.w19 .swipe .cl { width: 80%; padding: 22px 20px; background: #fbf8f0; box-shadow: 0 12px 22px -14px rgba(30,20,10,.45); display: flex; flex-direction: column; min-height: 260px; }
.w19 .mh { font: 800 13px/1 "Archivo"; letter-spacing: .14em; padding-bottom: 8px; border-bottom: 2px solid #1d1a16; } .w19 .sec { margin: 8px 0 14px; color: #6f6656; font-size: 10px; }
.w19 blockquote { font: 400 23px/1.2 "Bodoni Moda"; } .w19 .by { margin-top: auto; padding-top: 14px; font-size: 12px; color: #6f6656; display: flex; justify-content: space-between; }`,
    html: `<div class="ph w19"><h2>Dera Kitchen in print</h2><p class="sub">Inside Delhi Gate, Lahore · since 1987</p>
  <div class="swipe">${[["CITY FOOD REVIEW", "Best of the old city", "The best breakfast inside the walled city, and the only one with a queue at 6 am that moves this fast.", "Hamza Gilani · Mar 2025"], ["THE LAHORE LEDGER", "Food, Sunday edition", "The nihari is slow-cooked for eleven hours and tastes like it.", "Ayesha Siddiqa · Jan 2026"], ["TABLE MAGAZINE", "Issue 41", "A room full of families at midnight on a Tuesday, which tells you everything.", "Omar Latif · Aug 2025"]].map(([m, s, q, b]) => `<figure class="cl"><p class="mh">${m}</p><p class="sec cap">${s}</p><blockquote>“${q}”</blockquote><p class="by">${b}</p></figure>`).join("")}</div>
  ${cnt(1, 4)}</div>`,
  }),

  "sticky-notes": () => ({
    css: `.w20 { background: #ffd4c2; color: #2b1d14; padding: 30px 0 32px; overflow: hidden; }
.w20 .big { margin: 0 0 0 -6px; font: 400 120px/1 "Pinyon Script"; color: #f5b69d; white-space: nowrap; }
.w20 .swipe { padding-top: 10px; padding-bottom: 14px; } .w20 .nt { width: 80%; min-height: 220px; padding: 24px 20px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 12px 16px -12px rgba(60,30,10,.35); }
.w20 .nt p { font: 600 26px/1.1 "Caveat"; } .w20 .nt span { font-size: 14px; opacity: .7; }`,
    html: `<div class="ph w20"><p class="big" aria-hidden="true">thank you</p><h2 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Notes from Bitbot families</h2>
  <div class="swipe">${[["I made the robot say my name and then it said my sister's name wrong on purpose!", "Zara, 7", "#ffe77a", -2], ["We built the line-follower on Saturday and it went round the kitchen 40 times.", "Musa's dad", "#ffc4d6", 2], ["First toy he hasn't got bored of by Eid.", "Rabia, mum of 2", "#bdf0cf", -1.5], ["I can count to 100 in code now.", "Aliza, 8", "#ffe77a", 2.5]].map(([q, w, c, r]) => `<figure class="nt" style="background:${c};transform:rotate(${r}deg)"><p>${q}</p><span>${w}</span></figure>`).join("")}</div>
  ${cnt(1, 7)}</div>`,
  }),

  "avatar-orbit": () => {
    const ks = [["tee", 0], ["specs", 1], ["bun", 0], ["afro", 0], ["hoodie", 0], ["darkHair", 0]];
    return {
      css: `.w21 { background: #0f1115; color: #eef0f4; padding: 40px 0 32px; }
.w21 h2 { padding: 0 20px; font: 500 28px/1.1 "Instrument Sans"; letter-spacing: -.03em; }
.w21 .orb { position: relative; width: 280px; height: 280px; margin: 20px auto 16px; }
.w21 .ring { position: absolute; border-radius: 50%; border: 1px solid rgba(255,255,255,.14); }
.w21 .mk { position: absolute; left: 104px; top: 104px; width: 72px; height: 72px; border-radius: 20px; background: #eef0f4; color: #0f1115; display: grid; place-items: center; font: 400 34px/1 "Instrument Serif"; }
.w21 .o { position: absolute; } .w21 .o .fc { box-shadow: 0 0 0 3px #0f1115; }
.w21 .tabs button { width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: none; } .w21 .tabs button .fc { width: 44px; height: 44px; opacity: .7; } .w21 .tabs button[aria-selected="true"] .fc { opacity: 1; box-shadow: 0 0 0 3px #0f1115, 0 0 0 5px #7ce0b4; }
.w21 .qc { margin: 18px 16px 0; padding: 22px 20px; border-radius: 18px; background: #181b21; border: 1px solid #2a2f38; } .w21 .qc blockquote { font-size: 17px; line-height: 1.45; } .w21 .qc p { margin-top: 14px; font-size: 13px; color: #8c93a1; }`,
      html: `<div class="ph w21"><h2>9,000 teams plan their week on Tidewell</h2>
  <div class="orb" aria-hidden="true"><span class="ring" style="inset:0"></span><span class="ring" style="inset:60px"></span><span class="mk">T</span>${ks.map(([k], i) => { const a = (i * 60 - 90) * Math.PI / 180; return `<span class="o" style="left:${Math.round(140 + 118 * Math.cos(a) - 20)}px;top:${Math.round(140 + 118 * Math.sin(a) - 20)}px">${face(k, 40)}</span>`; }).join("")}</div>
  <div class="tabs" role="tablist">${ks.map(([k, on], i) => `<button role="tab" aria-selected="${!!on}" aria-label="Customer ${i + 1}">${face(k, 44)}</button>`).join("")}</div>
  <figure class="qc"><blockquote>“We stopped holding Monday planning meetings. Everyone drags their week into Tidewell by 10.”</blockquote><p><b style="color:#eef0f4">Umer Farooq</b> · Product lead, Qissa</p></figure></div>`,
    };
  },

  "rating-summary": () => {
    const rv = (t, n, v, q, ph, s = 5) => `<article class="rw">${starRow(s, "#c9822b", 14)}<h3>${t}</h3><p class="meta">${n} · <span class="vf">Verified buyer</span><br>${v}</p><p class="t">${q}</p>${ph.length ? `<div class="th">${ph.map((k) => `<button aria-label="Open customer photo">${img(k, "", 200, "&h=200", "")}</button>`).join("")}</div>` : ""}</article>`;
    return {
      css: `.w22 { background: #f7f4ee; color: #1f1b15; padding: 40px 20px 32px; }
.w22 .sc { font: 500 64px/1 "Instrument Sans"; letter-spacing: -.05em; } .w22 .sc small { font-size: 20px; color: #8a8273; letter-spacing: 0; }
.w22 .src { margin: 8px 0 18px; font-size: 14px; color: #6e665a; }
.w22 .br { display: grid; grid-template-columns: 22px 1fr 38px; gap: 10px; align-items: center; margin-bottom: 8px; font-size: 13px; color: #6e665a; }
.w22 .br i { height: 7px; border-radius: 4px; background: #e6dfd2; overflow: hidden; } .w22 .br i b { display: block; height: 100%; background: #c9822b; }
.w22 .tabs { margin: 18px -20px 6px; } .w22 .tabs span { display: flex; align-items: center; height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid #d8d0c1; font-size: 14px; } .w22 .tabs .on { background: #1f1b15; color: #f7f4ee; }
.w22 .rw { padding: 20px 0; border-bottom: 1px solid #e3dccf; } .w22 .rw h3 { margin-top: 8px; font: 600 17px/1.2 "Instrument Sans"; }
.w22 .meta { margin-top: 6px; font-size: 13px; color: #8a8273; } .w22 .vf { color: #3d7a4c; font-weight: 500; } .w22 .rw p.t { margin-top: 10px; font-size: 16px; line-height: 1.45; }
.w22 .th { display: flex; gap: 8px; margin-top: 12px; } .w22 .th button { padding: 0; border: 0; background: none; } .w22 .th img { width: 64px; height: 64px; border-radius: 8px; object-fit: cover; }
.w22 .mr { margin-top: 18px; }`,
      html: `<div class="ph w22"><p class="sc">4.7<small> / 5</small></p>${starRow(5, "#c9822b", 18)}<p class="src">From 1,284 verified buyers on kaath.pk, since 2023</p>
  ${[[5, 82], [4, 12], [3, 4], [2, 1], [1, 1]].map(([s, p]) => `<div class="br"><span>${s}★</span><i><b style="width:${p}%"></b></i><span>${p}%</span></div>`).join("")}
  <div class="tabs"><span class="on">All</span><span>Fit &amp; size</span><span>Finish</span><span>Delivery</span><span>With photos</span></div>
  ${rv("Fits a small balcony perfectly", "Hina Aslam, Karachi", "Sheesham · natural oil · 2 chairs", "Ordered two for a 4-foot balcony and they fit with room for the plant. The oil finish has survived one monsoon so far.", ["niches", "courtyard"])}
  ${rv("Solid on an uneven floor", "Usman Sheikh, Lahore", "Walnut stain · single", "Solid and doesn't wobble on our uneven floor. Took 9 days instead of 7, but they called first.", [], 4)}
  ${more("Show more reviews", rv("Kids climb it, it holds", "Sana Javed, Islamabad", "Sheesham · natural oil · 4 chairs", "Two years on our terrace with three boys, still solid.", []))}</div>`,
    };
  },

  "stay-reviews": () => ({
    css: `.w23 { background: #f4f1ea; color: #1c2321; padding: 40px 0 32px; }
.w23 .hd { padding: 0 20px 20px; } .w23 h2 { font: 400 34px/1.02 "Instrument Serif"; }
.w23 .sc { margin-top: 14px; display: flex; align-items: baseline; gap: 10px; } .w23 .sc b { font: 500 48px/1 "Instrument Sans"; letter-spacing: -.04em; color: #1f6b5c; } .w23 .sc span { font-size: 13px; color: #66706c; }
.w23 .swipe .cd { width: 84%; background: #fff; border: 1px solid #e4e0d6; border-radius: 18px; overflow: hidden; }
.w23 .cd img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; } .w23 .bd { padding: 16px 18px 20px; }
.w23 .chips { display: flex; flex-wrap: wrap; gap: 6px; } .w23 .chips span { font-size: 12px; padding: 5px 8px; border-radius: 6px; background: #f0ece3; color: #4f5855; }
.w23 .s { margin-top: 14px; font-size: 13px; color: #7d8682; } .w23 .s b { font-size: 20px; color: #1f6b5c; }
.w23 .cd p.q { margin-top: 8px; font-size: 15px; line-height: 1.45; } .w23 .cd .n { margin-top: 12px; font-size: 14px; font-weight: 600; }
.w23 .all { display: flex; align-items: center; justify-content: space-between; margin: 16px 20px 0; height: 52px; padding: 0 18px; border-radius: 14px; border: 1px solid #1c2321; font-weight: 600; }`,
    html: `<div class="ph w23"><div class="hd"><h2>Guests this season</h2><p class="sc"><b>9.2</b><span>/10 on Booking.com · 640 reviews</span></p></div>
  <div class="swipe">${[["villaPool", ["March", "3 nights", "2 adults", "Sea-view room"], "9", "Booking.com", "Woke up to the sea every morning and my coffee was waiting by the pool.", "Amna R., Lahore"], ["beach", ["January", "5 nights", "2 adults, 2 kids", "Family villa"], "10", "Google", "The kids were in the water by 8 every day.", "Faisal K., Dubai"], ["dining", ["December", "2 nights", "2 adults", "Garden room"], "9", "Tripadvisor", "Grilled hamour on the roof at sunset.", "Sarah M., London"]].map(([k, ch, s, sr, q, n]) => `<figure class="cd">${img(k, "", 640, "&h=480", `Guest photo: ${ch[3]}`)}<div class="bd"><div class="chips">${ch.map((c) => `<span>${c}</span>`).join("")}</div><p class="s"><b>${s}/10</b> on ${sr}</p><p class="q">“${q}”</p><p class="n">${n}</p></div></figure>`).join("")}</div>
  ${cnt(1, 3)}<a class="all">Read all 640 reviews <span>→</span></a></div>`,
  }),
};
