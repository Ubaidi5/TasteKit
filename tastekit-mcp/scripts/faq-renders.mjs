// Live renders of every FAQ recipe for the FAQ Lab, drawn on the same 1440×900 stage as the hero renders
// (BASE_CSS), with real photos from Unsplash (each one checked by eye) and CSS/SVG drawings. Every class inside a
// render starts with `fq` (desktop) so nothing collides with the shared lab chrome. Brands, people, prices and
// policies are invented placeholders; real products (a Toyota Corolla, insurers) are named as what they are.

const U = (id, w = 1400, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;
const P = {
  villa: "photo-1512917774080-9991f1c4c750", cafe: "photo-1453614512568-c4024d13c247", latte: "photo-1509042239860-f550ce710b93",
  pour: "photo-1442512595331-e89e73853f31", beans: "photo-1561986810-4f3ba2f46ceb", doctor: "photo-1612349317150-e413f6a5b16d",
  sara: "photo-1573496359142-b8d87734a5a2", hina: "photo-1580489944761-15a19d654956",
};
export const QPHOTO = (k, w, extra) => U(P[k], w, extra);
const img = (k, cls, w = 900, extra = "", alt = "") => `<img class="${cls}" src="${QPHOTO(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;

/** A second text face for the FAQ renders: Newsreader for long, readable answers and editorial questions. */
export const FAQ_FONTS = "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&display=swap";

export const FAQ_BASE_CSS = `
.stage p, .stage h2, .stage h3, .stage ul, .stage ol, .stage figure, .stage dl, .stage dd, .stage dt { margin: 0; padding: 0; }
.stage li { list-style: none; }
.stage .fqx-in { position: absolute; inset: 0; padding: 92px 96px; }
.stage .fqx-cap { font: 500 12px/1.3 "JetBrains Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.stage .fqx-pm { position: relative; flex: none; width: 28px; height: 28px; }
.stage .fqx-pm::before, .stage .fqx-pm::after { content: ""; position: absolute; left: 50%; top: 50%; width: 16px; height: 1.6px; margin: -.8px 0 0 -8px; background: currentColor; }
.stage .fqx-pm::after { transform: rotate(90deg); } .stage .on > * > .fqx-pm::after, .stage .on .fqx-pm::after { transform: rotate(0); opacity: 0; }
.stage .fqx-q { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; }
.stage .fqx-tn { font-variant-numeric: tabular-nums; }
`;

/** A ruled accordion row (static picture of one). */
export const row = (q, a = "", open = false, cls = "") => `<div class="fq-r${open ? " on" : ""}${cls ? " " + cls : ""}"><h3 class="fqx-q"><span>${q}</span><i class="fqx-pm" aria-hidden="true"></i></h3>${open ? `<div class="fq-a">${a}</div>` : ""}</div>`;

/** Line icons for topics, drawn once and reused by the phone renders. */
export const ICON = {
  key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M14 9l2 2"/></svg>`,
  tax: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13l2 2 4-4"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/></svg>`,
  bank: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>`,
  door: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 21V3h12v18M3 21h18"/><circle cx="14.5" cy="12" r=".8" fill="currentColor"/></svg>`,
};

export const RENDERS = {
  // ---------------- list ----------------
  "ruled-accordion": () => ({
    css: `.fq01 { background: #f4f1ea; color: #1d2a28; }
.fq01 .fq-hd { position: absolute; left: 96px; top: 110px; width: 380px; }
.fq01 .fqx-cap { color: #2f6f68; } .fq01 h2 { margin-top: 18px; font: 300 54px/1.02 Fraunces; letter-spacing: -.035em; }
.fq01 .fq-hd p.fq-p { margin-top: 26px; font-size: 17px; line-height: 1.55; color: #4d5a57; } .fq01 .fq-hd a { display: inline-block; margin-top: 18px; color: #1d2a28; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; font-size: 17px; }
.fq01 .fq-l { position: absolute; left: 600px; right: 96px; top: 110px; border-top: 1px solid #1d2a28; }
.fq01 .fq-r { border-bottom: 1px solid rgba(29,42,40,.18); padding: 26px 0; } .fq01 .fqx-q { font: 500 21px/1.35 "Instrument Sans"; } .fq01 .fqx-pm { color: #2f6f68; }
.fq01 .fq-a { margin-top: 14px; max-width: 600px; font-size: 17px; line-height: 1.6; color: #44514e; } .fq01 .fq-a b { color: #1d2a28; font-weight: 600; }`,
    html: `<div class="stage fq01">
  <div class="fq-hd"><p class="fqx-cap">Shifa Dental · questions</p><h2>Before your first visit.</h2><p class="fq-p">The six things patients ask the front desk most. Anything else, Amna on the desk answers by phone, Monday to Saturday.</p><a>Call 042 3571 8800</a></div>
  <div class="fq-l">
    ${row("Do you take insurance?", "<b>Yes: Saya Health, Noor Takaful and Indus Care panels.</b> Bring your insurance card; we bill the insurer directly and you pay only what your plan doesn't cover.", true)}
    ${row("Does a scale and polish hurt?")}
    ${row("Can I bring my child to my own appointment?")}
    ${row("How early should I arrive for the first visit?")}
    ${row("What if I need to cancel?")}
    ${row("Is parking available at the Gulberg clinic?")}
  </div>
</div>`,
  }),

  "numbered-index": () => ({
    css: `.fq02 { background: #ece6db; color: #191512; }
.fq02 .fq-hd { position: absolute; left: 120px; right: 120px; top: 80px; display: flex; justify-content: space-between; align-items: flex-end; }
.fq02 h2 { font: 800 76px/.9 Archivo; font-stretch: 70%; letter-spacing: -.01em; text-transform: uppercase; } .fq02 h2 span { color: #c0391b; }
.fq02 .fq-hd p { max-width: 300px; font-size: 16px; line-height: 1.5; color: #5a524a; }
.fq02 .fq-l { position: absolute; left: 120px; right: 120px; top: 250px; border-top: 3px solid #191512; }
.fq02 .fq-r { display: grid; grid-template-columns: 130px 1fr; border-bottom: 1px solid rgba(25,21,18,.2); padding: 22px 0; }
.fq02 .fq-n { font: 500 15px/1.9 "JetBrains Mono"; color: rgba(25,21,18,.45); } .fq02 .on .fq-n { color: #c0391b; }
.fq02 .fqx-q { font: 500 24px/1.3 "Instrument Sans"; letter-spacing: -.01em; } .fq02 .fq-a { grid-column: 2; margin-top: 12px; max-width: 620px; font-size: 17px; line-height: 1.6; color: #4b433b; }`,
    html: `<div class="stage fq02">
  <div class="fq-hd"><h2><span>07</span> things people ask<br>before they sign</h2><p>Kaarkhana is a branding studio in Lahore. These come straight from our last forty first calls.</p></div>
  <ol class="fq-l">
    ${[["How long does a brand identity take?"], ["What do you need from us before we start?", "A one-page brief, your current files and one person who can sign off within 48 hours. That last one saves more weeks than anything else.", true], ["Can we pay in two parts?"], ["Do you write the copy too?"], ["Who owns the files when we're done?"], ["What if we don't like the first round?"]].map(([q, a, o], i) => `<li class="fq-r${o ? " on" : ""}"><span class="fq-n">0${i + 1} / 07</span><h3 class="fqx-q"><span>${q}</span><i class="fqx-pm" aria-hidden="true"></i></h3>${o ? `<p class="fq-a">${a}</p>` : ""}</li>`).join("")}
  </ol>
</div>`,
  }),

  "two-column-accordion": () => ({
    css: `.fq03 { background: #eef0fb; color: #141a3a; }
.fq03 .fq-hd { position: absolute; left: 0; right: 0; top: 96px; text-align: center; }
.fq03 .fqx-cap { display: inline-block; padding: 7px 12px; border-radius: 99px; background: #dde1fb; color: #3b4fd8; } .fq03 h2 { margin-top: 18px; font: 700 50px/1.05 "Bricolage Grotesque"; letter-spacing: -.035em; } .fq03 .fq-hd p { margin-top: 12px; font-size: 17px; color: #50577e; }
.fq03 .fq-cols { position: absolute; left: 150px; right: 150px; top: 330px; display: flex; gap: 20px; align-items: flex-start; } .fq03 .fq-col { flex: 1; display: flex; flex-direction: column; gap: 12px; }
.fq03 .fq-r { background: #fff; border-radius: 16px; padding: 20px 22px; border: 1.5px solid transparent; box-shadow: 0 1px 0 rgba(20,26,58,.05); } .fq03 .fq-r.on { border-color: #3b4fd8; }
.fq03 .fqx-q { font: 600 17px/1.35 "Instrument Sans"; align-items: center; } .fq03 .fqx-pm { width: 30px; height: 30px; border-radius: 50%; background: #eef0fb; color: #3b4fd8; } .fq03 .fqx-pm::before, .fq03 .fqx-pm::after { width: 12px; margin-left: -6px; }
.fq03 .fq-a { margin-top: 10px; font-size: 15.5px; line-height: 1.55; color: #50577e; }`,
    html: `<div class="stage fq03">
  <div class="fq-hd"><p class="fqx-cap">Rahnuma · CAT prep</p><h2>Let's clear a few things up.</h2><p>Plain answers, no fine print.</p></div>
  <div class="fq-cols">
    <div class="fq-col">${row("Is this a recorded course?", "No. Every class is live with a mentor; recordings stay up for 30 days if you miss one.", true)}${row("Can I actually talk to my mentor?")}${row("How big is each batch?")}${row("What happens if I miss a mock exam?")}</div>
    <div class="fq-col">${row("Who mentors me?")}${row("Is it for repeaters as well as first-timers?")}${row("What's included in the mock exams?")}${row("Can I pay the fee in two parts?")}</div>
  </div>
</div>`,
  }),

  "photo-beside": () => ({
    css: `.fq04 { background: #f6f3ee; color: #1a1815; }
.fq04 .fq-ph { position: absolute; left: 0; top: 0; width: 620px; height: 900px; object-fit: cover; object-position: 30% center; }
.fq04 .fq-chip { position: absolute; left: 40px; bottom: 40px; display: flex; align-items: center; gap: 14px; padding: 12px 22px 12px 12px; background: #fff; border-radius: 99px; font-size: 15px; box-shadow: 0 20px 40px -24px rgba(0,0,0,.5); } .fq04 .fq-chip i { width: 40px; height: 40px; border-radius: 50%; background: #1a1815; color: #fff; display: grid; place-items: center; font-style: normal; font: 600 14px/1 "Bodoni Moda"; }
.fq04 .fq-tag { position: absolute; left: 40px; top: 40px; padding: 8px 14px; background: #b5402a; color: #fff; font: 600 13px/1 "JetBrains Mono"; letter-spacing: .08em; }
.fq04 .fq-l { position: absolute; left: 720px; right: 110px; top: 120px; }
.fq04 h2 { font: 400 54px/1 "Bodoni Moda"; letter-spacing: -.02em; } .fq04 h2 em { font-style: italic; } .fq04 .fq-sub { margin: 18px 0 34px; font-size: 16px; color: #6d665c; }
.fq04 .fq-r { border-top: 1px solid rgba(26,24,21,.2); padding: 22px 0; } .fq04 .fq-r:last-child { border-bottom: 1px solid rgba(26,24,21,.2); }
.fq04 .fqx-q { font: 500 19px/1.35 "Instrument Sans"; } .fq04 .fq-a { margin-top: 10px; font-size: 16px; line-height: 1.6; color: #5d564c; }`,
    html: `<div class="stage fq04">
  ${img("villa", "fq-ph", 1300, "", "A white two-storey villa with a pool in DHA Phase 6")}
  <span class="fq-tag">FOR SALE · DHA PHASE 6</span>
  <span class="fq-chip"><i>S</i>Talk to Sana, the agent for this home →</span>
  <div class="fq-l"><h2>Questions before<br><em>a viewing</em></h2><p class="fq-sub">Haris &amp; Sons Estates · 1 kanal, 5 bedrooms, Rs 14.5 crore</p>
    ${row("What's included in the price?")}
    ${row("How much is the deposit?", "10% on signing the agreement to sell; the rest at transfer, usually 45 days later. We hold the deposit in a separate account.", true)}
    ${row("Can I view it on a Sunday?")}
    ${row("Who pays the transfer tax?")}
    ${row("Are the solar panels part of the sale?")}
  </div>
</div>`,
  }),

  // ---------------- open ----------------
  "open-two-column": () => ({
    css: `.fq05 { background: #f7f8f5; color: #121614; }
.fq05 .fq-hd { position: absolute; left: 96px; top: 110px; width: 330px; }
.fq05 h2 { font: 600 46px/1.02 "Bricolage Grotesque"; letter-spacing: -.04em; } .fq05 .fq-hd p { margin-top: 18px; font-size: 16px; line-height: 1.55; color: #56605a; } .fq05 .fq-hd a { color: #0b7a53; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.fq05 dl { position: absolute; left: 500px; right: 96px; top: 112px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 46px 48px; }
.fq05 dl > div { border-top: 1px solid #d5d9d3; padding-top: 18px; } .fq05 dt { font: 600 18px/1.35 "Instrument Sans"; } .fq05 dd { margin-top: 10px; font-size: 15.5px; line-height: 1.55; color: #4e5852; }`,
    html: `<div class="stage fq05">
  <div class="fq-hd"><p class="fqx-cap" style="color:#0b7a53">Ledgerly · accounting for shops</p><h2 style="margin-top:16px">Good to know</h2><p>Nine short answers. Anything else? Write to <a>hello@ledgerly.pk</a>; a person replies the same working day.</p></div>
  <dl>
    <div><dt>Is there a free trial?</dt><dd>Yes, 14 days on any plan. No card needed.</dd></div>
    <div><dt>Do invoices work with FBR?</dt><dd>Yes. Invoices carry your NTN and STRN and the FBR invoice number.</dd></div>
    <div><dt>Can I change plans later?</dt><dd>Any time, from Settings. We prorate to the day.</dd></div>
    <div><dt>Who can see my books?</dt><dd>Only people you invite. Your accountant can be a viewer who can't edit.</dd></div>
    <div><dt>Does it work offline?</dt><dd>The phone app does; it syncs when you're back online.</dd></div>
    <div><dt>Can I import from Excel?</dt><dd>Yes: items, customers and opening balances, from one template.</dd></div>
    <div><dt>Where is my data kept?</dt><dd>On servers in Pakistan, backed up every night.</dd></div>
    <div><dt>Is Urdu supported?</dt><dd>Invoices and receipts, yes. The app itself is in English for now.</dd></div>
    <div><dt>What if I stop paying?</dt><dd>Your books stay readable for a year and you can export them all.</dd></div>
  </dl>
</div>`,
  }),

  "question-margin": () => ({
    css: `.fq06 { background: #f3efe6; color: #1b1712; }
.fq06 .fq-hd { position: absolute; left: 110px; right: 110px; top: 84px; }
.fq06 h2 { font: 400 54px/1.02 "Instrument Serif"; letter-spacing: -.01em; max-width: 900px; } .fq06 .fq-by { margin-top: 18px; font: 400 13px/1.4 "JetBrains Mono"; color: #7b6f5e; letter-spacing: .04em; }
.fq06 .fq-l { position: absolute; left: 110px; right: 110px; top: 300px; }
.fq06 .fq-p { display: grid; grid-template-columns: 4fr 7fr; gap: 64px; border-top: 1px solid #1b1712; padding: 28px 0 40px; }
.fq06 h3 { font: italic 400 32px/1.1 "Instrument Serif"; } .fq06 .fq-ans p { font: 400 18.5px/1.62 Newsreader; color: #3a332a; max-width: 640px; } .fq06 .fq-ans p + p { margin-top: 12px; }`,
    html: `<div class="stage fq06">
  <div class="fq-hd"><h2>Everything you should know before you instruct us</h2><p class="fq-by">REVIEWED BY AYESHA MALIK, ADVOCATE HIGH COURT · MARCH 2026</p></div>
  <div class="fq-l">
    <div class="fq-p"><h3>How are your fees worked out?</h3><div class="fq-ans"><p>We quote a fixed fee for each stage after the first meeting: filing, hearings, judgment. You pay stage by stage, never by the hour, and nothing changes without your signature.</p><p>The first meeting is Rs 15,000 and comes off the first stage's fee if you instruct us.</p></div></div>
    <div class="fq-p"><h3>What if we lose?</h3><div class="fq-ans"><p>You pay for the stages already done, nothing more. No lawyer can honestly promise you an outcome, and we won't; we will tell you, in writing, how strong we think your case is before you spend anything.</p></div></div>
  </div>
</div>`,
  }),

  "master-detail": () => ({
    css: `.fq07 { background: #131316; color: #f2f0f4; }
.fq07 h2 { position: absolute; left: 110px; top: 96px; font: 600 50px/1 "Bricolage Grotesque"; letter-spacing: -.04em; }
.fq07 .fq-l { position: absolute; left: 110px; top: 200px; width: 540px; display: flex; flex-direction: column; gap: 10px; }
.fq07 .fq-q { display: flex; justify-content: space-between; align-items: center; gap: 18px; padding: 20px 22px; border-radius: 16px; background: #1e1e23; font: 500 17px/1.35 "Instrument Sans"; color: #c9c6cf; } .fq07 .fq-q.on { background: #ff4f7b; color: #170a0e; }
.fq07 .fq-q i { font-style: normal; font-size: 20px; }
.fq07 .fq-pn { position: absolute; left: 700px; right: 110px; top: 200px; height: 520px; border-radius: 26px; background: #232329; padding: 44px 48px; }
.fq07 .fq-pn h3 { font: 600 28px/1.2 "Bricolage Grotesque"; letter-spacing: -.02em; } .fq07 .fq-pn p { margin-top: 18px; font-size: 17px; line-height: 1.6; color: #c9c6cf; max-width: 520px; }
.fq07 .fq-pn li { margin-top: 12px; padding-left: 26px; position: relative; font-size: 16.5px; color: #e7e4ea; } .fq07 .fq-pn li::before { content: ""; position: absolute; left: 0; top: 9px; width: 12px; height: 2px; background: #ff4f7b; }
.fq07 .fq-pn a { display: inline-flex; margin-top: 30px; padding: 15px 24px; border-radius: 99px; background: #f2f0f4; color: #131316; font-weight: 600; font-size: 16px; }`,
    html: `<div class="stage fq07">
  <h2>Still have questions?</h2>
  <div class="fq-l">
    <span class="fq-q on">What if my project doesn't fit a package?<i aria-hidden="true">→</i></span>
    <span class="fq-q">Can you work alongside our in-house team?<i aria-hidden="true">→</i></span>
    <span class="fq-q">Do you work with early-stage startups?<i aria-hidden="true">→</i></span>
    <span class="fq-q">How do you price a website?<i aria-hidden="true">→</i></span>
    <span class="fq-q">What happens after launch?<i aria-hidden="true">→</i></span>
  </div>
  <div class="fq-pn"><p class="fqx-cap" style="color:#ff4f7b">Studio Rang · answer</p><h3 style="margin-top:14px">Every project is different, so we quote from one call.</h3><p>Thirty minutes on a video call, then a written quote within two working days. On the call we cover:</p>
    <ul><li>what you need live in the next eight weeks</li><li>who on your side signs things off</li><li>one fixed price, in writing, with what's not included</li></ul>
    <a>Book the 30-minute call</a></div>
</div>`,
  }),

  // ---------------- topics ----------------
  "topic-tabs": () => ({
    css: `.fq08 { background: #f5f6f8; color: #10213a; }
.fq08 .fq-w { position: absolute; left: 260px; right: 260px; top: 88px; }
.fq08 h2 { font: 600 46px/1.05 "Instrument Sans"; letter-spacing: -.03em; } .fq08 .fq-sub { margin-top: 10px; font-size: 17px; color: #5a6880; }
.fq08 .fq-tabs { margin: 34px 0 22px; display: flex; gap: 8px; flex-wrap: wrap; } .fq08 .fq-t { display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 18px; border-radius: 99px; border: 1px solid #ccd3de; font-size: 15px; font-weight: 500; background: #fff; }
.fq08 .fq-t b { font: 500 12px/1 "JetBrains Mono"; color: #6b7891; } .fq08 .fq-t.on { background: #10213a; border-color: #10213a; color: #fff; } .fq08 .fq-t.on b { color: #9fb3d6; }
.fq08 .fq-r { border-top: 1px solid #d8dde6; padding: 22px 4px; } .fq08 .fq-r:last-child { border-bottom: 1px solid #d8dde6; } .fq08 .fqx-q { font: 500 19px/1.35 "Instrument Sans"; } .fq08 .fqx-pm { color: #1d5bd8; }
.fq08 .fq-a { margin-top: 10px; font-size: 16px; line-height: 1.6; color: #4b5872; max-width: 760px; } .fq08 .fq-a b { color: #10213a; }`,
    html: `<div class="stage fq08">
  <div class="fq-w"><p class="fqx-cap" style="color:#1d5bd8">Kinara Bank · help</p><h2 style="margin-top:14px">Questions, by topic</h2><p class="fq-sub">27 answers, checked by our customer team every month.</p>
    <div class="fq-tabs" role="tablist" aria-label="Topics"><span class="fq-t">Accounts <b>6</b></span><span class="fq-t on">Cards <b>7</b></span><span class="fq-t">Transfers <b>8</b></span><span class="fq-t">Security <b>6</b></span></div>
    ${row("How do I freeze my debit card?", "<b>In the app: Cards, then Freeze.</b> It takes effect at once and you can unfreeze it the same way. Lost it for good? Call 111 546 272 to block and replace it.", true)}
    ${row("Can I use my card abroad?")}
    ${row("What's the daily ATM limit?")}
    ${row("How long does a new card take to arrive?")}
    ${row("Is there a fee for a replacement card?")}
  </div>
</div>`,
  }),

  "sidebar-topics": () => ({
    css: `.fq09 { background: #fbf9f6; color: #22201c; }
.fq09 h2 { position: absolute; left: 110px; top: 80px; font: 400 52px/1 Fraunces; letter-spacing: -.03em; } .fq09 .fq-srch { position: absolute; right: 110px; top: 92px; width: 360px; height: 48px; border: 1px solid #d9d3ca; border-radius: 99px; display: flex; align-items: center; padding: 0 20px; color: #8a8378; font-size: 15px; }
.fq09 .fq-side { position: absolute; left: 110px; top: 200px; width: 250px; border: 1px solid #e5dfd6; border-radius: 16px; padding: 10px; background: #fff; }
.fq09 .fq-side a { display: flex; justify-content: space-between; padding: 12px 14px; border-radius: 10px; font-size: 15.5px; color: #4a453d; } .fq09 .fq-side a b { font: 500 12px/1.6 "JetBrains Mono"; color: #9a9286; } .fq09 .fq-side a.on { background: #f3ede4; color: #22201c; font-weight: 600; box-shadow: inset 3px 0 0 #a2472c; }
.fq09 .fq-main { position: absolute; left: 430px; right: 110px; top: 200px; }
.fq09 h3.fq-g { font: 400 30px/1 Fraunces; margin: 0 0 12px; } .fq09 h3.fq-g + .fq-r { border-top: 1px solid #22201c; }
.fq09 .fq-r { border-bottom: 1px solid #e2dbd0; padding: 18px 0; } .fq09 .fqx-q { font: 500 17.5px/1.35 "Instrument Sans"; } .fq09 .fq-a { margin-top: 8px; font-size: 15.5px; line-height: 1.55; color: #5a544a; }
.fq09 .fq-gap { height: 34px; }`,
    html: `<div class="stage fq09">
  <h2>Help</h2><span class="fq-srch">⌕ Search orders, sizes, returns…</span>
  <nav class="fq-side" aria-label="FAQ topics"><a class="on">Orders <b>6</b></a><a>Delivery <b>8</b></a><a>Returns <b>5</b></a><a>Sizes <b>4</b></a><a>Payment <b>7</b></a><a>Care <b>3</b></a></nav>
  <div class="fq-main">
    <h3 class="fq-g">Orders</h3>
    ${row("Can I change my order after paying?")}
    ${row("How do I track my parcel?")}
    ${row("Can I order unstitched lawn by the metre?")}
    <div class="fq-gap"></div>
    <h3 class="fq-g">Delivery</h3>
    ${row("How long does delivery take to Karachi?", "2–3 working days from Lahore by courier; Rs 250, free over Rs 6,000. You get a tracking link by SMS.", true)}
    ${row("Do you deliver outside Pakistan?")}
  </div>
</div>`,
  }),

  "topic-cards": () => ({
    css: `.fq10 { background: #eef1ee; color: #17221c; }
.fq10 h2 { position: absolute; left: 110px; top: 86px; font: 600 50px/1 "Instrument Sans"; letter-spacing: -.035em; } .fq10 .fq-srch { position: absolute; left: 110px; top: 160px; width: 560px; height: 54px; background: #fff; border-radius: 12px; display: flex; align-items: center; padding: 0 20px; color: #7d887f; font-size: 16px; border: 1px solid #d4dbd5; }
.fq10 .fq-g { position: absolute; left: 110px; right: 110px; top: 262px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.fq10 .fq-c { background: #fff; border-radius: 18px; padding: 24px 26px; } .fq10 .fq-c svg { width: 34px; height: 34px; color: #2c7a4b; }
.fq10 .fq-c h3 { margin: 14px 0 10px; font: 600 20px/1.2 "Instrument Sans"; } .fq10 .fq-c a { display: flex; justify-content: space-between; gap: 10px; padding: 7px 0; font-size: 15px; color: #45524a; border-top: 1px solid #edf0ed; } .fq10 .fq-c a::after { content: "→"; color: #2c7a4b; }
.fq10 .fq-c .fq-all { margin-top: 6px; color: #17221c; font-weight: 600; border: 0; } .fq10 .fq-c .fq-all::after { content: ""; }`,
    html: `<div class="stage fq10">
  <h2>How can we help?</h2><span class="fq-srch">⌕ Search questions about buying and renting…</span>
  <div class="fq-g">
    ${[["home", "Buying vs renting", ["Is a 5-marla house a good first buy?", "Can I rent before I buy?", "What does a token payment mean?"], 9], ["tax", "Fees & tax", ["What's the advance tax on transfer?", "Who pays the CVT?", "Do you charge the buyer a fee?"], 6], ["doc", "Paperwork", ["What's an NOC and who issues it?", "How long does a transfer take?", "Can I buy on a power of attorney?"], 7], ["key", "Moving in", ["When do I get the keys?", "Who settles the old bills?", "Can I renovate before transfer?"], 5], ["bank", "Home loans", ["Which banks finance in DHA?", "How much deposit do banks ask?", "Can overseas Pakistanis apply?"], 8], ["box", "Landlords", ["How do you vet tenants?", "What goes in the lease?", "Who handles repairs?"], 6]].map(([ic, t, qs, n]) => `<section class="fq-c">${ICON[ic]}<h3>${t}</h3>${qs.map((q) => `<a>${q}</a>`).join("")}<a class="fq-all">All ${n} →</a></section>`).join("")}
  </div>
</div>`,
  }),

  // ---------------- search ----------------
  "search-hero": () => ({
    css: `.fq11 { background: #f7f4ee; color: #1b2a22; }
.fq11 .fq-band { position: absolute; left: 0; right: 0; top: 0; height: 430px; background: #1f4d3a; color: #f3efe4; padding: 92px 0 0 180px; }
.fq11 h2 { font: 400 58px/1 Fraunces; letter-spacing: -.03em; } .fq11 .fq-f { margin-top: 30px; width: 700px; height: 64px; background: #fff; border-radius: 14px; display: flex; align-items: center; gap: 14px; padding: 0 22px; color: #1b2a22; font-size: 19px; }
.fq11 .fq-f span { flex: 1; } .fq11 .fq-f i { font-style: normal; color: #7a867e; font-size: 22px; }
.fq11 .fq-ch { margin-top: 18px; display: flex; gap: 10px; } .fq11 .fq-ch span { height: 40px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 99px; border: 1px solid rgba(243,239,228,.35); font-size: 14.5px; }
.fq11 .fq-res { position: absolute; left: 180px; right: 340px; top: 470px; } .fq11 .fq-ct { font: 500 13px/1 "JetBrains Mono"; color: #6b766f; letter-spacing: .04em; margin-bottom: 14px; }
.fq11 .fq-r { border-top: 1px solid #ddd6ca; padding: 20px 0; } .fq11 .fq-r:last-child { border-bottom: 1px solid #ddd6ca; } .fq11 .fqx-q { font: 500 19px/1.35 "Instrument Sans"; } .fq11 mark { background: #f2d98a; color: inherit; padding: 0 2px; border-radius: 2px; }
.fq11 .fq-a { margin-top: 10px; font-size: 16px; line-height: 1.6; color: #4d5a52; max-width: 760px; }`,
    html: `<div class="stage fq11">
  <div class="fq-band"><p class="fqx-cap" style="color:#bcd3c4">Lakri · furniture made in Chiniot</p><h2 style="margin-top:14px">What do you want to know?</h2>
    <div class="fq-f" role="search"><i aria-hidden="true">⌕</i><span>refund</span><i aria-hidden="true">×</i></div>
    <div class="fq-ch"><span>Delivery to my city</span><span>Assembly</span><span>Wood care</span><span>Custom sizes</span></div></div>
  <div class="fq-res"><p class="fq-ct" aria-live="polite">3 OF 41 QUESTIONS MATCH</p>
    ${row("How do I get a <mark>refund</mark> for a cancelled order?", "Cancel within 48 hours of ordering for a full <mark>refund</mark> to your card or bank in 5–7 working days. After that, made-to-order pieces are already being cut.", true)}
    ${row("<mark>Refund</mark>s for damaged deliveries: how long do they take?")}
    ${row("Can I get a <mark>refund</mark> instead of a replacement?")}
  </div>
</div>`,
  }),

  "ask-assistant": () => ({
    css: `.fq12 { background: #0d1015; color: #e8ebf2; }
.fq12 .fq-pn { position: absolute; left: 260px; right: 260px; top: 70px; border-radius: 26px; background: #161a22; border: 1px solid #262c38; padding: 36px 40px; }
.fq12 label { font: 500 13px/1 "JetBrains Mono"; letter-spacing: .06em; color: #8f97a8; text-transform: uppercase; }
.fq12 .fq-f { margin-top: 14px; height: 60px; border-radius: 14px; background: #0d1015; border: 1px solid #3a4152; display: flex; align-items: center; justify-content: space-between; padding: 0 10px 0 20px; font-size: 18px; } .fq12 .fq-f i { width: 42px; height: 42px; border-radius: 10px; background: #8b7bff; color: #0d1015; display: grid; place-items: center; font-style: normal; font-weight: 700; }
.fq12 .fq-ch { margin-top: 14px; display: flex; gap: 8px; } .fq12 .fq-ch span { height: 36px; display: inline-flex; align-items: center; padding: 0 14px; border-radius: 99px; background: #1f2430; color: #b9c0cf; font-size: 14px; }
.fq12 .fq-ans { margin-top: 26px; border-top: 1px solid #262c38; padding-top: 24px; } .fq12 .fq-ans p { font-size: 19px; line-height: 1.6; max-width: 760px; }
.fq12 .fq-src { margin-top: 18px; display: flex; gap: 10px; align-items: center; font: 400 13px/1 "JetBrains Mono"; color: #8f97a8; } .fq12 .fq-src a { font-size: 13px; color: #b6abff; border: 1px solid #3b3566; border-radius: 8px; padding: 8px 10px; }
.fq12 .fq-pp { margin-top: 18px; font-size: 15px; color: #8f97a8; } .fq12 .fq-pp a { color: #e8ebf2; text-decoration: underline; text-underline-offset: 4px; }
.fq12 .fq-more { position: absolute; left: 260px; right: 260px; top: 640px; } .fq12 .fq-more h3.fq-h { font: 500 13px/1 "JetBrains Mono"; letter-spacing: .06em; color: #8f97a8; margin-bottom: 8px; }
.fq12 .fq-r { border-bottom: 1px solid #262c38; padding: 16px 0; } .fq12 .fqx-q { font: 500 17px/1.35 "Instrument Sans"; color: #c6ccd8; }`,
    html: `<div class="stage fq12">
  <div class="fq-pn"><label>Ask about plans, data or setup · Draftly</label>
    <div class="fq-f"><span>can my editor see my drafts but not publish?</span><i aria-hidden="true">↵</i></div>
    <div class="fq-ch"><span>Free plan limits</span><span>Export to Word</span><span>Is my writing used for training?</span></div>
    <div class="fq-ans" aria-live="polite"><p>Yes. Invite them as a <b>Reviewer</b>: they can read and comment on every draft in the workspace, but can't publish, delete or change billing.</p>
      <p class="fq-src">FROM <a>Roles and permissions</a><a>Who can publish?</a></p>
      <p class="fq-pp">Not quite it? <a>Talk to a person</a>, weekdays 9–6.</p></div></div>
  <div class="fq-more"><h3 class="fq-h">ALL 46 QUESTIONS, WRITTEN BY OUR TEAM ↓</h3>${row("Is my writing used to train the model?")}${row("Can I cancel any time?")}</div>
</div>`,
  }),

  // ---------------- voices ----------------
  "chat-bubbles": () => ({
    css: `.fq13 { background: #f8f3ef; color: #241b17; }
.fq13 .fq-hd { position: absolute; left: 140px; top: 120px; width: 420px; }
.fq13 h2 { font: 400 60px/1 "Instrument Serif"; letter-spacing: -.01em; } .fq13 h2 em { font-style: italic; color: #b3542d; }
.fq13 .fq-who { margin-top: 30px; display: flex; gap: 14px; align-items: center; font-size: 16px; line-height: 1.4; } .fq13 .fq-who img { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; } .fq13 .fq-who small { display: block; color: #7d6e66; font-size: 14px; }
.fq13 .fq-th { position: absolute; left: 640px; width: 600px; top: 96px; display: flex; flex-direction: column; gap: 12px; }
.fq13 .fq-me, .fq13 .fq-her { max-width: 78%; padding: 14px 18px; font-size: 16.5px; line-height: 1.5; } .fq13 .fq-me { align-self: flex-end; background: #b3542d; color: #fff; border-radius: 20px 20px 6px 20px; }
.fq13 .fq-her { align-self: flex-start; background: #fff; border-radius: 20px 20px 20px 6px; box-shadow: 0 1px 0 rgba(36,27,23,.06); } .fq13 .fq-row { display: flex; gap: 10px; align-items: flex-end; } .fq13 .fq-row img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
.fq13 .fq-chips { margin-top: 14px; display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; } .fq13 .fq-chips span { height: 40px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 99px; border: 1px solid #b3542d; color: #b3542d; font-size: 14.5px; font-weight: 500; }`,
    html: `<div class="stage fq13">
  <div class="fq-hd"><p class="fqx-cap" style="color:#b3542d">Noor Photography · Lahore</p><h2 style="margin-top:16px">Ask us <em>anything.</em></h2>
    <div class="fq-who">${img("hina", "", 160, "&h=160&crop=faces", "Hina, studio manager")}<span>Hina, studio manager<small>answers on WhatsApp within an hour, 10am–8pm</small></span></div></div>
  <div class="fq-th">
    <p class="fq-me">How much does a family shoot cost?</p>
    <div class="fq-row">${img("hina", "", 80, "&h=80&crop=faces")}<p class="fq-her">From Rs 45,000 for two hours at one place, with 40 edited photos in 10 days. Extra places are Rs 8,000 each.</p></div>
    <p class="fq-me">Can we pick where it happens?</p>
    <div class="fq-row">${img("hina", "", 80, "&h=80&crop=faces")}<p class="fq-her">Yes! Most families choose Jilani Park or home. We'll send a list of good spots and the best time of day for light.</p></div>
    <div class="fq-chips"><span>What should we wear?</span><span>Do you shoot newborns?</span><span>How do we pay?</span></div>
  </div>
</div>`,
  }),

  "signed-answers": () => ({
    css: `.fq14 { background: #f2f5f4; color: #142320; }
.fq14 .fq-hd { position: absolute; left: 110px; top: 100px; width: 400px; }
.fq14 h2 { font: 400 46px/1.05 Fraunces; letter-spacing: -.03em; } .fq14 .fq-pt { margin-top: 30px; width: 300px; height: 340px; object-fit: cover; object-position: center 20%; border-radius: 18px; }
.fq14 .fq-cr { margin-top: 16px; font-size: 16px; line-height: 1.5; } .fq14 .fq-cr small { display: block; font: 400 13px/1.6 "JetBrains Mono"; color: #5d6f6b; }
.fq14 .fq-l { position: absolute; left: 600px; right: 110px; top: 110px; border-top: 1px solid #142320; }
.fq14 .fq-r { border-bottom: 1px solid #cfdad7; padding: 22px 0; } .fq14 .fqx-q { font: 500 19px/1.35 "Instrument Sans"; } .fq14 .fqx-pm { color: #127a6a; }
.fq14 .fq-a { margin-top: 12px; font-size: 16.5px; line-height: 1.6; color: #3f504c; max-width: 620px; } .fq14 .fq-a b { color: #142320; }
.fq14 .fq-sig { margin-top: 14px; display: flex; align-items: center; gap: 10px; font: 400 13px/1 "JetBrains Mono"; color: #5d6f6b; } .fq14 .fq-sig img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; }`,
    html: `<div class="stage fq14">
  <div class="fq-hd"><p class="fqx-cap" style="color:#127a6a">Clear Skin Clinic · Karachi</p><h2 style="margin-top:14px">Your questions, answered by your dermatologist.</h2>
    ${img("doctor", "fq-pt", 600, "", "Dr Omar Farooq in a white coat")}<p class="fq-cr">Dr Omar Farooq<small>MBBS, FCPS Dermatology · PMDC 00000-D</small></p></div>
  <div class="fq-l">
    ${row("Is laser hair removal safe for darker skin?", `<b>Yes, with the right laser.</b> We use a long-pulse Nd:YAG for skin types IV–VI, which reaches the hair without burning the skin. We test a small patch first and wait 48 hours.<span class="fq-sig">${img("doctor", "", 80, "&h=80&crop=faces")}Dr Omar Farooq · reviewed 12 Mar 2026</span>`, true)}
    ${row("How many sessions will I need for acne scars?")}
    ${row("Can I use retinol while I'm pregnant?")}
    ${row("Will a chemical peel make me peel for days?")}
    ${row("Do you see children for eczema?")}
  </div>
</div>`,
  }),

  "buyer-questions": () => ({
    css: `.fq15 { background: #fff; color: #1a1d21; }
.fq15 .fq-side { position: absolute; left: 110px; top: 96px; width: 320px; }
.fq15 .fq-side h2 { font: 600 30px/1.15 "Instrument Sans"; letter-spacing: -.02em; } .fq15 .fq-side p { margin-top: 8px; font-size: 15px; color: #646b75; }
.fq15 .fq-ask { margin-top: 24px; display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 10px; background: #1a1d21; color: #fff; font-weight: 600; font-size: 16px; }
.fq15 .fq-srch { margin-top: 12px; height: 46px; border: 1px solid #d7dbe0; border-radius: 10px; display: flex; align-items: center; padding: 0 14px; color: #8a919b; font-size: 14.5px; }
.fq15 .fq-sort { margin-top: 18px; font-size: 14px; color: #646b75; } .fq15 .fq-sort b { color: #1a1d21; }
.fq15 .fq-l { position: absolute; left: 510px; right: 110px; top: 96px; }
.fq15 article { border-top: 1px solid #e3e6ea; padding: 22px 0; } .fq15 h3 { font: 600 18px/1.35 "Instrument Sans"; } .fq15 .fq-m { margin-top: 6px; font-size: 13.5px; color: #848b95; }
.fq15 .fq-ans { margin-top: 14px; padding-left: 18px; border-left: 2px solid #e8590c; } .fq15 .fq-ans p { font-size: 16px; line-height: 1.55; color: #3a4048; } .fq15 .fq-ans .fq-m b { color: #e8590c; font-weight: 600; }
.fq15 .fq-use { margin-top: 10px; display: inline-flex; align-items: center; height: 34px; padding: 0 12px; border: 1px solid #d7dbe0; border-radius: 8px; font-size: 13.5px; color: #3a4048; }`,
    html: `<div class="stage fq15">
  <div class="fq-side"><p class="fqx-cap" style="color:#e8590c">Motorhub Lahore · listing 2219</p><h2 style="margin-top:12px">Questions about this Toyota Corolla Altis 1.6, 2021 (pre-owned)</h2><p>14 questions from buyers, answered by the showroom.</p>
    <span class="fq-ask">Ask a question</span><span class="fq-srch">⌕ Search these questions</span><p class="fq-sort">Sort: <b>Most useful</b> · Newest</p></div>
  <div class="fq-l">
    <article><h3>Is it first owner, and are the documents original?</h3><p class="fq-m">Asked by Bilal · 3 Nov 2026</p><div class="fq-ans"><p>Yes, first owner from new, Lahore registered. Original file, both keys and the service book are with us.</p><p class="fq-m"><b>◆ Motorhub</b> · answered 4 Nov 2026</p><span class="fq-use">Useful (12)</span></div></article>
    <article><h3>Has it had any paint or accident repair?</h3><p class="fq-m">Asked by Sadia · 28 Oct 2026</p><div class="fq-ans"><p>The rear bumper was repainted after a parking scrape in 2023. Everything else is factory paint; the inspection report shows the gauge readings.</p><p class="fq-m"><b>◆ Motorhub</b> · answered 28 Oct 2026</p><span class="fq-use">Useful (9)</span></div></article>
    <article><h3>Can I bring my own mechanic to check it?</h3><p class="fq-m">Asked by Usman · 20 Oct 2026</p></article>
  </div>
</div>`,
  }),

  "contact-handoff": () => ({
    css: `.fq16 { background: #f6f2ea; color: #1e1b16; }
.fq16 h2 { position: absolute; left: 110px; top: 96px; font: 400 52px/1.05 "Instrument Serif"; max-width: 760px; } .fq16 h2 em { font-style: italic; }
.fq16 .fq-l { position: absolute; left: 110px; width: 720px; top: 260px; border-top: 1px solid #1e1b16; }
.fq16 .fq-r { border-bottom: 1px solid #dbd3c4; padding: 22px 0; } .fq16 .fqx-q { font: 500 19px/1.35 "Instrument Sans"; } .fq16 .fq-a { margin-top: 10px; font-size: 16px; line-height: 1.6; color: #5a5348; max-width: 600px; }
.fq16 .fq-pn { position: absolute; right: 110px; top: 200px; width: 420px; background: #23324a; color: #f1ede4; border-radius: 26px; padding: 34px; }
.fq16 .fq-pn img { width: 96px; height: 96px; border-radius: 50%; object-fit: cover; } .fq16 .fq-pn h3 { margin-top: 18px; font: 400 30px/1 "Instrument Serif"; } .fq16 .fq-pn p { margin-top: 8px; font-size: 15.5px; line-height: 1.55; color: #c5ccd8; }
.fq16 .fq-pn .fq-hr { margin-top: 18px; display: flex; gap: 16px; font: 400 13px/1.4 "JetBrains Mono"; color: #c5ccd8; }
.fq16 .fq-b { margin-top: 22px; display: flex; flex-direction: column; gap: 10px; } .fq16 .fq-b span { height: 52px; display: flex; align-items: center; justify-content: center; border-radius: 99px; font-weight: 600; font-size: 16px; } .fq16 .fq-b .p { background: #f1ede4; color: #23324a; } .fq16 .fq-b .s { border: 1px solid rgba(241,237,228,.4); }`,
    html: `<div class="stage fq16">
  <h2>Questions? Most are below. <em>The rest, ask Sara.</em></h2>
  <div class="fq-l">
    ${row("Do you work with early-stage startups?", "Yes, from the first logo. A third of our clients last year hadn't raised money yet; we have a smaller starter scope for them.", true)}
    ${row("How long does a typical website take?")}
    ${row("Can you work with our in-house developers?")}
    ${row("Do you sign an NDA before the first call?")}
  </div>
  <aside class="fq-pn">${img("sara", "", 240, "&h=240&crop=faces", "Sara Ahmed")}<h3>Sara Ahmed</h3><p>Client lead at Studio Rang. She'll answer anything not on this list, and tell you honestly if we're not the right studio.</p>
    <p class="fq-hr"><span>MON–SAT 10–7</span><span>REPLIES IN 2 HOURS</span></p>
    <div class="fq-b"><span class="p">Book a 15-minute call</span><span class="s">WhatsApp Sara</span></div></aside>
</div>`,
  }),

  // ---------------- doubts ----------------
  "pricing-objections": () => ({
    css: `.fq17 { background: #fbfaf7; color: #16181d; }
.fq17 .fq-ph2 { position: absolute; left: 150px; top: 70px; font: 600 40px/1 "Bricolage Grotesque"; letter-spacing: -.035em; } .fq17 .fq-pl { position: absolute; left: 150px; right: 150px; top: 150px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.fq17 .fq-c { border: 1px solid #e1ded6; border-radius: 18px; padding: 24px 26px; background: #fff; } .fq17 .fq-c.rec { border: 2px solid #16181d; }
.fq17 .fq-c h3 { font: 600 17px/1 "Instrument Sans"; } .fq17 .fq-c .fq-pr { margin-top: 14px; font: 600 38px/1 "Bricolage Grotesque"; letter-spacing: -.03em; } .fq17 .fq-c .fq-pr small { font: 500 15px/1 "Instrument Sans"; color: #6c6f78; letter-spacing: 0; }
.fq17 .fq-c p { margin-top: 10px; font-size: 14.5px; color: #5b5f69; } .fq17 .fq-c .fq-why { position: absolute; } .fq17 .fq-c em { display: inline-block; margin-top: 12px; font: normal 500 12px/1 "JetBrains Mono"; color: #0a7d50; letter-spacing: .04em; }
.fq17 .fq-d { position: absolute; left: 150px; right: 150px; top: 430px; border-top: 1px solid #d8d5cc; padding-top: 30px; }
.fq17 .fq-d h2 { font: 600 20px/1 "Instrument Sans"; } .fq17 dl { margin-top: 26px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 34px 48px; }
.fq17 dt { font: 600 17px/1.35 "Instrument Sans"; } .fq17 dd { margin-top: 8px; font-size: 15.5px; line-height: 1.55; color: #555963; }`,
    html: `<div class="stage fq17">
  <h2 class="fq-ph2">Shelf · plans for shops</h2>
  <div class="fq-pl">
    <div class="fq-c"><h3>Starter</h3><p class="fq-pr fqx-tn">Rs 2,500 <small>/ month</small></p><p>One shop, up to 500 items.</p></div>
    <div class="fq-c rec"><h3>Business</h3><p class="fq-pr fqx-tn">Rs 6,500 <small>/ month</small></p><p>Three shops, unlimited items, staff logins.</p><em>MOST SHOPS WITH STAFF PICK THIS</em></div>
    <div class="fq-c"><h3>Chain</h3><p class="fq-pr fqx-tn">Rs 14,000 <small>/ month</small></p><p>Ten shops, stock transfers, priority support.</p></div>
  </div>
  <div class="fq-d"><h2>Before you pick a plan</h2>
    <dl>
      <div><dt>Is there a free trial?</dt><dd>Yes, 14 days on any plan. No card needed.</dd></div>
      <div><dt>Any setup fee?</dt><dd>None. 17% GST is added at checkout; the price above is before tax.</dd></div>
      <div><dt>Can I cancel any time?</dt><dd>Yes, from Settings. You keep access to the end of the month you paid for.</dd></div>
      <div><dt>Can I switch plans?</dt><dd>Up or down, any time. We prorate to the day.</dd></div>
      <div><dt>Do I need a barcode scanner?</dt><dd>No; your phone camera scans barcodes. Any USB scanner also works.</dd></div>
      <div><dt>Is there a yearly price?</dt><dd>Pay yearly and get two months free.</dd></div>
    </dl></div>
</div>`,
  }),

  "myth-fact": () => ({
    css: `.fq18 { background: #0f4c4a; color: #eaf3f1; }
.fq18 .fq-hd { position: absolute; left: 110px; right: 110px; top: 90px; display: flex; justify-content: space-between; align-items: flex-end; }
.fq18 h2 { font: 400 52px/1.02 Fraunces; letter-spacing: -.03em; max-width: 720px; } .fq18 .fq-by { font: 400 13px/1.6 "JetBrains Mono"; color: #a9cdc7; text-align: right; }
.fq18 .fq-l { position: absolute; left: 110px; right: 110px; top: 300px; }
.fq18 .fq-p { display: grid; grid-template-columns: 5fr 6fr; border-top: 1px solid rgba(234,243,241,.25); } .fq18 .fq-p:last-child { border-bottom: 1px solid rgba(234,243,241,.25); }
.fq18 .fq-my { padding: 26px 40px 26px 0; font: italic 300 26px/1.25 Fraunces; color: rgba(234,243,241,.6); } .fq18 .fq-my small { display: block; margin-bottom: 8px; font: normal 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; color: rgba(234,243,241,.5); }
.fq18 .fq-fa { padding: 26px 0 26px 40px; border-left: 1px solid rgba(234,243,241,.25); font-size: 17.5px; line-height: 1.55; } .fq18 .fq-fa small { display: inline-block; margin-bottom: 8px; padding: 5px 8px; background: #f4c76b; color: #0f4c4a; font: 600 12px/1 "JetBrains Mono"; letter-spacing: .08em; } .fq18 .fq-fa b { font-weight: 600; }`,
    html: `<div class="stage fq18">
  <div class="fq-hd"><h2>Things people believe about braces</h2><p class="fq-by">SMILE LINE ORTHODONTICS<br>REVIEWED BY DR AISHA KHAN, BDS, MORTH</p></div>
  <div class="fq-l">
    <div class="fq-p"><p class="fq-my"><small>MYTH</small>"Braces are only for children."</p><p class="fq-fa"><small>FACT</small><br><b>A third of our patients are over 25.</b> Teeth move at any age if the gums are healthy; adults often take a few months longer.</p></div>
    <div class="fq-p"><p class="fq-my"><small>MYTH</small>"Clear aligners don't really work."</p><p class="fq-fa"><small>FACT</small><br><b>They do for mild to moderate crowding.</b> For big bite problems we'll tell you that fixed braces are the better choice, and why.</p></div>
    <div class="fq-p"><p class="fq-my"><small>MYTH</small>"Braces hurt the whole time."</p><p class="fq-fa"><small>FACT</small><br><b>Most people feel sore for 2–3 days after each adjustment.</b> Paracetamol and soft food are usually enough.</p></div>
  </div>
</div>`,
  }),

  "fit-check": () => ({
    css: `.fq19 { background: #f4f2ff; color: #17142b; }
.fq19 h2 { position: absolute; left: 0; right: 0; top: 96px; text-align: center; font: 700 52px/1 "Bricolage Grotesque"; letter-spacing: -.04em; } .fq19 .fq-sub { position: absolute; left: 0; right: 0; top: 168px; text-align: center; font-size: 17px; color: #5b567a; }
.fq19 .fq-g { position: absolute; left: 170px; right: 170px; top: 250px; display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.fq19 .fq-c { border-radius: 22px; padding: 34px 38px; background: #fff; } .fq19 .fq-c.no { background: transparent; border: 1.5px dashed #c9c3e8; }
.fq19 .fq-c h3 { font: 600 24px/1 "Bricolage Grotesque"; letter-spacing: -.02em; } .fq19 .fq-c li { margin-top: 18px; display: flex; gap: 14px; font-size: 17px; line-height: 1.45; }
.fq19 .fq-c li i { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-size: 14px; font-weight: 700; background: #5b3df5; color: #fff; } .fq19 .fq-c.no li i { background: #e4e0f7; color: #5b567a; }
.fq19 .fq-alt { margin-top: 24px; font-size: 16px; color: #5b3df5; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }`,
    html: `<div class="stage fq19">
  <h2>Is this bootcamp for you?</h2><p class="fq-sub">Codebase Lahore · 16 weeks, evenings and Saturdays</p>
  <div class="fq-g">
    <section class="fq-c"><h3>A good fit if</h3><ul><li><i aria-hidden="true">✓</i>You can give it 12 hours a week for 16 weeks</li><li><i aria-hidden="true">✓</i>You've written a little HTML or Excel formulas before</li><li><i aria-hidden="true">✓</i>You want a mentor who reviews your code, not videos</li><li><i aria-hidden="true">✓</i>You want a job or freelance work, and a portfolio to show for it</li></ul></section>
    <section class="fq-c no"><h3>Not the right fit if</h3><ul><li><i aria-hidden="true">–</i>You need a job within a month</li><li><i aria-hidden="true">–</i>You can only study on your phone</li><li><i aria-hidden="true">–</i>You want a university degree; this is a certificate</li></ul><p class="fq-alt">Not sure? Try the free intro week first →</p></section>
  </div>
</div>`,
  }),

  // ---------------- visit ----------------
  "before-you-visit": () => ({
    css: `.fq20 { background: #f1efe9; color: #161614; }
.fq20 .fq-hd { position: absolute; left: 96px; right: 96px; top: 92px; display: flex; justify-content: space-between; align-items: flex-end; }
.fq20 h2 { font: 800 70px/.92 Archivo; font-stretch: 80%; letter-spacing: -.02em; text-transform: uppercase; } .fq20 h2 span { color: #e2501c; }
.fq20 address { font-style: normal; text-align: right; font-size: 15.5px; line-height: 1.6; color: #55534c; } .fq20 address b { color: #161614; } .fq20 address a { display: inline-flex; margin-top: 10px; height: 44px; align-items: center; padding: 0 18px; border-radius: 99px; background: #161614; color: #fff; font-weight: 600; }
.fq20 .fq-g { position: absolute; left: 96px; right: 96px; top: 340px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
.fq20 .fq-m { border-top: 2px solid #161614; padding-top: 18px; } .fq20 .fq-m h3 { display: flex; align-items: center; gap: 10px; font: 500 13px/1 "JetBrains Mono"; letter-spacing: .08em; } .fq20 .fq-m h3 svg { width: 24px; height: 24px; color: #e2501c; }
.fq20 dl > div { margin-top: 22px; } .fq20 dt { font: 600 16.5px/1.35 "Instrument Sans"; } .fq20 dd { margin-top: 5px; font-size: 15px; line-height: 1.5; color: #55534c; }`,
    html: `<div class="stage fq20">
  <div class="fq-hd"><h2>Before your<br><span>first class</span></h2><address><b>Iron Yard</b>, 42 MM Alam Road, Gulberg III, Lahore<br>Mon–Sat 6am–10pm · Sun 8am–2pm<br><a>Directions</a></address></div>
  <div class="fq-g">
    <section class="fq-m"><h3>${ICON.clock}BEFORE</h3><dl><div><dt>Do I need to book?</dt><dd>Yes, online. Your first class is free.</dd></div><div><dt>Injured or pregnant?</dt><dd>Tell the coach before class; we'll adapt it.</dd></div></dl></section>
    <section class="fq-m"><h3>${ICON.pin}GETTING HERE</h3><dl><div><dt>Where do I park?</dt><dd>The service lane behind us, free after 7pm.</dd></div><div><dt>By bus?</dt><dd>Gulberg stop on the Green Line, 4 minutes' walk.</dd></div></dl></section>
    <section class="fq-m"><h3>${ICON.bag}ON THE DAY</h3><dl><div><dt>When should I arrive?</dt><dd>10 minutes early to meet the coach.</dd></div><div><dt>What do I bring?</dt><dd>Trainers, water and a small towel. Mats are ours.</dd></div></dl></section>
    <section class="fq-m"><h3>${ICON.door}AFTER</h3><dl><div><dt>Showers?</dt><dd>Yes, with lockers. Bring a padlock.</dd></div><div><dt>Can't make it?</dt><dd>Cancel by 2pm or the class counts as used.</dd></div></dl></section>
  </div>
</div>`,
  }),

  "photo-cards": () => ({
    css: `.fq21 { background: #17120e; color: #f4ece2; }
.fq21 .fq-hd { position: absolute; left: 96px; right: 96px; top: 86px; display: flex; justify-content: space-between; align-items: flex-end; }
.fq21 h2 { font: 400 56px/1 "Bodoni Moda"; letter-spacing: -.02em; } .fq21 h2 em { font-style: italic; color: #e2a35b; }
.fq21 .fq-nv { display: flex; gap: 10px; } .fq21 .fq-nv span { width: 52px; height: 52px; border-radius: 50%; border: 1px solid rgba(244,236,226,.4); display: grid; place-items: center; font-size: 20px; }
.fq21 .fq-g { position: absolute; left: 96px; right: 96px; top: 240px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.fq21 figure { position: relative; height: 560px; border-radius: 18px; overflow: hidden; } .fq21 figure img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.fq21 figure::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(10,7,5,0) 40%, rgba(10,7,5,.85)); }
.fq21 figcaption { position: absolute; left: 22px; right: 22px; bottom: 24px; z-index: 1; } .fq21 figcaption h3 { font: 400 27px/1.1 "Bodoni Moda"; } .fq21 figcaption p { margin-top: 10px; font-size: 15.5px; line-height: 1.5; color: #e6dccf; }`,
    html: `<div class="stage fq21">
  <div class="fq-hd"><div><p class="fqx-cap" style="color:#e2a35b">Kahwa House · MM Alam Road</p><h2 style="margin-top:14px">Good to know <em>before you come</em></h2></div><div class="fq-nv" aria-hidden="true"><span>←</span><span>→</span></div></div>
  <div class="fq-g">
    <figure>${img("cafe", "", 700, "", "The café counter with hanging lights")}<figcaption><h3>Can I work on a laptop?</h3><p>Yes, at the long table; sockets and wifi until 6pm.</p></figcaption></figure>
    <figure>${img("latte", "", 700, "", "Two lattes on a table among plants")}<figcaption><h3>Oat or almond milk?</h3><p>Both, Rs 150 extra. Lactose-free on request.</p></figcaption></figure>
    <figure>${img("pour", "", 700, "", "A pour-over coffee being brewed")}<figcaption><h3>Do you take groups?</h3><p>Up to 8 without booking; more, call us a day ahead.</p></figcaption></figure>
    <figure>${img("beans", "", 700, "", "Coffee beans cooling in the roaster")}<figcaption><h3>Beans to take home?</h3><p>Yes, roasted here on Tuesdays. Rs 2,400 for 250g.</p></figcaption></figure>
  </div>
</div>`,
  }),

  // ---------------- policy ----------------
  "policy-table": () => ({
    css: `.fq22 { background: #fafbfa; color: #172420; }
.fq22 .fq-hd { position: absolute; left: 130px; right: 130px; top: 90px; display: flex; justify-content: space-between; align-items: flex-end; }
.fq22 h2 { font: 500 44px/1.05 "Instrument Sans"; letter-spacing: -.03em; max-width: 640px; } .fq22 .fq-up { text-align: right; font: 400 13px/1.8 "JetBrains Mono"; color: #627069; } .fq22 .fq-up a { color: #127a5a; text-decoration: underline; text-underline-offset: 4px; }
.fq22 table { position: absolute; left: 130px; right: 130px; top: 250px; width: calc(100% - 260px); border-collapse: collapse; font-size: 16px; }
.fq22 th { text-align: left; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; color: #627069; padding: 0 0 14px; border-bottom: 1.5px solid #172420; }
.fq22 td { padding: 17px 24px 17px 0; border-bottom: 1px solid #dfe5e2; vertical-align: top; line-height: 1.45; } .fq22 td:first-child { width: 38%; font-weight: 500; } .fq22 td:nth-child(2) { width: 17%; font-weight: 700; white-space: nowrap; } .fq22 td:last-child { color: #56645e; font-size: 15px; }
.fq22 .y::before, .fq22 .n::before { content: ""; display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 9px; vertical-align: 1px; } .fq22 .y::before { background: #1f9d6c; } .fq22 .n::before { background: #a3aca8; }
.fq22 .fq-gr td { padding-top: 26px; border-bottom: 0; font: 500 12px/1 "JetBrains Mono"; letter-spacing: .08em; color: #127a5a; }`,
    html: `<div class="stage fq22">
  <div class="fq-hd"><div><p class="fqx-cap" style="color:#127a5a">Mehr Dental Clinic · Karachi</p><h2 style="margin-top:12px">Insurance, fees and cancellations</h2></div><p class="fq-up">UPDATED 1 NOV 2026<br><a>Full policy (PDF, 2 pages)</a></p></div>
  <table><caption class="fq-sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Clinic policies</caption>
    <thead><tr><th scope="col">QUESTION</th><th scope="col">ANSWER</th><th scope="col">WHEN IT CHANGES</th></tr></thead>
    <tbody>
      <tr class="fq-gr"><td colspan="3">INSURANCE</td></tr>
      <tr><td>Do you take Saya Health insurance?</td><td class="y">Covered</td><td>Consultations and X-rays. Implants need pre-approval, about 5 working days.</td></tr>
      <tr><td>Do you take Noor Takaful?</td><td class="y">Covered</td><td>Corporate panel plans only; bring your employer card.</td></tr>
      <tr class="fq-gr"><td colspan="3">FEES AND VISITS</td></tr>
      <tr><td>What does a first consultation cost?</td><td class="fqx-tn">Rs 3,000</td><td>Waived if you start treatment the same day.</td></tr>
      <tr><td>Is there a cancellation fee?</td><td class="fqx-tn">Rs 2,000</td><td>Only if you cancel less than 24 hours before.</td></tr>
      <tr><td>Do you see walk-ins?</td><td class="n">No</td><td>Dental emergencies: call 021 3587 4410, same-day slots.</td></tr>
      <tr><td>Can I pay in instalments?</td><td class="fqx-tn">3 months</td><td>Treatments over Rs 60,000, no interest, signed plan.</td></tr>
    </tbody></table>
</div>`,
  }),

  "eligibility-check": () => ({
    css: `.fq23 { background: #eaf1ec; color: #10251a; }
.fq23 .fq-hd { position: absolute; left: 250px; right: 250px; top: 70px; }
.fq23 h2 { font: 600 46px/1 "Bricolage Grotesque"; letter-spacing: -.04em; } .fq23 .fq-hd p { margin-top: 10px; font-size: 16px; color: #4f6357; }
.fq23 .fq-pn { position: absolute; left: 250px; right: 250px; top: 196px; background: #fff; border-radius: 24px; padding: 18px 34px 30px; }
.fq23 fieldset { border: 0; margin: 0; padding: 16px 0; border-bottom: 1px solid #e4ebe6; display: flex; justify-content: space-between; align-items: center; } .fq23 legend { float: left; font: 500 19px/1.3 "Instrument Sans"; }
.fq23 .fq-yn { display: flex; gap: 8px; } .fq23 .fq-yn span { width: 92px; height: 48px; display: grid; place-items: center; border-radius: 12px; border: 1.5px solid #c9d6cd; font-weight: 600; font-size: 15.5px; } .fq23 .fq-yn .on { background: #10251a; border-color: #10251a; color: #fff; }
.fq23 .fq-res { margin-top: 22px; border-left: 4px solid #1f9d6c; background: #f2f8f4; border-radius: 4px 14px 14px 4px; padding: 20px 24px; } .fq23 .fq-res h3 { font: 600 22px/1.2 "Instrument Sans"; } .fq23 .fq-res p { margin-top: 8px; font-size: 16px; line-height: 1.55; color: #3f5447; }
.fq23 .fq-more { position: absolute; left: 250px; right: 250px; top: 690px; font-size: 15.5px; color: #1f6b47; font-weight: 600; }`,
    html: `<div class="stage fq23">
  <div class="fq-hd"><p class="fqx-cap" style="color:#1f6b47">Qarz · personal loans</p><h2 style="margin-top:12px">Can I apply?</h2><p>Three questions, 20 seconds. We don't save your answers.</p></div>
  <div class="fq-pn">
    <fieldset><legend>Are you 21 or older?</legend><div class="fq-yn"><span class="on">Yes</span><span>No</span></div></fieldset>
    <fieldset><legend>Do you live in Lahore, Karachi or Islamabad?</legend><div class="fq-yn"><span class="on">Yes</span><span>No</span></div></fieldset>
    <fieldset><legend>Do you earn Rs 50,000 or more a month?</legend><div class="fq-yn"><span class="on">Yes</span><span>No</span></div></fieldset>
    <div class="fq-res" aria-live="polite"><h3>You can apply.</h3><p>Bring your CNIC and your last 3 months of bank statements. A decision takes 2 working days; applying doesn't affect your credit record.</p></div>
  </div>
  <p class="fq-more">The full rules, in writing (9 questions) ↓</p>
</div>`,
  }),
};
