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

/* footer */
.foot { background: var(--night); color: var(--paper); padding: clamp(64px, 10vw, 140px) var(--gutter) 0; overflow: hidden; }
.foot-top { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; padding-bottom: clamp(48px, 7vw, 96px); border-bottom: 1px solid var(--night-rule); }
.foot-lede { grid-column: 1 / span 6; font: 400 clamp(28px, 3.4vw, 48px)/1.08 var(--serif); letter-spacing: -.01em; margin: 0; max-width: 20ch; }
.foot-lede em { color: var(--night-muted); }
.foot-cols { grid-column: 8 / -1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.foot-cols p { margin: 0 0 14px; color: var(--night-muted); }
.foot-cols a { display: block; padding-block: 7px; font-size: 15px; }
.foot-word { font: 400 clamp(110px, 27vw, 430px)/.72 var(--serif); letter-spacing: -.045em; margin: 0; padding-top: .12em; white-space: nowrap; transform: translateY(.1em); }
.foot-meta { display: flex; justify-content: space-between; gap: 24px; padding: 22px 0 26px; color: var(--night-muted); border-top: 1px solid var(--night-rule); position: relative; z-index: 1; background: var(--night); flex-wrap: wrap; }
@media (max-width: 860px) { .foot-lede, .foot-cols { grid-column: 1 / -1; } }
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

export const foot = (base = ".") => `<footer class="foot">
  <div class="foot-top">
    <p class="foot-lede">One line of brief in, <em>a designed site out.</em></p>
    <div class="foot-cols">
      <div><p class="mono">Explore</p><a class="u" href="${base}/index.html#work">All work</a><a class="u" href="${base}/nav-lab/index.html">Nav Lab</a><a class="u" href="${base}/hero-lab/index.html">Hero Lab</a><a class="u" href="${base}/stats-lab/index.html">Stats Lab</a><a class="u" href="${base}/gallery-lab/index.html">Gallery Lab</a><a class="u" href="${base}/features-lab/index.html">Features Lab</a><a class="u" href="${base}/how-it-works-lab/index.html">How It Works Lab</a><a class="u" href="${base}/team-lab/index.html">Team Lab</a><a class="u" href="${base}/pricing-lab/index.html">Pricing Lab</a><a class="u" href="${base}/testimonials-lab/index.html">Testimonials Lab</a><a class="u" href="${base}/faq-lab/index.html">FAQ Lab</a><a class="u" href="${base}/contact-lab/index.html">Contact Lab</a><a class="u" href="${base}/footer-lab/index.html">Footer Lab</a><a class="u" href="${base}/moments-lab/index.html">Moments Lab</a></div>
      <div><p class="mono">Built from</p><a class="u" href="https://github.com/Ubaidi5/TasteKit" rel="noopener">Source on GitHub ↗</a><span style="display:block;padding-block:7px;color:var(--night-muted);font-size:15px">26 niche studies, 82 measured sites, 30 templates</span></div>
    </div>
  </div>
  <p class="foot-word" aria-hidden="true">TasteKit</p>
  <div class="foot-meta mono"><span>© ${new Date().getFullYear()} TasteKit</span><span>Every preview is the live page</span><span>Set in Instrument Serif &amp; Sans</span></div>
</footer>`;

export const SHELL_JS = `
(() => {
  const bar = document.getElementById('bar');
  const onScroll = () => bar && bar.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const clock = document.querySelector('[data-clock]');
  if (clock) { const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { clock.textContent = 'LHR ' + f.format(new Date()); }; tick(); setInterval(tick, 1000); }
  const els = document.querySelectorAll('.rv, .rv-clip');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
})();`;
