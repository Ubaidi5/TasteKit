// Phone renders of every pricing recipe for the Pricing Lab: each section rebuilt for a 375px screen from its
// `mobile` plan, in normal flow like real phone CSS (inside the hero lab's .ph frame, PHONE_CSS). Swipe rows really
// scroll and accordions really open, so the phone view can be tried by hand.
import { QPHOTO, tick, car, bag, sofa } from "./pricing-renders.mjs";

const img = (k, cls = "", w = 700, extra = "", alt = "") => `<img class="${cls}" src="${QPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;
const cnt = (a, b) => `<div class="cnt"><span>${a} / ${b}</span><span class="nv"><span aria-hidden="true">←</span><span aria-hidden="true">→</span></span></div>`;
const acc = (summary, body, open = false) => `<details class="ac"${open ? " open" : ""}><summary>${summary}<i aria-hidden="true"></i></summary><div class="ab">${body}</div></details>`;
const seg = (items, on = 0, label = "Choose") => `<div class="sg" role="tablist" aria-label="${label}">${items.map((x, i) => `<span role="tab" aria-selected="${i === on}"${i === on ? ' class="on"' : ""}>${x}</span>`).join("")}</div>`;

export const PRICE_PHONE_CSS = `
.ph h2, .ph h3, .ph ul, .ph ol, .ph figure, .ph dl, .ph dd { margin: 0; padding: 0; } .ph li { list-style: none; }
.ph h2 { text-wrap: balance; }
.ph .cap { font: 500 11px/1.3 "JetBrains Mono", monospace; letter-spacing: .07em; text-transform: uppercase; }
.ph .tn { font-variant-numeric: tabular-nums; }
.ph .cnt { display: flex; align-items: center; justify-content: space-between; padding: 14px 20px 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .06em; }
.ph .cnt .nv { display: flex; gap: 8px; } .ph .cnt .nv span { width: 44px; height: 44px; border-radius: 50%; border: 1px solid currentColor; display: grid; place-items: center; font-size: 17px; opacity: .8; }
.ph .sw { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 20px; scrollbar-width: none; } .ph .sw::-webkit-scrollbar { display: none; }
.ph .sw > * { flex: none; width: 84%; scroll-snap-align: start; scroll-margin-left: 20px; }
.ph .ac { border-bottom: 1px solid rgba(0, 0, 0, .14); }
.ph .ac summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; font-weight: 600; font-size: 16px; }
.ph .ac summary::-webkit-details-marker { display: none; }
.ph .ac summary i { position: relative; width: 14px; height: 14px; flex: none; } .ph .ac summary i::before, .ph .ac summary i::after { content: ""; position: absolute; left: 0; right: 0; top: 6px; height: 2px; background: currentColor; }
.ph .ac summary i::after { transform: rotate(90deg); transition: transform .2s; } .ph .ac[open] summary i::after { transform: rotate(0); }
.ph .ac .ab { padding: 0 0 16px; font-size: 15px; line-height: 1.5; }
.ph .full { display: flex; align-items: center; justify-content: center; height: 48px; border-radius: 999px; font-weight: 600; font-size: 16px; }
.ph .sg { display: flex; padding: 4px; border-radius: 999px; gap: 2px; background: rgba(0, 0, 0, .07); } .ph .sg span { flex: 1; min-height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 999px; font-weight: 600; font-size: 14px; } .ph .sg .on { background: #16181a; color: #fff; }
.ph .tbar { position: sticky; bottom: 0; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 22px -20px 0; padding: 14px 20px calc(14px + env(safe-area-inset-bottom)); }
.ph .ls li { display: flex; gap: 8px; align-items: center; }
`;

export const PHONES = {
  "unit-headline": () => ({
    css: `.z1 { background: #f4f2ec; color: #16181a; padding: 44px 20px 36px; }
.z1 h2 { font: 600 32px/1.04 "Bricolage Grotesque"; letter-spacing: -.035em; } .z1 h2 span { display: block; color: #0f766e; }
.z1 .sg { margin-top: 18px; background: #e4e1d8; } .z1 .sg em { font-style: normal; color: #9be2d6; margin-left: 4px; }
.z1 .pl { margin-top: 14px; padding: 22px 20px; border-radius: 16px; border: 1px solid #d9d5ca; background: #fbfaf6; } .z1 .pl.pk { margin-top: 20px; background: #dff1ec; border-color: #b9ddd3; }
.z1 .pl .cap { color: #0f766e; } .z1 .pl h3 { margin-top: 6px; font: 600 19px/1 "Bricolage Grotesque"; }
.z1 .pr { margin-top: 12px; display: flex; align-items: baseline; gap: 8px; white-space: nowrap; } .z1 .pr b { font: 600 38px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .z1 .pr span { font-size: 13.5px; color: #5d6360; }
.z1 .ls { margin-top: 14px; display: grid; gap: 6px; font-size: 14.5px; } .z1 .full { margin-top: 18px; border: 1px solid #16181a; } .z1 .pk .full { background: #16181a; color: #fff; }
.z1 .ft { margin-top: 18px; font-size: 13.5px; color: #5d6360; }`,
    html: `<div class="ph z1"><h2>You pay per shop,<span>and every user on it is free.</span></h2>${seg(["Monthly", "Yearly <em>−20%</em>"], 1, "Billing")}
  <div class="pl pk"><p class="cap">Most shops with 2–19 branches</p><h3>Bazaar</h3><p class="pr"><b class="tn">Rs 2,400</b><span>per shop a month</span></p><ul class="ls"><li>${tick()} Stock synced across shops</li><li>${tick()} Supplier bills and payables</li><li>${tick()} FBR-ready tax report</li></ul><span class="full">Start Bazaar</span></div>
  <div class="pl"><h3>Ek Dukaan</h3><p class="pr"><b class="tn">Rs 0</b><span>for ever</span></p><ul class="ls"><li>${tick()} Sales and stock for 1 shop</li><li>${tick()} Udhaar book</li></ul><span class="full">Start Ek Dukaan</span></div>
  <div class="pl"><h3>Chain</h3><p class="pr"><b>Let's talk</b><span>20+ shops</span></p><span class="full">Call our team</span></div>
  <p class="ft">Every plan: unlimited users, Urdu and English. Prices exclude sales tax.</p></div>`,
  }),

  "ruled-columns": () => ({
    css: `.z2 { background: #f2ece0; color: #221d17; padding: 46px 0 36px; }
.z2 h2 { padding: 0 20px; font: 300 36px/1.02 "Fraunces"; letter-spacing: -.03em; }
.z2 .sw { margin-top: 24px; } .z2 .cl { padding: 20px 0 4px; border-top: 1px solid #cfc5b3; }
.z2 .lb { display: flex; justify-content: space-between; color: #7a7061; } .z2 .lb i { font-style: normal; color: #b4462b; }
.z2 .pr { margin-top: 16px; display: flex; align-items: baseline; gap: 10px; } .z2 .pr b { font: 300 58px/.9 "Fraunces"; letter-spacing: -.05em; } .z2 .pr s { font: 400 18px/1 "Fraunces"; color: #9a8f7e; } .z2 .pr span { font-size: 14px; color: #7a7061; }
.z2 .wh { margin-top: 12px; font: italic 400 18px/1.3 "Fraunces"; } .z2 ul { margin-top: 12px; font-size: 14.5px; line-height: 1.85; color: #4d463c; } .z2 li::before { content: "— "; color: #b7ab98; }
.z2 .full { margin-top: 16px; border: 1.5px solid #221d17; } .z2 .nt { padding: 18px 20px 0; font-size: 14px; line-height: 1.5; color: #5f574b; }`,
    html: `<div class="ph z2"><h2>Pricing for every stage of your writing</h2>
  <div class="sw">
    <div class="cl"><p class="lb cap"><span>Writer</span><i>Most writers</i></p><p class="pr"><b class="tn">1,200</b><s>1,800</s><span>a month</span></p><p class="wh">Publish weekly, get paid by readers.</p><ul><li>Unlimited drafts and posts</li><li>Paid posts and members</li><li>Your own domain</li></ul><span class="full">Start writing</span></div>
    <div class="cl"><p class="lb cap"><span>Publisher</span></p><p class="pr"><b class="tn">3,400</b><s>4,200</s><span>a month</span></p><p class="wh">Run a magazine with editors.</p><ul><li>5 editor seats</li><li>Issues and sections</li></ul><span class="full">Start a magazine</span></div>
    <div class="cl"><p class="lb cap"><span>Reader</span></p><p class="pr"><b class="tn">0</b><span>rupees</span></p><p class="wh">Read, save and follow writers.</p><ul><li>3 drafts</li><li>Highlights and notes</li></ul><span class="full">Start reading</span></div>
  </div>${cnt(1, 3)}<p class="nt">Every plan: your own domain, no ads on your pages, export any time.</p></div>`,
  }),

  "split-two": () => ({
    css: `.z3 { background: #ecebe6; color: #131313; padding: 44px 20px 36px; }
.z3 h2 { font: 800 30px/1 "Archivo"; font-stretch: 110%; letter-spacing: -.035em; } .z3 .sb { margin-top: 12px; font-size: 15px; line-height: 1.45; color: #55544f; }
.z3 .pl { margin-top: 14px; padding: 26px 22px; border-radius: 18px; background: #fbfaf7; border: 1px solid #d9d7cf; } .z3 .pl.dk { margin-top: 22px; background: #131313; color: #f1efe8; border-color: #131313; }
.z3 .dk .cap { color: #ff6a3d; } .z3 .pl h3 { margin-top: 4px; font: 700 22px/1 "Archivo"; }
.z3 .pr { margin-top: 14px; display: flex; align-items: baseline; gap: 8px; white-space: nowrap; } .z3 .pr b { font: 800 36px/1 "Archivo"; letter-spacing: -.04em; } .z3 .pr span { opacity: .7; font-size: 14px; }
.z3 .hw { margin-top: 6px; font-weight: 600; } .z3 ul { margin-top: 14px; display: grid; gap: 8px; font-size: 14.5px; } .z3 li { display: flex; gap: 8px; align-items: center; }
.z3 .full { margin-top: 20px; background: #131313; color: #fbfaf7; } .z3 .dk .full { background: #ff6a3d; color: #131313; } .z3 .nt { margin-top: 16px; font-size: 13.5px; color: #55544f; }`,
    html: `<div class="ph z3"><h2>Design on subscription. Pause or cancel any month.</h2><p class="sb">Both include a senior designer and a 48-hour turnaround on most requests.</p>
  <div class="pl dk"><p class="cap">For teams shipping weekly</p><h3>Pro</h3><p class="pr"><b class="tn">Rs 750,000</b><span>a month</span></p><p class="hw">Two requests at a time</p><ul><li>${tick()} Webflow development included</li><li>${tick()} A shared Slack channel</li></ul><span class="full">Start Pro</span></div>
  <div class="pl"><h3>Standard</h3><p class="pr"><b class="tn">Rs 450,000</b><span>a month</span></p><p class="hw">One request at a time</p><ul><li>${tick()} Brand, web and social design</li><li>${tick()} A weekly call on Mondays</li></ul><span class="full">Start Standard</span></div>
  <p class="nt">Prices exclude sales tax.</p></div>`,
  }),

  "plans-to-table": () => ({
    css: `.z4 { background: #f6f5f1; color: #1b1e22; padding: 44px 20px 36px; }
.z4 h2 { font: 600 28px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .z4 .sb { margin-top: 8px; font-size: 14px; color: #5a5f66; }
.z4 .sg { margin-top: 18px; } .z4 .sg .on { background: #f9e1d3; color: #1b1e22; box-shadow: inset 0 0 0 1.5px #1b1e22; }
.z4 .hd { margin-top: 14px; padding: 20px; border-radius: 16px 16px 0 0; background: #f9e1d3; } .z4 .hd .cap { color: #a24a1d; } .z4 .hd .pr { margin-top: 8px; font: 600 34px/1 "Instrument Sans"; letter-spacing: -.03em; } .z4 .hd .pr span { font-size: 14px; font-weight: 400; color: #5a5f66; letter-spacing: 0; }
.z4 .hd .full { margin-top: 14px; background: #1b1e22; color: #fff; border-radius: 10px; }
.z4 .gs { padding: 0 20px 6px; background: #fcf1ea; border-radius: 0 0 16px 16px; } .z4 .ac { border-color: rgba(27, 30, 34, .12); } .z4 .ac summary { font-size: 13px; font-family: "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; font-weight: 500; }
.z4 .ab div { display: flex; justify-content: space-between; padding: 7px 0; font-size: 14.5px; } .z4 .ab div b { font-weight: 600; }`,
    html: `<div class="ph z4"><h2>Plans for every size of clinic</h2><p class="sb">Monthly prices · yearly gets 2 months free</p>
  ${seg(["Solo", "Practice", "Group"], 1, "Plan")}
  <div class="hd"><p class="cap">Most clinics</p><p class="pr tn">Rs 14,000<span> /month</span></p><span class="full">Start Practice</span></div>
  <div class="gs">${acc("Appointments", `<div><span>Online booking page</span><b>Included</b></div><div><span>Rooms and chairs</span><b class="tn">5</b></div><div><span>SMS and WhatsApp reminders</span><b>Included</b></div>`, true)}${acc("Records", `<div><span>Patient history kept</span><b>10 years</b></div><div><span>X-ray storage</span><b class="tn">200 GB</b></div>`)}${acc("Billing", `<div><span>Invoices and receipts</span><b>Included</b></div>`)}</div></div>`,
  }),

  "radio-chooser": () => ({
    css: `.z5 { background: #eef1ee; color: #18201c; padding: 44px 20px 36px; }
.z5 h2 { font: 400 34px/1 "Instrument Serif"; } .z5 .sb { margin-top: 8px; font-size: 14px; color: #56625b; }
.z5 .rows { margin-top: 18px; display: grid; gap: 8px; }
.z5 .rw { display: grid; grid-template-columns: 22px 1fr auto; gap: 12px; align-items: center; min-height: 64px; padding: 0 16px; border-radius: 12px; border: 1px solid #d3dbd5; background: #f7f9f7; }
.z5 .rw i { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid #9aa8a0; } .z5 .rw.on { background: #fff; border-color: #18201c; } .z5 .rw.on i { border: 6px solid #18201c; }
.z5 .rw h3 { font: 600 16px/1.2 "Instrument Sans"; } .z5 .rw p { font-size: 12.5px; color: #5f6b64; margin-top: 2px; } .z5 .rw b { font-weight: 600; font-size: 15px; }
.z5 .cd { margin-top: 14px; padding: 22px 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 40px -26px rgba(20, 40, 30, .4); }
.z5 .cd .cap { color: #2f7d57; } .z5 .cd .pr { margin-top: 8px; font: 600 34px/1 "Instrument Sans"; letter-spacing: -.03em; } .z5 .cd .pr span { font-size: 14px; font-weight: 400; color: #5f6b64; letter-spacing: 0; }
.z5 .cd ul { margin-top: 14px; display: grid; gap: 7px; font-size: 14.5px; } .z5 .full { margin-top: 18px; background: #18201c; color: #fff; }`,
    html: `<div class="ph z5"><h2>Choose the check-up that fits</h2><p class="sb">Results in 48 hours, explained by a doctor.</p>
  <div class="rows" role="radiogroup" aria-label="Check-ups">
    <div class="rw"><i></i><div><h3>Essential</h3><p>Under 35</p></div><b class="tn">Rs 9,500</b></div>
    <div class="rw on"><i></i><div><h3>Complete</h3><p>35 to 55</p></div><b class="tn">Rs 18,000</b></div>
    <div class="rw"><i></i><div><h3>Heart</h3><p>Family history</p></div><b class="tn">Rs 24,000</b></div>
    <div class="rw"><i></i><div><h3>Executive</h3><p>One morning</p></div><b class="tn">Rs 46,000</b></div>
  </div>
  <div class="cd" aria-live="polite"><p class="cap">Complete · about 3 hours</p><p class="pr tn">Rs 18,000</p><ul class="ls"><li>${tick("#2f7d57")} 42 blood markers</li><li>${tick("#2f7d57")} ECG and ultrasound</li><li>${tick("#2f7d57")} A call with a physician</li></ul><span class="full">Book Complete</span></div></div>`,
  }),

  "billing-cards": () => ({
    css: `.z6 { background: #f5f4f0; color: #121212; padding: 46px 20px 36px; }
.z6 h2 { font: 400 40px/1 "Instrument Serif"; } .z6 .sb { margin-top: 10px; font-size: 15px; color: #55534d; }
.z6 .bc { margin-top: 12px; display: grid; grid-template-columns: 24px 1fr auto; gap: 12px; padding: 18px 16px; border-radius: 14px; border: 1px solid #d6d4cd; background: #fff; } .z6 .bc:first-of-type { margin-top: 22px; }
.z6 .bc i { margin-top: 2px; width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid #a4a29a; } .z6 .bc.on { border: 2px solid #121212; } .z6 .bc.on i { border: 6px solid #121212; }
.z6 .bc h3 { font: 600 17px/1 "Instrument Sans"; } .z6 .bc p { margin-top: 5px; font-size: 12.5px; color: #6b6962; } .z6 .bc em { font-style: normal; display: inline-block; margin-top: 8px; padding: 2px 8px; border-radius: 999px; background: #e8f3d9; color: #3d6a10; font-size: 12px; font-weight: 600; }
.z6 .bc b { font: 600 22px/1 "Instrument Sans"; text-align: right; } .z6 .bc b small { display: block; margin-top: 3px; font-size: 12px; font-weight: 400; color: #6b6962; }
.z6 .full { margin-top: 16px; height: 56px; border-radius: 14px; background: #121212; color: #fff; } .z6 .gu { margin-top: 10px; text-align: center; font-size: 13px; color: #6b6962; }
.z6 .ls { margin-top: 24px; display: grid; gap: 9px; font-size: 14.5px; }`,
    html: `<div class="ph z6"><h2>Everything in Qalam, one price.</h2><p class="sb">Every feature, on every device.</p>
  <div class="bc on"><i></i><div><h3>Yearly</h3><p>Rs 14,400 a year · 14-day trial</p><em>Save Rs 7,200</em></div><b class="tn">Rs 1,200<small>a month</small></b></div>
  <div class="bc"><i></i><div><h3>Monthly</h3><p>7-day trial</p></div><b class="tn">Rs 1,800<small>a month</small></b></div>
  <span class="full">Start the yearly trial</span><p class="gu">A full refund in the first 30 days.</p>
  <ul class="ls"><li>${tick()} Unlimited notes</li><li>${tick()} Works offline</li><li>${tick()} Sync on 3 devices</li><li>${tick()} Urdu and English search</li></ul></div>`,
  }),

  "usage-slider": () => ({
    css: `.z7 { background: #f1f2f6; color: #14161d; padding: 44px 20px 0; }
.z7 h2 { font: 600 30px/1.04 "Instrument Sans"; letter-spacing: -.035em; } .z7 .sb { margin-top: 10px; font-size: 14.5px; line-height: 1.45; color: #5b6070; }
.z7 .q { margin-top: 26px; font: 600 17px/1.25 "Instrument Sans"; }
.z7 .val { margin-top: 16px; display: flex; align-items: center; justify-content: space-between; } .z7 .val b { font: 600 24px/1 "Instrument Sans"; } .z7 .val i { width: 44px; height: 44px; border-radius: 50%; border: 1px solid #c9ccd6; display: grid; place-items: center; font-style: normal; font-size: 20px; background: #fff; }
.z7 .tr { position: relative; margin-top: 26px; height: 8px; border-radius: 4px; background: #e2e4ec; } .z7 .tr::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 42%; border-radius: 4px; background: #4f46e5; }
.z7 .tr span { position: absolute; left: 42%; top: 50%; width: 30px; height: 30px; margin: -15px 0 0 -15px; border-radius: 50%; background: #fff; border: 3px solid #4f46e5; }
.z7 .tk { margin-top: 12px; display: flex; justify-content: space-between; color: #7a8092; }
.z7 .rs { margin: 28px -20px 0; padding: 26px 20px 30px; background: #14161d; color: #fff; } .z7 .rs .cap { color: #a5b4fc; } .z7 .rs .pr { margin-top: 10px; font: 600 42px/1 "Instrument Sans"; letter-spacing: -.04em; } .z7 .rs .pr span { font-size: 15px; font-weight: 400; color: #b9bdcc; letter-spacing: 0; }
.z7 .rs p { margin-top: 8px; color: #b9bdcc; font-size: 14.5px; } .z7 .rs b { color: #a5b4fc; } .z7 .full { margin-top: 18px; background: #fff; color: #14161d; border-radius: 12px; }`,
    html: `<div class="ph z7"><h2>Rs 450 per property, less as you grow.</h2><p class="sb">Rent reminders, receipts and repairs for every flat you manage.</p>
  <p class="q">Properties you manage</p>
  <div class="val"><i aria-hidden="true">−</i><b class="tn">100 properties</b><i aria-hidden="true">+</i></div>
  <div class="tr" role="slider" aria-valuetext="100 properties, 38,000 rupees a month"><span></span></div><div class="tk cap tn"><span>10</span><span>50</span><span>100</span><span>250</span><span>500+</span></div>
  <div class="rs" aria-live="polite"><p class="cap">Your price</p><p class="pr tn">Rs 38,000<span> /month</span></p><p class="tn">Rs 380 a property · you'd be on <b>Portfolio</b></p><span class="full">Start a 30-day trial</span></div></div>`,
  }),

  "quote-builder": () => ({
    css: `.z8 { background: #efe9df; color: #241c14; padding: 44px 20px 0; }
.z8 h2 { font: 400 32px/1.02 "Fraunces"; letter-spacing: -.025em; } .z8 .sb { margin-top: 8px; font-size: 14px; color: #6f6252; }
.z8 .q { margin-top: 22px; } .z8 .q h3 { font: 600 15px/1 "Instrument Sans"; } .z8 .op { margin-top: 10px; display: flex; gap: 8px; } .z8 .op span { flex: 1; min-width: 0; }
.z8 .op span { min-height: 56px; border-radius: 12px; border: 1px solid #d2c6b5; background: #f7f3ec; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 600; font-size: 14.5px; } .z8 .op small { font: 500 10.5px/1 "JetBrains Mono"; color: #8a7b67; margin-top: 4px; }
.z8 .op .on { background: #241c14; color: #f7f3ec; border-color: #241c14; } .z8 .op .on small { color: #d7b98f; }
.z8 dl { margin-top: 24px; display: grid; gap: 8px; font-size: 14.5px; } .z8 dl div { display: flex; justify-content: space-between; } .z8 dt { color: #6f6252; }
.z8 .tbar { background: #241c14; color: #f3ece1; } .z8 .tbar b { display: block; font: 400 28px/1 "Fraunces"; } .z8 .tbar small { font-size: 12px; color: #c7baa7; } .z8 .tbar .full { padding: 0 18px; background: #d7b98f; color: #241c14; font-size: 14.5px; }`,
    html: `<div class="ph z8"><h2>Your kitchen, priced in a minute</h2><p class="sb">Within 10% of the final quote.</p>
  <fieldset class="q" style="border:0;margin:22px 0 0;padding:0"><h3>Size</h3><div class="op"><span>Small<small>to 8 ft</small></span><span class="on">Medium<small>8–14 ft</small></span><span>Large<small>14 ft +</small></span></div></fieldset>
  <fieldset class="q" style="border:0;margin:22px 0 0;padding:0"><h3>Worktop</h3><div class="op"><span>Laminate<small>included</small></span><span class="on">Granite<small>+ 180,000</small></span><span>Quartz<small>+ 310,000</small></span></div></fieldset>
  <fieldset class="q" style="border:0;margin:22px 0 0;padding:0"><h3>Fitting</h3><div class="op"><span class="on">We fit it<small>+ 90,000</small></span><span>Your carpenter<small>—</small></span></div></fieldset>
  <dl><div><dt>Cabinets, medium</dt><dd class="tn">Rs 620,000</dd></div><div><dt>Granite worktop</dt><dd class="tn">Rs 180,000</dd></div><div><dt>Fitting</dt><dd class="tn">Rs 90,000</dd></div></dl>
  <div class="tbar" aria-live="polite"><span><b class="tn">Rs 890,000</b><small>about 6 weeks</small></span><span class="full">Send this quote</span></div></div>`,
  }),

  "bill-preview": () => ({
    css: `.z9 { background: #0d0f12; color: #e7e9ee; padding: 44px 20px 0; }
.z9 h2 { font: 600 30px/1.05 "Instrument Sans"; letter-spacing: -.035em; } .z9 .sb { margin-top: 10px; font-size: 14px; color: #9aa1ad; }
.z9 .sl { margin-top: 24px; display: grid; gap: 22px; } .z9 .sl h3 { display: flex; justify-content: space-between; font: 500 14.5px/1 "Instrument Sans"; } .z9 .sl h3 b { font: 500 14px/1 "JetBrains Mono"; color: #fff; }
.z9 .row { margin-top: 10px; display: flex; align-items: center; gap: 10px; } .z9 .row i { width: 44px; height: 44px; border-radius: 50%; border: 1px solid #3a404b; display: grid; place-items: center; font-style: normal; color: #c9ced8; flex: none; }
.z9 .tr { position: relative; flex: 1; height: 4px; border-radius: 2px; background: #2a2f38; } .z9 .tr u { position: absolute; left: 0; top: 0; bottom: 0; background: #4ade80; } .z9 .tr span { position: absolute; top: 50%; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; background: #fff; }
.z9 .rc { margin-top: 26px; padding: 22px 20px 26px; background: #f3f1ea; color: #15161a; font: 400 13.5px/1.5 "JetBrains Mono"; border-radius: 4px; } .z9 .rc .tp { text-align: center; letter-spacing: .2em; font-weight: 600; }
.z9 .rc table { width: 100%; margin-top: 12px; border-collapse: collapse; } .z9 .rc td { padding: 4px 0; } .z9 .rc td:last-child { text-align: right; } .z9 .rc small { display: block; color: #6b6d73; font-size: 11.5px; } .z9 .rc .hr td { border-top: 1px dashed #9b9ca1; padding-top: 10px; font-weight: 600; }
.z9 .tbar { background: #1a1e24; border-top: 1px solid #2a2f38; } .z9 .tbar b { font: 600 26px/1 "Instrument Sans"; color: #4ade80; } .z9 .tbar small { display: block; font-size: 12px; color: #9aa1ad; } .z9 .tbar .full { padding: 0 18px; background: #fff; color: #0d0f12; font-size: 14.5px; }`,
    html: `<div class="ph z9"><h2>Here's your first bill, before you get it.</h2><p class="sb">Build minutes are counted to the second.</p>
  <div class="sl"><div><h3>Builds a month<b class="tn">1,200</b></h3><div class="row"><i aria-hidden="true">−</i><div class="tr"><u style="width:48%"></u><span style="left:48%"></span></div><i aria-hidden="true">+</i></div></div>
  <div><h3>Seats<b class="tn">4</b></h3><div class="row"><i aria-hidden="true">−</i><div class="tr"><u style="width:18%"></u><span style="left:18%"></span></div><i aria-hidden="true">+</i></div></div></div>
  <div class="rc"><p class="tp">PIPEYARD</p><table><tr><td>Team plan</td><td class="tn">$20.00</td></tr><tr><td>Build minutes<small>6,000 × $0.003</small></td><td class="tn">$18.00</td></tr><tr><td>Extra seat</td><td class="tn">$5.00</td></tr><tr><td>Cache 40 GB</td><td class="tn">$4.00</td></tr><tr><td>Free minutes</td><td class="tn">−$9.00</td></tr><tr class="hr"><td>Total</td><td class="tn">$38.00</td></tr></table></div>
  <div class="tbar" aria-live="polite"><span><b class="tn">$38</b><small>a month, billed on the 1st</small></span><span class="full">Start free</span></div></div>`,
  }),

  "fee-versus-bars": () => ({
    css: `.z10 { background: #0f3d2e; color: #effaf3; padding: 44px 20px 36px; }
.z10 h2 { font: 600 32px/1.05 "Bricolage Grotesque"; letter-spacing: -.035em; } .z10 .sb { margin-top: 10px; font-size: 14px; line-height: 1.45; color: #b8d8c8; }
.z10 .in { margin-top: 20px; height: 54px; border-radius: 12px; background: #effaf3; color: #0f3d2e; display: flex; align-items: center; padding: 0 16px; font: 600 22px/1 "Bricolage Grotesque"; } .z10 .in small { margin-left: auto; font: 500 12px/1 "JetBrains Mono"; }
.z10 .ch { margin-top: 10px; display: flex; gap: 6px; } .z10 .ch span { flex: 1; min-height: 44px; border-radius: 999px; border: 1px solid rgba(239, 250, 243, .35); display: grid; place-items: center; font-weight: 600; font-size: 13px; } .z10 .ch .on { background: #effaf3; color: #0f3d2e; }
.z10 .bars { margin-top: 22px; display: grid; gap: 16px; } .z10 .br h3 { display: flex; justify-content: space-between; font: 500 14.5px/1 "Instrument Sans"; } .z10 .br h3 b { font: 600 16px/1 "Bricolage Grotesque"; }
.z10 .br div { margin-top: 8px; height: 22px; border-radius: 6px; background: rgba(239, 250, 243, .16); } .z10 .br.us div { background: #c6f36b; } .z10 .br.us h3 b { color: #c6f36b; }
.z10 .sv { margin-top: 18px; font: 600 20px/1.2 "Bricolage Grotesque"; color: #c6f36b; } .z10 .full { margin-top: 16px; background: #c6f36b; color: #0f3d2e; font-weight: 700; }`,
    html: `<div class="ph z10"><h2>Send Rs 100,000 home for Rs 290.</h2><p class="sb">Dubai to any bank or JazzCash wallet, usually in minutes.</p>
  <div class="in tn">100,000<small>PKR</small></div><div class="ch" role="group" aria-label="Amount"><span>50k</span><span class="on">100k</span><span>250k</span></div>
  <div class="bars"><div class="br"><h3>Bank wire<b class="tn">Rs 1,850</b></h3><div style="width:100%"></div></div><div class="br"><h3>Card transfer<b class="tn">Rs 1,200</b></h3><div style="width:65%"></div></div><div class="br"><h3>Exchange shop<b class="tn">Rs 760</b></h3><div style="width:41%"></div></div><div class="br us"><h3>Sarraf<b class="tn">Rs 290</b></h3><div style="width:16%"></div></div></div>
  <p class="sv tn">You keep Rs 1,560 more</p><span class="full">Send money</span></div>`,
  }),

  "service-menu": () => ({
    css: `.z11 { background: #f6f0e8; color: #2a211c; padding: 0 0 36px; }
.z11 .bn { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; object-position: 40% 40%; }
.z11 .bd { padding: 26px 20px 0; } .z11 h2 { font: 400 34px/1 "Bodoni Moda"; letter-spacing: -.02em; } .z11 .sb { margin-top: 8px; font-size: 13.5px; color: #7a6a5c; }
.z11 .ls2 { margin-top: 16px; border-top: 1px solid #d8c8b7; } .z11 .ac { border-color: #d8c8b7; } .z11 .ac summary { font: italic 400 21px/1 "Bodoni Moda"; }
.z11 .ab li { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; padding: 7px 0; font-size: 12.5px; letter-spacing: .08em; text-transform: uppercase; } .z11 .ab li span small { margin-left: 6px; font: 400 11.5px/1 "Instrument Sans"; letter-spacing: 0; text-transform: none; color: #8d7c6c; } .z11 .ab li b { font: 500 14.5px/1 "Instrument Sans"; letter-spacing: 0; }
.z11 .full { margin-top: 22px; background: #2a211c; color: #f6f0e8; }`,
    html: `<div class="ph z11">${img("facial", "bn", 750, "", "A facial treatment in a quiet room")}
  <div class="bd"><h2>Treatments and prices</h2><p class="sb">Consultation included. Prices include tax.</p>
  <div class="ls2">${acc("Facials", `<ul><li><span>Classic facial<small>60 min</small></span><b class="tn">6,500</b></li><li><span>Hydra glow<small>75 min</small></span><b class="tn">9,800</b></li><li><span>Acne clear<small>60 min</small></span><b class="tn">7,200</b></li><li><span>Bridal glow<small>90 min</small></span><b class="tn">14,000</b></li></ul>`, true)}${acc("Hands and feet", `<ul><li><span>Manicure<small>40 min</small></span><b class="tn">2,800</b></li><li><span>Pedicure<small>50 min</small></span><b class="tn">3,500</b></li></ul>`)}${acc("Massage", `<ul><li><span>Full body<small>60 min</small></span><b class="tn">7,500</b></li></ul>`)}${acc("Brows and lashes", `<ul><li><span>Lash lift<small>45 min</small></span><b class="tn">5,500</b></li></ul>`)}</div>
  <span class="full">Book a treatment</span></div></div>`,
  }),

  "price-matrix": () => ({
    css: `.z12 { background: #121316; color: #eceae4; padding: 44px 20px 36px; }
.z12 h2 { font: 800 30px/1 "Archivo"; font-stretch: 112%; letter-spacing: -.03em; text-transform: uppercase; } .z12 .sb { margin-top: 10px; font-size: 14px; color: #a09d94; }
.z12 .tb { margin-top: 20px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .z12 .tb span { min-height: 64px; border-radius: 12px; border: 1px solid rgba(236, 234, 228, .2); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font: 500 11px/1 "JetBrains Mono"; letter-spacing: .06em; text-transform: uppercase; color: #a09d94; }
.z12 .tb .on { background: #ffc400; border-color: #ffc400; color: #121316; } .z12 .tb svg { width: 60px; height: auto; }
.z12 ul { margin-top: 14px; } .z12 li { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 14px 0; border-bottom: 1px solid rgba(236, 234, 228, .12); } .z12 li span { font-weight: 600; font-size: 15.5px; } .z12 li span small { display: block; margin-top: 3px; font-weight: 400; font-size: 12.5px; color: #8f8c84; } .z12 li b { font: 600 19px/1 "Archivo"; }
.z12 .ad { margin-top: 16px; font-size: 13.5px; line-height: 1.6; color: #c9c6be; } .z12 .ad .cap { color: #ffc400; margin-right: 6px; } .z12 .full { margin-top: 18px; background: #ffc400; color: #121316; }`,
    html: `<div class="ph z12"><h2>Priced by the size of your car</h2><p class="sb">Hand wash, tyre shine and a photo report in every detail.</p>
  <div class="tb" role="tablist" aria-label="Car size"><span role="tab" aria-selected="false">${car("sedan")}Sedan</span><span role="tab" aria-selected="true" class="on">${car("suv")}SUV</span><span role="tab" aria-selected="false">${car("van")}Van</span></div>
  <ul><li><span>Exterior wash<small>Foam, hand wash, dry</small></span><b class="tn">3,200</b></li><li><span>Interior detail<small>Seats, vents, mats</small></span><b class="tn">8,000</b></li><li><span>Full detail<small>Clay bar and wax</small></span><b class="tn">15,000</b></li><li><span>Paint correction<small>Two-stage polish</small></span><b class="tn">34,000</b></li><li><span>Ceramic coat<small>3-year warranty</small></span><b class="tn">55,000</b></li></ul>
  <p class="ad"><span class="cap">Add-ons</span>Pet hair 1,500 · Engine bay 2,000 · Headlights 3,000</p><span class="full">Book a detail</span></div>`,
  }),

  "fee-schedule": () => ({
    css: `.z13 { background: #f7f5f0; color: #1c1d22; padding: 46px 20px 36px; }
.z13 h2 { font: 400 34px/1 "Instrument Serif"; } .z13 .sb { margin-top: 8px; font-size: 14px; color: #66676e; }
.z13 .rows { margin-top: 18px; border-top: 2px solid #1c1d22; } .z13 .rw { padding: 16px 0; border-bottom: 1px solid #d8d5cc; }
.z13 .rw .tp { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; } .z13 .rw h3 { font: 600 16px/1.25 "Instrument Sans"; } .z13 .rw b { font: 400 24px/1 "Instrument Serif"; white-space: nowrap; }
.z13 .rw .cap { display: block; margin-top: 6px; color: #7a6a3a; } .z13 .rw p { margin-top: 6px; font-size: 14px; color: #5a5b62; }
.z13 .inc { margin-top: 20px; display: grid; gap: 16px; font-size: 14.5px; line-height: 1.65; } .z13 .inc h3 { font: 500 11px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 4px; } .z13 .no { color: #6f7077; } .z13 .no li::before { content: "– "; }
.z13 .fp { margin-top: 14px; font-size: 12.5px; color: #7a7b82; } .z13 .full { margin-top: 18px; background: #1c1d22; color: #fff; }`,
    html: `<div class="ph z13"><h2>What we charge, and when</h2><p class="sb">Agreed in writing before we start.</p>
  <div class="rows"><div class="rw"><div class="tp"><h3>First consultation</h3><b class="tn">Rs 15,000</b></div><span class="cap">On booking</span><p>One hour on your options.</p></div>
  <div class="rw"><div class="tp"><h3>Drafting and filing</h3><b class="tn">Rs 150,000</b></div><span class="cap">On signing</span><p>Petition, affidavits, filing.</p></div>
  <div class="rw"><div class="tp"><h3>Court appearances</h3><b class="tn">Rs 40,000</b></div><span class="cap">Per hearing</span><p>In Karachi; others quoted first.</p></div></div>
  <div class="inc"><div><h3>Included</h3><ul><li>Drafts until you sign</li><li>Calls with your lawyer</li></ul></div><div class="no"><h3>Not included</h3><ul><li>Court fees and stamp duty</li><li>Certified copies</li></ul></div></div>
  <p class="fp">Fees exclude Sindh sales tax on services (13%).</p><span class="full">Book a consultation</span></div>`,
  }),

  "photo-packages": () => ({
    css: `.z14 { background: #f4efe8; color: #251e19; padding: 46px 0 36px; }
.z14 .hd { padding: 0 20px; } .z14 h2 { font: 400 32px/1.02 "Instrument Serif"; } .z14 .sb { margin-top: 8px; font-size: 13.5px; color: #75685b; }
.z14 .sw { margin-top: 20px; } .z14 figure { position: relative; aspect-ratio: 4 / 5; border-radius: 6px; overflow: hidden; } .z14 figure img { width: 100%; height: 100%; object-fit: cover; } .z14 figure::after { content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgba(20, 12, 8, .85)); }
.z14 .tx { position: absolute; left: 16px; right: 16px; bottom: 16px; z-index: 1; color: #fff; } .z14 .tx .cap { color: #f3d6b0; } .z14 .tx h3 { margin-top: 4px; font: 400 28px/1 "Instrument Serif"; } .z14 .tx b { display: block; margin-top: 6px; font-size: 18px; }
.z14 ul { margin-top: 12px; font-size: 14px; line-height: 1.65; color: #5d5147; } .z14 li::before { content: "· "; } .z14 .full { margin-top: 12px; border: 1.5px solid #251e19; }`,
    html: `<div class="ph z14"><div class="hd"><h2>Three ways to photograph your wedding</h2><p class="sb">An edited gallery within six weeks, every time.</p></div>
  <div class="sw">
    <div><figure>${img("bride", "", 600, "", "A bride in red at her baraat")}<div class="tx"><p class="cap">Most couples · 12 hours</p><h3>The full day</h3><b class="tn">Rs 420,000</b></div></figure><ul><li>Two photographers</li><li>700 photos and an album</li><li>A 3-minute film</li></ul><span class="full">Book the full day</span></div>
    <div><figure>${img("veil", "", 600, "", "A bride under a sheer veil")}<div class="tx"><p class="cap">4 hours</p><h3>The Nikah</h3><b class="tn">Rs 180,000</b></div></figure><ul><li>One photographer</li><li>300 edited photos</li></ul><span class="full">Book the Nikah</span></div>
    <div><figure>${img("dining", "", 600, "", "A reception hall set for dinner")}<div class="tx"><p class="cap">Every event</p><h3>Three days</h3><b class="tn">Rs 950,000</b></div></figure><ul><li>Photographers and a filmmaker</li><li>Two albums</li></ul><span class="full">Book three days</span></div>
  </div>${cnt(1, 3)}</div>`,
  }),

  "collection-bands": () => ({
    css: `.z15 { background: #3a1420; color: #f1e4d6; padding: 48px 20px 40px; }
.z15 .cap { color: #c9a27a; letter-spacing: .18em; } .z15 h2 { margin-top: 12px; font: italic 400 30px/1.1 "Bodoni Moda"; }
.z15 .bd { margin-top: 26px; padding-top: 22px; border-top: 1px solid rgba(241, 228, 214, .3); } .z15 .bd + .bd { margin-top: 22px; }
.z15 .bd h3 { font: 500 13px/1 "Instrument Sans"; letter-spacing: .2em; } .z15 .bd i { display: block; width: 48px; height: 1px; margin: 12px 0; background: rgba(241, 228, 214, .45); }
.z15 .bd b { font: 400 40px/1 "Bodoni Moda"; } .z15 .bd b small { font: 400 12px/1 "Instrument Sans"; letter-spacing: .12em; text-transform: uppercase; margin-right: 8px; color: #c9a27a; }
.z15 .bd p { margin-top: 10px; font-size: 11.5px; line-height: 1.7; letter-spacing: .12em; text-transform: uppercase; color: #d7c3ae; }
.z15 .full { margin-top: 14px; border: 1px solid rgba(241, 228, 214, .6); font-weight: 500; letter-spacing: .08em; }`,
    html: `<div class="ph z15"><p class="cap">Collections · Haveli Raas</p><h2>Every wedding begins with a conversation</h2>
  <div class="bd"><h3>THE NIKAH</h3><i></i><b class="tn"><small>from</small>Rs 1.2M</b><p>Courtyard · 150 guests · Hi-tea · Floral mandap</p><span class="full">Enquire</span></div>
  <div class="bd"><h3>THE MEHNDI</h3><i></i><b class="tn"><small>from</small>Rs 2.4M</b><p>Lantern garden · 300 guests · Dinner · Dhol</p><span class="full">Enquire</span></div>
  <div class="bd"><h3>THE BARAAT</h3><i></i><b class="tn"><small>from</small>Rs 4.8M</b><p>The whole haveli · 600 guests · Bridal suite</p><span class="full">Enquire</span></div></div>`,
  }),

  "object-tiers": () => ({
    css: `.z16 { background: #e9c46a; color: #2a1d14; padding: 44px 0 36px; }
.z16 .hd { padding: 0 20px; } .z16 h2 { font: 700 30px/1.02 "Bricolage Grotesque"; letter-spacing: -.035em; } .z16 .sb { margin-top: 8px; font-size: 14px; }
.z16 .sw { margin-top: 22px; } .z16 .tr { padding: 0 0 4px; text-align: center; } .z16 .art { height: 170px; display: flex; align-items: flex-end; justify-content: center; border-bottom: 2.5px solid #2a1d14; }
.z16 h3 { margin-top: 14px; font: 700 22px/1 "Bricolage Grotesque"; } .z16 .on h3::after { content: "Most homes"; display: block; margin-top: 6px; font: 500 10.5px/1 "JetBrains Mono"; letter-spacing: .08em; text-transform: uppercase; color: #8a3b12; }
.z16 .tr .pr { margin-top: 8px; font: 700 28px/1 "Bricolage Grotesque"; } .z16 .tr .pr span { font-size: 13px; font-weight: 500; } .z16 .tr p { margin-top: 6px; font-size: 14px; }
.z16 .full { margin-top: 14px; border: 2px solid #2a1d14; } .z16 .on .full { background: #2a1d14; color: #e9c46a; }`,
    html: `<div class="ph z16"><div class="hd"><h2>Coffee club sizes and prices</h2><p class="sb">Roasted Monday, at your door Wednesday.</p></div>
  <div class="sw">
    <div class="tr on"><div class="art">${bag(100, "#f4a261")}</div><h3>Regular</h3><p class="pr tn">Rs 3,400<span> a delivery</span></p><p>500 g · two origins</p><span class="full">Start Regular</span></div>
    <div class="tr"><div class="art">${bag(64)}</div><h3>Taster</h3><p class="pr tn">Rs 1,900<span> a delivery</span></p><p>250 g · one origin</p><span class="full">Start Taster</span></div>
    <div class="tr"><div class="art">${bag(140)}</div><h3>Office</h3><p class="pr tn">Rs 8,800<span> a delivery</span></p><p>2 kg · beans or ground</p><span class="full">Start Office</span></div>
  </div>${cnt(1, 3)}</div>`,
  }),

  "project-prices": () => ({
    css: `.z17 { background: #0e0e0e; color: #f2f0ea; padding: 44px 20px 36px; }
.z17 h2 { font: 800 42px/.9 "Archivo"; font-stretch: 75%; text-transform: uppercase; }
.z17 .rows { margin-top: 22px; border-top: 1px solid rgba(242, 240, 234, .25); } .z17 .rw { display: block; padding: 18px 0; border-bottom: 1px solid rgba(242, 240, 234, .25); }
.z17 .rw h3 { font: 700 26px/1 "Archivo"; font-stretch: 85%; } .z17 .rw b { display: block; margin-top: 8px; font: 700 22px/1 "Archivo"; font-stretch: 85%; } .z17 .rw b small { font: 500 10.5px/1 "JetBrains Mono"; letter-spacing: .08em; color: #8f8c84; margin-right: 6px; }
.z17 .du { margin-top: 10px; display: flex; align-items: center; gap: 10px; } .z17 .du i { height: 8px; border-radius: 4px; background: #ff5a36; } .z17 .du span { color: #b7b4ab; } .z17 .rw p { margin-top: 8px; font-size: 14px; line-height: 1.45; color: #b7b4ab; }
.z17 .nt { margin-top: 18px; font-size: 13.5px; line-height: 1.5; color: #b7b4ab; } .z17 .full { margin-top: 16px; background: #ff5a36; color: #0e0e0e; font-weight: 700; }`,
    html: `<div class="ph z17"><h2>Clear prices. Fixed before we start.</h2>
  <div class="rows"><a class="rw"><h3>Landing page</h3><b class="tn"><small>FROM</small>Rs 350,000</b><div class="du"><i style="width:40px"></i><span class="cap">3 weeks</span></div><p>One page, copy written with you, Webflow</p></a>
  <a class="rw"><h3>Marketing site</h3><b class="tn"><small>FROM</small>Rs 900,000</b><div class="du"><i style="width:80px"></i><span class="cap">6 weeks</span></div><p>Up to 12 pages and a CMS your team edits</p></a>
  <a class="rw"><h3>Online shop</h3><b class="tn"><small>FROM</small>Rs 1.8M</b><div class="du"><i style="width:106px"></i><span class="cap">8 weeks</span></div><p>Catalogue, JazzCash and card payments</p></a></div>
  <p class="nt">Every project starts with a paid two-day workshop (Rs 120,000), credited to the project.</p><span class="full">Book a workshop</span></div>`,
  }),

  "one-price": () => ({
    css: `.z18 { background: #f2e33a; color: #141414; padding: 48px 20px 40px; }
.z18 .pr { font: 800 76px/.86 "Archivo"; font-stretch: 80%; letter-spacing: -.035em; } .z18 .pr span { display: block; font-size: 36px; }
.z18 .ln { margin-top: 18px; font: 600 17px/1.35 "Instrument Sans"; } .z18 .full { margin-top: 20px; height: 56px; background: #141414; color: #f2e33a; font-weight: 700; } .z18 .cn { margin-top: 10px; font-size: 13px; }
.z18 ul { margin-top: 24px; font-size: 15px; font-weight: 500; } .z18 li { display: flex; gap: 10px; align-items: center; padding: 12px 0; border-top: 1.5px solid rgba(20, 20, 20, .25); }`,
    html: `<div class="ph z18"><p class="pr tn">Rs 69,000<span>a year.</span></p><p class="ln">Everything below is included. No joining fee.</p><span class="full">Become a member</span><p class="cn">Freeze 2 months. Cancel any time after 3.</p>
  <ul><li>${tick("#141414", 16)} Unlimited classes</li><li>${tick("#141414", 16)} All 3 branches</li><li>${tick("#141414", 16)} Open 5am to midnight</li><li>${tick("#141414", 16)} Sauna and steam</li><li>${tick("#141414", 16)} 2 guest passes a month</li><li>${tick("#141414", 16)} Towels and lockers</li></ul></div>`,
  }),

  "philosophy-then-plans": () => ({
    css: `.z19 { background: #f8f7f3; color: #1d1f1c; padding: 46px 20px 36px; }
.z19 .ph4 { font: 400 27px/1.18 "Instrument Serif"; } .z19 .ph4 span { color: #7b7f74; }
.z19 .pls { margin-top: 24px; border-top: 1px solid #1d1f1c; } .z19 .pl { display: block; min-height: 56px; padding: 16px 0; border-bottom: 1px solid #d7d6cf; }
.z19 .pl h3 { display: flex; justify-content: space-between; align-items: baseline; font: 600 16px/1 "Instrument Sans"; } .z19 .pl h3 b { font: 600 19px/1 "Instrument Sans"; } .z19 .pl h3 b small { font-size: 12.5px; font-weight: 400; color: #6b6e67; }
.z19 .pl p { margin-top: 6px; font-size: 13.5px; color: #5c5f58; } .z19 .cmp { display: inline-block; margin-top: 18px; font-size: 14.5px; border-bottom: 1px solid currentColor; }`,
    html: `<div class="ph z19"><h2 class="ph4">Adding one more person to look at the numbers shouldn't cost you a bigger plan. <span>So every plan has unlimited seats; you pay for the companies whose books we keep.</span></h2>
  <div class="pls"><a class="pl"><h3>Growing <b class="tn">Rs 9,000<small> /mo</small></b></h3><p>Up to 5 companies, payroll and FBR returns</p></a><a class="pl"><h3>Starter <b class="tn">Rs 0</b></h3><p>One company, 300 transactions a month</p></a><a class="pl"><h3>Firm <b class="tn">Rs 24,000<small> /mo</small></b></h3><p>Unlimited companies, for accountants</p></a></div>
  <span class="cmp">Compare every feature</span></div>`,
  }),

  "starting-at": () => ({
    css: `.z20 { background: #eeece7; color: #1e1f1d; padding: 46px 20px 36px; }
.z20 h2 { font: 400 29px/1.12 "Instrument Serif"; }
.z20 .rg { position: relative; margin-top: 30px; height: 96px; } .z20 .tp { font-size: 13.5px; } .z20 .tp b { font-weight: 600; }
.z20 .ln { position: absolute; left: 0; right: 0; top: 42px; height: 8px; border-radius: 4px; background: #d6d2c8; } .z20 .ln i { position: absolute; left: 30%; width: 34%; top: 0; bottom: 0; border-radius: 4px; background: #2f5d50; }
.z20 .mk { position: absolute; left: 50%; top: 32px; width: 28px; height: 28px; margin-left: -14px; border-radius: 50%; background: #eeece7; border: 3px solid #2f5d50; }
.z20 .lo, .z20 .hi { position: absolute; top: 66px; font: 400 20px/1 "Instrument Serif"; } .z20 .hi { right: 0; }
.z20 .fx { margin-top: 10px; display: grid; gap: 14px; } .z20 .fx h3 { display: flex; justify-content: space-between; gap: 10px; padding-top: 12px; border-top: 1px solid #1e1f1d; font: 600 15px/1.25 "Instrument Sans"; } .z20 .fx h3 b { color: #2f5d50; white-space: nowrap; } .z20 .fx p { margin-top: 5px; font-size: 13.5px; color: #5d5e5a; }
.z20 .full { margin-top: 22px; background: #1e1f1d; color: #eeece7; }`,
    html: `<div class="ph z20"><h2>Most homes we design cost Rs 9–14 million to build. Our fee is 8–10% of that.</h2>
  <div class="rg" aria-hidden="true"><p class="tp">Typical: <b>10 marla, Rs 11.5M</b></p><div class="ln"><i></i></div><span class="mk"></span><span class="lo tn">Rs 9M</span><span class="hi tn">Rs 14M</span></div>
  <div class="fx"><div><h3>Size of the plot <b>↑ up to 25%</b></h3><p>1 kanal needs more structure than 10 marla.</p></div><div><h3>The finish you pick <b>↑ up to 20%</b></h3><p>Imported stone and joinery move it most.</p></div><div><h3>A plain, level site <b>↓ about 5%</b></h3><p>No basement, no slope.</p></div></div>
  <span class="full">Get a quote for your plot</span></div>`,
  }),

  "pass-ladder": () => ({
    css: `.z21 { background: #f3efe9; color: #2b2520; padding: 46px 20px 36px; }
.z21 h2 { font: 400 34px/1 "Fraunces"; letter-spacing: -.02em; } .z21 .sb { margin-top: 8px; font-size: 14px; color: #7c6f62; }
.z21 ol { margin-top: 20px; display: grid; gap: 8px; } .z21 li { display: grid; grid-template-columns: 1fr auto; gap: 4px 12px; align-items: baseline; min-height: 64px; padding: 14px 16px; border-radius: 14px; }
.z21 li:nth-child(1) { background: #2b2520; color: #f3efe9; } .z21 li:nth-child(2) { background: #d6c3a6; } .z21 li:nth-child(3) { background: #e3d6c2; } .z21 li:nth-child(4) { background: #ece4d7; }
.z21 h3 { font: 600 16px/1.2 "Instrument Sans"; } .z21 li b { font: 400 26px/1 "Fraunces"; text-align: right; } .z21 li b small { font: 400 12px/1 "Instrument Sans"; }
.z21 li p { font-size: 12.5px; opacity: .75; } .z21 li em { font-style: normal; font-weight: 600; font-size: 13.5px; text-align: right; } .z21 li:nth-child(1) em { color: #f0b27a; }`,
    html: `<div class="ph z21"><h2>Come once, or come every day</h2><p class="sb">Mats, blocks and towels at every class.</p>
  <ol><li><h3>Unlimited</h3><b class="tn">14,500<small> /mo</small></b><p>Every class, every branch</p><em class="tn">~Rs 900 a class</em></li>
  <li><h3>10-class pass</h3><b class="tn">18,000</b><p>Use within 3 months</p><em class="tn">Rs 1,800 a class</em></li>
  <li><h3>5-class pass</h3><b class="tn">10,500</b><p>Use within 6 weeks</p><em class="tn">Rs 2,100 a class</em></li>
  <li><h3>One class</h3><b class="tn">2,500</b><p>Any class this week</p><em class="tn">Rs 2,500 a class</em></li></ol></div>`,
  }),

  "ticket-windows": () => ({
    css: `.z22 { background: #101114; color: #f1f0ec; padding: 46px 20px 36px; }
.z22 .cap { color: #ff5c39; } .z22 h2 { margin-top: 10px; font: 800 32px/.98 "Archivo"; font-stretch: 112%; letter-spacing: -.035em; } .z22 .sb { margin-top: 10px; font-size: 14px; color: #a9a8a2; }
.z22 .now { margin-top: 22px; padding: 22px 20px; border-radius: 16px; background: #1d1f24; border: 1px solid rgba(255, 92, 57, .5); } .z22 .now .pr { margin-top: 10px; font: 800 44px/1 "Archivo"; letter-spacing: -.03em; } .z22 .now .pr, .z22 .now .cap { margin-top: 0; } .z22 .now .pr { margin-top: 10px; color: #f1f0ec; } .z22 .now .cap { color: #ff5c39; } .z22 .now p { margin-top: 8px; font-size: 14px; color: #a9a8a2; } .z22 .now p b { color: #f1f0ec; }
.z22 .full { margin-top: 16px; background: #ff5c39; color: #101114; font-weight: 700; }
.z22 .ot li { display: flex; justify-content: space-between; align-items: baseline; padding: 16px 0; border-bottom: 1px solid rgba(241, 240, 236, .14); font-size: 14.5px; } .z22 .ot li b { font: 700 20px/1 "Archivo"; } .z22 .ot li span small { display: block; margin-top: 4px; font-size: 12.5px; color: #a9a8a2; } .z22 .ot .past { opacity: .45; }`,
    html: `<div class="ph z22"><p class="cap">Lahore Design Week · 8–9 March</p><h2>Prices go up as the day gets closer.</h2><p class="sb">Both days, 24 talks, lunch and the party.</p>
  <div class="now" aria-current="true"><p class="cap">Regular · on sale now</p><p class="pr tn">Rs 9,000</p><p>Until 14 February · <b>140 left</b></p><span class="full">Buy a ticket</span></div>
  <ol class="ot"><li><span>Final<small>From 15 February</small></span><b class="tn">Rs 12,000</b></li><li class="past"><span>Early bird<small>Sold out</small></span><b class="tn"><s>Rs 6,000</s></b></li></ol></div>`,
  }),

  "donation-amounts": () => ({
    css: `.z23 { background: #f4efe6; color: #23201b; padding: 44px 0 36px; }
.z23 .hd { padding: 0 20px; } .z23 h2 { font: 400 32px/1.04 "Fraunces"; letter-spacing: -.02em; }
.z23 .bn { display: block; width: 100%; margin-top: 18px; aspect-ratio: 16 / 9; object-fit: cover; } .z23 .bd { padding: 18px 20px 0; }
.z23 .sg { background: #e6ddcf; } .z23 .sg .on { background: #23201b; }
.z23 .am { margin-top: 12px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .z23 .am span { min-height: 72px; padding: 12px 14px; border-radius: 12px; border: 1.5px solid #d3c7b5; background: #fbf8f2; } .z23 .am b { display: block; font: 600 21px/1 "Instrument Sans"; } .z23 .am small { display: block; margin-top: 6px; font-size: 12px; line-height: 1.3; color: #6d6558; }
.z23 .am .on { background: #23201b; border-color: #23201b; color: #f4efe6; } .z23 .am .on small { color: #d8cdbb; }
.z23 .full { margin-top: 14px; height: 54px; border-radius: 14px; background: #c2410c; color: #fff; font-weight: 700; } .z23 .wh { margin-top: 10px; font-size: 12.5px; color: #6d6558; }`,
    html: `<div class="ph z23"><div class="hd"><h2>Keep a girl in school this year</h2></div>${img("classroom", "bn", 750, "", "A teacher at the whiteboard and pupils at shared desks (stand-in photo)")}
  <div class="bd">${seg(["Once", "Monthly"], 1, "How often")}
  <div class="am" role="radiogroup" aria-label="Amount"><span><b class="tn">Rs 2,000</b><small>Books and a uniform</small></span><span class="on"><b class="tn">Rs 5,000</b><small>A month of school</small></span><span><b class="tn">Rs 12,000</b><small>A teacher's training</small></span><span><b>Any</b><small>Every rupee counts</small></span></div>
  <span class="full">Give Rs 5,000 monthly</span><p class="wh">92% goes straight to the schools. Audited yearly.</p></div></div>`,
  }),

  "buy-or-finance": () => ({
    css: `.z24 { background: #f3f0ea; color: #221f1b; padding: 44px 20px 36px; }
.z24 h2 { font: 400 28px/1.05 "Instrument Serif"; } .z24 .sb { margin-top: 6px; font-size: 13.5px; color: #6d675e; }
.z24 .art { margin-top: 12px; display: flex; justify-content: center; } .z24 .sg { margin-top: 10px; } .z24 .sg .on { background: #8b4a2b; }
.z24 .pn2 { margin-top: 16px; } .z24 .pr { font: 400 40px/1 "Instrument Serif"; } .z24 .pr small { font: 400 14px/1 "Instrument Sans"; color: #6d675e; }
.z24 .op { margin-top: 12px; display: flex; align-items: center; gap: 6px; font-size: 13.5px; } .z24 .op em { width: 62px; font-style: normal; color: #6d675e; } .z24 .op span { min-width: 44px; min-height: 40px; padding: 0 10px; border-radius: 999px; border: 1px solid #c9c2b5; display: grid; place-items: center; font-weight: 600; } .z24 .op .on { background: #221f1b; color: #f3f0ea; border-color: #221f1b; }
.z24 .fp { margin-top: 12px; font-size: 12.5px; line-height: 1.5; color: #6d675e; } .z24 .full { margin-top: 16px; background: #8b4a2b; color: #fff; }`,
    html: `<div class="ph z24"><h2>The Orient 3-seater · Rs 345,000</h2><p class="sb">Sheesham frame, washable linen covers.</p>
  <div class="art">${sofa(300)}</div>${seg(["Buy it", "Pay monthly"], 1, "How to pay")}
  <div class="pn2" aria-live="polite"><p class="pr tn">Rs 25,900<small> a month · 12 months</small></p>
  <div class="op"><em>Deposit</em><span class="on">10%</span><span>20%</span><span>30%</span></div><div class="op"><em>Months</em><span>6</span><span class="on">12</span><span>24</span></div>
  <p class="fp">Deposit Rs 34,500 · 0% markup · total Rs 345,000</p><span class="full">Apply in 2 minutes</span></div></div>`,
  }),
};
