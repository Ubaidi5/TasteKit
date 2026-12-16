// Shared chrome for the TasteKit preview pages (gallery, Brief Playground, Nav Lab, Hero Lab, Motion Stories Lab, Backgrounds Lab, Stats Lab, Gallery Lab, Features Lab, How It Works Lab, Team Lab, Pricing Lab, Testimonials Lab, FAQ Lab, Contact Lab, Footer Lab, Moments Lab): one type system, one palette,
// one top bar and one footer, so the pages read as one carefully made site.

export const FONTS_HREF = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";

export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export const SHELL_CSS = `
:root {
  --paper: #f1eee7; --paper-2: #e8e3d8; --paper-3: #ddd6c8; --ink: #15130f; --ink-2: #3b372f; --muted: #756e60;
  --rule: rgba(21, 19, 15, .14); --rule-strong: rgba(21, 19, 15, .32); --accent: #d24f29;
  --night: #121110; --night-2: #1d1b17; --night-rule: rgba(241, 238, 231, .14); --night-muted: #a59e8f;
  --serif: "Instrument Serif", "Iowan Old Style", Georgia, serif; --sans: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
  --mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;
  --gutter: clamp(20px, 4vw, 64px); --ease: cubic-bezier(.22, 1, .36, 1);
  color-scheme: light;
}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 72px; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 400 16px/1.55 var(--sans); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; overflow-x: clip; }
::selection { background: var(--accent); color: var(--paper); }
a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; }
button { font: inherit; color: inherit; }
:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 4px; border-radius: 2px; }
.mono { font-family: var(--mono); font-size: 11px; letter-spacing: .04em; text-transform: uppercase; font-feature-settings: "tnum"; }
.grain { position: fixed; inset: 0; z-index: 90; pointer-events: none; opacity: .05; mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.skip-link { position: fixed; top: 8px; left: 8px; z-index: 100; padding: 12px 18px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 14px; font-weight: 500; transform: translateY(-160%); transition: transform .25s var(--ease); }
.skip-link:focus { transform: none; }
.u { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .5s var(--ease); padding-bottom: 2px; }
.u:hover, .u:focus-visible, .u[aria-current="page"] { background-size: 100% 1px; }

/* top bar: one calm row (mark, where you are with previous/next, the labs button), and every lab one click away in a panel */
.bar { position: sticky; top: 0; z-index: 50; display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 16px;
  min-height: 64px; padding: 8px var(--gutter); background: color-mix(in srgb, var(--paper) 86%, transparent); backdrop-filter: blur(14px) saturate(1.2);
  border-bottom: 1px solid transparent; transition: border-color .4s var(--ease), background .3s; }
.bar.is-stuck, .bar.is-open { border-bottom-color: var(--rule); }
.bar.is-open { background: var(--paper); }
.mark { justify-self: start; display: inline-flex; align-items: baseline; gap: 10px; font: 400 27px/1 var(--serif); letter-spacing: -.01em; padding-block: 9px; }
.mark sup { font: 500 10px/1 var(--mono); letter-spacing: .06em; color: var(--muted); }
.here { display: flex; align-items: center; gap: 4px; min-width: 0; }
.here-step { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; font-size: 17px; color: var(--muted); transition: background .3s, color .3s; }
.here-step:hover, .here-step:focus-visible { background: var(--paper-2); color: var(--ink); }
.here-step[aria-disabled="true"] { opacity: .3; pointer-events: none; }
.here-now { display: inline-flex; align-items: baseline; gap: 10px; padding: 0 6px; white-space: nowrap; }
.here-now span { font: 500 10px/1 var(--mono); color: var(--muted); letter-spacing: .04em; }
.here-now b { font: 400 22px/1 var(--serif); letter-spacing: -.005em; }
.here-now i { font: 500 10px/1 var(--mono); color: var(--muted); font-style: normal; letter-spacing: .04em; }
.bar-end { justify-self: end; display: flex; gap: 8px 20px; align-items: center; }
.bar-end > a { font-size: 14px; font-weight: 500; padding-block: 12px; }
.try { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 14px; font-weight: 500; white-space: nowrap; transition: background .3s var(--ease); }
.try i { font-style: normal; transition: transform .4s var(--ease); }
.try:hover, .try:focus-visible { background: var(--accent); }
.try:hover i { transform: translateX(3px); }
.try[aria-current="page"] { background: transparent; color: var(--ink); box-shadow: inset 0 0 0 1px var(--accent); }
.labs-btn { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 16px 0 18px; border: 1px solid var(--rule-strong); border-radius: 999px; background: transparent; cursor: pointer; font-size: 14px; font-weight: 500; transition: background .3s, color .3s, border-color .3s; }
.labs-btn span { font: 500 10px/1 var(--mono); color: var(--muted); }
.labs-btn svg { width: 12px; height: 12px; transition: transform .45s var(--ease); }
.labs-btn:hover { border-color: var(--ink); }
.bar.is-open .labs-btn { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.bar.is-open .labs-btn span { color: var(--paper-3); }
.bar.is-open .labs-btn svg { transform: rotate(45deg); }
.labs-panel { position: absolute; left: 0; right: 0; top: 100%; background: var(--paper); border-bottom: 1px solid var(--rule); box-shadow: 0 30px 60px -30px rgba(21, 19, 15, .35);
  padding: 28px var(--gutter) 34px; max-height: calc(100dvh - 64px); overflow-y: auto; overscroll-behavior: contain; }
.labs-panel[hidden] { display: none; }
.bar.is-open .labs-panel { animation: labs-in .45s var(--ease); }
@keyframes labs-in { from { opacity: 0; transform: translateY(-8px); } }
.labs-in { display: grid; grid-template-columns: 200px repeat(4, minmax(0, 1fr)); gap: 0 clamp(20px, 2.6vw, 44px); }
.labs-intro { display: flex; flex-direction: column; gap: 14px; }
.labs-intro p { margin: 0; color: var(--muted); font-size: 14px; max-width: 24ch; }
.labs-intro a { font-size: 14px; font-weight: 500; padding-block: 6px; align-self: start; }
.labs-intro a[aria-current="page"] { color: var(--accent); }
.labs-intro a.labs-try { font-family: var(--serif); font-size: 24px; font-weight: 400; line-height: 1.05; padding: 8px 0 10px; }
.labs-intro a.labs-try small { display: block; font: 400 10.5px/1.3 var(--mono); color: var(--muted); letter-spacing: .02em; margin-top: 4px; }
.labs-g h3 { margin: 0 0 8px; padding-bottom: 10px; border-bottom: 1px solid var(--rule); font: 400 21px/1.1 var(--serif); }
.labs-g h3 em { color: var(--muted); }
.labs-g a { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; align-items: baseline; padding: 9px 0; min-height: 44px; }
.labs-g a span { font: 500 10px/1 var(--mono); color: var(--muted); grid-row: span 2; padding-top: 3px; }
.labs-g a b { font-weight: 500; font-size: 15px; transition: transform .4s var(--ease); }
.labs-g a small { font: 400 10.5px/1.2 var(--mono); color: var(--muted); letter-spacing: .02em; }
.labs-g a:hover b, .labs-g a:focus-visible b { transform: translateX(5px); }
.labs-g a[aria-current="page"] b { color: var(--accent); }
.labs-g a[aria-current="page"] small::after { content: " · you are here"; color: var(--accent); }
.labs-scrim { position: fixed; inset: 0; z-index: 49; background: rgba(21, 19, 15, .28); opacity: 0; pointer-events: none; transition: opacity .35s var(--ease); }
.bar.is-open + .labs-scrim { opacity: 1; pointer-events: auto; }
@media (max-width: 1100px) { .labs-in { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 32px; } .labs-intro { grid-column: 1 / -1; flex-direction: row; flex-wrap: wrap; align-items: baseline; gap: 4px 20px; } .labs-intro p { max-width: none; flex-basis: 100%; } }
@media (max-width: 860px) {
  .bar { grid-template-columns: minmax(0, 1fr) auto; }
  .here { display: none; }
  .bar-end > a:not(.try) { display: none; }
  .bar-end { gap: 8px; }
  .labs-panel { height: calc(100dvh - 64px); padding-bottom: 48px; }
  .labs-in { grid-template-columns: minmax(0, 1fr); }
  .labs-intro > a { display: none; }
  .labs-intro a.labs-all, .labs-intro a.labs-try { display: block; }
}
@media (max-width: 430px) { .mark sup { display: none; } .try { padding: 0 14px; } .labs-btn { padding: 0 14px; } .labs-btn span { display: none; } }
@media (max-width: 340px) { .try i { display: none; } }

/* reveal */
.rv { opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity 1s var(--ease), transform 1.1s var(--ease); transition-delay: var(--d, 0s); }
.rv.in { opacity: 1; transform: none; }
.rv-clip { clip-path: inset(12% 0 0 0 round 12px); transition: clip-path 1.3s var(--ease); transition-delay: var(--d, 0s); }
.rv-clip.in { clip-path: inset(0 0 0 0 round 12px); }
@media (prefers-reduced-motion: reduce) { .rv, .rv-clip { opacity: 1; transform: none; clip-path: none; transition: none; } }

/* footer: the labs read top to bottom as one page, with the page drawn beside them */
.foot { background: var(--night); color: var(--paper); padding: clamp(64px, 9vw, 128px) var(--gutter) 0; overflow: hidden; }
.foot-top { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: clamp(28px, 3vw, 48px) 24px; padding-bottom: clamp(48px, 5vw, 80px); }
.foot-intro { grid-column: 1 / span 4; display: flex; flex-direction: column; gap: 28px; }
.foot-lede { font: 400 clamp(32px, 3.4vw, 52px)/1.04 var(--serif); letter-spacing: -.012em; margin: 0; max-width: 13ch; }
.foot-lede em { color: var(--night-muted); }
.foot-sub { margin: 0; max-width: 36ch; color: var(--night-muted); font-size: 15px; }
.foot-sub b { color: var(--paper); font-weight: 500; }
.foot-cmd { display: grid; gap: 10px; max-width: 520px; }
.foot-cmd .mono { color: var(--night-muted); }
.foot-cmd-alt { margin: 0; color: var(--night-muted); font-size: 13px; line-height: 1.5; }
.foot-cmd-alt code { font: 400 12px/1.4 var(--mono); color: var(--paper); overflow-wrap: anywhere; }
.foot-cmd div { display: flex; align-items: center; gap: 8px; border: 1px solid var(--night-rule); border-radius: 10px; background: var(--night-2); padding: 6px 6px 6px 14px; min-width: 0; }
.foot-cmd div code { flex: 1; min-width: 0; font: 400 12.5px/1.5 var(--mono); white-space: normal; overflow-wrap: anywhere; padding-block: 8px; }
.foot-cmd button { flex: none; min-height: 36px; padding: 0 12px; border: 0; border-radius: 7px; background: var(--paper); color: var(--night); font: 500 11px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; cursor: pointer; }
.foot-links { display: flex; flex-wrap: wrap; gap: 4px 22px; }
.foot-links a { padding-block: 11px; font-size: 15px; }
.foot-hire { margin: 0; color: var(--night-muted); font-size: 14px; line-height: 1.6; }
.foot-hire a { color: var(--paper); display: inline-block; padding-block: 8px; margin-right: 18px; }
.foot-map { grid-column: 6 / -1; display: grid; grid-template-columns: 92px minmax(0, 1fr); gap: 0 clamp(24px, 3vw, 48px); }
.foot-map > .mono { grid-column: 1 / -1; color: var(--night-muted); display: flex; justify-content: space-between; gap: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--night-rule); }
.foot-page { margin-top: 26px; align-self: start; position: sticky; top: 120px; display: grid; gap: 4px; padding: 10px 8px; border: 1px solid var(--night-rule); border-radius: 12px; }
.foot-page i { display: block; height: var(--h); border-radius: 3px; background: rgba(241, 238, 231, .13); transition: background .35s var(--ease), transform .35s var(--ease); }
.foot-page i.on { background: rgba(241, 238, 231, .42); }
.foot-groups { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 clamp(24px, 3vw, 48px); }
.foot-g { padding-top: 26px; }
.foot-g + .foot-g { padding-top: 40px; }
.foot-g h3 { margin: 0 0 6px; font: 400 22px/1.1 var(--serif); }
.foot-g h3 em { color: var(--night-muted); }
.foot-g a { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 10px; min-height: 44px; padding-block: 11px; border-bottom: 1px solid var(--night-rule); }
.foot-g a span:first-child { font: 500 10px/1 var(--mono); color: var(--night-muted); }
.foot-g a b { font-weight: 500; font-size: 15.5px; transition: transform .45s var(--ease), color .3s; }
.foot-g a small { font: 400 11px/1 var(--mono); color: var(--night-muted); letter-spacing: .02em; }
.foot-g a:hover b, .foot-g a:focus-visible b { transform: translateX(6px); color: #fff; }
.foot-g a[aria-current="page"] b { color: var(--accent); }
.foot-g a[aria-current="page"] small::after { content: " · here"; color: var(--accent); }
.foot-word { font: 400 clamp(110px, 27vw, 430px)/.72 var(--serif); letter-spacing: -.045em; margin: 0; padding-top: .12em; white-space: nowrap; transform: translateY(.1em); border-top: 1px solid var(--night-rule); }
.foot-meta { display: flex; justify-content: space-between; gap: 10px 24px; padding: 22px 0 26px; color: var(--night-muted); border-top: 1px solid var(--night-rule); position: relative; z-index: 1; background: var(--night); flex-wrap: wrap; }
@media (max-width: 1180px) { .foot-intro { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: end; } .foot-map { grid-column: 1 / -1; } }
@media (max-width: 760px) {
  .foot-intro { display: flex; align-items: stretch; }
  .foot-cmd div code { white-space: normal; overflow-wrap: anywhere; }
  .foot-cmd button { min-height: 44px; padding: 0 14px; }
  .foot-map { grid-template-columns: minmax(0, 1fr); }
  .foot-page { display: none; }
  .foot-groups { grid-template-columns: minmax(0, 1fr); }
}
`;

export const bar = (active, base = ".") => {
  const all = LABS.flatMap((g) => g.labs);
  const i = all.findIndex((l) => l.key === active);
  const cur = all[i], prev = all[i - 1], next = all[i + 1];
  const step = (l, dir) => l ? `<a class="here-step" href="${base}/${l.href}/index.html" aria-label="${dir === "prev" ? "Previous" : "Next"}: ${l.name}" title="${l.name}">${dir === "prev" ? "←" : "→"}</a>`
    : dir === "prev" ? `<a class="here-step" href="${base}/index.html#work" aria-label="Previous: all work" title="All work">←</a>` : `<span class="here-step" aria-disabled="true" aria-hidden="true">→</span>`;
  const toFirst = `<a class="here-step" href="${base}/${all[0].href}/index.html" aria-label="Next: ${all[0].name}" title="${all[0].name}">→</a>`;
  const here = cur ? `<div class="here">${step(prev, "prev")}<p class="here-now" aria-label="You are on ${cur.name}"><b>${cur.name.replace(/ Lab$/, "")}</b><i>LAB</i></p>${step(next, "next")}</div>`
    : active === "playground" ? `<div class="here"><a class="here-step" href="${base}/index.html" aria-label="Previous: all work" title="All work">←</a><p class="here-now" aria-label="You are on the Brief Playground"><b>Playground</b><i>LIVE</i></p>${toFirst}</div>`
    : active === "compare" ? `<div class="here"><a class="here-step" href="${base}/index.html" aria-label="Previous: all work" title="All work">←</a><p class="here-now" aria-label="You are on With or without"><b>With or without</b></p>${toFirst}</div>`
    : `<div class="here"><p class="here-now"><b>All work</b></p>${toFirst}</div>`;
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="bar" id="bar">
  <a class="mark" href="${base}/index.html" aria-label="TasteKit, all work">TasteKit<sup>INDEX</sup></a>
  ${here}
  <div class="bar-end"><a class="u" href="https://github.com/Ubaidi5/TasteKit" rel="noopener">Source&nbsp;↗</a><a class="try" href="${base}/playground/index.html"${active === "playground" ? ' aria-current="page"' : ""}>Try a brief <i aria-hidden="true">→</i></a><button class="labs-btn" type="button" aria-expanded="false" aria-controls="labs-panel" data-labs>All labs <span>${all.length}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.4" fill="none"/></svg></button></div>
  <nav class="labs-panel" id="labs-panel" aria-label="All labs, in page order" hidden>
    <div class="labs-in">
      <div class="labs-intro"><a class="labs-try u" href="${base}/playground/index.html"${active === "playground" ? ' aria-current="page"' : ""}>Try a brief →<small>Type one line, see every pick live</small></a><p>Every section of a page, each a catalog of recipes with a desktop and a phone plan. In page order.</p><a class="u labs-all"${active === "work" ? ' aria-current="page"' : ""} href="${base}/index.html#work">All work →</a><a class="u" href="https://github.com/Ubaidi5/TasteKit" rel="noopener">Source on GitHub ↗</a></div>
      ${LABS.map((g) => `<div class="labs-g"><h3>${g.groups[0]} <em>${g.groups[1]}</em></h3>${g.labs.map((l) => `<a href="${base}/${l.href}/index.html"${l.key === active ? ' aria-current="page"' : ""}><b>${l.name}</b><small>${l.count}</small></a>`).join("")}</div>`).join("\n      ")}
    </div>
  </nav>
</header>
<div class="labs-scrim" data-labs-close aria-hidden="true"></div>`;
};

// Every lab in page order, grouped by where its section sits on a page. `h` is the height of its block in the drawn page.
export const LABS = [
  { group: "Top of the page", groups: ["Top of", "the page"], labs: [
    { key: "nav", n: "02", name: "Nav Lab", href: "nav-lab", count: "23 headers", h: 6 },
    { key: "heroes", n: "03", name: "Hero Lab", href: "hero-lab", count: "29 heroes", h: 30 },
    { key: "stories", n: "04", name: "Motion Stories Lab", href: "motion-stories-lab", count: "21 stories", h: 24 },
    { key: "backgrounds", n: "05", name: "Backgrounds Lab", href: "backgrounds-lab", count: "24 surfaces", h: 0 } ] },
  { group: "What it is", groups: ["What", "it is"], labs: [
    { key: "stats", n: "06", name: "Stats Lab", href: "stats-lab", count: "24 recipes", h: 9 },
    { key: "gallery", n: "07", name: "Gallery Lab", href: "gallery-lab", count: "23 recipes", h: 20 },
    { key: "features", n: "08", name: "Features Lab", href: "features-lab", count: "20 recipes", h: 22 },
    { key: "process", n: "09", name: "How It Works Lab", href: "how-it-works-lab", count: "23 recipes", h: 14 } ] },
  { group: "Why trust it", groups: ["Why", "trust it"], labs: [
    { key: "team", n: "10", name: "Team Lab", href: "team-lab", count: "23 recipes", h: 14 },
    { key: "pricing", n: "11", name: "Pricing Lab", href: "pricing-lab", count: "24 recipes", h: 18 },
    { key: "testimonials", n: "12", name: "Testimonials Lab", href: "testimonials-lab", count: "23 recipes", h: 14 } ] },
  { group: "Close the page", groups: ["Close", "the page"], labs: [
    { key: "faq", n: "13", name: "FAQ Lab", href: "faq-lab", count: "23 recipes", h: 12 },
    { key: "contact", n: "14", name: "Contact Lab", href: "contact-lab", count: "23 recipes", h: 14 },
    { key: "footers", n: "15", name: "Footer Lab", href: "footer-lab", count: "16 footers", h: 12 },
    { key: "moments", n: "16", name: "Moments Lab", href: "moments-lab", count: "8 moments", h: 0 } ] },
];
const ALL_LABS = LABS.flatMap((g) => g.labs);

export const foot = (base = ".", active = "") => `<footer class="foot">
  <div class="foot-top">
    <div class="foot-intro">
      <p class="foot-lede">One line of brief in, <em>a designed site out.</em></p>
      <div>
        <p class="foot-sub"><b>${ALL_LABS.length} labs, read top to bottom, make one whole page.</b> Each section is a catalog of recipes with a desktop layout and a phone plan, picked for the brief.</p>
      </div>
      <div class="foot-cmd"><span class="mono">Add it to Claude Code · nothing to install</span><div><code data-cmd>claude mcp add --transport http tastekit https://mcp.karachisol.com/tastekit</code><button type="button" data-foot-copy aria-label="Copy the install command">Copy</button></div><p class="foot-cmd-alt">Other clients: add <code>https://mcp.karachisol.com/tastekit</code> as a custom connector. Prefer it local? <code>npx -y tastekit-mcp@latest</code></p></div>
      <div class="foot-links"><a class="u" href="${base}/playground/index.html"${active === "playground" ? ' aria-current="page"' : ""}>Try a brief</a><a class="u" href="${base}/index.html#work">All work</a><a class="u" href="${base}/compare/index.html"${active === "compare" ? ' aria-current="page"' : ""}>With or without</a><a class="u" href="https://github.com/Ubaidi5/TasteKit" rel="noopener">Source on GitHub&nbsp;↗</a></div>
      <p class="foot-hire">TasteKit is free. Want the site built for you?<br><a class="u" href="https://karachisol.com/contact?topic=project">Hire KarachiSol&nbsp;↗</a> <a class="u" href="https://karachisol.com/contact?topic=tastekit">Send feedback&nbsp;↗</a></p>
    </div>
    <nav class="foot-map" aria-label="All labs, in page order">
      <p class="mono"><span>The labs, in page order</span><span>${ALL_LABS.length} labs</span></p>
      <div class="foot-page" aria-hidden="true">${ALL_LABS.filter((l) => l.h).map((l) => `<i data-k="${l.key}" style="--h:${l.h * 2}px"${l.key === active ? ' class="on"' : ""}></i>`).join("")}</div>
      <div class="foot-groups">${[LABS.slice(0, 2), LABS.slice(2)].map((col) => `<div>${col.map((g) => `
        <div class="foot-g"><h3>${g.groups[0]} <em>${g.groups[1]}</em></h3>${g.labs.map((l) => `<a href="${base}/${l.href}/index.html" data-k="${l.key}"${l.key === active ? ' aria-current="page"' : ""}><b>${l.name}</b><small>${l.count}</small></a>`).join("")}</div>`).join("")}</div>`).join("")}
      </div>
    </nav>
  </div>
  <p class="foot-word" aria-hidden="true">TasteKit</p>
  <div class="foot-meta mono"><span>© ${new Date().getFullYear()} TasteKit by <a class="u" href="https://karachisol.com/products/tastekit">KarachiSol</a></span><span>26 niche studies · 82 measured sites · 30 templates</span><span>Every preview is the live page</span><span>Set in Instrument Serif &amp; Sans</span></div>
</footer>`;

export const SHELL_JS = `
(() => {
  const bar = document.getElementById('bar');
  const onScroll = () => bar && bar.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const btn = document.querySelector('[data-labs]'), panel = document.getElementById('labs-panel');
  if (btn && panel && bar) {
    const set = (open, focusBack) => {
      btn.setAttribute('aria-expanded', String(open)); panel.hidden = !open; bar.classList.toggle('is-open', open);
      document.documentElement.style.overflow = open && matchMedia('(max-width: 860px)').matches ? 'hidden' : '';
      if (open) { const cur = panel.querySelector('[aria-current="page"]') || panel.querySelector('a'); cur && cur.focus({ preventScroll: true }); }
      else if (focusBack) btn.focus();
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    document.querySelectorAll('[data-labs-close]').forEach((x) => x.addEventListener('click', () => set(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) set(false, true); });
    bar.addEventListener('focusout', (e) => { if (!panel.hidden && e.relatedTarget && !bar.contains(e.relatedTarget)) set(false); });
  }
  const clock = document.querySelector('[data-clock]');
  if (clock) { const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { clock.textContent = 'LHR ' + f.format(new Date()); }; tick(); setInterval(tick, 1000); }
  const page = document.querySelector('.foot-page');
  if (page) document.querySelectorAll('.foot-g a[data-k]').forEach((a) => {
    const block = page.querySelector('[data-k="' + a.dataset.k + '"]'); if (!block) return;
    const on = () => block.style.background = 'var(--accent)', off = () => block.style.background = '';
    a.addEventListener('pointerenter', on); a.addEventListener('pointerleave', off); a.addEventListener('focus', on); a.addEventListener('blur', off);
  });
  const copy = document.querySelector('.foot [data-foot-copy]'), cmd = document.querySelector('.foot [data-cmd]');
  if (copy && cmd) copy.addEventListener('click', () => {
    const done = (t) => { copy.textContent = t; setTimeout(() => { copy.textContent = 'Copy'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(cmd.textContent).then(() => done('Copied'), () => done('Select it'));
    else done('Select it');
  });
  const filt = document.querySelector('.hl-filter, .bk-bar');
  if (filt) {
    const stick = () => document.documentElement.style.setProperty('--hl-stick', (getComputedStyle(filt).position === 'sticky' ? filt.offsetHeight + 16 : 16) + 'px');
    stick(); addEventListener('resize', stick);
    const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) addEventListener('load', () => t.scrollIntoView(), { once: true });
  }
  const els = document.querySelectorAll('.rv, .rv-clip');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
})();`;
