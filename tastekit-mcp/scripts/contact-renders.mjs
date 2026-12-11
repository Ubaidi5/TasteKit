// Live renders of every contact recipe for the Contact Lab, drawn on the same 1440×900 stage as the hero renders
// (BASE_CSS), with real photos from Unsplash (each one checked by eye on a contact sheet) and CSS/SVG drawings (the
// maps are drawn, never embedded). Every class inside a render starts with `cb` (desktop) so nothing collides with
// the shared lab chrome or other labs. Businesses, people, numbers, addresses and prices are invented placeholders;
// the forms are pictures of forms, with their labels, errors and states drawn in.

const U = (id, w = 900, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  // people (portraits, used only where the recipe shows the real person who answers)
  ayesha: "photo-1607746882042-944635dfe10e", bilal: "photo-1544723795-3fb6469f5b39", nadia: "photo-1573496359142-b8d87734a5a2",
  drSara: "photo-1559839734-2b71ea197ec2", drImran: "photo-1612349317150-e413f6a5b16d", usman: "photo-1622253692010-333f2da6031d",
  // places
  dining: "photo-1414235077428-338989a2e8c0", dinner: "photo-1528605248644-14dd04022da1", terrace: "photo-1559925393-8be0ec4767c8",
  cafe: "photo-1554118811-1e0d58224f24", villaPool: "photo-1566073771259-6a8506099945", house: "photo-1600585154526-990dced4db0d",
  clinic: "photo-1629909613654-28e377c37b09", wedding: "photo-1606216794074-735e91aa2c92", classroom: "photo-1509062522246-3755977927d7",
  // a pre-owned Toyota Camry, shown as what it is
  camry: "photo-1621007947382-bb3c3994e3fb",
};
export const CPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls = "", w = 800, alt = "", extra = "") => `<img class="${cls}" src="${CPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
export const cface = (k, size = 48, cls = "") => `<img class="${cls}" src="${CPHOTO(k, size * 3, `&h=${size * 3}&crop=faces`)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover">`;

/** A drawn street map (SVG, no tiles): blocks, two main roads, a roundabout and a park. Pins are added by the render. */
export const STREETS = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
<rect width="800" height="500" fill="currentColor" fill-opacity=".04"/>
<path d="M0 300C160 290 260 250 400 250S640 300 800 280" stroke="currentColor" stroke-opacity=".28" stroke-width="16"/>
<path d="M330 0C350 120 380 180 400 250S420 420 440 500" stroke="currentColor" stroke-opacity=".28" stroke-width="12"/>
<circle cx="400" cy="250" r="34" stroke="currentColor" stroke-opacity=".28" stroke-width="12"/>
<path d="M0 120h800M0 400h800M120 0v500M560 0v500M690 0v500M230 0v500" stroke="currentColor" stroke-opacity=".12" stroke-width="5"/>
<path d="M600 60h70v110h-70zM460 330h80v50h-80zM150 150h60v80h-60z" fill="currentColor" fill-opacity=".08"/>
<path d="M30 30h170v70H30z" fill="#7fae7a" fill-opacity=".25"/>
</svg>`;

/** A stand-in QR code (21×21 modules with the three finder squares), deterministic. */
export const QR = (size = 168, fg = "#111") => {
  const n = 21, c = size / n;
  let r = "", seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const finder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rnd() > 0.52) r += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}"/>`;
  const box = (x, y) => `<rect x="${x * c + c / 2}" y="${y * c + c / 2}" width="${6 * c}" height="${6 * c}" fill="none" stroke="${fg}" stroke-width="${c}"/><rect x="${(x + 2) * c}" y="${(y + 2) * c}" width="${3 * c}" height="${3 * c}"/>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" fill="${fg}" aria-hidden="true">${r}${box(0, 0)}${box(n - 7, 0)}${box(0, n - 7)}</svg>`;
};
export const WA = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2s.2-1.1.1-1.2-.2-.2-.4-.3z"/></svg>`;

export const CONTACT_BASE_CSS = `
.stage[class*=" cb"] { box-sizing: border-box; }
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure, .stage dl, .stage dd, .stage dt, .stage table, .stage address { margin: 0; padding: 0; font-style: normal; }
.stage li { list-style: none; }
.stage .cbx-cap { font: 500 12px/1.3 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .cbx-tn { font-variant-numeric: tabular-nums; }
.stage .cbx-cover { width: 100%; height: 100%; object-fit: cover; }
.stage .cbx-f { display: grid; gap: 7px; }
.stage .cbx-l { font-size: 14px; font-weight: 600; }
.stage .cbx-l small { font-weight: 400; opacity: .6; margin-left: 6px; font-size: 13px; }
.stage .cbx-i { display: flex; align-items: center; height: 50px; padding: 0 16px; border: 1px solid rgba(0,0,0,.22); border-radius: 10px; font-size: 16px; background: #fff; color: #1a1a1a; }
.stage .cbx-i.ph { color: rgba(0,0,0,.4); } .stage .cbx-i.ta { height: 110px; align-items: flex-start; padding-top: 14px; }
.stage .cbx-i.sel::after { content: "▾"; margin-left: auto; opacity: .55; }
.stage .cbx-i.err { border-color: #b3261e; box-shadow: 0 0 0 3px rgba(179,38,30,.12); }
.stage .cbx-e { font-size: 13.5px; color: #b3261e; display: flex; gap: 6px; } .stage .cbx-e::before { content: "!"; display: inline-grid; place-items: center; width: 17px; height: 17px; border-radius: 50%; background: #b3261e; color: #fff; font-size: 11px; font-weight: 700; flex: none; margin-top: 1px; }
.stage .cbx-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 52px; padding: 0 26px; border-radius: 999px; font-weight: 600; font-size: 16px; white-space: nowrap; }
.stage .cbx-chip { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 44px; padding: 0 16px; border-radius: 99px; font-size: 15px; font-weight: 500; border: 1px solid rgba(0,0,0,.2); white-space: nowrap; }
.stage .cbx-chip.on { background: #17181a; color: #fff; border-color: #17181a; }
.stage .cbx-x { text-decoration: line-through; opacity: .35; }
.stage .cbx-note { font-size: 13.5px; opacity: .65; display: flex; gap: 8px; align-items: center; }
.stage .cbx-note::before { content: ""; width: 12px; height: 14px; flex: none; border: 1.6px solid currentColor; border-radius: 3px 3px 2px 2px; box-shadow: inset 0 -6px 0 -4px currentColor; }
.stage .cbx-pin { position: absolute; width: 34px; height: 34px; margin: -34px 0 0 -17px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: grid; place-items: center; box-shadow: 0 6px 14px -6px rgba(0,0,0,.5); }
.stage .cbx-pin b { transform: rotate(45deg); font: 700 13px "JetBrains Mono"; color: #fff; }
`;

const f = (label, value, o = {}) => `<div class="cbx-f"><span class="cbx-l">${label}${o.hint ? `<small>${o.hint}</small>` : ""}</span><span class="cbx-i${o.ph ? " ph" : ""}${o.ta ? " ta" : ""}${o.sel ? " sel" : ""}${o.err ? " err" : ""}">${value}</span>${o.err ? `<span class="cbx-e">${o.err}</span>` : ""}</div>`;
const chip = (t, on, cls = "") => `<span class="cbx-chip${on ? " on" : ""}${cls ? " " + cls : ""}">${t}</span>`;

export const RENDERS = {
  // ---------------- form ----------------
  "split-form-details": () => ({
    css: `.cb01 { background: #f3f1ec; color: #1b1a17; }
.cb01 .cb-l { position: absolute; left: 96px; top: 96px; width: 470px; }
.cb01 h2 { margin-top: 18px; font: 500 50px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .cb01 .cb-pr { margin-top: 18px; font-size: 18px; color: #5b584f; }
.cb01 ul { margin-top: 44px; border-top: 1px solid rgba(27,26,23,.18); } .cb01 li { display: grid; grid-template-columns: 34px 1fr; padding: 15px 0; border-bottom: 1px solid rgba(27,26,23,.12); }
.cb01 li i { font-style: normal; color: #a1532b; font-size: 18px; } .cb01 li b { font-size: 18px; font-weight: 500; } .cb01 li span { display: block; font-size: 13.5px; color: #77736a; margin-top: 2px; }
.cb01 .cb-form { position: absolute; right: 96px; top: 72px; width: 600px; background: #fff; border-radius: 18px; padding: 38px 40px; display: grid; gap: 18px; box-shadow: 0 30px 60px -40px rgba(0,0,0,.35); }
.cb01 .cb-tg { display: flex; gap: 4px; padding: 4px; border-radius: 99px; background: #efede7; width: max-content; } .cb01 .cb-tg span { padding: 6px 14px; border-radius: 99px; font-size: 13px; } .cb01 .cb-tg .on { background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.15); font-weight: 600; }
.cb01 .cb-ft { display: flex; justify-content: space-between; align-items: center; } .cb01 .cbx-btn { background: #1b1a17; color: #fff; }`,
    html: `<div class="stage cb01">
  <div class="cb-l"><p class="cbx-cap" style="color:#a1532b">Kapra · Customer care</p><h2>Questions about an order or a refund?</h2><p class="cb-pr">We reply within one working day, Monday to Saturday.</p>
    <ul><li><i>☏</i><span><b>042 3500 0142</b><span>Call 10 am – 7 pm</span></span></li><li><i>◎</i><span><b>WhatsApp 0300 555 0142</b><span>Fastest for order status</span></span></li><li><i>✉</i><span><b>care@kapra.pk</b><span>Refunds and receipts</span></span></li><li><i>⌂</i><span><b>12 Main Boulevard, Gulberg III, Lahore</b><span>Shop open Mon–Sat, 10 am – 9 pm</span></span></li></ul></div>
  <div class="cb-form">
    ${f("Name", "Hira Saleem")}
    <div class="cbx-f"><span class="cbx-l" style="display:flex;justify-content:space-between;align-items:center">How should we reply?<span class="cb-tg"><span>Email</span><span class="on">Phone</span></span></span><span class="cbx-i err">0300 12345</span><span class="cbx-e">Add the 11-digit mobile number, e.g. 0300 1234567</span></div>
    ${f("What is it about?", "An order I placed", { sel: true })}
    ${f("Message", "Order KP-20418 hasn't arrived. It was due Tuesday.", { ta: true })}
    <div class="cb-ft"><p class="cbx-note">We only use this to reply. No newsletter.</p><span class="cbx-btn">Send message</span></div>
  </div>
</div>`,
  }),

  "person-and-form": () => ({
    css: `.cb02 { background: #ece6dc; color: #221d17; }
.cb02 .cb-pt { position: absolute; left: 96px; top: 96px; width: 400px; height: 520px; border-radius: 6px; overflow: hidden; }
.cb02 .cb-id { position: absolute; left: 96px; top: 640px; width: 400px; } .cb02 .cb-id b { font-size: 20px; display: block; } .cb02 .cb-id span { color: #6f665a; font-size: 15px; }
.cb02 .cb-id a { display: inline-flex; margin-top: 16px; height: 46px; align-items: center; padding: 0 18px; border: 1px solid #221d17; border-radius: 99px; font-weight: 600; font-size: 15px; color: inherit; text-decoration: none; }
.cb02 .cb-r { position: absolute; left: 600px; right: 120px; top: 96px; }
.cb02 blockquote { margin: 0; font: italic 400 44px/1.12 Fraunces; letter-spacing: -.02em; } .cb02 .cb-pr { margin-top: 14px; color: #6f665a; font-size: 16px; }
.cb02 .cb-form { margin-top: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 18px 20px; } .cb02 .cb-form .w { grid-column: 1 / -1; }
.cb02 .cb-bt { display: flex; gap: 8px; } .cb02 .cbx-chip.on { background: #221d17; }
.cb02 .cb-ft { grid-column: 1 / -1; display: flex; align-items: center; gap: 22px; margin-top: 6px; } .cb02 .cbx-btn { background: #8c3b22; color: #fff; }`,
    html: `<div class="stage cb02">
  <div class="cb-pt">${img("ayesha", "cbx-cover", 700, "Ayesha Malik, partner", "&h=900&crop=faces")}</div>
  <div class="cb-id"><b>Ayesha Malik</b><span>Partner, family law · Advocate High Court</span><br><a>☏ Direct line 042 3500 0177</a></div>
  <div class="cb-r"><blockquote>“Tell me what you’re facing. I read every message myself and call back the same day.”</blockquote><p class="cb-pr">Malik &amp; Rauf · first call free, in confidence.</p>
    <div class="cb-form">${f("Your name", "Sadia Rehman")}${f("Mobile", "0321 4455102")}<div class="w">${f("What happened, in a few lines", "Custody question after a divorce in 2024…", { ta: true })}</div>
      <div class="cbx-f w"><span class="cbx-l">Best time to call</span><span class="cb-bt">${chip("Morning")}${chip("Afternoon", true)}${chip("Evening")}</span></div>
      <div class="cb-ft"><span class="cbx-btn">Send to Ayesha</span><p class="cbx-note">Only Ayesha reads this. Nothing is shared.</p></div></div></div>
</div>`,
  }),

  "sentence-form": () => ({
    css: `.cb03 { background: #141414; color: #f2efe8; padding: 190px 110px; }
.cb03 .cbx-cap { color: #c8f169; } .cb03 p.s { margin-top: 34px; font: 500 58px/1.42 "Bricolage Grotesque"; letter-spacing: -.03em; max-width: 1180px; }
.cb03 .b { display: inline-block; min-width: 220px; padding: 0 8px 2px; border-bottom: 3px solid rgba(242,239,232,.35); color: #c8f169; } .cb03 .b.ph { color: rgba(242,239,232,.32); }
.cb03 .b.sel::after { content: " ▾"; font-size: 32px; opacity: .6; } .cb03 .b.on { border-bottom-color: #c8f169; }
.cb03 .cb-go { display: inline-flex; vertical-align: middle; margin-left: 12px; height: 64px; padding: 0 30px; border-radius: 99px; background: #c8f169; color: #141414; font: 600 22px/64px "Instrument Sans"; letter-spacing: 0; }
.cb03 .cb-ft { margin-top: 56px; display: flex; gap: 40px; font-size: 16px; color: rgba(242,239,232,.6); }`,
    html: `<div class="stage cb03"><p class="cbx-cap">New project · Kaarkhana studio</p>
  <p class="s">Hi, I’m <span class="b">Hamza</span>. I’d like help with <span class="b sel">a new identity</span> for a <span class="b">chai brand</span> around <span class="b sel">Rs 5–10 lakh</span>. Reach me at <span class="b on ph">your email</span><span class="cb-go">Send →</span></p>
  <div class="cb-ft"><span>We reply within two working days.</span><span>We only use this to reply.</span><span>Rather write? hello@kaarkhana.studio</span></div></div>`,
  }),

  // ---------------- say ----------------
  "big-email-statement": () => ({
    css: `.cb04 { background: #101010; color: #ecebe6; }
.cb04 .cbx-cap { position: absolute; left: 72px; top: 92px; color: #8d8b85; }
.cb04 .cb-a { position: absolute; left: 64px; top: 300px; font: 800 130px/1 Archivo; font-stretch: 78%; letter-spacing: -.035em; white-space: nowrap; text-decoration: underline; text-decoration-thickness: 4px; text-underline-offset: 18px; text-decoration-color: rgba(236,235,230,.25); }
.cb04 .cb-row { position: absolute; left: 72px; right: 72px; top: 560px; display: flex; gap: 72px; align-items: start; border-top: 1px solid rgba(236,235,230,.18); padding-top: 28px; }
.cb04 .cb-row p { width: 440px; font-size: 18px; line-height: 1.5; color: #c9c7c0; } .cb04 .cbx-btn { border: 1px solid #ecebe6; } .cb04 .cbx-btn.s { background: #ecebe6; color: #101010; }
.cb04 .cb-ph { margin-left: auto; text-align: right; } .cb04 .cb-ph b { display: block; font: 500 28px "Instrument Sans"; } .cb04 .cb-ph span { color: #8d8b85; font-size: 14px; }`,
    html: `<div class="stage cb04"><p class="cbx-cap">Noor Architects · New work, collaborations</p>
  <p class="cb-a">studio@noorarchitects.pk</p>
  <div class="cb-row"><p>Tell us the site, the brief and the timing. Shahid or Mehr reads every message and replies within two working days.</p><span class="cbx-btn s">Email the studio</span><span class="cbx-btn">Copy address</span><div class="cb-ph"><b>042 3500 0142</b><span>Studio line, Mon–Fri 10–6</span></div></div></div>`,
  }),

  "channel-cards": () => ({
    css: `.cb05 { background: #f6f7f5; color: #16201b; padding: 150px 96px; }
.cb05 h2 { font: 600 48px/1.05 "Instrument Sans"; letter-spacing: -.035em; } .cb05 .cb-sub { margin-top: 12px; font-size: 18px; color: #5e6862; } .cb05 .cb-sub b { color: #0f7a4a; }
.cb05 ul { margin-top: 60px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.cb05 li { background: #fff; border: 1px solid #dfe3df; border-radius: 16px; padding: 28px 26px 26px; display: grid; gap: 8px; align-content: start; }
.cb05 li i { font-style: normal; width: 48px; height: 48px; border-radius: 12px; display: grid; place-items: center; background: #eef1ee; font-size: 20px; margin-bottom: 14px; }
.cb05 li h3 { font-size: 22px; } .cb05 li p { color: #5e6862; font-size: 15px; } .cb05 li .v { margin-top: 18px; font: 500 18px "Instrument Sans"; color: #16201b; } .cb05 li .h { font-size: 14px; color: #7b847e; }
.cb05 li .cbx-btn { margin-top: 26px; border: 1px solid #16201b; height: 48px; } .cb05 li.fast { background: #0f7a4a; color: #fff; border-color: #0f7a4a; } .cb05 li.fast p, .cb05 li.fast .h { color: rgba(255,255,255,.78); } .cb05 li.fast .v { color: #fff; }
.cb05 li.fast i { background: rgba(255,255,255,.16); } .cb05 li.fast .cbx-btn { background: #fff; color: #0f7a4a; border-color: #fff; }`,
    html: `<div class="stage cb05"><h2>Talk to Shifa Dental the way you like.</h2><p class="cb-sub"><b>WhatsApp gets the fastest reply</b> · usually within 15 minutes in clinic hours.</p>
  <ul><li class="fast"><i>${WA}</i><h3>WhatsApp</h3><p>Prices, free slots, reports</p><span class="v">0300 555 0142</span><span class="h">9 am – 9 pm, every day</span><span class="cbx-btn">Chat on WhatsApp</span></li>
  <li><i>☏</i><h3>Call</h3><p>Urgent pain, same-day visits</p><span class="v">042 3500 0142</span><span class="h">10 am – 8 pm, Mon–Sat</span><span class="cbx-btn">Call the clinic</span></li>
  <li><i>✉</i><h3>Email</h3><p>Insurance papers, invoices</p><span class="v">care@shifadental.pk</span><span class="h">Reply within a working day</span><span class="cbx-btn">Write an email</span></li>
  <li><i>⌂</i><h3>Visit</h3><p>14-C Gulberg III, Lahore</p><span class="v">Opposite Hafeez Centre</span><span class="h">Parking at the back</span><span class="cbx-btn">Get directions</span></li></ul></div>`,
  }),

  "department-split": () => ({
    css: `.cb06 { background: #fff; color: #121417; padding: 92px 110px; }
.cb06 .cb-hd { display: flex; justify-content: space-between; align-items: end; border-bottom: 2px solid #121417; padding-bottom: 26px; }
.cb06 h2 { font: 600 52px/1 "Instrument Sans"; letter-spacing: -.04em; } .cb06 .cb-hd p { color: #666b73; font-size: 16px; }
.cb06 li { display: grid; grid-template-columns: 280px 1fr 360px; align-items: center; height: 122px; border-bottom: 1px solid #e3e5e8; }
.cb06 li b { font: 600 28px "Instrument Sans"; letter-spacing: -.02em; } .cb06 li p { font-size: 17px; color: #4f545b; } .cb06 li p small { display: block; color: #8b9097; font-size: 14px; margin-top: 4px; }
.cb06 li a { justify-self: end; font: 500 18px "Instrument Sans"; color: #2848c9; text-decoration: underline; text-underline-offset: 5px; }`,
    html: `<div class="stage cb06"><div class="cb-hd"><h2>Who to write to</h2><p>Every inbox below is read by a person.<br>Replies within one working day.</p></div>
  <ul>${[["Sales", "Plans, demos and invoices for teams of 10+", "Hira and Kamran", "sales@ledgerly.pk →"], ["Support", "Account access, bugs, refunds", "In-app chat is faster, 9–9", "help.ledgerly.pk →"], ["Press", "Interviews, logos, founder photos", "Press kit on the same page", "press@ledgerly.pk →"], ["Careers", "Open roles in Lahore and remote", "4 roles open now", "ledgerly.pk/careers →"], ["Partners", "Accountants and banks who refer clients", "Partner programme terms", "partners@ledgerly.pk →"]].map(([a, b, c, d]) => `<li><b>${a}</b><p>${b}<small>${c}</small></p><a>${d}</a></li>`).join("")}</ul></div>`,
  }),

  "closing-band": () => ({
    css: `.cb07 { background: #f4f1ea; }
.cb07 .cb-band { position: absolute; left: 0; right: 0; top: 150px; height: 600px; background: #0f4c45; color: #f1efe6; padding: 120px 120px; }
.cb07 h2 { font: 400 84px/1 Fraunces; letter-spacing: -.035em; width: 900px; } .cb07 h2 em { font-style: italic; color: #f2c58f; }
.cb07 .cb-row { margin-top: 56px; display: flex; gap: 32px; align-items: center; } .cb07 .cbx-btn { background: #f1efe6; color: #0f4c45; height: 60px; padding: 0 32px; font-size: 18px; }
.cb07 .cb-row a { color: #f1efe6; font-size: 18px; text-decoration: underline; text-underline-offset: 5px; } .cb07 .cb-nx { margin-top: 30px; font-size: 15px; color: rgba(241,239,230,.7); }
.cb07 .cb-ft { position: absolute; left: 120px; right: 120px; bottom: 50px; display: flex; justify-content: space-between; font-size: 14px; color: #8a857a; }`,
    html: `<div class="stage cb07"><div class="cb-band"><h2>Book a first visit <em>this week.</em></h2><div class="cb-row"><span class="cbx-btn">Book a cleaning · Rs 4,000</span><a>or call 042 3500 0142</a></div><p class="cb-nx">Next free: Tuesday 10:30 with Dr Sana · from the clinic's booking system</p></div>
  <div class="cb-ft"><span>Shifa Dental · 14-C Gulberg III, Lahore</span><span>Footer follows ↓</span></div></div>`,
  }),

  // ---------------- chat ----------------
  "whatsapp-first": () => ({
    css: `.cb08 { background: #f2f5ef; color: #142019; }
.cb08 .cb-l { position: absolute; left: 110px; top: 120px; width: 700px; }
.cb08 h2 { margin-top: 18px; font: 600 64px/1.02 "Instrument Sans"; letter-spacing: -.04em; } .cb08 .cb-who { margin-top: 22px; display: flex; gap: 14px; align-items: center; font-size: 18px; color: #4b5a50; }
.cb08 .cb-who i { width: 10px; height: 10px; border-radius: 50%; background: #25d366; box-shadow: 0 0 0 5px rgba(37,211,102,.2); }
.cb08 .cb-go { margin-top: 44px; display: flex; gap: 22px; align-items: center; } .cb08 .cbx-btn { height: 64px; padding: 0 32px; font-size: 19px; background: #1a8d4f; color: #fff; }
.cb08 .cb-go b { font: 500 22px "Instrument Sans"; } .cb08 .cb-go small { display: block; color: #6a786e; font-size: 14px; font-weight: 400; }
.cb08 .cb-msg { margin-top: 30px; display: inline-block; max-width: 520px; background: #dcf8c6; padding: 14px 18px 14px; border-radius: 4px 16px 16px 16px; font-size: 17px; } .cb08 .cb-msg span { display: block; margin-top: 4px; font: 500 11px "JetBrains Mono"; color: #557a5c; letter-spacing: .05em; }
.cb08 .cb-call { margin-top: 30px; font-size: 17px; color: #4b5a50; } .cb08 .cb-call a { color: #142019; text-decoration: underline; text-underline-offset: 4px; font-weight: 600; }
.cb08 .cb-qr { position: absolute; right: 130px; top: 170px; width: 360px; background: #fff; border-radius: 20px; padding: 40px; text-align: center; box-shadow: 0 30px 60px -40px rgba(0,0,0,.4); }
.cb08 .cb-qr svg { margin: 0 auto; display: block; } .cb08 .cb-qr p { margin-top: 22px; font-size: 16px; font-weight: 600; } .cb08 .cb-qr small { color: #6a786e; font-size: 14px; }`,
    html: `<div class="stage cb08"><div class="cb-l"><p class="cbx-cap" style="color:#1a8d4f">Smile Studio · Dental clinic, DHA Lahore</p><h2>Message us on WhatsApp.</h2>
    <p class="cb-who"><i></i>Sana at the front desk replies 9 am – 9 pm, usually within 15 minutes.</p>
    <div class="cb-go"><span class="cbx-btn">${WA} Chat on WhatsApp</span><b>0300 555 0142<small>WhatsApp Business</small></b></div>
    <p class="cb-msg">Hi, I’d like to book a cleaning this week.<span>THIS MESSAGE IS FILLED IN FOR YOU</span></p>
    <p class="cb-call">or call <a>042 3500 0142</a> · no forms to fill</p></div>
  <div class="cb-qr">${QR(240, "#142019")}<p>Scan to chat from your phone</p><small>Opens WhatsApp with the message ready</small></div></div>`,
  }),

  "whatsapp-topics": () => ({
    css: `.cb09 { background: #fbf8f3; color: #1f1b16; }
.cb09 .cb-l { position: absolute; left: 110px; top: 120px; width: 700px; }
.cb09 h2 { font: 400 60px/1.02 Fraunces; letter-spacing: -.03em; } .cb09 .cb-sub { margin-top: 16px; font-size: 18px; color: #6c6458; }
.cb09 .cb-ch { margin-top: 44px; display: flex; flex-wrap: wrap; gap: 12px; } .cb09 .cbx-chip { height: 50px; font-size: 16px; background: #fff; } .cb09 .cbx-chip.on { background: #1f1b16; }
.cb09 .cbx-btn { margin-top: 40px; height: 60px; background: #1a8d4f; color: #fff; font-size: 18px; } .cb09 .cb-nb { margin-top: 18px; font-size: 15px; color: #6c6458; }
.cb09 .cb-ph { position: absolute; right: 150px; top: 90px; width: 340px; height: 680px; border-radius: 44px; background: #1f1b16; padding: 12px; }
.cb09 .cb-sc { width: 100%; height: 100%; border-radius: 34px; background: #e9e1d4; overflow: hidden; }
.cb09 .cb-tp { height: 86px; background: #075e54; color: #fff; display: flex; align-items: end; gap: 12px; padding: 0 18px 14px; font-weight: 600; } .cb09 .cb-tp span { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: #fff; color: #075e54; font: 700 13px "Instrument Sans"; }
.cb09 .cb-tp small { display: block; font-weight: 400; font-size: 12px; opacity: .8; }
.cb09 .cb-b { margin: 22px 14px 0 auto; width: 250px; background: #dcf8c6; border-radius: 12px 4px 12px 12px; padding: 12px 14px; font-size: 15px; line-height: 1.4; } .cb09 .cb-b em { display: block; text-align: right; font: 400 11px "Instrument Sans"; color: #5d7a62; font-style: normal; margin-top: 4px; }
.cb09 .cb-in { margin: 380px 12px 0; height: 46px; border-radius: 99px; background: #fff; display: flex; align-items: center; padding: 0 16px; color: #8b8378; font-size: 14px; }`,
    html: `<div class="stage cb09"><div class="cb-l"><h2>What can we help with?</h2><p class="cb-sub">Pick a topic and WhatsApp opens with your question already typed.</p>
    <div class="cb-ch">${chip("Book a cleaning")}${chip("Price of braces", true)}${chip("Insurance panels")}${chip("Tooth pain today")}${chip("Kids’ check-up")}${chip("Something else")}</div>
    <span class="cbx-btn">${WA} Chat on WhatsApp</span><p class="cb-nb">Replies 9 am – 9 pm · 0300 555 0142</p></div>
  <div class="cb-ph"><div class="cb-sc"><div class="cb-tp"><span>SD</span><div>Smile Studio<small>Business account</small></div></div><p class="cb-b">Hi, I’d like to ask about the price of braces for my daughter (14).<em>Ready to send ✓✓</em></p><div class="cb-in">Message</div></div></div></div>`,
  }),

  // ---------------- book ----------------
  "slot-picker": () => ({
    css: `.cb10 { background: #eef2f4; color: #13202a; padding: 70px 96px; }
.cb10 .cb-hd { display: flex; justify-content: space-between; align-items: end; } .cb10 h2 { font: 600 44px/1 "Instrument Sans"; letter-spacing: -.035em; } .cb10 .cb-hd p { font-size: 15px; color: #5a6a75; text-align: right; }
.cb10 .cb-card { margin-top: 34px; height: 600px; background: #fff; border-radius: 20px; display: grid; grid-template-columns: 400px 1fr 340px; box-shadow: 0 30px 60px -45px rgba(0,0,0,.4); }
.cb10 .cb-c { padding: 30px; border-right: 1px solid #e4e9ec; } .cb10 .cb-c:last-child { border: 0; background: #f8fafb; border-radius: 0 20px 20px 0; display: grid; gap: 16px; align-content: start; }
.cb10 .cb-n { font: 500 12px "JetBrains Mono"; letter-spacing: .08em; color: #5a6a75; margin-bottom: 16px; }
.cb10 .cb-s { display: grid; grid-template-columns: 22px 1fr auto; gap: 12px; align-items: center; padding: 16px 0; border-bottom: 1px solid #edf1f3; } .cb10 .cb-s i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #9fb0bb; }
.cb10 .cb-s.on i { border: 6px solid #0d6e8a; } .cb10 .cb-s b { font-size: 17px; } .cb10 .cb-s small { display: block; color: #6d7c86; font-size: 14px; } .cb10 .cb-s span { font-size: 15px; font-weight: 600; }
.cb10 .cb-days { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; } .cb10 .cb-d { height: 70px; border-radius: 12px; border: 1px solid #d7dfe4; display: grid; place-content: center; text-align: center; font-size: 13px; color: #5a6a75; }
.cb10 .cb-d b { display: block; font-size: 20px; color: #13202a; } .cb10 .cb-d.on { background: #0d6e8a; border-color: #0d6e8a; color: #d5ecf2; } .cb10 .cb-d.on b { color: #fff; } .cb10 .cb-d.off { opacity: .35; }
.cb10 .cb-ts { margin-top: 22px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; } .cb10 .cb-t { height: 48px; border-radius: 10px; border: 1px solid #0d6e8a; color: #0d6e8a; display: grid; place-items: center; font: 500 16px "Instrument Sans"; }
.cb10 .cb-t.on { background: #0d6e8a; color: #fff; } .cb10 .cb-t.x { border-color: #d7dfe4; color: #9aa7b0; text-decoration: line-through; }
.cb10 .cb-sum { font-size: 22px; font-weight: 600; line-height: 1.25; } .cb10 .cb-sum small { display: block; font-size: 15px; font-weight: 400; color: #5a6a75; margin-top: 4px; }
.cb10 .cbx-btn { background: #0d6e8a; color: #fff; width: 100%; }`,
    html: `<div class="stage cb10"><div class="cb-hd"><h2>Book a visit</h2><p>Mon–Sat, 10 am – 8 pm · free cancellation up to 24 hours before<br>Slots from the clinic's booking system</p></div>
  <div class="cb-card"><div class="cb-c"><p class="cb-n">1 · SERVICE</p>${[["Cleaning and polish", "45 min", "Rs 4,000", 1], ["Filling", "60 min", "Rs 6,500"], ["Braces consultation", "30 min", "Rs 2,000"], ["Whitening", "90 min", "Rs 18,000"], ["Child check-up", "30 min", "Rs 2,500"]].map(([n, d, p, on]) => `<div class="cb-s${on ? " on" : ""}"><i></i><b>${n}<small>${d}</small></b><span>${p}</span></div>`).join("")}</div>
    <div class="cb-c"><p class="cb-n">2 · DAY AND TIME · OCTOBER</p><div class="cb-days">${[["Mon", 13], ["Tue", 14, "on"], ["Wed", 15], ["Thu", 16], ["Fri", 17], ["Sun", 19, "off"]].map(([d, n, k]) => `<span class="cb-d ${k || ""}">${d}<b>${n}</b></span>`).join("")}</div>
      <div class="cb-ts">${["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"].map((t, i) => `<span class="cb-t${t === "10:30" ? " on" : [3, 4, 9].includes(i) ? " x" : ""}">${t}</span>`).join("")}</div></div>
    <div class="cb-c"><p class="cb-n">3 · YOUR DETAILS</p><p class="cb-sum">Tue 14 Oct, 10:30<small>Cleaning and polish · 45 min · Dr Sana Rafiq</small></p>${f("Name", "Bilal Ahmed")}${f("Mobile", "0300 1234567", { hint: "for the WhatsApp reminder" })}<span class="cbx-btn">Book Tue 10:30</span></div></div></div>`,
  }),

  "provider-first": () => ({
    css: `.cb11 { background: #f7f6f2; color: #1a1d22; padding: 130px 96px; }
.cb11 .cb-hd { display: flex; justify-content: space-between; align-items: end; } .cb11 h2 { font: 500 46px/1 Fraunces; letter-spacing: -.03em; } .cb11 .cb-f { display: flex; gap: 8px; } .cb11 .cbx-chip.on { background: #1d4e89; border-color: #1d4e89; }
.cb11 ul { margin-top: 40px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.cb11 li { background: #fff; border-radius: 18px; padding: 26px; border: 1px solid #e6e4dd; }
.cb11 .cb-top { display: flex; gap: 18px; align-items: center; } .cb11 .cb-top img { width: 96px !important; height: 96px !important; }
.cb11 .cb-top b { font-size: 21px; display: block; } .cb11 .cb-top span { color: #1d4e89; font-weight: 600; font-size: 15px; }
.cb11 dl { margin-top: 20px; display: grid; grid-template-columns: 110px 1fr; gap: 8px 0; font-size: 15px; } .cb11 dt { color: #7a7d84; } .cb11 dd { font-weight: 500; }
.cb11 .cb-sl { margin-top: 22px; padding-top: 18px; border-top: 1px solid #eeece6; } .cb11 .cb-sl p { font: 500 11.5px "JetBrains Mono"; letter-spacing: .07em; color: #7a7d84; margin-bottom: 10px; }
.cb11 .cb-sl div { display: flex; gap: 8px; } .cb11 .cb-sl span { flex: 1; height: 46px; border-radius: 10px; border: 1px solid #1d4e89; color: #1d4e89; display: grid; place-items: center; font-size: 14.5px; font-weight: 600; }
.cb11 .cb-sl span.on { background: #1d4e89; color: #fff; } .cb11 .cb-mt { margin-top: 12px; font-size: 14.5px; color: #1d4e89; font-weight: 600; }
.cb11 .cb-ini { width: 96px; height: 96px; border-radius: 50%; background: #e3e9f2; color: #1d4e89; display: grid; place-items: center; font: 600 30px "Instrument Sans"; flex: none; }`,
    html: `<div class="stage cb11"><div class="cb-hd"><h2>Book with a specialist</h2><div class="cb-f">${chip("All", true)}${chip("Orthodontics")}${chip("Implants")}${chip("Children")}</div></div>
  <ul>${[["drSara", "Dr Sana Rafiq", "Orthodontist", "BDS, MSc · PMDC 00000-D", "Urdu, English", "Rs 3,000", ["Today 5:30", "Tue 10:00", "Tue 11:30"], 1], ["drImran", "Dr Omar Farooq", "Implants and surgery", "BDS, FCPS · PMDC 00000-D", "Urdu, Punjabi", "Rs 3,500", ["Wed 4:00", "Thu 10:30", "Thu 12:00"]], ["", "Dr Saira Naqvi", "Children’s dentist", "BDS · PMDC 00000-D", "Urdu, English", "Rs 2,500", ["Tue 3:00", "Tue 3:30", "Fri 11:00"]]].map(([k, n, s, c, l, fee, sl, on]) => `<li><div class="cb-top">${k ? cface(k, 96) : `<span class="cb-ini">SN</span>`}<div><b>${n}</b><span>${s}</span></div></div><dl><dt>Registered</dt><dd>${c}</dd><dt>Speaks</dt><dd>${l}</dd><dt>Fee</dt><dd>${fee} per visit</dd></dl><div class="cb-sl"><p>NEXT FREE</p><div>${sl.map((x, i) => `<span class="${on && i === 1 ? "on" : ""}">${x}</span>`).join("")}</div><p class="cb-mt">More times →</p></div></li>`).join("")}</ul><p style="margin-top:28px;font-size:15px;color:#7a7d84">Names, registration numbers and fees shown with each doctor's consent · free times from the clinic's booking system</p></div>`,
  }),

  "book-a-call": () => ({
    css: `.cb12 { background: #0f1115; color: #e9eaee; padding: 80px 110px; }
.cb12 h2 { font: 600 46px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .cb12 h2 span { color: #8f95a3; }
.cb12 .cb-card { margin-top: 40px; height: 560px; background: #fff; color: #15171c; border-radius: 20px; display: grid; grid-template-columns: 330px 1fr 300px; overflow: hidden; }
.cb12 .cb-h { padding: 32px; border-right: 1px solid #ebecef; } .cb12 .cb-h b { display: block; margin-top: 16px; font-size: 19px; } .cb12 .cb-h small { color: #6b7080; font-size: 14px; }
.cb12 .cb-h .m { margin-top: 22px; display: grid; gap: 10px; font-size: 15px; color: #3a3e48; } .cb12 .cb-h ul { margin-top: 24px; display: grid; gap: 10px; font-size: 15px; } .cb12 .cb-h li::before { content: "→ "; color: #5146d8; }
.cb12 .cb-cal { padding: 32px; } .cb12 .cb-cal p { display: flex; justify-content: space-between; font-weight: 600; font-size: 17px; }
.cb12 .cb-g { margin-top: 22px; display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center; } .cb12 .cb-g span { height: 50px; display: grid; place-items: center; border-radius: 50%; font: 500 15px "Instrument Sans"; color: #b2b6c0; }
.cb12 .cb-g .w { height: 24px; font: 500 11px "JetBrains Mono"; color: #6b7080; } .cb12 .cb-g .a { color: #5146d8; background: #eeedfc; font-weight: 700; } .cb12 .cb-g .on { background: #5146d8; color: #fff; }
.cb12 .cb-t { padding: 32px 28px; background: #fafafb; border-left: 1px solid #ebecef; display: grid; gap: 10px; align-content: start; } .cb12 .cb-t b { font-size: 17px; }
.cb12 .cb-z { height: 40px; border: 1px solid #dcdde2; border-radius: 8px; display: flex; align-items: center; padding: 0 12px; font-size: 14px; color: #3a3e48; margin-bottom: 6px; }
.cb12 .cb-t span.s { height: 48px; border-radius: 10px; border: 1px solid #5146d8; color: #5146d8; display: grid; place-items: center; font-weight: 600; font-size: 15.5px; } .cb12 .cb-t span.s.on { background: #5146d8; color: #fff; }`,
    html: `<div class="stage cb12"><h2>Book a 30-minute walkthrough. <span>See your own books in Ledgerly.</span></h2>
  <div class="cb-card"><div class="cb-h">${cface("nadia", 64)}<b>Nadia Karim</b><small>Product lead, Ledgerly</small><div class="m"><span>◷ 30 minutes</span><span>▢ Google Meet, link by email</span><span>◎ Times in your time zone</span></div><ul><li>Your chart of accounts</li><li>Payroll and EOBI</li><li>Moving from spreadsheets</li></ul></div>
    <div class="cb-cal"><p><span>October 2026</span><span>‹ ›</span></p><div class="cb-g">${["MO", "TU", "WE", "TH", "FR", "SA", "SU"].map((d) => `<span class="w">${d}</span>`).join("")}${["", "", "", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map((d) => `<span class="${d === 16 ? "on" : [14, 15, 17, 20, 21, 22, 23, 24, 27, 28].includes(d) ? "a" : ""}">${d}</span>`).join("")}</div></div>
    <div class="cb-t"><b>Friday 16 October</b><span class="cb-z">Asia/Karachi (PKT) ▾</span>${["11:00 am", "12:30 pm", "3:30 pm", "4:00 pm", "5:30 pm"].map((t) => `<span class="s${t === "3:30 pm" ? " on" : ""}">${t}</span>`).join("")}</div></div></div>`,
  }),

  // ---------------- reserve ----------------
  "table-reservation": () => ({
    css: `.cb13 { background: #1a1410; color: #f3e9dc; }
.cb13 .cb-ph { position: absolute; left: 0; top: 0; width: 900px; height: 900px; } .cb13 .cb-ph::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 60%, #1a1410); }
.cb13 .cb-cap { position: absolute; left: 64px; bottom: 56px; z-index: 1; font: italic 400 22px Fraunces; color: #fff; }
.cb13 .cb-c { position: absolute; right: 110px; top: 70px; width: 470px; }
.cb13 h2 { font: 400 50px/1.02 Fraunces; letter-spacing: -.025em; } .cb13 h2 em { color: #e0a96d; } .cb13 .cb-s { margin-top: 12px; font-size: 15px; color: #bfae98; }
.cb13 .cb-g { margin-top: 26px; display: grid; gap: 8px; } .cb13 .cb-g > span { font: 500 11.5px "JetBrains Mono"; letter-spacing: .08em; color: #bfae98; }
.cb13 .cb-r { display: flex; gap: 8px; flex-wrap: wrap; } .cb13 .cbx-chip { border-color: rgba(243,233,220,.25); color: #f3e9dc; height: 44px; } .cb13 .cbx-chip.on { background: #e0a96d; border-color: #e0a96d; color: #1a1410; font-weight: 600; } .cb13 .cbx-chip.x { opacity: .3; text-decoration: line-through; }
.cb13 .cb-fl { margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } .cb13 .cbx-l { color: #bfae98; font-weight: 500; } .cb13 .cbx-i { background: transparent; color: #f3e9dc; border-color: rgba(243,233,220,.3); }
.cb13 .cbx-btn { margin-top: 22px; width: 100%; background: #e0a96d; color: #1a1410; height: 56px; } .cb13 .cb-b { margin-top: 16px; font-size: 14.5px; color: #bfae98; line-height: 1.5; } .cb13 .cb-b b { color: #f3e9dc; }`,
    html: `<div class="stage cb13"><div class="cb-ph">${img("dining", "cbx-cover", 1100, "The dining room at Nihari House")}</div><p class="cb-cap">The main room, Saturday 8 pm</p>
  <div class="cb-c"><h2>An evening <em>worth planning for.</em></h2><p class="cb-s">Dinner 7 – 11 pm · last seating 10:15 · Tuesday closed</p>
    <div class="cb-g"><span>GUESTS</span><div class="cb-r">${["1", "2", "3", "4", "5", "6", "7", "8"].map((g) => chip(g, g === "4")).join("")}</div></div>
    <div class="cb-g"><span>DAY</span><div class="cb-r">${chip("Today")}${chip("Tomorrow", true)}${chip("Sat 18")}${chip("Pick a date")}</div></div>
    <div class="cb-g"><span>TIME</span><div class="cb-r">${chip("7:00")}${chip("7:30", false, "x")}${chip("8:00", true)}${chip("8:30")}${chip("9:15")}${chip("10:00")}</div></div>
    <div class="cb-fl">${f("Name", "Ali Raza")}${f("Mobile", "0333 2211009")}</div>
    <span class="cbx-btn">Reserve for 4 · tomorrow 8:00</span>
    <p class="cb-b">We hold the table for 15 minutes. No deposit.<br><b>9 or more, or the private room?</b> Call 042 3500 0188.</p></div></div>`,
  }),

  "availability-bar": () => ({
    css: `.cb14 { color: #fff; }
.cb14 .cb-bg { position: absolute; inset: 0; } .cb14 .cb-bg::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(10,20,25,.72), rgba(10,20,25,.25) 62%, transparent), linear-gradient(180deg, transparent 55%, rgba(10,20,25,.5)); }
.cb14 .cb-t { position: absolute; left: 100px; top: 250px; } .cb14 .cbx-cap { opacity: .85; } .cb14 h2 { margin-top: 16px; font: 400 92px/.95 "Bodoni Moda"; letter-spacing: -.03em; } .cb14 h2 em { font-style: italic; }
.cb14 .cb-p { margin-top: 18px; font-size: 18px; opacity: .92; }
.cb14 .cb-bar { position: absolute; left: 100px; right: 100px; bottom: 90px; height: 100px; background: #fff; color: #14212a; border-radius: 16px; display: grid; grid-template-columns: 1fr 1fr 1.3fr 280px; align-items: center; padding: 0 0 0 10px; box-shadow: 0 30px 60px -30px rgba(0,0,0,.6); }
.cb14 .cb-seg { padding: 0 26px; border-right: 1px solid #e2e6e9; } .cb14 .cb-seg span { display: block; font: 500 11.5px "JetBrains Mono"; letter-spacing: .08em; color: #66747d; } .cb14 .cb-seg b { display: block; margin-top: 6px; font-size: 20px; font-weight: 500; }
.cb14 .cbx-btn { margin: 0 14px; height: 70px; border-radius: 12px; background: #b5652f; color: #fff; font-size: 18px; }`,
    html: `<div class="stage cb14"><div class="cb-bg">${img("villaPool", "cbx-cover", 1600, "The pool deck at Darya Beach House")}</div>
  <div class="cb-t"><p class="cbx-cap">Darya Beach House · Gwadar</p><h2>Wake up to <em>the sea</em><br>and nothing else.</h2><p class="cb-p">Rooms from Rs 18,500 a night, breakfast included</p></div>
  <div class="cb-bar"><div class="cb-seg"><span>CHECK IN</span><b>Fri 17 Oct</b></div><div class="cb-seg"><span>CHECK OUT</span><b>Sun 19 Oct</b></div><div class="cb-seg"><span>GUESTS</span><b>2 adults, 1 child</b></div><span class="cbx-btn">Check availability</span></div></div>`,
  }),

  "private-hire-enquiry": () => ({
    css: `.cb15 { background: #f4efe7; color: #2a2119; padding: 70px 100px; }
.cb15 .cb-hd h2 { font: 400 50px/1 Fraunces; letter-spacing: -.03em; } .cb15 .cb-hd p { margin-top: 10px; font-size: 17px; color: #75685a; }
.cb15 .cb-g { margin-top: 36px; display: grid; grid-template-columns: 620px 1fr; gap: 64px; }
.cb15 .cb-ph { height: 420px; border-radius: 6px; overflow: hidden; } .cb15 dl { margin-top: 22px; display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid rgba(42,33,25,.2); padding-top: 16px; }
.cb15 dt { font: 500 11px "JetBrains Mono"; letter-spacing: .08em; color: #8a7c6c; } .cb15 dd { margin-top: 6px; font: 500 19px "Instrument Sans"; }
.cb15 .cb-fm { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 18px; align-content: start; } .cb15 .cb-fm .w { grid-column: 1 / -1; }
.cb15 .cbx-btn { background: #6b2f1e; color: #fff; } .cb15 .cb-ft { grid-column: 1 / -1; display: flex; gap: 20px; align-items: center; margin-top: 4px; }`,
    html: `<div class="stage cb15"><div class="cb-hd"><h2>Private dining for 12 to 40</h2><p>The upstairs room at Nihari House, for birthdays, office dinners and the night before a wedding.</p></div>
  <div class="cb-g"><div><div class="cb-ph">${img("dinner", "cbx-cover", 1000, "The upstairs room set for a long-table dinner")}</div><dl><div><dt>SEATED</dt><dd>40</dd></div><div><dt>STANDING</dt><dd>60</dd></div><div><dt>SET MENUS</dt><dd>from Rs 6,500</dd></div><div><dt>EXTRAS</dt><dd>Screen, mic</dd></div></dl></div>
    <div class="cb-fm"><div class="w">${f("Occasion", "Office dinner", { sel: true })}</div>${f("Guests", "24")}${f("Preferred date", "Fri 24 Oct")}${f("Second choice", "Sat 25 Oct")}${f("Budget per head", "Rs 6,500 – 8,000", { sel: true })}${f("Name", "Maryam Javed")}${f("Mobile", "0302 7788120")}
      <div class="cb-ft"><span class="cbx-btn">Send enquiry</span><p class="cbx-note">We WhatsApp menus and free dates within a day.</p></div></div></div></div>`,
  }),

  // ---------------- enquire ----------------
  "listing-enquiry": () => ({
    css: `.cb16 { background: #f5f4f0; color: #191c1f; padding: 100px 100px; }
.cb16 h2 { font: 600 44px/1 "Instrument Sans"; letter-spacing: -.035em; }
.cb16 .cb-g { margin-top: 34px; display: grid; grid-template-columns: 1fr 380px; gap: 48px; }
.cb16 .cb-li { display: grid; grid-template-columns: 300px 1fr; background: #fff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e1db; height: 210px; }
.cb16 .cb-li > div { padding: 24px 28px; } .cb16 .cb-li b { font-size: 21px; display: block; } .cb16 .cb-li .pr { margin-top: 10px; font: 600 28px "Instrument Sans"; letter-spacing: -.02em; }
.cb16 .cb-li .m { margin-top: 10px; font-size: 15px; color: #60656b; } .cb16 .cb-li .rf { margin-top: 14px; display: flex; gap: 12px; align-items: center; font: 500 12px "JetBrains Mono"; letter-spacing: .05em; color: #60656b; }
.cb16 .cb-li .st { background: #e4f1e6; color: #1f6b35; padding: 4px 10px; border-radius: 99px; font: 600 12px "Instrument Sans"; letter-spacing: 0; }
.cb16 .cb-fm { margin-top: 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px 18px; } .cb16 .cb-fm .w { grid-column: 1 / -1; }
.cb16 .cb-rd { display: flex; gap: 22px; font-size: 15.5px; } .cb16 .cb-rd i { display: inline-block; width: 18px; height: 18px; border-radius: 50%; border: 2px solid #9aa0a6; vertical-align: -3px; margin-right: 8px; } .cb16 .cb-rd i.on { border: 6px solid #0b5cad; }
.cb16 .cbx-btn { background: #0b5cad; color: #fff; }
.cb16 .cb-ag { background: #fff; border-radius: 16px; border: 1px solid #e2e1db; padding: 30px; height: max-content; } .cb16 .cb-ag b { display: block; margin-top: 14px; font-size: 20px; } .cb16 .cb-ag small { color: #60656b; font-size: 14.5px; }
.cb16 .cb-ag .cbx-btn { width: 100%; margin-top: 14px; } .cb16 .cb-ag .wa { background: #1a8d4f; margin-top: 22px; } .cb16 .cb-ag .cl { background: transparent; color: #191c1f; border: 1px solid #191c1f; }
.cb16 .cb-ag p { margin-top: 16px; font-size: 13.5px; color: #60656b; }`,
    html: `<div class="stage cb16"><h2>Interested in this house?</h2>
  <div class="cb-g"><div><div class="cb-li">${img("house", "cbx-cover", 600, "Front of the 10 marla house in DHA Phase 6")}<div><b>10 marla house, DHA Phase 6</b><p class="pr">PKR 4.2 crore</p><p class="m">5 beds · 6 baths · 2,250 sq ft · corner plot</p><p class="rf">REF DHA-6-114 <span class="st">Available</span></p></div></div>
    <div class="cb-fm">${f("Name", "Usman Tariq")}${f("Mobile", "0300 9988776")}<div class="w">${f("Message", "Is DHA-6-114 still available? I’d like to see it this week, after 5 pm.", { ta: true })}</div>
      <div class="w cb-rd"><span><i></i>Send me more details</span><span><i class="on"></i>I’d like a viewing</span></div><div class="w" style="display:flex;gap:20px;align-items:center"><span class="cbx-btn">Send enquiry about DHA-6-114</span><p class="cbx-note">Goes to Bilal only. We never share your number.</p></div></div></div>
    <div class="cb-ag">${cface("bilal", 72)}<b>Bilal Ahmed</b><small>Agent, DHA Phase 6 · 9 years</small><span class="cbx-btn wa">${WA} WhatsApp about this house</span><span class="cbx-btn cl">Call 0300 555 0177</span><p>The WhatsApp message names DHA-6-114 for you.</p></div></div></div>`,
  }),

  "viewing-slots": () => ({
    css: `.cb17 { background: #f1f2f4; color: #15181d; padding: 120px 100px; }
.cb17 h2 { font: 700 48px/1 Archivo; font-stretch: 88%; letter-spacing: -.02em; text-transform: uppercase; }
.cb17 .cb-it { margin-top: 30px; display: grid; grid-template-columns: 260px 1fr auto; gap: 28px; align-items: center; background: #fff; border-radius: 14px; padding: 14px; }
.cb17 .cb-it .t { height: 150px; border-radius: 10px; overflow: hidden; } .cb17 .cb-it b { font-size: 22px; display: block; } .cb17 .cb-it span { color: #5e636b; font-size: 15px; } .cb17 .cb-it .pr { font: 600 26px "Instrument Sans"; padding-right: 20px; text-align: right; } .cb17 .cb-it .pr small { display: block; font-size: 13px; color: #5e636b; font-weight: 400; }
.cb17 .cb-g { margin-top: 28px; display: grid; grid-template-columns: 1fr 440px; gap: 48px; }
.cb17 .cb-lb { font: 500 11.5px "JetBrains Mono"; letter-spacing: .08em; color: #5e636b; margin: 0 0 10px; } .cb17 .cb-r { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
.cb17 .cbx-chip { background: #fff; height: 48px; min-width: 90px; } .cb17 .cbx-chip.on { background: #c8102e; border-color: #c8102e; } .cb17 .cbx-chip.x { opacity: .35; text-decoration: line-through; }
.cb17 .cb-fm { display: grid; gap: 14px; } .cb17 .cb-ck { display: flex; gap: 10px; align-items: center; font-size: 15px; } .cb17 .cb-ck i { width: 20px; height: 20px; border-radius: 4px; background: #c8102e; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 13px; }
.cb17 .cbx-btn { background: #15181d; color: #fff; } .cb17 .cb-mt { font-size: 14px; color: #5e636b; }`,
    html: `<div class="stage cb17"><h2>See it in person</h2>
  <div class="cb-it"><span class="t">${img("camry", "cbx-cover", 520, "Grey Toyota Camry, front three-quarter view")}</span><div><b>Toyota Camry 2.5, 2021, pre-owned</b><span>38,000 km · petrol hybrid · Gulberg showroom · stock no. 2207</span></div><p class="pr">PKR 1.75 crore<small>inspected, 150-point report</small></p></div>
  <div class="cb-g"><div><p class="cb-lb">DAY</p><div class="cb-r">${chip("Thu 16")}${chip("Fri 17")}${chip("Sat 18", true)}${chip("Mon 20")}${chip("Tue 21")}</div><p class="cb-lb">TEST DRIVE TIMES ON SATURDAY · 30 MIN</p><div class="cb-r">${chip("10:00")}${chip("11:00", true)}${chip("12:00", false, "x")}${chip("15:00")}${chip("16:00")}${chip("17:00")}</div><p class="cb-mt">Times from the showroom calendar. Usman meets you at the front desk; parking behind the showroom.</p></div>
    <div class="cb-fm">${f("Name", "Fatima Zahid")}${f("Mobile", "0345 1122334")}<span class="cb-ck"><i>✓</i>I have a valid driving licence and will bring it</span><span class="cbx-btn">Book Sat 11:00 test drive</span></div></div></div>`,
  }),

  "project-brief-steps": () => ({
    css: `.cb18 { background: #16130f; color: #f2ede4; }
.cb18 .cb-l { position: absolute; left: 100px; top: 110px; width: 470px; }
.cb18 h2 { font: 500 58px/1.02 "Bricolage Grotesque"; letter-spacing: -.04em; } .cb18 .cb-p { margin-top: 20px; font-size: 18px; color: #b9b0a2; line-height: 1.5; }
.cb18 ul { margin-top: 30px; display: grid; gap: 12px; font-size: 16px; } .cb18 li::before { content: "— "; color: #ff6b3d; } .cb18 .cb-m { margin-top: 40px; font-size: 15px; color: #b9b0a2; } .cb18 .cb-m b { color: #f2ede4; }
.cb18 .cb-card { position: absolute; right: 100px; top: 100px; width: 660px; height: 700px; background: #221e18; border: 1px solid #3a342b; border-radius: 22px; padding: 44px; }
.cb18 .cb-pg { display: flex; justify-content: space-between; font: 500 12px "JetBrains Mono"; letter-spacing: .08em; color: #b9b0a2; } .cb18 .cb-bar { margin-top: 12px; height: 4px; border-radius: 4px; background: #3a342b; } .cb18 .cb-bar i { display: block; width: 50%; height: 100%; border-radius: 4px; background: #ff6b3d; }
.cb18 h3 { margin-top: 40px; font: 500 32px/1.1 "Bricolage Grotesque"; letter-spacing: -.02em; } .cb18 .cb-hint { margin-top: 8px; color: #b9b0a2; font-size: 15px; }
.cb18 .cb-o { margin-top: 26px; display: grid; gap: 12px; } .cb18 .cb-o span { height: 64px; border: 1px solid #4a433a; border-radius: 14px; display: flex; align-items: center; gap: 16px; padding: 0 20px; font-size: 17px; }
.cb18 .cb-o span i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #8a8174; } .cb18 .cb-o span.on { border-color: #ff6b3d; background: rgba(255,107,61,.08); } .cb18 .cb-o span.on i { border: 6px solid #ff6b3d; }
.cb18 .cb-o small { margin-left: auto; color: #8a8174; font-size: 14px; }
.cb18 .cb-nv { position: absolute; left: 44px; right: 44px; bottom: 40px; display: flex; justify-content: space-between; align-items: center; } .cb18 .cb-nv span:first-child { color: #b9b0a2; font-size: 16px; } .cb18 .cbx-btn { background: #ff6b3d; color: #16130f; }`,
    html: `<div class="stage cb18"><div class="cb-l"><p class="cbx-cap" style="color:#ff6b3d">Kaarkhana · Start a project</p><h2 style="margin-top:18px">Tell us about your project.</h2><p class="cb-p">Four short questions, about two minutes. A call within two working days, then a written proposal.</p><ul><li>We read every brief ourselves</li><li>No pitch decks, no spec work</li><li>Projects start at Rs 5 lakh</li></ul><p class="cb-m">Rather write? <b>hello@kaarkhana.studio</b></p></div>
  <div class="cb-card"><div class="cb-pg"><span>STEP 2 OF 4 · BUDGET</span><span>SERVICES: IDENTITY, PACKAGING</span></div><div class="cb-bar"><i></i></div>
    <h3>What budget are you working with?</h3><p class="cb-hint">A range helps us suggest the right scope. It stays between us.</p>
    <div class="cb-o"><span><i></i>Under Rs 5 lakh<small>a focused piece</small></span><span class="on"><i></i>Rs 5 – 15 lakh<small>most identities</small></span><span><i></i>Rs 15 – 40 lakh<small>identity + packaging range</small></span><span><i></i>Not sure yet</span></div>
    <div class="cb-nv"><span>← Back</span><span class="cbx-btn">Next: timing →</span></div></div></div>`,
  }),

  // ---------------- visit ----------------
  "visit-block": () => ({
    css: `.cb19 { background: #f6f1e8; color: #2b241c; }
.cb19 .cb-map { position: absolute; left: 72px; top: 72px; width: 820px; height: 756px; border-radius: 14px; overflow: hidden; background: #ece4d6; color: #5b4f40; }
.cb19 .cb-map svg { width: 100%; height: 100%; } .cb19 .cbx-pin { background: #b8452c; left: 52%; top: 46%; } .cb19 .cb-lab { position: absolute; left: calc(52% + 24px); top: calc(46% - 46px); background: #fff; padding: 8px 12px; border-radius: 8px; font-weight: 600; font-size: 15px; box-shadow: 0 6px 16px -8px rgba(0,0,0,.4); }
.cb19 .cb-lm { position: absolute; left: 41%; top: 56%; font: italic 500 14px "Instrument Sans"; color: #7a6c59; }
.cb19 .cb-om { position: absolute; right: 18px; bottom: 18px; background: #2b241c; color: #fff; height: 46px; padding: 0 18px; border-radius: 99px; display: flex; align-items: center; font-weight: 600; font-size: 15px; }
.cb19 .cb-d { position: absolute; left: 950px; top: 80px; right: 90px; }
.cb19 .cb-op { display: inline-flex; gap: 8px; align-items: center; font-weight: 600; color: #2f6b3a; font-size: 15px; } .cb19 .cb-op::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: #2f8a45; }
.cb19 h2 { margin-top: 12px; font: 400 48px/1 Fraunces; letter-spacing: -.03em; } .cb19 address { margin-top: 16px; font-size: 19px; line-height: 1.45; } .cb19 address em { display: block; font-size: 15px; color: #7a6c59; }
.cb19 table { margin-top: 20px; width: 100%; border-collapse: collapse; font-size: 15px; } .cb19 td { padding: 7px 0; border-bottom: 1px solid rgba(43,36,28,.12); } .cb19 td + td { text-align: right; } .cb19 tr.t td { font-weight: 700; }
.cb19 .cb-pk { margin-top: 14px; font-size: 14.5px; color: #7a6c59; } .cb19 .cb-b { margin-top: 20px; display: flex; gap: 10px; } .cb19 .cbx-btn { height: 50px; background: #2b241c; color: #fff; } .cb19 .cbx-btn.o { background: transparent; color: #2b241c; border: 1px solid #2b241c; }
.cb19 .cb-en { margin-top: 20px; height: 150px; border-radius: 8px; overflow: hidden; }`,
    html: `<div class="stage cb19"><div class="cb-map">${STREETS}<span class="cbx-pin"><b>K</b></span><span class="cb-lab">Kapra Café</span><span class="cb-lm">Liberty roundabout</span><span class="cb-om">Open in Maps ↗</span></div>
  <div class="cb-d"><span class="cb-op">Open now · until 11 pm</span><h2>Come by.</h2><address>14 Main Boulevard, Gulberg III, Lahore<em>Opposite the petrol pump, two doors from the bookshop</em></address>
    <table><tbody><tr><td>Mon – Thu</td><td class="cbx-tn">8 am – 11 pm</td></tr><tr class="t"><td>Friday (today)</td><td class="cbx-tn">8 am – 1 am</td></tr><tr><td>Sat – Sun</td><td class="cbx-tn">9 am – 1 am</td></tr></tbody></table>
    <p class="cb-pk">Parking: street parking; valet after 7 pm.</p><div class="cb-b"><span class="cbx-btn">Directions</span><span class="cbx-btn o">Call 042 3500 0142</span></div>
    <div class="cb-en">${img("terrace", "cbx-cover", 700, "The café entrance and terrace")}</div></div></div>`,
  }),

  "branch-list": () => ({
    css: `.cb20 { background: #0e0f10; color: #eef0ec; padding: 64px 80px; }
.cb20 .cb-hd { display: flex; justify-content: space-between; align-items: end; } .cb20 h2 { font: 800 56px/.95 Archivo; font-stretch: 85%; text-transform: uppercase; letter-spacing: -.01em; } .cb20 h2 span { color: #d4ff3a; }
.cb20 .cb-f { display: flex; gap: 8px; } .cb20 .cbx-chip { color: #eef0ec; border-color: rgba(238,240,236,.25); } .cb20 .cbx-chip.on { background: #d4ff3a; color: #0e0f10; border-color: #d4ff3a; }
.cb20 .cb-g { margin-top: 30px; display: grid; grid-template-columns: 560px 1fr; gap: 24px; height: 640px; }
.cb20 ul { overflow: hidden; border-top: 1px solid rgba(238,240,236,.16); } .cb20 li { display: grid; grid-template-columns: 44px 1fr auto; gap: 14px; padding: 18px 4px; border-bottom: 1px solid rgba(238,240,236,.12); }
.cb20 li i { font: 600 14px "JetBrains Mono"; font-style: normal; color: #9aa09a; padding-top: 4px; } .cb20 li b { font-size: 19px; display: block; } .cb20 li small { display: block; color: #9aa09a; font-size: 14px; margin-top: 3px; }
.cb20 li .o { color: #a9e05a; } .cb20 li .c { color: #e7a35a; } .cb20 li .bt { display: flex; gap: 8px; align-items: center; } .cb20 li .bt span { height: 44px; padding: 0 14px; border-radius: 99px; border: 1px solid rgba(238,240,236,.3); display: grid; place-items: center; font-size: 14px; font-weight: 600; }
.cb20 li.on { background: rgba(212,255,58,.07); } .cb20 li.on i { color: #d4ff3a; }
.cb20 .cb-map { position: relative; border-radius: 14px; overflow: hidden; background: #1a1c1d; color: #c9cec6; } .cb20 .cb-map svg { width: 100%; height: 100%; }
.cb20 .cbx-pin { background: #3a3f3a; } .cb20 .cbx-pin.on { background: #d4ff3a; } .cb20 .cbx-pin.on b { color: #0e0f10; } .cb20 .cb-cap { position: absolute; left: 18px; bottom: 16px; font: 500 12px "JetBrains Mono"; color: #9aa09a; letter-spacing: .06em; }`,
    html: `<div class="stage cb20"><div class="cb-hd"><h2>Find your club <span>· 6 in 2 cities</span></h2><div class="cb-f">${chip("All")}${chip("Lahore", true)}${chip("Karachi")}${chip("◎ Near me")}</div></div>
  <div class="cb-g"><ul>${[["01", "Gulberg", "Main Boulevard, near MM Alam Road", "Open now · 6 am – 11 pm", "o", 1], ["02", "DHA Phase 5", "Commercial Broadway", "Open now · closes 10 pm", "o"], ["03", "Johar Town", "Block G1, above the bank", "Closes in 40 min", "c"], ["04", "Bahria Town", "Sector C, Talha Block", "Open now · 24 hours", "o"]].map(([n, a, b, s, k, on]) => `<li class="${on ? "on" : ""}"><i>${n}</i><div><b>${a}</b><small>${b}</small><small class="${k}">${s}</small></div><div class="bt"><span>Call</span><span>Directions</span></div></li>`).join("")}</ul>
    <div class="cb-map">${STREETS}${[[30, 40, "01", 1], [62, 58, "02"], [44, 76, "03"], [78, 30, "04"]].map(([x, y, n, on]) => `<span class="cbx-pin${on ? " on" : ""}" style="left:${x}%;top:${y}%"><b>${n}</b></span>`).join("")}<span class="cb-cap">MAP OF LAHORE CLUBS · OPENS IN YOUR MAPS APP</span></div></div></div>`,
  }),

  "offices-clocks": () => ({
    css: `.cb21 { background: #12100e; color: #efe9df; padding: 96px 100px; }
.cb21 .cbx-cap { color: #9b9184; } .cb21 .cb-g { margin-top: 150px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.cb21 h3 { font: 400 96px/.9 "Bodoni Moda"; letter-spacing: -.04em; } .cb21 h3.on { color: #e8b04b; }
.cb21 .cb-t { margin-top: 22px; display: flex; align-items: center; gap: 10px; font: 500 20px "JetBrains Mono"; } .cb21 .cb-t i { width: 9px; height: 9px; border-radius: 50%; background: #e8b04b; } .cb21 .cb-t small { font-size: 13px; color: #9b9184; letter-spacing: .06em; }
.cb21 address { margin-top: 28px; font-size: 17px; line-height: 1.55; color: #cfc6b8; } .cb21 .cb-m { margin-top: 20px; font-size: 17px; text-decoration: underline; text-underline-offset: 5px; }
.cb21 .cb-ft { position: absolute; left: 100px; right: 100px; bottom: 70px; border-top: 1px solid rgba(239,233,223,.15); padding-top: 22px; display: flex; justify-content: space-between; font-size: 15px; color: #9b9184; }`,
    html: `<div class="stage cb21"><p class="cbx-cap">Noor Architects · Studios</p>
  <div class="cb-g">${[["Lahore", "16:42", "PKT · open", "12 Main Boulevard<br>Gulberg III, Lahore 54660", "lahore@noorarchitects.pk", 1], ["Dubai", "15:42", "GST · open", "Office 1402, Bay Square 7<br>Business Bay, Dubai", "dubai@noorarchitects.pk"], ["London", "11:42", "BST · open", "2 Rivington Street<br>Shoreditch, London EC2A", "london@noorarchitects.pk"]].map(([c, t, z, a, m, on]) => `<div><h3 class="${on ? "on" : ""}">${c}</h3><p class="cb-t"><i></i>${t} <small>${z}</small></p><address>${a}</address><p class="cb-m">${m}</p></div>`).join("")}</div>
  <div class="cb-ft"><span>Site visits by appointment in each city.</span><span>Times update in each studio's own time zone.</span></div></div>`,
  }),

  // ---------------- commit ----------------
  "rsvp-card": () => ({
    css: `.cb22 { background: #3b1d22; }
.cb22 .cb-bg { position: absolute; inset: 0; opacity: .55; } .cb22 .cb-bg img { filter: saturate(.7); }
.cb22 .cb-c { position: absolute; left: 50%; top: 110px; width: 640px; margin-left: -320px; background: #fbf6ee; color: #3b1d22; border-radius: 4px; padding: 44px 64px; text-align: center; box-shadow: 0 40px 80px -30px rgba(0,0,0,.6); outline: 1px solid rgba(59,29,34,.2); outline-offset: -14px; }
.cb22 .cb-k { font: 500 12px "JetBrains Mono"; letter-spacing: .14em; color: #9a6a5c; } .cb22 h2 { margin-top: 10px; font: 400 84px/1 "Pinyon Script"; } .cb22 .cb-w { margin-top: 10px; font: italic 400 21px Fraunces; }
.cb22 .cb-v { margin-top: 10px; font-size: 16px; color: #6b4b45; } .cb22 .cb-v a { color: #3b1d22; text-decoration: underline; text-underline-offset: 4px; }
.cb22 hr { margin: 26px 40px; border: 0; border-top: 1px solid rgba(59,29,34,.2); }
.cb22 .cb-ch { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .cb22 .cb-ch span { height: 56px; border-radius: 6px; border: 1px solid rgba(59,29,34,.35); display: grid; place-items: center; font: 500 16px "Instrument Sans"; }
.cb22 .cb-ch span.on { background: #3b1d22; color: #fbf6ee; } .cb22 .cb-fl { margin-top: 18px; display: grid; grid-template-columns: 150px 1fr; gap: 14px; text-align: left; }
.cb22 .cb-st { display: flex; align-items: center; justify-content: space-between; height: 50px; border: 1px solid rgba(0,0,0,.22); border-radius: 10px; padding: 0 6px; background: #fff; font-size: 17px; } .cb22 .cb-st i { font-style: normal; width: 38px; height: 38px; border-radius: 8px; background: #f1e9de; display: grid; place-items: center; }
.cb22 .cbx-btn { margin-top: 20px; width: 100%; background: #7d2b35; color: #fff; } .cb22 .cb-by { margin-top: 12px; font-size: 14px; color: #9a6a5c; }`,
    html: `<div class="stage cb22"><div class="cb-bg">${img("wedding", "cbx-cover", 1600, "")}</div>
  <div class="cb-c"><p class="cb-k">THE WALIMA OF</p><h2>Hira &amp; Zain</h2><p class="cb-w">Saturday 14 November 2026 · 8 pm</p><p class="cb-v">Pearl Continental, Shahrah-e-Quaid-e-Azam, Lahore · <a>Open in Maps</a><br>Dress: formal</p><hr>
    <div class="cb-ch"><span class="on">Joyfully attending</span><span>Regretfully declining</span></div>
    <div class="cb-fl"><div class="cbx-f"><span class="cbx-l">Guests</span><span class="cb-st"><i>−</i>2<i>+</i></span></div>${f("Dietary needs", "One vegetarian", { hint: "optional" })}</div>
    <span class="cbx-btn">Send RSVP</span><p class="cb-by">Kindly reply by 1 November · your invitation allows 2 guests</p></div></div>`,
  }),

  "donation-form": () => ({
    css: `.cb23 { background: #f4f0e6; color: #1f2a22; }
.cb23 .cb-ph { position: absolute; left: 0; top: 0; width: 700px; height: 900px; } .cb23 .cb-ph::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(15,25,18,.75)); }
.cb23 .cb-st { position: absolute; left: 64px; bottom: 64px; width: 560px; color: #fff; z-index: 1; } .cb23 .cb-st h2 { font: 400 52px/1.02 Fraunces; letter-spacing: -.025em; } .cb23 .cb-st p { margin-top: 14px; font-size: 16.5px; opacity: .9; line-height: 1.5; }
.cb23 .cb-c { position: absolute; right: 90px; top: 60px; width: 560px; background: #fff; border-radius: 18px; padding: 34px 36px; box-shadow: 0 30px 60px -40px rgba(0,0,0,.4); }
.cb23 .cb-tg { display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 12px; background: #eef0ea; } .cb23 .cb-tg span { height: 46px; display: grid; place-items: center; border-radius: 9px; font-weight: 600; font-size: 15px; } .cb23 .cb-tg .on { background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.15); }
.cb23 .cb-am { margin-top: 18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } .cb23 .cb-am span { border: 1px solid #cfd6cc; border-radius: 12px; padding: 12px 14px; font: 600 19px "Instrument Sans"; }
.cb23 .cb-am small { display: block; font-size: 12.5px; font-weight: 400; color: #5f6b61; margin-top: 3px; line-height: 1.3; } .cb23 .cb-am span.on { border: 2px solid #23633a; background: #eef6ef; }
.cb23 .cb-r { margin-top: 16px; display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: end; } .cb23 .cb-z { display: flex; gap: 10px; align-items: center; height: 50px; font-size: 15px; } .cb23 .cb-z i { width: 20px; height: 20px; border-radius: 4px; background: #23633a; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 13px; }
.cb23 .cb-pm { margin-top: 16px; display: flex; gap: 8px; } .cb23 .cb-pm span { flex: 1; height: 44px; border-radius: 10px; border: 1px solid #cfd6cc; display: grid; place-items: center; font-size: 14px; font-weight: 600; } .cb23 .cb-pm span.on { border: 2px solid #23633a; }
.cb23 .cbx-btn { margin-top: 18px; width: 100%; height: 56px; background: #23633a; color: #fff; font-size: 17px; } .cb23 .cb-tr { margin-top: 12px; font-size: 13.5px; color: #5f6b61; text-align: center; }`,
    html: `<div class="stage cb23"><div class="cb-ph">${img("classroom", "cbx-cover", 900, "A teacher at the whiteboard and pupils at shared desks (stand-in photo)")}</div>
  <div class="cb-st"><h2>Give a month of school meals.</h2><p>Roti Ghar runs kitchens in 14 government schools in Lahore. 92% of every rupee reaches a school; accounts audited for 2025.</p></div>
  <div class="cb-c"><div class="cb-tg"><span>Give once</span><span class="on">Give monthly</span></div>
    <div class="cb-am">${[["Rs 1,000", "10 meals"], ["Rs 2,500", "a child’s lunches for a month", 1], ["Rs 5,000", "two children, a month"], ["Rs 12,000", "a term for one child"], ["Rs 25,000", "a class for a week"], ["Other", "any amount"]].map(([a, b, on]) => `<span class="${on ? "on" : ""}">${a}<small>${b}</small></span>`).join("")}</div>
    <div class="cb-r">${f("Name", "Kamran Shah")}<span class="cb-z"><i>✓</i>Count as zakat</span></div>
    <div style="margin-top:14px">${f("Email or mobile", "for your receipt", { ph: true })}</div>
    <div class="cb-pm"><span class="on">JazzCash</span><span>Easypaisa</span><span>Bank transfer</span><span>Card</span></div>
    <span class="cbx-btn">Give Rs 2,500 monthly</span><p class="cb-tr">Cancel any time by SMS or email · receipt for every gift</p></div></div>`,
  }),
};
