// Signature scroll moments: the one or two scroll behaviours a visitor remembers
// (a menu that turns sideways, full-screen trip photos that change every few scrolls).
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
  /** pins a section (only one pinned mechanism per page) */
  pins: boolean;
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
    bestFor: ["restaurant", "coffee-cafe", "fashion-ecommerce", "creative-agency", "architecture-studio", "music-artist", "hotel-travel", "furniture-home", "designer-portfolio", "photographer-portfolio", "event-conference"],
    personality: ["expressive", "playful", "bold", "creative", "modern", "cinematic", "immersive", "gen-z", "warm", "fun"],
    minLevel: "expressive",
    asks: /\b(?:horizontal(?:ly)? scroll\w*|side(?:ways|-?scroll\w*)|scroll(?:s|ing)? (?:sideways|horizontal\w*))\b/i,
    pins: true,
    knobs: ["Item width: `flex-basis` on `.rail-item` (keep 4–10 items; fewer than 4 doesn't need a rail).", "`--rail-gap` sets the spacing between items."],
    mobile: "Below 900px it never pins: the row becomes a native swipe strip with scroll-snap (what phone users expect).",
    reducedMotion: "Same as mobile: a native, keyboard- and swipe-scrollable strip. No pinning, no transform.",
    avoidWhen: "Catalogues the visitor must filter or compare, fewer than 4 items, or a page that already pins another section.",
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
    name: "Pinned image sequence",
    what: "Full-screen images held in place while the visitor scrolls; the image changes only after several scroll steps (default 3 wheel notches), with a slow crossfade, a counter and a caption. It feels like turning the pages of a photo book, never a flickering slideshow.",
    slots: ["gallery", "work-index", "case-study", "story", "product-grid"],
    bestFor: ["hotel-travel", "photographer-portfolio", "real-estate", "architecture-studio", "wedding", "restaurant", "automotive", "furniture-home", "jewelry", "fashion-ecommerce", "designer-portfolio"],
    personality: ["cinematic", "calm", "luxurious", "premium", "immersive", "editorial", "story", "adventurous", "slow", "dramatic", "timeless"],
    minLevel: "expressive",
    asks: /\b(?:full[- ]?screen (?:images?|photos?|gallery)|(?:images?|photos?|pictures?)[\w\s]{0,30}?full[- ]?screen|(?:images?|photos?|pictures?)[\w\s]{0,30}?change[\w\s]{0,12}?scroll|pinned (?:images?|gallery|photos?)|scroll[- ]?(?:story|telling)|image (?:sequence|story)|photo ?book)\b/i,
    pins: true,
    knobs: ["`--scrolls-per-image` on `.seq` (default 3): how many wheel notches (≈100px each) before the next image. 2 = brisk, 4–5 = slow and editorial.", "Use 3–7 images. Caption = place + one concrete detail, not a slogan."],
    mobile: "Pinned on phones too (a swipe moves about one step), because full-screen photos are the point. The scrim keeps captions readable on any photo.",
    reducedMotion: "No pinning: the images become a plain vertical list of full-width figures with their captions.",
    avoidWhen: "Fewer than 3 strong photos, product shots the visitor must compare, or a page that already pins another section.",
    html: `<section class="seq" aria-label="Featured" style="--scrolls-per-image: 3">
  <div class="seq-stage">
    <figure class="seq-frame is-on">
      <img src="…" alt="Describe the photo">
      <figcaption><span class="seq-n">01</span> Place — one concrete detail</figcaption>
    </figure>
    <!-- 3–7 figures -->
    <p class="seq-count" aria-hidden="true"><span class="seq-now">01</span> / 05</p>
  </div>
</section>`,
    css: `.seq { position: relative; }
.seq-frame { margin: 0 0 4vh; }
.seq-frame img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
.seq-frame figcaption { padding: 12px 6vw 0; }
.seq-n { font-variant-numeric: tabular-nums; color: var(--muted); margin-right: .5em; }
.seq-count { display: none; }
/* Pinned mode: JS adds .is-pinned (motion allowed) and sets the section height. */
.seq.is-pinned .seq-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: var(--neutral-950); }
.seq.is-pinned .seq-stage::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to top, color-mix(in oklch, var(--neutral-950) 62%, transparent), transparent 45%); }
.seq.is-pinned .seq-frame { position: absolute; inset: 0; margin: 0; opacity: 0; transition: opacity .9s var(--ease, cubic-bezier(.22, 1, .36, 1)); }
.seq.is-pinned .seq-frame img { height: 100%; aspect-ratio: auto; transform: scale(1.06); transition: transform 1.8s var(--ease, cubic-bezier(.22, 1, .36, 1)); }
.seq.is-pinned .seq-frame.is-on { opacity: 1; }
.seq.is-pinned .seq-frame.is-on img { transform: scale(1); }
.seq.is-pinned .seq-frame figcaption { position: absolute; left: 6vw; right: 30vw; bottom: 6vh; z-index: 1; padding: 0; color: var(--neutral-50); }
.seq.is-pinned .seq-n { color: inherit; opacity: .7; }
.seq.is-pinned .seq-count { display: block; position: absolute; right: 6vw; bottom: 6vh; z-index: 2; margin: 0; color: var(--neutral-50); font-variant-numeric: tabular-nums; }`,
    js: `(() => {
  const seq = document.querySelector('.seq');
  if (!seq) return;
  const frames = [...seq.querySelectorAll('.seq-frame')], now = seq.querySelector('.seq-now');
  const mq = matchMedia('(prefers-reduced-motion: no-preference)');
  const NOTCH = 100; // px per mouse-wheel notch in most browsers
  let step = 300, idx = -1, ticking = false;
  const show = (i) => {
    if (i === idx) return;
    idx = i;
    frames.forEach((f, k) => f.classList.toggle('is-on', k === i));
    if (now) now.textContent = String(i + 1).padStart(2, '0');
  };
  const update = () => {
    ticking = false;
    if (!seq.classList.contains('is-pinned')) return;
    const y = -seq.getBoundingClientRect().top;
    show(Math.min(frames.length - 1, Math.max(0, Math.floor(y / step))));
  };
  const measure = () => {
    step = (parseFloat(getComputedStyle(seq).getPropertyValue('--scrolls-per-image')) || 3) * NOTCH;
    // Every image gets one step; the last one holds for an extra step before the page moves on.
    seq.style.height = seq.classList.contains('is-pinned') ? 'calc(100svh + ' + step * frames.length + 'px)' : '';
    update();
  };
  const set = () => {
    seq.classList.toggle('is-pinned', mq.matches);
    idx = -1;
    if (mq.matches) show(0); else frames.forEach((f) => f.classList.add('is-on'));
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
    asks: /\b(?:stack(?:ed|ing)? (?:cards?|sections?|panels?)|cards? (?:stack|pile)|sticky (?:cards?|sections?|panels?))\b/i,
    pins: false,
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
];

export function getMoment(id: string): Moment | undefined {
  return MOMENTS.find((m) => m.id === id);
}
