// Live renders of every footer recipe for the Footer Lab, drawn on the same 1440×900 stage as the hero renders
// (BASE_CSS), with real photos from Unsplash (already used by the demo sites) and CSS/SVG drawings.
// Brands and copy are invented.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  lake: "photo-1501785888041-af3ef285b470", ridge: "photo-1464822759023-fed622ff2c3b", peaks: "photo-1506905925346-21bda4d32df4",
 hill: "photo-1762686852371-763b689910b2", notes: "photo-1702294469103-d684deb28316",
  sketch: "photo-1790861878557-ceac982b7c4b", boy: "photo-1758612898304-1a6bb546ac44", face: "photo-1674932668403-33398b81c92f",
  window: "photo-1738511980236-c670a95a3970", courtyard: "photo-1600566753190-17f0baa2a6c3", night: "photo-1519681393784-d120267933ba",
};
export const FPHOTO = (k, w, extra) => U(P[k], w, extra);

// One drawn horizon (sun, hills, skyline, a path with walkers), shared by the desktop and phone renders.
export const horizonSVG = (cls = "", id = "hz") => `<svg class="${cls}" viewBox="0 0 1440 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="${id}W" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c9a6"/><stop offset="1" stop-color="#8fa0e6"/></linearGradient>
  <linearGradient id="${id}P" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde6cf"/><stop offset="1" stop-color="#f8d3b6"/></linearGradient></defs>
  <circle cx="720" cy="170" r="128" fill="#f7b98a"/>
  <path d="M0 250 L120 205 L210 232 L330 180 L460 238 L560 214 L640 250 Z" fill="#c9a0c4"/>
  <path d="M800 250 L900 210 L1010 236 L1120 176 L1240 226 L1340 198 L1440 232 L1440 250 Z" fill="#c9a0c4"/>
  <path d="M0 262 L170 226 L300 250 L420 222 L560 262 Z M900 262 L1050 228 L1200 254 L1330 220 L1440 248 L1440 262 Z" fill="#8f8fd0"/>
  <g fill="#7d86d4">${[[560, 200, 18], [584, 176, 22], [612, 214, 16], [632, 150, 20], [656, 120, 14], [674, 188, 24], [702, 206, 18], [724, 172, 20], [748, 196, 16], [768, 140, 22], [794, 186, 18], [816, 206, 20], [840, 164, 16], [860, 198, 22]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${262 - y}"/>`).join("")}</g>
  <rect y="262" width="1440" height="118" fill="url(#${id}W)"/>
  <g stroke="#fff" stroke-opacity=".35">${[280, 296, 316, 340].map((y, i) => `<line x1="${60 + i * 30}" y1="${y}" x2="${560 - i * 40}" y2="${y}"/><line x1="${880 + i * 40}" y1="${y}" x2="${1380 - i * 30}" y2="${y}"/>`).join("")}</g>
  <path d="M708 262 L732 262 L900 380 L540 380 Z" fill="url(#${id}P)"/>
  <path d="M708 262 L540 380 L520 380 L704 262 Z M732 262 L900 380 L920 380 L736 262 Z" fill="#6f7fd6"/>
  <g fill="#36407a">${[[716, 280, .5], [742, 296, .62], [690, 318, .8], [760, 336, .95], [668, 352, 1.1]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="-22" r="5"/><rect x="-5" y="-16" width="10" height="20" rx="4"/><rect x="-4" y="3" width="3.5" height="14"/><rect x="0.5" y="3" width="3.5" height="14"/></g>`).join("")}</g>
</svg>`;

export const socials = (labels = ["X", "in", "ig", "yt"], style = "") => `<span class="soc" style="${style}">${labels.map((l) => `<i>${l}</i>`).join("")}</span>`;
const col = (head, links, cls = "") => `<div class="col ${cls}"><b>${head}</b>${links.map((l) => `<span>${l}</span>`).join("")}</div>`;

export const FOOT_BASE_CSS = `
.stage p { margin: 0; }
.stage .col { display: grid; align-content: start; gap: 14px; }
.stage .col b { font-weight: 600; margin-bottom: 6px; }
.stage .soc { display: inline-flex; gap: 10px; }
.stage .soc i { font-style: normal; display: inline-grid; place-items: center; min-width: 30px; height: 30px; border-radius: 50%; border: 1px solid currentColor; font: 600 11px/1 "Instrument Sans"; opacity: .85; }
.stage .rule { position: absolute; height: 1px; background: currentColor; opacity: .18; }
.stage .ic { display: inline-grid; place-items: center; width: 18px; height: 18px; margin-right: 10px; vertical-align: -3px; }
`;

export const RENDERS = {
  // ---------------- scene ----------------
  "scene-drawn-horizon": () => ({
    css: `.f1 { background: linear-gradient(#fbf8f3 0%, #fdf1e2 55%, #fde3c8 100%); color: #172044; }
.f1 .sv { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 300px; }
.f1 h2 { position: absolute; left: 0; right: 0; top: 46px; margin: 0; text-align: center; font: 500 84px/.98 "Bricolage Grotesque"; letter-spacing: -.035em; }
.f1 .sub { left: 0; right: 0; top: 230px; text-align: center; font-size: 21px; color: #3b4466; }
.f1 .btns { left: 0; right: 0; top: 280px; display: flex; justify-content: center; gap: 14px; }
.f1 .b1 { background: #172044; color: #fff; } .f1 .b2 { border: 1px solid #d9d4cc; background: #fff; }
.f1 .brand { left: 80px; top: 384px; }
.f1 .logo { display: flex; align-items: center; gap: 10px; font: 700 34px/1 "Bricolage Grotesque"; letter-spacing: -.02em; }
.f1 .logo i { width: 30px; height: 30px; background: #172044; clip-path: polygon(0 0, 35% 0, 65% 55%, 65% 0, 100% 0, 100% 100%, 65% 100%, 35% 45%, 35% 100%, 0 100%); }
.f1 .tag { margin-top: 22px; font: 400 16px/1.5 "JetBrains Mono"; color: #33405f; }
.f1 .soc { margin-top: 26px; color: #33405f; }
.f1 .cols { left: 700px; right: 80px; top: 386px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; font-size: 16px; color: #5a6380; }
.f1 .col b { font: 500 17px/1 "JetBrains Mono"; color: #172044; }
.f1 .rule { left: 80px; right: 80px; top: 586px; color: #172044; }
.f1 .meta { left: 80px; right: 80px; top: 604px; display: flex; justify-content: space-between; font: 400 15px/1 "JetBrains Mono"; color: #33405f; }`,
    html: `<div class="stage f1">
  ${horizonSVG("sv abs")}
  <h2>Plan less,<br>finish the week.</h2>
  <p class="abs sub">Join the teams who run their weeks on Tidewell, not on Monday panic.</p>
  <div class="abs btns"><span class="pill b1">Get started free →</span><span class="pill b2">Book a demo</span></div>
  <div class="abs brand"><span class="logo"><i></i>Tidewell</span><p class="tag">The calm operating system<br>for small teams.</p>${socials()}</div>
  <div class="abs cols">${col("Product", ["Features", "Planner", "Integrations", "Pricing"])}${col("Company", ["About", "Careers", "Journal", "Contact"])}${col("Help", ["Help centre", "Guides", "API", "Community"])}${col("Legal", ["Privacy", "Terms", "Cookies"])}</div>
  <span class="rule"></span>
  <div class="abs meta"><span>© 2026 Tidewell Labs</span><span>Made with care in Lahore</span></div>
</div>`,
  }),
  "scene-photo-sky": () => ({
    css: `.f2 { color: #2c342c; }
.f2 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 70%; }
.f2 .wash { position: absolute; inset: 0; background: linear-gradient(#e9eeec 0%, rgba(233, 238, 236, .92) 30%, rgba(233, 238, 236, .35) 52%, transparent 66%); }
.f2 .brand { left: 72px; top: 92px; }
.f2 .name { display: flex; align-items: center; gap: 12px; font: 400 40px/1 "Instrument Serif"; letter-spacing: .01em; }
.f2 .name i { width: 30px; height: 30px; border-radius: 50%; border: 2px solid currentColor; box-shadow: inset 0 0 0 5px #e9eeec, inset 0 0 0 30px currentColor; }
.f2 .st { margin-top: 28px; font: 400 30px/1.12 "Instrument Serif"; }
.f2 .cp { margin-top: 64px; font: 400 18px/1 "Instrument Serif"; }
.f2 .cols { right: 72px; top: 92px; display: grid; grid-template-columns: repeat(3, 190px); font: 400 23px/1 "Instrument Serif"; color: #46503f; }
.f2 .col { gap: 18px; } .f2 .col b { font: 400 30px/1 "Instrument Serif"; color: #2c342c; text-transform: uppercase; margin-bottom: 14px; font-weight: 400; }`,
    html: `<div class="stage f2">
  <img class="bg" src="${FPHOTO("lake", 1600)}" alt="">
  <span class="wash"></span>
  <div class="abs brand"><span class="name"><i></i>SAHN STUDIO</span><p class="st">A studio for brands with something to say.<br>Based in Lahore · Working worldwide</p><p class="cp">© 2026 Sahn Studio. All rights reserved.</p></div>
  <div class="abs cols">${col("Studio", ["About", "Approach", "Careers", "Press"])}${col("Work", ["Case studies", "Identity", "Digital", "Interiors"])}${col("Connect", ["Contact", "Instagram", "LinkedIn", "Newsletter"])}</div>
</div>`,
  }),
  "scene-photo-glass-bar": () => ({
    css: `.f3 { color: #fff; }
.f3 .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }
.f3 .tone { position: absolute; inset: 0; background: linear-gradient(rgba(110, 40, 70, .45), rgba(40, 20, 30, .25) 28%, rgba(26, 18, 22, .86) 42%, rgba(26, 18, 22, .86) 66%, rgba(26, 18, 22, .1) 84%, transparent); }
.f3 h2 { position: absolute; left: 0; right: 0; top: 42px; margin: 0; text-align: center; font: 300 70px/1 Fraunces; letter-spacing: -.01em; }
.f3 .sub { left: 0; right: 0; top: 132px; text-align: center; font-size: 18px; line-height: 1.55; opacity: .9; }
.f3 .go { left: 0; right: 0; top: 224px; display: flex; justify-content: center; }
.f3 .go span { background: #fff; color: #5a1f37; font-weight: 600; }
.f3 .stars { left: 0; right: 0; top: 300px; text-align: center; font-size: 15px; opacity: .85; letter-spacing: .02em; }
.f3 .brand { left: 160px; top: 410px; width: 230px; }
.f3 .logo { font: 700 32px/1 "Bricolage Grotesque"; letter-spacing: -.02em; }
.f3 .logo i { display: inline-block; width: 26px; height: 26px; border-radius: 50%; border: 3px solid #f3b24b; border-right-color: transparent; margin-right: 8px; vertical-align: -4px; }
.f3 .brand p { margin-top: 18px; font-size: 17px; line-height: 1.5; opacity: .9; }
.f3 .cols { left: 470px; right: 160px; top: 412px; display: grid; grid-template-columns: repeat(4, 1fr); font-size: 17px; }
.f3 .col b { font: 400 24px/1 Fraunces; margin-bottom: 12px; }
.f3 .gbar { left: 160px; right: 160px; bottom: 44px; height: 76px; display: flex; align-items: center; justify-content: space-between; padding: 0 28px; border-radius: 18px; background: rgba(255, 255, 255, .14); border: 1px solid rgba(255, 255, 255, .35); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); font-size: 19px; }
.f3 .gbar .soc i { width: 44px; height: 44px; border-color: rgba(255, 255, 255, .4); }`,
    html: `<div class="stage f3">
  <img class="bg" src="${FPHOTO("peaks", 1600)}" alt="">
  <span class="tone"></span>
  <h2>Plan the trip north</h2>
  <p class="abs sub">Every trip begins with a conversation. Tell us what you're looking for,<br>and we'll plan the valleys, the drivers and the quiet nights.</p>
  <div class="abs go"><span class="pill">Plan my trip</span></div>
  <p class="abs stars">★★★★★ &nbsp;4.9 from 1,020 reviews</p>
  <div class="abs brand"><span class="logo"><i></i>Safar</span><p>Slow trips through Hunza, Skardu and Chitral since 2011.</p></div>
  <div class="abs cols">${col("About", ["Our story", "Guides", "Philosophy", "Press"])}${col("Journeys", ["Signature trips", "Custom trips", "Small groups", "Seasons"])}${col("Valleys", ["Hunza", "Skardu", "Neelum", "Chitral"])}${col("Help", ["Terms", "Privacy", "Journal", "Contact"])}</div>
  <div class="abs gbar"><span>© 2026 Safar Journeys</span>${socials(["f", "ig", "yt"])}</div>
</div>`,
  }),
  // ---------------- edge-card ----------------
  "edge-card-breakout": () => ({
    css: `.f4 { background: linear-gradient(#e7eefc 0 46%, #fff 46%); color: #1a1d29; }
.f4 .card { left: 170px; right: 170px; top: 128px; height: 330px; border-radius: 24px; background: #4876e4; box-shadow: 0 30px 60px -40px rgba(40, 70, 160, .7); }
.f4 .obj { left: 300px; top: 30px; width: 250px; height: 400px; }
.f4 .body { position: absolute; left: 30px; top: 120px; width: 190px; height: 270px; border-radius: 44px 44px 30px 30px; background: linear-gradient(100deg, #8fc1ff, #d5eaff 45%, #9cc8ff 70%, #6ea4f0); box-shadow: inset -14px 0 24px rgba(30, 60, 140, .25), 0 30px 40px -24px rgba(10, 30, 90, .6); }
.f4 .label { position: absolute; left: 62px; top: 210px; width: 126px; height: 104px; border-radius: 14px; background: #fff; display: grid; place-items: center; font: 800 21px/1 "Bricolage Grotesque"; color: #2c55c4; text-align: center; }
.f4 .neck { position: absolute; left: 96px; top: 64px; width: 58px; height: 64px; border-radius: 10px 10px 0 0; background: #f2f6ff; box-shadow: inset -8px 0 10px rgba(30, 60, 140, .15); }
.f4 .head { position: absolute; left: 70px; top: 20px; width: 150px; height: 54px; border-radius: 12px 26px 8px 8px; background: #ff7a59; box-shadow: inset -10px -6px 12px rgba(120, 20, 0, .2); }
.f4 .nozzle { position: absolute; left: 200px; top: 30px; width: 40px; height: 18px; border-radius: 4px; background: #e85f3f; }
.f4 .trig { position: absolute; left: 84px; top: 70px; width: 22px; height: 54px; border-radius: 0 0 12px 12px; background: #e85f3f; transform: rotate(16deg); }
.f4 .sp { color: #fff; font-size: 26px; }
.f4 .copy { left: 680px; top: 176px; width: 470px; color: #fff; }
.f4 .copy h2 { margin: 0; font: 700 38px/1.15 "Bricolage Grotesque"; letter-spacing: -.015em; }
.f4 .copy p { margin: 16px 0 0; font-size: 17px; opacity: .92; }
.f4 .in { margin-top: 24px; height: 58px; width: 420px; border-radius: 999px; background: rgba(255, 255, 255, .18); border: 1px solid rgba(255, 255, 255, .4); display: flex; align-items: center; justify-content: space-between; padding: 0 6px 0 22px; font-size: 15px; color: rgba(255, 255, 255, .85); }
.f4 .in b { background: #fff; color: #1a1d29; height: 46px; padding: 0 22px; border-radius: 999px; display: grid; place-items: center; font-size: 15px; }
.f4 .small { margin-top: 18px; font-size: 13.5px; line-height: 1.55; opacity: .85; }
.f4 .brand { left: 230px; top: 530px; width: 300px; }
.f4 .logo { font: 800 30px/1 "Bricolage Grotesque"; letter-spacing: -.02em; display: flex; align-items: center; gap: 10px; }
.f4 .logo i { width: 34px; height: 34px; border-radius: 50% 50% 50% 8px; background: #4876e4; }
.f4 .brand p { margin-top: 16px; color: #5c6172; font-size: 15.5px; line-height: 1.55; }
.f4 .brand .soc { margin-top: 22px; }
.f4 .cols { left: 640px; right: 230px; top: 534px; display: grid; grid-template-columns: 1fr 1fr 1fr 1.4fr; gap: 20px; font-size: 16px; }
.f4 .col b { font-size: 19px; }
.f4 .rule { left: 0; right: 0; top: 790px; color: #1a1d29; }
.f4 .meta { left: 230px; right: 230px; top: 828px; display: flex; justify-content: space-between; font-size: 16px; color: #3b3f4c; }
.f4 .meta span:last-child { display: flex; gap: 34px; }`,
    html: `<div class="stage f4">
  <div class="abs card"></div>
  <div class="abs obj"><span class="neck"></span><span class="body"></span><span class="label">fresh<br>linen</span><span class="trig"></span><span class="head"></span><span class="nozzle"></span><span class="abs sp" style="left:250px;top:-10px">✦</span><span class="abs sp" style="left:226px;top:40px;font-size:16px">✦</span><span class="abs sp" style="left:-10px;top:250px;font-size:20px">✦</span></div>
  <div class="abs copy"><h2>Subscribe and get 20% off<br>your first deep clean</h2><p>One email a month: seasonal checklists and member prices.</p><div class="in"><span>✉ &nbsp;Your email</span><b>Subscribe</b></div><p class="small">Unsubscribe any time.<br>Read how we use your email in our <u>privacy policy</u>.</p></div>
  <div class="abs brand"><span class="logo"><i></i>Brightly</span><p>Home and office cleaning in Lahore, by trained, insured teams who arrive on time.</p>${socials(["f", "X", "ig", "in"], "color:#1a1d29")}</div>
  <div class="abs cols">${col("Company", ["About", "Our teams", "Careers", "Reviews"])}${col("Help", ["Help centre", "Bookings", "Rescheduling", "Feedback"])}${col("Services", ["Deep clean", "Move-out", "Offices", "Sofas"])}<div class="col"><b>Contact</b><span><span class="ic" style="color:#4876e4">☎</span>0300 123 4567</span><span><span class="ic" style="color:#4876e4">✉</span>hello@brightly.pk</span></div></div>
  <span class="rule"></span>
  <div class="abs meta"><span>© 2026 Brightly Services</span><span><span>Privacy</span><span>Terms</span><span>Sitemap</span></span></div>
</div>`,
  }),
  "edge-card-collage": () => ({
    css: `.f5 { background: #fff; color: #17151a; }
.f5 .card { left: 110px; right: 110px; top: 60px; height: 400px; border-radius: 16px; background: linear-gradient(100deg, #fffbd6 0%, #fff3c6 42%, #ffd8e4 74%, #ff9fc2 100%); border: 1.5px solid #f6d77a; }
.f5 h2 { position: absolute; left: 200px; top: 116px; margin: 0; font: 800 62px/1.08 "Bricolage Grotesque"; letter-spacing: -.025em; }
.f5 .sub { left: 200px; top: 262px; width: 520px; font-size: 21px; line-height: 1.5; color: #2c2a30; }
.f5 .go { left: 200px; top: 366px; background: #c25d86; color: #fff; border-radius: 8px; font-weight: 600; }
.f5 .ph1, .f5 .ph2 { position: absolute; background: #fff; padding: 11px; border-radius: 14px; box-shadow: 0 20px 40px -28px rgba(120, 40, 80, .6); }
.f5 .ph1 { left: 860px; top: 104px; width: 400px; height: 300px; } .f5 .ph2 { left: 770px; top: 220px; width: 340px; height: 220px; }
.f5 .ph1 img, .f5 .ph2 img { width: 100%; height: 100%; object-fit: cover; border-radius: 6px; }
.f5 .cols { left: 110px; right: 110px; top: 530px; display: grid; grid-template-columns: 1.5fr .8fr 1.1fr 1.5fr; gap: 40px; font-size: 16.5px; color: #2c2a30; }
.f5 .col b { font-size: 25px; color: #17151a; }
.f5 .col p { margin: 0; line-height: 1.5; }
.f5 .ul span { text-decoration: underline; text-underline-offset: 4px; }
.f5 .in { display: flex; height: 52px; border-radius: 6px; overflow: hidden; border: 1px solid #e2dde2; margin-top: 8px; }
.f5 .in span { flex: 1; display: flex; align-items: center; padding: 0 16px; color: #77717c; background: #f6f4f6; font-size: 15px; } .f5 .in b { background: #fadb3f; padding: 0 22px; display: grid; place-items: center; font-weight: 600; margin: 0; font-size: 16px; }
.f5 .rule { left: 110px; right: 110px; top: 812px; color: #17151a; }
.f5 .meta { left: 110px; right: 110px; top: 840px; display: flex; justify-content: space-between; align-items: center; font-size: 14.5px; color: #55505a; }
.f5 .meta .l { display: flex; align-items: center; gap: 22px; }
.f5 .mk { display: flex; align-items: center; gap: 8px; font: 800 20px/1 "Bricolage Grotesque"; color: #17151a; }
.f5 .mk i { width: 22px; height: 22px; border-radius: 4px; background: conic-gradient(#c25d86 0 50%, #fadb3f 0); }`,
    html: `<div class="stage f5">
  <div class="abs card"></div>
  <h2>Fill next month's<br>calendar.</h2>
  <p class="abs sub">We plan, build and run the marketing so your calendar fills itself. Tell us where you are.</p>
  <span class="abs pill go">Book a strategy call →</span>
  <figure class="ph1" style="margin:0"><img src="${FPHOTO("notes", 900)}" alt=""></figure>
  <figure class="ph2" style="margin:0"><img src="${FPHOTO("sketch", 800)}" alt=""></figure>
  <div class="abs cols">
    <div class="col"><b>Get in touch</b><p>Questions, or ready to start? Reach us any weekday.</p><span>☎ &nbsp;(042) 3577 1200</span><span>✉ &nbsp;hello@harfagency.pk</span><span>⌖ &nbsp;21 MM Alam Road, Lahore</span></div>
    ${col("Company", ["About", "Careers", "Our team"], "ul")}
    ${col("Services", ["Search", "Social media", "Analytics", "Paid ads", "Email"], "ul")}
    <div class="col"><b>Stay updated</b><p>One practical marketing note every other Friday.</p><div class="in"><span>Your email address</span><b>Subscribe</b></div>${socials(["in", "♪", "ig", "f", "X"], "margin-top:6px")}</div>
  </div>
  <span class="rule"></span>
  <div class="abs meta"><span class="l"><span class="mk"><i></i>Harf</span><span>Support</span><span>FAQ</span><span>Privacy</span><span>Terms</span></span><span>© 2026 Harf Agency</span></div>
</div>`,
  }),
  // ---------------- name-floor ----------------
  "name-band-subject": () => ({
    css: `.f6 { background: radial-gradient(120% 90% at 0% 0%, #1b9ad6 0 35%, #43b7e6 60%, #bfe6f6 100%); color: #1d2a26; }
.f6 .sheet { left: 56px; right: 56px; top: 40px; bottom: 30px; background: #fffdfb; border-radius: 30px; }
.f6 .nl { left: 140px; top: 100px; width: 470px; }
.f6 .in { height: 58px; border: 1.5px solid #ec6a2c; border-radius: 999px; display: flex; align-items: center; justify-content: space-between; padding: 0 5px 0 24px; color: #7a7470; font-size: 16px; }
.f6 .in b { background: #ec6a2c; color: #fff; height: 46px; padding: 0 24px; border-radius: 999px; display: grid; place-items: center; font-size: 15px; }
.f6 .nl p { margin: 20px 0 0; font-size: 17px; line-height: 1.6; color: #3a3632; }
.f6 .badges { margin-top: 16px; display: flex; gap: 22px; font-size: 16px; } .f6 .badges span::before { content: "✓"; color: #ec6a2c; margin-right: 8px; font-weight: 700; }
.f6 .cols { left: 800px; right: 140px; top: 104px; display: grid; grid-template-columns: .7fr 1fr; font-size: 16.5px; }
.f6 .col b { font: 800 22px/1 "Bricolage Grotesque"; }
.f6 .band { left: 96px; right: 96px; top: 430px; height: 320px; border-radius: 26px; background: #ec6a2c; overflow: hidden; }
.f6 .nm { position: absolute; left: 96px; right: 96px; top: 548px; text-align: center; font: 800 236px/.8 "Bricolage Grotesque"; letter-spacing: -.055em; color: #fff; white-space: nowrap; }
.f6 .nm.front span { color: transparent; } .f6 .nm.front span.k { color: #fff; }
.f6 .who { left: 760px; top: 300px; width: 380px; height: 450px; object-fit: cover; object-position: 50% 20%; -webkit-mask-image: radial-gradient(ellipse 48% 50% at 50% 54%, #000 58%, transparent 100%); mask-image: radial-gradient(ellipse 48% 50% at 50% 54%, #000 58%, transparent 100%); }
.f6 .plane { left: 420px; top: 330px; width: 220px; height: 140px; }
.f6 .meta { left: 140px; right: 140px; top: 790px; display: flex; justify-content: space-between; align-items: center; font-size: 16px; color: #3a3632; }
.f6 .meta .soc i { width: 40px; height: 40px; background: #1d2a26; color: #fff; border: 0; }`,
    html: `<div class="stage f6">
  <div class="abs sheet"></div>
  <div class="abs nl"><div class="in"><span>Your email address</span><b>Subscribe</b></div><p>Safe, loving, play-first childcare that grows with every child: weekly notes on what your little one did today.</p><div class="badges"><span>Safe &amp; secure</span><span>Licensed centre</span></div></div>
  <div class="abs cols">${col("Visit", ["Home", "About us", "Programmes", "Journal", "Contact"])}<div class="col"><b>Get in touch</b><span>12 Garden Lane, F-7/2<br>Islamabad</span><span>0300 555 0123</span><span>hello@littleoak.pk</span></div></div>
  <div class="abs band"></div>
  <p class="abs nm" aria-hidden="true">littleoak</p>
  <img class="abs who" src="${FPHOTO("boy", 900)}" alt="">
  <p class="abs nm front" aria-hidden="true"><span>little</span><span class="k">o</span><span>ak</span></p>
  <svg class="abs plane" viewBox="0 0 220 140" aria-hidden="true"><path d="M10 130 C 40 70, 90 120, 120 80 S 170 40, 176 34" fill="none" stroke="#1d2a26" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 7"/><path d="M168 10 L214 4 L186 48 L178 30 Z" fill="#f6d26b"/><path d="M168 10 L178 30 L186 48 L172 26 Z" fill="#e0b443"/></svg>
  <div class="abs meta"><span>Designed with families in Islamabad</span>${socials(["ig", "f", "X"])}<span>© 2026 Little Oak Early Years</span></div>
</div>`,
  }),
  "name-cropped-baseline": () => ({
    css: `.f7 { background: #131211; color: #efe9df; }
.f7 h2 { position: absolute; left: 72px; top: 92px; margin: 0; font: 400 76px/1 "Instrument Serif"; letter-spacing: -.015em; }
.f7 .mail { left: 72px; top: 288px; font: 400 26px/1 "Instrument Sans"; border-bottom: 1.5px solid #e2a14a; padding-bottom: 6px; }
.f7 .cols { right: 72px; top: 104px; display: grid; grid-template-columns: repeat(2, 200px); font-size: 17px; color: #a49d91; }
.f7 .col b { font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #efe9df; }
.f7 .meta { left: 72px; right: 72px; top: 438px; display: flex; justify-content: space-between; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #a49d91; }
.f7 .word { left: 34px; right: 0; bottom: -118px; font: 900 470px/1 Archivo; font-stretch: 100%; letter-spacing: -.06em; white-space: nowrap; color: #efe9df; }`,
    html: `<div class="stage f7">
  <h2>Have a building in mind?<br>Let's walk the site.</h2>
  <span class="abs mail">studio@sahn.pk</span>
  <div class="abs cols">${col("Explore", ["Projects", "Studio", "Writing", "Awards"])}${col("Social", ["Instagram", "LinkedIn", "Are.na"])}</div>
  <div class="abs meta"><span>© 2026 Sahn Architects</span><span>Lahore · 31.52° N</span><span>Now: a library in Multan</span></div>
  <p class="abs word" aria-hidden="true">SAHN</p>
</div>`,
  }),
  // ---------------- statement-close ----------------
  "statement-inline-photos": () => ({
    css: `.f8 { background: #141211; color: #f4efe9; }
.f8 h2 { position: absolute; left: 0; right: 0; top: 70px; margin: 0; text-align: center; font: 600 94px/1.02 Archivo; font-stretch: 92%; letter-spacing: -.035em; }
.f8 h2 .strip { display: inline-block; width: 1.5em; height: .64em; border-radius: 4px; background-size: cover; background-position: 50% 38%; vertical-align: .02em; margin: 0 .12em; }
.f8 .sub { left: 0; right: 0; top: 300px; text-align: center; font-size: 16px; font-weight: 500; }
.f8 .panel { left: 120px; right: 120px; top: 380px; bottom: 34px; border-radius: 12px; background: #2a2624; overflow: hidden; }
.f8 .sq { position: absolute; left: 330px; top: -40px; width: 380px; height: 600px; }
.f8 .brand { left: 190px; top: 444px; }
.f8 .wm { font: 800 76px/.9 "Bricolage Grotesque"; letter-spacing: -.04em; }
.f8 .sl { margin-top: 10px; font-size: 14px; font-weight: 600; line-height: 1.35; } .f8 .sl span { display: block; padding-left: 56px; }
.f8 .nl { left: 790px; top: 450px; width: 460px; }
.f8 .nl p { margin: 0 0 18px; font-size: 22px; line-height: 1.15; font-weight: 500; }
.f8 .in { display: flex; gap: 8px; } .f8 .in span { flex: 1; height: 50px; border: 1px solid #5d5754; border-radius: 4px; display: flex; align-items: center; padding: 0 18px; color: #9f9893; font-size: 14px; } .f8 .in b { background: #3f4fd8; height: 50px; padding: 0 24px; border-radius: 4px; display: grid; place-items: center; font-size: 14px; }
.f8 .cols { left: 190px; top: 628px; display: grid; grid-template-columns: 280px 240px; font-size: 14.5px; }
.f8 .col b { font-size: 22px; font-weight: 500; }
.f8 .two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 26px; }
.f8 .host { left: 790px; top: 628px; } .f8 .host b { font-size: 22px; font-weight: 500; }
.f8 .host div { margin-top: 18px; display: flex; align-items: center; gap: 12px; font-size: 12px; line-height: 1.3; border-bottom: 1px solid #8d8681; padding-bottom: 8px; width: 230px; }
.f8 .host i { width: 34px; height: 34px; border-radius: 50%; border: 2px solid #f4efe9; border-left-color: transparent; }
.f8 .meta { left: 190px; top: 810px; display: flex; gap: 160px; font-size: 12px; color: #c9c2bc; }
.f8 .sign { right: 170px; top: 676px; width: 110px; height: 170px; }`,
    html: `<div class="stage f8">
  <h2>Kinder <span class="strip" style="background-image:url(${FPHOTO("face", 500)})"></span> Closer<br><span class="strip" style="background-image:url(${FPHOTO("window", 500)})"></span> Care that stays.</h2>
  <p class="abs sub">Shaped by real lives, to make a real difference.</p>
  <div class="abs panel"><svg class="sq" viewBox="0 0 380 600" aria-hidden="true"><path d="M60 40 C 20 160, 340 120, 300 240 S 40 330, 120 440 S 300 520, 260 620" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="64" stroke-linecap="round"/></svg></div>
  <div class="abs brand"><span class="wm">saya</span><p class="sl">Fewer gaps.<span>More help.</span></p></div>
  <div class="abs nl"><p>Get Pakistan's mental health news<br>and open roles, once a month:</p><div class="in"><span>Email address</span><b>Subscribe</b></div></div>
  <div class="abs cols"><div class="col"><b>Navigation</b><div class="two"><span>Who we are</span><span>Our approach</span><span>Services</span><span>Partners</span></div></div>${col("Connect", ["Instagram", "LinkedIn", "X"])}</div>
  <div class="abs host"><b>Saya is hosted by:</b><div><i></i><span>The Riverside Institute<br>of Mental Health Research</span></div></div>
  <div class="abs meta"><span>© 2026 Saya. All rights reserved.</span><span>Site by Harf</span></div>
  <svg class="abs sign" viewBox="0 0 110 170" fill="none" stroke="#f4efe9" stroke-width="1.6" aria-hidden="true"><path d="M50 10 V168 M62 10 V168"/><path d="M20 30 H96 L106 42 L96 54 H20 Z"/><path d="M90 70 H14 L4 82 L14 94 H90 Z"/><path d="M26 108 H92 L100 118 L92 128 H26 Z"/></svg>
</div>`,
  }),
  "statement-glow-panel": () => ({
    css: `.f9 { background: radial-gradient(60% 40% at 50% 0%, #3a1a08 0%, #0d0806 70%); color: #f6efe8; }
.f9 .panel { left: 150px; right: 150px; top: 40px; height: 500px; border-radius: 22px; background: radial-gradient(60% 70% at 50% 0%, rgba(255, 110, 30, .26), transparent 70%), #110906; border: 1px solid rgba(255, 140, 60, .16); overflow: hidden; }
.f9 .glow { left: 672px; top: 40px; width: 96px; height: 4px; border-radius: 2px; background: #ff6a1a; box-shadow: 0 0 24px 6px rgba(255, 106, 26, .6); }
.f9 .arc { position: absolute; width: 900px; height: 1100px; border-radius: 50%; border: 1.5px solid rgba(255, 120, 40, .42); }
.f9 .spot { position: absolute; width: 140px; height: 70px; border-radius: 50%; background: radial-gradient(closest-side, rgba(255, 150, 60, .95), rgba(255, 90, 20, .35) 50%, transparent); filter: blur(2px); }
.f9 h2 { position: absolute; left: 0; right: 0; top: 160px; margin: 0; text-align: center; font: 800 58px/1.08 Archivo; font-stretch: 112%; letter-spacing: -.03em; }
.f9 .sub { left: 0; right: 0; top: 302px; text-align: center; font-size: 18px; line-height: 1.6; color: #cdbfb3; }
.f9 .go { left: 0; right: 0; top: 386px; display: flex; justify-content: center; } .f9 .go span { background: #f26a1b; color: #fff; border-radius: 10px; font-weight: 600; box-shadow: inset 0 2px 0 rgba(255, 255, 255, .25), 0 10px 30px -10px rgba(242, 106, 27, .8); }
.f9 .brand { left: 200px; top: 612px; width: 300px; }
.f9 .logo { font: 600 34px/1 "Bricolage Grotesque"; display: flex; gap: 12px; align-items: center; } .f9 .logo i { color: #f26a1b; font-style: normal; font-size: 40px; }
.f9 .brand p { margin-top: 18px; color: #cdbfb3; font-size: 16px; line-height: 1.6; }
.f9 .brand .soc { margin-top: 22px; color: #cdbfb3; } .f9 .brand .soc i { width: 38px; height: 38px; border-color: #3a302b; }
.f9 .cols { left: 610px; right: 200px; top: 614px; display: grid; grid-template-columns: 1fr 1fr 1.3fr; font-size: 16px; color: #d9cec4; }
.f9 .col b { font-size: 22px; color: #f6efe8; } .f9 .col .ic { color: #f26a1b; }
.f9 .meta { left: 0; right: 0; top: 862px; text-align: center; font-size: 14px; color: #8a7d73; }`,
    html: `<div class="stage f9">
  <div class="abs panel"><span class="arc" style="left:-640px;top:-120px"></span><span class="arc" style="right:-640px;top:-120px"></span><span class="spot" style="left:250px;top:440px"></span><span class="spot" style="right:250px;top:440px"></span></div>
  <span class="abs glow"></span>
  <h2>Ready to close more<br>deals this quarter?</h2>
  <p class="abs sub">Forecasts you can defend, pipelines that update themselves.<br>Start a 14-day trial with your own CRM data.</p>
  <div class="abs go"><span class="pill">Start the trial</span></div>
  <div class="abs brand"><span class="logo"><i>✳</i>Qaafla</span><p>Sales forecasting for teams that sell in more than one city.</p>${socials(["f", "ig", "X", "in"])}</div>
  <div class="abs cols">${col("Company", ["About", "Customers", "Contact"])}${col("Resources", ["Features", "Journal", "Case studies", "Pricing", "Status"])}<div class="col"><b>Get in touch</b><span><span class="ic">⌖</span>Arfa Tower, Lahore</span><span><span class="ic">☎</span>+92 42 111 222 333</span><span><span class="ic">✉</span>sales@qaafla.com</span></div></div>
  <p class="abs meta">© 2026 Qaafla Technologies. All rights reserved.</p>
</div>`,
  }),
  // ---------------- app-close ----------------
  "app-fan-screens": () => {
    const screen = (title, tint = "") => `<div class="scr"><div class="top${tint}"><span class="mono" style="font-size:10px;opacity:.85">9:41</span><b>${title}</b></div><div class="grid">${["Flights", "Hotels", "Visas", "Tours", "Trains", "eSIM", "Bills", "Gifts"].map((x) => `<span><i></i>${x}</span>`).join("")}</div></div>`;
    return {
      css: `.f10 { background: #f7efe6; color: #1b1712; }
.f10 h2 { position: absolute; left: 0; right: 0; top: 52px; margin: 0; text-align: center; font: 600 62px/1 Fraunces; letter-spacing: -.02em; }
.f10 .sub { left: 0; right: 0; top: 136px; text-align: center; font-size: 19px; line-height: 1.55; color: #3d362e; }
.f10 .badges { left: 0; right: 0; top: 208px; display: flex; justify-content: center; gap: 18px; }
.f10 .bd { height: 58px; padding: 0 20px; border-radius: 10px; background: #0d0d0d; color: #fff; display: flex; align-items: center; gap: 12px; font: 600 22px/1 "Instrument Sans"; } .f10 .bd small { display: block; font-size: 10.5px; font-weight: 500; letter-spacing: .04em; }
.f10 .fan { left: 0; right: 0; top: 304px; height: 372px; overflow: hidden; }
.f10 .scr { position: absolute; left: 50%; top: 0; width: 230px; height: 400px; margin-left: -115px; border-radius: 30px; background: #fff; overflow: hidden; box-shadow: 0 20px 50px -30px rgba(90, 50, 10, .6); border: 5px solid #fff; }
.f10 .top { height: 150px; background: linear-gradient(160deg, #ffa53a, #ff7a1a); color: #fff; padding: 14px 16px; display: grid; align-content: space-between; } .f10 .top b { font: 600 19px/1.1 "Instrument Sans"; }
.f10 .top.b { background: linear-gradient(160deg, #ffbf75, #ff9b4a); }
.f10 .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 12px; } .f10 .grid span { display: grid; justify-items: center; gap: 6px; font-size: 9px; color: #6d655c; padding: 8px 0; border-radius: 10px; box-shadow: 0 2px 8px rgba(0, 0, 0, .06); } .f10 .grid i { width: 20px; height: 20px; border-radius: 6px; border: 1.5px solid #ff8a2a; }
.f10 .fade { left: 0; right: 0; top: 470px; height: 220px; background: linear-gradient(rgba(247, 239, 230, 0), #f7efe6 80%); }
.f10 .brand { left: 160px; top: 676px; width: 320px; }
.f10 .logo { font: 600 24px/1 "Instrument Sans"; } .f10 .logo i { font-style: normal; color: #ff7a1a; margin-right: 6px; }
.f10 .brand p { margin-top: 12px; font-size: 15.5px; line-height: 1.55; color: #3d362e; }
.f10 .sq { margin-top: 12px; display: flex; gap: 10px; } .f10 .sq i { width: 34px; height: 34px; border-radius: 8px; background: #ffe2c9; color: #ff7a1a; display: grid; place-items: center; font: 600 12px/1 "Instrument Sans"; font-style: normal; }
.f10 .cols { left: 620px; right: 160px; top: 680px; display: grid; grid-template-columns: .9fr .9fr 1.4fr; font-size: 16px; color: #3d362e; } .f10 .col { gap: 10px; } .f10 .col b { font-size: 19px; color: #1b1712; } .f10 .col .ic { color: #ff7a1a; }
.f10 .meta { left: 0; right: 0; top: 872px; text-align: center; font-size: 13px; color: #6d655c; }`,
      html: `<div class="stage f10">
  <h2>Your whole trip in one app</h2>
  <p class="abs sub">Flights, hotels, tours and visa help in a few taps,<br>with live gate changes on the day.</p>
  <div class="abs badges"><span class="bd">▶<span><small>GET IT ON</small>Google Play</span></span><span class="bd"><span><small>Download on the</small>App Store</span></span></div>
  <div class="abs fan">
    <div style="transform:translateX(-420px) translateY(70px) rotate(-14deg) scale(.82);opacity:.75;position:absolute;inset:0">${screen("Gift cards", " b")}</div>
    <div style="transform:translateX(420px) translateY(70px) rotate(14deg) scale(.82);opacity:.75;position:absolute;inset:0">${screen("Shop", " b")}</div>
    <div style="transform:translateX(-230px) translateY(26px) rotate(-7deg) scale(.92);position:absolute;inset:0">${screen("Hotels in Hunza")}</div>
    <div style="transform:translateX(230px) translateY(26px) rotate(7deg) scale(.92);position:absolute;inset:0">${screen("Where to fly?")}</div>
    <div style="position:absolute;inset:0">${screen("Welcome back, Saha")}</div>
  </div>
  <span class="abs fade"></span>
  <div class="abs brand"><span class="logo"><i>✈</i>Udaan</span><p>Planning trips for Pakistani families since 2009, from Skardu to Istanbul.</p><span class="sq"><i>f</i><i>X</i><i>ig</i><i>in</i></span></div>
  <div class="abs cols">${col("Plan", ["About", "Packages", "Destinations", "Contact"])}${col("Help", ["FAQs", "Terms", "Privacy", "Bookings"])}<div class="col"><b>Contact us</b><span><span class="ic">⌖</span>14 Mall Road, Lahore</span><span><span class="ic">☎</span>+92 42 3600 0000</span><span><span class="ic">✉</span>hello@udaan.pk</span></div></div>
  <p class="abs meta">© 2026 Udaan Travel. All rights reserved.</p>
</div>`,
    };
  },
  // ---------------- visit-info ----------------
  "visit-quote-band": () => ({
    css: `.f11 { background: #0c0f0d; color: #f2f2ee; }
.f11 .band { left: 0; right: 0; top: 0; height: 330px; overflow: hidden; }
.f11 .band img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 45%; }
.f11 .band::after { content: ""; position: absolute; inset: 0; background: rgba(8, 14, 10, .45); }
.f11 blockquote { position: absolute; z-index: 1; left: 0; right: 0; top: 92px; margin: 0; text-align: center; font: 600 31px/1.3 "Bricolage Grotesque"; letter-spacing: -.01em; }
.f11 blockquote cite { display: block; margin-top: 22px; font: 600 15px/1 "Instrument Sans"; font-style: normal; opacity: .9; }
.f11 .logo { left: 150px; top: 404px; font: 800 46px/1 Archivo; letter-spacing: .02em; } .f11 .logo small { display: block; margin-top: 14px; font: 600 15px/1 "Instrument Sans"; letter-spacing: 0; }
.f11 .contact { right: 150px; top: 404px; text-align: right; font: 400 30px/1.4 "Instrument Sans"; }
.f11 .rule { left: 150px; right: 150px; color: #f2f2ee; }
.f11 .cols { left: 150px; right: 150px; top: 586px; display: grid; grid-template-columns: repeat(4, 1fr); font-size: 15.5px; color: #b9bdb7; } .f11 .col { gap: 8px; } .f11 .col b { font-size: 18px; color: #f2f2ee; }
.f11 .meta { left: 150px; right: 150px; top: 818px; display: flex; justify-content: space-between; font-size: 15px; color: #b9bdb7; } .f11 .meta span:last-child { display: flex; gap: 26px; }`,
    html: `<div class="stage f11">
  <div class="abs band"><img src="${FPHOTO("ridge", 1600)}" alt=""></div>
  <blockquote>“Move slowly enough to notice the breath,<br>and the rest of the day follows it.”<cite>Master Lin Wei</cite></blockquote>
  <p class="abs logo">STILLWATER<small>Tai chi &amp; qigong school, Lahore</small></p>
  <p class="abs contact">+92 300 486 2210<br>hello@stillwater.pk</p>
  <span class="rule" style="top:538px"></span>
  <div class="abs cols"><div class="col"><b>About us</b><span>Small classes, taught by<br>teachers with 20 years of practice.</span></div><div class="col"><b>Open hours</b><span>Mon–Fri &nbsp;7am – 9pm</span><span>Saturday &nbsp;8am – 2pm</span><span>Sunday &nbsp;closed</span></div><div class="col"><b>Address</b><span>House 9, Street 4</span><span>Cavalry Ground</span><span>Lahore</span></div>${col("Follow us", ["Instagram", "YouTube", "WhatsApp"])}</div>
  <span class="rule" style="top:770px"></span>
  <div class="abs meta"><span>© 2026 Stillwater School</span><span><span>Privacy</span><span>Terms</span></span></div>
</div>`,
  }),
  "visit-map-hours": () => ({
    css: `.f12 { background: #2b1d16; color: #f3e7d3; }
.f12 h2 { position: absolute; left: 96px; top: 80px; margin: 0; font: 400 136px/.9 Fraunces; letter-spacing: -.035em; }
.f12 .addr { left: 100px; top: 236px; font-size: 22px; line-height: 1.5; }
.f12 .open { left: 100px; top: 340px; display: inline-flex; align-items: center; gap: 10px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #b9e0a5; } .f12 .open::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: #8fd16a; box-shadow: 0 0 0 4px rgba(143, 209, 106, .2); }
.f12 .btns { left: 96px; top: 396px; display: flex; gap: 12px; } .f12 .b1 { background: #e0913a; color: #2b1d16; font-weight: 600; } .f12 .b2 { border: 1px solid rgba(243, 231, 211, .4); }
.f12 .map { left: 610px; top: 84px; width: 420px; height: 380px; border-radius: 18px; overflow: hidden; background: #3a2a21; }
.f12 .hours { left: 1080px; top: 92px; width: 280px; font-size: 16px; } .f12 .hours caption { text-align: left; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #c6b49b; padding-bottom: 14px; }
.f12 .hours { border-collapse: collapse; } .f12 .hours td { padding: 11px 8px; border-top: 1px solid rgba(243, 231, 211, .14); font-variant-numeric: tabular-nums; } .f12 .hours td:last-child { text-align: right; }
.f12 .hours tr.t td { background: rgba(224, 145, 58, .16); color: #ffcf96; } .f12 .hours tr.t td:first-child { border-radius: 6px 0 0 6px; } .f12 .hours tr.t td:last-child { border-radius: 0 6px 6px 0; }
.f12 .rule { left: 96px; right: 96px; top: 560px; color: #f3e7d3; }
.f12 .links { left: 96px; top: 602px; display: flex; gap: 40px; font-size: 18px; }
.f12 .meta { left: 96px; right: 96px; top: 820px; display: flex; justify-content: space-between; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #c6b49b; }
.f12 .wm { right: 96px; top: 592px; font: 600 italic 44px/1 Fraunces; }`,
    html: `<div class="stage f12">
  <h2>Find us</h2>
  <p class="abs addr">12 Main Boulevard, Gulberg III<br>Lahore, beside Liberty roundabout</p>
  <span class="abs open">Open now · until 11pm</span>
  <div class="abs btns"><span class="pill b1">Book a table</span><span class="pill b2">Get directions ↗</span></div>
  <svg class="abs map" viewBox="0 0 420 380" aria-hidden="true"><rect width="420" height="380" fill="#3a2a21"/><path d="M0 120 H420 M0 270 H420 M120 0 V380 M300 0 V380" stroke="#5a4334" stroke-width="18"/><path d="M0 40 L420 330" stroke="#6a4f3c" stroke-width="26"/><circle cx="210" cy="198" r="44" fill="none" stroke="#6a4f3c" stroke-width="16"/><rect x="320" y="20" width="90" height="80" rx="10" fill="#4a5a35"/><text x="330" y="66" font-family="JetBrains Mono" font-size="11" fill="#c9d6a8">PARK</text><text x="138" y="112" font-family="JetBrains Mono" font-size="11" fill="#c6b49b">MAIN BLVD</text><g transform="translate(232 150)"><path d="M0 0 C -22 0 -30 22 -18 38 L0 62 L18 38 C30 22 22 0 0 0 Z" fill="#e0913a"/><circle cy="22" r="8" fill="#2b1d16"/></g></svg>
  <table class="abs hours"><caption>Opening hours</caption><tr><td>Mon – Thu</td><td>8am – 11pm</td></tr><tr class="t"><td>Friday</td><td>8am – 12am</td></tr><tr><td>Saturday</td><td>9am – 12am</td></tr><tr><td>Sunday</td><td>9am – 10pm</td></tr></table>
  <span class="rule"></span>
  <div class="abs links"><span>Menu</span><span>Our beans</span><span>Jobs</span><span>Instagram</span></div>
  <p class="abs wm">Goofy Jin</p>
  <div class="abs meta"><span>© 2026 Goofy Jin Coffee</span><span>Roasted in Lahore</span></div>
</div>`,
  }),
  // ---------------- quiet-line ----------------
  "quiet-email-headline": () => ({
    css: `.f13 { background: #efe9df; color: #1c1915; }
.f13 .rule { left: 72px; right: 72px; top: 150px; color: #1c1915; }
.f13 .k { left: 72px; top: 196px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #6f685d; }
.f13 .mail { left: 64px; top: 262px; font: 400 166px/1 "Instrument Serif"; letter-spacing: -.035em; white-space: nowrap; }
.f13 .mail::after { content: ""; position: absolute; left: 8px; right: 0; bottom: 4px; height: 3px; background: #b5562f; }
.f13 .avail { left: 72px; top: 520px; font-size: 22px; } .f13 .avail span { color: #b5562f; }
.f13 .meta { left: 72px; right: 72px; top: 810px; display: flex; justify-content: space-between; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #6f685d; } .f13 .meta span:first-child { display: flex; gap: 32px; color: #1c1915; }`,
    html: `<div class="stage f13">
  <span class="rule"></span>
  <p class="abs k">New commissions</p>
  <p class="abs mail">hello@noorframe.pk</p>
  <p class="abs avail"><span>●</span> Booking weddings from March 2027</p>
  <div class="abs meta"><span><span>Instagram</span><span>Vimeo</span><span>Pinterest</span></span><span>Lahore · © 2026 Noorframe</span></div>
</div>`,
  }),
  "quiet-next-page": () => ({
    css: `.f14 { background: #f4f1ea; color: #1c1a16; }
.f14 .prev { left: 72px; top: 70px; width: 620px; font: 400 22px/1.5 "Instrument Serif"; color: #6f685d; }
.f14 .rule { left: 72px; right: 72px; top: 330px; color: #1c1a16; }
.f14 .k { left: 72px; top: 372px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .1em; text-transform: uppercase; color: #6f685d; }
.f14 .nx { left: 64px; top: 420px; font: 400 196px/.95 "Instrument Serif"; letter-spacing: -.04em; white-space: nowrap; }
.f14 .nx span { display: inline-block; margin-left: 28px; font-family: "Instrument Sans"; font-size: 120px; transform: translateY(-14px); }
.f14 .peek { left: 1040px; top: 360px; width: 280px; height: 350px; object-fit: cover; transform: rotate(3deg); box-shadow: 0 30px 50px -30px rgba(0, 0, 0, .5); }
.f14 .cur { left: 1010px; top: 520px; width: 18px; height: 18px; border-radius: 50%; background: #1c1a16; box-shadow: 0 0 0 6px rgba(28, 26, 22, .15); }
.f14 .meta { left: 72px; right: 72px; top: 820px; display: flex; gap: 40px; font-size: 15px; color: #45403a; } .f14 .meta span:last-child { margin-left: auto; }`,
    html: `<div class="stage f14">
  <p class="abs prev">…and the courtyard stays the coolest room in the house, even in June. The next page shows how we get there, drawing by drawing.</p>
  <span class="rule"></span>
  <p class="abs k">Next</p>
  <p class="abs nx">Our process<span>→</span></p>
  <img class="abs peek" src="${FPHOTO("courtyard", 700)}" alt="">
  <span class="abs cur"></span>
  <div class="abs meta"><span>studio@khaka.pk</span><span>Instagram</span><span>LinkedIn</span><span>© 2026 Khaka Architects</span></div>
</div>`,
  }),
  "quiet-clock-locations": () => ({
    css: `.f15 { background: #10110f; color: #ecebe4; }
.f15 h2 { position: absolute; left: 72px; top: 90px; margin: 0; font: 400 118px/.95 "Instrument Serif"; letter-spacing: -.03em; }
.f15 .cities { left: 72px; right: 72px; top: 420px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.f15 .city { border-top: 1px solid #3b3c37; padding-top: 22px; font-size: 16px; line-height: 1.6; color: #a7a69d; }
.f15 .city b { display: flex; justify-content: space-between; font: 500 14px/1 "JetBrains Mono"; letter-spacing: .08em; color: #ecebe4; margin-bottom: 18px; }
.f15 .city b em { font-style: normal; } .f15 .city b em::after { content: " ●"; color: #c8f560; }
.f15 .soc2 { left: 72px; top: 690px; display: flex; gap: 40px; font-size: 20px; }
.f15 .meta { left: 72px; right: 72px; top: 820px; display: flex; justify-content: space-between; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #a7a69d; } .f15 .meta b { color: #ecebe4; }`,
    html: `<div class="stage f15">
  <h2>We build the tools<br>people keep open.</h2>
  <div class="abs cities"><div class="city"><b>LAHORE<em>14:32:07</em></b>4th floor, Arfa Tower<br>lahore@byteforge.dev</div><div class="city"><b>DUBAI<em>13:32:07</em></b>Hub 71, Al Khatem Tower<br>dubai@byteforge.dev</div><div class="city"><b>BERLIN<em>11:32:07</em></b>Torstraße 140<br>berlin@byteforge.dev</div></div>
  <div class="abs soc2"><span>GitHub</span><span>LinkedIn</span><span>X</span><span>Changelog</span></div>
  <div class="abs meta"><b>BYTEFORGE</b><span>© 2026 · Status: all systems normal</span></div>
</div>`,
  }),
  // ---------------- directory ----------------
  "directory-newsletter": () => ({
    css: `.f16 { background: #f1eee8; color: #1b1a17; }
.f16 .nl { left: 96px; right: 96px; top: 120px; display: flex; justify-content: space-between; align-items: center; padding-bottom: 46px; border-bottom: 1px solid #d8d3c9; }
.f16 .nl h2 { margin: 0; font: 400 40px/1.1 Fraunces; letter-spacing: -.01em; max-width: 560px; }
.f16 .in { display: flex; width: 520px; height: 56px; border: 1px solid #1b1a17; } .f16 .in span { flex: 1; display: flex; align-items: center; padding: 0 18px; color: #77716a; } .f16 .in b { background: #1b1a17; color: #f1eee8; padding: 0 28px; display: grid; place-items: center; }
.f16 .cols { left: 96px; right: 96px; top: 304px; display: grid; grid-template-columns: repeat(6, 1fr); font-size: 15px; color: #4c4842; } .f16 .col { gap: 12px; } .f16 .col b { color: #1b1a17; font-size: 15px; }
.f16 .row { left: 96px; right: 96px; top: 668px; display: flex; justify-content: space-between; align-items: center; padding-top: 30px; border-top: 1px solid #d8d3c9; }
.f16 .sel { height: 44px; padding: 0 18px; border: 1px solid #b9b3a8; border-radius: 999px; display: flex; align-items: center; gap: 10px; font-size: 14px; }
.f16 .pay { display: flex; gap: 10px; } .f16 .pay i { font-style: normal; height: 30px; padding: 0 12px; border-radius: 5px; background: #fff; border: 1px solid #ddd8cf; display: grid; place-items: center; font: 700 11px/1 "Instrument Sans"; letter-spacing: .04em; color: #3c3933; }
.f16 .legal { left: 96px; right: 96px; top: 800px; display: flex; justify-content: space-between; font-size: 13px; color: #77716a; line-height: 1.6; }
.f16 .legal b { font: 700 18px/1 "Bricolage Grotesque"; letter-spacing: .12em; color: #1b1a17; margin-right: 16px; } .f16 .legal span:last-child { display: flex; gap: 24px; }`,
    html: `<div class="stage f16">
  <div class="abs nl"><h2>New drops a day early, and nothing else.</h2><div class="in"><span>Email address</span><b>Join</b></div></div>
  <div class="abs cols">${col("Shop", ["Kurtas", "Shirts", "Trousers", "Knitwear", "Shawls", "Gift cards", "Sale"])}${col("Help", ["Delivery", "Returns", "Size guide", "Care", "Contact"])}${col("Orders", ["Track an order", "Exchanges", "Gift wrapping", "Bulk orders"])}${col("About", ["Our story", "Workshops", "Journal", "Careers"])}${col("Stores", ["Lahore", "Karachi", "Islamabad", "Stockists"])}${col("Follow", ["Instagram", "Pinterest", "TikTok", "YouTube"])}</div>
  <div class="abs row"><span class="sel">Pakistan · PKR ▾</span><span class="pay"><i>VISA</i><i>MASTERCARD</i><i>JAZZCASH</i><i>EASYPAISA</i><i>COD</i></span></div>
  <div class="abs legal"><span><b>KAARVAN</b>© 2026 Kaarvan Clothing (Pvt) Ltd · NTN 1234567-8</span><span><span>Privacy</span><span>Terms</span><span>Cookies</span><span>Accessibility</span></span></div>
</div>`,
  }),
};
