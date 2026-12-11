// Phone renders of every contact recipe for the Contact Lab: each section rebuilt for a 375px screen from its
// `mobile` plan, in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS). Channels become
// full-width tap buttons with the number written out, fields are 48px with labels above, days are a contained swipe
// row over a 3-across grid of times, booking gets a sticky bar that names the choice, maps are a static drawing with
// 'Open in Maps', and the page never scrolls sideways. Every class inside a render starts with `cn`.
import { CPHOTO, QR, STREETS, WA, cface } from "./contact-renders.mjs";

const img = (k, cls = "", w = 600, alt = "", extra = "") => `<img class="${cls}" src="${CPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
const f = (label, value, o = {}) => `<div class="cnx-f"><span class="cnx-l">${label}${o.hint ? `<small>${o.hint}</small>` : ""}</span><span class="cnx-i${o.ph ? " pl" : ""}${o.ta ? " ta" : ""}${o.sel ? " sel" : ""}${o.err ? " err" : ""}">${value}</span>${o.err ? `<span class="cnx-e">${o.err}</span>` : ""}</div>`;
const chip = (t, on, cls = "") => `<span class="cnx-chip${on ? " on" : ""}${cls ? " " + cls : ""}">${t}</span>`;
const days = (list, on) => `<div class="cnx-days" data-swipe>${list.map(([d, n], i) => `<span class="cnx-day${i === on ? " on" : ""}">${d}<b>${n}</b></span>`).join("")}</div>`;
const times = (list, on, taken = []) => `<div class="cnx-times">${list.map((t) => `<span class="${t === on ? "on" : taken.includes(t) ? "x" : ""}">${t}</span>`).join("")}</div>`;
const sticky = (t, bg, fg = "#fff") => `<div class="cnx-sticky"><span style="background:${bg};color:${fg}">${t}</span></div>`;

export const CONTACT_PHONE_CSS = `
.ph[class*=" cn"] { box-sizing: border-box; }
.ph h2, .ph h3, .ph ul, .ph ol, .ph dl, .ph dd, .ph dt, .ph address, .ph table { margin: 0; padding: 0; font-style: normal; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .cnx-cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .cnx-cover { width: 100%; height: 100%; object-fit: cover; }
.ph .cnx-f { display: grid; gap: 6px; } .ph .cnx-l { font-size: 14px; font-weight: 600; } .ph .cnx-l small { font-weight: 400; opacity: .6; margin-left: 6px; font-size: 12.5px; }
.ph .cnx-i { display: flex; align-items: center; min-height: 48px; padding: 0 14px; border: 1px solid rgba(0,0,0,.22); border-radius: 10px; font-size: 16px; background: #fff; color: #1a1a1a; }
.ph .cnx-i.pl { color: rgba(0,0,0,.4); } .ph .cnx-i.ta { min-height: 96px; align-items: flex-start; padding-top: 12px; } .ph .cnx-i.sel::after { content: "▾"; margin-left: auto; opacity: .55; }
.ph .cnx-i.err { border-color: #b3261e; box-shadow: 0 0 0 3px rgba(179,38,30,.12); } .ph .cnx-e { font-size: 13px; color: #b3261e; }
.ph .cnx-btn { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; border-radius: 999px; font-weight: 600; font-size: 16px; text-align: center; padding: 0 16px; }
.ph .cnx-chip { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 15px; border-radius: 99px; font-size: 15px; font-weight: 500; border: 1px solid rgba(0,0,0,.2); white-space: nowrap; flex: none; }
.ph .cnx-chip.on { background: #17181a; color: #fff; border-color: #17181a; } .ph .cnx-chip.x { opacity: .35; text-decoration: line-through; }
.ph .cnx-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
.ph .cnx-days { display: flex; gap: 8px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: none; margin: 0 -20px; padding: 0 20px; } .ph .cnx-days::-webkit-scrollbar { display: none; }
.ph .cnx-day { flex: none; width: 64px; height: 64px; border-radius: 12px; border: 1px solid rgba(0,0,0,.18); display: grid; place-content: center; text-align: center; font-size: 12.5px; scroll-snap-align: start; scroll-margin-left: 20px; }
.ph .cnx-day b { display: block; font-size: 19px; } .ph .cnx-day.on { background: var(--cn-acc, #17181a); color: #fff; border-color: var(--cn-acc, #17181a); }
.ph .cnx-times { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .ph .cnx-times span { height: 48px; border-radius: 10px; border: 1px solid var(--cn-acc, #17181a); color: var(--cn-acc, #17181a); display: grid; place-items: center; font-weight: 600; font-size: 15.5px; }
.ph .cnx-times span.on { background: var(--cn-acc, #17181a); color: #fff; } .ph .cnx-times span.x { border-color: rgba(0,0,0,.12); color: rgba(0,0,0,.3); text-decoration: line-through; }
.ph .cnx-sticky { position: sticky; bottom: 0; z-index: 5; margin: 20px -20px 0; padding: 12px 20px calc(12px + env(safe-area-inset-bottom)); background: linear-gradient(rgba(255,255,255,0), rgba(255,255,255,.96) 30%); }
.ph .cnx-sticky span { display: flex; align-items: center; justify-content: center; min-height: 56px; border-radius: 16px; font-weight: 700; font-size: 16.5px; }
.ph .cnx-tap { display: grid; gap: 4px; } .ph .cnx-tap small { font-size: 13.5px; opacity: .65; text-align: center; }
.ph .cnx-note { font-size: 13px; opacity: .65; }
.ph .cnx-pin { position: absolute; width: 28px; height: 28px; margin: -28px 0 0 -14px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: grid; place-items: center; }
.ph .cnx-pin b { transform: rotate(45deg); font: 700 11px "JetBrains Mono"; color: #fff; }
`;

export const PHONES = {
  // ---------------- form ----------------
  "split-form-details": () => ({
    css: `.cn01 { background: #f3f1ec; color: #1b1a17; padding: 32px 20px 30px; }
.cn01 h2 { margin-top: 10px; font: 500 30px/1.06 "Instrument Sans"; letter-spacing: -.03em; } .cn01 .cn-pr { margin-top: 10px; font-size: 15.5px; color: #5b584f; }
.cn01 .cn-ch { margin-top: 20px; display: grid; gap: 10px; } .cn01 .cnx-btn { border: 1px solid #1b1a17; } .cn01 .cnx-btn.wa { background: #1a8d4f; color: #fff; border-color: #1a8d4f; }
.cn01 .cn-fm { margin-top: 26px; padding-top: 22px; border-top: 1px solid rgba(27,26,23,.15); display: grid; gap: 16px; } .cn01 .cn-go { background: #1b1a17; color: #fff; }`,
    html: `<div class="ph cn01"><p class="cnx-cap" style="color:#a1532b">Kapra · Customer care</p><h2>Questions about an order or a refund?</h2><p class="cn-pr">We reply within one working day, Mon–Sat.</p>
  <div class="cn-ch"><span class="cnx-tap"><span class="cnx-btn wa">${WA} WhatsApp us</span><small>0300 555 0142 · fastest for order status</small></span><span class="cnx-tap"><span class="cnx-btn">☏ Call 042 3500 0142</span><small>10 am – 7 pm</small></span></div>
  <div class="cn-fm">${f("Name", "Hira Saleem")}${f("Mobile", "0300 12345", { err: "Add the 11-digit number, e.g. 0300 1234567" })}${f("What is it about?", "An order I placed", { sel: true })}${f("Message", "Order KP-20418 hasn't arrived.", { ta: true })}<p class="cnx-note">We only use this to reply. No newsletter.</p><span class="cnx-btn cn-go">Send message</span></div></div>`,
  }),

  "person-and-form": () => ({
    css: `.cn02 { background: #ece6dc; color: #221d17; padding: 32px 20px 30px; }
.cn02 .cn-id { display: flex; gap: 14px; align-items: center; } .cn02 .cn-id img { flex: none; } .cn02 .cn-id b { display: block; font-size: 18px; } .cn02 .cn-id span { font-size: 13.5px; color: #6f665a; }
.cn02 blockquote { margin: 20px 0 0; font: italic 400 26px/1.15 Fraunces; letter-spacing: -.015em; }
.cn02 .cn-dl { margin-top: 18px; border: 1px solid #221d17; } .cn02 .cn-fm { margin-top: 24px; display: grid; gap: 14px; } .cn02 .cn-go { background: #8c3b22; color: #fff; }`,
    html: `<div class="ph cn02"><div class="cn-id">${cface("ayesha", 96)}<div><b>Ayesha Malik</b><span>Partner, family law · Advocate High Court</span></div></div>
  <blockquote>“Tell me what you’re facing. I read every message myself.”</blockquote><span class="cnx-btn cn-dl">☏ Direct line 042 3500 0177</span>
  <div class="cn-fm">${f("Your name", "Sadia Rehman")}${f("Mobile", "0321 4455102")}${f("What happened, in a few lines", "Custody question after a divorce…", { ta: true })}<div class="cnx-f"><span class="cnx-l">Best time to call</span><div class="cnx-wrap">${chip("Morning")}${chip("Afternoon", true)}${chip("Evening")}</div></div><span class="cnx-btn cn-go">Send to Ayesha</span><p class="cnx-note">Only Ayesha reads this. Nothing is shared.</p></div></div>`,
  }),

  "sentence-form": () => ({
    css: `.cn03 { background: #141414; color: #f2efe8; padding: 34px 20px 30px; }
.cn03 .cnx-cap { color: #c8f169; } .cn03 .cn-s { margin-top: 20px; display: grid; gap: 16px; }
.cn03 .cn-w { font: 500 26px/1.1 "Bricolage Grotesque"; letter-spacing: -.02em; } .cn03 .cnx-i { background: transparent; color: #c8f169; border: 0; border-bottom: 2px solid rgba(242,239,232,.35); border-radius: 0; padding: 0 2px; font: 500 22px "Bricolage Grotesque"; }
.cn03 .cnx-i.pl { color: rgba(242,239,232,.35); } .cn03 .cnx-i.on { border-bottom-color: #c8f169; } .cn03 .cn-go { margin-top: 24px; background: #c8f169; color: #141414; } .cn03 .cnx-note { margin-top: 14px; }`,
    html: `<div class="ph cn03"><p class="cnx-cap">New project · Kaarkhana studio</p>
  <div class="cn-s"><div class="cnx-f"><span class="cn-w">Hi, I’m</span><span class="cnx-i">Hamza</span></div><div class="cnx-f"><span class="cn-w">I’d like help with</span><span class="cnx-i sel">a new identity</span></div><div class="cnx-f"><span class="cn-w">around</span><span class="cnx-i sel">Rs 5–10 lakh</span></div><div class="cnx-f"><span class="cn-w">Reach me at</span><span class="cnx-i pl on">your email</span></div></div>
  <span class="cnx-btn cn-go">Send →</span><p class="cnx-note">We reply within two working days. We only use this to reply.</p></div>`,
  }),

  // ---------------- say ----------------
  "big-email-statement": () => ({
    css: `.cn04 { background: #101010; color: #ecebe6; padding: 40px 20px 34px; }
.cn04 .cnx-cap { color: #8d8b85; } .cn04 .cn-a { margin-top: 26px; font: 800 13.4cqi/1 Archivo; font-stretch: 80%; letter-spacing: -.03em; }
.cn04 .cn-a span { display: block; } .cn04 .cn-b { margin-top: 26px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .cn04 .cnx-btn { border: 1px solid #ecebe6; font-size: 15px; } .cn04 .cnx-btn.s { background: #ecebe6; color: #101010; }
.cn04 .cn-p { margin-top: 20px; font-size: 15.5px; color: #c9c7c0; line-height: 1.5; } .cn04 .cn-ph { margin-top: 18px; border-color: rgba(236,235,230,.35); }`,
    html: `<div class="ph cn04"><p class="cnx-cap">Noor Architects · New work</p><p class="cn-a"><span>studio@</span><span>noorarchitects.pk</span></p>
  <div class="cn-b"><span class="cnx-btn s">Email us</span><span class="cnx-btn">Copy</span></div><p class="cn-p">Tell us the site, the brief and the timing. We reply within two working days.</p><span class="cnx-btn cn-ph">☏ 042 3500 0142</span></div>`,
  }),

  "channel-cards": () => ({
    css: `.cn05 { background: #f6f7f5; color: #16201b; padding: 34px 20px 30px; }
.cn05 h2 { font: 600 29px/1.06 "Instrument Sans"; letter-spacing: -.03em; } .cn05 .cn-s { margin-top: 8px; font-size: 15px; color: #0f7a4a; font-weight: 600; }
.cn05 .cn-l { margin-top: 22px; display: grid; gap: 14px; } .cn05 .cnx-btn { border: 1px solid #16201b; justify-content: flex-start; padding: 0 20px; } .cn05 .cnx-btn.wa { background: #0f7a4a; color: #fff; border-color: #0f7a4a; }
.cn05 .cnx-tap small { text-align: left; padding-left: 20px; }`,
    html: `<div class="ph cn05"><h2>Talk to Shifa Dental the way you like.</h2><p class="cn-s">WhatsApp gets the fastest reply</p>
  <div class="cn-l">${[["wa", `${WA} Chat on WhatsApp`, "0300 555 0142 · 9 am – 9 pm, every day"], ["", "☏ Call the clinic", "042 3500 0142 · 10 am – 8 pm, Mon–Sat"], ["", "✉ Write an email", "care@shifadental.pk · reply within a day"], ["", "⌂ Get directions", "14-C Gulberg III, opposite Hafeez Centre"]].map(([k, a, b]) => `<span class="cnx-tap"><span class="cnx-btn ${k}">${a}</span><small>${b}</small></span>`).join("")}</div></div>`,
  }),

  "department-split": () => ({
    css: `.cn06 { background: #fff; color: #121417; padding: 34px 20px 30px; }
.cn06 h2 { font: 600 32px/1 "Instrument Sans"; letter-spacing: -.035em; padding-bottom: 14px; border-bottom: 2px solid #121417; } .cn06 .cn-p { margin-top: 10px; font-size: 14px; color: #666b73; }
.cn06 li { padding: 18px 0; border-bottom: 1px solid #e3e5e8; display: grid; gap: 6px; } .cn06 li b { font-size: 20px; } .cn06 li p { font-size: 15px; color: #4f545b; }
.cn06 li .cnx-btn { margin-top: 6px; border: 1px solid #2848c9; color: #2848c9; min-height: 48px; font-size: 15px; }`,
    html: `<div class="ph cn06"><h2>Who to write to</h2><p class="cn-p">Every inbox is read by a person. Replies within a working day.</p>
  <ul>${[["Sales", "Plans, demos, invoices for teams", "sales@ledgerly.pk"], ["Support", "Account access, bugs, refunds", "help.ledgerly.pk"], ["Press", "Interviews, logos, founder photos", "press@ledgerly.pk"], ["Careers", "Open roles in Lahore and remote", "ledgerly.pk/careers"]].map(([a, b, c]) => `<li><b>${a}</b><p>${b}</p><span class="cnx-btn">${c}</span></li>`).join("")}</ul></div>`,
  }),

  "closing-band": () => ({
    css: `.cn07 { background: #0f4c45; color: #f1efe6; padding: 56px 20px 50px; }
.cn07 h2 { font: 400 40px/1.02 Fraunces; letter-spacing: -.03em; } .cn07 h2 em { color: #f2c58f; }
.cn07 .cnx-btn { margin-top: 28px; background: #f1efe6; color: #0f4c45; } .cn07 .cn-l { display: flex; justify-content: center; align-items: center; min-height: 44px; margin-top: 8px; text-decoration: underline; text-underline-offset: 4px; }
.cn07 .cn-n { margin-top: 16px; font-size: 14px; color: rgba(241,239,230,.72); text-align: center; }`,
    html: `<div class="ph cn07"><h2>Book a first visit <em>this week.</em></h2><span class="cnx-btn">Book a cleaning · Rs 4,000</span><span class="cn-l">or call 042 3500 0142</span><p class="cn-n">Next free: Tue 10:30 with Dr Sana</p></div>`,
  }),

  // ---------------- chat ----------------
  "whatsapp-first": () => ({
    css: `.cn08 { background: #f2f5ef; color: #142019; padding: 34px 20px 0; }
.cn08 h2 { margin-top: 10px; font: 600 34px/1.02 "Instrument Sans"; letter-spacing: -.035em; } .cn08 .cn-w { margin-top: 12px; font-size: 15.5px; color: #4b5a50; }
.cn08 .cn-go { margin-top: 22px; background: #1a8d4f; color: #fff; min-height: 56px; font-size: 17px; } .cn08 .cn-m { margin-top: 10px; background: #dcf8c6; padding: 12px 14px; border-radius: 4px 14px 14px 14px; font-size: 15px; }
.cn08 .cn-m small { display: block; font: 500 10px "JetBrains Mono"; letter-spacing: .05em; color: #557a5c; margin-top: 4px; } .cn08 .cn-n { margin-top: 14px; font: 500 20px "Instrument Sans"; text-align: center; }
.cn08 .cn-c { margin-top: 12px; border: 1px solid #142019; min-height: 48px; } .cn08 .cn-h { margin-top: 14px; font-size: 13.5px; color: #6a786e; text-align: center; } .cn08 .cnx-sticky { margin-top: 34px; }`,
    html: `<div class="ph cn08"><p class="cnx-cap" style="color:#1a8d4f">Smile Studio · DHA Lahore</p><h2>Message us on WhatsApp.</h2><p class="cn-w">Sana at the front desk replies 9 am – 9 pm, usually within 15 minutes.</p>
  <span class="cnx-btn cn-go">${WA} Chat on WhatsApp</span><p class="cn-m">Hi, I’d like to book a cleaning this week.<small>FILLED IN FOR YOU · YOU CAN EDIT IT</small></p><p class="cn-n">0300 555 0142</p><span class="cnx-btn cn-c">☏ Call 042 3500 0142</span><p class="cn-h">No QR code on phones: the button opens WhatsApp directly.</p>${sticky(`${WA}&nbsp; WhatsApp the clinic`, "#1a8d4f")}</div>`,
  }),

  "whatsapp-topics": () => ({
    css: `.cn09 { background: #fbf8f3; color: #1f1b16; padding: 34px 20px 30px; }
.cn09 h2 { font: 400 34px/1.04 Fraunces; letter-spacing: -.02em; } .cn09 .cn-s { margin-top: 8px; font-size: 15px; color: #6c6458; }
.cn09 .cnx-wrap { margin-top: 20px; } .cn09 .cnx-chip { background: #fff; min-height: 48px; } .cn09 .cnx-chip.on { background: #1f1b16; }
.cn09 .cn-b { margin: 20px 0 0 auto; max-width: 280px; background: #dcf8c6; border-radius: 12px 4px 12px 12px; padding: 12px 14px; font-size: 15px; } .cn09 .cn-b em { display: block; text-align: right; font-style: normal; font-size: 11px; color: #5d7a62; }
.cn09 .cn-go { margin-top: 16px; background: #1a8d4f; color: #fff; min-height: 56px; } .cn09 .cnx-note { margin-top: 12px; text-align: center; }`,
    html: `<div class="ph cn09"><h2>What can we help with?</h2><p class="cn-s">Pick a topic; WhatsApp opens with your question typed.</p>
  <div class="cnx-wrap">${chip("Book a cleaning")}${chip("Price of braces", true)}${chip("Insurance panels")}${chip("Tooth pain today")}${chip("Kids’ check-up")}${chip("Something else")}</div>
  <p class="cn-b">Hi, I’d like to ask about the price of braces for my daughter (14).<em>Ready to send</em></p><span class="cnx-btn cn-go">${WA} Chat on WhatsApp</span><p class="cnx-note">Replies 9 am – 9 pm · 0300 555 0142</p></div>`,
  }),

  // ---------------- book ----------------
  "slot-picker": () => ({
    css: `.cn10 { --cn-acc: #0d6e8a; background: #fff; color: #13202a; padding: 30px 20px 0; }
.cn10 h2 { font: 600 30px/1 "Instrument Sans"; letter-spacing: -.03em; } .cn10 .cn-h { margin-top: 8px; font-size: 13.5px; color: #5a6a75; }
.cn10 .cn-n { margin: 24px 0 10px; font: 500 11px "JetBrains Mono"; letter-spacing: .08em; color: #5a6a75; }
.cn10 .cn-sv { display: grid; gap: 8px; } .cn10 .cn-sv span { min-height: 56px; border: 1px solid #d7dfe4; border-radius: 12px; display: grid; grid-template-columns: 22px 1fr auto; gap: 12px; align-items: center; padding: 0 14px; font-size: 15.5px; }
.cn10 .cn-sv i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #9fb0bb; } .cn10 .cn-sv .on { border-color: #0d6e8a; background: #f0f8fa; } .cn10 .cn-sv .on i { border: 6px solid #0d6e8a; } .cn10 .cn-sv small { display: block; font-size: 12.5px; color: #6d7c86; } .cn10 .cn-sv em { font-style: normal; font-weight: 600; font-size: 14.5px; }
.cn10 .cnx-times { margin-top: 12px; } .cn10 .cn-fm { display: grid; gap: 12px; }`,
    html: `<div class="ph cn10"><h2>Book a visit</h2><p class="cn-h">Mon–Sat 10–8 · free cancellation until 24h before</p>
  <p class="cn-n">1 · SERVICE</p><div class="cn-sv">${[["Cleaning and polish", "45 min", "Rs 4,000", 1], ["Filling", "60 min", "Rs 6,500"], ["Braces consultation", "30 min", "Rs 2,000"]].map(([a, b, c, on]) => `<span class="${on ? "on" : ""}"><i></i><b>${a}<small>${b}</small></b><em>${c}</em></span>`).join("")}</div>
  <p class="cn-n">2 · DAY AND TIME</p>${days([["Mon", 13], ["Tue", 14], ["Wed", 15], ["Thu", 16], ["Fri", 17], ["Sat", 18], ["Mon", 20]], 1)}${times(["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "15:00", "15:30", "16:00"], "10:30", ["11:30", "12:00"])}
  <p class="cn-n">3 · YOUR DETAILS</p><div class="cn-fm">${f("Name", "Bilal Ahmed")}${f("Mobile", "0300 1234567", { hint: "for the reminder" })}</div>${sticky("Book Tue 14 Oct, 10:30", "#0d6e8a")}</div>`,
  }),

  "provider-first": () => ({
    css: `.cn11 { --cn-acc: #1d4e89; background: #f7f6f2; color: #1a1d22; padding: 30px 20px 0; }
.cn11 h2 { font: 500 30px/1 Fraunces; letter-spacing: -.02em; } .cn11 .cnx-wrap { margin-top: 16px; } .cn11 .cnx-chip.on { background: #1d4e89; border-color: #1d4e89; }
.cn11 .cn-c { margin-top: 14px; background: #fff; border: 1px solid #e6e4dd; border-radius: 16px; padding: 16px; } .cn11 .cn-t { display: flex; gap: 14px; align-items: center; }
.cn11 .cn-t b { display: block; font-size: 17.5px; } .cn11 .cn-t span { font-size: 14px; color: #1d4e89; font-weight: 600; } .cn11 .cn-t small { display: block; font-size: 12.5px; color: #7a7d84; }
.cn11 .cn-ini { width: 72px; height: 72px; border-radius: 50%; background: #e3e9f2; color: #1d4e89; display: grid; place-items: center; font-weight: 600; font-size: 22px; flex: none; }
.cn11 .cnx-times { margin-top: 14px; } .cn11 .cnx-times span { font-size: 14px; } .cn11 .cn-m { display: flex; align-items: center; min-height: 44px; font-size: 14.5px; font-weight: 600; color: #1d4e89; }`,
    html: `<div class="ph cn11"><h2>Book with a specialist</h2><div class="cnx-wrap">${chip("All", true)}${chip("Orthodontics")}${chip("Implants")}${chip("Children")}</div>
  ${[["drSara", "Dr Sana Rafiq", "Orthodontist", "PMDC 00000-D · Rs 3,000 · Urdu, English", ["Today 5:30", "Tue 10:00", "Tue 11:30"], 1], ["drImran", "Dr Omar Farooq", "Implants and surgery", "PMDC 00000-D · Rs 3,500 · Urdu, Punjabi", ["Wed 4:00", "Thu 10:30", "Thu 12:00"]], ["", "Dr Saira Naqvi", "Children’s dentist", "PMDC 00000-D · Rs 2,500 · Urdu, English", ["Tue 3:00", "Tue 3:30", "Fri 11:00"]]].map(([k, n, s, c, sl, on]) => `<div class="cn-c"><div class="cn-t">${k ? cface(k, 72) : `<span class="cn-ini">SN</span>`}<div><b>${n}</b><span>${s}</span><small>${c}</small></div></div>${times(sl, on ? "Tue 10:00" : "")}<span class="cn-m">More times →</span></div>`).join("")}
  ${sticky("Book Dr Sana, Tue 10:00", "#1d4e89")}</div>`,
  }),

  "book-a-call": () => ({
    css: `.cn12 { --cn-acc: #5146d8; background: #fff; color: #15171c; padding: 30px 20px 0; }
.cn12 .cn-h { display: flex; gap: 14px; align-items: center; } .cn12 .cn-h b { display: block; font-size: 18px; } .cn12 .cn-h span { font-size: 13.5px; color: #6b7080; }
.cn12 h2 { margin-top: 18px; font: 600 26px/1.1 "Instrument Sans"; letter-spacing: -.025em; } .cn12 ul { margin-top: 12px; display: grid; gap: 6px; font-size: 15px; } .cn12 li::before { content: "→ "; color: #5146d8; }
.cn12 .cn-z { margin: 20px 0 12px; } .cn12 .cnx-times { margin-top: 12px; } .cn12 .cn-fm { margin-top: 18px; display: grid; gap: 12px; }`,
    html: `<div class="ph cn12"><div class="cn-h">${cface("nadia", 56)}<div><b>Nadia Karim</b><span>Product lead · 30 min · Google Meet</span></div></div>
  <h2>Book a 30-minute walkthrough of Ledgerly</h2><ul><li>Your chart of accounts</li><li>Payroll and EOBI</li><li>Moving from spreadsheets</li></ul>
  <div class="cn-z">${f("Time zone", "Asia/Karachi (PKT)", { sel: true })}</div>${days([["Wed", 14], ["Thu", 15], ["Fri", 16], ["Sat", 17], ["Mon", 20], ["Tue", 21]], 2)}${times(["11:00", "12:30", "3:30", "4:00", "5:30"], "3:30")}
  <div class="cn-fm">${f("Name", "Hamza Ali")}${f("Work email", "hamza@daftar.pk")}</div>${sticky("Confirm Fri 16 Oct, 3:30 pm", "#5146d8")}</div>`,
  }),

  // ---------------- reserve ----------------
  "table-reservation": () => ({
    css: `.cn13 { --cn-acc: #e0a96d; background: #1a1410; color: #f3e9dc; padding: 0 20px; }
.cn13 .cn-ph { margin: 0 -20px; height: 210px; } .cn13 h2 { margin-top: 24px; font: 400 32px/1.04 Fraunces; letter-spacing: -.02em; } .cn13 h2 em { color: #e0a96d; } .cn13 .cn-s { margin-top: 8px; font-size: 14px; color: #bfae98; }
.cn13 .cn-g { margin-top: 18px; } .cn13 .cn-g > span { display: block; margin-bottom: 8px; font: 500 11px "JetBrains Mono"; letter-spacing: .08em; color: #bfae98; }
.cn13 .cnx-chip { color: #f3e9dc; border-color: rgba(243,233,220,.28); min-width: 48px; } .cn13 .cnx-chip.on { background: #e0a96d; color: #1a1410; border-color: #e0a96d; font-weight: 600; }
.cn13 .cn-fm { margin-top: 18px; display: grid; gap: 12px; } .cn13 .cnx-l { color: #bfae98; font-weight: 500; } .cn13 .cnx-i { background: transparent; color: #f3e9dc; border-color: rgba(243,233,220,.3); }
.cn13 .cn-b { margin-top: 14px; font-size: 14px; color: #bfae98; } .cn13 .cn-c { margin-top: 10px; border: 1px solid rgba(243,233,220,.35); min-height: 48px; font-size: 15px; }
.cn13 .cnx-sticky { background: linear-gradient(rgba(26,20,16,0), #1a1410 30%); }`,
    html: `<div class="ph cn13"><div class="cn-ph">${img("dining", "cnx-cover", 800, "The dining room at Nihari House")}</div><h2>An evening <em>worth planning for.</em></h2><p class="cn-s">Dinner 7 – 11 pm · Tuesday closed</p>
  <div class="cn-g"><span>GUESTS</span><div class="cnx-wrap">${["1", "2", "3", "4", "5", "6", "7", "8"].map((g) => chip(g, g === "4")).join("")}</div></div>
  <div class="cn-g"><span>DAY</span><div class="cnx-wrap">${chip("Today")}${chip("Tomorrow", true)}${chip("Pick a date")}</div></div>
  <div class="cn-g"><span>TIME</span><div class="cnx-wrap">${chip("7:00")}${chip("7:30", false, "x")}${chip("8:00", true)}${chip("8:30")}${chip("9:15")}</div></div>
  <div class="cn-fm">${f("Name", "Ali Raza")}${f("Mobile", "0333 2211009")}</div><p class="cn-b">We hold the table 15 minutes. No deposit.</p><span class="cnx-btn cn-c">9 or more? Call 042 3500 0188</span>
  ${sticky("Reserve for 4 · tomorrow 8:00", "#e0a96d", "#1a1410")}</div>`,
  }),

  "availability-bar": () => ({
    css: `.cn14 { background: #fff; color: #14212a; padding: 0 20px; }
.cn14 .cn-hero { position: relative; margin: 0 -20px; height: 460px; color: #fff; } .cn14 .cn-hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,20,25,.05), rgba(10,20,25,.7)); }
.cn14 .cn-t { position: absolute; left: 20px; right: 20px; bottom: 26px; z-index: 1; } .cn14 h2 { margin-top: 10px; font: 400 40px/.98 "Bodoni Moda"; letter-spacing: -.02em; } .cn14 h2 em { font-style: italic; } .cn14 .cn-p { margin-top: 10px; font-size: 15px; }
.cn14 .cn-sh { margin: 22px 0 0; border: 1px solid #e2e6e9; border-radius: 18px 18px 0 0; padding: 18px 16px 4px; box-shadow: 0 -10px 30px -20px rgba(0,0,0,.3); }
.cn14 .cn-gr { width: 40px; height: 4px; border-radius: 4px; background: #d6dbdf; margin: 0 auto 14px; } .cn14 .cn-sh b { font-size: 17px; } .cn14 .cn-fm { margin-top: 14px; display: grid; gap: 12px; }
.cn14 .cn-st { display: flex; justify-content: space-between; align-items: center; min-height: 52px; border-bottom: 1px solid #edf0f2; font-size: 15.5px; } .cn14 .cn-st div { display: flex; gap: 12px; align-items: center; font-weight: 600; }
.cn14 .cn-st i { font-style: normal; width: 44px; height: 44px; border-radius: 50%; border: 1px solid #c9d0d5; display: grid; place-items: center; font-size: 20px; }`,
    html: `<div class="ph cn14"><div class="cn-hero">${img("villaPool", "cnx-cover", 800, "The pool deck at Darya Beach House")}<div class="cn-t"><p class="cnx-cap">Darya Beach House · Gwadar</p><h2>Wake up to <em>the sea.</em></h2><p class="cn-p">Rooms from Rs 18,500 a night, breakfast included</p></div></div>
  <div class="cn-sh"><div class="cn-gr"></div><b>Check availability</b><div class="cn-fm">${f("Check in", "Fri 17 Oct")}${f("Check out", "Sun 19 Oct")}</div><div class="cn-st"><span>Adults</span><div><i>−</i>2<i>+</i></div></div><div class="cn-st"><span>Children</span><div><i>−</i>1<i>+</i></div></div></div>
  ${sticky("Check availability · 2 nights", "#b5652f")}</div>`,
  }),

  "private-hire-enquiry": () => ({
    css: `.cn15 { background: #f4efe7; color: #2a2119; padding: 30px 20px 30px; }
.cn15 h2 { font: 400 32px/1.02 Fraunces; letter-spacing: -.02em; } .cn15 .cn-p { margin-top: 8px; font-size: 14.5px; color: #75685a; }
.cn15 .cn-ph { margin-top: 18px; aspect-ratio: 4 / 3; border-radius: 6px; overflow: hidden; } .cn15 dl { margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.cn15 dt { font: 500 10.5px "JetBrains Mono"; letter-spacing: .08em; color: #8a7c6c; } .cn15 dd { font: 500 17px "Instrument Sans"; }
.cn15 .cn-fm { margin-top: 22px; display: grid; gap: 14px; } .cn15 .cn-go { background: #6b2f1e; color: #fff; }`,
    html: `<div class="ph cn15"><h2>Private dining for 12 to 40</h2><p class="cn-p">The upstairs room at Nihari House.</p><div class="cn-ph">${img("dinner", "cnx-cover", 700, "The upstairs room set for a long-table dinner")}</div>
  <dl><div><dt>SEATED</dt><dd>40</dd></div><div><dt>STANDING</dt><dd>60</dd></div><div><dt>SET MENUS</dt><dd>from Rs 6,500</dd></div><div><dt>EXTRAS</dt><dd>Screen, mic</dd></div></dl>
  <div class="cn-fm">${f("Occasion", "Office dinner", { sel: true })}${f("Guests", "24")}${f("Preferred date", "Fri 24 Oct")}${f("Budget per head", "Rs 6,500 – 8,000", { sel: true })}${f("Mobile", "0302 7788120")}<span class="cnx-btn cn-go">Send enquiry</span><p class="cnx-note">We WhatsApp menus and free dates within a day.</p></div></div>`,
  }),

  // ---------------- enquire ----------------
  "listing-enquiry": () => ({
    css: `.cn16 { background: #f5f4f0; color: #191c1f; padding: 30px 20px 0; }
.cn16 h2 { font: 600 28px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .cn16 .cn-li { margin-top: 16px; background: #fff; border: 1px solid #e2e1db; border-radius: 14px; overflow: hidden; }
.cn16 .cn-li .t { aspect-ratio: 16 / 9; } .cn16 .cn-li div { padding: 14px 16px; } .cn16 .cn-li b { display: block; font-size: 17px; } .cn16 .cn-li .pr { font: 600 24px "Instrument Sans"; margin-top: 4px; }
.cn16 .cn-li small { display: block; font-size: 13.5px; color: #60656b; margin-top: 4px; } .cn16 .cn-li .rf { font: 500 11.5px "JetBrains Mono"; color: #60656b; }
.cn16 .cn-b { margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .cn16 .cn-b .wa { background: #1a8d4f; color: #fff; } .cn16 .cn-b .cl { border: 1px solid #191c1f; }
.cn16 .cn-ag { margin-top: 12px; display: flex; gap: 10px; align-items: center; font-size: 14px; color: #60656b; } .cn16 .cn-or { margin: 22px 0 12px; font: 500 11px "JetBrains Mono"; letter-spacing: .08em; color: #60656b; }
.cn16 .cn-fm { display: grid; gap: 12px; } .cn16 .cn-go { background: #0b5cad; color: #fff; }
.cn16 .cn-bar { position: sticky; bottom: 0; z-index: 5; margin: 22px -20px 0; background: #fff; border-top: 1px solid #e2e1db; padding: 8px 20px calc(8px + env(safe-area-inset-bottom)); display: grid; grid-template-columns: 1fr auto auto; gap: 8px; align-items: center; min-height: 64px; }
.cn16 .cn-bar b { font-size: 16px; } .cn16 .cn-bar small { display: block; font-size: 11.5px; color: #60656b; } .cn16 .cn-bar span { height: 48px; padding: 0 14px; border-radius: 12px; display: grid; place-items: center; font-weight: 700; font-size: 14.5px; }`,
    html: `<div class="ph cn16"><h2>Interested in this house?</h2><div class="cn-li"><div class="t" style="padding:0">${img("house", "cnx-cover", 700, "Front of the 10 marla house in DHA Phase 6")}</div><div><b>10 marla house, DHA Phase 6</b><p class="pr">PKR 4.2 crore</p><small>5 beds · 6 baths · 2,250 sq ft</small><small class="rf">REF DHA-6-114 · AVAILABLE</small></div></div>
  <div class="cn-b"><span class="cnx-btn wa">${WA} WhatsApp</span><span class="cnx-btn cl">☏ Call</span></div><p class="cn-ag">${cface("bilal", 36)}Bilal Ahmed, agent · the message names DHA-6-114</p>
  <p class="cn-or">OR SEND AN ENQUIRY</p><div class="cn-fm">${f("Name", "Usman Tariq")}${f("Mobile", "0300 9988776")}${f("Message", "Is DHA-6-114 still available? I’d like to see it this week.", { ta: true })}<span class="cnx-btn cn-go">Send enquiry</span></div>
  <div class="cn-bar"><div><b>PKR 4.2 crore</b><small>DHA-6-114</small></div><span style="background:#1a8d4f;color:#fff">WhatsApp</span><span style="border:1px solid #191c1f">Call</span></div></div>`,
  }),

  "viewing-slots": () => ({
    css: `.cn17 { --cn-acc: #c8102e; background: #f1f2f4; color: #15181d; padding: 30px 20px 0; }
.cn17 h2 { font: 700 32px/1 Archivo; font-stretch: 88%; text-transform: uppercase; } .cn17 .cn-it { margin-top: 16px; display: grid; grid-template-columns: 110px 1fr; gap: 12px; align-items: center; background: #fff; border-radius: 12px; padding: 8px; }
.cn17 .cn-it .t { height: 76px; border-radius: 8px; overflow: hidden; } .cn17 .cn-it b { display: block; font-size: 15px; line-height: 1.25; } .cn17 .cn-it span { font-size: 15px; font-weight: 700; }
.cn17 .cn-n { margin: 20px 0 10px; font: 500 11px "JetBrains Mono"; letter-spacing: .08em; color: #5e636b; } .cn17 .cnx-times { margin-top: 10px; }
.cn17 .cn-fm { margin-top: 18px; display: grid; gap: 12px; } .cn17 .cn-ck { display: flex; gap: 10px; align-items: center; min-height: 44px; font-size: 14.5px; } .cn17 .cn-ck i { width: 22px; height: 22px; border-radius: 4px; background: #c8102e; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 13px; flex: none; }
.cn17 .cn-mt { margin-top: 10px; font-size: 13.5px; color: #5e636b; } .cn17 .cnx-sticky { background: linear-gradient(rgba(241,242,244,0), #f1f2f4 30%); }`,
    html: `<div class="ph cn17"><h2>See it in person</h2><div class="cn-it"><span class="t">${img("camry", "cnx-cover", 300, "Grey Toyota Camry")}</span><div><b>Toyota Camry 2.5, 2021, pre-owned</b><span>PKR 1.75 crore</span></div></div>
  <p class="cn-n">DAY</p>${days([["Thu", 16], ["Fri", 17], ["Sat", 18], ["Mon", 20], ["Tue", 21]], 2)}<p class="cn-n">TEST DRIVE TIMES · 30 MIN</p>${times(["10:00", "11:00", "12:00", "15:00", "16:00", "17:00"], "11:00", ["12:00"])}
  <div class="cn-fm">${f("Name", "Fatima Zahid")}${f("Mobile", "0345 1122334")}<span class="cn-ck"><i>✓</i>I have a valid driving licence</span></div><p class="cn-mt">Usman meets you at the front desk. Parking behind the Gulberg showroom.</p>${sticky("Book Sat 18 Oct, 11:00", "#15181d")}</div>`,
  }),

  "project-brief-steps": () => ({
    css: `.cn18 { background: #16130f; color: #f2ede4; padding: 30px 20px 0; min-height: 760px; display: flex; flex-direction: column; }
.cn18 h2 { font: 500 30px/1.04 "Bricolage Grotesque"; letter-spacing: -.03em; } .cn18 .cn-p { margin-top: 8px; font-size: 14.5px; color: #b9b0a2; }
.cn18 .cn-pg { margin-top: 24px; display: flex; justify-content: space-between; font: 500 11px "JetBrains Mono"; letter-spacing: .08em; color: #b9b0a2; } .cn18 .cn-bar { margin-top: 10px; height: 4px; border-radius: 4px; background: #3a342b; } .cn18 .cn-bar i { display: block; width: 50%; height: 100%; border-radius: 4px; background: #ff6b3d; }
.cn18 h3 { margin-top: 24px; font: 500 24px/1.15 "Bricolage Grotesque"; } .cn18 .cn-o { margin-top: 16px; display: grid; gap: 10px; }
.cn18 .cn-o span { min-height: 56px; border: 1px solid #4a433a; border-radius: 14px; display: flex; align-items: center; gap: 14px; padding: 0 16px; font-size: 16px; } .cn18 .cn-o i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #8a8174; flex: none; }
.cn18 .cn-o .on { border-color: #ff6b3d; background: rgba(255,107,61,.08); } .cn18 .cn-o .on i { border: 6px solid #ff6b3d; }
.cn18 .cn-e { margin-top: 16px; font-size: 13.5px; color: #b9b0a2; } .cn18 .cn-nv { margin-top: auto; position: sticky; bottom: 0; display: grid; grid-template-columns: auto 1fr; gap: 12px; align-items: center; padding: 14px 0 calc(14px + env(safe-area-inset-bottom)); background: #16130f; border-top: 1px solid #2c2720; }
.cn18 .cn-nv span:first-child { min-height: 44px; display: grid; place-items: center; padding: 0 10px; color: #b9b0a2; } .cn18 .cn-nv .cnx-btn { background: #ff6b3d; color: #16130f; }`,
    html: `<div class="ph cn18"><h2>Tell us about your project.</h2><p class="cn-p">Four short questions, about two minutes.</p><div class="cn-pg"><span>2 OF 4 · BUDGET</span><span>50%</span></div><div class="cn-bar"><i></i></div>
  <h3>What budget are you working with?</h3><div class="cn-o"><span><i></i>Under Rs 5 lakh</span><span class="on"><i></i>Rs 5 – 15 lakh</span><span><i></i>Rs 15 – 40 lakh</span><span><i></i>Not sure yet</span></div><p class="cn-e">Rather write? hello@kaarkhana.studio</p>
  <div class="cn-nv"><span>← Back</span><span class="cnx-btn">Next: timing →</span></div></div>`,
  }),

  // ---------------- visit ----------------
  "visit-block": () => ({
    css: `.cn19 { background: #f6f1e8; color: #2b241c; padding: 30px 20px 30px; }
.cn19 .cn-op { display: inline-flex; gap: 8px; align-items: center; font-weight: 600; color: #2f6b3a; font-size: 14.5px; } .cn19 .cn-op::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: #2f8a45; }
.cn19 h2 { margin-top: 8px; font: 400 34px/1 Fraunces; letter-spacing: -.02em; } .cn19 address { margin-top: 10px; font-size: 16.5px; line-height: 1.4; } .cn19 address em { display: block; font-size: 14px; color: #7a6c59; font-style: italic; }
.cn19 .cn-b { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .cn19 .cn-b .d { background: #2b241c; color: #fff; } .cn19 .cn-b .c { border: 1px solid #2b241c; }
.cn19 .cn-map { position: relative; display: block; margin-top: 18px; height: 200px; border-radius: 12px; overflow: hidden; background: #ece4d6; color: #5b4f40; } .cn19 .cn-map svg { width: 100%; height: 100%; }
.cn19 .cnx-pin { background: #b8452c; left: 52%; top: 50%; } .cn19 .cn-om { position: absolute; right: 10px; bottom: 10px; min-height: 44px; padding: 0 14px; border-radius: 99px; background: #2b241c; color: #fff; display: flex; align-items: center; font-weight: 600; font-size: 14px; }
.cn19 table { margin-top: 18px; width: 100%; border-collapse: collapse; font-size: 15px; } .cn19 td { padding: 8px 0; border-bottom: 1px solid rgba(43,36,28,.12); } .cn19 td + td { text-align: right; } .cn19 tr.t td { font-weight: 700; }
.cn19 .cn-pk { margin-top: 12px; font-size: 14px; color: #7a6c59; } .cn19 .cn-en { margin-top: 16px; aspect-ratio: 4 / 3; border-radius: 8px; overflow: hidden; }`,
    html: `<div class="ph cn19"><span class="cn-op">Open now · until 1 am</span><h2>Come by.</h2><address>14 Main Boulevard, Gulberg III, Lahore<em>Opposite the petrol pump</em></address>
  <div class="cn-b"><span class="cnx-btn d">Directions</span><span class="cnx-btn c">☏ Call</span></div>
  <a class="cn-map" aria-label="Map: Kapra Café, Main Boulevard Gulberg. Opens in Maps">${STREETS}<span class="cnx-pin"><b>K</b></span><span class="cn-om">Open in Maps ↗</span></a>
  <table><tbody><tr class="t"><td>Friday (today)</td><td>8 am – 1 am</td></tr><tr><td>Mon – Thu</td><td>8 am – 11 pm</td></tr><tr><td>Sat – Sun</td><td>9 am – 1 am</td></tr></tbody></table><p class="cn-pk">Street parking; valet after 7 pm.</p>
  <div class="cn-en">${img("terrace", "cnx-cover", 700, "The café entrance and terrace")}</div></div>`,
  }),

  "branch-list": () => ({
    css: `.cn20 { background: #0e0f10; color: #eef0ec; padding: 30px 20px 30px; }
.cn20 h2 { font: 800 34px/.95 Archivo; font-stretch: 85%; text-transform: uppercase; } .cn20 h2 span { color: #d4ff3a; display: block; }
.cn20 .cn-f { margin: 18px -20px 0; padding: 0 20px; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; } .cn20 .cn-f::-webkit-scrollbar { display: none; }
.cn20 .cnx-chip { color: #eef0ec; border-color: rgba(238,240,236,.25); } .cn20 .cnx-chip.on { background: #d4ff3a; color: #0e0f10; border-color: #d4ff3a; }
.cn20 .cn-tg { margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; border: 1px solid rgba(238,240,236,.25); border-radius: 12px; overflow: hidden; } .cn20 .cn-tg span { min-height: 48px; display: grid; place-items: center; font-weight: 600; } .cn20 .cn-tg .on { background: #eef0ec; color: #0e0f10; }
.cn20 li { padding: 16px 0; border-bottom: 1px solid rgba(238,240,236,.12); } .cn20 li b { font-size: 18px; } .cn20 li i { font: 600 12px "JetBrains Mono"; font-style: normal; color: #9aa09a; margin-right: 8px; } .cn20 li small { display: block; color: #9aa09a; font-size: 13.5px; margin-top: 2px; }
.cn20 li .o { color: #a9e05a; } .cn20 li .c { color: #e7a35a; } .cn20 li .bt { margin-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .cn20 li .bt span { min-height: 48px; border-radius: 99px; border: 1px solid rgba(238,240,236,.3); display: grid; place-items: center; font-weight: 600; font-size: 14.5px; }`,
    html: `<div class="ph cn20"><h2>Find your club <span>6 in 2 cities</span></h2><div class="cn-f">${chip("All")}${chip("Lahore", true)}${chip("Karachi")}${chip("◎ Near me")}</div>
  <div class="cn-tg"><span class="on">List</span><span>Map</span></div>
  <ul>${[["01", "Gulberg", "Main Boulevard, near MM Alam Road", "Open now · 6 am – 11 pm", "o"], ["02", "DHA Phase 5", "Commercial Broadway", "Open now · closes 10 pm", "o"], ["03", "Johar Town", "Block G1, above the bank", "Closes in 40 min", "c"], ["04", "Bahria Town", "Sector C, Talha Block", "Open now · 24 hours", "o"]].map(([n, a, b, s, k]) => `<li><b><i>${n}</i>${a}</b><small>${b}</small><small class="${k}">${s}</small><div class="bt"><span>☏ Call</span><span>Directions</span></div></li>`).join("")}</ul></div>`,
  }),

  "offices-clocks": () => ({
    css: `.cn21 { background: #12100e; color: #efe9df; padding: 34px 20px 30px; }
.cn21 .cnx-cap { color: #9b9184; } .cn21 .cn-o { padding: 22px 0; border-bottom: 1px solid rgba(239,233,223,.14); }
.cn21 .cn-t { display: flex; justify-content: space-between; align-items: baseline; } .cn21 h3 { font: 400 46px/.95 "Bodoni Moda"; letter-spacing: -.03em; } .cn21 h3.on { color: #e8b04b; }
.cn21 .cn-t span { font: 500 15px "JetBrains Mono"; } .cn21 .cn-t small { display: block; text-align: right; font-size: 11px; color: #9b9184; }
.cn21 address { margin-top: 10px; font-size: 15px; color: #cfc6b8; line-height: 1.45; } .cn21 .cn-b { margin-top: 12px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.cn21 .cn-b span { min-height: 48px; border-radius: 99px; border: 1px solid rgba(239,233,223,.35); display: grid; place-items: center; font-weight: 600; font-size: 14.5px; }`,
    html: `<div class="ph cn21"><p class="cnx-cap">Noor Architects · Studios</p>
  ${[["Lahore", "16:42", "PKT", "12 Main Boulevard, Gulberg III", 1], ["Dubai", "15:42", "GST", "Office 1402, Bay Square 7, Business Bay"], ["London", "11:42", "BST", "2 Rivington Street, Shoreditch"]].map(([c, t, z, a, on]) => `<div class="cn-o"><div class="cn-t"><h3 class="${on ? "on" : ""}">${c}</h3><span>${t}<small>${z}</small></span></div><address>${a}</address><div class="cn-b"><span>✉ Email</span><span>Directions</span></div></div>`).join("")}</div>`,
  }),

  // ---------------- commit ----------------
  "rsvp-card": () => ({
    css: `.cn22 { background: #3b1d22; padding: 0 14px 24px; }
.cn22 .cn-ph { margin: 0 -14px; height: 260px; } .cn22 .cn-c { position: relative; margin-top: -60px; background: #fbf6ee; color: #3b1d22; border-radius: 4px; padding: 28px 20px 24px; text-align: center; outline: 1px solid rgba(59,29,34,.2); outline-offset: -8px; }
.cn22 .cn-k { font: 500 11px "JetBrains Mono"; letter-spacing: .14em; color: #9a6a5c; } .cn22 h2 { margin-top: 6px; font: 400 15cqi/1.05 "Pinyon Script"; } .cn22 .cn-w { margin-top: 6px; font: italic 400 17px Fraunces; }
.cn22 .cn-v { margin-top: 8px; font-size: 14.5px; color: #6b4b45; } .cn22 .cn-mp { display: inline-flex; align-items: center; min-height: 44px; text-decoration: underline; text-underline-offset: 4px; font-weight: 600; }
.cn22 .cn-ch { margin-top: 12px; display: grid; gap: 8px; } .cn22 .cn-ch span { min-height: 56px; border-radius: 6px; border: 1px solid rgba(59,29,34,.35); display: grid; place-items: center; font-weight: 500; } .cn22 .cn-ch .on { background: #3b1d22; color: #fbf6ee; }
.cn22 .cn-fm { margin-top: 14px; display: grid; gap: 12px; text-align: left; } .cn22 .cn-st { display: flex; justify-content: space-between; align-items: center; min-height: 52px; border: 1px solid rgba(0,0,0,.22); border-radius: 10px; padding: 0 4px; background: #fff; font-size: 17px; }
.cn22 .cn-st i { font-style: normal; width: 44px; height: 44px; border-radius: 8px; background: #f1e9de; display: grid; place-items: center; } .cn22 .cn-go { margin-top: 14px; background: #7d2b35; color: #fff; } .cn22 .cn-by { margin-top: 10px; font-size: 13px; color: #9a6a5c; }`,
    html: `<div class="ph cn22"><div class="cn-ph">${img("wedding", "cnx-cover", 800, "Hira and Zain")}</div><div class="cn-c"><p class="cn-k">THE WALIMA OF</p><h2>Hira &amp; Zain</h2><p class="cn-w">Sat 14 November 2026 · 8 pm</p><p class="cn-v">Pearl Continental, Lahore · Dress: formal</p><span class="cn-mp">Open in Maps ↗</span>
  <div class="cn-ch"><span class="on">Joyfully attending</span><span>Regretfully declining</span></div><div class="cn-fm"><div class="cnx-f"><span class="cnx-l">Guests</span><span class="cn-st"><i>−</i>2<i>+</i></span></div>${f("Dietary needs", "One vegetarian", { hint: "optional" })}</div>
  <span class="cnx-btn cn-go">Send RSVP</span><p class="cn-by">Kindly reply by 1 November</p></div></div>`,
  }),

  "donation-form": () => ({
    css: `.cn23 { background: #f4f0e6; color: #1f2a22; padding: 0 20px; }
.cn23 .cn-ph { margin: 0 -20px; aspect-ratio: 16 / 9; } .cn23 h2 { margin-top: 22px; font: 400 30px/1.04 Fraunces; letter-spacing: -.02em; } .cn23 .cn-p { margin-top: 8px; font-size: 14.5px; color: #5f6b61; }
.cn23 .cn-tg { margin-top: 18px; display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 12px; background: #e6e9e1; } .cn23 .cn-tg span { min-height: 48px; display: grid; place-items: center; border-radius: 9px; font-weight: 600; } .cn23 .cn-tg .on { background: #fff; }
.cn23 .cn-am { margin-top: 12px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .cn23 .cn-am span { min-height: 56px; background: #fff; border: 1px solid #cfd6cc; border-radius: 12px; padding: 10px 12px; font: 600 17px "Instrument Sans"; }
.cn23 .cn-am small { display: block; font-size: 12px; font-weight: 400; color: #5f6b61; } .cn23 .cn-am .on { border: 2px solid #23633a; background: #eef6ef; }
.cn23 .cn-fm { margin-top: 14px; display: grid; gap: 12px; } .cn23 .cn-z { display: flex; gap: 10px; align-items: center; min-height: 44px; font-size: 15px; } .cn23 .cn-z i { width: 22px; height: 22px; border-radius: 4px; background: #23633a; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 13px; }
.cn23 .cn-pm { display: grid; gap: 8px; } .cn23 .cn-pm span { min-height: 56px; border: 1px solid #cfd6cc; border-radius: 12px; background: #fff; display: flex; align-items: center; gap: 12px; padding: 0 14px; font-weight: 600; } .cn23 .cn-pm i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #9aa59c; } .cn23 .cn-pm .on { border: 2px solid #23633a; } .cn23 .cn-pm .on i { border: 6px solid #23633a; }
.cn23 .cnx-sticky { background: linear-gradient(rgba(244,240,230,0), #f4f0e6 30%); } .cn23 .cn-c { margin-top: 8px; font-size: 12.5px; color: #5f6b61; text-align: center; }`,
    html: `<div class="ph cn23"><div class="cn-ph">${img("classroom", "cnx-cover", 800, "A teacher at the whiteboard and pupils at shared desks (stand-in photo)")}</div><h2>Give a month of school meals.</h2><p class="cn-p">92% of every rupee reaches one of 14 schools in Lahore.</p>
  <div class="cn-tg"><span>Once</span><span class="on">Monthly</span></div>
  <div class="cn-am">${[["Rs 1,000", "10 meals"], ["Rs 2,500", "a child’s lunches, a month", 1], ["Rs 5,000", "two children, a month"], ["Rs 12,000", "a term for one child"], ["Rs 25,000", "a class for a week"], ["Other", "any amount"]].map(([a, b, on]) => `<span class="${on ? "on" : ""}">${a}<small>${b}</small></span>`).join("")}</div>
  <div class="cn-fm"><span class="cn-z"><i>✓</i>Count as zakat</span>${f("Name", "Kamran Shah")}${f("Email or mobile", "for your receipt", { ph: true })}<div class="cn-pm"><span class="on"><i></i>JazzCash</span><span><i></i>Easypaisa</span><span><i></i>Bank transfer</span></div></div>
  ${sticky("Give Rs 2,500 monthly", "#23633a")}<p class="cn-c">Cancel any time by SMS or email.</p></div>`,
  }),
};
