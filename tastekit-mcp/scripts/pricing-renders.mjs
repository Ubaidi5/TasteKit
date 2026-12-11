// Live renders of every pricing recipe for the Pricing Lab, drawn on the same 1440×900 stage as the hero renders
// (BASE_CSS), with real photos from Unsplash (each one checked by eye in an earlier lab) and CSS/SVG drawings.
// Brands, prices and terms are invented.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  veil: "photo-1600685890506-593fdf55949b", bride: "photo-1610173827043-9db50e0d8ef9", dining: "photo-1414235077428-338989a2e8c0",
  facial: "photo-1570172619644-dfd03ed5d881", classroom: "photo-1509062522246-3755977927d7",
};
export const QPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 900, extra = "", alt = "") => `<img class="${cls}" src="${QPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;

export const PRICE_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure, .stage dl, .stage dd { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .cap { font: 500 12px/1.2 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .tn { font-variant-numeric: tabular-nums; }
.stage s { text-decoration-thickness: 1.5px; }
`;

// ---- drawings shared with the phone renders ----
export const tick = (c = "currentColor", s = 14) => `<svg viewBox="0 0 20 20" width="${s}" height="${s}" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/** Car silhouettes for the size grid (viewBox 120×44). */
export const CAR = {
  sedan: `<path d="M6 32h108M10 32c0-6 4-9 10-9l14-9h36l18 9h14c6 0 10 3 10 9"/><path d="M38 23h44M58 14v9"/><circle cx="30" cy="33" r="6"/><circle cx="92" cy="33" r="6"/>`,
  suv: `<path d="M6 32h108M8 32V22l8-12h58l20 12h12c4 0 6 3 6 10"/><path d="M18 22h76M50 10v12M74 10v12"/><circle cx="30" cy="33" r="7"/><circle cx="92" cy="33" r="7"/>`,
  van: `<path d="M6 32h108M8 32V8h70l20 12h10c4 0 6 4 6 12"/><path d="M78 8v12h30M30 8v24M54 8v24"/><circle cx="28" cy="33" r="7"/><circle cx="94" cy="33" r="7"/>`,
};
export const car = (k, w = 96, stroke = "currentColor") => `<svg viewBox="0 0 120 44" width="${w}" height="${(w * 44) / 120}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CAR[k]}</svg>`;
/** A coffee bag drawn at a height (the coffee club tiers). */
export const bag = (h = 120, fill = "none", stroke = "#2a1d14") => {
  const w = h * 0.62;
  return `<svg viewBox="0 0 62 100" width="${w.toFixed(0)}" height="${h}" fill="none" stroke="${stroke}" stroke-width="${(100 / h) * 1.8}" stroke-linejoin="round" aria-hidden="true"><path d="M8 16h46l4 80H4z" fill="${fill}"/><path d="M8 16l4-10h38l4 10"/><path d="M22 6v10M40 6v10"/><circle cx="31" cy="52" r="11"/><path d="M27 46c6 3 2 9 8 12"/></svg>`;
};
/** A three-seater sofa in one line style (viewBox 300×140). */
export const sofa = (w = 520, stroke = "#2b2520") => `<svg viewBox="0 0 300 140" width="${w}" height="${((w * 140) / 300).toFixed(0)}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M44 72V34c0-10 6-16 16-16h180c10 0 16 6 16 16v38"/><path d="M150 18v58"/><path d="M98 18v58M202 18v58" opacity=".35"/><path d="M20 70c0-8 6-12 14-12s14 4 14 12v42H20z"/><path d="M252 70c0-8 6-12 14-12s14 4 14 12v42h-28z"/><path d="M48 80h204v32H48z"/><path d="M150 80v32"/><path d="M30 112l-4 16M270 112l4 16M60 112v10M240 112v10"/></svg>`;

export const RENDERS = {
  // ---------------- plans ----------------
  "unit-headline": () => ({
    css: `.q1 { background: #f4f2ec; color: #16181a; }
.q1 .hd { position: absolute; left: 0; right: 0; top: 64px; text-align: center; }
.q1 h2 { font: 600 56px/1.02 "Bricolage Grotesque"; letter-spacing: -.035em; } .q1 h2 span { display: block; color: #0f766e; }
.q1 .sw { display: inline-flex; margin-top: 26px; padding: 4px; border-radius: 999px; background: #e4e1d8; font-weight: 600; font-size: 15px; }
.q1 .sw b { padding: 10px 22px; border-radius: 999px; font-weight: 600; } .q1 .sw b:last-child { background: #16181a; color: #f4f2ec; } .q1 .sw em { font-style: normal; color: #9be2d6; margin-left: 6px; }
.q1 .pnl { position: absolute; left: 190px; right: 190px; top: 318px; display: grid; grid-template-columns: 1fr 1.08fr 1fr; border: 1px solid #d9d5ca; border-radius: 20px; background: #fbfaf6; }
.q1 .col { padding: 34px 34px 36px; border-left: 1px solid #e2ded3; } .q1 .col:first-child { border-left: 0; }
.q1 .col.pk { background: #dff1ec; margin: -16px 0 -1px; border-radius: 18px 18px 0 0; padding-top: 50px; border-left: 0; }
.q1 h3 { font: 600 19px/1.2 "Bricolage Grotesque"; } .q1 .wh { margin-top: 6px; font-size: 14px; color: #5d6360; }
.q1 .pr { margin-top: 22px; display: flex; align-items: baseline; gap: 8px; } .q1 .pr b { font: 600 46px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .q1 .pr span { font-size: 14px; color: #5d6360; line-height: 1.25; }
.q1 .bt { display: flex; align-items: center; justify-content: center; height: 46px; margin-top: 22px; border-radius: 10px; border: 1px solid #16181a; font-weight: 600; font-size: 15px; } .q1 .pk .bt { background: #16181a; color: #fff; }
.q1 .ls { margin-top: 24px; font-size: 14.5px; line-height: 1.55; } .q1 .ls p { font-weight: 600; margin-bottom: 6px; } .q1 .ls li { display: flex; gap: 8px; align-items: center; }
.q1 .ft { position: absolute; left: 0; right: 0; bottom: 46px; text-align: center; font-size: 14px; color: #5d6360; }`,
    html: `<div class="stage q1">
  <div class="hd"><h2>You pay per shop,<span>and every user on it is free.</span></h2><div class="sw" role="group" aria-label="Billing"><b>Monthly</b><b>Yearly <em>save 20%</em></b></div></div>
  <div class="pnl">
    <div class="col"><h3>Ek Dukaan</h3><p class="wh">One shop, the owner and staff</p><p class="pr"><b class="tn">Rs 0</b><span>for ever</span></p><span class="bt">Start Ek Dukaan</span><ul class="ls"><p>What you get</p><li>${tick()} Sales and stock for 1 shop</li><li>${tick()} Udhaar book with SMS reminders</li><li>${tick()} Daily cash report</li></ul></div>
    <div class="col pk"><h3>Bazaar</h3><p class="wh">Most shops with 2–19 branches choose this</p><p class="pr"><b class="tn">Rs 2,400</b><span>per shop<br>a month</span></p><span class="bt">Start Bazaar</span><ul class="ls"><p>Everything in Ek Dukaan, plus</p><li>${tick()} Stock synced across shops</li><li>${tick()} Supplier bills and payables</li><li>${tick()} FBR-ready sales tax report</li><li>${tick()} Roles for managers and cashiers</li></ul></div>
    <div class="col"><h3>Chain</h3><p class="wh">20 shops or more</p><p class="pr"><b>Let's talk</b></p><span class="bt">Call our team</span><ul class="ls"><p>Everything in Bazaar, plus</p><li>${tick()} A person who sets it up with you</li><li>${tick()} Your own warehouse view</li><li>${tick()} Uptime written into the contract</li></ul></div>
  </div>
  <p class="ft">Every plan: unlimited users, Urdu and English, your data exported any time. Prices exclude sales tax.</p>
</div>`,
  }),

  "ruled-columns": () => ({
    css: `.q2 { background: #f2ece0; color: #221d17; }
.q2 .hd { position: absolute; left: 96px; right: 96px; top: 70px; display: flex; justify-content: space-between; align-items: flex-end; }
.q2 h2 { font: 300 62px/1 "Fraunces"; letter-spacing: -.03em; max-width: 640px; } .q2 .hd p { max-width: 330px; font-size: 16px; line-height: 1.5; color: #5f574b; }
.q2 .cols { position: absolute; left: 96px; right: 96px; top: 290px; bottom: 74px; display: grid; grid-template-columns: repeat(3, 1fr); }
.q2 .cl { padding: 6px 40px 0; border-left: 1px solid #cfc5b3; } .q2 .cl:first-child { padding-left: 0; border-left: 0; }
.q2 .lb { display: flex; justify-content: space-between; color: #7a7061; } .q2 .lb i { font-style: normal; color: #b4462b; }
.q2 .pr { margin-top: 26px; display: flex; align-items: baseline; gap: 14px; } .q2 .pr b { font: 300 104px/.9 "Fraunces"; letter-spacing: -.05em; } .q2 .pr s { font: 400 22px/1 "Fraunces"; color: #9a8f7e; } .q2 .pr span { font-size: 15px; color: #7a7061; white-space: nowrap; }
.q2 .wh { margin-top: 18px; font: italic 400 21px/1.3 "Fraunces"; }
.q2 ul { margin-top: 22px; font-size: 15px; line-height: 1.9; color: #4d463c; } .q2 li::before { content: "— "; color: #b7ab98; }
.q2 .go { display: inline-block; margin-top: 26px; font-weight: 600; font-size: 15px; border-bottom: 1.5px solid currentColor; padding-bottom: 3px; }`,
    html: `<div class="stage q2">
  <div class="hd"><h2>Pricing for every stage of your writing</h2><p>Every plan has your own domain, no ads on your pages, and an export of everything you've written, any time.</p></div>
  <div class="cols">
    <div class="cl"><p class="lb cap"><span>Reader</span></p><p class="pr"><b class="tn">0</b><span>rupees</span></p><p class="wh">Read, save and follow writers.</p><ul><li>3 drafts</li><li>Highlights and notes</li><li>The weekly digest</li></ul><span class="go">Start reading →</span></div>
    <div class="cl"><p class="lb cap"><span>Writer</span><i>The one most writers pick</i></p><p class="pr"><b class="tn">1,200</b><s>1,800</s><span>a month</span></p><p class="wh">Publish weekly, get paid by readers.</p><ul><li>Unlimited drafts and posts</li><li>Paid posts and a members' list</li><li>Your own domain</li><li>Stats by post and by reader</li></ul><span class="go">Start writing →</span></div>
    <div class="cl"><p class="lb cap"><span>Publisher</span></p><p class="pr"><b class="tn">3,400</b><s>4,200</s><span>a month</span></p><p class="wh">Run a magazine with editors.</p><ul><li>5 editor seats</li><li>Issues and sections</li><li>Contributor payouts</li></ul><span class="go">Start a magazine →</span></div>
  </div>
</div>`,
  }),

  "split-two": () => ({
    css: `.q3 { background: #ecebe6; color: #131313; }
.q3 .hd { position: absolute; left: 96px; top: 70px; right: 96px; display: flex; justify-content: space-between; align-items: flex-end; }
.q3 h2 { font: 800 60px/.98 "Archivo"; font-stretch: 110%; letter-spacing: -.035em; } .q3 .hd p { max-width: 380px; font-size: 16px; line-height: 1.5; color: #55544f; }
.q3 .two { position: absolute; left: 96px; right: 96px; top: 268px; bottom: 96px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.q3 .pl { border-radius: 22px; padding: 40px 44px; display: flex; flex-direction: column; background: #fbfaf7; border: 1px solid #d9d7cf; }
.q3 .pl.dk { background: #131313; color: #f1efe8; border-color: #131313; }
.q3 .nm { display: flex; justify-content: space-between; } .q3 .nm h3 { font: 700 24px/1 "Archivo"; } .q3 .dk .nm .cap { color: #ff6a3d; }
.q3 .pr { margin-top: 24px; display: flex; align-items: baseline; gap: 10px; } .q3 .pr b { font: 800 58px/1 "Archivo"; letter-spacing: -.04em; } .q3 .pr span { font-size: 16px; opacity: .7; }
.q3 .hw { margin-top: 10px; font-size: 17px; font-weight: 600; }
.q3 ul { margin-top: 22px; display: grid; gap: 10px; font-size: 15.5px; } .q3 li { display: flex; gap: 10px; align-items: center; opacity: .88; }
.q3 .bt { margin-top: auto; height: 54px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 16px; background: #131313; color: #fbfaf7; } .q3 .dk .bt { background: #ff6a3d; color: #131313; }
.q3 .nt { position: absolute; left: 96px; bottom: 44px; font-size: 14px; color: #55544f; }`,
    html: `<div class="stage q3">
  <div class="hd"><h2>Design on subscription.<br>Pause or cancel any month.</h2><p>Both plans include a senior designer, Figma and Webflow files, and a 48-hour turnaround on most requests.</p></div>
  <div class="two">
    <div class="pl"><div class="nm"><h3>Standard</h3></div><p class="pr"><b class="tn">Rs 450,000</b><span>a month</span></p><p class="hw">One request at a time</p><ul><li>${tick()} Unlimited requests in the queue</li><li>${tick()} Brand, web and social design</li><li>${tick()} A weekly call on Mondays</li></ul><span class="bt">Start Standard</span></div>
    <div class="pl dk"><div class="nm"><h3>Pro</h3><span class="cap">For teams shipping weekly</span></div><p class="pr"><b class="tn">Rs 750,000</b><span>a month</span></p><p class="hw">Two requests at a time</p><ul><li>${tick()} Everything in Standard</li><li>${tick()} Webflow development included</li><li>${tick()} A shared Slack channel</li><li>${tick()} Same-day replies</li></ul><span class="bt">Start Pro</span></div>
  </div>
  <p class="nt">Prices exclude sales tax. Pause any month; your queue waits for you.</p>
</div>`,
  }),

  "plans-to-table": () => ({
    css: `.q4 { background: #f6f5f1; color: #1b1e22; }
.q4 .hd { position: absolute; left: 96px; right: 96px; top: 56px; display: flex; justify-content: space-between; align-items: center; }
.q4 h2 { font: 600 44px/1 "Instrument Sans"; letter-spacing: -.03em; }
.q4 .sw { display: inline-flex; padding: 4px; border-radius: 999px; border: 1px solid #d4d2cb; font-size: 14px; font-weight: 600; } .q4 .sw b { padding: 8px 18px; border-radius: 999px; } .q4 .sw b:first-child { background: #1b1e22; color: #fff; }
.q4 table { position: absolute; left: 96px; width: calc(100% - 192px); top: 140px; border-collapse: separate; border-spacing: 0; font-size: 15px; }
.q4 th, .q4 td { padding: 12px 20px; text-align: left; } .q4 thead th { vertical-align: top; padding-top: 24px; padding-bottom: 22px; }
.q4 .c1 { background: #e4efe6; } .q4 .c2 { background: #f9e1d3; } .q4 .c3 { background: #dfe7f4; }
.q4 thead .c1, .q4 thead .c2, .q4 thead .c3 { border-radius: 16px 16px 0 0; width: 25%; }
.q4 thead h3 { font: 600 18px/1 "Instrument Sans"; } .q4 thead .c2 h3::after { content: "Most clinics"; margin-left: 10px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #a24a1d; }
.q4 thead .pr { margin-top: 12px; font: 600 36px/1 "Instrument Sans"; letter-spacing: -.03em; } .q4 thead .pr span { font-size: 14px; font-weight: 400; color: #5a5f66; letter-spacing: 0; }
.q4 thead .bt { margin-top: 14px; height: 40px; border-radius: 9px; display: flex; align-items: center; justify-content: center; background: #1b1e22; color: #fff; font-weight: 600; font-size: 14px; }
.q4 .gp th { padding-top: 18px; padding-bottom: 8px; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; color: #6c7178; }
.q4 tbody th { font-weight: 500; } .q4 tbody tr:not(.gp) > * { border-top: 1px solid rgba(27, 30, 34, .08); } .q4 .no { color: #9a9ea5; }`,
    html: `<div class="stage q4">
  <div class="hd"><h2>Plans for every size of clinic</h2><div class="sw" role="group" aria-label="Billing"><b>Monthly</b><b>Yearly · 2 months free</b></div></div>
  <table><thead><tr><th scope="col"></th><th scope="col" class="c1"><h3>Solo</h3><p class="pr tn">Rs 6,000<span> /month</span></p><span class="bt">Start Solo</span></th><th scope="col" class="c2"><h3>Practice</h3><p class="pr tn">Rs 14,000<span> /month</span></p><span class="bt">Start Practice</span></th><th scope="col" class="c3"><h3>Group</h3><p class="pr tn">Rs 32,000<span> /month</span></p><span class="bt">Start Group</span></th></tr></thead>
  <tbody>
    <tr class="gp"><th colspan="1">Appointments</th><td class="c1"></td><td class="c2"></td><td class="c3"></td></tr>
    <tr><th scope="row">Online booking page</th><td class="c1">${tick()}</td><td class="c2">${tick()}</td><td class="c3">${tick()}</td></tr>
    <tr><th scope="row">Rooms and chairs</th><td class="c1 tn">1</td><td class="c2 tn">5</td><td class="c3">Unlimited</td></tr>
    <tr><th scope="row">SMS and WhatsApp reminders</th><td class="c1 no">—</td><td class="c2">${tick()}</td><td class="c3">${tick()}</td></tr>
    <tr class="gp"><th>Records</th><td class="c1"></td><td class="c2"></td><td class="c3"></td></tr>
    <tr><th scope="row">Patient history kept</th><td class="c1">2 years</td><td class="c2">10 years</td><td class="c3">Unlimited</td></tr>
    <tr><th scope="row">X-ray and photo storage</th><td class="c1 tn">20 GB</td><td class="c2 tn">200 GB</td><td class="c3 tn">2 TB</td></tr>
  </tbody></table>
</div>`,
  }),

  // ---------------- chooser ----------------
  "radio-chooser": () => ({
    css: `.q5 { background: #eef1ee; color: #18201c; }
.q5 h2 { position: absolute; left: 110px; top: 84px; font: 400 54px/1 "Instrument Serif"; letter-spacing: -.01em; } .q5 .sb { position: absolute; left: 112px; top: 150px; font-size: 16px; color: #56625b; }
.q5 .rows { position: absolute; left: 110px; top: 218px; width: 600px; display: grid; gap: 10px; }
.q5 .rw { display: grid; grid-template-columns: 26px 1fr auto; gap: 16px; align-items: center; padding: 20px 22px; border-radius: 14px; border: 1px solid #d3dbd5; background: #f7f9f7; }
.q5 .rw i { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid #9aa8a0; } .q5 .rw.on { background: #fff; border-color: #18201c; box-shadow: inset 3px 0 0 #2f7d57; } .q5 .rw.on i { border: 6px solid #18201c; }
.q5 .rw h3 { font: 600 18px/1.2 "Instrument Sans"; } .q5 .rw p { font-size: 14px; color: #5f6b64; margin-top: 3px; } .q5 .rw b { font: 600 18px/1 "Instrument Sans"; }
.q5 .cd { position: absolute; left: 790px; top: 218px; width: 540px; padding: 36px 40px; border-radius: 20px; background: #fff; box-shadow: 0 30px 60px -30px rgba(20, 40, 30, .35); }
.q5 .cd .cap { color: #2f7d57; } .q5 .cd h3 { margin-top: 12px; font: 400 40px/1 "Instrument Serif"; }
.q5 .cd .pr { margin-top: 16px; display: flex; gap: 12px; align-items: baseline; } .q5 .cd .pr b { font: 600 46px/1 "Instrument Sans"; letter-spacing: -.03em; } .q5 .cd .pr span { color: #5f6b64; }
.q5 .cd ul { margin-top: 22px; display: grid; gap: 9px; font-size: 15.5px; } .q5 .cd li { display: flex; gap: 10px; align-items: center; }
.q5 .cd .bt { margin-top: 28px; height: 52px; border-radius: 999px; background: #18201c; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 600; }`,
    html: `<div class="stage q5">
  <h2>Choose the check-up that fits</h2><p class="sb">Results in 48 hours, explained by a doctor on a call. Shifa Labs, Gulberg.</p>
  <div class="rows" role="radiogroup" aria-label="Check-ups">
    <div class="rw"><i></i><div><h3>Essential</h3><p>Under 35, feeling fine</p></div><b class="tn">Rs 9,500</b></div>
    <div class="rw on"><i></i><div><h3>Complete</h3><p>35 to 55, once a year</p></div><b class="tn">Rs 18,000</b></div>
    <div class="rw"><i></i><div><h3>Heart</h3><p>Heart trouble in the family</p></div><b class="tn">Rs 24,000</b></div>
    <div class="rw"><i></i><div><h3>Executive</h3><p>Everything, in one morning</p></div><b class="tn">Rs 46,000</b></div>
  </div>
  <div class="cd" aria-live="polite"><p class="cap">The one most people over 35 book</p><h3>Complete check-up</h3><p class="pr"><b class="tn">Rs 18,000</b><span>· about 3 hours</span></p><ul><li>${tick("#2f7d57")} 42 blood markers, fasting</li><li>${tick("#2f7d57")} ECG and abdominal ultrasound</li><li>${tick("#2f7d57")} Eye and dental screening</li><li>${tick("#2f7d57")} 20-minute call with a physician</li><li>${tick("#2f7d57")} Breakfast after the blood draw</li></ul><span class="bt">Book the Complete check-up</span></div>
</div>`,
  }),

  "billing-cards": () => ({
    css: `.q6 { background: #f5f4f0; color: #121212; }
.q6 .lt { position: absolute; left: 110px; top: 130px; width: 560px; }
.q6 h2 { font: 400 66px/.98 "Instrument Serif"; letter-spacing: -.01em; }
.q6 .lt p { margin-top: 20px; font-size: 17px; line-height: 1.5; color: #55534d; }
.q6 .lt ul { margin-top: 34px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 24px; font-size: 15.5px; } .q6 .lt li { display: flex; gap: 10px; align-items: center; }
.q6 .rt { position: absolute; left: 790px; top: 150px; width: 520px; display: grid; gap: 12px; }
.q6 .bc { display: grid; grid-template-columns: 30px 1fr auto; gap: 14px; padding: 24px 26px; border-radius: 16px; border: 1px solid #d6d4cd; background: #fff; }
.q6 .bc i { margin-top: 3px; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid #a4a29a; } .q6 .bc.on { border: 2px solid #121212; } .q6 .bc.on i { border: 7px solid #121212; }
.q6 .bc h3 { font: 600 19px/1 "Instrument Sans"; } .q6 .bc p { margin-top: 7px; font-size: 14px; color: #6b6962; } .q6 .bc em { font-style: normal; display: inline-block; margin-top: 10px; padding: 3px 9px; border-radius: 999px; background: #e8f3d9; color: #3d6a10; font-size: 12.5px; font-weight: 600; }
.q6 .bc b { font: 600 30px/1 "Instrument Sans"; letter-spacing: -.02em; text-align: right; } .q6 .bc b small { display: block; margin-top: 4px; font-size: 13px; font-weight: 400; color: #6b6962; letter-spacing: 0; }
.q6 .bt { margin-top: 10px; height: 58px; border-radius: 14px; background: #121212; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 17px; }
.q6 .gu { text-align: center; font-size: 14px; color: #6b6962; }`,
    html: `<div class="stage q6">
  <div class="lt"><h2>Everything in Qalam, one price.</h2><p>No tiers to compare: every feature, on every device, for one price a month.</p><ul><li>${tick()} Unlimited notes and notebooks</li><li>${tick()} Works offline</li><li>${tick()} Sync on 3 devices</li><li>${tick()} Urdu and English search</li><li>${tick()} Export to Word and PDF</li><li>${tick()} Shared notebooks</li></ul></div>
  <div class="rt" role="radiogroup" aria-label="How to pay">
    <div class="bc on"><i></i><div><h3>Yearly</h3><p>Rs 14,400 billed once a year<br>14-day free trial</p><em>Save Rs 7,200 a year</em></div><b class="tn">Rs 1,200<small>a month</small></b></div>
    <div class="bc"><i></i><div><h3>Monthly</h3><p>Billed every month<br>7-day free trial</p></div><b class="tn">Rs 1,800<small>a month</small></b></div>
    <span class="bt">Start the yearly trial</span>
    <p class="gu">Not for you? A full refund in the first 30 days.</p>
  </div>
</div>`,
  }),

  // ---------------- calculator ----------------
  "usage-slider": () => ({
    css: `.q7 { background: #f1f2f6; color: #14161d; }
.q7 .hd { position: absolute; left: 0; right: 0; top: 78px; text-align: center; } .q7 h2 { font: 600 52px/1.02 "Instrument Sans"; letter-spacing: -.035em; } .q7 .hd p { margin-top: 14px; font-size: 17px; color: #5b6070; }
.q7 .pnl { position: absolute; left: 190px; right: 190px; top: 286px; height: 380px; border-radius: 24px; background: #fff; box-shadow: 0 30px 70px -40px rgba(20, 22, 40, .4); display: grid; grid-template-columns: 1.45fr 1fr; overflow: hidden; }
.q7 .lf { padding: 48px 52px; } .q7 .lf h3 { font: 600 21px/1.2 "Instrument Sans"; }
.q7 .val { margin-top: 26px; display: flex; align-items: center; gap: 12px; } .q7 .val b { font: 600 30px/1 "Instrument Sans"; } .q7 .val i { width: 40px; height: 40px; border-radius: 50%; border: 1px solid #c9ccd6; display: grid; place-items: center; font-style: normal; font-size: 20px; color: #5b6070; }
.q7 .tr { position: relative; margin-top: 34px; height: 8px; border-radius: 4px; background: #e2e4ec; } .q7 .tr::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 42%; border-radius: 4px; background: #4f46e5; }
.q7 .tr span { position: absolute; left: 42%; top: 50%; width: 30px; height: 30px; margin: -15px 0 0 -15px; border-radius: 50%; background: #fff; border: 3px solid #4f46e5; box-shadow: 0 4px 10px rgba(79, 70, 229, .3); }
.q7 .tk { margin-top: 14px; display: flex; justify-content: space-between; color: #7a8092; }
.q7 .rt { background: #14161d; color: #fff; padding: 48px 44px; display: flex; flex-direction: column; }
.q7 .rt .cap { color: #a5b4fc; } .q7 .rt .pr { margin-top: 18px; font: 600 60px/1 "Instrument Sans"; letter-spacing: -.04em; } .q7 .rt .pr span { font-size: 18px; font-weight: 400; color: #b9bdcc; letter-spacing: 0; }
.q7 .rt .ea { margin-top: 10px; color: #b9bdcc; font-size: 16px; } .q7 .rt .pl { margin-top: 22px; font-size: 15px; } .q7 .rt .pl b { color: #a5b4fc; }
.q7 .rt .bt { margin-top: auto; height: 52px; border-radius: 12px; background: #fff; color: #14161d; display: flex; align-items: center; justify-content: center; font-weight: 600; }`,
    html: `<div class="stage q7">
  <div class="hd"><h2>Rs 450 per property, less as you grow.</h2><p>Rent reminders, receipts and repairs for every flat you manage. No setup fee; change any month.</p></div>
  <div class="pnl">
    <div class="lf"><h3>Properties you manage</h3><div class="val"><i aria-hidden="true">−</i><b class="tn">100 properties</b><i aria-hidden="true">+</i></div><div class="tr" role="slider" aria-valuetext="100 properties, 38,000 rupees a month"><span></span></div><div class="tk cap tn"><span>10</span><span>50</span><span>100</span><span>250</span><span>500+</span></div></div>
    <div class="rt" aria-live="polite"><p class="cap">Your price</p><p class="pr tn">Rs 38,000<span> /month</span></p><p class="ea tn">Rs 380 a property</p><p class="pl">You'd be on <b>Portfolio</b>: owner statements and a tenant app.</p><span class="bt">Start a 30-day trial</span></div>
  </div>
</div>`,
  }),

  "quote-builder": () => ({
    css: `.q8 { background: #efe9df; color: #241c14; }
.q8 h2 { position: absolute; left: 96px; top: 70px; font: 400 54px/1 "Fraunces"; letter-spacing: -.025em; } .q8 .sb { position: absolute; left: 98px; top: 138px; font-size: 16px; color: #6f6252; }
.q8 .qs { position: absolute; left: 96px; top: 210px; width: 760px; display: grid; gap: 26px; }
.q8 .q h3 { font: 600 16px/1 "Instrument Sans"; } .q8 .op { margin-top: 12px; display: flex; gap: 8px; }
.q8 .op span { flex: 1; height: 58px; border-radius: 12px; border: 1px solid #d2c6b5; background: #f7f3ec; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 600; font-size: 15px; }
.q8 .op span small { font: 500 11px/1 "JetBrains Mono"; color: #8a7b67; margin-top: 5px; } .q8 .op .on { background: #241c14; color: #f7f3ec; border-color: #241c14; } .q8 .op .on small { color: #d7b98f; }
.q8 .es { position: absolute; left: 920px; top: 210px; width: 424px; border-radius: 20px; background: #241c14; color: #f3ece1; padding: 32px 34px; }
.q8 .es .cap { color: #d7b98f; } .q8 .es dl { margin-top: 20px; display: grid; gap: 12px; font-size: 15px; } .q8 .es dl div { display: flex; justify-content: space-between; } .q8 .es dt { color: #c7baa7; }
.q8 .es .tt { margin-top: 20px; padding-top: 18px; border-top: 1px solid rgba(243, 236, 225, .2); } .q8 .es .tt b { display: block; font: 400 54px/1 "Fraunces"; letter-spacing: -.03em; } .q8 .es .tt p { margin-top: 8px; font-size: 14px; color: #c7baa7; }
.q8 .es .bt { margin-top: 24px; height: 52px; border-radius: 999px; background: #d7b98f; color: #241c14; display: flex; align-items: center; justify-content: center; font-weight: 600; }`,
    html: `<div class="stage q8">
  <h2>Your kitchen, priced in a minute</h2><p class="sb">Within 10% of the final quote, or we match this number. Lakri Kitchens, Lahore.</p>
  <div class="qs">
    <fieldset class="q" style="border:0;margin:0;padding:0"><h3>Size of the kitchen</h3><div class="op"><span>Small<small>up to 8 ft</small></span><span class="on">Medium<small>8–14 ft</small></span><span>Large<small>14 ft +</small></span></div></fieldset>
    <fieldset class="q" style="border:0;margin:0;padding:0"><h3>Worktop</h3><div class="op"><span>Laminate<small>included</small></span><span class="on">Granite<small>+ Rs 180,000</small></span><span>Quartz<small>+ Rs 310,000</small></span></div></fieldset>
    <fieldset class="q" style="border:0;margin:0;padding:0"><h3>Fitting</h3><div class="op"><span class="on">We fit it<small>+ Rs 90,000</small></span><span>Your carpenter<small>— </small></span></div></fieldset>
    <fieldset class="q" style="border:0;margin:0;padding:0"><h3>When</h3><div class="op"><span class="on">In 6 weeks<small>standard</small></span><span>In 3 weeks<small>+ 10%</small></span></div></fieldset>
  </div>
  <div class="es" aria-live="polite"><p class="cap">Your estimate</p><dl><div><dt>Cabinets, medium</dt><dd class="tn">Rs 620,000</dd></div><div><dt>Granite worktop</dt><dd class="tn">Rs 180,000</dd></div><div><dt>Fitting by our team</dt><dd class="tn">Rs 90,000</dd></div></dl><div class="tt"><b class="tn">Rs 890,000</b><p>Ready in about 6 weeks · tax included</p></div><span class="bt">Send me this quote</span></div>
</div>`,
  }),

  "bill-preview": () => ({
    css: `.q9 { background: #0d0f12; color: #e7e9ee; }
.q9 h2 { position: absolute; left: 110px; top: 110px; font: 600 50px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .q9 .sb { position: absolute; left: 112px; top: 232px; width: 520px; font-size: 16px; line-height: 1.5; color: #9aa1ad; }
.q9 .sl { position: absolute; left: 110px; top: 330px; width: 560px; display: grid; gap: 34px; }
.q9 .sl h3 { display: flex; justify-content: space-between; font: 500 15px/1 "Instrument Sans"; } .q9 .sl h3 b { font: 500 15px/1 "JetBrains Mono"; color: #fff; } .q9 .sl h3 small { color: #7b8290; font: 400 12px/1 "JetBrains Mono"; margin-left: 10px; }
.q9 .sl .tr { position: relative; margin-top: 16px; height: 4px; border-radius: 2px; background: #2a2f38; } .q9 .sl .tr i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; background: #4ade80; }
.q9 .sl .tr span { position: absolute; top: 50%; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; background: #fff; }
.q9 .rc { position: absolute; left: 820px; top: 96px; width: 420px; padding: 30px 32px 44px; background: #f3f1ea; color: #15161a; transform: rotate(-1.2deg); font: 400 14.5px/1.5 "JetBrains Mono"; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), 95% 100%, 90% calc(100% - 12px), 85% 100%, 80% calc(100% - 12px), 75% 100%, 70% calc(100% - 12px), 65% 100%, 60% calc(100% - 12px), 55% 100%, 50% calc(100% - 12px), 45% 100%, 40% calc(100% - 12px), 35% 100%, 30% calc(100% - 12px), 25% 100%, 20% calc(100% - 12px), 15% 100%, 10% calc(100% - 12px), 5% 100%, 0 calc(100% - 12px)); }
.q9 .rc .tp { text-align: center; letter-spacing: .2em; font-weight: 600; } .q9 .rc .dt { text-align: center; color: #6b6d73; font-size: 12.5px; margin-bottom: 18px; }
.q9 .rc table { width: 100%; border-collapse: collapse; } .q9 .rc td { padding: 5px 0; vertical-align: top; } .q9 .rc td:last-child { text-align: right; } .q9 .rc small { display: block; color: #6b6d73; font-size: 12px; }
.q9 .rc .hr td { border-top: 1px dashed #9b9ca1; padding-top: 12px; } .q9 .rc .tt td { font-size: 22px; font-weight: 600; } .q9 .rc .ft { margin-top: 16px; text-align: center; color: #6b6d73; font-size: 12px; }`,
    html: `<div class="stage q9">
  <h2>Here's your first bill,<br>before you get it.</h2><p class="sb">Build minutes are counted to the second. Move the sliders to your team's numbers.</p>
  <div class="sl">
    <div><h3>Builds a month<b class="tn">1,200<small>× ~5 min</small></b></h3><div class="tr"><i style="width:48%"></i><span style="left:48%"></span></div></div>
    <div><h3>Seats<b class="tn">4<small>$5 each after 3</small></b></h3><div class="tr"><i style="width:18%"></i><span style="left:18%"></span></div></div>
    <div><h3>Cache storage<b class="tn">40 GB<small>$0.10 per GB</small></b></h3><div class="tr"><i style="width:30%"></i><span style="left:30%"></span></div></div>
  </div>
  <div class="rc"><p class="tp">PIPEYARD</p><p class="dt">Estimate · billed on the 1st</p><table>
    <tr><td>Team plan</td><td class="tn">$20.00</td></tr>
    <tr><td>Build minutes<small>6,000 × $0.003</small></td><td class="tn">$18.00</td></tr>
    <tr><td>Extra seat<small>1 × $5.00</small></td><td class="tn">$5.00</td></tr>
    <tr><td>Cache storage<small>40 GB × $0.10</small></td><td class="tn">$4.00</td></tr>
    <tr><td>Free minutes<small>first 3,000</small></td><td class="tn">−$9.00</td></tr>
    <tr class="hr tt"><td>Total</td><td class="tn">$38.00</td></tr></table><p class="ft">No card needed to start · cancel any time</p></div>
</div>`,
  }),

  "fee-versus-bars": () => ({
    css: `.q10 { background: #0f3d2e; color: #effaf3; }
.q10 h2 { position: absolute; left: 96px; top: 96px; width: 560px; font: 600 58px/1.02 "Bricolage Grotesque"; letter-spacing: -.035em; } .q10 h2 u { text-decoration: none; display: inline-block; padding: 0 12px; border-radius: 10px; background: #effaf3; color: #0f3d2e; }
.q10 .sb { position: absolute; left: 98px; top: 330px; width: 480px; font-size: 16px; line-height: 1.5; color: #b8d8c8; }
.q10 .ch { position: absolute; left: 98px; top: 420px; display: flex; gap: 8px; } .q10 .ch span { padding: 10px 16px; border-radius: 999px; border: 1px solid rgba(239, 250, 243, .35); font-weight: 600; font-size: 14px; } .q10 .ch .on { background: #effaf3; color: #0f3d2e; }
.q10 .bars { position: absolute; left: 700px; right: 96px; top: 130px; display: grid; gap: 28px; }
.q10 .br h3 { display: flex; justify-content: space-between; font: 500 16px/1 "Instrument Sans"; } .q10 .br h3 b { font: 600 18px/1 "Bricolage Grotesque"; }
.q10 .br div { margin-top: 12px; height: 34px; border-radius: 8px; background: rgba(239, 250, 243, .16); } .q10 .br p { margin-top: 8px; font-size: 13px; color: #9cc4b2; }
.q10 .br.us div { background: #c6f36b; } .q10 .br.us h3 b { color: #c6f36b; }
.q10 .sv { margin-top: 4px; display: flex; justify-content: space-between; align-items: center; } .q10 .sv b { font: 600 26px/1 "Bricolage Grotesque"; color: #c6f36b; } .q10 .sv span { height: 52px; padding: 0 28px; border-radius: 999px; background: #c6f36b; color: #0f3d2e; display: flex; align-items: center; font-weight: 700; }`,
    html: `<div class="stage q10">
  <h2>Send <u class="tn">Rs 100,000</u> home for Rs 290.</h2><p class="sb">From Dubai to any bank or JazzCash wallet in Pakistan, usually in minutes. The rate is the mid-market rate; the fee is the only cost.</p>
  <div class="ch" role="group" aria-label="Amount"><span>Rs 50,000</span><span class="on">Rs 100,000</span><span>Rs 250,000</span></div>
  <div class="bars">
    <div class="br"><h3>Bank wire<b class="tn">Rs 1,850</b></h3><div style="width:100%"></div><p>Fee plus a weaker exchange rate</p></div>
    <div class="br"><h3>Card transfer<b class="tn">Rs 1,200</b></h3><div style="width:65%"></div><p>Card fee and a 1% rate margin</p></div>
    <div class="br"><h3>Exchange shop<b class="tn">Rs 760</b></h3><div style="width:41%"></div><p>A trip to the counter, cash only</p></div>
    <div class="br us"><h3>Sarraf<b class="tn">Rs 290</b></h3><div style="width:16%"></div><p>Flat fee, mid-market rate</p></div>
    <div class="sv"><b class="tn">You keep Rs 1,560 more</b><span>Send money</span></div>
  </div>
</div>`,
  }),

  // ---------------- list ----------------
  "service-menu": () => ({
    css: `.q11 { background: #f6f0e8; color: #2a211c; }
.q11 .ph1 { position: absolute; left: 0; top: 0; height: 100%; width: 420px; object-fit: cover; object-position: 40% center; }
.q11 .bd { position: absolute; left: 500px; right: 86px; top: 64px; }
.q11 h2 { font: 400 56px/1 "Bodoni Moda"; letter-spacing: -.02em; } .q11 .sb { margin-top: 12px; font-size: 15px; color: #7a6a5c; }
.q11 .gs { margin-top: 36px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px 56px; }
.q11 .gp h3 { display: flex; align-items: center; gap: 16px; font: italic 400 26px/1 "Bodoni Moda"; } .q11 .gp h3::before, .q11 .gp h3::after { content: ""; flex: 1; height: 1px; background: #cdbcaa; }
.q11 .gp li { margin-top: 15px; display: flex; align-items: baseline; gap: 8px; font-size: 13.5px; letter-spacing: .1em; text-transform: uppercase; }
.q11 .gp li small { font: 400 12px/1 "Instrument Sans"; letter-spacing: 0; text-transform: none; color: #8d7c6c; } .q11 .gp li i { flex: 1; border-bottom: 1.5px dotted #bfae9c; transform: translateY(-3px); } .q11 .gp li b { font: 500 15px/1 "Instrument Sans"; letter-spacing: 0; }
.q11 .bt { position: absolute; left: 500px; bottom: 54px; display: inline-flex; align-items: center; height: 50px; padding: 0 28px; border-radius: 999px; background: #2a211c; color: #f6f0e8; font-weight: 600; }`,
    html: `<div class="stage q11">
  ${img("facial", "ph1", 900, "", "A facial treatment in a quiet room")}
  <div class="bd"><h2>Treatments and prices</h2><p class="sb">Consultation included in every treatment. Prices include tax. Noor Skin Studio, Gulberg III.</p>
  <div class="gs">
    <div class="gp"><h3>Facials</h3><ul><li>Classic facial<small>60 min</small><i></i><b class="tn">6,500</b></li><li>Hydra glow<small>75 min</small><i></i><b class="tn">9,800</b></li><li>Acne clear<small>60 min</small><i></i><b class="tn">7,200</b></li><li>Bridal glow<small>90 min</small><i></i><b class="tn">14,000</b></li></ul></div>
    <div class="gp"><h3>Hands and feet</h3><ul><li>Manicure<small>40 min</small><i></i><b class="tn">2,800</b></li><li>Gel manicure<small>60 min</small><i></i><b class="tn">4,200</b></li><li>Pedicure<small>50 min</small><i></i><b class="tn">3,500</b></li><li>Paraffin add-on<small>15 min</small><i></i><b class="tn">1,200</b></li></ul></div>
    <div class="gp"><h3>Massage</h3><ul><li>Head and shoulders<small>30 min</small><i></i><b class="tn">3,000</b></li><li>Full body<small>60 min</small><i></i><b class="tn">7,500</b></li></ul></div>
    <div class="gp"><h3>Brows and lashes</h3><ul><li>Brow shape<small>20 min</small><i></i><b class="tn">1,500</b></li><li>Lash lift<small>45 min</small><i></i><b class="tn">5,500</b></li></ul></div>
  </div></div>
  <span class="bt">Book a treatment</span>
</div>`,
  }),

  "price-matrix": () => ({
    css: `.q12 { background: #121316; color: #eceae4; }
.q12 h2 { position: absolute; left: 96px; top: 64px; font: 800 54px/1 "Archivo"; font-stretch: 112%; letter-spacing: -.03em; text-transform: uppercase; } .q12 .sb { position: absolute; left: 98px; top: 130px; font-size: 16px; color: #a09d94; }
.q12 table { position: absolute; left: 96px; right: 96px; top: 190px; border-collapse: collapse; }
.q12 th, .q12 td { padding: 15px 22px; text-align: left; border-bottom: 1px solid rgba(236, 234, 228, .12); }
.q12 thead th { vertical-align: bottom; padding-bottom: 14px; color: #a09d94; } .q12 thead th svg { display: block; margin-bottom: 10px; color: #eceae4; } .q12 thead th + th { width: 17%; }
.q12 tbody th { font: 600 18px/1.2 "Instrument Sans"; } .q12 tbody th small { display: block; margin-top: 4px; font: 400 13.5px/1.3 "Instrument Sans"; color: #8f8c84; }
.q12 td { font: 600 22px/1 "Archivo"; } .q12 .hr > * { background: rgba(255, 196, 0, .07); } .q12 .hc { background: rgba(255, 196, 0, .07); } .q12 td.x { background: #ffc400; color: #121316; }
.q12 .ad { position: absolute; left: 96px; right: 96px; bottom: 46px; display: flex; gap: 34px; font-size: 15px; color: #c9c6be; } .q12 .ad .cap { color: #ffc400; } .q12 .ad b { color: #eceae4; }`,
    html: `<div class="stage q12">
  <h2>Priced by the size of your car</h2><p class="sb">Every detail includes a hand wash, tyre shine and a photo report. Rawal Motor Works, Karachi.</p>
  <table><thead><tr><th scope="col"></th><th scope="col" class="cap">${car("sedan")}Sedan</th><th scope="col" class="cap hc">${car("suv")}SUV</th><th scope="col" class="cap">${car("van")}Van</th></tr></thead>
  <tbody>
    <tr><th scope="row">Exterior wash<small>Foam, hand wash, dry</small></th><td class="tn">2,500</td><td class="tn hc">3,200</td><td class="tn">4,000</td></tr>
    <tr><th scope="row">Interior detail<small>Seats shampooed, vents, mats</small></th><td class="tn">6,500</td><td class="tn hc">8,000</td><td class="tn">9,500</td></tr>
    <tr class="hr"><th scope="row">Full detail<small>Inside and out, clay bar, wax</small></th><td class="tn">12,000</td><td class="tn x">15,000</td><td class="tn">18,000</td></tr>
    <tr><th scope="row">Paint correction<small>Two-stage polish</small></th><td class="tn">28,000</td><td class="tn hc">34,000</td><td class="tn">40,000</td></tr>
    <tr><th scope="row">Ceramic coat<small>3 years, with a written warranty</small></th><td class="tn">45,000</td><td class="tn hc">55,000</td><td class="tn">65,000</td></tr>
  </tbody></table>
  <div class="ad"><span class="cap">Add-ons</span><span>Pet hair <b class="tn">1,500</b></span><span>Engine bay <b class="tn">2,000</b></span><span>Headlight restore <b class="tn">3,000</b></span><span>Pick-up in Clifton and DHA <b>free</b></span></div>
</div>`,
  }),

  "fee-schedule": () => ({
    css: `.q13 { background: #f7f5f0; color: #1c1d22; }
.q13 h2 { position: absolute; left: 140px; top: 74px; font: 400 54px/1 "Instrument Serif"; } .q13 .sb { position: absolute; left: 142px; top: 140px; font-size: 16px; color: #66676e; }
.q13 .rows { position: absolute; left: 140px; right: 140px; top: 200px; border-top: 2px solid #1c1d22; }
.q13 .rw { display: grid; grid-template-columns: 1fr 180px 190px; gap: 30px; padding: 22px 0; border-bottom: 1px solid #d8d5cc; align-items: baseline; }
.q13 .rw h3 { font: 600 18px/1.2 "Instrument Sans"; } .q13 .rw p { margin-top: 5px; font-size: 15px; color: #5a5b62; } .q13 .rw .cap { color: #7a6a3a; } .q13 .rw b { font: 400 30px/1 "Instrument Serif"; text-align: right; }
.q13 .inc { position: absolute; left: 140px; right: 140px; top: 640px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; font-size: 15px; line-height: 1.7; }
.q13 .inc h3 { font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 8px; } .q13 .inc .no { color: #6f7077; } .q13 .inc .no li::before { content: "– "; }
.q13 .fp { position: absolute; left: 140px; bottom: 40px; font-size: 13.5px; color: #7a7b82; }`,
    html: `<div class="stage q13">
  <h2>What we charge, and when</h2><p class="sb">Agreed in writing before we start. Haider &amp; Co, Advocates, Karachi.</p>
  <div class="rows">
    <div class="rw"><div><h3>First consultation</h3><p>One hour on your options, in person or on a call.</p></div><span class="cap">On booking</span><b class="tn">Rs 15,000</b></div>
    <div class="rw"><div><h3>Fixed fee: drafting and filing</h3><p>The petition, the affidavits, and filing in the High Court.</p></div><span class="cap">On signing</span><b class="tn">Rs 150,000</b></div>
    <div class="rw"><div><h3>Court appearances</h3><p>Per hearing in Karachi; out-of-city hearings quoted first.</p></div><span class="cap">Per hearing</span><b class="tn">Rs 40,000</b></div>
    <div class="rw"><div><h3>Settlement on success</h3><p>Only if we recover money for you, capped in the agreement.</p></div><span class="cap">On recovery</span><b class="tn">5%</b></div>
  </div>
  <div class="inc"><div><h3>Included</h3><ul><li>Drafts and revisions until you sign</li><li>Calls and WhatsApp with your lawyer</li><li>Travel within Karachi</li></ul></div><div class="no"><h3>Not included</h3><ul><li>Court fees and stamp duty, at cost</li><li>Translations and certified copies</li><li>Experts' fees, if a case needs one</li></ul></div></div>
  <p class="fp">Fees exclude sales tax on services (Sindh, 13%).</p>
</div>`,
  }),

  // ---------------- packages ----------------
  "photo-packages": () => ({
    css: `.q14 { background: #f4efe8; color: #251e19; }
.q14 h2 { position: absolute; left: 96px; top: 56px; font: 400 52px/1 "Instrument Serif"; } .q14 .sb { position: absolute; left: 98px; top: 118px; font-size: 16px; color: #75685b; }
.q14 .row { position: absolute; left: 96px; right: 96px; top: 214px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; align-items: start; }
.q14 .pk figure { position: relative; height: 430px; border-radius: 6px; overflow: hidden; } .q14 .pk.on figure { height: 470px; margin-top: -44px; }
.q14 .pk img { width: 100%; height: 100%; object-fit: cover; } .q14 .pk figure::after { content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgba(20, 12, 8, .82)); }
.q14 .pk .tx { position: absolute; left: 24px; right: 24px; bottom: 22px; z-index: 1; color: #fff; } .q14 .pk .tx .cap { color: #f3d6b0; } .q14 .pk h3 { margin-top: 6px; font: 400 34px/1 "Instrument Serif"; } .q14 .pk .pr { margin-top: 8px; font: 600 20px/1 "Instrument Sans"; }
.q14 .pk ul { margin-top: 16px; font-size: 14.5px; line-height: 1.7; color: #5d5147; } .q14 .pk li::before { content: "· "; }
.q14 .pk .go { display: inline-block; margin-top: 12px; font-weight: 600; font-size: 15px; border-bottom: 1.5px solid currentColor; }`,
    html: `<div class="stage q14">
  <h2>Three ways to photograph your wedding</h2><p class="sb">Every package: an edited gallery within six weeks and every photo in full size. Dastaan Studio, Lahore.</p>
  <div class="row">
    <div class="pk"><figure>${img("veil", "", 700, "", "A bride under a sheer veil")}<div class="tx"><p class="cap">4 hours</p><h3>The Nikah</h3><p class="pr tn">Rs 180,000</p></div></figure><ul><li>One photographer</li><li>300 edited photos</li><li>Family portraits</li></ul><span class="go">Book the Nikah</span></div>
    <div class="pk on"><figure>${img("bride", "", 700, "", "A bride in red at her baraat")}<div class="tx"><p class="cap">Most couples book this · 12 hours</p><h3>The full day</h3><p class="pr tn">Rs 420,000</p></div></figure><ul><li>Two photographers</li><li>700 edited photos and a 40-page album</li><li>A 3-minute film</li></ul><span class="go">Book the full day</span></div>
    <div class="pk"><figure>${img("dining", "", 700, "", "A reception hall set for dinner")}<div class="tx"><p class="cap">Mehndi, baraat, walima</p><h3>Three days</h3><p class="pr tn">Rs 950,000</p></div></figure><ul><li>Two photographers and a filmmaker</li><li>Every event, start to finish</li><li>Two albums for the families</li></ul><span class="go">Book three days</span></div>
  </div>
</div>`,
  }),

  "collection-bands": () => ({
    css: `.q15 { background: #3a1420; color: #f1e4d6; }
.q15 .hd { position: absolute; left: 140px; top: 74px; } .q15 .hd .cap { color: #c9a27a; letter-spacing: .24em; } .q15 h2 { margin-top: 16px; font: 400 44px/1.05 "Bodoni Moda"; font-style: italic; }
.q15 .bands { position: absolute; left: 140px; right: 140px; top: 236px; }
.q15 .bd { padding: 30px 0 32px; border-top: 1px solid rgba(241, 228, 214, .3); }
.q15 .ln { display: flex; align-items: baseline; gap: 26px; } .q15 .ln h3 { font: 500 15px/1 "Instrument Sans"; letter-spacing: .3em; } .q15 .ln i { flex: 1; height: 1px; background: rgba(241, 228, 214, .35); transform: translateY(-5px); }
.q15 .ln b { font: 400 54px/1 "Bodoni Moda"; letter-spacing: -.01em; } .q15 .ln b small { font: 400 15px/1 "Instrument Sans"; letter-spacing: .12em; text-transform: uppercase; margin-right: 12px; color: #c9a27a; }
.q15 .in { margin-top: 14px; display: flex; justify-content: space-between; font-size: 12.5px; letter-spacing: .22em; text-transform: uppercase; color: #d7c3ae; } .q15 .in span:last-child { letter-spacing: .1em; border-bottom: 1px solid currentColor; padding-bottom: 2px; color: #f1e4d6; }`,
    html: `<div class="stage q15">
  <div class="hd"><p class="cap">Collections · Haveli Raas, Lahore</p><h2>Every wedding begins with a conversation</h2></div>
  <div class="bands">
    <div class="bd"><div class="ln"><h3>THE NIKAH</h3><i></i><b class="tn"><small>from</small>Rs 1.2M</b></div><p class="in"><span>Courtyard · 150 guests · Hi-tea · Floral mandap</span><span>Enquire</span></p></div>
    <div class="bd"><div class="ln"><h3>THE MEHNDI</h3><i></i><b class="tn"><small>from</small>Rs 2.4M</b></div><p class="in"><span>Lantern garden · 300 guests · Dinner · Dhol and stage</span><span>Enquire</span></p></div>
    <div class="bd"><div class="ln"><h3>THE BARAAT</h3><i></i><b class="tn"><small>from</small>Rs 4.8M</b></div><p class="in"><span>The whole haveli · 600 guests · Two dinners · Bridal suite</span><span>Enquire</span></p></div>
  </div>
</div>`,
  }),

  "object-tiers": () => ({
    css: `.q16 { background: #e9c46a; color: #2a1d14; }
.q16 h2 { position: absolute; left: 0; right: 0; top: 64px; text-align: center; font: 700 54px/1 "Bricolage Grotesque"; letter-spacing: -.035em; } .q16 .sb { position: absolute; left: 0; right: 0; top: 130px; text-align: center; font-size: 17px; }
.q16 .shelf { position: absolute; left: 170px; right: 170px; top: 196px; height: 260px; display: grid; grid-template-columns: repeat(3, 1fr); align-items: end; justify-items: center; border-bottom: 3px solid #2a1d14; }
.q16 .tiers { position: absolute; left: 170px; right: 170px; top: 486px; display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; }
.q16 .tiers h3 { font: 700 26px/1 "Bricolage Grotesque"; } .q16 .tiers .on h3::after { content: "Most homes"; display: block; margin-top: 8px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #8a3b12; }
.q16 .tiers .pr { margin-top: 12px; font: 700 34px/1 "Bricolage Grotesque"; letter-spacing: -.02em; } .q16 .tiers .pr span { font-size: 15px; font-weight: 500; letter-spacing: 0; }
.q16 .tiers p { margin-top: 8px; font-size: 15px; } .q16 .tiers .bt { display: inline-flex; margin-top: 18px; height: 46px; padding: 0 22px; align-items: center; border-radius: 999px; border: 2px solid #2a1d14; font-weight: 700; } .q16 .tiers .on .bt { background: #2a1d14; color: #e9c46a; }`,
    html: `<div class="stage q16">
  <h2>Coffee club sizes and prices</h2><p class="sb">Roasted on Monday, at your door by Wednesday, every two weeks. Bean Saaz, Islamabad.</p>
  <div class="shelf">${bag(110)}${bag(170, "#f4a261")}${bag(240)}</div>
  <div class="tiers">
    <div><h3>Taster</h3><p class="pr tn">Rs 1,900<span> a delivery</span></p><p>250 g · one origin</p><span class="bt">Start Taster</span></div>
    <div class="on"><h3>Regular</h3><p class="pr tn">Rs 3,400<span> a delivery</span></p><p>500 g · two origins</p><span class="bt">Start Regular</span></div>
    <div><h3>Office</h3><p class="pr tn">Rs 8,800<span> a delivery</span></p><p>2 kg · beans or ground</p><span class="bt">Start Office</span></div>
  </div>
</div>`,
  }),

  "project-prices": () => ({
    css: `.q17 { background: #0e0e0e; color: #f2f0ea; }
.q17 h2 { position: absolute; left: 80px; top: 64px; font: 800 78px/.9 "Archivo"; font-stretch: 75%; letter-spacing: -.01em; text-transform: uppercase; }
.q17 .rows { position: absolute; left: 80px; right: 80px; top: 260px; border-top: 1px solid rgba(242, 240, 234, .25); }
.q17 .rw { display: grid; grid-template-columns: 330px 1fr 260px 220px; gap: 30px; padding: 26px 0; border-bottom: 1px solid rgba(242, 240, 234, .25); align-items: center; }
.q17 .rw:nth-child(2) { background: rgba(242, 240, 234, .05); }
.q17 .rw h3 { font: 700 34px/1 "Archivo"; font-stretch: 85%; letter-spacing: -.01em; } .q17 .rw p { font-size: 15px; line-height: 1.5; color: #b7b4ab; }
.q17 .du { display: flex; align-items: center; gap: 12px; } .q17 .du i { height: 10px; border-radius: 5px; background: #ff5a36; } .q17 .du span { color: #b7b4ab; }
.q17 .rw b { text-align: right; font: 700 30px/1 "Archivo"; font-stretch: 85%; } .q17 .rw b small { display: block; margin-bottom: 6px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; color: #8f8c84; }
.q17 .nt { position: absolute; left: 80px; right: 80px; bottom: 56px; display: flex; justify-content: space-between; align-items: center; font-size: 15px; color: #b7b4ab; } .q17 .nt span:last-child { color: #f2f0ea; border-bottom: 1.5px solid #ff5a36; padding-bottom: 3px; font-weight: 600; }`,
    html: `<div class="stage q17">
  <h2>Clear prices.<br>Fixed before we start.</h2>
  <div class="rows">
    <div class="rw"><h3>Landing page</h3><p>One page, the copy written with you, built in Webflow</p><div class="du"><i style="width:60px"></i><span class="cap">3 weeks</span></div><b class="tn"><small>FROM</small>Rs 350,000</b></div>
    <div class="rw"><h3>Marketing site</h3><p>Up to 12 pages, a CMS your team edits, SEO set up</p><div class="du"><i style="width:120px"></i><span class="cap">6 weeks</span></div><b class="tn"><small>FROM</small>Rs 900,000</b></div>
    <div class="rw"><h3>Online shop</h3><p>Catalogue, JazzCash and card payments, delivery zones</p><div class="du"><i style="width:160px"></i><span class="cap">8 weeks</span></div><b class="tn"><small>FROM</small>Rs 1.8M</b></div>
  </div>
  <div class="nt"><span>Every project starts with a paid two-day workshop (Rs 120,000), credited to the project. Prices exclude tax.</span><span>Book a workshop</span></div>
</div>`,
  }),

  // ---------------- statement ----------------
  "one-price": () => ({
    css: `.q18 { background: #f2e33a; color: #141414; }
.q18 .pr { position: absolute; left: 90px; top: 120px; font: 800 176px/.86 "Archivo"; font-stretch: 80%; letter-spacing: -.035em; } .q18 .pr span { display: block; font-size: 64px; letter-spacing: -.02em; }
.q18 .ln { position: absolute; left: 96px; top: 520px; width: 560px; font: 600 22px/1.35 "Instrument Sans"; }
.q18 .bt { position: absolute; left: 96px; top: 640px; display: inline-flex; align-items: center; height: 60px; padding: 0 34px; border-radius: 999px; background: #141414; color: #f2e33a; font-weight: 700; font-size: 17px; }
.q18 .cn { position: absolute; left: 98px; top: 718px; font-size: 14.5px; }
.q18 ul { position: absolute; left: 820px; right: 96px; top: 150px; display: grid; grid-template-columns: 1fr 1fr; gap: 0 36px; font-size: 17px; font-weight: 500; }
.q18 li { display: flex; gap: 12px; align-items: center; padding: 17px 0; border-top: 1.5px solid rgba(20, 20, 20, .25); }`,
    html: `<div class="stage q18">
  <p class="pr tn">Rs 69,000<span>a year.</span></p>
  <p class="ln">Everything on the right is included. No joining fee, no locker fee, no "premium" classes.</p>
  <span class="bt">Become a member</span><p class="cn">Freeze up to 2 months. Cancel any time after 3 months.</p>
  <ul><li>${tick("#141414", 18)} Unlimited classes</li><li>${tick("#141414", 18)} All 3 branches</li><li>${tick("#141414", 18)} Open 5am to midnight</li><li>${tick("#141414", 18)} Sauna and steam</li><li>${tick("#141414", 18)} 2 guest passes a month</li><li>${tick("#141414", 18)} Towels and lockers</li><li>${tick("#141414", 18)} A body scan every quarter</li><li>${tick("#141414", 18)} The Iron House app</li><li>${tick("#141414", 18)} One PT session to start</li><li>${tick("#141414", 18)} Women-only hours daily</li></ul>
</div>`,
  }),

  "philosophy-then-plans": () => ({
    css: `.q19 { background: #f8f7f3; color: #1d1f1c; }
.q19 .ph2 { position: absolute; left: 110px; top: 96px; width: 1060px; font: 400 46px/1.16 "Instrument Serif"; letter-spacing: -.005em; }
.q19 .ph2 span { color: #7b7f74; }
.q19 .pls { position: absolute; left: 110px; right: 110px; top: 470px; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid #1d1f1c; }
.q19 .pl { padding: 26px 32px 0 0; } .q19 .pl + .pl { padding-left: 32px; border-left: 1px solid #d7d6cf; }
.q19 .pl h3 { display: flex; justify-content: space-between; align-items: baseline; font: 600 18px/1 "Instrument Sans"; } .q19 .pl h3 b { font: 600 24px/1 "Instrument Sans"; letter-spacing: -.02em; } .q19 .pl h3 b small { font-size: 14px; font-weight: 400; color: #6b6e67; letter-spacing: 0; }
.q19 .pl p { margin-top: 10px; font-size: 15px; color: #5c5f58; } .q19 .pl .go { display: inline-block; margin-top: 18px; font-weight: 600; color: #2f6f3e; }
.q19 .cmp { position: absolute; left: 110px; bottom: 70px; font-size: 15px; border-bottom: 1px solid currentColor; }`,
    html: `<div class="stage q19">
  <h2 class="ph2">Adding one more person to look at the numbers shouldn't cost you a bigger plan. <span>So every plan has unlimited seats, and you pay for the number of companies whose books we keep.</span></h2>
  <div class="pls">
    <div class="pl"><h3>Starter <b class="tn">Rs 0</b></h3><p>One company, up to 300 transactions a month</p><span class="go">Start free →</span></div>
    <div class="pl"><h3>Growing <b class="tn">Rs 9,000<small> /mo</small></b></h3><p>Up to 5 companies, payroll and FBR returns</p><span class="go">Start Growing →</span></div>
    <div class="pl"><h3>Firm <b class="tn">Rs 24,000<small> /mo</small></b></h3><p>Unlimited companies, for accountants and their clients</p><span class="go">Talk to us →</span></div>
  </div>
  <span class="cmp">Compare every feature</span>
</div>`,
  }),

  "starting-at": () => ({
    css: `.q20 { background: #eeece7; color: #1e1f1d; }
.q20 h2 { position: absolute; left: 110px; top: 86px; width: 980px; font: 400 50px/1.1 "Instrument Serif"; }
.q20 .rg { position: absolute; left: 110px; right: 110px; top: 360px; height: 120px; }
.q20 .ln { position: absolute; left: 0; right: 0; top: 56px; height: 10px; border-radius: 5px; background: #d6d2c8; } .q20 .ln i { position: absolute; left: 30%; width: 34%; top: 0; bottom: 0; border-radius: 5px; background: #2f5d50; }
.q20 .mk { position: absolute; left: 50%; top: 44px; width: 34px; height: 34px; margin-left: -17px; border-radius: 50%; background: #eeece7; border: 3px solid #2f5d50; }
.q20 .tp { position: absolute; left: 50%; top: 0; transform: translateX(-50%); white-space: nowrap; font-size: 15px; } .q20 .tp b { font-weight: 600; }
.q20 .lo, .q20 .hi { position: absolute; top: 84px; font: 400 26px/1 "Instrument Serif"; } .q20 .hi { right: 0; }
.q20 .fx { position: absolute; left: 110px; right: 110px; top: 540px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.q20 .fx h3 { display: flex; justify-content: space-between; font: 600 17px/1.2 "Instrument Sans"; padding-top: 16px; border-top: 1px solid #1e1f1d; } .q20 .fx h3 b { color: #2f5d50; } .q20 .fx p { margin-top: 8px; font-size: 15px; line-height: 1.5; color: #5d5e5a; }
.q20 .bt { position: absolute; left: 110px; bottom: 60px; display: inline-flex; align-items: center; height: 52px; padding: 0 28px; border-radius: 999px; background: #1e1f1d; color: #eeece7; font-weight: 600; }`,
    html: `<div class="stage q20">
  <h2>Most homes we design cost Rs 9–14 million to build. Our fee is 8–10% of that, agreed before the first drawing.</h2>
  <div class="rg" aria-hidden="true"><div class="ln"><i></i></div><span class="mk"></span><p class="tp">Typical: <b>a 10-marla house, Rs 11.5M</b></p><span class="lo tn">Rs 9M</span><span class="hi tn">Rs 14M</span></div>
  <div class="fx">
    <div><h3>Size of the plot <b>↑ up to 25%</b></h3><p>A 1-kanal plot needs more structure, more rooms and more of our time than 10 marla.</p></div>
    <div><h3>The finish you pick <b>↑ up to 20%</b></h3><p>Imported stone and joinery move the number most; we price both options side by side.</p></div>
    <div><h3>A plain, level site <b>↓ about 5%</b></h3><p>No basement, no slope, no old structure to take down first.</p></div>
  </div>
  <span class="bt">Get a quote for your plot</span>
</div>`,
  }),

  // ---------------- passes ----------------
  "pass-ladder": () => ({
    css: `.q21 { background: #f3efe9; color: #2b2520; }
.q21 h2 { position: absolute; left: 96px; top: 74px; font: 400 56px/1 "Fraunces"; letter-spacing: -.02em; } .q21 .sb { position: absolute; left: 98px; top: 144px; font-size: 16px; color: #7c6f62; }
.q21 .lad { position: absolute; left: 96px; right: 96px; bottom: 96px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; align-items: end; }
.q21 .ps { border-radius: 18px 18px 6px 6px; padding: 26px 26px 24px; display: flex; flex-direction: column; }
.q21 .ps:nth-child(1) { height: 330px; background: #ece4d7; } .q21 .ps:nth-child(2) { height: 380px; background: #e3d6c2; } .q21 .ps:nth-child(3) { height: 430px; background: #d6c3a6; } .q21 .ps:nth-child(4) { height: 480px; background: #2b2520; color: #f3efe9; }
.q21 .ps h3 { font: 600 18px/1.2 "Instrument Sans"; } .q21 .ps .pr { margin-top: 14px; font: 400 46px/1 "Fraunces"; letter-spacing: -.03em; } .q21 .ps .pr small { font: 400 15px/1 "Instrument Sans"; letter-spacing: 0; }
.q21 .ps .ea { margin-top: auto; font: 600 19px/1 "Instrument Sans"; } .q21 .ps:nth-child(4) .ea { color: #f0b27a; } .q21 .ps .va { margin-top: 6px; font-size: 13.5px; opacity: .75; }
.q21 .ps .bt { margin-top: 16px; height: 44px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 14.5px; border: 1.5px solid currentColor; }`,
    html: `<div class="stage q21">
  <h2>Come once, or come every day</h2><p class="sb">Mats, blocks and towels at every class. Sukoon Yoga, DHA Phase 6.</p>
  <div class="lad">
    <div class="ps"><h3>One class</h3><p class="pr tn">2,500</p><p class="ea tn">Rs 2,500 a class</p><p class="va">Any class, this week</p><span class="bt">Book one class</span></div>
    <div class="ps"><h3>5-class pass</h3><p class="pr tn">10,500</p><p class="ea tn">Rs 2,100 a class</p><p class="va">Use within 6 weeks</p><span class="bt">Buy the 5-class pass</span></div>
    <div class="ps"><h3>10-class pass</h3><p class="pr tn">18,000</p><p class="ea tn">Rs 1,800 a class</p><p class="va">Use within 3 months</p><span class="bt">Buy the 10-class pass</span></div>
    <div class="ps"><h3>Unlimited</h3><p class="pr tn">14,500<small> /month</small></p><p class="ea tn">about Rs 900 a class at 4 a week</p><p class="va">Every class, every branch</p><span class="bt">Go unlimited</span></div>
  </div>
</div>`,
  }),

  "ticket-windows": () => ({
    css: `.q22 { background: #101114; color: #f1f0ec; }
.q22 .hd { position: absolute; left: 96px; top: 70px; } .q22 .hd .cap { color: #ff5c39; } .q22 h2 { margin-top: 14px; font: 800 64px/.95 "Archivo"; font-stretch: 112%; letter-spacing: -.035em; } .q22 .hd p.sb { margin-top: 16px; font-size: 17px; color: #a9a8a2; }
.q22 .tl { position: absolute; left: 96px; right: 96px; top: 368px; height: 2px; background: rgba(241, 240, 236, .2); } .q22 .tl i { position: absolute; left: 34%; width: 33%; top: -1px; height: 4px; background: #ff5c39; }
.q22 .dots span { position: absolute; top: 361px; width: 16px; height: 16px; border-radius: 50%; background: #101114; border: 2px solid rgba(241, 240, 236, .45); } .q22 .dots .nw { border-color: #ff5c39; background: #ff5c39; box-shadow: 0 0 0 8px rgba(255, 92, 57, .2); }
.q22 .ws { position: absolute; left: 96px; right: 96px; top: 410px; display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 30px; }
.q22 .w .cap { color: #a9a8a2; } .q22 .w .pr { margin-top: 14px; font: 800 52px/1 "Archivo"; font-stretch: 100%; letter-spacing: -.03em; } .q22 .w p { margin-top: 10px; font-size: 15px; color: #a9a8a2; }
.q22 .w.past { opacity: .45; } .q22 .w.now { padding: 26px 28px; margin-top: -26px; border-radius: 18px; background: #1d1f24; border: 1px solid rgba(255, 92, 57, .5); } .q22 .w.now .cap { color: #ff5c39; }
.q22 .w.now .lf { color: #f1f0ec; font-weight: 600; } .q22 .w.now .bt { margin-top: 18px; height: 50px; border-radius: 999px; background: #ff5c39; color: #101114; display: flex; align-items: center; justify-content: center; font-weight: 700; }
.q22 .ty { position: absolute; left: 96px; bottom: 48px; font-size: 14.5px; color: #a9a8a2; }`,
    html: `<div class="stage q22">
  <div class="hd"><p class="cap">Lahore Design Week · 8–9 March · Alhamra</p><h2>Prices go up as<br>the day gets closer.</h2><p class="sb">A ticket covers both days, all 24 talks, lunch and the closing party.</p></div>
  <div class="tl"><i></i></div><div class="dots"><span style="left:96px"></span><span class="nw" style="left:574px"></span><span style="left:1040px"></span></div>
  <ol class="ws">
    <li class="w past"><p class="cap">Early bird</p><p class="pr tn"><s>Rs 6,000</s></p><p>Sold out on 20 January</p></li>
    <li class="w now" aria-current="true"><p class="cap">Regular · on sale now</p><p class="pr tn">Rs 9,000</p><p>Until 14 February · <span class="lf">140 left</span></p><span class="bt">Buy a ticket</span></li>
    <li class="w"><p class="cap">Final</p><p class="pr tn">Rs 12,000</p><p>From 15 February, if any are left</p></li>
  </ol>
  <p class="ty">Students Rs 4,500 with a valid card · Groups of 5 or more get one ticket free.</p>
</div>`,
  }),

  "donation-amounts": () => ({
    css: `.q23 { background: #f4efe6; color: #23201b; }
.q23 .ph3 { position: absolute; left: 0; top: 0; width: 700px; height: 100%; object-fit: cover; }
.q23 .gv { position: absolute; left: 760px; right: 90px; top: 70px; }
.q23 h2 { font: 400 50px/1.02 "Fraunces"; letter-spacing: -.02em; } .q23 .sb { margin-top: 12px; font-size: 15.5px; color: #6d6558; }
.q23 .sw { margin-top: 26px; display: inline-flex; padding: 4px; border-radius: 999px; background: #e6ddcf; font-weight: 600; font-size: 15px; } .q23 .sw b { padding: 10px 24px; border-radius: 999px; } .q23 .sw b:last-child { background: #23201b; color: #f4efe6; }
.q23 .am { margin-top: 22px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.q23 .am span { padding: 18px 20px; border-radius: 14px; border: 1.5px solid #d3c7b5; background: #fbf8f2; } .q23 .am b { display: block; font: 600 26px/1 "Instrument Sans"; letter-spacing: -.02em; } .q23 .am small { display: block; margin-top: 8px; font-size: 13.5px; line-height: 1.35; color: #6d6558; }
.q23 .am .on { border-color: #23201b; background: #23201b; color: #f4efe6; } .q23 .am .on small { color: #d8cdbb; }
.q23 .bt { margin-top: 18px; height: 56px; border-radius: 14px; background: #c2410c; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 17px; }
.q23 .wh { margin-top: 14px; font-size: 13.5px; color: #6d6558; }`,
    html: `<div class="stage q23">
  ${img("classroom", "ph3", 1000, "", "A teacher at the whiteboard and pupils at shared desks (stand-in photo)")}
  <div class="gv"><h2>Keep a girl in school this year</h2><p class="sb">Parho Pakistan runs 38 schools for girls in South Punjab.</p>
  <div class="sw" role="radiogroup" aria-label="How often"><b>Once</b><b>Monthly</b></div>
  <div class="am" role="radiogroup" aria-label="Amount"><span><b class="tn">Rs 2,000</b><small>Books and a uniform for one term</small></span><span class="on"><b class="tn">Rs 5,000</b><small>A month of school for one girl</small></span><span><b class="tn">Rs 12,000</b><small>A teacher's training for a term</small></span><span><b>Any amount</b><small>Every rupee goes to the schools</small></span></div>
  <span class="bt">Give Rs 5,000 monthly</span><p class="wh">92% goes straight to the schools. Audited every year by an outside firm.</p></div>
</div>`,
  }),

  "buy-or-finance": () => ({
    css: `.q24 { background: #f3f0ea; color: #221f1b; }
.q24 .hd { position: absolute; left: 110px; top: 56px; } .q24 h2 { font: 400 44px/1 "Instrument Serif"; } .q24 .hd p { margin-top: 10px; font-size: 16px; color: #6d675e; }
.q24 .art { position: absolute; left: 0; right: 0; top: 148px; display: flex; justify-content: center; }
.q24 .two { position: absolute; left: 110px; right: 110px; top: 420px; display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid #221f1b; }
.q24 .hf { padding: 28px 40px 0 0; } .q24 .hf.mo { padding: 28px 0 28px 40px; border-left: 1px solid #d3cdc2; background: linear-gradient(90deg, #ebe5d9, #f3f0ea); }
.q24 .hf h3 { font: 600 16px/1 "Instrument Sans"; } .q24 .hf .pr { margin-top: 14px; font: 400 54px/1 "Instrument Serif"; } .q24 .hf .pr small { font: 400 16px/1 "Instrument Sans"; color: #6d675e; }
.q24 .hf > p { margin-top: 10px; font-size: 15px; color: #6d675e; }
.q24 .sg { margin-top: 14px; display: flex; align-items: center; gap: 6px; font-size: 14px; } .q24 .sg em { font-style: normal; width: 74px; color: #6d675e; } .q24 .sg span { padding: 8px 14px; border-radius: 999px; border: 1px solid #c9c2b5; font-weight: 600; } .q24 .sg .on { background: #221f1b; color: #f3f0ea; border-color: #221f1b; }
.q24 .bt { display: inline-flex; margin-top: 20px; height: 50px; padding: 0 28px; align-items: center; border-radius: 999px; border: 1.5px solid #221f1b; font-weight: 600; } .q24 .mo .bt { background: #8b4a2b; border-color: #8b4a2b; color: #fff; }
.q24 .fp { margin-top: 12px; font-size: 13.5px; color: #6d675e; }`,
    html: `<div class="stage q24">
  <div class="hd"><h2>The Orient 3-seater · Rs 345,000</h2><p>Sheesham frame, linen covers you can wash. Pay it now, or over 12 months.</p></div>
  <div class="art">${sofa(500)}</div>
  <div class="two">
    <div class="hf"><h3>Buy it</h3><p class="pr tn">Rs 345,000</p><p>Delivery and assembly in Lahore included</p><span class="bt">Buy now</span></div>
    <div class="hf mo"><h3>Pay monthly</h3><p class="pr tn">Rs 25,900<small> a month for 12 months</small></p>
      <div class="sg"><em>Deposit</em><span class="on">10%</span><span>20%</span><span>30%</span></div>
      <div class="sg"><em>Months</em><span>6</span><span class="on">12</span><span>24</span></div>
      <p class="fp">Deposit Rs 34,500 · 0% markup · total Rs 345,000 · with Meezan or HBL cards</p><span class="bt">Apply in 2 minutes</span></div>
  </div>
</div>`,
  }),
};
