// Phone renders of every team recipe for the Team Lab: each section rebuilt for a 375px screen from its `mobile` plan,
// in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS). Never more than two portraits
// across, every person a 44px+ target, bios shown in a bottom sheet, swipe rows really scroll (scroll-snap, the next
// card peeking, a count) and nothing else scrolls sideways. Every class inside a render starts with `kq`.
import { DRAWN, TPHOTO } from "./team-renders.mjs";

const img = (k, cls = "", w = 600, extra = "", alt = "") => `<img class="${cls}" src="${TPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
const face = (k, cls = "", w = 400, alt = "") => img(k, cls, w, "&h=" + Math.round(w * 1.25) + "&crop=faces", alt);
const cnt = (a, b) => `<div class="kqx-cnt"><span>${a} / ${b}</span><span class="kqx-arr" aria-hidden="true"><i>←</i><i>→</i></span></div>`;
const ini = (t, bg, fg, cls = "kqx-ini") => `<span class="${cls}" style="background:${bg};color:${fg}" aria-hidden="true">${t}</span>`;

export const TEAM_PHONE_CSS = `
.ph[class*=" kq"] { box-sizing: border-box; }
.ph h2, .ph h3, .ph ul, .ph ol, .ph figure, .ph dl, .ph dd, .ph dt, .ph blockquote { margin: 0; padding: 0; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .kqx-cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .kqx-ini { display: grid; place-items: center; flex: none; font-weight: 600; letter-spacing: -.02em; }
.ph .kqx-chip { display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 99px; font-size: 13px; font-weight: 500; }
.ph .kqx-btn { display: flex; align-items: center; justify-content: center; min-height: 48px; border-radius: 999px; font-weight: 600; font-size: 15.5px; }
.ph .kqx-sw { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 20px; scrollbar-width: none; } .ph .kqx-sw::-webkit-scrollbar { display: none; }
.ph .kqx-sw > * { flex: none; width: 80%; scroll-snap-align: start; scroll-margin-left: 20px; }
.ph .kqx-cnt { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; }
.ph .kqx-arr { display: flex; gap: 8px; } .ph .kqx-arr i { font-style: normal; width: 44px; height: 44px; border-radius: 50%; border: 1px solid currentColor; display: grid; place-items: center; opacity: .7; }
.ph .kqx-row { display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 10px 0; border-bottom: 1px solid rgba(0, 0, 0, .12); }
.ph .kqx-row img, .ph .kqx-row .kqx-ini { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex: none; }
.ph .kqx-row .kqx-go { margin-left: auto; font-size: 18px; opacity: .55; }
.ph .kqx-sheet { position: relative; margin: 0 -20px; padding: 10px 20px 24px; border-radius: 22px 22px 0 0; box-shadow: 0 -18px 40px -20px rgba(0,0,0,.35); }
.ph .kqx-sheet::before { content: ""; display: block; width: 40px; height: 4px; border-radius: 4px; margin: 0 auto 14px; background: currentColor; opacity: .25; }
.ph .kqx-x { position: absolute; right: 14px; top: 12px; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(0,0,0,.15); font-size: 15px; }
`;

export const PHONES = {
  // ---------------- faces ----------------
  "portrait-grid-sheet": () => ({
    css: `.kq01 { background: #f2efe8; color: #1b1d1f; padding: 36px 20px 0; }
.kq01 .kqx-cap { color: #6a6f73; } .kq01 h2 { margin: 10px 0 22px; font: 600 31px/1.05 "Bricolage Grotesque"; letter-spacing: -.035em; }
.kq01 .kq-g { display: grid; grid-template-columns: 1fr 1fr; gap: 20px 14px; } .kq01 .kq-f { display: block; border-radius: 10px; overflow: hidden; background: #c9d7de; }
.kq01 .kq-f img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; filter: grayscale(1) brightness(1.08); mix-blend-mode: multiply; } .kq01 .on .kq-f { outline: 3px solid #2f5bea; outline-offset: 2px; }
.kq01 figure b { display: block; margin-top: 8px; font-size: 16px; } .kq01 figure span { font-size: 14px; color: #6a6f73; }
.kq01 .kq-all { margin: 20px 0 26px; border: 1px solid #1b1d1f; }
.kq01 .kqx-sheet { background: #fff; } .kq01 .kq-sh { display: flex; gap: 14px; align-items: center; } .kq01 .kq-sh .kq-f { width: 72px; height: 72px; border-radius: 50%; } .kq01 .kq-sh img { aspect-ratio: 1; }
.kq01 .kq-sh h3 { font: 600 21px/1.1 "Bricolage Grotesque"; } .kq01 .kq-sh p { font-size: 14px; color: #6a6f73; } .kq01 .kq-b { margin-top: 14px; font-size: 16px; line-height: 1.55; }`,
    html: `<div class="ph kq01"><p class="kqx-cap">The team · Ledgerly</p><h2>The twelve people who ship Ledgerly.</h2>
  <div class="kq-g">${[["hamza", "Hamza Qureshi", "Head of support", true], ["mehwish", "Mehwish Anjum", "Product lead"], ["bilal", "Bilal Raza", "Backend"], ["zara", "Zara Khan", "Design"], ["saad", "Saad Malik", "Payments"], ["sana", "Sana Iqbal", "Onboarding"]].map(([k, n, r, on]) => `<figure${on ? ' class="on"' : ""}><span class="kq-f">${face(k, "", 320, n)}</span><b>${n}</b><span>${r}</span></figure>`).join("")}</div>
  <span class="kqx-btn kq-all">Show all 12</span>
  <div class="kqx-sheet" role="dialog" aria-label="Hamza Qureshi"><span class="kqx-x">✕</span><div class="kq-sh"><span class="kq-f">${face("hamza", "", 160, "")}</span><div><h3>Hamza Qureshi</h3><p>Head of support · Lahore</p></div></div><p class="kq-b">Answers every bank-reconciliation ticket himself before it reaches an engineer. Six years on a Lahore bank's help desk.</p></div></div>`,
  }),

  "offset-portrait-wall": () => ({
    css: `.kq02 { background: #ebe6dc; color: #161412; padding: 40px 20px 32px; }
.kq02 h2 { font: 400 38px/1 "Instrument Serif"; letter-spacing: -.02em; } .kq02 h2 em { color: #a2412b; } .kq02 .kq-p { margin: 14px 0 26px; font-size: 15px; line-height: 1.5; color: #4f4a42; }
.kq02 .kq-g { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; } .kq02 .kq-col { display: grid; gap: 18px; } .kq02 .kq-col + .kq-col { margin-top: 40px; }
.kq02 img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; filter: grayscale(1) contrast(1.08); }
.kq02 figcaption { margin-top: 6px; font: 500 11px/1.4 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; } .kq02 figcaption span { display: block; color: #7a7266; }
.kq02 .kqx-btn { margin-top: 24px; border: 1px solid #161412; }`,
    html: `<div class="ph kq02"><h2>Nine people, one table, <em>no account managers.</em></h2><p class="kq-p">Whoever you meet on the first call is who designs your work.</p>
  <div class="kq-g">${[[["omer", "Omer Khalid", "Motion"], ["sana", "Sana Mirza", "Writing"], ["amna", "Amna Riaz", "Studio lead"]], [["ali", "Ali Raza", "Identity"], ["hiba", "Hiba Noor", "Design"], ["fawad", "Fawad Ali", "Type"]]].map((col) => `<div class="kq-col">${col.map(([k, n, r]) => `<figure>${face(k, "", 320, n + ", " + r)}<figcaption>${n}<span>${r}</span></figcaption></figure>`).join("")}</div>`).join("")}</div>
  <span class="kqx-btn">Studio and careers</span></div>`,
  }),

  "hover-name-list": () => ({
    css: `.kq03 { background: #121212; color: #efe9df; padding: 40px 20px 30px; }
.kq03 .kqx-cap { color: #8c857a; } .kq03 h2 { margin: 8px 0 18px; font: 500 20px/1.2 "Instrument Sans"; }
.kq03 .kq-l { border-top: 1px solid rgba(239,233,223,.2); } .kq03 .kqx-row { border-color: rgba(239,233,223,.16); min-height: 76px; }
.kq03 .kqx-row b { display: block; font: 400 25px/1.05 "Instrument Serif"; } .kq03 .kqx-row span { font: 500 10.5px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #8c857a; }
.kq03 .kqx-row img { filter: grayscale(.2); }`,
    html: `<div class="ph kq03"><p class="kqx-cap">Kaarkhana · people</p><h2>Who you'll work with</h2>
  <div class="kq-l">${[["sana", "Sana Mirza", "Writer · Lahore"], ["ali", "Ali Raza", "Identity · Karachi"], ["omer", "Omer Khalid", "Motion · Lahore"], ["hiba", "Hiba Noor", "Design · Lahore"], ["fawad", "Fawad Ali", "Type · Islamabad"], ["amna", "Amna Riaz", "Studio lead · Lahore"]].map(([k, n, r]) => `<div class="kqx-row" role="button">${face(k, "", 120, "")}<div><b>${n}</b><span>${r}</span></div><span class="kqx-go">›</span></div>`).join("")}</div></div>`,
  }),

  "spotlight-slider": () => ({
    css: `.kq04 { background: #f4f2ee; color: #1c2423; padding: 40px 0 32px; }
.kq04 .kq-hd { padding: 0 20px 20px; } .kq04 .kqx-cap { color: #3b7a6e; } .kq04 h2 { margin-top: 8px; font: 300 32px/1.05 Fraunces; letter-spacing: -.03em; }
.kq04 article { background: #fff; border-radius: 6px; overflow: hidden; } .kq04 article img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }
.kq04 .kq-b { padding: 16px 16px 18px; } .kq04 h3 { font: 400 24px/1.1 Fraunces; } .kq04 .kq-cr { margin-top: 6px; font-size: 14px; line-height: 1.45; color: #4c5755; }
.kq04 blockquote { margin-top: 12px; font: italic 300 17px/1.45 Newsreader; } .kq04 .kqx-btn { margin-top: 14px; background: #1c2423; color: #f4f2ee; }`,
    html: `<div class="ph kq04"><div class="kq-hd"><p class="kqx-cap">Shifa Dental · people</p><h2>The people behind Shifa.</h2></div>
  <div class="kqx-sw" data-swipe>${[["ayesha", "Dr Ayesha Malik", "Orthodontist · BDS, FCPS<br>PMDC 21456-D", "\"Half my braces patients are over thirty.\""], ["drImran", "Dr Imran Bashir", "Implantologist · BDS, MSc<br>PMDC 17742-D", "\"An implant is a small operation. I explain every step.\""], ["drSara", "Dr Sara Iqbal", "Periodontist · BDS, MDS<br>PMDC 30217-D", "\"Most gum disease is caught too late.\""]].map(([k, n, c, q]) => `<article>${face(k, "", 600, n)}<div class="kq-b"><h3>${n}</h3><p class="kq-cr">${c}</p><blockquote>${q}</blockquote><span class="kqx-btn">Book with ${n.split(" ").slice(0, 2).join(" ")}</span></div></article>`).join("")}</div>
  ${cnt(1, 4)}</div>`,
  }),

  "speaker-lineup": () => ({
    css: `.kq05 { background: #0f0e1a; color: #f3eee6; padding: 36px 20px 30px; }
.kq05 .kqx-cap { color: #c8ff3c; } .kq05 .kq-h { margin-top: 20px; display: grid; gap: 18px; }
.kq05 .kq-h > div { display: grid; grid-template-columns: 96px 1fr; gap: 14px; align-items: end; } .kq05 .kq-w { position: relative; display: block; background: #c8ff3c; }
.kq05 .kq-w img { width: 96px; height: 112px; object-fit: cover; filter: grayscale(1) contrast(1.1); mix-blend-mode: multiply; }
.kq05 .kq-h b { display: block; font: 900 36px/.88 "Big Shoulders Display"; text-transform: uppercase; } .kq05 .kq-h p { margin-top: 6px; font-size: 13.5px; line-height: 1.35; color: #b8b3c9; }
.kq05 .kq-2 { margin-top: 24px; border-top: 1px solid rgba(243,238,230,.18); } .kq05 .kq-2 > div { display: flex; flex-direction: column; justify-content: center; min-height: 64px; padding: 10px 0; border-bottom: 1px solid rgba(243,238,230,.12); }
.kq05 .kq-2 b { font: 700 22px/1 "Big Shoulders Display"; text-transform: uppercase; } .kq05 .kq-2 span { margin-top: 4px; font-size: 13.5px; color: #b8b3c9; } .kq05 .kq-2 i { font-style: normal; color: #c8ff3c; }
.kq05 .kq-3 { margin-top: 16px; font: 500 17px/1.45 "Big Shoulders Display"; text-transform: uppercase; color: #d9d4e6; } .kq05 .kqx-btn { margin-top: 22px; background: #c8ff3c; color: #0f0e1a; }`,
    html: `<div class="ph kq05"><p class="kqx-cap">Line-up · Devfest Lahore · 14–15 March</p>
  <div class="kq-h">${[["amna", "Amna Riaz", "Building payments for the next 100 million · Day 1"], ["daniyal", "Daniyal Sheikh", "Shipping a design system with four people · Day 2"]].map(([k, n, t]) => `<div><span class="kq-w">${face(k, "", 200, n)}</span><div><b>${n}</b><p>${t}</p></div></div>`).join("")}</div>
  <div class="kq-2">${[["Hira Lodhi", "Postgres at 10k writes a second", 1], ["Fawad Ali", "Urdu type on the web, properly", 1], ["Sadia Khan", "Hiring your first five engineers", 2]].map(([n, t, d]) => `<div><b>${n} <i>· Day ${d}</i></b><span>${t}</span></div>`).join("")}</div>
  <p class="kq-3">Maryam Tariq · Usman Ghani · Rabia Noor · Saad Haroon · Nimra Ali · and 14 more</p>
  <span class="kqx-btn">Full schedule</span></div>`,
  }),

  // ---------------- credentials ----------------
  "clinician-cards": () => ({
    css: `.kq06 { background: #e9f0ee; color: #12302b; padding: 36px 16px 30px; }
.kq06 .kqx-cap { color: #2b7a6b; } .kq06 h2 { margin: 8px 0 6px; font: 600 30px/1.05 "Bricolage Grotesque"; letter-spacing: -.03em; } .kq06 .kq-lic { margin-bottom: 18px; font: 500 11.5px/1.4 "JetBrains Mono"; color: #557a72; }
.kq06 .kq-c { background: #fff; border-radius: 16px; padding: 18px; display: grid; gap: 12px; } .kq06 .kq-c + .kq-c { margin-top: 12px; }
.kq06 .kq-top { display: flex; gap: 14px; align-items: center; } .kq06 .kq-top img, .kq06 .kq-top .kqx-ini { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; } .kq06 .kqx-ini { font-size: 24px; }
.kq06 h3 { font: 600 19px/1.2 "Instrument Sans"; } .kq06 .kq-q { margin-top: 3px; font-size: 14px; line-height: 1.35; color: #3e5a55; } .kq06 .kq-reg { font: 500 12.5px/1 "JetBrains Mono"; color: #557a72; }
.kq06 .kq-chips { display: flex; flex-wrap: wrap; gap: 6px; } .kq06 .kqx-chip { background: #e2f1ed; color: #1f6b5d; } .kq06 .kq-meta { font-size: 14px; line-height: 1.5; color: #3e5a55; } .kq06 .kq-meta b { color: #12302b; }
.kq06 .kqx-btn { background: #1f6b5d; color: #fff; } .kq06 .kq-call { display: flex; align-items: center; min-height: 44px; margin-top: 10px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }`,
    html: `<div class="ph kq06"><p class="kqx-cap">Shifa Dental · your dentists</p><h2>Three dentists, one chair each.</h2><p class="kq-lic">Punjab Healthcare Commission licence R-04412</p>
  ${[["ayesha", "Dr Ayesha Malik", "BDS (KEMU), FCPS Orthodontics", "PMDC 21456-D", ["Braces", "Clear aligners"], "Urdu, English, Punjabi", "Mon, Wed, Sat · 4–8 pm"], [null, "Dr Ahmed Nawaz", "BDS, MSc Endodontics (UK)", "PMDC 18803-D", ["Root canals", "Re-treatment"], "Urdu, English", "Tue, Thu · 10 am–2 pm"]].map(([k, n, q, r, ch, l, d]) => `<article class="kq-c"><div class="kq-top">${k ? face(k, "", 160, n) : ini("AN", "#cfe5df", "#1f6b5d")}<div><h3>${n}</h3><p class="kq-q">${q}</p></div></div><p class="kq-reg">${r}</p><div class="kq-chips">${ch.map((c) => `<span class="kqx-chip">${c}</span>`).join("")}</div><p class="kq-meta"><b>Speaks</b> ${l}<br><b>Sees patients</b> ${d}</p><span class="kqx-btn">Book with ${n.split(" ").slice(0, 2).join(" ")}</span></article>`).join("")}
  <span class="kq-call">All three dentists · call 042 3571 8800</span></div>`,
  }),

  "partner-profiles": () => ({
    css: `.kq07 { background: #f3f0ea; color: #1a1c24; padding: 38px 20px 0; }
.kq07 h2 { font: 400 34px/1 "Bodoni Moda"; } .kq07 .kq-sub { margin: 8px 0 18px; font: 500 11px/1.4 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #6b6a66; }
.kq07 .kq-l { border-top: 2px solid #1a1c24; } .kq07 .kqx-row { min-height: 76px; border-color: rgba(26,28,36,.16); } .kq07 .kqx-row img, .kq07 .kqx-row .kqx-ini { width: 52px; height: 52px; border-radius: 4px; filter: grayscale(.5); }
.kq07 .kqx-ini { background: #e2ddd2; color: #6d2a2a; font: 400 20px/1 "Bodoni Moda"; } .kq07 .kqx-row b { display: block; font: 400 19px/1.15 "Bodoni Moda"; } .kq07 .kqx-row span { font-size: 13.5px; line-height: 1.35; color: #5d5c58; }
.kq07 .kqx-sheet { margin-top: 26px; background: #fff; } .kq07 .kq-sh { display: flex; gap: 14px; } .kq07 .kq-sh img { width: 84px; height: 104px; object-fit: cover; filter: grayscale(.5); }
.kq07 .kq-sh h3 { font: 400 23px/1.1 "Bodoni Moda"; } .kq07 .kq-sh p { margin-top: 4px; font-size: 13.5px; line-height: 1.4; color: #5d5c58; }
.kq07 dl { margin-top: 14px; font-size: 14.5px; line-height: 1.5; } .kq07 dt { margin-top: 10px; font: 500 10.5px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #8b8780; }
.kq07 .kq-act { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .kq07 .kq-act span:first-child { background: #1a1c24; color: #fff; } .kq07 .kq-act span:last-child { border: 1px solid #1a1c24; }`,
    html: `<div class="ph kq07"><h2>The partners</h2><p class="kq-sub">Rehman Kazmi &amp; Co · since 1998</p>
  <div class="kq-l">${[["saad", "Saad Rehman", "Senior Partner · Advocate Supreme Court · 2004"], [null, "Nadia Kazmi", "Partner · Advocate High Court · 2011"], ["rauf", "Tariq Hassan", "Partner · Advocate High Court · 1996"]].map(([k, n, r]) => `<div class="kqx-row" role="button">${k ? face(k, "", 120, "") : ini("NK", "#e2ddd2", "#6d2a2a")}<div><b>${n}</b><span>${r}</span></div><span class="kqx-go">›</span></div>`).join("")}</div>
  <div class="kqx-sheet" role="dialog" aria-label="Saad Rehman"><span class="kqx-x">✕</span><div class="kq-sh">${face("saad", "", 200, "Saad Rehman")}<div><h3>Saad Rehman</h3><p>Senior Partner<br>Advocate, Supreme Court · enrolled 2004</p></div></div>
    <dl><dt>Leads on</dt><dd>Banking disputes, arbitration, debt recovery</dd><dt>Education</dt><dd>LLB (Punjab), LLM (UCL)</dd></dl>
    <div class="kq-act"><span class="kqx-btn">Call</span><span class="kqx-btn">Email</span></div></div></div>`,
  }),

  "specialist-directory": () => ({
    css: `.kq08 { background: #f6f7f9; color: #14213a; padding: 0 16px 28px; }
.kq08 .kq-hd { padding: 36px 0 14px; } .kq08 h2 { font: 600 30px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .kq08 .kq-n { margin-top: 6px; font-size: 14px; color: #56627a; }
.kq08 .kq-s { height: 52px; border-radius: 12px; background: #fff; border: 1.5px solid #d6dbe4; display: flex; align-items: center; gap: 10px; padding: 0 14px; color: #7a8499; font-size: 15px; }
.kq08 .kq-chips { position: sticky; top: 0; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; margin: 12px -16px 6px; padding: 8px 16px; background: #f6f7f9; } .kq08 .kq-chips::-webkit-scrollbar { display: none; }
.kq08 .kq-chips span { flex: none; height: 44px; padding: 0 16px; border-radius: 99px; border: 1px solid #ccd3de; background: #fff; display: inline-flex; align-items: center; font-size: 14px; font-weight: 500; } .kq08 .kq-chips .on { background: #14213a; color: #fff; border-color: #14213a; }
.kq08 .kq-l { background: #fff; border-radius: 14px; border: 1px solid #e1e5ec; padding: 0 14px; } .kq08 .kqx-row { min-height: 72px; border-color: #edf0f4; } .kq08 .kqx-row:last-child { border: 0; } .kq08 .kqx-ini { background: #e3e9f6; color: #2a4a9a; font-size: 15px; }
.kq08 .kqx-row b { display: block; font-size: 16px; } .kq08 .kqx-row span { font-size: 13px; line-height: 1.35; color: #56627a; } .kq08 .kq-bk { margin-left: auto; flex: none; height: 44px; padding: 0 16px; border-radius: 99px; background: #2a4a9a; color: #fff !important; display: inline-flex; align-items: center; font-weight: 600; font-size: 14px !important; }
.kq08 .kq-more { margin-top: 14px; border: 1px solid #14213a; } .kq08 .kq-c { margin-top: 10px; text-align: center; font-size: 13px; color: #56627a; }`,
    html: `<div class="ph kq08"><div class="kq-hd"><h2>Find a specialist</h2><p class="kq-n">46 consultants · 3 hospitals</p></div>
  <div class="kq-s">⌕ Search by name or condition</div>
  <div class="kq-chips" data-swipe><span class="on">All 46</span><span>Cardiology</span><span>Paediatrics</span><span>Orthopaedics</span><span>Lahore</span><span>Islamabad</span></div>
  <div class="kq-l">${[["drImran", "Dr Imran Bashir", "Cardiologist · FCPS · Lahore"], [null, "Dr Rabia Saeed", "Paediatrician · MRCPCH · Isb", "RS"], ["drSara", "Dr Hina Javed", "Dermatologist · FCPS · Lahore"], [null, "Dr Kamran Yousaf", "Orthopaedics · FRCS · Lahore", "KY"]].map(([k, n, r, i]) => `<div class="kqx-row">${k ? face(k, "", 120, "") : ini(i, "#e3e9f6", "#2a4a9a")}<div><b>${n}</b><span>${r}</span></div><span class="kq-bk">Book</span></div>`).join("")}</div>
  <span class="kqx-btn kq-more">Show more</span><p class="kq-c">Showing 4 of 46</p></div>`,
  }),

  "care-team-by-role": () => ({
    css: `.kq09 { background: #fbeee4; color: #2b1d16; padding: 38px 20px 30px; }
.kq09 .kqx-cap { color: #b4552d; } .kq09 h2 { margin: 8px 0 18px; font: 400 34px/1.05 Fraunces; letter-spacing: -.03em; }
.kq09 h3 { padding: 20px 0 4px; border-top: 1px solid rgba(43,29,22,.18); font: 400 24px/1.1 Fraunces; } .kq09 h3 span { margin-left: 8px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; color: #8e7464; }
.kq09 .kqx-row { border: 0; min-height: 60px; } .kq09 .kqx-ini { background: #f3d6c3; color: #9a4423; font-size: 15px; } .kq09 .kqx-row b { display: block; font-size: 16px; } .kq09 .kqx-row span { font-size: 13.5px; color: #6a5547; }
.kq09 .kqx-btn { margin-top: 18px; background: #2b1d16; color: #fbeee4; }`,
    html: `<div class="ph kq09"><p class="kqx-cap">Shifa Dental · care team</p><h2>Who looks after you</h2>
  ${[["Dentists", "3", [["ayesha", "Dr Ayesha Malik", "Orthodontist · FCPS"], [null, "Dr Ahmed Nawaz", "Endodontist · MSc", "AN"], ["drSara", "Dr Sara Iqbal", "Periodontist · MDS"]]], ["Hygienists", "2", [["usman", "Usman Shah", "Dental hygienist · 9 years"], [null, "Mariam Butt", "Dental hygienist · 4 years", "MB"]]], ["Front desk", "3", [["amna", "Amna Yousaf", "Answers 042 3571 8800"], [null, "Faisal Ali", "Insurance and billing", "FA"]]]].map(([g, c, ps]) => `<h3>${g}<span>${c}</span></h3>${ps.map(([k, n, r, i]) => `<div class="kqx-row">${k ? face(k, "", 120, "") : ini(i, "#f3d6c3", "#9a4423")}<div><b>${n}</b><span>${r}</span></div></div>`).join("")}`).join("")}
  <span class="kqx-btn">Book an appointment</span></div>`,
  }),

  // ---------------- founder ----------------
  "founder-letter": () => ({
    css: `.kq10 { background: #f5efe3; color: #2a241c; padding: 36px 20px 32px; }
.kq10 .kqx-cap { color: #b0532d; } .kq10 img { margin: 16px 0 20px; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }
.kq10 .kq-l { font: 400 18px/1.6 Newsreader; } .kq10 .kq-l p + p { margin-top: 12px; }
.kq10 .kq-sig { margin-top: 18px; font: 400 44px/1 "Pinyon Script"; color: #22305a; } .kq10 .kq-by { margin-top: 4px; font-size: 13.5px; color: #6c6152; }
.kq10 .kq-ps { display: flex; align-items: center; min-height: 44px; margin-top: 14px; padding-top: 6px; border-top: 1px solid rgba(42,36,28,.16); font-size: 15px; } .kq10 .kq-ps a { margin-left: 6px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }`,
    html: `<div class="ph kq10"><p class="kqx-cap">A note from Hina</p>${face("zara", "", 700, "Hina Javed")}
  <div class="kq-l"><p>Dear reader,</p><p>I started Kaghaz in my mother's garage in 2017 with one screen printer and a list of forty Lahore cafés that I thought deserved better menus. Eleven said yes that first year.</p><p>We are six people now, and we still print every order in Lahore. If a card arrives smudged, I want to hear it from you.</p></div>
  <p class="kq-sig">Hina Javed</p><p class="kq-by">Founder · Lahore, March 2025</p><p class="kq-ps">P.S. I read every email: <a>hina@kaghaz.pk</a></p></div>`,
  }),

  "small-team-photo": () => ({
    css: `.kq11 { background: #f1ece3; color: #251f18; padding: 36px 0 30px; }
.kq11 .kq-t { padding: 0 20px 16px; font: 400 26px/1.15 Fraunces; letter-spacing: -.02em; } .kq11 .kq-t em { color: #8a5a32; }
.kq11 .kq-ph { position: relative; } .kq11 .kq-ph img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 45% 40%; }
.kq11 .kq-pin { position: absolute; width: 26px; height: 26px; border-radius: 50%; background: #f1ece3; display: grid; place-items: center; font: 600 12px/1 "JetBrains Mono"; box-shadow: 0 3px 10px rgba(0,0,0,.3); }
.kq11 ol { padding: 16px 20px 0; } .kq11 li { display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(37,31,24,.14); font-size: 16px; } .kq11 li i { font: 600 12px/1.9 "JetBrains Mono"; font-style: normal; color: #8a5a32; } .kq11 li span { color: #6e6355; }
.kq11 .kq-note { padding: 14px 20px 0; font-size: 14px; color: #6e6355; }`,
    html: `<div class="ph kq11"><p class="kq-t">The four of us at the roastery, <em>Gulberg III.</em></p>
  <div class="kq-ph">${img("table", "", 800, "&h=600", "The GoofyJin team around the cupping table: Zain, Mahnoor, Faisal and Iqra, left to right")}${[[16, 8], [38, 6], [68, 5], [88, 16]].map(([l, t], i) => `<span class="kq-pin" style="left:${l}%;top:${t}%">${i + 1}</span>`).join("")}</div>
  <ol>${[["Zain", "roasts every batch, 6 am"], ["Mahnoor", "front of house"], ["Faisal", "pastry, his nani's recipes"], ["Iqra", "barista"]].map(([n, r], i) => `<li><i>0${i + 1}</i><p><b>${n}</b>, <span>${r}</span></p></li>`).join("")}</ol>
  <p class="kq-note">And Hassan, who does the deliveries and took this photo.</p></div>`,
  }),

  "duo-portrait-note": () => ({
    css: `.kq12 { background: #efe7e1; color: #2c2420; padding: 36px 20px 32px; }
.kq12 h2 { font: 400 46px/.95 "Bodoni Moda"; letter-spacing: -.02em; } .kq12 h2 em { font-style: italic; color: #a0564a; }
.kq12 .kq-ph { margin: 20px 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0; } .kq12 .kq-ph img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; }
.kq12 .kq-p { font: 400 17.5px/1.55 Newsreader; } .kq12 .kq-who { margin-top: 16px; display: grid; gap: 8px; font-size: 15px; } .kq12 .kqx-btn { margin-top: 22px; background: #2c2420; color: #efe7e1; }`,
    html: `<div class="ph kq12"><h2>We're Ali <em>&amp; Sana.</em></h2>
  <div class="kq-ph">${face("hamza", "", 360, "Ali Raza")}${face("ayesha", "", 360, "Sana Raza")}</div>
  <p class="kq-p">We've photographed 140 weddings across Punjab since 2016, always the two of us, never a second team.</p>
  <div class="kq-who"><p><b>Ali</b> shoots the baraat, portraits and dance floor.</p><p><b>Sana</b> plans your day, then edits every frame.</p></div>
  <span class="kqx-btn">Check our 2025 dates</span></div>`,
  }),

  // ---------------- craft ----------------
  "kitchen-story": () => ({
    css: `.kq13 { background: #191512; color: #f2e9dc; padding: 36px 0 30px; }
.kq13 .kq-in { padding: 0 20px; } .kq13 .kqx-cap { color: #e0874a; } .kq13 h2 { margin: 10px 0 18px; font: 400 32px/1.05 Newsreader; letter-spacing: -.02em; }
.kq13 .kq-ph { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 60% center; }
.kq13 .kq-p { margin-top: 18px; font: 400 17px/1.6 Newsreader; color: #d8ccbb; }
.kq13 blockquote { margin-top: 18px; padding-left: 16px; border-left: 2px solid #e0874a; font: italic 400 21px/1.35 Newsreader; }
.kq13 .kqx-sw { margin-top: 24px; } .kq13 figure img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; } .kq13 figcaption { margin-top: 8px; font: 500 12px/1.4 "JetBrains Mono"; color: #a8998a; }
.kq13 .kqx-cnt { color: #a8998a; } .kq13 .kqx-btn { margin: 22px 20px 0; background: #e0874a; color: #191512; }`,
    html: `<div class="ph kq13"><div class="kq-in"><p class="kqx-cap">The kitchen · Waris Nihari</p><h2>Chef Usman Tariq, at the pot since 2014.</h2></div>
  ${img("chefFire", "kq-ph", 800, "&h=1000", "Chef Usman Tariq at the flame")}
  <div class="kq-in"><p class="kq-p">Usman trained on a Lahore hotel line, then spent three years at his uncle's dhaba in Peshawar. He came back with one recipe and has changed nothing since.</p>
  <blockquote>"Nihari is a night's work. We light the fire at 11 pm."</blockquote></div>
  <div class="kqx-sw" data-swipe>${[["chefPrep", "Bilal at the prep line, 6 am"], ["chefPlate", "Hamid plating the nalli"], ["dinner", "Staff meal before service"]].map(([k, c]) => `<figure>${img(k, "", 600, "&h=450", c)}<figcaption>${c}</figcaption></figure>`).join("")}</div>
  ${cnt(1, 3)}<span class="kqx-btn">Book a table</span></div>`,
  }),

  "work-collage": () => ({
    css: `.kq14 { background: #f4f3ef; color: #1a1a17; padding: 36px 16px 30px; }
.kq14 h2 { font: 600 28px/1.06 "Bricolage Grotesque"; letter-spacing: -.03em; } .kq14 .kq-p { margin: 8px 0 18px; font-size: 14.5px; color: #5e5c55; }
.kq14 .kq-g { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 10px; } .kq14 figure img { width: 100%; aspect-ratio: 1; object-fit: cover; } .kq14 .kq-wide { grid-column: 1 / -1; } .kq14 .kq-wide img { aspect-ratio: 4 / 3; }
.kq14 figcaption { margin-top: 6px; font: 500 11.5px/1.35 "JetBrains Mono"; color: #5e5c55; }`,
    html: `<div class="ph kq14"><h2>How a Tuesday looks at Kaarkhana.</h2><p class="kq-p">Nine people, one floor in Gulberg. Every photo is from this year.</p>
  <div class="kq-g"><figure class="kq-wide">${img("whiteboard", "", 760, "&h=570", "Sana mapping a client workshop")}<figcaption>Sana mapping the Haveli workshop, Oct 2024</figcaption></figure>
  ${[["sticky", "Hiba sorting interview notes"], ["drafting", "Omer on the dielines"], ["focus", "Zoya, heads down"], ["dinner", "Launch dinner for Rozgar"]].map(([k, c]) => `<figure>${img(k, "", 380, "&h=380", c)}<figcaption>${c}</figcaption></figure>`).join("")}</div></div>`,
  }),

  "trainer-cards": () => ({
    css: `.kq15 { background: #0d0d0c; color: #f1efe9; padding: 36px 0 30px; }
.kq15 .kq-hd { padding: 0 20px 18px; } .kq15 h2 { font: 800 42px/.9 Archivo; font-stretch: 70%; text-transform: uppercase; } .kq15 h2 span { color: #ff5a1f; } .kq15 .kq-hd p { margin-top: 8px; color: #a9a59b; font-size: 14px; }
.kq15 article { background: #1b1a18; border-radius: 6px; overflow: hidden; } .kq15 article img { width: 100%; aspect-ratio: 4 / 3.4; object-fit: cover; }
.kq15 .kq-b { padding: 14px 16px 16px; } .kq15 h3 { font: 800 26px/.95 Archivo; font-stretch: 72%; text-transform: uppercase; } .kq15 .kq-ch { margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap; } .kq15 .kqx-chip { border: 1px solid #ff5a1f; color: #ff9b73; }
.kq15 .kq-cert { margin-top: 8px; font: 500 11.5px/1.4 "JetBrains Mono"; color: #a9a59b; } .kq15 .kq-cls { margin-top: 8px; font-size: 14px; line-height: 1.5; color: #d6d2c8; } .kq15 .kqx-btn { margin-top: 12px; background: #ff5a1f; color: #0d0d0c; }
.kq15 .kqx-cnt { color: #a9a59b; }`,
    html: `<div class="ph kq15"><div class="kq-hd"><h2>Meet your <span>coaches</span></h2><p>Six coaches, all certified.</p></div>
  <div class="kqx-sw" data-swipe>${[["lifter", "Ali Khan", ["Strength", "Powerlifting"], "REPs Level 3 · 8 years", "Strength · Mon 7 am<br>Lifting 101 · Thu 6 pm"], ["coach", "Hira Shah", ["Conditioning", "Core"], "NASM CPT · 5 years", "HIIT · Tue 6 pm<br>Core · Sat 9 am"], ["yoga", "Mina Rauf", ["Yoga", "Mobility"], "RYT 200 · 4 years", "Mobility · Mon 8 am<br>Vinyasa · Fri 7 pm"]].map(([k, n, ch, c, cl]) => `<article>${img(k, "", 600, "&h=510", n + " coaching")}<div class="kq-b"><h3>${n}</h3><div class="kq-ch">${ch.map((x) => `<span class="kqx-chip">${x}</span>`).join("")}</div><p class="kq-cert">${c}</p><p class="kq-cls">${cl}</p><span class="kqx-btn">Train with ${n.split(" ")[0]}</span></div></article>`).join("")}</div>
  ${cnt(1, 6)}</div>`,
  }),

  // ---------------- story ----------------
  "company-timeline": () => ({
    css: `.kq16 { background: #f3ede2; color: #2a2016; padding: 36px 20px 30px; }
.kq16 .kqx-cap { color: #9c6b2f; } .kq16 h2 { margin: 8px 0 24px; font: 400 36px/1 "Bodoni Moda"; letter-spacing: -.02em; } .kq16 h2 em { font-style: italic; color: #9c6b2f; }
.kq16 ol { position: relative; padding-left: 30px; } .kq16 ol::before { content: ""; position: absolute; left: 6px; top: 8px; bottom: 8px; width: 1.5px; background: rgba(42,32,22,.35); }
.kq16 li { position: relative; padding-bottom: 26px; } .kq16 li::before { content: ""; position: absolute; left: -30px; top: 10px; width: 14px; height: 14px; border-radius: 50%; background: #f3ede2; border: 2px solid #2a2016; } .kq16 li.on::before { background: #9c6b2f; border-color: #9c6b2f; }
.kq16 li b { display: block; font: 400 38px/1 "Bodoni Moda"; } .kq16 li.on b { color: #9c6b2f; } .kq16 li p { margin-top: 8px; font-size: 15.5px; line-height: 1.5; color: #574838; } .kq16 li p strong { color: #2a2016; }
.kq16 li img { margin-top: 12px; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; } .kq16 .kq-old { filter: sepia(.75) grayscale(.35); }`,
    html: `<div class="ph kq16"><p class="kqx-cap">Rauf Jewellers · Anarkali</p><h2>Since 1962, <em>three generations.</em></h2>
  <ol><li><b>1962</b><p><strong>Haji Abdul Rauf</strong> opens a two-metre counter in Anarkali with one balance and a box of silver.</p>${face("rauf", "kq-old", 600, "Haji Abdul Rauf, about 1965")}</li>
  <li><b>1988</b><p><strong>Tariq Rauf</strong> adds gold and the first kundan work, made upstairs by two karigars.</p></li>
  <li><b>2009</b><p>The <strong>Gulberg branch</strong> opens. The Anarkali counter stays where it was.</p></li>
  <li class="on"><b>2024</b><p><strong>Hamza Rauf</strong> takes orders online; the same karigars, now six, make every piece.</p></li></ol></div>`,
  }),

  "values-and-team": () => ({
    css: `.kq17 { background: #eeece6; color: #151513; padding: 38px 20px 30px; }
.kq17 h2 { font: 500 34px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .kq17 ol { margin-top: 22px; border-top: 1px solid #151513; }
.kq17 li { padding: 16px 0; border-bottom: 1px solid rgba(21,21,19,.18); } .kq17 li span { font: 500 12px/1 "JetBrains Mono"; color: #c2401c; } .kq17 li b { display: block; margin-top: 6px; font: 400 26px/1.1 "Instrument Serif"; } .kq17 li p { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #5b5a55; }
.kq17 .kqx-sw { margin: 22px -20px 0; } .kq17 .kqx-sw > * { width: 72px; text-align: center; font-size: 13px; } .kq17 .kqx-sw img { width: 56px; height: 56px; margin: 0 auto 6px; border-radius: 50%; object-fit: cover; }
.kq17 .kqx-btn { margin-top: 20px; border: 1px solid #151513; }`,
    html: `<div class="ph kq17"><h2>We'd rather do eight projects a year, properly.</h2>
  <ol>${[["A partner on every project", "From the brief to the launch; no hand-off after the pitch."], ["We publish our prices", "On this site, in rupees."], ["We say no", "To work we can't do well; last year, 31 times."]].map(([b, p], i) => `<li><span>0${i + 1}</span><b>${b}</b><p>${p}</p></li>`).join("")}</ol>
  <div class="kqx-sw" data-swipe>${[["sana", "Sana"], ["ali", "Ali"], ["omer", "Omer"], ["hiba", "Hiba"], ["zoya", "Zoya"], ["fawad", "Fawad"], ["amna", "Amna"]].map(([k, n]) => `<span>${face(k, "", 120, "")}${n}</span>`).join("")}</div>
  <span class="kqx-btn">Meet everyone</span></div>`,
  }),

  // ---------------- words ----------------
  "credits-roster": () => ({
    css: `.kq18 { background: #121110; color: #efe8da; padding: 44px 20px 40px; text-align: center; }
.kq18 .kq-hd { font: 500 11px/1.5 "JetBrains Mono"; letter-spacing: .24em; color: #8f887b; } .kq18 dl { margin-top: 26px; }
.kq18 dt { margin-top: 22px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .2em; color: #8f887b; text-transform: uppercase; } .kq18 dd { margin-top: 8px; font: 400 25px/1.25 Newsreader; } .kq18 dd span { display: block; font-size: 15px; font-style: italic; color: #8f887b; }`,
    html: `<div class="ph kq18"><p class="kq-hd">KAARKHANA · THE STUDIO · 2025</p>
  <dl>${[["Direction", "Amna Riaz"], ["Identity", "Ali Raza<br>Hiba Noor"], ["Writing", "Sana Mirza"], ["Motion", "Omer Khalid"], ["Type", "Fawad Ali"], ["Production", "Daniyal Sheikh"], ["With", "Raza Haider<span>photography, freelance</span>"]].map(([r, n]) => `<dt>${r}</dt><dd>${n}</dd>`).join("")}</dl></div>`,
  }),

  "initials-monograms": () => ({
    css: `.kq19 { background: #f7f6f2; color: #171a1f; padding: 36px 20px 0; }
.kq19 .kqx-cap { color: #5b6170; } .kq19 h2 { margin: 8px 0 18px; font: 600 30px/1.05 "Instrument Sans"; letter-spacing: -.035em; }
.kq19 .kq-g { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 12px; } .kq19 .kq-p .kq-t { aspect-ratio: 1; border-radius: 14px; font: 600 52px/1 "Bricolage Grotesque"; letter-spacing: -.05em; }
.kq19 .kq-p b { display: block; margin-top: 8px; font-size: 15.5px; } .kq19 .kq-p span { font-size: 13.5px; color: #5b6170; }
.kq19 .kqx-sheet { margin-top: 24px; background: #fff; } .kq19 .kq-sh { display: flex; gap: 12px; align-items: center; } .kq19 .kq-sh .kqx-ini { width: 56px; height: 56px; border-radius: 12px; font-size: 22px; }
.kq19 .kq-sh h3 { font-size: 19px; } .kq19 .kq-sh p, .kq19 .kq-bio { font-size: 14px; color: #5b6170; } .kq19 .kq-bio { margin-top: 12px; font-size: 15.5px; line-height: 1.5; color: #2c3038; }`,
    html: `<div class="ph kq19"><p class="kqx-cap">The team · Ledgerly</p><h2>Nine people, Lahore and remote.</h2>
  <div class="kq-g">${[["HQ", "Hamza Qureshi", "Support", "#dfe9f7", "#244a86"], ["MA", "Mehwish Anjum", "Product", "#f6e3d3", "#9a4a1c"], ["BR", "Bilal Raza", "Backend", "#e1efe2", "#2c6a37"], ["ZK", "Zara Khan", "Design", "#efe3f1", "#743a7c"]].map(([i, n, r, bg, fg]) => `<div class="kq-p" role="button">${ini(i, bg, fg, "kqx-ini kq-t")}<b>${n}</b><span>${r}</span></div>`).join("")}</div>
  <div class="kqx-sheet" role="dialog" aria-label="Hamza Qureshi"><span class="kqx-x">✕</span><div class="kq-sh">${ini("HQ", "#dfe9f7", "#244a86")}<div><h3>Hamza Qureshi</h3><p>Head of support · Lahore</p></div></div><p class="kq-bio">Answers every reconciliation ticket before it reaches an engineer.</p></div></div>`,
  }),

  "drawn-portraits": () => ({
    css: `.kq20 { background: #ffe9a8; color: #2a1f12; padding: 38px 0 32px; text-align: center; }
.kq20 .kqx-cap { color: #b2481b; } .kq20 h2 { margin: 8px 20px 22px; font: 700 34px/1 "Bricolage Grotesque"; letter-spacing: -.04em; }
.kq20 .kqx-sw > * { width: 70%; } .kq20 .kq-d { width: 100%; aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; } .kq20 .kq-d svg { width: 82%; height: 82%; }
.kq20 b { display: block; margin-top: 14px; font: 700 21px/1.1 "Bricolage Grotesque"; } .kq20 .kq-r { display: block; margin-top: 4px; font-size: 14px; color: #6c5640; }
.kq20 .kqx-cnt { color: #6c5640; } .kq20 .kq-by { margin: 16px 20px 0; font-size: 13.5px; color: #6c5640; }`,
    html: `<div class="ph kq20"><p class="kqx-cap">Khel Khilona · Lahore</p><h2>Who's behind the toys</h2>
  <div class="kqx-sw" data-swipe>${[["long", false, false, "Amna Tariq", "Founder", "#ff9f7a"], ["short", true, true, "Faraz Ali", "Toy design", "#9fd7c7"], ["bun", false, false, "Laiba Noor", "Packing", "#b8c4ff"], ["cap", false, true, "Junaid Shah", "Deliveries", "#ffc76b"]].map(([h, g, bd, n, r, bg]) => `<div><span class="kq-d" style="background:${bg}">${DRAWN(h, g, bd)}</span><b>${n}</b><span class="kq-r">${r}</span></div>`).join("")}</div>
  ${cnt(1, 4)}<p class="kq-by">Drawn by Maham Zaidi, who draws our boxes too.</p></div>`,
  }),

  // ---------------- circle ----------------
  "backers-row": () => ({
    css: `.kq21 { background: #f5f6f4; color: #161a17; padding: 36px 20px 30px; }
.kq21 .kq-hd { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 12px; border-bottom: 1px solid #d8dcd7; } .kq21 .kq-hd b { font-size: 19px; } .kq21 .kq-hd span { font: 500 11px/1 "JetBrains Mono"; color: #6c736c; }
.kq21 .kq-lg { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .kq21 .kq-lg span { height: 64px; display: grid; place-items: center; border: 1px solid #e1e4e0; border-radius: 10px; color: #6c736c; font-weight: 600; font-size: 16px; }
.kq21 h3 { margin-top: 24px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #6c736c; } .kq21 .kq-p { padding: 12px 0; border-bottom: 1px solid #e1e4e0; font-size: 14.5px; line-height: 1.45; color: #575e57; } .kq21 .kq-p b { display: block; color: #161a17; font-size: 16px; }`,
    html: `<div class="ph kq21"><div class="kq-hd"><b>Backed by</b><span>SEED · AUG 2024</span></div>
  <div class="kq-lg"><span>Indus Ventures</span><span style="font:400 18px/1 'Instrument Serif'">Ravi Capital</span><span style="font:800 14px/1 Archivo;font-stretch:75%;letter-spacing:.06em">MARGALLA FUND</span><span style="font:500 13px/1 'JetBrains Mono'">karachi.angels</span></div>
  <h3>Angel investors</h3>${[["Aisha Chaudhry", "founded a hiring marketplace"], ["Omar Siddiqui", "former CTO of a ride-hailing app"]].map(([n, l]) => `<p class="kq-p"><b>${n}</b>${l}</p>`).join("")}
  <h3>Advisors</h3>${[["Dr Faisal Khan", "14 years on payment systems at the State Bank"], ["Nida Rauf", "fintech compliance lawyer"]].map(([n, l]) => `<p class="kq-p"><b>${n}</b>${l}</p>`).join("")}</div>`,
  }),

  "board-directory": () => ({
    css: `.kq22 { background: #f1f3ef; color: #1a2a22; padding: 36px 20px 30px; }
.kq22 .kqx-cap { color: #3d7a55; } .kq22 h2 { margin: 8px 0 6px; font: 400 34px/1.05 Fraunces; } .kq22 .kq-sub { margin-bottom: 18px; font-size: 14.5px; line-height: 1.45; color: #56685d; }
.kq22 .kq-gh { display: flex; justify-content: space-between; align-items: center; min-height: 56px; border-top: 1px solid rgba(26,42,34,.25); font: 400 21px/1.1 Fraunces; } .kq22 .kq-gh span { font: 400 22px/1 "Instrument Sans"; width: 44px; text-align: center; } .kq22 .kq-gh small { display: block; margin-top: 3px; font: 500 10.5px/1 "JetBrains Mono"; letter-spacing: .06em; color: #56685d; }
.kq22 .kqx-row { border-color: rgba(26,42,34,.08); min-height: 56px; } .kq22 .kqx-ini { background: #dde8df; color: #3d7a55; font-size: 14px; } .kq22 .kqx-row b { display: block; font-size: 15.5px; } .kq22 .kqx-row span { font-size: 13px; color: #56685d; }`,
    html: `<div class="ph kq22"><p class="kqx-cap">Roshni Schools Trust</p><h2>Our people</h2><p class="kq-sub">Seven trustees on three-year terms · 42 staff in 4 districts of Sindh.</p>
  <p class="kq-gh" role="button" aria-expanded="true">Board of trustees<span>−</span></p>
  ${[["nadia", "Justice (r) Shahida Parveen", "Chair · since 2019"], [null, "Kamran Lodhi", "Treasurer, ACCA · since 2021", "KL"], ["amna", "Dr Mehreen Baig", "Trustee · since 2020"], [null, "Asad Memon", "Trustee · since 2022", "AM"]].map(([k, n, r, i]) => `<div class="kqx-row">${k ? face(k, "", 120, "") : ini(i, "#dde8df", "#3d7a55")}<div><b>${n}</b><span>${r}</span></div></div>`).join("")}
  <p class="kq-gh" role="button" aria-expanded="false"><span style="width:auto;text-align:left;font:400 21px/1.1 Fraunces">Leadership<small>4 PEOPLE</small></span><span>+</span></p>
  <p class="kq-gh" role="button" aria-expanded="false"><span style="width:auto;text-align:left;font:400 21px/1.1 Fraunces">Field staff<small>34 TEACHERS AND COORDINATORS</small></span><span>+</span></p></div>`,
  }),

  "careers-teaser": () => ({
    css: `.kq23 { background: #2546d8; color: #f2f4ff; padding: 36px 20px 30px; }
.kq23 .kqx-cap { color: #c7d0ff; } .kq23 h2 { margin-top: 10px; font: 600 38px/1 "Bricolage Grotesque"; letter-spacing: -.04em; } .kq23 .kq-p { margin-top: 12px; font-size: 15.5px; line-height: 1.5; color: #dfe4ff; }
.kq23 .kq-s { margin-top: 18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .kq23 .kq-s img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px; }
.kq23 .kq-l { margin-top: 20px; border-top: 1px solid rgba(242,244,255,.4); } .kq23 .kq-r { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 64px; padding: 12px 0; border-bottom: 1px solid rgba(242,244,255,.25); }
.kq23 .kq-r b { display: block; font-size: 17px; } .kq23 .kq-r span { display: block; margin-top: 4px; font: 500 11.5px/1.3 "JetBrains Mono"; color: #c7d0ff; } .kq23 .kq-r i { font-style: normal; font-size: 20px; }
.kq23 .kqx-btn { margin-top: 20px; background: #f2f4ff; color: #2546d8; }`,
    html: `<div class="ph kq23"><p class="kqx-cap">We're hiring · 3 open roles</p><h2>Small team, real ownership.</h2><p class="kq-p">You'd own a whole part of Ledgerly from your first month.</p>
  <div class="kq-s">${["laptops", "dinner", "focus"].map((k) => img(k, "", 240, "&h=240", "")).join("")}</div>
  <div class="kq-l">${[["Senior backend engineer", "Payments · Lahore · Full-time"], ["Product designer", "Core app · Remote (PK) · Full-time"], ["Support lead, Urdu and English", "Support · Karachi · Full-time"]].map(([b, p]) => `<div class="kq-r"><div><b>${b}</b><span>${p}</span></div><i aria-hidden="true">→</i></div>`).join("")}</div>
  <span class="kqx-btn">See all roles</span></div>`,
  }),
};
