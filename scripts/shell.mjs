// Shared chrome for the TasteKit showroom pages (the home page, built by showroom/ with Astro; the comparison; Nav Lab, Hero Lab, Motion Stories Lab, Backgrounds Lab, Stats Lab, Gallery Lab, Features Lab, How It Works Lab, Team Lab, Pricing Lab, Testimonials Lab, FAQ Lab, Contact Lab, Footer Lab, Moments Lab): one type system, one palette,
// one top bar and one footer, so the pages read as one carefully made site.

export const FONTS_HREF = "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter+Tight:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap";

export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// The KarachiSol look, as TasteKit decided it for its own showroom (decide_design with the KarachiSol brand: Newsreader,
// Inter Tight and Geist Mono; canvas #ececee, ink #15171c, cobalt #2346e0 for what you can press, sol #f26a2e for the
// mark's sun only). The variable names stay, so every lab's own CSS follows.
export const SHELL_CSS = `
:root {
  --paper: #ececee; --paper-2: #e1e1e5; --paper-3: #d3d3d9; --surface: #f6f6f8; --ink: #15171c; --ink-2: #3f434c; --muted: #5d616b;
  --rule: rgba(21, 23, 28, .13); --rule-strong: rgba(21, 23, 28, .3); --accent: #2346e0; --sol: #f26a2e;
  --night: #15171c; --night-2: #20232a; --night-rule: rgba(236, 236, 238, .14); --night-muted: #a4a8b1;
  --serif: "Newsreader", "Iowan Old Style", Georgia, serif; --sans: "Inter Tight", ui-sans-serif, system-ui, sans-serif;
  --mono: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace;
  --gutter: clamp(20px, 4vw, 64px); --ease: cubic-bezier(.22, 1, .36, 1);
  color-scheme: light;
}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 80px; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 400 16px/1.55 var(--sans); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; overflow-x: clip; }
::selection { background: var(--accent); color: #fff; }
a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; }
button { font: inherit; color: inherit; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 4px; }
.mono { font-family: var(--mono); font-size: 11px; letter-spacing: .04em; text-transform: uppercase; font-feature-settings: "tnum"; }
.grain { display: none; }
.skip-link { position: fixed; top: 8px; left: 8px; z-index: 100; padding: 12px 18px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 14px; font-weight: 500; transform: translateY(-160%); transition: transform .25s var(--ease); }
.skip-link:focus { transform: none; }
.u { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .5s var(--ease); padding-bottom: 2px; }
.u:hover, .u:focus-visible, .u[aria-current="page"] { background-size: 100% 1px; }

/* top bar: the mark, five plain links (Sites, Labs, Compare, Install, GitHub) and one button that says what to do.
   Labs opens every lab in a panel; on phones one Menu button opens the same panel with the links on top. */
.bar { position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 12px 28px;
  min-height: 68px; padding: 10px var(--gutter); background: color-mix(in srgb, var(--paper) 88%, transparent); backdrop-filter: blur(14px) saturate(1.2);
  border-bottom: 1px solid transparent; transition: border-color .4s var(--ease), background .3s; }
.bar.is-stuck, .bar.is-open { border-bottom-color: var(--rule); }
.bar.is-open { background: var(--paper); }
.mark { display: inline-flex; align-items: center; gap: 10px; padding-block: 8px; margin-right: auto; white-space: nowrap; }
.mark .sun { width: 14px; height: 14px; border-radius: 50%; background: var(--sol); box-shadow: 0 0 0 4px color-mix(in srgb, var(--sol) 18%, transparent); flex: none; }
.mark b { font: 500 24px/1 var(--serif); letter-spacing: -.015em; }
.mark small { font: 500 11px/1 var(--mono); color: var(--muted); letter-spacing: .03em; text-transform: uppercase; }
.bar-nav { display: flex; align-items: center; gap: 4px; }
.bar-nav > a, .bar-nav > button { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; font-size: 15px; font-weight: 500; color: var(--ink-2); cursor: pointer; transition: background .25s, color .25s; }
.bar-nav > a:hover, .bar-nav > button:hover { background: var(--paper-2); color: var(--ink); }
.bar-nav > a[aria-current="page"], .bar-nav > button.is-here { color: var(--ink); box-shadow: inset 0 -2px 0 var(--accent); border-radius: 0; }
.bar-nav button span { font: 500 10.5px/1 var(--mono); color: var(--muted); padding: 4px 6px; border-radius: 6px; background: var(--paper-2); }
.bar-nav button svg, .menu-btn svg { width: 10px; height: 10px; transition: transform .4s var(--ease); }
.bar.is-open .bar-nav button[aria-expanded="true"] { background: var(--ink); color: var(--paper); border-radius: 999px; box-shadow: none; }
.bar.is-open .bar-nav button[aria-expanded="true"] span { background: rgba(255, 255, 255, .14); color: var(--paper); }
.bar.is-open [aria-expanded="true"] svg { transform: rotate(180deg); }
.try { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--accent); color: #fff; font-size: 14.5px; font-weight: 500; white-space: nowrap; transition: background .3s var(--ease); }
.try i { font-style: normal; transition: transform .4s var(--ease); }
.try:hover, .try:focus-visible { background: var(--ink); }
.try:hover i { transform: translateY(2px); }
.menu-btn { display: none; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border: 1px solid var(--rule-strong); border-radius: 999px; background: transparent; font-size: 14.5px; font-weight: 500; cursor: pointer; }
.bar.is-open .menu-btn { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.labs-panel { position: absolute; left: 0; right: 0; top: 100%; background: var(--paper); border-bottom: 1px solid var(--rule); box-shadow: 0 30px 60px -30px rgba(21, 23, 28, .35);
  padding: 28px var(--gutter) 34px; max-height: calc(100dvh - 68px); overflow-y: auto; overscroll-behavior: contain; }
.labs-panel[hidden] { display: none; }
.bar.is-open .labs-panel { animation: labs-in .45s var(--ease); }
@keyframes labs-in { from { opacity: 0; transform: translateY(-8px); } }
.panel-main { display: none; }
.labs-in { display: grid; grid-template-columns: 220px repeat(4, minmax(0, 1fr)); gap: 0 clamp(20px, 2.6vw, 44px); }
.labs-intro { display: flex; flex-direction: column; gap: 12px; }
.labs-intro p { margin: 0; color: var(--muted); font-size: 14px; max-width: 26ch; }
.labs-intro p b { color: var(--ink); font-weight: 500; }
.labs-g h3 { margin: 0 0 8px; padding-bottom: 10px; border-bottom: 1px solid var(--rule); font: 500 11px/1.2 var(--mono); letter-spacing: .04em; text-transform: uppercase; color: var(--muted); }
.labs-g a { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; align-items: baseline; padding: 9px 0; min-height: 44px; }
.labs-g a b { font-weight: 500; font-size: 15px; transition: transform .4s var(--ease); }
.labs-g a small { font: 400 10.5px/1.2 var(--mono); color: var(--muted); letter-spacing: .02em; }
.labs-g a:hover b, .labs-g a:focus-visible b { transform: translateX(5px); }
.labs-g a[aria-current="page"] b { color: var(--accent); }
.labs-g a[aria-current="page"] small::after { content: " · you are here"; color: var(--accent); }
.labs-scrim { position: fixed; inset: 0; z-index: 49; background: rgba(21, 23, 28, .28); opacity: 0; pointer-events: none; transition: opacity .35s var(--ease); }
.bar.is-open + .labs-scrim { opacity: 1; pointer-events: auto; }
@media (max-width: 1180px) { .labs-in { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 32px; } .labs-intro { grid-column: 1 / -1; } .labs-intro p { max-width: none; } }
@media (max-width: 1023px) { .mark { display: grid; grid-template-columns: auto auto; align-items: center; column-gap: 10px; row-gap: 4px; } .mark .sun { grid-row: 1 / span 2; } .mark b { font-size: 22px; } .mark small { font-size: 9.5px; } .bar-nav > a, .bar-nav > button { padding: 0 10px; } }
@media (max-width: 860px) {
  .bar-nav { display: none; }
  .menu-btn { display: inline-flex; }
  .bar { gap: 10px; }
  .labs-panel { height: calc(100dvh - 68px); padding-bottom: 48px; }
  .panel-main { display: grid; gap: 0; margin-bottom: 28px; border-top: 1px solid var(--rule); }
  .panel-main a { display: flex; justify-content: space-between; align-items: center; min-height: 56px; border-bottom: 1px solid var(--rule); font: 400 26px/1 var(--serif); }
  .panel-main a[aria-current="page"] { color: var(--accent); }
  .panel-main a span { font: 500 11px/1 var(--mono); color: var(--muted); }
  .labs-in { grid-template-columns: minmax(0, 1fr); }
}
.try-s { display: none; }
@media (max-width: 420px) { .try { padding: 0 14px; font-size: 14px; } .try .long { display: none; } .menu-btn { padding: 0 14px; } }
@media (max-width: 374px) { .bar { gap: 8px; } .try-l { display: none; } .try-s { display: inline; } .try, .menu-btn { padding: 0 12px; } }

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
.foot-lede { font: 400 clamp(30px, 3vw, 46px)/1.06 var(--serif); letter-spacing: -.012em; margin: 0; max-width: 16ch; }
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
.foot-g h3 { margin: 0 0 6px; font: 500 11px/1.2 var(--mono); letter-spacing: .04em; text-transform: uppercase; color: var(--night-muted); }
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

const GITHUB = "https://github.com/Ubaidi5/TasteKit";
const chev = `<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`;

/** The top bar. `active` is "work" (the home page), "compare", or a lab's key ("heroes", "nav"…). */
export const bar = (active, base = ".") => {
  const all = LABS.flatMap((g) => g.labs);
  const cur = all.find((l) => l.key === active);
  const here = (k) => (k === active ? ' aria-current="page"' : "");
  const main = [
    { k: "work", label: "Sites", href: `${base}/index.html#work`, note: "17 built from one line" },
    { k: "compare", label: "Compare", href: `${base}/compare/index.html`, note: "with or without, blind" },
    { k: "install", label: "Install", href: `${base}/index.html#install`, note: "10 AI tools" },
  ];
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="bar" id="bar">
  <a class="mark" href="${base}/index.html" aria-label="TasteKit by KarachiSol, home"><span class="sun" aria-hidden="true"></span><b>TasteKit</b><small>by KarachiSol</small></a>
  <nav class="bar-nav" aria-label="Main">
    <a href="${main[0].href}"${here("work")}>Sites</a>
    <button type="button" class="${cur ? "is-here" : ""}" aria-expanded="false" aria-controls="labs-panel" data-labs>Labs <span>${cur ? esc(cur.name.replace(/ Lab$/, "")) : all.length}</span>${chev}</button>
    <a href="${main[1].href}"${here("compare")}>Compare</a>
    <a href="${GITHUB}" rel="noopener">GitHub&nbsp;↗</a>
  </nav>
  <a class="try" href="${base}/index.html#install"><span class="try-l">Add to <span class="long">your </span>AI tool</span><span class="try-s">Install</span><i aria-hidden="true">↓</i></a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="labs-panel" data-labs>Menu ${chev}</button>
  <nav class="labs-panel" id="labs-panel" aria-label="Every page" hidden>
    <div class="panel-main">${main.map((m) => `<a href="${m.href}"${here(m.k)}>${m.label}<span>${m.note}</span></a>`).join("")}<a href="${GITHUB}" rel="noopener">GitHub ↗<span>source</span></a></div>
    <div class="labs-in">
      <div class="labs-intro"><p><b>${all.length} labs, one per part of a page.</b> Each is a catalog of section recipes, drawn at desktop and phone size, with the code your AI builds from. In page order.</p></div>
      ${LABS.map((g) => `<div class="labs-g"><h3>${g.group}</h3>${g.labs.map((l) => `<a href="${base}/${l.href}/index.html"${l.key === active ? ' aria-current="page"' : ""}><b>${l.name}</b><small>${l.count}</small></a>`).join("")}</div>`).join("\n      ")}
    </div>
  </nav>
</header>
<div class="labs-scrim" data-labs-close aria-hidden="true"></div>`;
};

// Every lab in page order, grouped by where its section sits on a page. `h` is the height of its block in the drawn page.
export const LABS = [
  { group: "Top of the page", labs: [
    { key: "nav", n: "02", name: "Nav Lab", href: "nav-lab", count: "23 headers", h: 6 },
    { key: "heroes", n: "03", name: "Hero Lab", href: "hero-lab", count: "29 heroes", h: 30 },
    { key: "stories", n: "04", name: "Motion Stories Lab", href: "motion-stories-lab", count: "21 stories", h: 24 },
    { key: "backgrounds", n: "05", name: "Backgrounds Lab", href: "backgrounds-lab", count: "24 surfaces", h: 0 } ] },
  { group: "What it is", labs: [
    { key: "stats", n: "06", name: "Stats Lab", href: "stats-lab", count: "24 recipes", h: 9 },
    { key: "gallery", n: "07", name: "Gallery Lab", href: "gallery-lab", count: "23 recipes", h: 20 },
    { key: "features", n: "08", name: "Features Lab", href: "features-lab", count: "20 recipes", h: 22 },
    { key: "process", n: "09", name: "How It Works Lab", href: "how-it-works-lab", count: "23 recipes", h: 14 } ] },
  { group: "Why trust it", labs: [
    { key: "team", n: "10", name: "Team Lab", href: "team-lab", count: "23 recipes", h: 14 },
    { key: "pricing", n: "11", name: "Pricing Lab", href: "pricing-lab", count: "24 recipes", h: 18 },
    { key: "testimonials", n: "12", name: "Testimonials Lab", href: "testimonials-lab", count: "23 recipes", h: 14 } ] },
  { group: "Close the page", labs: [
    { key: "faq", n: "13", name: "FAQ Lab", href: "faq-lab", count: "23 recipes", h: 12 },
    { key: "contact", n: "14", name: "Contact Lab", href: "contact-lab", count: "23 recipes", h: 14 },
    { key: "footers", n: "15", name: "Footer Lab", href: "footer-lab", count: "16 footers", h: 12 },
    { key: "moments", n: "16", name: "Moments Lab", href: "moments-lab", count: "8 moments", h: 0 } ] },
];
const ALL_LABS = LABS.flatMap((g) => g.labs);

export const foot = (base = ".", active = "") => `<footer class="foot">
  <div class="foot-top">
    <div class="foot-intro">
      <p class="foot-lede">A designer's judgement, inside the AI you already use.</p>
      <div>
        <p class="foot-sub"><b>${ALL_LABS.length} labs, read top to bottom, make one whole page.</b> Each section is a catalog of recipes with a desktop layout and a phone plan, picked for the brief.</p>
      </div>
      <div class="foot-cmd"><span class="mono">Add it to Claude Code · nothing to install</span><div><code data-cmd>claude mcp add --transport http tastekit https://mcp.karachisol.com/tastekit</code><button type="button" data-foot-copy aria-label="Copy the Claude Code install command">Copy command</button></div><p class="foot-cmd-alt">Other clients: add <code>https://mcp.karachisol.com/tastekit</code> as a custom connector. Prefer it local? <code>npx -y tastekit-mcp@latest</code></p></div>
      <div class="foot-links"><a class="u" href="${base}/index.html#work">All sites</a><a class="u" href="${base}/index.html#install">Install</a><a class="u" href="${base}/compare/index.html"${active === "compare" ? ' aria-current="page"' : ""}>With or without</a><a class="u" href="${GITHUB}" rel="noopener">Source on GitHub&nbsp;↗</a></div>
      <p class="foot-hire">TasteKit is free. Want the site built for you?<br><a class="u" href="https://karachisol.com/contact?topic=project">Hire KarachiSol&nbsp;↗</a> <a class="u" href="https://karachisol.com/contact?topic=tastekit">Send feedback&nbsp;↗</a></p>
    </div>
    <nav class="foot-map" aria-label="All labs, in page order">
      <p class="mono"><span>The labs, in page order</span><span>${ALL_LABS.length} labs</span></p>
      <div class="foot-page" aria-hidden="true">${ALL_LABS.filter((l) => l.h).map((l) => `<i data-k="${l.key}" style="--h:${l.h * 2}px"${l.key === active ? ' class="on"' : ""}></i>`).join("")}</div>
      <div class="foot-groups">${[LABS.slice(0, 2), LABS.slice(2)].map((col) => `<div>${col.map((g) => `
        <div class="foot-g"><h3>${g.group}</h3>${g.labs.map((l) => `<a href="${base}/${l.href}/index.html" data-k="${l.key}"${l.key === active ? ' aria-current="page"' : ""}><b>${l.name}</b><small>${l.count}</small></a>`).join("")}</div>`).join("")}</div>`).join("")}
      </div>
    </nav>
  </div>
  <p class="foot-word" aria-hidden="true">TasteKit</p>
  <div class="foot-meta mono"><span>© ${new Date().getFullYear()} TasteKit by <a class="u" href="https://karachisol.com/products/tastekit">KarachiSol</a></span><span>26 niche studies · 82 measured sites · 30 templates</span><span>Every preview is the live page</span><span>Set in Newsreader &amp; Inter Tight</span></div>
</footer>`;

export const SHELL_JS = `
(() => {
  const bar = document.getElementById('bar');
  const onScroll = () => bar && bar.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const btns = [...document.querySelectorAll('[data-labs]')], panel = document.getElementById('labs-panel');
  if (btns.length && panel && bar) {
    let opener = btns[0];
    const set = (open, focusBack) => {
      btns.forEach((b) => b.setAttribute('aria-expanded', String(open && b === opener))); panel.hidden = !open; bar.classList.toggle('is-open', open);
      document.documentElement.style.overflow = open && matchMedia('(max-width: 860px)').matches ? 'hidden' : '';
      if (open) { const cur = panel.querySelector('[aria-current="page"]') || panel.querySelector('a'); cur && cur.focus({ preventScroll: true }); }
      else if (focusBack) opener.focus();
    };
    btns.forEach((b) => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; opener = b; set(open); }));
    document.querySelectorAll('[data-labs-close]').forEach((x) => x.addEventListener('click', () => set(false)));
    panel.addEventListener('click', (e) => { const a = e.target.closest('a[href*="#"]'); if (a && a.pathname === location.pathname) set(false); });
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
    const done = (t) => { copy.textContent = t; setTimeout(() => { copy.textContent = 'Copy command'; }, 1600); };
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
