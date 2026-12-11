// Motion recipes: small, copy-pasteable, dependency-free (vanilla CSS + JS).
// Every recipe respects prefers-reduced-motion. React users can port the
// same values to Motion (framer-motion); the timing and easing are the point.
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
export const REDUCED_MOTION_BASE = `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`;
// Shared scroll-reveal observer used by several recipes.
// A fully clipped element (clip-path: inset(100% …)) never reports as intersecting, so the
// observer watches the parent of clipped elements and reveals every [data-reveal] it holds.
export const REVEAL_OBSERVER = `const watch = new Map();
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { watch.get(e.target).forEach((el) => el.classList.add('is-in')); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => {
  const t = getComputedStyle(el).clipPath !== 'none' && el.parentElement ? el.parentElement : el; // clipped: watch the parent
  if (!watch.has(t)) { watch.set(t, []); io.observe(t); }
  watch.get(t).push(el);
});`;
export const MOTION = [
    {
        id: "fade-up-stagger",
        name: "Fade-up stagger on scroll",
        level: "subtle",
        use: "Section content entering the viewport. The default reveal; use it instead of random fades.",
        html: `<ul data-reveal class="stagger"><li>One</li><li>Two</li><li>Three</li></ul>`,
        css: `.stagger > * { opacity: 0; transform: translateY(24px); transition: opacity .7s ${EASE_OUT}, transform .7s ${EASE_OUT}; }
.stagger.is-in > * { opacity: 1; transform: none; }
.stagger.is-in > *:nth-child(2) { transition-delay: .08s; }
.stagger.is-in > *:nth-child(3) { transition-delay: .16s; }
.stagger.is-in > *:nth-child(4) { transition-delay: .24s; }
.stagger.is-in > *:nth-child(5) { transition-delay: .32s; }`,
        js: REVEAL_OBSERVER,
        notes: "Keep distance small (16–32px). Never animate every element on the page; reveal groups. Hero/above-the-fold groups: add .is-in on load (requestAnimationFrame), not via the scroll observer.",
    },
    {
        id: "line-reveal-headline",
        name: "Masked line reveal for headlines",
        level: "expressive",
        use: "Hero and section headlines. Each line slides up from behind a mask.",
        html: `<h1 data-reveal class="line-reveal"><span><span>Design that</span></span><span><span>feels made.</span></span></h1>`,
        css: `.line-reveal > span { display: block; overflow: hidden; padding-bottom: .08em; }
.line-reveal > span > span { display: block; transform: translateY(105%); transition: transform 1s ${EASE_OUT}; }
.line-reveal.is-in > span > span { transform: none; }
.line-reveal.is-in > span:nth-child(2) > span { transition-delay: .1s; }
.line-reveal.is-in > span:nth-child(3) > span { transition-delay: .2s; }`,
        js: REVEAL_OBSERVER,
        notes: "Split by meaningful lines manually, not per character. Hero runs on load: add .is-in after fonts load, but never wait more than ~1.2s (slow font CDNs leave a blank hero): Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => el.classList.add('is-in')).",
    },
    {
        id: "underline-hover",
        name: "Drawn underline on hover",
        level: "subtle",
        use: "Text links and text buttons.",
        css: `.u-link { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .45s ${EASE_OUT}; text-decoration: none; }
.u-link:hover, .u-link:focus-visible { background-size: 100% 1px; }`,
    },
    {
        id: "row-hover-shift",
        name: "List row hover shift",
        level: "subtle",
        use: "Full-width rows (projects, services, articles).",
        css: `.row { display: flex; justify-content: space-between; padding: 1.5rem 0; border-top: 1px solid var(--border); transition: padding .4s ${EASE_OUT}, color .3s; }
.row:hover { padding-left: 1rem; color: var(--accent); }
.row .arrow { transition: transform .4s ${EASE_OUT}; }
.row:hover .arrow { transform: translateX(6px) rotate(-45deg); }`,
    },
    {
        id: "press-button",
        name: "Physical press button",
        level: "subtle",
        use: "Primary buttons in playful or brutalist directions.",
        css: `.btn-press { border: 2.5px solid var(--border); box-shadow: 5px 5px 0 var(--border); transition: transform .15s, box-shadow .15s; }
.btn-press:hover { transform: translate(2px, 2px); box-shadow: 3px 3px 0 var(--border); }
.btn-press:active { transform: translate(5px, 5px); box-shadow: 0 0 0 var(--border); }`,
        notes: "For soft directions use transform: scale(.97) on :active instead.",
    },
    {
        id: "marquee",
        name: "Infinite marquee",
        level: "subtle",
        use: "Logo strips, slogans between sections.",
        html: `<div class="marquee"><div class="marquee__track"><span>Item · Item · Item · </span><span aria-hidden="true">Item · Item · Item · </span></div></div>`,
        css: `.marquee { overflow: hidden; white-space: nowrap; }
.marquee__track { display: inline-flex; animation: marquee 30s linear infinite; }
.marquee:hover .marquee__track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }`,
        notes: "Content must be duplicated exactly once for a seamless loop. Mark the duplicate aria-hidden.",
    },
    {
        id: "sticker-wobble",
        name: "Sticker wobble",
        level: "expressive",
        use: "Badges, stickers, playful tags.",
        css: `.sticker { display: inline-block; transform: rotate(-3deg); transition: transform .4s cubic-bezier(0.34, 1.56, 0.64, 1); }
.sticker:hover { transform: rotate(4deg) scale(1.06); }`,
    },
    {
        id: "typewriter-terminal",
        name: "Terminal typewriter",
        level: "expressive",
        use: "Developer tool heroes: type a command, then stream output lines.",
        html: `<pre class="term"><code data-type="npx create-thing@latest my-app"></code></pre>`,
        css: `.term code::after { content: '▍'; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }`,
        js: `const el = document.querySelector('[data-type]');
const text = el.dataset.type; let i = 0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) el.textContent = text; else (function tick(){ el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 35 + Math.random()*45); })();`,
    },
    {
        id: "spotlight-card",
        name: "Cursor spotlight card",
        level: "expressive",
        use: "Dark cards and bento tiles; a soft light follows the cursor.",
        css: `.spot { position: relative; overflow: hidden; }
.spot::before { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .3s;
  background: radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--text) 8%, transparent), transparent 60%); }
.spot:hover::before { opacity: 1; }`,
        js: `document.querySelectorAll('.spot').forEach((c) => c.addEventListener('pointermove', (e) => {
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
}));`,
    },
    {
        id: "border-beam",
        name: "Travelling border beam",
        level: "expressive",
        use: "ONE highlighted element (the pricing plan or the main CTA card). Never on every card.",
        css: `@property --a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
.beam { position: relative; border-radius: 12px; background: var(--surface); }
.beam::before { content: ''; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; z-index: -1;
  background: conic-gradient(from var(--a), transparent 70%, var(--highlight), transparent);
  animation: beam 4s linear infinite; }
@keyframes beam { to { --a: 360deg; } }`,
    },
    {
        id: "grid-reveal",
        name: "Background grid reveal",
        level: "subtle",
        use: "Technical heroes: a faint grid that fades in from the center.",
        css: `.grid-bg { background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px);
  background-size: 48px 48px; mask-image: radial-gradient(ellipse at center, #000 20%, transparent 70%); animation: gridIn 1.6s ${EASE_OUT} both; }
@keyframes gridIn { from { opacity: 0; transform: scale(1.05); } }`,
    },
    {
        id: "image-curtain-reveal",
        name: "Image curtain reveal",
        level: "expressive",
        use: "Editorial and luxury images entering the viewport.",
        html: `<figure data-reveal class="curtain"><img src="..." alt="..."></figure>`,
        css: `.curtain { overflow: hidden; clip-path: inset(100% 0 0 0); transition: clip-path 1.2s cubic-bezier(0.65, 0, 0.35, 1); }
.curtain img { transform: scale(1.15); transition: transform 1.6s cubic-bezier(0.65, 0, 0.35, 1); }
.curtain.is-in { clip-path: inset(0 0 0 0); }
.curtain.is-in img { transform: scale(1); }`,
        js: REVEAL_OBSERVER,
    },
    {
        id: "slow-zoom",
        name: "Slow Ken Burns zoom",
        level: "subtle",
        use: "Hero background images in calm, luxury or cinematic directions.",
        css: `.slow-zoom { animation: kb 20s ease-out both; }
@keyframes kb { from { transform: scale(1.12); } to { transform: scale(1); } }`,
    },
    {
        id: "smooth-scroll",
        name: "Smooth inertial scrolling",
        level: "cinematic",
        use: "Scroll-heavy storytelling pages. Use the Lenis library.",
        html: `<script src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js"></script>`,
        css: `html.lenis { height: auto; } .lenis.lenis-smooth { scroll-behavior: auto !important; }`,
        js: `if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.1 });
  requestAnimationFrame(function raf(t){ lenis.raf(t); requestAnimationFrame(raf); });
}`,
        notes: "Only for expressive/cinematic pages. Never on dashboards or docs.",
    },
    {
        id: "float-gentle",
        name: "Gentle float",
        level: "subtle",
        use: "Floating UI chips around a phone mockup, decorative shapes.",
        css: `.float { animation: float 6s ease-in-out infinite; }
.float:nth-child(2n) { animation-duration: 7.5s; animation-delay: -2s; }
@keyframes float { 50% { transform: translateY(-10px); } }`,
    },
    {
        id: "grain-overlay",
        name: "Film grain / paper texture",
        level: "subtle",
        use: "Warm, organic or cinematic directions. Kills the flat 'digital' look.",
        css: `body::after { content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 9999; opacity: .05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }`,
    },
    {
        id: "split-text-scroll",
        name: "Word-by-word scroll highlight",
        level: "cinematic",
        use: "A manifesto paragraph that lights up word by word as you scroll.",
        html: `<p class="scrub" data-scrub>We build things that feel considered from the first pixel to the last.</p>`,
        css: `.scrub span { opacity: .15; transition: opacity .2s; } .scrub span.on { opacity: 1; }`,
        js: `document.querySelectorAll('[data-scrub]').forEach((p) => {
  p.innerHTML = p.textContent.split(' ').map((w) => '<span>' + w + '</span>').join(' ');
  const words = p.querySelectorAll('span');
  addEventListener('scroll', () => {
    const r = p.getBoundingClientRect(); const prog = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / r.height));
    words.forEach((w, i) => w.classList.toggle('on', i / words.length < prog));
  }, { passive: true });
});`,
    },
    {
        id: "horizontal-scroll-gallery",
        name: "Pinned horizontal gallery",
        level: "cinematic",
        use: "Project galleries: vertical scroll moves a row of work sideways.",
        html: `<section class="hs" data-hs><div class="hs__sticky"><div class="hs__track">...items...</div></div></section>`,
        css: `.hs { height: 300vh; } .hs__sticky { position: sticky; top: 0; height: 100vh; overflow: hidden; display: flex; align-items: center; }
.hs__track { display: flex; gap: 4vw; padding: 0 6vw; will-change: transform; }`,
        js: `document.querySelectorAll('[data-hs]').forEach((s) => {
  const t = s.querySelector('.hs__track');
  addEventListener('scroll', () => {
    const r = s.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    t.style.transform = 'translateX(' + (-p * (t.scrollWidth - innerWidth)) + 'px)';
  }, { passive: true });
});`,
        notes: "On mobile, fall back to a native horizontal scroll-snap row.",
    },
    {
        id: "magnetic-button",
        name: "Magnetic button",
        level: "expressive",
        use: "Primary CTA on creative pages. Pulls toward the cursor.",
        css: `.magnetic { transition: transform .5s ${EASE_OUT}; }`,
        js: `document.querySelectorAll('.magnetic').forEach((b) => {
  b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect();
    b.style.transform = 'translate(' + (e.clientX - r.left - r.width/2) * .3 + 'px,' + (e.clientY - r.top - r.height/2) * .3 + 'px)'; });
  b.addEventListener('pointerleave', () => { b.style.transform = ''; });
});`,
    },
    {
        id: "cursor-follow-image",
        name: "Hover preview that follows the cursor",
        level: "expressive",
        use: "Project lists: hovering a title shows its image floating near the cursor.",
        html: `<a class="proj" data-img="/p1.jpg">Project</a><img class="cursor-img" alt="" aria-hidden="true">`,
        css: `.cursor-img { position: fixed; top: 0; left: 0; width: 320px; pointer-events: none; opacity: 0; transform: translate(-50%,-50%) scale(.8); transition: opacity .3s, transform .4s ${EASE_OUT}; z-index: 50; }
.cursor-img.on { opacity: 1; transform: translate(-50%,-50%) scale(1); }`,
        js: `const img = document.querySelector('.cursor-img');
addEventListener('pointermove', (e) => { img.style.left = e.clientX + 'px'; img.style.top = e.clientY + 'px'; });
document.querySelectorAll('.proj').forEach((a) => { a.onmouseenter = () => { img.src = a.dataset.img; img.classList.add('on'); }; a.onmouseleave = () => img.classList.remove('on'); });`,
        notes: "Desktop/pointer only: wrap in @media (hover: hover).",
    },
    {
        id: "counter-up",
        name: "Number count-up",
        level: "subtle",
        use: "Stats and KPIs when they enter the viewport. The real number is in the HTML; it eases up from ~80% of it, never from 0.",
        html: `<span data-count="12480">12,480</span>`,
        css: `[data-count] { font-variant-numeric: tabular-nums; }`,
        js: `const fmt = new Intl.NumberFormat();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target);
    // Ease up from ~80% of the real value (never from 0): the number reads true even mid-animation.
    const end = +e.target.dataset.count, from = end * 0.8, t0 = performance.now();
    (function f(t){ const p = Math.min(1, (t - t0) / 900); e.target.textContent = fmt.format(Math.round(from + (end - from) * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); })(t0);
  }), { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach((el) => io.observe(el));
}`,
    },
    {
        id: "accordion",
        name: "Smooth accordion",
        level: "subtle",
        use: "FAQs. Uses native <details> + CSS grid trick for height.",
        html: `<details class="acc"><summary>Question</summary><div class="acc__body"><div>Answer</div></div></details>`,
        css: `.acc__body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s ${EASE_OUT}; }
.acc[open] .acc__body { grid-template-rows: 1fr; } .acc__body > div { overflow: hidden; }
.acc summary { cursor: pointer; list-style: none; } .acc summary::-webkit-details-marker { display: none; }`,
        notes: "With interpolate-size: allow-keywords (Chromium) you can animate height: auto directly.",
    },
    {
        id: "text-scramble",
        name: "Text scramble",
        level: "expressive",
        use: "Retro/tech labels that decode on hover or load.",
        js: `function scramble(el){ const final = el.dataset.text || el.textContent; el.dataset.text = final; const chars = '!<>-_/[]{}=+*^?#'; let f = 0;
  const id = setInterval(() => { el.textContent = final.split('').map((c, i) => i < f / 2 ? c : chars[Math.floor(Math.random()*chars.length)]).join(''); if (++f > final.length * 2) clearInterval(id); }, 30); }
document.querySelectorAll('[data-scramble]').forEach((el) => el.addEventListener('mouseenter', () => scramble(el)));`,
        css: `[data-scramble] { font-family: var(--font-mono); }`,
    },
    {
        id: "glitch-hover",
        name: "Glitch hover",
        level: "expressive",
        use: "Retro-future buttons and titles. Use on 1–2 elements max.",
        css: `.glitch:hover { animation: glitch .3s steps(2) 2; }
@keyframes glitch { 0% { text-shadow: 2px 0 var(--accent), -2px 0 var(--highlight); transform: translate(1px,0); }
  50% { text-shadow: -2px 0 var(--accent), 2px 0 var(--highlight); transform: translate(-1px,1px); } 100% { text-shadow: none; transform: none; } }`,
    },
    {
        id: "skeleton-shimmer",
        name: "Skeleton loading shimmer",
        level: "subtle",
        use: "Loading states in apps and dashboards.",
        css: `.skel { background: linear-gradient(90deg, var(--surface) 25%, var(--border) 50%, var(--surface) 75%); background-size: 200% 100%; animation: shimmer 1.4s linear infinite; border-radius: 4px; }
@keyframes shimmer { to { background-position: -200% 0; } }`,
    },
    {
        id: "reading-progress",
        name: "Reading progress bar",
        level: "subtle",
        use: "Long articles.",
        css: `.progress { position: fixed; top: 0; left: 0; height: 3px; width: 100%; background: var(--accent); transform-origin: 0 50%; transform: scaleX(0); z-index: 60;
  animation: grow linear both; animation-timeline: scroll(root); }
@keyframes grow { to { transform: scaleX(1); } }`,
        notes: "Pure CSS scroll-driven animation (Chromium, Safari 26+). Falls back to hidden bar elsewhere.",
    },
    {
        id: "invert-wipe",
        name: "Inverting section wipe",
        level: "expressive",
        use: "Monochrome directions: a section wipes from white to black as it enters.",
        css: `.wipe { position: relative; isolation: isolate; color: var(--bg); }
.wipe::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--text); transform: scaleY(0); transform-origin: bottom; transition: transform 1s cubic-bezier(0.87, 0, 0.13, 1); }
.wipe.is-in::before { transform: none; }`,
        js: REVEAL_OBSERVER,
        notes: "Add data-reveal to the .wipe section.",
    },
    {
        id: "video-hero",
        name: "Background video hero",
        level: "cinematic",
        use: "Cinematic heroes. Muted, looping, with scrim and reduced-motion poster fallback.",
        html: `<section class="vhero"><video autoplay muted loop playsinline poster="/poster.jpg"><source src="/hero.mp4" type="video/mp4"></video><div class="vhero__scrim"></div><h1>...</h1></section>`,
        css: `.vhero { position: relative; min-height: 100svh; display: grid; align-items: end; padding: 6vw; overflow: hidden; }
.vhero video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; }
.vhero__scrim { position: absolute; inset: 0; z-index: -1; background: linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,.1) 60%); }
@media (prefers-reduced-motion: reduce) { .vhero video { display: none; } .vhero { background: url(/poster.jpg) center/cover; } }`,
        notes: "Keep the video under ~4MB (H.264 + WebM). Free sources: Pexels, Coverr. Ask the user for real footage first.",
    },
    {
        id: "parallax-layers",
        name: "Parallax layers",
        level: "cinematic",
        use: "Depth in hero/scene sections. Use 2–3 layers, small offsets.",
        html: `<div data-speed="0.2">back</div><div data-speed="0.5">front</div>`,
        css: `[data-speed] { will-change: transform; }`,
        js: `const layers = document.querySelectorAll('[data-speed]');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('scroll', () => {
  layers.forEach((l) => l.style.transform = 'translateY(' + scrollY * -l.dataset.speed + 'px)');
}, { passive: true });`,
    },
    {
        id: "rotating-text-badge",
        name: "Rotating text badge",
        level: "expressive",
        use: "Play-reel buttons, 'scroll down' or 'available for work' badges.",
        html: `<div class="rbadge"><svg viewBox="0 0 100 100"><defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text><textPath href="#c">PLAY REEL • PLAY REEL • PLAY REEL •</textPath></text></svg><span>▶</span></div>`,
        css: `.rbadge { position: relative; width: 120px; aspect-ratio: 1; display: grid; place-items: center; }
.rbadge svg { position: absolute; inset: 0; animation: spin 14s linear infinite; fill: currentColor; font-size: 10px; letter-spacing: 2px; }
@keyframes spin { to { transform: rotate(360deg); } }`,
    },
    {
        id: "draw-svg-line",
        name: "Hand-drawn SVG underline",
        level: "expressive",
        use: "Circling or underlining one key word in a headline.",
        html: `<span class="drawn">word<svg viewBox="0 0 200 20" preserveAspectRatio="none"><path data-reveal d="M2 14 C 50 4, 120 4, 198 12"/></svg></span>`,
        css: `.drawn { position: relative; white-space: nowrap; } .drawn svg { position: absolute; left: 0; bottom: -.2em; width: 100%; height: .4em; overflow: visible; }
.drawn path { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 220; stroke-dashoffset: 220; transition: stroke-dashoffset 1s ${EASE_OUT} .3s; }
.drawn path.is-in { stroke-dashoffset: 0; }`,
        js: REVEAL_OBSERVER,
    },
];
export function getRecipe(id) {
    return MOTION.find((m) => m.id === id);
}
