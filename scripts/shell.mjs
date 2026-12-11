// Shared chrome for the TasteKit preview pages (gallery, Nav Lab, Hero Lab, Stats Lab, Gallery Lab, Features Lab, How It Works Lab, Team Lab, Pricing Lab, Testimonials Lab, FAQ Lab, Contact Lab, Footer Lab, Moments Lab): one type system, one palette,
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
.u { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .5s var(--ease); padding-bottom: 2px; }
.u:hover, .u:focus-visible, .u[aria-current="page"] { background-size: 100% 1px; }

/* top bar */
.bar { position: sticky; top: 0; z-index: 50; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px;
  padding: 14px var(--gutter); background: color-mix(in srgb, var(--paper) 86%, transparent); backdrop-filter: blur(14px) saturate(1.2);
  border-bottom: 1px solid transparent; transition: border-color .4s var(--ease); }
.bar.is-stuck { border-bottom-color: var(--rule); }
.mark { display: inline-flex; align-items: baseline; gap: 10px; font: 400 27px/1 var(--serif); letter-spacing: -.01em; padding-block: 9px; }
.mark sup { font: 500 10px/1 var(--mono); letter-spacing: .06em; color: var(--muted); }
.nav { display: flex; gap: clamp(14px, 1.9vw, 30px); }
.nav a { flex: none; font-size: 14px; font-weight: 500; display: inline-flex; gap: 6px; align-items: baseline; padding-block: 12px; }
.nav a span { font: 500 9.5px/1 var(--mono); color: var(--muted); }
.bar-end { justify-self: end; display: flex; gap: 22px; align-items: center; color: var(--muted); }
.bar-end a { color: var(--ink); font-size: 14px; font-weight: 500; padding-block: 12px; }
.clock { min-width: 11ch; text-align: right; }
@media (max-width: 2300px) { .clock { display: none; } }
@media (max-width: 2200px) {
  .bar { grid-template-columns: 1fr auto; }
  .nav { gap: 0 clamp(12px, 1vw, 22px); grid-column: 1 / -1; order: 3; flex-wrap: wrap; }
}
@media (max-width: 1680px) { .nav { column-gap: 10px; } .nav a { font-size: 13px; } }
@media (max-width: 1480px) { .nav { display: grid; grid-template-columns: repeat(7, auto); justify-content: space-between; } .nav a { font-size: 13.5px; padding-block: 7px; } }
@media (max-width: 1100px) { .nav a { font-size: 12.5px; gap: 5px; } }
@media (max-width: 900px) {
  .nav a { padding-block: 12px; }
  .nav { display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-inline: calc(var(--gutter) * -1); padding-inline: var(--gutter); }
}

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
.foot-cmd { display: grid; gap: 10px; max-width: 480px; }
.foot-cmd .mono { color: var(--night-muted); }
.foot-cmd div { display: flex; align-items: center; gap: 8px; border: 1px solid var(--night-rule); border-radius: 10px; background: var(--night-2); padding: 6px 6px 6px 14px; min-width: 0; }
.foot-cmd code { flex: 1; min-width: 0; font: 400 12.5px/1.4 var(--mono); white-space: nowrap; overflow-x: auto; scrollbar-width: none; padding-block: 8px; }
.foot-cmd button { flex: none; min-height: 36px; padding: 0 12px; border: 0; border-radius: 7px; background: var(--paper); color: var(--night); font: 500 11px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; cursor: pointer; }
.foot-links { display: flex; flex-wrap: wrap; gap: 4px 22px; }
.foot-links a { padding-block: 10px; font-size: 15px; }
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
.foot-g a { display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; align-items: baseline; gap: 10px; min-height: 44px; padding-block: 11px; border-bottom: 1px solid var(--night-rule); }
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
  .foot-cmd code { white-space: normal; overflow-wrap: anywhere; }
  .foot-map { grid-template-columns: minmax(0, 1fr); }
  .foot-page { display: none; }
  .foot-groups { grid-template-columns: minmax(0, 1fr); }
}
`;

export const bar = (active, base = ".") => `<header class="bar" id="bar">
  <a class="mark" href="${base}/index.html" aria-label="TasteKit, all work">TasteKit<sup>INDEX</sup></a>
  <nav class="nav" aria-label="Sections">
    <a class="u"${active === "work" ? ' aria-current="page"' : ""} href="${base}/index.html#work"><span>01</span>Work</a>
    <a class="u"${active === "nav" ? ' aria-current="page"' : ""} href="${base}/nav-lab/index.html"><span>02</span>Nav Lab</a>
    <a class="u"${active === "heroes" ? ' aria-current="page"' : ""} href="${base}/hero-lab/index.html"><span>03</span>Hero Lab</a>
    <a class="u"${active === "stats" ? ' aria-current="page"' : ""} href="${base}/stats-lab/index.html"><span>04</span>Stats Lab</a>
    <a class="u"${active === "gallery" ? ' aria-current="page"' : ""} href="${base}/gallery-lab/index.html"><span>05</span>Gallery Lab</a>
    <a class="u"${active === "features" ? ' aria-current="page"' : ""} href="${base}/features-lab/index.html"><span>06</span>Features Lab</a>
    <a class="u"${active === "process" ? ' aria-current="page"' : ""} href="${base}/how-it-works-lab/index.html"><span>07</span>How It Works Lab</a>
    <a class="u"${active === "team" ? ' aria-current="page"' : ""} href="${base}/team-lab/index.html"><span>08</span>Team Lab</a>
    <a class="u"${active === "pricing" ? ' aria-current="page"' : ""} href="${base}/pricing-lab/index.html"><span>09</span>Pricing Lab</a>
    <a class="u"${active === "testimonials" ? ' aria-current="page"' : ""} href="${base}/testimonials-lab/index.html"><span>10</span>Testimonials Lab</a>
    <a class="u"${active === "faq" ? ' aria-current="page"' : ""} href="${base}/faq-lab/index.html"><span>11</span>FAQ Lab</a>
    <a class="u"${active === "contact" ? ' aria-current="page"' : ""} href="${base}/contact-lab/index.html"><span>12</span>Contact Lab</a>
    <a class="u"${active === "footers" ? ' aria-current="page"' : ""} href="${base}/footer-lab/index.html"><span>13</span>Footer Lab</a>
    <a class="u"${active === "moments" ? ' aria-current="page"' : ""} href="${base}/moments-lab/index.html"><span>14</span>Moments Lab</a>
  </nav>
  <div class="bar-end"><span class="mono clock" data-clock aria-label="Local time in Lahore">LHR --:--:--</span><a class="u" href="https://github.com/Ubaidi5/TasteKit" rel="noopener">Source&nbsp;↗</a></div>
</header>`;

// Every lab in page order, grouped by where its section sits on a page. `h` is the height of its block in the drawn page.
export const LABS = [
  { group: "Top of the page", groups: ["Top of", "the page"], labs: [
    { key: "nav", n: "02", name: "Nav Lab", href: "nav-lab", count: "23 headers", h: 6 },
    { key: "heroes", n: "03", name: "Hero Lab", href: "hero-lab", count: "29 heroes", h: 30 } ] },
  { group: "What it is", groups: ["What", "it is"], labs: [
    { key: "stats", n: "04", name: "Stats Lab", href: "stats-lab", count: "24 recipes", h: 9 },
    { key: "gallery", n: "05", name: "Gallery Lab", href: "gallery-lab", count: "23 recipes", h: 20 },
    { key: "features", n: "06", name: "Features Lab", href: "features-lab", count: "20 recipes", h: 22 },
    { key: "process", n: "07", name: "How It Works Lab", href: "how-it-works-lab", count: "23 recipes", h: 14 } ] },
  { group: "Why trust it", groups: ["Why", "trust it"], labs: [
    { key: "team", n: "08", name: "Team Lab", href: "team-lab", count: "23 recipes", h: 14 },
    { key: "pricing", n: "09", name: "Pricing Lab", href: "pricing-lab", count: "24 recipes", h: 18 },
    { key: "testimonials", n: "10", name: "Testimonials Lab", href: "testimonials-lab", count: "23 recipes", h: 14 } ] },
  { group: "Close the page", groups: ["Close", "the page"], labs: [
    { key: "faq", n: "11", name: "FAQ Lab", href: "faq-lab", count: "23 recipes", h: 12 },
    { key: "contact", n: "12", name: "Contact Lab", href: "contact-lab", count: "23 recipes", h: 14 },
    { key: "footers", n: "13", name: "Footer Lab", href: "footer-lab", count: "16 footers", h: 12 },
    { key: "moments", n: "14", name: "Moments Lab", href: "moments-lab", count: "8 moments", h: 0 } ] },
];
const ALL_LABS = LABS.flatMap((g) => g.labs);

export const foot = (base = ".", active = "") => `<footer class="foot">
  <div class="foot-top">
    <div class="foot-intro">
      <p class="foot-lede">One line of brief in, <em>a designed site out.</em></p>
      <div>
        <p class="foot-sub"><b>${ALL_LABS.length} labs, read top to bottom, make one whole page.</b> Each section is a catalog of recipes with a desktop layout and a phone plan, picked for the brief.</p>
      </div>
      <div class="foot-cmd"><span class="mono">Add it to Claude Code</span><div><code data-cmd>claude mcp add tastekit -- npx -y tastekit-mcp</code><button type="button" data-copy aria-label="Copy the install command">Copy</button></div></div>
      <div class="foot-links"><a class="u" href="${base}/index.html#work">All work</a><a class="u" href="https://github.com/Ubaidi5/TasteKit" rel="noopener">Source on GitHub&nbsp;↗</a></div>
    </div>
    <nav class="foot-map" aria-label="All labs, in page order">
      <p class="mono"><span>The labs, in page order</span><span>${ALL_LABS.length} labs</span></p>
      <div class="foot-page" aria-hidden="true">${ALL_LABS.filter((l) => l.h).map((l) => `<i data-k="${l.key}" style="--h:${l.h * 2}px"${l.key === active ? ' class="on"' : ""}></i>`).join("")}</div>
      <div class="foot-groups">${[LABS.slice(0, 2), LABS.slice(2)].map((col) => `<div>${col.map((g) => `
        <div class="foot-g"><h3>${g.groups[0]} <em>${g.groups[1]}</em></h3>${g.labs.map((l) => `<a href="${base}/${l.href}/index.html" data-k="${l.key}"${l.key === active ? ' aria-current="page"' : ""}><span>${l.n}</span><b>${l.name}</b><small>${l.count}</small></a>`).join("")}</div>`).join("")}</div>`).join("")}
      </div>
    </nav>
  </div>
  <p class="foot-word" aria-hidden="true">TasteKit</p>
  <div class="foot-meta mono"><span>© ${new Date().getFullYear()} TasteKit</span><span>26 niche studies · 82 measured sites · 30 templates</span><span>Every preview is the live page</span><span>Set in Instrument Serif &amp; Sans</span></div>
</footer>`;

export const SHELL_JS = `
(() => {
  const bar = document.getElementById('bar');
  const onScroll = () => bar && bar.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const clock = document.querySelector('[data-clock]');
  if (clock) { const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { clock.textContent = 'LHR ' + f.format(new Date()); }; tick(); setInterval(tick, 1000); }
  const page = document.querySelector('.foot-page');
  if (page) document.querySelectorAll('.foot-g a[data-k]').forEach((a) => {
    const block = page.querySelector('[data-k="' + a.dataset.k + '"]'); if (!block) return;
    const on = () => block.style.background = 'var(--accent)', off = () => block.style.background = '';
    a.addEventListener('pointerenter', on); a.addEventListener('pointerleave', off); a.addEventListener('focus', on); a.addEventListener('blur', off);
  });
  const copy = document.querySelector('[data-copy]'), cmd = document.querySelector('[data-cmd]');
  if (copy && cmd) copy.addEventListener('click', () => {
    const done = (t) => { copy.textContent = t; setTimeout(() => { copy.textContent = 'Copy'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(cmd.textContent).then(() => done('Copied'), () => done('Select it'));
    else done('Select it');
  });
  const els = document.querySelectorAll('.rv, .rv-clip');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
})();`;
