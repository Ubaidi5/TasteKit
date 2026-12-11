// Signature moments: the scroll and hover behaviours a visitor remembers
// (photos that stack like a book, an image rising over offset blocks, a statement that lights up as you read).
// Hand-built, dependency-free, tested in the browser. OPTIONAL: quiet brands get none.

export interface Moment {
  id: string;
  name: string;
  what: string;
  /** section slots (from the layout layer) this moment can own, in preference order */
  slots: string[];
  bestFor: string[];
  personality: string[];
  minLevel: "subtle" | "expressive" | "cinematic";
  /** brief words that ask for it outright */
  asks: RegExp;
  /** photos the moment needs to work (0 = type only). The imagery plan gives its section at least this many,
   *  and the moment is never bound to a section whose pattern is text-only. */
  minImages: number;
  /** pins a section (only one pinned mechanism per page) */
  pins: boolean;
  /** holds sections on the screen with position: sticky (a stack of panels): it counts as the page's one
   *  screen-holding mechanism, so it never shares a page with a pinned moment or a pinned story */
  sticks?: boolean;
  knobs: string[];
  mobile: string;
  reducedMotion: string;
  avoidWhen: string;
  html: string;
  css: string;
  js: string;
}

export const MOMENTS: Moment[] = [
  {
    id: "horizontal-rail",
    name: "Horizontal rail",
    what: "The section pins to the screen and its row of items scrolls sideways as the visitor keeps scrolling down, with a live counter. One vertical pixel moves the row one pixel, so it never feels hijacked.",
    slots: ["menu-list", "product-grid", "work-index", "gallery", "team"],
    // Kept narrow on purpose: a sideways rail is memorable once, tiring when every site has one.
    bestFor: ["restaurant", "fashion-ecommerce", "furniture-home", "music-artist"],
    personality: ["playful", "gen-z", "fun", "quirky", "kinetic"],
    minLevel: "expressive",
    minImages: 4,
    asks: /\b(?:horizontal(?:ly)? scroll\w*|side(?:ways|-?scroll\w*)|scroll(?:s|ing)? (?:sideways|horizontal\w*))\b/i,
    pins: true,
    knobs: ["Item width: `flex-basis` on `.rail-item` (keep 4–10 items; fewer than 4 doesn't need a rail).", "`--rail-gap` sets the spacing between items."],
    mobile: "Below 900px it never pins: the row becomes a native swipe strip with scroll-snap (what phone users expect).",
    reducedMotion: "Same as mobile: a native, keyboard- and swipe-scrollable strip. No pinning, no transform.",
    avoidWhen: "Catalogues the visitor must filter or compare, fewer than 4 items, a page that already pins another section, or a site where the content is the photos (use the photo stack or counter-scrolling columns).",
    html: `<section class="rail" aria-labelledby="rail-title">
  <div class="rail-pin">
    <header class="rail-head">
      <h2 id="rail-title">Section title</h2>
      <p class="rail-count" aria-hidden="true"><span class="rail-now">01</span> / 08</p>
    </header>
    <ul class="rail-track">
      <li class="rail-item"><!-- card: image, name, price/notes --></li>
      <!-- 4–10 items -->
    </ul>
  </div>
</section>`,
    css: `.rail { --rail-gap: clamp(16px, 2vw, 32px); position: relative; }
.rail-pin { padding-block: clamp(48px, 8vh, 96px); }
.rail-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; padding: 0 6vw 2rem; }
.rail-count { font-variant-numeric: tabular-nums; color: var(--muted); }
.rail-track { display: flex; gap: var(--rail-gap); margin: 0; padding: 0 6vw; list-style: none;
  overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 6vw; /* snap to the gutter, not the screen edge */ overscroll-behavior-x: contain; scrollbar-width: none; }
.rail-track::-webkit-scrollbar { display: none; }
.rail-item { flex: 0 0 min(78vw, 420px); scroll-snap-align: start; }
/* Pinned mode: JS adds .is-pinned (desktop + motion allowed) and sets the section height. */
.rail.is-pinned .rail-pin { box-sizing: border-box; position: sticky; top: 0; height: 100vh; height: 100svh; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
.rail.is-pinned .rail-track { overflow: visible; scroll-snap-type: none; width: max-content; will-change: transform; }`,
    js: `(() => {
  const rail = document.querySelector('.rail');
  if (!rail) return;
  const pin = rail.querySelector('.rail-pin'), track = rail.querySelector('.rail-track');
  const now = rail.querySelector('.rail-now'), n = track.children.length;
  const mq = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
  let dist = 0, ticking = false;
  const update = () => {
    ticking = false;
    if (!rail.classList.contains('is-pinned')) return;
    const p = dist ? Math.min(1, Math.max(0, -rail.getBoundingClientRect().top / dist)) : 0;
    track.style.transform = 'translate3d(' + (-p * dist) + 'px,0,0)';
    if (now) now.textContent = String(Math.round(p * (n - 1)) + 1).padStart(2, '0');
  };
  const measure = () => {
    const pinned = rail.classList.contains('is-pinned');
    dist = pinned ? Math.max(0, track.scrollWidth - pin.clientWidth) : 0;
    rail.style.height = pinned ? 'calc(100svh + ' + dist + 'px)' : '';
    update();
  };
  const set = () => {
    rail.classList.toggle('is-pinned', mq.matches);
    if (!mq.matches) track.style.transform = '';
    measure();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  mq.addEventListener('change', set);
  // Keyboard: tabbing to an off-screen item scrolls the page to it.
  track.addEventListener('focusin', (e) => {
    const item = e.target.closest('.rail-item');
    if (!item || !rail.classList.contains('is-pinned')) return;
    const x = Math.min(dist, Math.max(0, item.offsetLeft - innerWidth * 0.06));
    scrollTo({ top: rail.getBoundingClientRect().top + scrollY + x, behavior: 'instant' });
  });
  set();
})();`,
  },
  {
    id: "pinned-image-sequence",
    name: "Pinned photo stack",
    what: "Full-screen photos held in place while the visitor scrolls. Each new photo wipes up from the bottom over the previous one, which sinks back slightly, so the page is always visibly moving: no dead scroll, no sudden swaps. A caption, a counter and a thin progress line keep the visitor oriented. It feels like turning the pages of a photo book.",
    slots: ["gallery", "work-index", "case-study", "story", "product-grid"],
    bestFor: ["hotel-travel", "photographer-portfolio", "real-estate", "architecture-studio", "wedding", "automotive", "jewelry", "designer-portfolio"],
    personality: ["cinematic", "luxurious", "immersive", "editorial", "story", "adventurous", "dramatic", "timeless"],
    minLevel: "expressive",
    minImages: 5,
    asks: /\b(?:full[- ]?screen (?:images?|photos?|gallery)|(?:images?|photos?|pictures?)[\w\s]{0,30}?full[- ]?screen|(?:images?|photos?|pictures?)[\w\s]{0,30}?change[\w\s]{0,12}?scroll|pinned (?:images?|gallery|photos?)|scroll[- ]?(?:story|telling)|image (?:sequence|story|stack)|photo ?(?:book|stack))\b/i,
    pins: true,
    knobs: ["`--seq-pace` on `.seq` (default 1): screen-heights of scroll per photo. 0.7 = brisk, 1.3 = slow and editorial. The wipe takes 80% of it, the last 20% is a short hold.", "Use 3–6 photos. Caption = place + one concrete detail, not a slogan."],
    mobile: "Pinned on phones too, because full-screen photos are the point; one swipe moves the wipe continuously. The scrim keeps captions readable on any photo.",
    reducedMotion: "No pinning: the photos become a plain vertical list of full-width figures with their captions.",
    avoidWhen: "Fewer than 3 strong photos, product shots the visitor must compare, or a page that already pins another section.",
    html: `<section class="seq" aria-label="Featured" style="--seq-pace: 1">
  <div class="seq-stage">
    <figure class="seq-frame">
      <img src="…" alt="Describe the photo">
      <figcaption><span class="seq-n">01</span> Place — one concrete detail</figcaption>
    </figure>
    <!-- 3–6 figures -->
    <p class="seq-count" aria-hidden="true"><span class="seq-now">01</span> / 05</p>
    <div class="seq-bar" aria-hidden="true"><span></span></div>
  </div>
</section>`,
    css: `.seq { position: relative; }
.seq-frame { margin: 0 0 4vh; }
.seq-frame img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
.seq-frame figcaption { padding: 12px 6vw 0; }
.seq-n { font-variant-numeric: tabular-nums; color: var(--muted); margin-right: .5em; }
.seq-count, .seq-bar { display: none; }
/* Pinned mode: JS adds .is-pinned (motion allowed), sets the section height and, per frame, --in (0→1 wiped in) and --out (0→1 covered by the next). */
.seq.is-pinned .seq-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: var(--neutral-950); }
.seq.is-pinned .seq-frame { --in: 0; --out: 0; position: absolute; inset: 0; margin: 0; overflow: hidden;
  clip-path: inset(calc((1 - var(--in)) * 100%) 0 0 0); transform: translateY(calc(var(--out) * -6vh)); }
.seq.is-pinned .seq-frame:first-of-type { --in: 1; }
.seq.is-pinned .seq-frame img { height: 100%; aspect-ratio: auto; transform: scale(calc(1.14 - .14 * var(--in))); }
.seq.is-pinned .seq-frame::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to top, color-mix(in oklch, var(--neutral-950) 62%, transparent), transparent 45%);
  box-shadow: inset 0 0 0 100vmax color-mix(in oklch, var(--neutral-950) calc(var(--out) * 45%), transparent); }
.seq.is-pinned .seq-frame figcaption { position: absolute; left: 6vw; right: 30vw; bottom: 7vh; z-index: 1; padding: 0; color: var(--neutral-50);
  opacity: calc((var(--in) - .55) * 3 - var(--out) * 4); transform: translateY(calc((1 - var(--in)) * 3vh)); }
.seq.is-pinned .seq-n { color: inherit; opacity: .7; }
.seq.is-pinned .seq-count { display: block; position: absolute; right: 6vw; bottom: 7vh; z-index: 2; margin: 0; color: var(--neutral-50); font-variant-numeric: tabular-nums; }
.seq.is-pinned .seq-bar { display: block; position: absolute; left: 6vw; right: 6vw; bottom: 4vh; z-index: 2; height: 1px; background: color-mix(in oklch, var(--neutral-50) 25%, transparent); }
.seq.is-pinned .seq-bar span { display: block; height: 100%; background: var(--neutral-50); transform-origin: left; transform: scaleX(var(--seq-done, 0)); }`,
    js: `(() => {
  const seq = document.querySelector('.seq');
  if (!seq) return;
  const frames = [...seq.querySelectorAll('.seq-frame')], now = seq.querySelector('.seq-now');
  const mq = matchMedia('(prefers-reduced-motion: no-preference)');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  let step = innerHeight, tail = 0, shown = -1, ticking = false;
  const update = () => {
    ticking = false;
    if (!seq.classList.contains('is-pinned')) return;
    const y = -seq.getBoundingClientRect().top;
    // Frame k wipes in during the first 80% of its step; the last 20% is a short hold. Always tied to scroll, so it never feels stuck.
    const ins = frames.map((f, k) => (k === 0 ? 1 : clamp((y - (k - 1) * step) / (step * 0.8))));
    frames.forEach((f, k) => {
      f.style.setProperty('--in', ins[k].toFixed(4));
      f.style.setProperty('--out', (ins[k + 1] || 0).toFixed(4));
    });
    seq.style.setProperty('--seq-done', clamp(y / (step * (frames.length - 1) + tail)).toFixed(4));
    const cur = ins.reduce((a, v, k) => (v > 0.5 ? k : a), 0);
    if (cur !== shown && now) { shown = cur; now.textContent = String(cur + 1).padStart(2, '0'); }
  };
  const measure = () => {
    step = (parseFloat(getComputedStyle(seq).getPropertyValue('--seq-pace')) || 1) * innerHeight;
    tail = step * 0.4; // the last photo holds briefly before the page moves on
    seq.style.height = seq.classList.contains('is-pinned') ? (innerHeight + step * (frames.length - 1) + tail) + 'px' : '';
    update();
  };
  const set = () => {
    seq.classList.toggle('is-pinned', mq.matches);
    if (!mq.matches) frames.forEach((f) => { f.style.removeProperty('--in'); f.style.removeProperty('--out'); });
    measure();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', measure);
  mq.addEventListener('change', set);
  set();
})();`,
  },
  {
    id: "zoom-through-hero",
    name: "Zoom-through hero",
    what: "The hero image starts as a framed picture under the headline and grows to full-bleed as the visitor scrolls, while the headline steps back. A strong first moment for places, spaces and objects.",
    slots: ["hero"],
    bestFor: ["hotel-travel", "real-estate", "automotive", "architecture-studio", "fashion-ecommerce", "jewelry", "furniture-home", "wedding", "restaurant", "photographer-portfolio"],
    personality: ["cinematic", "luxurious", "premium", "immersive", "dramatic", "calm", "editorial", "adventurous", "spacious"],
    minLevel: "expressive",
    minImages: 1,
    asks: /\b(?:zoom(?:s|ing)?[- ]?(?:in|through|out)?(?: on scroll)?|image (?:grows|expands)|expand(?:s|ing)? to full[- ]?screen)\b/i,
    pins: true,
    knobs: ["Start frame: `--zoom-inset-y` / `--zoom-inset-x` (default 16% / 20%).", "The section is 200svh tall: 300svh makes the zoom slower."],
    mobile: "Works on phones; the start frame is narrower (8% inset) so the photo is still big.",
    reducedMotion: "No zoom: a full-bleed photo with the headline above it.",
    avoidWhen: "No strong hero photo, a product UI hero, or a page that already pins another section.",
    html: `<section class="zoom" aria-labelledby="zoom-title">
  <div class="zoom-stage">
    <div class="zoom-copy"><h1 id="zoom-title">Headline</h1></div>
    <div class="zoom-frame"><img src="…" alt="Describe the photo"></div>
  </div>
</section>`,
    css: `.zoom { --p: 0; --zoom-inset-y: 16%; --zoom-inset-x: 20%; height: 200vh; height: 200svh; }
.zoom-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; display: grid; }
.zoom-copy { grid-area: 1 / 1; z-index: 0; padding: clamp(24px, 6vh, 64px) 6vw 0; opacity: calc(1 - var(--p) * 1.6); transform: translateY(calc(var(--p) * -4vh)); }
.zoom-copy h1 { margin: 0; }
.zoom-frame { grid-area: 1 / 1; z-index: 1; overflow: hidden;
  clip-path: inset(calc(var(--zoom-inset-y) * (1 - var(--p)) + 14vh * (1 - var(--p))) calc(var(--zoom-inset-x) * (1 - var(--p))) calc(var(--zoom-inset-y) * (1 - var(--p)) * .4) round calc(12px * (1 - var(--p)))); }
.zoom-frame img { width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(calc(1.15 - .15 * var(--p))); }
@media (max-width: 700px) { .zoom { --zoom-inset-x: 6%; --zoom-inset-y: 10%; } }
@media (prefers-reduced-motion: reduce) {
  .zoom { height: auto; }
  .zoom-stage { position: static; height: auto; display: block; }
  .zoom-copy { opacity: 1; transform: none; padding-bottom: 4vh; }
  .zoom-frame { clip-path: none; height: 70vh; }
  .zoom-frame img { transform: none; }
}`,
    js: `(() => {
  const z = document.querySelector('.zoom');
  if (!z || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = z.getBoundingClientRect(), run = r.height - innerHeight;
    z.style.setProperty('--p', run > 0 ? Math.min(1, Math.max(0, -r.top / run)).toFixed(4) : '1');
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();`,
  },
  {
    id: "stacked-sticky-sections",
    name: "Stacked sticky sections",
    what: "Each step or feature is a full-screen panel that slides up over the previous one like a deck of cards. Pure CSS (position: sticky), so it is light and never fights the scroll.",
    slots: ["process", "features", "pricing", "case-study", "story"],
    bestFor: ["saas", "fintech", "fitness-gym", "edtech", "ai-product", "developer-tool", "creative-agency", "event-conference", "health-clinic", "nonprofit"],
    personality: ["confident", "modern", "product", "bold", "precise", "energetic", "structured", "technical", "dramatic"],
    minLevel: "expressive",
    minImages: 0,
    asks: /\b(?:stack(?:ed|ing)? (?:cards?|sections?|panels?)|cards? (?:stack|pile)|sticky (?:cards?|sections?|panels?))\b/i,
    pins: false,
    sticks: true,
    knobs: ["3–5 panels. Alternate `--bg` / `--surface` (or one `--primary-100` panel) so each new panel reads as a new card.", "Each panel's content must fit one screen; taller panels automatically scroll normally."],
    mobile: "Works on phones; panels taller than the screen fall back to normal scrolling.",
    reducedMotion: "Panels sit one after another with no sticking.",
    avoidWhen: "Long-form text sections, more than 5 panels, or content that needs side-by-side comparison.",
    html: `<div class="stack">
  <section class="stack-panel" aria-labelledby="s1"><div class="stack-inner"><h2 id="s1">Step one</h2><!-- copy + one visual --></div></section>
  <!-- 3–5 panels -->
</div>`,
    css: `.stack-panel { position: sticky; top: 0; min-height: 100vh; min-height: 100svh; display: grid; align-items: center;
  background: var(--bg); border-top: 1px solid var(--border);
  box-shadow: 0 -24px 48px -28px color-mix(in oklch, var(--neutral-950) 30%, transparent); }
.stack-panel:nth-child(even) { background: var(--surface); }
.stack-inner { padding: clamp(32px, 8vh, 96px) 6vw; }
.stack-panel.is-tall { position: relative; }
@media (prefers-reduced-motion: reduce) { .stack-panel { position: relative; box-shadow: none; } }`,
    js: `(() => {
  // Panels taller than the screen would hide their own bottom under the next panel: let them scroll normally.
  const panels = document.querySelectorAll('.stack-panel');
  const check = () => panels.forEach((p) => p.classList.toggle('is-tall', p.scrollHeight > innerHeight + 2));
  addEventListener('resize', check);
  addEventListener('load', check);
  check();
})();`,
  },
  {
    id: "layered-rise",
    name: "Layered rise",
    what: "A large image rises from below the fold into place while two offset colour blocks behind it rise at different speeds and settle a beat earlier, so the picture lands on a stack of shapes with real depth. Scrubbed to the scroll (it plays backwards if you scroll up), no pinning. The portfolio-site effect people remember.",
    slots: ["story", "case-study", "work-index", "features", "team", "product-detail", "gallery"],
    bestFor: ["designer-portfolio", "creative-agency", "photographer-portfolio", "architecture-studio", "fashion-ecommerce", "beauty-skincare", "music-artist", "furniture-home", "coffee-cafe", "restaurant", "wedding", "kids-toys"],
    personality: ["expressive", "creative", "bold", "playful", "editorial", "modern", "warm", "confident", "colourful", "artsy", "dramatic", "fun"],
    minLevel: "expressive",
    minImages: 1,
    asks: /\b(?:(?:image|photo|picture)s? (?:comes?|rises?|slides?|pops?) (?:in |up )?from (?:below|the bottom|bottom)|boxes? behind|layered (?:image|reveal|cards?)|blocks? behind)\b/i,
    pins: false,
    knobs: ["Block colours: `--rise-a` / `--rise-b` (default a light tint of the primary and the accent). Use the palette tokens, never new hues.", "Travel: `--rise-dist` (default 45vh): how far below its place the image starts.", "Stage ratio: `--rise-ratio` (default 4 / 5): match the photo and the section's own pattern (a heritage block's 4:3 photo is `--rise-ratio: 4 / 3`).", "Flip the composition with `.rise--flip` (image left, copy right) when two rises sit on one page; never more than two."],
    mobile: "Single column, image under the copy, travel halved. Blocks stay inside the section (overflow clipped), so nothing scrolls sideways.",
    reducedMotion: "Everything sits in its final place; no movement.",
    avoidWhen: "The hero (the LCP image must not move in), dense product UIs, more than two per page.",
    html: `<section class="rise" aria-labelledby="rise-title">
  <div class="rise-copy">
    <h2 id="rise-title">Section title</h2>
    <p>One long, specific sentence about this project or place.</p>
  </div>
  <div class="rise-stage">
    <span class="rise-block rise-block--a" aria-hidden="true"></span>
    <span class="rise-block rise-block--b" aria-hidden="true"></span>
    <figure class="rise-media"><img src="…" alt="Describe the photo"></figure>
  </div>
</section>`,
    css: `.rise { --p: 1; --rise-dist: 45vh; --rise-a: var(--primary-200, var(--surface)); --rise-b: var(--accent);
  display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(32px, 6vw, 96px); align-items: center;
  padding: clamp(64px, 14vh, 160px) 6vw; overflow: clip; }
.rise--flip .rise-copy { order: 2; }
.rise-stage { position: relative; aspect-ratio: var(--rise-ratio, 4 / 5); max-height: 80vh; justify-self: center; width: min(100%, 560px); }
.rise-block { position: absolute; border-radius: var(--radius-image, 0); will-change: transform; }
.rise-block--a { inset: 14% 22% -9% -9%; background: var(--rise-a); transform: translate3d(0, calc((1 - var(--p)) * var(--rise-dist) * .45), 0); }
.rise-block--b { inset: -7% -7% 42% 46%; background: var(--rise-b); transform: translate3d(0, calc((1 - var(--p)) * var(--rise-dist) * .75), 0); }
.rise-media { position: absolute; inset: 0; margin: 0; overflow: hidden; border-radius: var(--radius-image, 0);
  transform: translate3d(0, calc((1 - var(--p)) * var(--rise-dist)), 0); clip-path: inset(calc((1 - var(--p)) * 35%) 0 0 0 round var(--radius-image, 0)); }
.rise-media img { width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(calc(1.25 - .25 * var(--p))); }
@media (max-width: 800px) {
  .rise { grid-template-columns: 1fr; --rise-dist: 22vh; }
  .rise--flip .rise-copy { order: 0; }
  .rise-stage { width: 82%; }
}`,
    js: `(() => {
  const els = document.querySelectorAll('.rise');
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ease = (t) => t * t * (3 - 2 * t); // smoothstep: the travel happens while the stage is on screen
  let ticking = false;
  const update = () => {
    ticking = false;
    els.forEach((el) => {
      const r = el.querySelector('.rise-stage').getBoundingClientRect();
      // 0 when the stage's top is at the bottom of the screen, 1 when it reaches 12% from the top.
      const t = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.88)));
      el.style.setProperty('--p', ease(t).toFixed(4));
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();`,
  },
  {
    id: "counter-columns",
    name: "Counter-scrolling columns",
    what: "A three-column image wall where the middle column drifts up while the outer ones drift down as the visitor scrolls past, so the grid feels alive and slightly tilted in time. No pinning; the page scrolls normally.",
    slots: ["gallery", "product-grid", "work-index"],
    bestFor: ["photographer-portfolio", "designer-portfolio", "creative-agency", "fashion-ecommerce", "wedding", "hotel-travel", "music-artist", "beauty-skincare", "event-conference", "architecture-studio"],
    personality: ["editorial", "expressive", "creative", "cinematic", "artsy", "immersive", "modern", "fashion", "luxurious", "bold"],
    minLevel: "expressive",
    minImages: 7,
    asks: /\b(?:(?:columns?|images?|photos?) (?:move|scroll|drift)\w* (?:in )?opposite|counter[- ]?scroll\w*|parallax (?:gallery|grid|columns?)|masonry (?:that|which) moves?)\b/i,
    pins: false,
    knobs: ["`--drift` (default 14vh): how far the columns travel against each other. 8vh = quiet, 22vh = loud.", "3–4 images per column, mixed aspect ratios (4/5, 1/1, 3/4) so the columns don't line up."],
    mobile: "Two columns, half the drift; the third column is hidden, so put the least important images there.",
    reducedMotion: "A still three-column grid.",
    avoidWhen: "Product grids the visitor must scan to buy (prices must line up), fewer than 7 images.",
    html: `<section class="drift" aria-label="Gallery">
  <div class="drift-col"><figure><img src="…" alt="…"></figure><!-- 3–4 --></div>
  <div class="drift-col drift-col--up"><figure><img src="…" alt="…"></figure><!-- 3–4 --></div>
  <div class="drift-col"><figure><img src="…" alt="…"></figure><!-- 3–4 --></div>
</section>`,
    css: `.drift { --p: .5; --drift: 14vh; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 24px);
  padding: calc(var(--drift) + 4vh) 6vw; overflow: clip; align-items: start; }
.drift-col { display: grid; gap: inherit; will-change: transform; transform: translate3d(0, calc((var(--p) - .5) * var(--drift) * 2), 0); }
.drift-col--up { margin-top: calc(var(--drift) * -.6); transform: translate3d(0, calc((var(--p) - .5) * var(--drift) * -3), 0); }
.drift figure { margin: 0; overflow: hidden; border-radius: var(--radius-image, 0); }
.drift img { display: block; width: 100%; height: auto; }
@media (max-width: 700px) {
  .drift { grid-template-columns: repeat(2, minmax(0, 1fr)); --drift: 7vh; }
  .drift-col:nth-child(3) { display: none; }
}
@media (prefers-reduced-motion: reduce) { .drift-col, .drift-col--up { transform: none; margin-top: 0; } }`,
    js: `(() => {
  const els = document.querySelectorAll('.drift');
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      // 0 when the section enters at the bottom, 1 when it leaves at the top.
      el.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))).toFixed(4));
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();`,
  },
  {
    id: "scrubbed-statement",
    name: "Scrubbed statement",
    what: "One big statement sentence holds on screen while its words light up one by one as the visitor scrolls, like reading along. It turns the brand's point of view into the moment of the page. Words never move, only their opacity changes, so it stays readable.",
    slots: ["story", "features", "proof", "case-study", "cta"],
    bestFor: ["creative-agency", "designer-portfolio", "ai-product", "saas", "architecture-studio", "nonprofit", "law-consulting", "fintech", "developer-tool", "music-artist"],
    personality: ["confident", "editorial", "bold", "minimal", "precise", "dramatic", "premium", "manifesto", "story", "serious"],
    minLevel: "expressive",
    minImages: 0,
    asks: /\b(?:(?:text|words?|letters?) (?:light|fill|highlight|colou?r)s? (?:up )?(?:as|on|while) (?:I |you |the user )?scroll\w*|scroll[- ](?:highlight|reveal)ed? (?:text|words?)|manifesto)\b/i,
    pins: true,
    knobs: ["The sentence: 18–40 words, the brand's actual point of view. Set it at h2 size or larger.", "`--scrub-dim` (default .16): opacity of words not yet read."],
    mobile: "Works on phones; the sentence wraps and still lights up word by word.",
    reducedMotion: "No pinning; the sentence is fully lit.",
    avoidWhen: "A generic slogan (it amplifies weak copy), two statements on one page, or a page that already pins another section.",
    html: `<section class="scrub" aria-labelledby="scrub-label">
  <div class="scrub-stage">
    <p class="scrub-label" id="scrub-label">Label</p>
    <p class="scrub-text">One long, specific sentence that says what you believe and why it matters to this visitor.</p>
  </div>
</section>`,
    css: `.scrub { --p: 1; --scrub-dim: .16; height: 240vh; height: 240svh; position: relative; }
.scrub-stage { position: sticky; top: 0; height: 100vh; height: 100svh; display: grid; align-content: center; gap: 2rem; padding: 0 6vw; }
.scrub-label { margin: 0; color: var(--muted); }
.scrub-text { margin: 0; max-width: 22ch; font-size: clamp(2rem, 5.4vw, 5.5rem); line-height: 1.05; }
.scrub-text .w { opacity: clamp(var(--scrub-dim), calc(var(--p) * var(--n) - var(--i)), 1); }
@media (prefers-reduced-motion: reduce) {
  .scrub { height: auto; }
  .scrub-stage { position: static; height: auto; padding-block: 16vh; }
  .scrub-text .w { opacity: 1; }
}`,
    js: `(() => {
  const el = document.querySelector('.scrub');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const text = el.querySelector('.scrub-text');
  // Wrap each word (whitespace is kept, so wrapping and screen readers are unaffected).
  const words = text.textContent.trim().split(/\\s+/);
  text.innerHTML = words.map((w, i) => '<span class="w" style="--i:' + i + '">' + w.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]) + '</span>').join(' ');
  text.style.setProperty('--n', words.length);
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = el.getBoundingClientRect(), run = r.height - innerHeight;
    // Finish lighting at 85% of the pinned run, so the full sentence holds for a moment.
    el.style.setProperty('--p', run > 0 ? Math.min(1, Math.max(0, -r.top / (run * 0.85))).toFixed(4) : '1');
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();`,
  },
  {
    id: "hover-preview-index",
    name: "Index with floating preview",
    what: "A big typographic list (projects, dishes, rooms, services). Hovering a row floats its image next to the pointer with a soft follow and a clip reveal, and the other rows dim. On touch screens each row shows a small inline thumbnail instead.",
    slots: ["work-index", "menu-list", "case-study", "team", "product-grid", "features"],
    bestFor: ["designer-portfolio", "creative-agency", "architecture-studio", "photographer-portfolio", "restaurant", "music-artist", "furniture-home", "hotel-travel", "law-consulting", "event-conference"],
    personality: ["editorial", "minimal", "confident", "precise", "creative", "premium", "typographic", "calm", "modern", "luxurious", "swiss"],
    minLevel: "subtle",
    minImages: 4,
    asks: /\b(?:hover (?:image|preview|reveal)|image (?:follows?|on hover)|(?:project|work) (?:list|index) (?:with|and) (?:hover|images?))\b/i,
    pins: false,
    knobs: ["4–10 rows. Row = number, name at h3–h2 size, one meta (client · year, or price).", "`--float-w` (default 22vw) sets the preview width."],
    mobile: "No floating image (no pointer): each row shows a 64px thumbnail on the right. Under 480px the meta wraps under the name and the thumbnail is 48px.",
    reducedMotion: "The preview appears in place without following the pointer or animating.",
    avoidWhen: "Rows without a good image each, or lists the visitor must compare (use a table).",
    html: `<section class="index" aria-labelledby="index-title">
  <h2 id="index-title">Selected work</h2>
  <ol class="index-list">
    <li class="index-row"><a href="#">
      <span class="index-n">01</span><span class="index-name">Project name</span><span class="index-meta">Client · 2026</span>
      <img class="index-thumb" src="…" alt="">
    </a></li>
    <!-- 4–10 rows -->
  </ol>
  <figure class="index-float" aria-hidden="true"><img alt=""></figure>
</section>`,
    css: `.index { --float-w: 22vw; position: relative; padding: clamp(64px, 12vh, 140px) 6vw; }
.index-list { list-style: none; margin: 2rem 0 0; padding: 0; border-top: 1px solid var(--border); }
.index-row a { display: grid; grid-template-columns: 3.5rem minmax(0, 1fr) auto 64px; gap: 1rem; align-items: center; padding: clamp(14px, 2.4vh, 28px) 0;
  border-bottom: 1px solid var(--border); color: inherit; text-decoration: none; transition: opacity .4s var(--ease, cubic-bezier(.22, 1, .36, 1)); }
.index-n, .index-meta { color: var(--muted); font-variant-numeric: tabular-nums; }
.index-name { min-width: 0; font-size: clamp(1.6rem, 4vw, 3.6rem); line-height: 1.05; overflow-wrap: break-word; }
.index-thumb { width: 64px; aspect-ratio: 1; object-fit: cover; border-radius: var(--radius-image, 0); }
.index-float { display: none; }
@media (hover: hover) and (pointer: fine) {
  .index-row a { grid-template-columns: 3.5rem minmax(0, 1fr) auto; }
  .index-thumb { display: none; }
  .index-list:hover .index-row a { opacity: .32; }
  .index-list:hover .index-row a:hover, .index-row a:focus-visible { opacity: 1; }
  .index-float { display: block; position: fixed; left: 0; top: 0; z-index: 5; margin: 0; width: var(--float-w); aspect-ratio: 4 / 5; pointer-events: none;
    overflow: hidden; border-radius: var(--radius-image, 0); clip-path: inset(100% 0 0 0); transition: clip-path .55s var(--ease, cubic-bezier(.22, 1, .36, 1)); }
  .index-float.is-on { clip-path: inset(0 0 0 0); }
  .index-float img { width: 100%; height: 100%; object-fit: cover; display: block; }
}
@media (max-width: 480px) {
  .index-row a { grid-template-columns: 2rem minmax(0, 1fr) auto; gap: .25rem .75rem; }
  .index-n { grid-row: 1 / span 2; }
  .index-meta { grid-column: 2; grid-row: 2; }
  .index-thumb { grid-column: 3; grid-row: 1 / span 2; width: 48px; }
}`,
    js: `(() => {
  const idx = document.querySelector('.index');
  if (!idx || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const float = idx.querySelector('.index-float'), img = float.querySelector('img');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, y = 0, fx = 0, fy = 0, raf = 0;
  const loop = () => {
    fx += (x - fx) * (still ? 1 : 0.14); fy += (y - fy) * (still ? 1 : 0.14);
    float.style.transform = 'translate3d(' + fx + 'px,' + fy + 'px,0)';
    raf = Math.abs(x - fx) + Math.abs(y - fy) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  const place = (e) => {
    const w = float.offsetWidth, h = float.offsetHeight;
    x = Math.min(innerWidth - w - 16, e.clientX + 24); y = Math.min(innerHeight - h - 16, Math.max(16, e.clientY - h / 2));
    if (!raf) raf = requestAnimationFrame(loop);
  };
  idx.querySelectorAll('.index-row a').forEach((a) => {
    const src = a.querySelector('.index-thumb')?.getAttribute('src');
    a.addEventListener('pointerenter', (e) => { if (src) img.src = src; if (!float.classList.contains('is-on')) { fx = e.clientX + 24; fy = e.clientY; } float.classList.add('is-on'); place(e); });
    a.addEventListener('pointermove', place);
  });
  idx.querySelector('.index-list').addEventListener('pointerleave', () => float.classList.remove('is-on'));
})();`,
  },
];

export function getMoment(id: string): Moment | undefined {
  return MOMENTS.find((m) => m.id === id);
}
