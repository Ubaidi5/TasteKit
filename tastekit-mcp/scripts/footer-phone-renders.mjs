// Phone renders of every footer recipe for the Footer Lab: each footer rebuilt for a 375px screen from its
// `mobile` plan, in normal flow like real phone CSS (sits inside the hero lab's .ph frame, PHONE_CSS).
// Accordions are real <details>, so they open in the lab's phone view.
import { FPHOTO, horizonSVG } from "./footer-renders.mjs";

const rows = (links) => links.map((l) => `<span class="lr">${l}</span>`).join("");
const grp = (head, links) => `<div class="grp"><b>${head}</b>${rows(links)}</div>`;
const acc = (head, links) => `<details class="acc"><summary>${head}<i aria-hidden="true"></i></summary><div>${rows(links)}</div></details>`;
const soc = (labels, style = "") => `<span class="fsoc" style="${style}">${labels.map((l) => `<i>${l}</i>`).join("")}</span>`;

export const FOOT_PHONE_CSS = `
.ph .lr { display: flex; align-items: center; min-height: 44px; }
.ph .grp b { display: block; padding-top: 6px; font-weight: 600; }
.ph .g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 20px; }
.ph .acc { border-bottom: 1px solid var(--line, rgba(0, 0, 0, .14)); }
.ph .acc summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; min-height: 52px; font-weight: 600; }
.ph .acc summary::-webkit-details-marker { display: none; }
.ph .acc summary i { width: 12px; height: 12px; position: relative; } .ph .acc summary i::before, .ph .acc summary i::after { content: ""; position: absolute; left: 0; right: 0; top: 5px; height: 1.5px; background: currentColor; transition: transform .3s; } .ph .acc summary i::after { transform: rotate(90deg); } .ph .acc[open] summary i::after { transform: rotate(0); }
.ph .acc > div { padding-bottom: 8px; opacity: .8; }
.ph .fsoc { display: flex; gap: 8px; } .ph .fsoc i { font-style: normal; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; border: 1px solid currentColor; font: 600 12px/1 "Instrument Sans"; opacity: .85; }
.ph .fin { display: grid; gap: 10px; } .ph .fin span { display: flex; align-items: center; height: 50px; padding: 0 16px; font-size: 16px; border-radius: 10px; }
.ph .bt { display: grid; gap: 6px; padding: 18px 20px 34px; font-size: 13px; }
.ph .ct { display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: 16px; }
`;

export const PHONES = {
  "scene-drawn-horizon": () => ({
    css: `.q1 { background: linear-gradient(#fbf8f3, #fdf1e2 60%, #fde3c8); color: #172044; --line: rgba(23, 32, 68, .14); }
.q1 h2 { margin: 0; padding: 40px 20px 0; text-align: center; font: 500 13cqi/1 "Bricolage Grotesque"; letter-spacing: -.035em; text-wrap: balance; }
.q1 .sub { padding: 14px 24px 0; text-align: center; font-size: 16px; color: #3b4466; }
.q1 .act { padding: 22px 20px 0; display: grid; justify-items: center; } .q1 .pb { background: #172044; color: #fff; }
.q1 .brand { padding: 30px 20px 0; } .q1 .logo { font: 700 26px/1 "Bricolage Grotesque"; } .q1 .tag { margin-top: 10px; font: 400 13px/1.5 "JetBrains Mono"; color: #33405f; }
.q1 .g2 { padding: 18px 20px 0; font-size: 15px; color: #5a6380; } .q1 .grp b { font: 500 14px/1 "JetBrains Mono"; color: #172044; }
.q1 .bt { padding-bottom: 8px; font-family: "JetBrains Mono"; font-size: 12px; color: #33405f; }
.q1 .sv { display: block; width: 100%; height: 250px; }`,
    html: `<div class="ph q1">
  <h2>Plan less, finish the week.</h2>
  <p class="sub">Join the teams who run their weeks on Tidewell, not on Monday panic.</p>
  <div class="act"><span class="pb">Get started free →</span><span class="tl">Book a demo</span></div>
  <div class="brand"><span class="logo">Tidewell</span><p class="tag">The calm operating system for small teams.</p></div>
  <div class="g2">${grp("Product", ["Features", "Planner", "Pricing"])}${grp("Company", ["About", "Careers", "Contact"])}${grp("Help", ["Help centre", "Guides", "API"])}${grp("Legal", ["Privacy", "Terms"])}</div>
  <div class="bt"><span>© 2026 Tidewell Labs</span>${soc(["X", "in", "ig", "yt"])}</div>
  ${horizonSVG("sv", "hzp")}
</div>`,
  }),
  "scene-photo-sky": () => ({
    css: `.q2 { position: relative; color: #2c342c; background: #e9eeec; }
.q2 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 30% 60%; }
.q2 .wash { position: absolute; inset: 0; background: linear-gradient(#e9eeec 0%, rgba(233, 238, 236, .9) 44%, rgba(233, 238, 236, .2) 60%, transparent 70%); }
.q2 .in { position: relative; padding: 34px 20px 430px; }
.q2 .name { font: 400 30px/1 "Instrument Serif"; } .q2 .st { margin-top: 14px; font: 400 23px/1.15 "Instrument Serif"; }
.q2 .g2 { margin-top: 18px; font: 400 19px/1 "Instrument Serif"; color: #46503f; } .q2 .grp b { font: 400 22px/1 "Instrument Serif"; color: #2c342c; text-transform: uppercase; font-weight: 400; }
.q2 .cp { margin-top: 18px; font: 400 15px/1 "Instrument Serif"; }`,
    html: `<div class="ph q2">
  <img class="bg" src="${FPHOTO("lake", 900, "&h=1700")}" alt="">
  <span class="wash"></span>
  <div class="in"><p class="name">✺ SAHN STUDIO</p><p class="st">A studio for brands with something to say. Lahore · worldwide</p>
  <div class="g2">${grp("Studio", ["About", "Approach", "Careers"])}${grp("Work", ["Case studies", "Identity", "Digital"])}${grp("Connect", ["Contact", "Instagram", "LinkedIn"])}</div>
  <p class="cp">© 2026 Sahn Studio</p></div>
</div>`,
  }),
  "scene-photo-glass-bar": () => ({
    css: `.q3 { color: #fff; background: #1a1216; --line: rgba(255, 255, 255, .18); }
.q3 .top { position: relative; padding: 70px 20px 40px; text-align: center; }
.q3 .top img, .q3 .low img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.q3 .top::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(110, 40, 70, .5), rgba(26, 18, 22, .2) 50%, #1a1216); }
.q3 .top > * { position: relative; z-index: 1; }
.q3 h2 { margin: 0; font: 300 46px/1 Fraunces; } .q3 .sub { margin-top: 14px; font-size: 16px; opacity: .9; }
.q3 .pb { margin-top: 24px; background: #fff; color: #5a1f37; } .q3 .stars { margin-top: 14px; font-size: 14px; opacity: .85; }
.q3 .mid { padding: 10px 20px 26px; } .q3 .logo { font: 700 26px/1 "Bricolage Grotesque"; } .q3 .mid p { margin: 10px 0 14px; opacity: .85; }
.q3 .acc summary { font: 400 20px/1 Fraunces; }
.q3 .low { position: relative; height: 300px; padding: 0 16px; display: flex; align-items: flex-end; padding-bottom: 20px; }
.q3 .low img { object-position: 50% 80%; }
.q3 .low::before { content: ""; position: absolute; inset: 0; z-index: 1; background: linear-gradient(#1a1216, transparent 40%); }
.q3 .gbar { position: relative; z-index: 2; width: 100%; display: grid; gap: 10px; justify-items: center; padding: 16px; border-radius: 16px; background: rgba(255, 255, 255, .14); border: 1px solid rgba(255, 255, 255, .35); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); font-size: 14px; }`,
    html: `<div class="ph q3">
  <div class="top"><img src="${FPHOTO("peaks", 900, "&h=1200")}" alt=""><h2>Plan the trip north</h2><p class="sub">Tell us what you're looking for, and we'll plan the valleys, the drivers and the quiet nights.</p><span class="pb">Plan my trip</span><p class="stars">★★★★★ 4.9 from 1,020 reviews</p></div>
  <div class="mid"><span class="logo">Safar</span><p>Slow trips through the northern valleys.</p>${acc("About", ["Our story", "Guides", "Press"])}${acc("Journeys", ["Signature trips", "Custom trips", "Small groups"])}${acc("Valleys", ["Hunza", "Skardu", "Neelum"])}${acc("Help", ["Terms", "Privacy", "Contact"])}</div>
  <div class="low"><img src="${FPHOTO("lake", 900, "&h=700")}" alt=""><div class="gbar"><span>© 2026 Safar Journeys</span>${soc(["f", "ig", "yt"])}</div></div>
</div>`,
  }),
  "edge-card-breakout": () => ({
    css: `.q4 { background: linear-gradient(#e7eefc 0 300px, #fff 300px); color: #1a1d29; --line: rgba(26, 29, 41, .12); }
.q4 .obj { position: relative; height: 150px; margin-top: 18px; }
.q4 .obj .body { position: absolute; left: 50%; top: 54px; width: 96px; height: 112px; margin-left: -48px; border-radius: 24px 24px 16px 16px; background: linear-gradient(100deg, #8fc1ff, #d5eaff 45%, #6ea4f0); z-index: 2; }
.q4 .obj .head { position: absolute; left: 50%; top: 18px; width: 80px; height: 30px; margin-left: -34px; border-radius: 8px 16px 6px 6px; background: #ff7a59; z-index: 2; }
.q4 .obj .neck { position: absolute; left: 50%; top: 40px; width: 30px; height: 20px; margin-left: -15px; background: #f2f6ff; z-index: 2; }
.q4 .card { position: relative; margin: -40px 16px 0; padding: 92px 20px 24px; border-radius: 20px; background: #4876e4; color: #fff; }
.q4 h2 { margin: 0; font: 700 26px/1.15 "Bricolage Grotesque"; } .q4 .card p { margin-top: 10px; font-size: 15px; opacity: .92; }
.q4 .fin { margin-top: 18px; } .q4 .fin span { background: rgba(255, 255, 255, .18); border: 1px solid rgba(255, 255, 255, .4); } .q4 .fin .pb { background: #fff; color: #1a1d29; height: 50px; border: 0; justify-content: center; }
.q4 .small { font-size: 12.5px !important; margin-top: 12px !important; }
.q4 .brand { padding: 30px 20px 4px; } .q4 .logo { font: 800 24px/1 "Bricolage Grotesque"; } .q4 .brand p { margin-top: 8px; color: #5c6172; }
.q4 .g2 { padding: 10px 20px 0; } .q4 .ct { padding: 0 20px; } .q4 .ct b { color: #4876e4; }
.q4 .fsoc { padding: 14px 20px 0; }
.q4 .bt { border-top: 1px solid var(--line); margin-top: 20px; color: #3b3f4c; }`,
    html: `<div class="ph q4">
  <div class="obj" aria-hidden="true"><span class="head"></span><span class="neck"></span><span class="body"></span></div>
  <div class="card"><h2>Subscribe and get 20% off your first deep clean</h2><p>One email a month: checklists and member prices.</p><div class="fin"><span>Your email</span><span class="pb">Subscribe</span></div><p class="small">Unsubscribe any time. <u>Privacy policy</u></p></div>
  <div class="brand"><span class="logo">Brightly</span><p>Home and office cleaning in Lahore by trained, insured teams.</p></div>
  <div class="g2">${grp("Company", ["About", "Careers", "Reviews"])}${grp("Help", ["Help centre", "Bookings", "Feedback"])}${grp("Services", ["Deep clean", "Move-out", "Offices"])}</div>
  <div class="grp" style="padding:6px 20px 0"><b>Contact</b></div><span class="ct" style="padding:0 20px"><b>☎</b>0300 123 4567</span><span class="ct" style="padding:0 20px"><b>✉</b>hello@brightly.pk</span>
  ${soc(["f", "X", "ig", "in"])}
  <div class="bt"><span>© 2026 Brightly Services</span><span>Privacy · Terms · Sitemap</span></div>
</div>`,
  }),
  "edge-card-collage": () => ({
    css: `.q5 { background: #fff; color: #17151a; --line: rgba(23, 21, 26, .14); }
.q5 .card { margin: 16px; padding: 30px 20px 24px; border-radius: 16px; background: linear-gradient(160deg, #fffbd6 0%, #fff3c6 40%, #ffd8e4 75%, #ff9fc2); border: 1.5px solid #f6d77a; }
.q5 h2 { margin: 0; font: 800 36px/1.08 "Bricolage Grotesque"; letter-spacing: -.02em; } .q5 .card p { margin-top: 12px; font-size: 16px; }
.q5 .pb { margin-top: 20px; background: #c25d86; color: #fff; border-radius: 8px; }
.q5 .stack { position: relative; height: 210px; margin-top: 22px; }
.q5 .stack figure { position: absolute; margin: 0; background: #fff; padding: 7px; border-radius: 10px; box-shadow: 0 14px 30px -20px rgba(120, 40, 80, .7); } .q5 .stack img { width: 100%; height: 100%; object-fit: cover; border-radius: 4px; }
.q5 .stack .a { right: 0; top: 0; width: 72%; height: 150px; } .q5 .stack .b { left: 0; top: 70px; width: 62%; height: 132px; }
.q5 .sec { padding: 8px 20px 0; } .q5 .sec b { display: block; font-size: 20px; padding: 10px 0 4px; } .q5 .ct { font-size: 15.5px; }
.q5 .fin span { background: #f6f4f6; border: 1px solid #e2dde2; color: #77716c; } .q5 .fin .pb { margin: 0; background: #fadb3f; color: #17151a; border-radius: 8px; height: 50px; }
.q5 .accs { padding: 10px 20px 0; } .q5 .acc summary { font-size: 18px; } .q5 .acc .lr { text-decoration: underline; text-underline-offset: 4px; }
.q5 .bt { color: #55505a; } .q5 .bt b { font: 800 18px/1 "Bricolage Grotesque"; color: #17151a; }`,
    html: `<div class="ph q5">
  <div class="card"><h2>Fill next month's calendar.</h2><p>We plan, build and run the marketing so your calendar fills itself.</p><span class="pb">Book a strategy call →</span>
  <div class="stack"><figure class="a"><img src="${FPHOTO("notes", 600)}" alt=""></figure><figure class="b"><img src="${FPHOTO("sketch", 600)}" alt=""></figure></div></div>
  <div class="sec"><b>Get in touch</b><span class="ct">☎ (042) 3577 1200</span><span class="ct">✉ hello@harfagency.pk</span><span class="ct">⌖ 21 MM Alam Road, Lahore</span></div>
  <div class="sec"><b>Stay updated</b><p style="margin:0 0 12px">One practical marketing note every other Friday.</p><div class="fin"><span>Your email address</span><span class="pb">Subscribe</span></div></div>
  <div class="accs">${acc("Company", ["About", "Careers", "Our team"])}${acc("Services", ["Search", "Social media", "Analytics", "Paid ads", "Email"])}</div>
  <div class="bt"><b>Harf</b><span>Support · FAQ · Privacy · Terms</span><span>© 2026 Harf Agency</span></div>
</div>`,
  }),
  "name-band-subject": () => ({
    css: `.q6 { background: #fffdfb; color: #1d2a26; }
.q6 .nl { padding: 28px 20px 0; } .q6 .fin span { border: 1.5px solid #ec6a2c; border-radius: 999px; color: #7a7470; } .q6 .fin .pb { background: #ec6a2c; color: #fff; border: 0; height: 50px; }
.q6 .nl p { margin-top: 16px; line-height: 1.55; color: #3a3632; } .q6 .badges { display: flex; gap: 16px; margin-top: 10px; font-size: 14.5px; } .q6 .badges span::before { content: "✓ "; color: #ec6a2c; font-weight: 700; }
.q6 .sec { padding: 18px 20px 0; } .q6 .sec b { font: 800 19px/1 "Bricolage Grotesque"; }
.q6 .band { position: relative; margin: 110px 12px 0; height: 230px; border-radius: 22px; background: #ec6a2c; }
.q6 .nm { position: absolute; left: 0; right: 0; bottom: 34px; text-align: center; font: 800 23cqi/.8 "Bricolage Grotesque"; letter-spacing: -.055em; color: #fff; white-space: nowrap; }
.q6 .nm.front span { color: transparent; } .q6 .nm.front span.k { color: #fff; }
.q6 .who { position: absolute; left: 50%; bottom: 0; width: 230px; height: 300px; margin-left: -94px; object-fit: cover; object-position: 50% 20%; -webkit-mask-image: radial-gradient(ellipse 48% 50% at 50% 54%, #000 58%, transparent 100%); mask-image: radial-gradient(ellipse 48% 50% at 50% 54%, #000 58%, transparent 100%); }
.q6 .fsoc { justify-content: center; padding-top: 22px; } .q6 .fsoc i { background: #1d2a26; color: #fff; border: 0; }
.q6 .bt { text-align: center; color: #3a3632; }`,
    html: `<div class="ph q6">
  <div class="nl"><div class="fin"><span>Your email address</span><span class="pb">Subscribe</span></div><p>Weekly notes on what your little one did today.</p><div class="badges"><span>Safe &amp; secure</span><span>Licensed</span></div></div>
  <div class="sec"><b>Visit</b>${rows(["Home", "About us", "Programmes", "Journal", "Contact"])}</div>
  <div class="sec"><b>Get in touch</b><span class="ct">12 Garden Lane, F-7/2, Islamabad</span><span class="ct">0300 555 0123</span><span class="ct">hello@littleoak.pk</span></div>
  <div class="band"><p class="nm" aria-hidden="true">littleoak</p><img class="who" src="${FPHOTO("boy", 600)}" alt=""><p class="nm front" aria-hidden="true"><span>little</span><span class="k">o</span><span>ak</span></p></div>
  ${soc(["ig", "f", "X"])}
  <div class="bt"><span>© 2026 Little Oak Early Years</span><span>Designed with families in Islamabad</span></div>
</div>`,
  }),
  "name-cropped-baseline": () => ({
    css: `.q7 { background: #131211; color: #efe9df; overflow: hidden; }
.q7 h2 { margin: 0; padding: 40px 20px 0; font: 400 40px/1.02 "Instrument Serif"; }
.q7 .mail { display: inline-flex; align-items: center; min-height: 48px; margin: 16px 20px 0; font-size: 20px; border-bottom: 1.5px solid #e2a14a; }
.q7 .g2 { padding: 22px 20px 0; color: #a49d91; } .q7 .grp b { font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #efe9df; }
.q7 .meta { padding: 22px 20px 0; display: grid; gap: 6px; font: 500 11px/1.4 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #a49d91; }
.q7 .word { margin: 18px 0 -6cqi; padding-left: 8px; font: 900 32.5cqi/.86 Archivo; letter-spacing: -.06em; white-space: nowrap; }`,
    html: `<div class="ph q7">
  <h2>Have a building in mind? Let's walk the site.</h2>
  <span class="mail">studio@sahn.pk</span>
  <div class="g2">${grp("Explore", ["Projects", "Studio", "Writing"])}${grp("Social", ["Instagram", "LinkedIn", "Are.na"])}</div>
  <div class="meta"><span>© 2026 Sahn Architects</span><span>Now: a library in Multan</span></div>
  <p class="word" aria-hidden="true">SAHN</p>
</div>`,
  }),
  "statement-inline-photos": () => ({
    css: `.q8 { background: #141211; color: #f4efe9; }
.q8 h2 { margin: 0; padding: 44px 20px 0; font: 600 13.4cqi/1.06 Archivo; font-stretch: 92%; letter-spacing: -.035em; }
.q8 h2 .strip { display: inline-block; width: 1.5em; height: .64em; border-radius: 3px; background-size: cover; background-position: 50% 38%; vertical-align: .02em; }
.q8 .sub { padding: 14px 20px 0; font-size: 14px; font-weight: 500; }
.q8 .panel { margin: 30px 12px 16px; padding: 26px 18px 20px; border-radius: 12px; background: #2a2624; --line: rgba(244, 239, 233, .16); }
.q8 .wm { font: 800 52px/.9 "Bricolage Grotesque"; letter-spacing: -.04em; } .q8 .sl { margin-top: 8px; font-size: 13px; font-weight: 600; }
.q8 .nlp { margin-top: 24px; font-size: 18px; font-weight: 500; line-height: 1.2; } .q8 .fin { margin-top: 12px; } .q8 .fin span { border: 1px solid #5d5754; border-radius: 4px; color: #9f9893; } .q8 .fin .pb { background: #3f4fd8; color: #fff; border: 0; border-radius: 4px; height: 50px; }
.q8 .g2 { margin-top: 18px; font-size: 14.5px; } .q8 .grp b { font-size: 18px; font-weight: 500; }
.q8 .host { margin-top: 16px; font-size: 12px; line-height: 1.35; } .q8 .host b { display: block; font-size: 18px; font-weight: 500; margin-bottom: 10px; }
.q8 .meta { margin-top: 20px; display: grid; gap: 4px; font-size: 12px; color: #c9c2bc; }`,
    html: `<div class="ph q8">
  <h2>Kinder <span class="strip" style="background-image:url(${FPHOTO("face", 300)})"></span><br>Closer <span class="strip" style="background-image:url(${FPHOTO("window", 300)})"></span><br>Care that stays.</h2>
  <p class="sub">Shaped by real lives, to make a real difference.</p>
  <div class="panel"><span class="wm">saya</span><p class="sl">Fewer gaps. More help.</p>
  <p class="nlp">Mental health news and open roles, once a month:</p><div class="fin"><span>Email address</span><span class="pb">Subscribe</span></div>
  <div class="g2">${grp("Navigation", ["Who we are", "Our approach", "Services", "Partners"])}${grp("Connect", ["Instagram", "LinkedIn", "X"])}</div>
  <div class="host"><b>Hosted by:</b>◐ The Riverside Institute of Mental Health Research</div>
  <div class="meta"><span>© 2026 Saya. All rights reserved.</span><span>Site by Harf</span></div></div>
</div>`,
  }),
  "statement-glow-panel": () => ({
    css: `.q9 { background: #0d0806; color: #f6efe8; }
.q9 .panel { position: relative; margin: 16px 12px 0; padding: 56px 20px 40px; border-radius: 18px; overflow: hidden; text-align: center; background: radial-gradient(90% 60% at 50% 0%, rgba(255, 110, 30, .3), transparent 70%), #110906; border: 1px solid rgba(255, 140, 60, .16); }
.q9 .panel::before { content: ""; position: absolute; left: 50%; top: 0; width: 70px; height: 3px; margin-left: -35px; background: #ff6a1a; box-shadow: 0 0 18px 4px rgba(255, 106, 26, .6); }
.q9 .arc { position: absolute; width: 520px; height: 600px; border-radius: 50%; border: 1.5px solid rgba(255, 120, 40, .4); top: 210px; }
.q9 h2, .q9 .panel p, .q9 .pb { position: relative; }
.q9 h2 { margin: 0; font: 800 34px/1.1 Archivo; font-stretch: 108%; letter-spacing: -.03em; } .q9 .panel p { margin-top: 14px; color: #cdbfb3; }
.q9 .pb { margin-top: 26px; background: #f26a1b; color: #fff; border-radius: 10px; }
.q9 .brand { padding: 32px 20px 0; } .q9 .logo { font: 600 26px/1 "Bricolage Grotesque"; } .q9 .logo i { font-style: normal; color: #f26a1b; } .q9 .brand p { margin-top: 8px; color: #cdbfb3; }
.q9 .g2 { padding: 14px 20px 0; color: #d9cec4; } .q9 .grp b { font-size: 19px; color: #f6efe8; }
.q9 .gt { padding: 10px 20px 0; } .q9 .gt b { display: block; font-size: 19px; padding-top: 6px; } .q9 .ct i { font-style: normal; color: #f26a1b; }
.q9 .fsoc { padding: 14px 20px 0; color: #cdbfb3; } .q9 .bt { text-align: center; color: #8a7d73; }`,
    html: `<div class="ph q9">
  <div class="panel"><span class="arc" style="left:-430px"></span><span class="arc" style="right:-430px"></span><h2>Ready to close more deals this quarter?</h2><p>Forecasts you can defend, pipelines that update themselves.</p><span class="pb">Start the trial</span></div>
  <div class="brand"><span class="logo"><i>✳</i> Qaafla</span><p>Sales forecasting for teams in more than one city.</p></div>
  <div class="g2">${grp("Company", ["About", "Customers", "Contact"])}${grp("Resources", ["Features", "Journal", "Pricing"])}</div>
  <div class="gt"><b>Get in touch</b><span class="ct"><i>⌖</i>Arfa Tower, Lahore</span><span class="ct"><i>☎</i>+92 42 111 222 333</span><span class="ct"><i>✉</i>sales@qaafla.com</span></div>
  ${soc(["f", "ig", "X", "in"])}
  <div class="bt"><span>© 2026 Qaafla Technologies</span></div>
</div>`,
  }),
  "app-fan-screens": () => {
    const scr = (t, cls = "") => `<div class="scr ${cls}"><div class="top"><span>9:41</span><b>${t}</b></div><div class="grid">${["Flights", "Hotels", "Visas", "Tours", "Trains", "eSIM"].map((x) => `<span><i></i>${x}</span>`).join("")}</div></div>`;
    return {
      css: `.q10 { background: #f7efe6; color: #1b1712; }
.q10 h2 { margin: 0; padding: 40px 20px 0; text-align: center; font: 600 36px/1.05 Fraunces; letter-spacing: -.02em; }
.q10 .sub { padding: 12px 24px 0; text-align: center; color: #3d362e; }
.q10 .badges { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 22px 20px 0; }
.q10 .bd { height: 50px; border-radius: 10px; background: #0d0d0d; color: #fff; display: flex; align-items: center; justify-content: center; gap: 8px; font: 600 16px/1 "Instrument Sans"; } .q10 .bd small { display: block; font-size: 8.5px; font-weight: 500; }
.q10 .fan { position: relative; height: 300px; margin-top: 26px; overflow: hidden; }
.q10 .scr { position: absolute; left: 50%; top: 0; width: 62%; height: 340px; margin-left: -31%; border-radius: 26px; background: #fff; overflow: hidden; border: 4px solid #fff; box-shadow: 0 16px 40px -24px rgba(90, 50, 10, .6); }
.q10 .scr.l { transform: translateX(-46%) translateY(30px) rotate(-8deg) scale(.86); } .q10 .scr.r { transform: translateX(46%) translateY(30px) rotate(8deg) scale(.86); }
.q10 .top { height: 120px; background: linear-gradient(160deg, #ffa53a, #ff7a1a); color: #fff; padding: 12px 14px; display: grid; align-content: space-between; font-size: 10px; } .q10 .top b { font-size: 16px; }
.q10 .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 10px; } .q10 .grid span { display: grid; justify-items: center; gap: 5px; font-size: 9px; color: #6d655c; padding: 8px 0; border-radius: 9px; box-shadow: 0 2px 8px rgba(0, 0, 0, .06); } .q10 .grid i { width: 18px; height: 18px; border-radius: 5px; border: 1.5px solid #ff8a2a; }
.q10 .fan::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 150px; background: linear-gradient(rgba(247, 239, 230, 0), #f7efe6 85%); }
.q10 .brand { padding: 0 20px; } .q10 .logo { font: 600 22px/1 "Instrument Sans"; } .q10 .logo i { font-style: normal; color: #ff7a1a; } .q10 .brand p { margin-top: 8px; color: #3d362e; }
.q10 .g2 { padding: 14px 20px 0; color: #3d362e; } .q10 .grp b { font-size: 18px; color: #1b1712; }
.q10 .gt { padding: 8px 20px 0; } .q10 .gt b { display: block; font-size: 18px; padding-top: 6px; } .q10 .ct i { font-style: normal; color: #ff7a1a; }
.q10 .fsoc { padding: 12px 20px 0; } .q10 .fsoc i { border-radius: 10px; background: #ffe2c9; color: #ff7a1a; border: 0; }
.q10 .bt { text-align: center; color: #6d655c; border-top: 1px solid #e6dccf; margin-top: 18px; }`,
      html: `<div class="ph q10">
  <h2>Your whole trip in one app</h2>
  <p class="sub">Flights, hotels, tours and visa help in a few taps.</p>
  <div class="badges"><span class="bd">▶<span><small>GET IT ON</small>Google Play</span></span><span class="bd"><span><small>Download on the</small>App Store</span></span></div>
  <div class="fan">${scr("Hotels in Hunza", "l")}${scr("Where to fly?", "r")}${scr("Welcome back, Saha")}</div>
  <div class="brand"><span class="logo"><i>✈</i> Udaan</span><p>Planning trips for Pakistani families since 2009.</p></div>
  <div class="g2">${grp("Plan", ["About", "Packages", "Destinations"])}${grp("Help", ["FAQs", "Terms", "Privacy"])}</div>
  <div class="gt"><b>Contact us</b><span class="ct"><i>⌖</i>14 Mall Road, Lahore</span><span class="ct"><i>☎</i>+92 42 3600 0000</span><span class="ct"><i>✉</i>hello@udaan.pk</span></div>
  ${soc(["f", "X", "ig", "in"])}
  <div class="bt"><span>© 2026 Udaan Travel</span></div>
</div>`,
    };
  },
  "visit-quote-band": () => ({
    css: `.q11 { background: #0c0f0d; color: #f2f2ee; }
.q11 .band { position: relative; height: 330px; display: grid; place-items: center; padding: 0 24px; text-align: center; }
.q11 .band img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } .q11 .band::after { content: ""; position: absolute; inset: 0; background: rgba(8, 14, 10, .5); }
.q11 blockquote { position: relative; z-index: 1; margin: 0; font: 600 22px/1.3 "Bricolage Grotesque"; } .q11 cite { display: block; margin-top: 14px; font: 600 13px/1 "Instrument Sans"; font-style: normal; }
.q11 .logo { padding: 30px 20px 0; font: 800 30px/1 Archivo; letter-spacing: .02em; } .q11 .logo small { display: block; margin-top: 8px; font: 600 13px/1 "Instrument Sans"; letter-spacing: 0; }
.q11 .big { padding: 18px 20px 0; } .q11 .big .ct { font-size: 20px; min-height: 48px; }
.q11 .sec { padding: 14px 20px 0; border-top: 1px solid rgba(242, 242, 238, .14); margin-top: 16px; color: #b9bdb7; } .q11 .sec b { display: block; font-size: 17px; color: #f2f2ee; padding-bottom: 6px; }
.q11 .sec p { margin: 0; line-height: 1.7; }
.q11 .bt { color: #b9bdb7; border-top: 1px solid rgba(242, 242, 238, .14); margin-top: 18px; }`,
    html: `<div class="ph q11">
  <div class="band"><img src="${FPHOTO("ridge", 800, "&h=700")}" alt=""><blockquote>“Move slowly enough to notice the breath, and the rest of the day follows it.”<cite>Master Lin Wei</cite></blockquote></div>
  <p class="logo">STILLWATER<small>Tai chi &amp; qigong school, Lahore</small></p>
  <div class="big"><span class="ct">+92 300 486 2210</span><span class="ct">hello@stillwater.pk</span></div>
  <div class="sec"><b>Open hours</b><p>Mon–Fri &nbsp;7am – 9pm<br>Saturday &nbsp;8am – 2pm<br>Sunday &nbsp;closed</p></div>
  <div class="sec"><b>Address</b><p>House 9, Street 4, Cavalry Ground, Lahore ↗</p></div>
  <div class="sec"><b>About us</b><p>Small classes, taught by teachers with 20 years of practice.</p></div>
  <div class="sec"><b>Follow us</b>${rows(["Instagram", "YouTube", "WhatsApp"])}</div>
  <div class="bt"><span>© 2026 Stillwater School</span><span>Privacy · Terms</span></div>
</div>`,
  }),
  "visit-map-hours": () => ({
    css: `.q12 { background: #2b1d16; color: #f3e7d3; }
.q12 h2 { margin: 0; padding: 40px 20px 0; font: 400 72px/.9 Fraunces; letter-spacing: -.035em; }
.q12 .addr { padding: 14px 20px 0; font-size: 17px; line-height: 1.5; }
.q12 .open { display: inline-flex; align-items: center; gap: 8px; margin: 14px 20px 0; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #b9e0a5; } .q12 .open::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #8fd16a; }
.q12 .btns { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 18px 20px 0; } .q12 .pb { height: 48px; font-size: 15px; } .q12 .b1 { background: #e0913a; color: #2b1d16; } .q12 .b2 { border: 1px solid rgba(243, 231, 211, .4); }
.q12 .map { display: block; width: calc(100% - 40px); margin: 20px 20px 0; height: auto; aspect-ratio: 16 / 10; border-radius: 14px; }
.q12 table { width: calc(100% - 40px); margin: 18px 20px 0; border-collapse: collapse; font-size: 15px; } .q12 td { padding: 11px 6px; border-top: 1px solid rgba(243, 231, 211, .14); font-variant-numeric: tabular-nums; } .q12 td:last-child { text-align: right; } .q12 tr.t td { background: rgba(224, 145, 58, .16); color: #ffcf96; }
.q12 .links { padding: 14px 20px 0; } .q12 .bt { font: 500 11px/1.5 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #c6b49b; }`,
    html: `<div class="ph q12">
  <h2>Find us</h2>
  <p class="addr">12 Main Boulevard, Gulberg III, Lahore, beside Liberty roundabout</p>
  <span class="open">Open now · until 11pm</span>
  <div class="btns"><span class="pb b1">Book a table</span><span class="pb b2">Directions ↗</span></div>
  <svg class="map" viewBox="0 0 320 200" aria-hidden="true"><rect width="320" height="200" fill="#3a2a21"/><path d="M0 70 H320 M90 0 V200 M240 0 V200" stroke="#5a4334" stroke-width="14"/><path d="M0 20 L320 180" stroke="#6a4f3c" stroke-width="20"/><circle cx="160" cy="104" r="32" fill="none" stroke="#6a4f3c" stroke-width="12"/><g transform="translate(170 64)"><path d="M0 0 C -16 0 -22 16 -13 28 L0 46 L13 28 C22 16 16 0 0 0 Z" fill="#e0913a"/><circle cy="16" r="6" fill="#2b1d16"/></g></svg>
  <table><tr><td>Mon – Thu</td><td>8am – 11pm</td></tr><tr class="t"><td>Friday</td><td>8am – 12am</td></tr><tr><td>Saturday</td><td>9am – 12am</td></tr><tr><td>Sunday</td><td>9am – 10pm</td></tr></table>
  <div class="links">${rows(["Menu", "Our beans", "Jobs", "Instagram"])}</div>
  <div class="bt"><span>© 2026 Goofy Jin Coffee</span><span>Roasted in Lahore</span></div>
</div>`,
  }),
  "quiet-email-headline": () => ({
    css: `.q13 { background: #efe9df; color: #1c1915; }
.q13 .k { padding: 56px 20px 0; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #6f685d; }
.q13 .mail { display: block; margin: 16px 20px 0; font: 400 17cqi/.98 "Instrument Serif"; letter-spacing: -.035em; text-decoration: underline; text-decoration-color: #b5562f; text-decoration-thickness: 2px; text-underline-offset: 8px; }
.q13 .mail span { display: block; }
.q13 .avail { padding: 22px 20px 0; font-size: 17px; } .q13 .avail b { color: #b5562f; }
.q13 .links { padding: 26px 20px 0; border-bottom: 1px solid rgba(28, 25, 21, .14); } .q13 .lr { border-top: 1px solid rgba(28, 25, 21, .14); font-size: 17px; }
.q13 .bt { font: 500 11px/1.5 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #6f685d; }`,
    html: `<div class="ph q13">
  <p class="k">New commissions</p>
  <span class="mail"><span>hello@</span><span>noorframe.pk</span></span>
  <p class="avail"><b>●</b> Booking weddings from March 2027</p>
  <div class="links">${rows(["Instagram ↗", "Vimeo ↗", "Pinterest ↗"])}</div>
  <div class="bt"><span>Lahore · © 2026 Noorframe</span></div>
</div>`,
  }),
  "quiet-next-page": () => ({
    css: `.q14 { background: #f4f1ea; color: #1c1a16; }
.q14 .prev { padding: 40px 20px 0; font: 400 19px/1.45 "Instrument Serif"; color: #6f685d; }
.q14 .blk { display: block; margin: 40px 20px 0; padding: 22px 0 26px; border-top: 1px solid #1c1a16; }
.q14 .k { font: 500 11px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #6f685d; }
.q14 .nx { margin-top: 12px; font: 400 21cqi/.95 "Instrument Serif"; letter-spacing: -.04em; } .q14 .ar { display: block; margin-top: 10px; font-size: 44px; line-height: 1; }
.q14 .links { padding: 0 20px; font-size: 16px; } .q14 .bt { color: #45403a; font-size: 14px; }`,
    html: `<div class="ph q14">
  <p class="prev">…and the courtyard stays the coolest room in the house, even in June.</p>
  <span class="blk"><span class="k">Next</span><p class="nx">Our process</p><span class="ar">→</span></span>
  <div class="links">${rows(["studio@khaka.pk", "Instagram", "LinkedIn"])}</div>
  <div class="bt"><span>© 2026 Khaka Architects</span></div>
</div>`,
  }),
  "quiet-clock-locations": () => ({
    css: `.q15 { background: #10110f; color: #ecebe4; }
.q15 h2 { margin: 0; padding: 44px 20px 0; font: 400 50px/.96 "Instrument Serif"; letter-spacing: -.03em; }
.q15 .city { margin: 0 20px; padding: 18px 0; border-top: 1px solid #3b3c37; color: #a7a69d; line-height: 1.6; } .q15 .city:first-of-type { margin-top: 30px; }
.q15 .city b { display: flex; justify-content: space-between; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .08em; color: #ecebe4; margin-bottom: 10px; } .q15 .city em { font-style: normal; } .q15 .city em::after { content: " ●"; color: #c8f560; }
.q15 .links { padding: 6px 20px 0; border-top: 1px solid #3b3c37; margin: 0 20px; padding-left: 0; font-size: 17px; }
.q15 .bt { font: 500 11px/1.5 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #a7a69d; }`,
    html: `<div class="ph q15">
  <h2>We build the tools people keep open.</h2>
  <div class="city"><b>LAHORE<em>14:32:07</em></b>4th floor, Arfa Tower<br>lahore@byteforge.dev</div>
  <div class="city"><b>DUBAI<em>13:32:07</em></b>Hub 71, Al Khatem Tower<br>dubai@byteforge.dev</div>
  <div class="city"><b>BERLIN<em>11:32:07</em></b>Torstraße 140<br>berlin@byteforge.dev</div>
  <div class="links">${rows(["GitHub", "LinkedIn", "X", "Changelog"])}</div>
  <div class="bt"><span>BYTEFORGE · © 2026</span><span>Status: all systems normal</span></div>
</div>`,
  }),
  "directory-newsletter": () => ({
    css: `.q16 { background: #f1eee8; color: #1b1a17; --line: #d8d3c9; }
.q16 h2 { margin: 0; padding: 36px 20px 0; font: 400 28px/1.12 Fraunces; }
.q16 .fin { padding: 18px 20px 0; } .q16 .fin span { border: 1px solid #1b1a17; border-radius: 0; color: #77716a; } .q16 .fin .pb { background: #1b1a17; color: #f1eee8; border-radius: 0; height: 50px; }
.q16 .accs { margin: 26px 20px 0; border-top: 1px solid var(--line); } .q16 .acc { font-size: 16px; } .q16 .acc .lr { font-size: 15px; }
.q16 .sel { display: flex; align-items: center; justify-content: space-between; height: 48px; margin: 22px 20px 0; padding: 0 16px; border: 1px solid #b9b3a8; border-radius: 999px; font-size: 15px; }
.q16 .pay { display: flex; flex-wrap: wrap; gap: 8px; padding: 18px 20px 0; } .q16 .pay i { font-style: normal; height: 28px; padding: 0 10px; border-radius: 5px; background: #fff; border: 1px solid #ddd8cf; display: grid; place-items: center; font: 700 10px/1 "Instrument Sans"; }
.q16 .bt { color: #77716a; } .q16 .bt b { font: 700 16px/1 "Bricolage Grotesque"; letter-spacing: .12em; color: #1b1a17; }`,
    html: `<div class="ph q16">
  <h2>New drops a day early, and nothing else.</h2>
  <div class="fin"><span>Email address</span><span class="pb">Join</span></div>
  <div class="accs">${acc("Shop", ["Kurtas", "Shirts", "Trousers", "Knitwear", "Shawls", "Sale"])}${acc("Help", ["Delivery", "Returns", "Size guide", "Contact"])}${acc("Orders", ["Track an order", "Exchanges", "Gift wrapping"])}${acc("About", ["Our story", "Workshops", "Journal"])}${acc("Stores", ["Lahore", "Karachi", "Islamabad"])}${acc("Follow", ["Instagram", "Pinterest", "TikTok"])}</div>
  <span class="sel">Pakistan · PKR <span>▾</span></span>
  <span class="pay"><i>VISA</i><i>MASTERCARD</i><i>JAZZCASH</i><i>EASYPAISA</i><i>COD</i></span>
  <div class="bt"><b>KAARVAN</b><span>© 2026 Kaarvan Clothing (Pvt) Ltd · NTN 1234567-8</span><span>Privacy · Terms · Cookies · Accessibility</span></div>
</div>`,
  }),
};
