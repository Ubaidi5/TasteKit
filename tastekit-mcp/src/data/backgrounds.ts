// The backgrounds catalog: the surfaces sections sit on, from quiet to living. Paper grain and a halftone ramp, a tonal
// wash, a soft mesh and a sky that follows the visitor's clock, a dot grid, a blueprint and contour lines, a spotlight
// that follows the pointer, a glow behind the product, rays from above and window light across a wall, colour fields
// drifting, a liquid gradient and silk folding on the GPU, a starfield, a dithered field and a field of characters, the
// client's photo as a duotone or under a wash, a film under a scrim, frosted glass over colour, terrazzo and marble.
// The AI default is the opposite of a surface: a purple-to-blue blob behind every section, a glowing dot grid behind
// the hero, three animated shaders on one page, and grey text on a busy gradient. Each recipe here is one surface: what
// it is, the briefs and feels it fits (and where it is wrong), the build in plain CSS/SVG or a small vanilla canvas or
// WebGL program (no library), the palette tokens it reads (it recolours with the brand, never a hard-coded colour), the
// contrast rule and the scrim text needs, the performance budget (GPU cost, pause off-screen and in a hidden tab, pixel
// ratio cap, a static poster when WebGL is missing), the reduced-motion and reduced-transparency plans, the phone plan
// and where on the page it belongs.
// Studied from 731 Dribbble shots (25 searches: gradient background website, aurora background, gradient mesh hero,
// noise texture website, grain gradient landing page, shader gradient website, webgl background hero, dot grid
// background landing, grid background saas, blueprint website design, topographic background website, halftone website,
// duotone website, light leak website, spotlight cursor website, glassmorphism background, starfield website, particles
// background landing page, ascii website, dither website, marble texture website, terrazzo website, sky gradient
// website, video background website hero, conic gradient glow product), 175 looked at closely on contact sheets, about
// 80 ideas noted. Patterns only: no shot's copy, imagery or code is used. Every shader, canvas program and SVG here is
// written for TasteKit (no third-party code; @paper-design/shaders was not used).
//
// Rules that hold for every recipe:
//  - One background owns the page's surface. At most ONE living (animated) background per page, in one section (the
//    hero, or the closing band), never on the section of a motion story or a pinned moment, never behind long text.
//  - Colours come only from the palette tokens (--bg, --text, --accent, --highlight, --primary-*, --secondary-*,
//    --neutral-*), so it recolours with the brand and with the theme.
//  - Text on it keeps WCAG AA (4.5:1 for body text), with the scrim the recipe names.

export type BgKind = "static" | "reactive" | "living";
export type BgEngine = "css" | "svg" | "css-js" | "canvas" | "webgl" | "video";
/** How the picker may offer it: as a quiet default, when niche and feel fit, or only when asked. */
export type BgOffer = "default" | "fit" | "living" | "ask";
/** Where on a page it belongs; the first in a recipe's list is its default. */
export type BgPlacement = "page" | "hero" | "section" | "cards";
/** Whose colours the surface follows: the page theme, or always light / always dark (a band). */
export type BgSurface = "page" | "light" | "dark";
export type BgCost = "none" | "low" | "medium" | "high";

export const BG_PLACEMENTS: Record<BgPlacement, string> = {
  page: "The whole page: one fixed layer under every section (`.bg--page`). Only quiet static surfaces go here.",
  hero: "The hero only: the first screen carries it, the page below goes back to plain --bg.",
  section: "One band: the closing call, a statement or the footer's band. A louder surface, once.",
  cards: "Behind cards or one panel: the surface frames a block of content that sits on a solid or frosted card.",
};

/** One contrast check: the text colour, every colour the surface reaches under the text block (area average for fine
 *  patterns), and the scrim between them. Values are CSS colours built from tokens: var(--x), color-mix(in oklch|srgb,
 *  A p%, B) or a literal for a photo's worst case. */
export interface BgContrastCheck {
  label: string;
  ink: string;
  stops: string[];
  scrim?: { color: string; alpha: number };
}

export interface BgFamily {
  id: string;
  name: string;
  idea: string;
}

export interface BackgroundRecipe {
  id: string;
  family: string;
  name: string;
  /** one sentence: what the visitor sees */
  summary: string;
  kind: BgKind;
  engine: BgEngine;
  offer: BgOffer;
  where: BgPlacement[];
  surface: BgSurface;
  /** 1 barely there · 2 noticeable · 3 the loudest thing on the page */
  loud: 1 | 2 | 3;
  /** the checkable part of `wrong`: directions this surface is never offered on unasked */
  wrongDirections?: string[];
  /** needs a brand hue (wrong for an ink-only colour system or a grey palette) */
  needsHue?: boolean;
  bestFor: string[];
  avoidNiches: string[];
  personality: string[];
  /** the briefs, directions and feels it fits, in words */
  fits: string;
  /** where it is wrong */
  wrong: string;
  /** the palette tokens it reads */
  tokens: string[];
  html: string;
  css: string;
  /** the JS it needs (living and reactive recipes); living ones use the shared runtime BG_RUNTIME */
  js?: string;
  checks: BgContrastCheck[];
  /** the contrast rule in words, with the scrim */
  contrast: string;
  cost: BgCost;
  /** the performance budget */
  perf: string;
  /** prefers-reduced-motion (and prefers-reduced-transparency where it applies) */
  reduced: string;
  /** the 375px plan */
  phone: string;
  donts: string[];
  seenOn: string;
}

export const BG_FAMILIES: BgFamily[] = [
  { id: "paper", name: "Paper & print", idea: "Flat colour that feels printed: a grain you only notice when it is gone, a halftone ramp off a press." },
  { id: "gradient", name: "Quiet gradients", idea: "Colour that shifts across the surface without moving: a tonal wash, a soft mesh, a sky that follows the visitor's clock." },
  { id: "lines", name: "Lines & grids", idea: "Structure drawn on the surface: a fading dot grid, a blueprint, contour lines." },
  { id: "light", name: "Light", idea: "Light falling on the surface: a spotlight that follows the pointer, a glow behind the product, rays from above, a window's light across the wall." },
  { id: "living", name: "Living colour", idea: "Colour that moves on its own: soft fields drifting, a liquid gradient, silk or metal folding. One per page, in one section." },
  { id: "particles", name: "Particles, dither & code", idea: "Points and characters: a starfield, a dithered field, a field of ASCII that breathes." },
  { id: "photo", name: "Photo & video", idea: "The client's own photo or film as the surface, with the wash that keeps text readable." },
  { id: "material", name: "Material", idea: "A surface you could touch: frosted glass over colour, terrazzo, marble." },
];

/** Rules every background keeps. */
export const BG_RULES: string[] = [
  "One background owns the page's surface. At most one LIVING background per page, in one section (the hero or the closing band); it never shares a section with a motion story or a pinned scroll moment, and never sits behind long body text.",
  "Colours come only from the palette tokens (--bg, --text, --accent, --highlight, --secondary, --primary-*, --secondary-*, --neutral-*), mixed with color-mix(); no hex in the recipe, so it follows the brand and the theme. Shaders read the same tokens through the runtime.",
  "Text on it keeps WCAG AA: 4.5:1 for body text against every colour the surface reaches under the text block (the area average for fine patterns), with the recipe's scrim when the surface alone can't hold it. Check it in light and in dark.",
  "Living backgrounds start only when their section is near the screen, pause off screen and in a hidden tab, cap the frame rate (30 fps, 24 on phones) and the pixel ratio (1.5, shaders drawn at half size), and keep a static CSS poster under the canvas for no WebGL, a lost context, Save-Data and low-memory phones.",
  "prefers-reduced-motion (and a site motion switch, `<html data-motion=\"reduce\">`) shows ONE still frame: no drift, no follow, no autoplay. prefers-reduced-transparency turns frosted glass and washes opaque.",
  "Backgrounds are aria-hidden decoration (`.bg-art`), never content: nothing a visitor needs is in them, and the section reads the same with them switched off.",
  "Quiet first: most pages get a surface you barely notice (paper grain, a tonal wash, a soft mesh). Loud surfaces (blueprint, glow, rays, photo, film) go in one section; living ones only on an expressive or cinematic page, or when asked.",
];

/** Rules every background keeps at 375px. */
export const BG_PHONE_RULES: string[] = [
  "Lighter on a phone: fewer layers, smaller blur radii (≤ 24px; never a 100px blur on a full-screen layer), fewer particles, shaders at a lower resolution and 24 fps, and a static frame on low-memory phones or Save-Data.",
  "Never wider than the screen: art layers are clipped by the section (`overflow: clip`), nothing scrolls the page sideways.",
  "Pointer effects have no hover on a phone: the spotlight rests in one place, tilts and parallax are off.",
  "Text moves to where the surface is calmest (usually the top or bottom third) and keeps its scrim; at 375px the scrim often needs to cover more of the frame than on desktop.",
  "Size full-screen surfaces with svh so the browser bar showing and hiding doesn't make them jump.",
];

/** Shared HTML skeleton and base CSS every recipe builds on. */
export const BG_BASE = {
  html: `<section class="bg bg-RECIPE">
  <div class="bg-art" aria-hidden="true"><!-- the surface's layers --></div>
  <div class="bg-content"><!-- the section's real content --></div>
</section>`,
  css: `.bg { position: relative; isolation: isolate; overflow: clip; background: var(--bg); color: var(--text); }
.bg > .bg-art, .bg > .bg-scrim { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.bg--page > .bg-art { position: fixed; }
.bg-art > canvas, .bg-art > video, .bg-art > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.bg-art > canvas { opacity: 0; transition: opacity .8s; }
.bg-art > canvas.is-on { opacity: 1; }
.bg.is-paused * { animation-play-state: paused !important; }
.bg-content { position: relative; }`,
};

/** The shared runtime for living backgrounds (WebGL, canvas and CSS-animated): plain JS, about 3 KB minified. */
export const BG_RUNTIME = `// TasteKit background runtime. Mount with BG.webgl(el, opts), BG.canvas(el, opts) or BG.css(el).
// Starts only when the section is near the screen, pauses off screen and in a hidden tab, caps the frame rate and the
// pixel ratio, draws ONE still frame under prefers-reduced-motion (or <html data-motion="reduce">), on Save-Data and on
// low-memory phones, and keeps the CSS poster when WebGL is missing or its context is lost. Colours are read from the
// section's CSS custom properties, so the surface follows the palette; call BG.refresh() after a theme change.
const BG = (() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => rm.matches || document.documentElement.dataset.motion === 'reduce';
  const frugal = () => !!(navigator.connection && navigator.connection.saveData) || (navigator.deviceMemory || 8) <= 2;
  const runs = new Set();
  const api = { max: 2, runs: runs, held: false, still: still };
  let live = 0, cx = null;
  function rgb(el, name) {
    const i = document.createElement('i');
    i.style.cssText = 'position:absolute;width:0;height:0;color:var(' + name + ')';
    el.appendChild(i); const c = getComputedStyle(i).color; i.remove();
    cx = cx || Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data; return [d[0] / 255, d[1] / 255, d[2] / 255];
  }
  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  function Run(el, o, kind) {
    this.el = el; this.o = o; this.kind = kind; this.art = el.querySelector('.bg-art') || el;
    this.vis = false; this.on = false; this.t = 0; this.last = 0; this.fps = 0; this.n = 0; this.tick = 0; this.raf = 0; this.c = null; this.gl = null; this.off = 0;
    this.colors = (o.colors || []).map((n) => rgb(el, n));
  }
  Run.prototype.size = function () {
    const r = this.art.getBoundingClientRect(), phone = innerWidth < 600;
    const k = Math.min(devicePixelRatio || 1, this.o.dpr || 1.5) * (this.o.scale || 1) * (phone ? (this.o.phoneScale || .75) : 1);
    const w = Math.max(1, Math.round(r.width * k)), h = Math.max(1, Math.round(r.height * k));
    if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; this.fresh = true; }
  };
  Run.prototype.start = function () {
    if (this.kind === 'css') return true;
    if (this.c) return true;
    if (this.kind === 'webgl' && live >= api.max) { this.el.dataset.bg = 'waiting'; return false; }
    const c = this.c = document.createElement('canvas');
    this.art.appendChild(c);
    if (this.kind === 'webgl') {
      const gl = c.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' });
      if (!gl || !this.program(gl)) { c.remove(); this.c = null; this.el.dataset.bg = 'poster'; return false; }
      this.gl = gl; live++;
      c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (this.gl) { this.gl = null; live--; } this.pause(); c.remove(); this.c = null; this.el.dataset.bg = 'poster'; });
    } else this.ctx = c.getContext('2d');
    this.size();
    return true;
  };
  Run.prototype.program = function (gl) {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
    const v = sh(gl.VERTEX_SHADER, VERT), f = sh(gl.FRAGMENT_SHADER, this.o.frag);
    if (!v || !f) return false;
    const p = gl.createProgram(); gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false;
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    this.u = { res: gl.getUniformLocation(p, 'u_res'), t: gl.getUniformLocation(p, 'u_t'), c: [1, 2, 3, 4].map((i) => gl.getUniformLocation(p, 'u_c' + i)) };
    return true;
  };
  Run.prototype.draw = function () {
    if (!this.c) return;
    this.size();
    if (this.gl) {
      const gl = this.gl;
      gl.viewport(0, 0, this.c.width, this.c.height);
      gl.uniform2f(this.u.res, this.c.width, this.c.height); gl.uniform1f(this.u.t, this.t);
      this.u.c.forEach((u, i) => u && this.colors[i] && gl.uniform3fv(u, this.colors[i]));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else if (this.ctx) {
      if (this.fresh && this.o.init) this.o.init(this, this.ctx);
      this.o.draw(this, this.ctx, this.t);
    }
    this.fresh = false;
    this.c.classList.add('is-on');
  };
  Run.prototype.frame = function (now) {
    this.raf = 0;
    if (!this.on) return;
    const fps = (innerWidth < 600 && this.o.phoneFps) || this.o.fps || 30;
    if (now - this.last >= 1000 / fps - 2) {
      this.t += this.last ? Math.min(now - this.last, 100) / 1000 : 0; this.last = now;
      this.draw(); this.n++;
      if (now - this.tick >= 1000) { this.fps = Math.round(this.n * 1000 / (now - this.tick)); this.n = 0; this.tick = now; }
    }
    this.raf = requestAnimationFrame((x) => this.frame(x));
  };
  Run.prototype.play = function () {
    clearTimeout(this.off);
    if (!this.vis || api.held || document.hidden) return this.pause();
    if (!this.start()) return;
    if (this.kind === 'css') { const s = still() || frugal(); this.el.classList.toggle('is-paused', s); this.el.dataset.bg = s ? 'still' : 'live'; this.on = !s; return; }
    if (still() || frugal()) { this.pause(); this.t = this.o.still || 8; this.fresh = true; this.draw(); this.el.dataset.bg = 'still'; return; }
    this.el.dataset.bg = 'live';
    if (!this.on) { this.on = true; this.last = 0; this.n = 0; this.tick = performance.now(); this.raf = requestAnimationFrame((x) => this.frame(x)); }
  };
  Run.prototype.pause = function () {
    this.on = false; cancelAnimationFrame(this.raf); this.raf = 0; this.fps = 0;
    if (this.kind === 'css') this.el.classList.add('is-paused');
    if (this.el.dataset.bg === 'live') this.el.dataset.bg = 'paused';
  };
  Run.prototype.release = function () {
    this.pause();
    if (this.gl) { const gl = this.gl; this.gl = null; live--; const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); }
    if (this.c) { this.c.remove(); this.c = null; this.ctx = null; }
    if (this.kind !== 'css') this.el.dataset.bg = 'poster';
    kick();
  };
  function kick() { runs.forEach((r) => { if (r.vis && !r.c && r.kind === 'webgl') r.play(); }); }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const r = e.target.__bg; if (!r) return;
    r.vis = e.isIntersecting;
    if (r.vis) r.play();
    else { r.pause(); clearTimeout(r.off); r.off = setTimeout(() => !r.vis && r.release(), 4000); }
  }), { rootMargin: '120px 0px' });
  function mount(el, o, kind) {
    if (el.__bg) return el.__bg;
    const r = new Run(el, o || {}, kind); el.__bg = r; runs.add(r); io.observe(el); return r;
  }
  const all = (f) => runs.forEach((r) => r.vis && f(r));
  document.addEventListener('visibilitychange', () => all((r) => r.play()));
  rm.addEventListener('change', () => all((r) => r.play()));
  new MutationObserver(() => all((r) => r.play())).observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  api.webgl = (el, o) => mount(el, o, 'webgl');
  api.canvas = (el, o) => mount(el, o, '2d');
  api.css = (el) => mount(el, {}, 'css');
  api.refresh = () => runs.forEach((r) => { r.colors = (r.o.colors || []).map((n) => rgb(r.el, n)); r.fresh = true; if (r.c && !r.on) r.draw(); });
  api.hold = (on) => { api.held = !!on; all((r) => r.play()); };
  api.unmount = (el) => { const r = el.__bg; if (!r) return; r.release(); io.unobserve(el); runs.delete(r); delete el.__bg; };
  return api;
})();`;

// ---------- SVG assets, all used as masks so a token colours them ----------
const svgUrl = (s: string) => `url("data:image/svg+xml,${s.replace(/"/g, "'").replace(/\s*\n\s*/g, " ").replace(/[<>#%{}]/g, (c) => encodeURIComponent(c))}")`;

/** Fine grain: fractal noise moved into the alpha channel, so `background: <token>` + this mask gives coloured grain. */
export const GRAIN = /* @__PURE__ */ svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="g" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.2 0 0 0 -.85"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>`);

/** A small seeded random, so generated SVGs are the same on every build. */
function seeded(n: number) {
  let s = n >>> 0;
  return () => ((s = (Math.imul(s ^ (s >>> 15), 2246822507) + 0x9e3779b9) >>> 0) / 4294967296);
}
const f0 = (n: number) => Math.round(n);

/** Contour rings around three hills, drawn as smooth closed paths (they never cross). */
function contourSvg(): string {
  const hills = [
    { x: 430, y: 390, rings: 9, step: 36, ph: 0.4 },
    { x: 1230, y: 660, rings: 8, step: 38, ph: 2.1 },
    { x: 1190, y: 110, rings: 4, step: 34, ph: 4.0 },
  ];
  const paths: string[] = [];
  for (const h of hills) {
    for (let k = 1; k <= h.rings; k++) {
      const R = k * h.step + 6;
      const pts: Array<[number, number]> = [];
      const N = 36;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        const r = R * (1 + 0.1 * Math.sin(3 * a + h.ph + k * 0.32) + 0.05 * Math.sin(5 * a - h.ph * 1.3 - k * 0.18) + 0.06 * Math.sin(2 * a + h.ph * 0.7));
        pts.push([h.x + r * Math.cos(a), h.y + r * Math.sin(a) * 0.82]);
      }
      const mid = (p: [number, number], q: [number, number]) => `${f0((p[0] + q[0]) / 2)} ${f0((p[1] + q[1]) / 2)}`;
      let d = `M${mid(pts[N - 1], pts[0])}`;
      for (let i = 0; i < N; i++) d += `Q${f0(pts[i][0])} ${f0(pts[i][1])} ${mid(pts[i], pts[(i + 1) % N])}`;
      paths.push(d + "Z");
    }
  }
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#000" stroke-width="1.4"><path d="${paths.join("")}"/></svg>`);
}
export const CONTOURS = /* @__PURE__ */ contourSvg();

/** Terrazzo chips: three tiles of irregular stone chips, one per chip colour. */
function chipsSvg(seed: number, count: number, rMin: number, rMax: number): string {
  const rand = seeded(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const cx = 18 + rand() * 284, cy = 18 + rand() * 284, r = rMin + rand() * (rMax - rMin), n = 5 + Math.floor(rand() * 3), rot = rand() * 6.28;
    for (let k = 0; k < n; k++) {
      const a = rot + (k / n) * Math.PI * 2, rr = r * (0.6 + rand() * 0.5);
      d += `${k ? "L" : "M"}${f0(cx + rr * Math.cos(a))} ${f0(cy + rr * Math.sin(a))}`;
    }
    d += "Z";
  }
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320"><path d="${d}"/></svg>`);
}
export const CHIPS = [/* @__PURE__ */ chipsSvg(11, 9, 7, 15), /* @__PURE__ */ chipsSvg(29, 14, 4, 9), /* @__PURE__ */ chipsSvg(53, 22, 2, 4.5)];

/** Marble veins: stretched fractal noise, a thin band of it kept and moved into alpha. */
export const MARBLE = /* @__PURE__ */ svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><filter id="m" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".0026 .0072" numOctaves="5" seed="7"/><feComponentTransfer><feFuncR type="table" tableValues="0 0 0 0 0 .15 1 .15 0 0 0 0 0"/></feComponentTransfer><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0"/></filter><rect width="100%" height="100%" filter="url(#m)"/></svg>`);
/** Marble clouds: the soft cloudy body under the veins. */
export const MARBLE_CLOUD = /* @__PURE__ */ svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><filter id="c" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".0016 .004" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 0 0 0 -.6"/></filter><rect width="100%" height="100%" filter="url(#c)"/></svg>`);

/** A blueprint's drawing: a part in elevation with centre lines and a dimension line. */
export const DRAWING = /* @__PURE__ */ svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" fill="none" stroke="#000" stroke-width="1.2"><circle cx="300" cy="300" r="190"/><circle cx="300" cy="300" r="120"/><circle cx="300" cy="300" r="46"/><path d="M60 300H540M300 60V540" stroke-dasharray="14 6 3 6"/><path d="M110 300a190 190 0 0 1 190-190" stroke-width="3"/><path d="M110 580H490M110 570v20M490 570v20M120 580l14-5v10zM480 580l-14-5v10z"/><path d="M430 170l60-60h70"/><circle cx="430" cy="170" r="5"/><path d="M180 420h-70v80h80v-70"/></svg>`);

// ---------- shaders (GLSL ES 1.0, WebGL 1) ----------
const NOISE_GLSL = `float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}`;

const LIQUID_FRAG = `precision mediump float;
uniform vec2 u_res;uniform float u_t;uniform vec3 u_c1,u_c2,u_c3;
${NOISE_GLSL}
void main(){
  vec2 uv=gl_FragCoord.xy/u_res;vec2 p=uv*vec2(u_res.x/u_res.y,1.)*1.5;float t=u_t*.045;
  vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));
  vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+.6*t),fbm(p+3.*q+vec2(8.3,2.8)-.5*t));
  float f=fbm(p+2.6*r);
  vec3 c=mix(u_c3,u_c1,smoothstep(.28,.72,f));
  c=mix(c,u_c2,smoothstep(.35,.9,length(q-.5)*1.6)*.85);
  c+=(h(gl_FragCoord.xy+fract(u_t))-.5)*.012;
  gl_FragColor=vec4(c,1.);
}`;

const SILK_FRAG = `precision mediump float;
uniform vec2 u_res;uniform float u_t;uniform vec3 u_c1,u_c2,u_c3;
float fold(vec2 p,float t){return sin(p.x*1.1+sin(p.y*1.6+t)*1.5+t*.5)+.55*sin(p.y*2.1-p.x*.7+t*.8)+.25*sin((p.x+p.y)*3.1-t*.6);}
void main(){
  vec2 uv=gl_FragCoord.xy/u_res;vec2 p=uv*vec2(u_res.x/u_res.y,1.)*2.6;float t=u_t*.16;
  float a=fold(p,t),e=.02;
  vec2 g=vec2(fold(p+vec2(e,0.),t)-a,fold(p+vec2(0.,e),t)-a)/e;
  vec3 nr=normalize(vec3(-g*.32,1.));vec3 L=normalize(vec3(-.45,.55,.7));
  float d=max(dot(nr,L),0.);float s=pow(max(reflect(-L,nr).z,0.),24.);
  vec3 base=mix(u_c1,u_c2,smoothstep(-1.4,1.6,a));
  vec3 c=base*(.45+.65*d)+u_c3*s*.55;
  c=mix(c,u_c1,smoothstep(.55,1.,1.-uv.x)*.35);
  gl_FragColor=vec4(c,1.);
}`;

const DITHER_FRAG = `precision mediump float;
uniform vec2 u_res;uniform float u_t;uniform vec3 u_c1,u_c2;
${NOISE_GLSL}
float m2(vec2 a){return 2.*abs(a.x-a.y)+a.y;}
float bayer4(vec2 p){vec2 a=mod(floor(p),4.);return(4.*m2(mod(a,2.))+m2(floor(a/2.))+.5)/16.;}
void main(){
  float px=3.;vec2 cell=floor(gl_FragCoord.xy/px);vec2 uv=cell*px/u_res;
  vec2 p=uv*vec2(u_res.x/u_res.y,1.)*2.2;float t=u_t*.06;
  float v=fbm(p+vec2(t,-t*.6)+fbm(p*1.7-t)*1.2);
  v=smoothstep(.25,.85,v)*(.35+.65*uv.y);
  gl_FragColor=vec4(v>bayer4(cell)?u_c2:u_c1,1.);
}`;

const webglJs = (cls: string, colors: string[], frag: string, extra: string) =>
  `document.querySelectorAll('.${cls}').forEach((el) => BG.webgl(el, {\n  colors: ${JSON.stringify(colors).replace(/"/g, "'")},\n  ${extra}\n  frag: \`${frag}\`,\n}));`;

const RM = `@media (prefers-reduced-motion: reduce)`;

export const BG_RECIPES: BackgroundRecipe[] = [
  // ---------------- Paper & print ----------------
  {
    id: "paper-grain",
    family: "paper",
    name: "Paper grain",
    summary: "The page colour with a fine grain in the ink colour at 8%: flat colour stops looking like a screen and starts looking printed.",
    kind: "static", engine: "svg", offer: "default", where: ["page", "hero"], surface: "page", loud: 1,
    bestFor: ["coffee-cafe", "restaurant", "wedding", "law-consulting", "architecture-studio", "photographer-portfolio", "designer-portfolio", "nonprofit", "furniture-home", "creative-agency", "music-artist", "jewelry", "hotel-travel"],
    avoidNiches: [],
    personality: ["editorial", "warm", "crafted", "calm", "analog", "timeless", "minimal", "organic", "heritage", "moody"],
    fits: "Almost every brand: editorial, crafted, calm and warm directions, light or dark. The safest surface there is, and the one most pages should get.",
    wrong: "Flat, material or neumorphic styles that need perfectly clean planes; grain on top of photos or inside small cards.",
    tokens: ["--bg", "--text"],
    html: `<body class="bg bg--page bg-paper-grain">
  <div class="bg-art" aria-hidden="true"></div>
  <!-- the page -->
</body>`,
    css: `.bg-paper-grain { background: var(--bg); }
.bg-paper-grain > .bg-art { background: var(--text); opacity: .08;
  -webkit-mask: ${GRAIN} 0 0 / 180px; mask: ${GRAIN} 0 0 / 180px; }
@media (max-width: 600px) { .bg-paper-grain > .bg-art { opacity: .07; } }`,
    checks: [{ label: "Body text on the page", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, var(--text) 8%, var(--bg))"] }],
    contrast: "--text on --bg already passes; the grain adds at most 8% of the ink colour, so no scrim. Keep the grain off photos and out of small cards.",
    cost: "none",
    perf: "One fixed layer with a 180px SVG noise tile used as a mask: painted once, no animation, no JS. Under 1 KB.",
    reduced: "Nothing moves; nothing to change.",
    phone: "The same grain at 7%: a fixed layer, no blur, no cost.",
    donts: ["Never animate the grain (VHS flicker) or add chromatic aberration.", "Never stack it with another texture (dot grid, halftone) on the same page.", "Never above 10% opacity: if you see it at arm's length on a phone, it is too strong."],
    seenOn: "The grain gradient and noise texture searches; the grain layer on Vercel and PostHog style dev sites and on most editorial portfolios.",
  },
  {
    id: "halftone-ramp",
    family: "paper",
    name: "Halftone ramp",
    summary: "Dots on a press grid that grow from nothing to large toward one corner, like a newspaper's halftone screen.",
    kind: "static", engine: "css", offer: "fit", where: ["section", "hero"], surface: "page", loud: 2,
    bestFor: ["music-artist", "event-conference", "kids-toys", "creative-agency", "designer-portfolio", "edtech", "nonprofit"],
    avoidNiches: ["jewelry", "law-consulting", "health-clinic", "wedding"],
    personality: ["retro", "bold", "playful", "zine", "print", "loud", "graphic", "energetic", "pop"],
    fits: "Zine, gig poster, comic and print-shop directions: a music release, a festival, a kids' brand, a studio with a graphic voice.",
    wrong: "Luxury, clinical and legal briefs (it reads as cheap print); behind body text in its dense corner.",
    tokens: ["--bg", "--accent", "--text"],
    html: `<section class="bg bg-halftone-ramp">
  <div class="bg-art" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-halftone-ramp { --dot: color-mix(in oklch, var(--accent) 60%, var(--bg)); --pitch: 14px; }
.bg-halftone-ramp > .bg-art > i { position: absolute; inset: 0;
  background: radial-gradient(circle, var(--dot) calc(var(--r) - .5px), transparent var(--r)) 0 0 / var(--pitch) var(--pitch);
  -webkit-mask: radial-gradient(circle at 100% 100%, #000 var(--to), transparent calc(var(--to) + 1px));
  mask: radial-gradient(circle at 100% 100%, #000 var(--to), transparent calc(var(--to) + 1px)); }
.bg-halftone-ramp > .bg-art > i:nth-child(1) { --r: 1.2px; --to: 72%; }
.bg-halftone-ramp > .bg-art > i:nth-child(2) { --r: 2.2px; --to: 54%; }
.bg-halftone-ramp > .bg-art > i:nth-child(3) { --r: 3.3px; --to: 40%; }
.bg-halftone-ramp > .bg-art > i:nth-child(4) { --r: 4.6px; --to: 28%; }
.bg-halftone-ramp > .bg-art > i:nth-child(5) { --r: 6.2px; --to: 17%; }
@media (max-width: 600px) { .bg-halftone-ramp { --pitch: 11px; } .bg-halftone-ramp > .bg-art > i:nth-child(5) { --r: 5px; } }`,
    checks: [{ label: "Text in the light two thirds", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, color-mix(in oklch, var(--accent) 60%, var(--bg)) 12%, var(--bg))"] }],
    contrast: "Text sits in the light two thirds, away from the dense corner, where the dots cover under 12% of the area; --text holds 4.5:1 there. The dense corner carries no text.",
    cost: "none",
    perf: "Five stacked gradient layers with radial masks: static CSS, painted once. No JS, no images.",
    reduced: "Nothing moves; nothing to change.",
    phone: "A finer 11px screen and a smaller top dot, so the ramp still reads in a 375px corner; text goes to the top of the frame.",
    donts: ["Never put the dense corner behind words.", "Never more than one halftone surface on a page, and not with a halftone photo treatment as well.", "Never in a luxury or clinical brief."],
    seenOn: "The halftone and duotone searches: gig posters, comic-style studios and print-shop sites using a halftone screen as the surface.",
  },

  // ---------------- Quiet gradients ----------------
  {
    id: "tonal-wash",
    family: "gradient",
    name: "Tonal wash",
    summary: "The page colour lit from above: a breath of the accent at the top fading into a slightly deeper tone at the bottom. You notice the light, not a gradient.",
    kind: "static", engine: "css", offer: "default", where: ["page", "hero"], surface: "page", loud: 1,
    wrongDirections: ["neo-brutalist", "handmade-collage", "monochrome-ink", "newsprint"],
    bestFor: ["health-clinic", "fintech", "saas", "law-consulting", "beauty-skincare", "real-estate", "edtech", "nonprofit", "hotel-travel", "jewelry"],
    avoidNiches: [],
    personality: ["calm", "clean", "trustworthy", "premium", "soft", "modern", "minimal", "friendly", "precise", "luxurious"],
    fits: "Trust-first and clean directions (clinic, fintech, SaaS, law, skincare): it gives the hero light without adding a single object.",
    wrong: "Raw, brutalist and print directions that want flat ink and paper.",
    tokens: ["--bg", "--accent", "--text"],
    html: `<body class="bg bg--page bg-tonal-wash">
  <div class="bg-art" aria-hidden="true"></div>
  <!-- the page -->
</body>`,
    css: `/* Painted on the .bg-art layer, never on <body> itself: a body gradient is propagated to the canvas and repeats
   every screen with a seam. On the page the layer is fixed (.bg--page > .bg-art), so the light stays put.
   Hero only: <section class="bg bg-tonal-wash"> with the same .bg-art inside. */
.bg-tonal-wash > .bg-art { background:
  radial-gradient(120% 70% at 50% -10%, color-mix(in oklch, var(--accent) 12%, var(--bg)), transparent 70%),
  linear-gradient(to bottom, var(--bg) 40%, color-mix(in oklch, var(--text) 4%, var(--bg))); }
@media (max-width: 600px) { .bg-tonal-wash > .bg-art { background:
  radial-gradient(160% 55% at 50% -5%, color-mix(in oklch, var(--accent) 12%, var(--bg)), transparent 70%),
  linear-gradient(to bottom, var(--bg) 40%, color-mix(in oklch, var(--text) 4%, var(--bg))); } }`,
    checks: [{ label: "Body text", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in oklch, var(--accent) 12%, var(--bg))", "color-mix(in oklch, var(--text) 4%, var(--bg))"] }],
    contrast: "Every colour stays within 12% of --bg, so --text keeps the palette's checked contrast; no scrim.",
    cost: "none",
    perf: "Two CSS gradients: painted once, no JS.",
    reduced: "Nothing moves; nothing to change.",
    phone: "The light pool gets wider and shorter so it still sits over the headline on a tall screen.",
    donts: ["Never push the accent past 15%: then it is a colour block, not light.", "Never a rainbow: one hue only.", "Never repeat it on every section; the hero or the page, once."],
    seenOn: "The gradient background and sky gradient searches: clinics, banks and SaaS heroes lit from above with one soft pool of the brand colour.",
  },
  {
    id: "mesh-gradient",
    family: "gradient",
    name: "Soft mesh",
    summary: "Three soft pools of the brand's colours meeting across the surface, under a fine grain so the blends never band. Static.",
    kind: "static", engine: "css", offer: "fit", where: ["hero", "page", "section"], surface: "page", loud: 2, needsHue: true,
    bestFor: ["saas", "ai-product", "beauty-skincare", "fintech", "edtech", "wedding", "kids-toys", "event-conference"],
    avoidNiches: ["law-consulting", "architecture-studio"],
    personality: ["soft", "friendly", "modern", "dreamy", "playful", "premium", "optimistic", "fresh"],
    fits: "Soft product, friendly SaaS, skincare and wedding directions with a real brand hue: colour as atmosphere, still enough to read on.",
    wrong: "Ink-only or grey palettes (it turns to mud), serious legal and architecture briefs, and a page that already has an aurora or a photo hero.",
    tokens: ["--bg", "--accent", "--secondary", "--highlight", "--text"],
    html: `<section class="bg bg-mesh-gradient">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-mesh-gradient { --m1: color-mix(in oklch, var(--accent) 26%, var(--bg)); --m2: color-mix(in oklch, var(--secondary) 24%, var(--bg)); --m3: color-mix(in oklch, var(--highlight) 18%, var(--bg));
  background: radial-gradient(60% 70% at 10% 15%, var(--m1), transparent 70%), radial-gradient(55% 60% at 90% 10%, var(--m2), transparent 70%),
    radial-gradient(70% 70% at 70% 105%, var(--m3), transparent 70%), var(--bg); }
.bg-mesh-gradient > .bg-art { background: var(--text); opacity: .05; -webkit-mask: ${GRAIN} 0 0 / 180px; mask: ${GRAIN} 0 0 / 180px; }
@media (max-width: 600px) { .bg-mesh-gradient { background: radial-gradient(90% 45% at 0% 0%, var(--m1), transparent 70%),
  radial-gradient(90% 45% at 100% 30%, var(--m2), transparent 70%), radial-gradient(100% 50% at 50% 100%, var(--m3), transparent 70%), var(--bg); } }`,
    checks: [{ label: "Body text", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in oklch, var(--accent) 26%, var(--bg))", "color-mix(in oklch, var(--secondary) 24%, var(--bg))", "color-mix(in oklch, var(--highlight) 18%, var(--bg))"] }],
    contrast: "The pools stop at 26% of a brand colour into --bg, which keeps --text at 4.5:1 on every one in light and dark; if primary and secondary are more than 90° apart in hue, drop secondary to one small pool at the far edge.",
    cost: "none",
    perf: "Three radial gradients and a grain mask: static, painted once, no JS. The grain prevents 8-bit banding on large screens.",
    reduced: "Nothing moves; nothing to change.",
    phone: "The pools stack top-left, middle-right and bottom so each shows on a tall screen; no blur filters at all.",
    donts: ["Never animate it (that is the aurora, a different recipe).", "Never purple-to-blue by default: only the brand's own hues.", "Never behind a photo hero, never on every section."],
    seenOn: "The gradient mesh hero and grain gradient searches (pastel meshes under grain behind product screenshots); Stripe-style soft colour fields.",
  },
  {
    id: "sky-time",
    family: "gradient",
    name: "Sky by the clock",
    summary: "A sky gradient that matches the visitor's own time of day: pale dawn, clear day, warm dusk or night with a moon, set once on load.",
    kind: "static", engine: "css-js", offer: "fit", where: ["hero", "section"], surface: "page", loud: 2, needsHue: true,
    bestFor: ["hotel-travel", "real-estate", "wedding", "coffee-cafe", "nonprofit", "event-conference"],
    avoidNiches: ["law-consulting", "developer-tool", "fintech"],
    personality: ["warm", "calm", "dreamy", "adventurous", "human", "story", "romantic", "earthy"],
    fits: "Places and moments: a hotel, a resort, a café's opening hours, a wedding venue; anything that is about being somewhere at a certain hour.",
    wrong: "Software and finance (a sky is decoration there), and pages whose hero is already a photo of a sky.",
    tokens: ["--primary-100…950", "--secondary-100…700", "--neutral-50", "--neutral-900", "--neutral-950"],
    html: `<section class="bg bg-sky-time" data-sky="day">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-sky-time { --s1: color-mix(in oklch, var(--primary-300) 60%, var(--neutral-50)); --s2: color-mix(in oklch, var(--primary-100) 70%, var(--neutral-50)); --s3: var(--neutral-50);
  --sun: color-mix(in oklch, var(--secondary-100) 70%, var(--neutral-50)); --sx: 78%; --sy: 22%; --sr: 46px; --ink: var(--neutral-900);
  background: linear-gradient(to bottom, var(--s1), var(--s2) 55%, var(--s3)); color: var(--ink); }
.bg-sky-time[data-sky="dawn"] { --s1: color-mix(in oklch, var(--primary-200) 55%, var(--secondary-100)); --s2: color-mix(in oklch, var(--secondary-200) 60%, var(--neutral-50)); --s3: var(--neutral-50); --sun: var(--secondary-100); --sx: 18%; --sy: 78%; --sr: 60px; }
.bg-sky-time[data-sky="dusk"] { --s1: var(--primary-900); --s2: color-mix(in oklch, var(--secondary-800) 60%, var(--primary-900)); --s3: var(--secondary-700); --sun: color-mix(in oklch, var(--secondary-300) 80%, var(--neutral-50)); --sx: 82%; --sy: 86%; --sr: 64px; --ink: var(--neutral-50); }
.bg-sky-time[data-sky="night"] { --s1: var(--neutral-950); --s2: var(--primary-950); --s3: var(--primary-900); --sun: var(--neutral-100); --sx: 80%; --sy: 20%; --sr: 22px; --ink: var(--neutral-50); }
.bg-sky-time > .bg-art { background: radial-gradient(circle at var(--sx) var(--sy), var(--sun) 0 var(--sr), transparent calc(var(--sr) + 1px)),
  radial-gradient(circle at var(--sx) var(--sy), color-mix(in oklch, var(--sun) 40%, transparent), transparent calc(var(--sr) * 6)); }
@media (max-width: 600px) { .bg-sky-time { --sr: 30px; } .bg-sky-time[data-sky="night"] { --sr: 16px; } }`,
    js: `// Picks the sky for the visitor's own clock on load, and again every 20 minutes while the tab is open.
document.querySelectorAll('.bg-sky-time').forEach((el) => {
  const set = () => { const h = new Date().getHours(); el.dataset.sky = h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'dusk' : 'night'; };
  set(); setInterval(set, 20 * 60 * 1000);
});`,
    checks: [
      { label: "Dawn and day", ink: "var(--neutral-900)", stops: ["color-mix(in oklch, var(--primary-300) 60%, var(--neutral-50))", "color-mix(in oklch, var(--primary-200) 55%, var(--secondary-100))", "color-mix(in oklch, var(--secondary-200) 60%, var(--neutral-50))", "var(--neutral-50)"] },
      { label: "Dusk and night", ink: "var(--neutral-50)", stops: ["var(--primary-900)", "color-mix(in oklch, var(--secondary-800) 60%, var(--primary-900))", "var(--secondary-700)", "var(--neutral-950)", "var(--primary-950)"] },
    ],
    contrast: "The ink flips with the sky: --neutral-900 at dawn and day, --neutral-50 at dusk and night, and each holds 4.5:1 on every stop of its sky. Text never sits on the sun.",
    cost: "none",
    perf: "Gradients and one class set once by six lines of JS (and every 20 minutes); no animation loop.",
    reduced: "Nothing animates; the sky changes only between visits (or every 20 minutes, with no transition).",
    phone: "A smaller sun so it never sits under the headline; the gradient runs top to bottom so it reads the same on a tall screen.",
    donts: ["Never animate the sun across the sky.", "Never use it with a photo of a sky in the same section.", "Never keep dark text at dusk: the ink flips with the sky."],
    seenOn: "The sky gradient and aurora searches (dawn and dusk skies behind travel and wellness heroes).",
  },

  // ---------------- Lines & grids ----------------
  {
    id: "dot-grid",
    family: "lines",
    name: "Fading dot grid",
    summary: "A field of fine dots on a 22px pitch that fades out toward the edges and under the text, like engineering paper.",
    kind: "static", engine: "css", offer: "fit", where: ["hero", "page", "section"], surface: "page", loud: 1,
    bestFor: ["developer-tool", "saas", "ai-product", "edtech", "architecture-studio", "creative-agency", "fintech"],
    avoidNiches: ["wedding", "jewelry", "hotel-travel", "restaurant"],
    personality: ["technical", "precise", "minimal", "developer", "notebook", "clean", "modern", "systematic"],
    fits: "Technical and precise directions (dev tools, SaaS, AI, architecture): structure without decoration.",
    wrong: "Warm, luxurious or romantic briefs; never the glowing purple version behind a centred hero (the AI SaaS cliché).",
    tokens: ["--bg", "--text"],
    html: `<section class="bg bg-dot-grid">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-dot-grid > .bg-art { background: radial-gradient(circle, color-mix(in oklch, var(--text) 26%, transparent) 1px, transparent 1.6px) 0 0 / 22px 22px;
  -webkit-mask: radial-gradient(ellipse 85% 75% at 50% 35%, #000 30%, transparent 85%); mask: radial-gradient(ellipse 85% 75% at 50% 35%, #000 30%, transparent 85%); }
@media (max-width: 600px) { .bg-dot-grid > .bg-art { background-size: 18px 18px; -webkit-mask: linear-gradient(#000 40%, transparent); mask: linear-gradient(#000 40%, transparent); } }`,
    checks: [{ label: "Body text", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, var(--text) 4%, var(--bg))"] }],
    contrast: "A 1px dot every 22px covers about 2% of the area at 26% ink, so --text keeps its contrast; no scrim.",
    cost: "none",
    perf: "One gradient and one mask: static CSS, no JS.",
    reduced: "Nothing moves; nothing to change.",
    phone: "A tighter 18px pitch fading out top to bottom, so the dots sit behind the headline and are gone by the first card.",
    donts: ["Never glowing dots or a purple radial blob in the middle.", "Never with grain or another pattern on the same page.", "Never dots darker than 30% of the ink colour."],
    seenOn: "The dot grid background landing and grid background saas searches; Tailwind and Vercel style developer sites.",
  },
  {
    id: "blueprint",
    family: "lines",
    name: "Blueprint",
    summary: "The brand's darkest shade as drafting paper: a fine 24px grid, a heavier 120px grid and one technical drawing in hairlines at the edge.",
    kind: "static", engine: "svg", offer: "fit", where: ["section", "hero"], surface: "dark", loud: 2,
    bestFor: ["architecture-studio", "developer-tool", "automotive", "real-estate", "ai-product", "edtech"],
    avoidNiches: ["wedding", "beauty-skincare", "restaurant", "kids-toys", "jewelry"],
    personality: ["technical", "precise", "engineered", "architectural", "systematic", "confident", "blueprint", "industrial"],
    fits: "Engineering, architecture, hardware and dev-tool briefs: a 'how it's built' band, a specs section, a studio's process.",
    wrong: "Food, beauty, weddings and kids; and as a whole-page surface (it is a band).",
    tokens: ["--primary-900", "--primary-200", "--neutral-50"],
    html: `<section class="bg bg-blueprint">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-blueprint { --bp: var(--primary-900); --bp-line: color-mix(in oklch, var(--primary-200) 16%, transparent); --bp-major: color-mix(in oklch, var(--primary-200) 32%, transparent);
  background: var(--bp); color: var(--neutral-50); }
.bg-blueprint > .bg-art { background:
  linear-gradient(var(--bp-major) 1px, transparent 1px) -1px -1px / 120px 120px, linear-gradient(90deg, var(--bp-major) 1px, transparent 1px) -1px -1px / 120px 120px,
  linear-gradient(var(--bp-line) 1px, transparent 1px) -1px -1px / 24px 24px, linear-gradient(90deg, var(--bp-line) 1px, transparent 1px) -1px -1px / 24px 24px; }
.bg-blueprint > .bg-art::after { content: ""; position: absolute; right: -4%; top: 50%; width: min(52vw, 640px); aspect-ratio: 1; translate: 0 -50%;
  background: color-mix(in oklch, var(--primary-200) 55%, transparent); -webkit-mask: ${DRAWING} center / contain no-repeat; mask: ${DRAWING} center / contain no-repeat; }
@media (max-width: 600px) { .bg-blueprint > .bg-art::after { width: 90vw; right: -30%; top: 78%; opacity: .7; } }`,
    checks: [{ label: "Text on the drafting paper", ink: "var(--neutral-50)", stops: ["var(--primary-900)", "color-mix(in srgb, var(--primary-200) 32%, var(--primary-900))"] }],
    contrast: "--neutral-50 on the brand's 900 shade (and on its grid lines) holds 4.5:1 for every hue; the drawing sits at the edge, not under the copy.",
    cost: "none",
    perf: "Four gradients and one SVG mask: static, no JS, about 1 KB.",
    reduced: "Nothing moves; nothing to change.",
    phone: "The drawing drops to the bottom right, partly off the edge, under the text instead of beside it; the grid stays.",
    donts: ["Never a page-wide surface: one band.", "Never a fake drawing of a product the client doesn't make; a plain part or the real plan.", "In a non-blue brand the paper takes the brand's 900 shade; don't force blue."],
    seenOn: "The blueprint website design searches (lab automation, logistics and robotics sites on drafting grids with hairline drawings).",
  },
  {
    id: "contour-lines",
    family: "lines",
    name: "Contour lines",
    summary: "Topographic contour rings around a few hills in hairlines of the ink colour: land, distance, terrain.",
    kind: "static", engine: "svg", offer: "fit", where: ["section", "hero", "page"], surface: "page", loud: 1,
    bestFor: ["hotel-travel", "architecture-studio", "real-estate", "nonprofit", "fitness-gym", "coffee-cafe", "automotive"],
    avoidNiches: ["kids-toys", "beauty-skincare", "jewelry"],
    personality: ["adventurous", "earthy", "outdoor", "precise", "calm", "natural", "explorer", "technical"],
    fits: "Outdoor, travel, land and place: a trekking company, a resort, a farm-to-cup coffee origin story, a site plan.",
    wrong: "Beauty and jewellery (it reads as hiking gear), and behind dense text in a small section.",
    tokens: ["--text", "--bg"],
    html: `<section class="bg bg-contour-lines">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-contour-lines > .bg-art { background: color-mix(in oklch, var(--text) 20%, transparent);
  -webkit-mask: ${CONTOURS} center / cover no-repeat; mask: ${CONTOURS} center / cover no-repeat; }
@media (max-width: 600px) { .bg-contour-lines > .bg-art { -webkit-mask-position: 30% 50%; mask-position: 30% 50%; } }`,
    checks: [{ label: "Body text", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, var(--text) 6%, var(--bg))"] }],
    contrast: "Hairlines at 20% of the ink cover about 6% of the area, so --text keeps its contrast without a scrim.",
    cost: "none",
    perf: "One SVG mask (about 8 KB, generated once) scaled to cover: static, no JS.",
    reduced: "Nothing moves; nothing to change.",
    phone: "The rings are recentred so one hill sits behind the headline area's edge, not its middle; the lines scale down with the frame.",
    donts: ["Never animate the lines.", "Never as a second texture next to grain or a dot grid.", "Never contour lines for a city-centre apartment: it means land."],
    seenOn: "The topographic background website searches (outdoor gear, travel and landscape-architecture pages with hairline contours).",
  },

  // ---------------- Light ----------------
  {
    id: "spotlight-cursor",
    family: "light",
    name: "Spotlight on the pointer",
    summary: "A soft pool of accent light follows the pointer across a faint dot field and lights the dots under it; on a phone it rests in one place.",
    kind: "reactive", engine: "css-js", offer: "fit", where: ["hero", "section", "cards"], surface: "page", loud: 2,
    bestFor: ["developer-tool", "ai-product", "saas", "creative-agency", "designer-portfolio"],
    avoidNiches: ["health-clinic", "law-consulting", "nonprofit", "wedding", "restaurant"],
    personality: ["technical", "precise", "futuristic", "interactive", "dark", "sleek", "modern", "playful"],
    fits: "Dev tools, AI products and studios that want the hero to answer the pointer; also a single card or pricing panel.",
    wrong: "Trust-first and warm briefs, and any page where the visitor mostly reads.",
    tokens: ["--bg", "--text", "--accent"],
    html: `<section class="bg bg-spotlight-cursor">
  <div class="bg-art" aria-hidden="true"><i></i></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-spotlight-cursor { --x: 50%; --y: 28%; --spot: color-mix(in oklch, var(--accent) 20%, transparent); }
.bg-spotlight-cursor > .bg-art { background: radial-gradient(circle, color-mix(in oklch, var(--text) 14%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px; }
.bg-spotlight-cursor > .bg-art > i { position: absolute; inset: 0; background: radial-gradient(480px circle at var(--x) var(--y), var(--spot), transparent 65%); }
.bg-spotlight-cursor > .bg-art::after { content: ""; position: absolute; inset: 0;
  background: radial-gradient(circle, color-mix(in oklch, var(--accent) 70%, transparent) 1.2px, transparent 1.8px) 0 0 / 24px 24px;
  -webkit-mask: radial-gradient(240px circle at var(--x) var(--y), #000, transparent 70%); mask: radial-gradient(240px circle at var(--x) var(--y), #000, transparent 70%); }
@media (max-width: 600px) { .bg-spotlight-cursor { --x: 70% !important; --y: 18% !important; } }`,
    js: `// Moves the light with the pointer (fine pointers only), once per frame; it rests when motion is reduced.
document.querySelectorAll('.bg-spotlight-cursor').forEach((el) => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'reduce';
  let raf = 0, x = 0, y = 0;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top;
    if (!raf && !calm()) raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px'); });
  }, { passive: true });
});`,
    checks: [{ label: "Body text, light anywhere", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, var(--accent) 20%, var(--bg))", "color-mix(in srgb, var(--accent) 24%, var(--bg))"] }],
    contrast: "The pool is 20% accent at its centre and the lit dots cover under 3% of it, so --text keeps 4.5:1 wherever the light rests.",
    cost: "low",
    perf: "Two custom properties updated at most once a frame from a passive pointer listener; the gradients repaint only the section. No canvas, no loop when the pointer is still.",
    reduced: "The light rests at its default spot and stops following the pointer.",
    phone: "No hover on a phone: the light rests at the top right behind the headline area, static.",
    donts: ["Never a cursor-following blob on the whole page; one section or one card.", "Never a custom cursor replacement as well.", "Never a light that hides text as it passes."],
    seenOn: "The spotlight cursor website searches (dark dev-tool heroes where a soft light and a dot field answer the pointer).",
  },
  {
    id: "product-glow",
    family: "light",
    name: "Glow behind the product",
    summary: "A soft conic glow in the brand's colours sits right behind the product shot, with a shadow pool under it, like a lit stage.",
    kind: "static", engine: "css", offer: "fit", where: ["hero", "section", "cards"], surface: "page", loud: 2, needsHue: true,
    bestFor: ["beauty-skincare", "jewelry", "automotive", "fashion-ecommerce", "ai-product", "music-artist", "furniture-home"],
    avoidNiches: ["law-consulting", "nonprofit", "health-clinic"],
    personality: ["premium", "cinematic", "luxurious", "bold", "sleek", "modern", "dramatic", "confident"],
    fits: "A product launch, a bottle, a watch, a car, a device: one object that deserves a stage.",
    wrong: "Pages with no single product, services, and a glow behind every card (it stops meaning anything).",
    tokens: ["--accent", "--secondary", "--highlight", "--bg", "--text"],
    html: `<section class="bg bg-product-glow">
  <div class="bg-art" aria-hidden="true"><i></i></div>
  <div class="bg-content">…copy on one side, the product image where the glow is…</div>
</section>`,
    css: `.bg-product-glow { --gx: 70%; --gy: 48%; --gs: min(44vw, 560px); }
.bg-product-glow > .bg-art > i { position: absolute; left: var(--gx); top: var(--gy); width: var(--gs); aspect-ratio: 1; translate: -50% -50%; border-radius: 50%;
  background: conic-gradient(from 210deg, color-mix(in oklch, var(--accent) 55%, transparent), color-mix(in oklch, var(--secondary) 50%, transparent), color-mix(in oklch, var(--highlight) 40%, transparent), color-mix(in oklch, var(--accent) 55%, transparent));
  filter: blur(48px); }
.bg-product-glow > .bg-art::after { content: ""; position: absolute; left: var(--gx); top: calc(var(--gy) + var(--gs) * .42); width: calc(var(--gs) * .8); height: calc(var(--gs) * .12); translate: -50% -50%;
  background: radial-gradient(closest-side, color-mix(in oklch, var(--text) 22%, transparent), transparent); }
@media (max-width: 600px) { .bg-product-glow { --gx: 50%; --gy: 30%; --gs: 80vw; } .bg-product-glow > .bg-art > i { filter: blur(24px); } }`,
    checks: [{ label: "Copy beside the glow", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, var(--accent) 12%, var(--bg))"] }],
    contrast: "The copy sits beside the glow, where it has faded to under 12% accent; --text holds 4.5:1 there. Text never sits on the glow's core.",
    cost: "low",
    perf: "One blurred element the size of the product (not the screen): static, rasterised once. Blur radius 48px on desktop, 24px on phones.",
    reduced: "Nothing moves. (If you add a slow rotation of the conic angle, it stops here.)",
    phone: "The product and its glow move to the top 45% of the screen with the copy under it; the glow is 80vw with half the blur.",
    donts: ["Never a glow behind every card or every icon.", "Never a glow with no product in front of it.", "Never a blur on a full-screen layer: size it to the product."],
    seenOn: "The conic gradient glow product searches (cards, phones and bottles on a lit stage); Apple-style product pages.",
  },
  {
    id: "light-rays",
    family: "light",
    name: "Rays from above",
    summary: "Soft rays of light fanning down from above the frame on a dark ground, like light through a high window or stage lights.",
    kind: "static", engine: "css", offer: "fit", where: ["hero", "section"], surface: "dark", loud: 3,
    bestFor: ["music-artist", "event-conference", "hotel-travel", "jewelry", "automotive", "creative-agency"],
    avoidNiches: ["health-clinic", "law-consulting", "fintech", "kids-toys", "edtech"],
    personality: ["cinematic", "dramatic", "moody", "spiritual", "premium", "night", "theatrical", "bold"],
    fits: "Cinematic and dramatic directions: a release, a launch night, a gala, a hotel at night, a luxury reveal.",
    wrong: "Trust-first and everyday briefs; light themes (rays read on dark).",
    tokens: ["--neutral-950", "--primary-950", "--primary-200", "--neutral-50"],
    html: `<section class="bg bg-light-rays">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-light-rays { background: radial-gradient(90% 70% at 50% 0%, color-mix(in oklch, var(--primary-950) 70%, var(--neutral-950)), var(--neutral-950)); color: var(--neutral-50); }
.bg-light-rays > .bg-art { transform-origin: 50% -20%;
  background: repeating-conic-gradient(from 160deg at 50% -20%, color-mix(in oklch, var(--primary-200) 15%, transparent) 0deg 2.4deg, transparent 2.4deg 7.5deg);
  -webkit-mask: radial-gradient(85% 90% at 50% -15%, #000 15%, transparent 72%); mask: radial-gradient(85% 90% at 50% -15%, #000 15%, transparent 72%); filter: blur(3px); }
.bg-light-rays > .bg-art::after { content: ""; position: absolute; left: 50%; top: -18%; width: 60%; height: 40%; translate: -50% 0; border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in oklch, var(--primary-200) 26%, transparent), transparent); }
.bg-light-rays.is-swaying > .bg-art { animation: bg-sway 18s ease-in-out infinite alternate; }
@keyframes bg-sway { from { transform: rotate(-2deg); } to { transform: rotate(2deg); } }
${RM} { .bg-light-rays.is-swaying > .bg-art { animation: none; } }
:root[data-motion="reduce"] .bg-light-rays.is-swaying > .bg-art { animation: none; }
@media (max-width: 600px) { .bg-light-rays > .bg-art { filter: none; background-size: auto; } }`,
    checks: [{ label: "Text under the rays", ink: "var(--neutral-50)", stops: ["var(--neutral-950)", "color-mix(in oklch, var(--primary-950) 70%, var(--neutral-950))", "color-mix(in srgb, var(--primary-200) 30%, var(--neutral-950))"] }],
    contrast: "Rays and the source glow stay under 30% of the light shade on the near-black ground, so --neutral-50 holds 4.5:1 everywhere; keep the headline below the source, not inside it.",
    cost: "low",
    perf: "One repeating conic gradient with a mask and a 3px blur: static, rasterised once. The optional sway is a transform on one layer (compositor only).",
    reduced: "Static by default; the optional `.is-swaying` drift stops.",
    phone: "No blur at all; the same rays, cut off by the frame, with the headline in the lower half.",
    donts: ["Never on a light page.", "Never with a starfield or a glow in the same section.", "Never sweeping searchlights: rays hold still or sway ±2°."],
    seenOn: "The light leak and spotlight searches (stage lights and window rays above dark launch and event heroes).",
  },
  {
    id: "window-light",
    family: "light",
    name: "Window light on a wall",
    summary: "Late sun through a four-pane window falls across a soft wall, blurred and skewed, with a hint of leaf shadow. Calm, warm, real.",
    kind: "static", engine: "css", offer: "fit", where: ["hero", "section", "page"], surface: "light", loud: 2,
    bestFor: ["beauty-skincare", "furniture-home", "hotel-travel", "real-estate", "coffee-cafe", "wedding", "health-clinic", "architecture-studio"],
    avoidNiches: ["developer-tool", "music-artist", "event-conference", "kids-toys"],
    personality: ["calm", "warm", "natural", "premium", "soft", "organic", "editorial", "slow", "luxurious"],
    fits: "Slow, warm, premium-natural directions: skincare, interiors, a boutique stay, a calm clinic or a café in the morning.",
    wrong: "Dark themes (it is daylight), techy and loud briefs.",
    tokens: ["--neutral-50", "--neutral-100", "--neutral-200", "--secondary-100", "--neutral-900"],
    html: `<section class="bg bg-window-light">
  <div class="bg-art" aria-hidden="true"><i></i></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-window-light { --wall: color-mix(in oklch, var(--neutral-200) 55%, var(--neutral-100)); --sun: color-mix(in oklch, var(--secondary-100) 45%, var(--neutral-50));
  background: var(--wall); color: var(--neutral-900); }
.bg-window-light > .bg-art > i { position: absolute; right: -8%; top: -14%; width: 64%; height: 128%;
  background: linear-gradient(90deg, transparent 47%, var(--wall) 47% 53%, transparent 53%), linear-gradient(transparent 45%, var(--wall) 45% 51%, transparent 51%), var(--sun);
  transform: perspective(900px) rotateY(-24deg) skewY(-9deg); filter: blur(12px); opacity: .95; }
.bg-window-light > .bg-art::after { content: ""; position: absolute; right: 2%; top: 4%; width: 40%; height: 60%; filter: blur(16px);
  background: radial-gradient(18% 12% at 30% 30%, color-mix(in oklch, var(--neutral-900) 10%, transparent), transparent), radial-gradient(14% 10% at 55% 22%, color-mix(in oklch, var(--neutral-900) 8%, transparent), transparent),
    radial-gradient(20% 14% at 46% 48%, color-mix(in oklch, var(--neutral-900) 9%, transparent), transparent); }
@media (max-width: 600px) { .bg-window-light > .bg-art > i { right: -30%; top: -30%; width: 110%; height: 80%; filter: blur(8px); } .bg-window-light > .bg-art::after { display: none; } }`,
    checks: [{ label: "Text on the wall", ink: "var(--neutral-900)", stops: ["color-mix(in oklch, var(--neutral-200) 55%, var(--neutral-100))", "color-mix(in oklch, var(--secondary-100) 45%, var(--neutral-50))"] }],
    contrast: "Wall and sunlight both stay in the 50–200 neutrals, so --neutral-900 holds 4.5:1 on either; the copy sits on the wall side.",
    cost: "low",
    perf: "One blurred, transformed element plus three soft gradients: static, rasterised once (12px blur desktop, 8px phone).",
    reduced: "Nothing moves. (Don't animate the light across the wall.)",
    phone: "The window moves up into the top right, larger and less blurred, with no leaf shadows; the copy sits in the lower half on the plain wall.",
    donts: ["Never on a dark page.", "Never a photo of a window as well: this replaces it.", "Never hard-edged panes: the blur is what makes it light."],
    seenOn: "The marble texture, light leak and noise texture searches (skincare and interior heroes with window light and leaf shadows on a wall).",
  },

  // ---------------- Living colour ----------------
  {
    id: "aurora-blobs",
    family: "living",
    name: "Drifting colour fields",
    summary: "Three large soft fields of the brand's colours drift slowly behind the content under a fine grain, never quite repeating.",
    kind: "living", engine: "css", offer: "living", where: ["hero", "section"], surface: "page", loud: 3, needsHue: true,
    bestFor: ["ai-product", "saas", "event-conference", "music-artist", "beauty-skincare", "creative-agency"],
    avoidNiches: ["law-consulting", "health-clinic", "fintech", "nonprofit", "restaurant", "architecture-studio"],
    personality: ["dreamy", "futuristic", "soft", "bold", "energetic", "playful", "modern", "atmospheric"],
    fits: "An AI product, a launch, a festival or a release with a strong hue, when the brief asks for aurora or glow, or with the aurora style.",
    wrong: "Every calm or serious brief, and as the default 'modern' look: blurred blobs are the most recognisable AI-landing-page surface. Only when asked or clearly earned.",
    tokens: ["--bg", "--accent", "--secondary", "--highlight", "--text"],
    html: `<section class="bg bg-aurora-blobs">
  <div class="bg-art" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-aurora-blobs > .bg-art > i { position: absolute; width: 62vmax; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(closest-side, var(--c), transparent);
  will-change: transform; animation: bg-drift 40s ease-in-out infinite alternate; }
.bg-aurora-blobs > .bg-art > i:nth-child(1) { --c: color-mix(in oklch, var(--accent) 38%, transparent); left: -18%; top: -38%; }
.bg-aurora-blobs > .bg-art > i:nth-child(2) { --c: color-mix(in oklch, var(--secondary) 34%, transparent); right: -22%; top: -18%; animation-duration: 47s; animation-delay: -14s; }
.bg-aurora-blobs > .bg-art > i:nth-child(3) { --c: color-mix(in oklch, var(--highlight) 24%, transparent); left: 18%; bottom: -52%; animation-duration: 53s; animation-delay: -26s; }
.bg-aurora-blobs > .bg-art::after { content: ""; position: absolute; inset: 0; background: var(--text); opacity: .05; -webkit-mask: ${GRAIN} 0 0 / 180px; mask: ${GRAIN} 0 0 / 180px; }
@keyframes bg-drift { to { transform: translate3d(14%, 10%, 0) scale(1.18) rotate(24deg); } }
${RM} { .bg-aurora-blobs > .bg-art > i { animation: none; } }
:root[data-motion="reduce"] .bg-aurora-blobs > .bg-art > i { animation: none; }
@media (max-width: 600px) { .bg-aurora-blobs > .bg-art > i { width: 120vmax; } .bg-aurora-blobs > .bg-art > i:nth-child(3) { display: none; } }`,
    js: `// Pauses the drift off screen and in a hidden tab (uses the shared BG runtime).
document.querySelectorAll('.bg-aurora-blobs').forEach((el) => BG.css(el));`,
    checks: [{ label: "Body text over the fields", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, var(--accent) 38%, var(--bg))", "color-mix(in srgb, var(--secondary) 34%, var(--bg))", "color-mix(in srgb, var(--accent) 22%, color-mix(in srgb, var(--secondary) 34%, var(--bg)))"] }],
    contrast: "Each field peaks at 38% of a brand colour (two overlapping stay under 50%), which keeps --text at 4.5:1 in light and dark; with primary and secondary more than 90° apart, secondary stays one small field.",
    cost: "low",
    perf: "Three radial-gradient layers moved by transform only (compositor, no repaint, no filter blur); paused off screen and in a hidden tab by the runtime. No canvas.",
    reduced: "The fields hold still where they are: a static mesh.",
    phone: "Two fields at 120vmax instead of three, no blur filter anywhere, the same slow drift (transform only); a still mesh on Save-Data.",
    donts: ["Never purple-to-blue by default: only the brand's own hues.", "Never with a second living background, a WebGL hero or a motion story's section.", "Never a filter: blur(100px) on a full-screen layer (the classic phone killer)."],
    seenOn: "The aurora background, gradient mesh hero and glassmorphism background searches (the most common surface in the study, and the most overused).",
  },
  {
    id: "liquid-gradient",
    family: "living",
    name: "Liquid gradient",
    summary: "The brand's colours flowing like ink in water on the GPU: domain-warped noise, slow, never repeating, with a static mesh as its poster.",
    kind: "living", engine: "webgl", offer: "living", where: ["hero", "section"], surface: "page", loud: 3, needsHue: true,
    bestFor: ["ai-product", "creative-agency", "designer-portfolio", "music-artist", "event-conference", "saas"],
    avoidNiches: ["law-consulting", "health-clinic", "fintech", "nonprofit", "restaurant", "coffee-cafe", "kids-toys"],
    personality: ["futuristic", "fluid", "experimental", "bold", "dreamy", "cinematic", "artistic", "premium"],
    fits: "AI products, studios, a release or a launch at expressive or cinematic motion: the 'shader gradient' hero, done in the brand's colours.",
    wrong: "Law, clinics, finance, nonprofits, food: an animated shader there reads as a tech template, not trust.",
    tokens: ["--bg", "--accent", "--secondary", "--text"],
    html: `<section class="bg bg-liquid-gradient">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-liquid-gradient { --bg-c1: color-mix(in oklch, var(--accent) 34%, var(--bg)); --bg-c2: color-mix(in oklch, var(--secondary) 34%, var(--bg)); --bg-c3: var(--bg); }
.bg-liquid-gradient > .bg-art { background: radial-gradient(70% 80% at 20% 20%, var(--bg-c1), transparent 70%), radial-gradient(60% 70% at 85% 70%, var(--bg-c2), transparent 70%), var(--bg-c3); }`,
    js: webglJs("bg-liquid-gradient", ["--bg-c1", "--bg-c2", "--bg-c3"], LIQUID_FRAG, "scale: .5, fps: 30, phoneFps: 24, still: 14,"),
    checks: [{ label: "Body text over the flow", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in oklch, var(--accent) 34%, var(--bg))", "color-mix(in oklch, var(--secondary) 34%, var(--bg))"] }],
    contrast: "The shader only mixes between three tokens (34% accent, 34% secondary, --bg), so every pixel is a colour --text was checked on: 4.5:1 in light and dark, no scrim.",
    cost: "medium",
    perf: "One full-screen fragment shader drawn at half resolution (it is soft, so nobody sees the difference), pixel ratio capped at 1.5, 30 fps (24 on phones), started when near the screen, stopped off screen and in a hidden tab, context released after 4 s away. About 2 KB of GLSL; the CSS mesh is the poster for no WebGL, a lost context, Save-Data and low-memory phones.",
    reduced: "One still frame of the flow (drawn once), then nothing.",
    phone: "Drawn at 0.375 of the screen's pixels and 24 fps; a still frame on Save-Data or a 2 GB phone. The copy goes to the top third.",
    donts: ["Never two shaders on a page, or a shader with a WebGL hero or a motion story's section.", "Never behind long text: the hero or the closing band only.", "Never at full resolution and 60 fps: a background never needs it."],
    seenOn: "The shader gradient website and webgl background hero searches (flowing colour heroes); Stripe's WebGL gradient is the best-known example of the idea.",
  },
  {
    id: "silk-folds",
    family: "living",
    name: "Silk or metal folds",
    summary: "A sheet of silk in the brand's darkest shades folding slowly under a soft light, with a sheen on the crests; `is-metal` turns it to brushed steel.",
    kind: "living", engine: "webgl", offer: "living", where: ["hero", "section"], surface: "dark", loud: 3,
    bestFor: ["jewelry", "fashion-ecommerce", "beauty-skincare", "automotive", "music-artist", "creative-agency", "ai-product"],
    avoidNiches: ["law-consulting", "health-clinic", "nonprofit", "kids-toys", "edtech", "restaurant"],
    personality: ["luxurious", "cinematic", "sensual", "premium", "moody", "elegant", "dramatic", "sleek"],
    fits: "Luxury, fashion, fragrance, a car launch or an AI product's cinematic hero: material and light instead of a photo.",
    wrong: "Light, friendly and trust-first briefs; a page that has a product photo hero (it competes).",
    tokens: ["--primary-950", "--primary-700", "--primary-200", "--neutral-50", "--neutral-* for metal"],
    html: `<section class="bg bg-silk-folds">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-scrim" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-silk-folds { --bg-c1: var(--primary-950); --bg-c2: var(--primary-700); --bg-c3: var(--primary-200); background: var(--bg-c1); color: var(--neutral-50); }
.bg-silk-folds.is-metal { --bg-c1: var(--neutral-950); --bg-c2: var(--neutral-600); --bg-c3: var(--neutral-50); }
.bg-silk-folds > .bg-art { background: linear-gradient(120deg, var(--bg-c1) 30%, color-mix(in oklch, var(--bg-c2) 70%, var(--bg-c1)) 60%, var(--bg-c1)); }
.bg-silk-folds > .bg-scrim { background: linear-gradient(90deg, color-mix(in oklch, var(--bg-c1) 62%, transparent) 0 42%, transparent 75%); }
@media (max-width: 600px) { .bg-silk-folds > .bg-scrim { background: linear-gradient(0deg, color-mix(in oklch, var(--bg-c1) 66%, transparent) 0 46%, transparent 80%); } }`,
    js: webglJs("bg-silk-folds", ["--bg-c1", "--bg-c2", "--bg-c3"], SILK_FRAG, "scale: .5, fps: 30, phoneFps: 24, still: 6,"),
    checks: [
      { label: "Text on the scrim side", ink: "var(--neutral-50)", stops: ["var(--primary-950)", "var(--primary-700)", "var(--primary-200)"], scrim: { color: "var(--primary-950)", alpha: 0.62 } },
      { label: "Metal", ink: "var(--neutral-50)", stops: ["var(--neutral-950)", "var(--neutral-600)", "var(--neutral-50)"], scrim: { color: "var(--neutral-950)", alpha: 0.62 } },
    ],
    contrast: "Sheen can reach the light shade, so the copy side gets a 62% scrim of the darkest shade (66% at the bottom on phones); --neutral-50 then holds 4.5:1 even on a crest.",
    cost: "medium",
    perf: "One fragment shader with an analytic normal (three function calls a pixel, no textures) at half resolution, pixel ratio ≤ 1.5, 30 fps (24 on phones), paused off screen and in a hidden tab; the CSS gradient is its poster.",
    reduced: "One still frame of the folds, drawn once.",
    phone: "Lower resolution and 24 fps; a still frame on Save-Data or low-memory phones; the scrim moves to the bottom where the copy goes.",
    donts: ["Never without the scrim behind text.", "Never with a product photo hero in the same section.", "Never fast: the folds move about one crest every four seconds."],
    seenOn: "The shader gradient website and webgl background hero searches (silk, fibre and liquid metal heroes for fashion, beauty and launches).",
  },

  // ---------------- Particles, dither & code ----------------
  {
    id: "starfield",
    family: "particles",
    name: "Starfield",
    summary: "A night sky of a few hundred stars at three depths, drifting very slowly with a faint twinkle over a deep brand-tinted ground.",
    kind: "living", engine: "canvas", offer: "living", where: ["hero", "section"], surface: "dark", loud: 2,
    bestFor: ["ai-product", "developer-tool", "event-conference", "music-artist", "edtech"],
    avoidNiches: ["restaurant", "coffee-cafe", "kids-toys", "health-clinic", "law-consulting", "wedding", "beauty-skincare", "furniture-home"],
    personality: ["futuristic", "cosmic", "dark", "technical", "calm", "night", "ambitious", "sci-fi"],
    fits: "Space, data, AI and developer briefs with a dark direction; a launch countdown; an observatory or a night event.",
    wrong: "A bakery, a café, a clinic or a law firm: stars say 'tech template' there.",
    tokens: ["--neutral-950", "--primary-900", "--neutral-50", "--primary-200"],
    html: `<section class="bg bg-starfield">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-starfield { --bg-c1: var(--neutral-50); --bg-c2: var(--primary-200); color: var(--neutral-50);
  background: radial-gradient(120% 70% at 50% 120%, color-mix(in oklch, var(--primary-900) 80%, var(--neutral-950)), var(--neutral-950) 65%); }
.bg-starfield > .bg-art { background: radial-gradient(1px 1px at 12% 22%, var(--bg-c1), transparent), radial-gradient(1px 1px at 68% 14%, var(--bg-c1), transparent), radial-gradient(1.5px 1.5px at 84% 46%, var(--bg-c2), transparent),
  radial-gradient(1px 1px at 32% 64%, var(--bg-c1), transparent), radial-gradient(1px 1px at 52% 38%, var(--bg-c2), transparent), radial-gradient(1px 1px at 91% 82%, var(--bg-c1), transparent); }`,
    js: `// A few hundred stars at three depths, drifting right and twinkling; fewer on phones.
document.querySelectorAll('.bg-starfield').forEach((el) => BG.canvas(el, {
  colors: ['--bg-c1', '--bg-c2'], fps: 30, phoneFps: 24, still: 3, dpr: 2,
  init(r) {
    const n = Math.min(innerWidth < 600 ? 180 : 520, Math.round(r.c.width * r.c.height / 2600));
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    r.stars = Array.from({ length: n }, () => ({ x: rnd(), y: rnd(), z: .3 + rnd() * .7, tw: rnd() * 6.28, tint: rnd() < .18 }));
  },
  draw(r, ctx, t) {
    const w = r.c.width, h = r.c.height, k = w / r.c.clientWidth;
    ctx.clearRect(0, 0, w, h);
    for (const st of r.stars) {
      const x = ((st.x + t * .004 * st.z) % 1) * w, y = st.y * h;
      const a = .35 + .65 * st.z * (.75 + .25 * Math.sin(t * 1.6 + st.tw));
      const c = st.tint ? r.colors[1] : r.colors[0];
      ctx.fillStyle = 'rgba(' + c.map((v) => Math.round(v * 255)).join(',') + ',' + a.toFixed(2) + ')';
      const z = (st.z > .85 ? 1.6 : 1) * k; ctx.fillRect(x, y, z, z);
    }
  },
}));`,
    checks: [{ label: "Text on the night", ink: "var(--neutral-50)", stops: ["var(--neutral-950)", "color-mix(in oklch, var(--primary-900) 80%, var(--neutral-950))", "color-mix(in srgb, var(--primary-200) 6%, var(--neutral-950))"] }],
    contrast: "Near-black ground and stars under 1% of the area: --neutral-50 holds well over 4.5:1. No star is bigger than 2px, so none can sit inside a letter.",
    cost: "low",
    perf: "Canvas 2D, at most 520 one-pixel rects a frame (180 on phones), 30 fps (24 on phones), started near the screen, paused off screen and in a hidden tab. The CSS dots are the poster.",
    reduced: "One still sky: the stars drawn once, no drift, no twinkle.",
    phone: "180 stars, 24 fps, the same slow drift; still on Save-Data and low-memory phones.",
    donts: ["Never warp-speed streaks or stars flying at the viewer.", "Never with a glow, rays or another living surface in the same section.", "Never on a bakery, café, clinic or law firm."],
    seenOn: "The starfield website and particles background searches (space, Web3 and AI heroes; GitHub's homepage globe sits in a starfield).",
  },
  {
    id: "dither-field",
    family: "particles",
    name: "Dithered field",
    summary: "A slow cloud of noise drawn in a 4×4 ordered dither with two brand shades, in 3px pixels: a retro screen, alive but quiet.",
    kind: "living", engine: "webgl", offer: "living", where: ["hero", "section"], surface: "dark", loud: 2,
    bestFor: ["developer-tool", "ai-product", "creative-agency", "designer-portfolio", "music-artist"],
    avoidNiches: ["health-clinic", "law-consulting", "wedding", "restaurant", "beauty-skincare", "kids-toys", "jewelry"],
    personality: ["technical", "retro", "raw", "experimental", "precise", "digital", "gritty", "terminal"],
    fits: "Dev tools, terminal and data directions, studios with a digital-raw voice: texture that admits it is a screen.",
    wrong: "Anything soft, warm, luxurious or trust-first.",
    tokens: ["--primary-950", "--primary-700", "--neutral-50"],
    html: `<section class="bg bg-dither-field">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-dither-field { --bg-c1: var(--primary-950); --bg-c2: color-mix(in oklch, var(--primary-700) 80%, var(--primary-950)); background: var(--bg-c1); color: var(--neutral-50); }
.bg-dither-field > .bg-art { background: radial-gradient(circle, var(--bg-c2) 1px, transparent 1.5px) 0 0 / 6px 6px;
  -webkit-mask: linear-gradient(to top, #000, transparent 85%); mask: linear-gradient(to top, #000, transparent 85%); }
.bg-dither-field > .bg-art > canvas { image-rendering: pixelated; }`,
    js: webglJs("bg-dither-field", ["--bg-c1", "--bg-c2"], DITHER_FRAG, "dpr: 1, fps: 24, phoneFps: 15, phoneScale: 1, still: 5,"),
    checks: [{ label: "Text over the dither", ink: "var(--neutral-50)", stops: ["var(--primary-950)", "color-mix(in oklch, var(--primary-700) 80%, var(--primary-950))"] }],
    contrast: "Both dither shades are dark (950 and a 700/950 mix), so --neutral-50 holds 4.5:1 on either pixel.",
    cost: "low",
    perf: "One fragment shader at device pixel ratio 1 (the pixels are the look), 24 fps (15 on phones), four noise lookups a 3px cell; paused off screen and in a hidden tab. The CSS dot ramp is the poster.",
    reduced: "One still frame of the dither.",
    phone: "15 fps, same 3px cells; still on Save-Data and low-memory phones; the copy over the darker top half.",
    donts: ["Never bright dither shades behind text (two dark shades only).", "Never dithered photos plus a dithered background.", "Never smooth it: the hard pixels are the point."],
    seenOn: "The dither website and ascii website searches (terminal-flavoured AI and dev-tool sites, studios with pixel textures).",
  },
  {
    id: "ascii-field",
    family: "particles",
    name: "ASCII field",
    summary: "A grid of monospace characters whose density follows a slowly moving noise: a breathing field of code-texture in the ink colour.",
    kind: "living", engine: "canvas", offer: "living", where: ["hero", "section"], surface: "page", loud: 2,
    bestFor: ["developer-tool", "ai-product", "designer-portfolio", "creative-agency"],
    avoidNiches: ["health-clinic", "law-consulting", "wedding", "restaurant", "beauty-skincare", "kids-toys", "jewelry", "hotel-travel"],
    personality: ["technical", "terminal", "retro", "minimal", "precise", "experimental", "developer", "digital"],
    fits: "Developer tools, CLIs, AI products and studios with a terminal voice; light or dark pages.",
    wrong: "Anything that isn't about software or making things on a screen.",
    tokens: ["--bg", "--text"],
    html: `<section class="bg bg-ascii-field">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-ascii-field { --bg-c1: color-mix(in oklch, var(--text) 28%, var(--bg)); }
.bg-ascii-field > .bg-art { background: radial-gradient(circle, var(--bg-c1) .8px, transparent 1.2px) 0 0 / 16px 16px; opacity: .6; }
.bg-ascii-field > .bg-art > canvas.is-on { opacity: 1; }`,
    js: `// Characters from a glyph atlas, their density following moving value noise; 16px cells (20px on phones).
document.querySelectorAll('.bg-ascii-field').forEach((el) => BG.canvas(el, {
  colors: ['--bg-c1'], fps: 20, phoneFps: 12, still: 9, dpr: 2,
  init(r) {
    const cell = Math.round((innerWidth < 600 ? 20 : 16) * r.c.width / r.c.clientWidth), chars = ' .·:-=+*%#';
    const a = r.atlas = document.createElement('canvas'), x = a.getContext('2d');
    a.width = cell * chars.length; a.height = cell;
    x.font = Math.round(cell * .8) + 'px ui-monospace, SFMono-Regular, Menlo, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = 'rgb(' + r.colors[0].map((v) => Math.round(v * 255)).join(',') + ')';
    [...chars].forEach((ch, i) => x.fillText(ch, i * cell + cell / 2, cell / 2));
    r.cell = cell; r.nc = chars.length; r.cols = Math.ceil(r.c.width / cell); r.rows = Math.ceil(r.c.height / cell);
  },
  draw(r, ctx, t) {
    const h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
      return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
    ctx.clearRect(0, 0, r.c.width, r.c.height);
    for (let y = 0; y < r.rows; y++) for (let x = 0; x < r.cols; x++) {
      const v = n(x * .09 + t * .15, y * .12 - t * .08) * .7 + n(x * .23 - t * .05, y * .25) * .3;
      const k = Math.min(r.nc - 1, Math.max(0, Math.floor((v - .2) * 1.6 * r.nc)));
      if (k) ctx.drawImage(r.atlas, k * r.cell, 0, r.cell, r.cell, x * r.cell, y * r.cell, r.cell, r.cell);
    }
  },
}));`,
    checks: [{ label: "Body text over the characters", ink: "var(--text)", stops: ["var(--bg)", "color-mix(in srgb, color-mix(in oklch, var(--text) 28%, var(--bg)) 40%, var(--bg))"] }],
    contrast: "Characters are drawn in a 28% ink-into-page mix and cover under 40% of a cell, so --text keeps 4.5:1 over them in light and dark.",
    cost: "low",
    perf: "Canvas 2D, one drawImage per non-empty cell from a pre-rendered glyph atlas (about 2–3k a frame at 1280px), 20 fps (12 on phones), paused off screen and in a hidden tab. The CSS dot grid is the poster.",
    reduced: "One still frame of the characters.",
    phone: "20px cells (half as many), 12 fps; still on Save-Data and low-memory phones.",
    donts: ["Never real-looking code or secrets as the texture.", "Never characters darker than 30% of the ink behind text.", "Never with a dot grid or grain on the same page."],
    seenOn: "The ascii website and dither website searches (studios and AI labs rendering fields and portraits in characters).",
  },

  // ---------------- Photo & video ----------------
  {
    id: "duotone-photo",
    family: "photo",
    name: "Brand duotone photo",
    summary: "The client's own photo mapped to two brand shades, shadows in the darkest and highlights in a mid shade, so any photo looks like the brand.",
    kind: "static", engine: "css", offer: "ask", where: ["hero", "section"], surface: "dark", loud: 2, needsHue: true,
    bestFor: ["nonprofit", "music-artist", "event-conference", "creative-agency", "edtech", "fitness-gym"],
    avoidNiches: ["restaurant", "beauty-skincare", "fashion-ecommerce", "real-estate", "hotel-travel", "jewelry"],
    personality: ["bold", "graphic", "editorial", "confident", "urgent", "music", "poster", "campaign"],
    fits: "Campaigns, causes, a festival, a band, a studio: mixed photos that need to read as one brand.",
    wrong: "Anything where the true colour of the thing sells it (food, skincare, fashion, rooms).",
    tokens: ["--primary-950", "--primary-400", "--neutral-50"],
    html: `<section class="bg bg-duotone-photo">
  <div class="bg-art" aria-hidden="true"><img src="…the client's photo…" alt="" loading="lazy" decoding="async" width="1920" height="1080"></div>
  <div class="bg-scrim" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-duotone-photo { --duo-dark: var(--primary-950); --duo-light: var(--primary-400); background: var(--duo-light); color: var(--neutral-50); }
.bg-duotone-photo > .bg-art > img { filter: grayscale(1) contrast(1.1); mix-blend-mode: multiply; }
.bg-duotone-photo > .bg-art::after { content: ""; position: absolute; inset: 0; background: var(--duo-dark); mix-blend-mode: lighten; }
.bg-duotone-photo > .bg-scrim { background: linear-gradient(90deg, color-mix(in oklch, var(--duo-dark) 55%, transparent) 0 45%, transparent 80%); }
@media (max-width: 600px) { .bg-duotone-photo > .bg-scrim { background: linear-gradient(0deg, color-mix(in oklch, var(--duo-dark) 60%, transparent) 0 50%, transparent 85%); } }`,
    checks: [{ label: "Text on the scrim side", ink: "var(--neutral-50)", stops: ["var(--primary-950)", "var(--primary-400)"], scrim: { color: "var(--primary-950)", alpha: 0.55 } }],
    contrast: "Highlights reach the 400 shade, so the copy side gets a 55% scrim of the 950 shade (60% at the bottom on phones); --neutral-50 then holds 4.5:1 on the brightest highlight.",
    cost: "low",
    perf: "One image with a CSS filter and two blend layers: static, composited once. Serve the photo at 1920w (960w on phones) as AVIF/WebP, lazy below the fold, with width and height set.",
    reduced: "Nothing moves; nothing to change.",
    phone: "A portrait crop of the same photo (object-position on the subject) at 960w, the scrim at the bottom, the copy in the lower half.",
    donts: ["Never duotone the food, the skin or the product the visitor is buying.", "Never two duotones in different colour pairs on one page.", "Never a stock photo posing as the client's own."],
    seenOn: "The duotone website and halftone searches (campaign, festival and music sites unifying mixed photos in two brand inks).",
  },
  {
    id: "photo-wash",
    family: "photo",
    name: "Photo under a wash",
    summary: "The client's own full-colour photo edge to edge, with a gradient wash of the darkest neutral rising from where the text sits.",
    kind: "static", engine: "css", offer: "ask", where: ["hero", "section"], surface: "dark", loud: 2,
    bestFor: ["hotel-travel", "real-estate", "restaurant", "wedding", "fitness-gym", "automotive", "photographer-portfolio"],
    avoidNiches: ["developer-tool", "saas", "law-consulting"],
    personality: ["cinematic", "warm", "adventurous", "real", "premium", "story", "luxurious", "human"],
    fits: "Places, food, events and people where the real photo is the selling point: a resort, a listing, a restaurant room, a wedding.",
    wrong: "Software (a photo of people at laptops), and a page whose hero is already a photo (one photo surface per page).",
    tokens: ["--neutral-950", "--neutral-50"],
    html: `<section class="bg bg-photo-wash">
  <div class="bg-art" aria-hidden="true"><img src="…the client's photo…" alt="" decoding="async" fetchpriority="high" width="1920" height="1080"></div>
  <div class="bg-scrim" aria-hidden="true"></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-photo-wash { background: var(--neutral-950); color: var(--neutral-50); }
.bg-photo-wash > .bg-scrim { background: linear-gradient(to top, color-mix(in oklch, var(--neutral-950) 70%, transparent) 0 38%, color-mix(in oklch, var(--neutral-950) 20%, transparent) 72%, transparent),
  linear-gradient(90deg, color-mix(in oklch, var(--neutral-950) 30%, transparent), transparent 60%); }
@media (prefers-reduced-transparency: reduce) { .bg-photo-wash > .bg-scrim { background: linear-gradient(to top, var(--neutral-950) 0 36%, transparent 70%); } }
@media (max-width: 600px) { .bg-photo-wash > .bg-scrim { background: linear-gradient(to top, color-mix(in oklch, var(--neutral-950) 74%, transparent) 0 48%, transparent 85%); } }`,
    checks: [{ label: "Text in the washed band (any photo)", ink: "var(--neutral-50)", stops: ["#ffffff", "#000000"], scrim: { color: "var(--neutral-950)", alpha: 0.7 } }],
    contrast: "Checked against the worst case, a pure white pixel: the text band gets 70% of --neutral-950 (74% on phones), so --neutral-50 holds 4.5:1 on any photo. Text only in the washed band.",
    cost: "low",
    perf: "One image and one gradient: static. Hero photo at 1920w (960w on phones), AVIF/WebP, fetchpriority=high, width and height set; nothing else loads.",
    reduced: "Nothing moves. prefers-reduced-transparency makes the wash solid where the text sits.",
    phone: "A portrait crop on the subject at 960w; the wash covers the bottom half and the copy sits there; svh height so the bar doesn't make it jump.",
    donts: ["Never a stock photo posing as the client's place or food.", "Never text outside the washed band.", "Never a slow zoom on the photo as well as a living background elsewhere."],
    seenOn: "The video background website hero and light leak searches (resorts, listings and venues with full-bleed photos and a dark wash under the copy).",
  },
  {
    id: "video-scrim",
    family: "photo",
    name: "Film under a scrim",
    summary: "A short silent loop of the client's own footage behind the hero, under the same wash, with a poster, a pause button and no autoplay when motion is reduced.",
    kind: "living", engine: "video", offer: "ask", where: ["hero"], surface: "dark", loud: 3,
    bestFor: ["hotel-travel", "automotive", "event-conference", "fitness-gym", "restaurant", "real-estate", "music-artist", "creative-agency"],
    avoidNiches: ["law-consulting", "health-clinic", "fintech", "developer-tool"],
    personality: ["cinematic", "energetic", "immersive", "adventurous", "bold", "real", "premium"],
    fits: "When the client has real footage: a resort's morning, a car on the road, a kitchen on a Friday night, a race, a venue.",
    wrong: "No real footage (stock clips read as stock), trust-first briefs, and any page that already has a living background or a motion story.",
    tokens: ["--neutral-950", "--neutral-50"],
    html: `<section class="bg bg-video-scrim">
  <div class="bg-art" aria-hidden="true">
    <video muted loop playsinline preload="none" poster="poster.webp"><source src="loop.webm" type="video/webm"><source src="loop.mp4" type="video/mp4"></video>
  </div>
  <div class="bg-scrim" aria-hidden="true"></div>
  <div class="bg-content">…</div>
  <button class="bg-video-toggle" type="button" aria-pressed="false">Pause the film</button>
</section>`,
    css: `.bg-video-scrim { background: var(--neutral-950); color: var(--neutral-50); }
.bg-video-scrim > .bg-scrim { background: linear-gradient(to top, color-mix(in oklch, var(--neutral-950) 70%, transparent) 0 38%, color-mix(in oklch, var(--neutral-950) 20%, transparent) 72%, transparent); }
.bg-video-toggle { position: absolute; right: 16px; bottom: 16px; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid color-mix(in oklch, var(--neutral-50) 40%, transparent);
  background: color-mix(in oklch, var(--neutral-950) 60%, transparent); color: var(--neutral-50); font: inherit; font-size: 14px; cursor: pointer; }
@media (prefers-reduced-transparency: reduce) { .bg-video-scrim > .bg-scrim { background: linear-gradient(to top, var(--neutral-950) 0 36%, transparent 70%); } }
@media (max-width: 600px) { .bg-video-scrim > .bg-scrim { background: linear-gradient(to top, color-mix(in oklch, var(--neutral-950) 74%, transparent) 0 48%, transparent 85%); } }`,
    js: `// Plays only while on screen and the tab is visible; never autoplays under reduced motion or Save-Data; a real pause button.
document.querySelectorAll('.bg-video-scrim').forEach((el) => {
  const v = el.querySelector('video'), b = el.querySelector('.bg-video-toggle');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'reduce' || !!(navigator.connection && navigator.connection.saveData);
  let seen = false, stopped = calm();
  const sync = () => {
    const go = seen && !stopped && !document.hidden;
    if (go) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    b.setAttribute('aria-pressed', String(stopped)); b.textContent = stopped ? 'Play the film' : 'Pause the film';
  };
  b.addEventListener('click', () => { stopped = !stopped; sync(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: '100px 0px' }).observe(el);
  document.addEventListener('visibilitychange', sync);
  const recalm = () => { stopped = calm(); sync(); };
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', recalm);
  new MutationObserver(recalm).observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  sync();
});`,
    checks: [{ label: "Text in the washed band (any frame)", ink: "var(--neutral-50)", stops: ["#ffffff", "#000000"], scrim: { color: "var(--neutral-950)", alpha: 0.7 } }],
    contrast: "Like the photo wash: 70% of --neutral-950 under the text band (74% on phones) holds 4.5:1 against a pure white frame, so no frame of the film can break it.",
    cost: "medium",
    perf: "A 6–12 s loop, 1280×720 (720×1280 on phones), no audio track, WebM/AV1 or VP9 plus MP4/H.264, under 2 MB (1 MB on phones); preload=none until the section is near; plays only on screen in a visible tab. The poster is the first frame, so the hero paints at once.",
    reduced: "No autoplay: the poster shows with a 'Play the film' button. Also no autoplay on Save-Data.",
    phone: "A separate portrait loop under 1 MB, or the poster only on Save-Data; the wash covers the bottom half; the pause button stays 44px in the corner.",
    donts: ["Never a stock clip posing as the client.", "Never autoplay with sound, never without a pause button (WCAG 2.2.2).", "Never with another living background, a WebGL hero or a motion story's section on the same screen."],
    seenOn: "The video background website hero searches (resorts, cars, venues and studios with muted loops under a dark wash).",
  },

  // ---------------- Material ----------------
  {
    id: "frosted-panel",
    family: "material",
    name: "Frosted glass over colour",
    summary: "Still fields of the brand's colours behind one frosted panel that carries the content; opaque when transparency is reduced.",
    kind: "static", engine: "css", offer: "fit", where: ["hero", "cards", "section"], surface: "page", loud: 2, needsHue: true,
    bestFor: ["ai-product", "saas", "fintech", "beauty-skincare", "edtech", "event-conference"],
    avoidNiches: ["law-consulting", "restaurant", "architecture-studio", "nonprofit"],
    personality: ["modern", "soft", "premium", "futuristic", "clean", "layered", "sleek", "dreamy"],
    fits: "With the glassmorphism or liquid-glass style, or a product that wants one panel (a sign-up, a price, an app preview) floating over colour.",
    wrong: "Serious and print directions; glass on every card (real glass is one or two elements).",
    tokens: ["--bg", "--surface", "--accent", "--secondary", "--text"],
    html: `<section class="bg bg-frosted-panel">
  <div class="bg-art" aria-hidden="true"></div>
  <div class="bg-content"><div class="bg-panel">…the content…</div></div>
</section>`,
    css: `.bg-frosted-panel > .bg-art { background: radial-gradient(40% 55% at 25% 35%, color-mix(in oklch, var(--accent) 55%, var(--bg)), transparent 70%),
  radial-gradient(38% 50% at 75% 65%, color-mix(in oklch, var(--secondary) 50%, var(--bg)), transparent 70%), var(--bg); }
.bg-frosted-panel .bg-panel { background: color-mix(in oklch, var(--surface) 76%, transparent); -webkit-backdrop-filter: blur(20px) saturate(1.4); backdrop-filter: blur(20px) saturate(1.4);
  border: 1px solid color-mix(in oklch, var(--surface) 60%, transparent); border-radius: var(--radius-card, 16px); }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .bg-frosted-panel .bg-panel { background: color-mix(in oklch, var(--surface) 94%, transparent); } }
@media (prefers-reduced-transparency: reduce) { .bg-frosted-panel .bg-panel { background: var(--surface); -webkit-backdrop-filter: none; backdrop-filter: none; } }
@media (max-width: 600px) { .bg-frosted-panel .bg-panel { -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); background: color-mix(in oklch, var(--surface) 84%, transparent); } }`,
    checks: [{ label: "Text on the panel", ink: "var(--text)", stops: ["color-mix(in oklch, var(--accent) 55%, var(--bg))", "color-mix(in oklch, var(--secondary) 50%, var(--bg))", "var(--bg)"], scrim: { color: "var(--surface)", alpha: 0.76 } }],
    contrast: "Text sits only on the panel: 76% of --surface over fields of at most 55% accent keeps --text at 4.5:1; brand-coloured text never goes on glass.",
    cost: "low",
    perf: "Static gradients and ONE backdrop-filter panel (blur 20px; 12px on phones). Never more than two glass elements on screen: each one re-blurs on scroll.",
    reduced: "Nothing moves. prefers-reduced-transparency makes the panel solid --surface; browsers without backdrop-filter get a 94% panel.",
    phone: "A smaller blur (12px) and a more opaque panel (84%); the fields sit above and below the panel, which spans the width with 16px margins.",
    donts: ["Never 10–25% Dribbble glass: real glass is mostly opaque.", "Never glass on every card.", "Never brand-coloured text on glass."],
    seenOn: "The glassmorphism background and frosted glass searches; the aurora and liquid-glass styles in TasteKit's style library.",
  },
  {
    id: "terrazzo",
    family: "material",
    name: "Terrazzo",
    summary: "Stone chips in three brand shades scattered over a pale ground, like a terrazzo floor; the content sits on a solid card on top.",
    kind: "static", engine: "svg", offer: "fit", where: ["section", "cards"], surface: "page", loud: 2, needsHue: true,
    bestFor: ["furniture-home", "coffee-cafe", "kids-toys", "architecture-studio", "restaurant", "beauty-skincare"],
    avoidNiches: ["law-consulting", "fintech", "health-clinic", "developer-tool", "ai-product"],
    personality: ["playful", "crafted", "warm", "retro", "material", "friendly", "mediterranean", "quirky"],
    fits: "Interiors, a café or ice-cream shop, a ceramics studio, a kids' brand: a material with personality, in a band or framing a card.",
    wrong: "Finance, law, clinics and software; behind text without a card.",
    tokens: ["--surface", "--accent", "--secondary", "--text"],
    html: `<section class="bg bg-terrazzo">
  <div class="bg-art" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="bg-content"><div class="bg-card">…</div></div>
</section>`,
    css: `.bg-terrazzo { background: var(--surface); }
.bg-terrazzo > .bg-art > i { position: absolute; inset: 0; }
.bg-terrazzo > .bg-art > i:nth-child(1) { background: color-mix(in oklch, var(--accent) 70%, var(--surface)); -webkit-mask: ${CHIPS[0]} 0 0 / 320px; mask: ${CHIPS[0]} 0 0 / 320px; }
.bg-terrazzo > .bg-art > i:nth-child(2) { background: color-mix(in oklch, var(--secondary) 60%, var(--surface)); -webkit-mask: ${CHIPS[1]} 40px 90px / 320px; mask: ${CHIPS[1]} 40px 90px / 320px; }
.bg-terrazzo > .bg-art > i:nth-child(3) { background: color-mix(in oklch, var(--text) 45%, var(--surface)); -webkit-mask: ${CHIPS[2]} 150px 30px / 320px; mask: ${CHIPS[2]} 150px 30px / 320px; }
.bg-terrazzo .bg-card { background: var(--surface); border-radius: var(--radius-card, 16px); box-shadow: 0 0 0 1px color-mix(in oklch, var(--text) 8%, transparent); }
@media (max-width: 600px) { .bg-terrazzo > .bg-art > i { -webkit-mask-size: 240px; mask-size: 240px; } }`,
    checks: [{ label: "Text on the card", ink: "var(--text)", stops: ["var(--surface)"] }, { label: "Short labels on the stone (area)", ink: "var(--text)", stops: ["var(--surface)", "color-mix(in srgb, color-mix(in oklch, var(--accent) 70%, var(--surface)) 18%, var(--surface))"] }],
    contrast: "Body text only on the solid card (--text on --surface); a short label may sit on the stone, where chips cover under 18% of the area.",
    cost: "none",
    perf: "Three SVG masks (about 1 KB each, tiled at 320px): static, no JS.",
    reduced: "Nothing moves; nothing to change.",
    phone: "Chips at 240px tiles (smaller stones), the card full width with 16px of stone around it.",
    donts: ["Never body text straight on the chips.", "Never more than three chip colours.", "Never with grain, halftone or a dot grid on the same page."],
    seenOn: "The terrazzo website searches (interior, ceramics and ice-cream brands using terrazzo as a band or a frame).",
  },
  {
    id: "marble",
    family: "material",
    name: "Marble",
    summary: "A pale stone with soft clouds and fine veins in the ink colour, generated in SVG: no photo, no seams, any palette.",
    kind: "static", engine: "svg", offer: "fit", where: ["hero", "section", "cards"], surface: "page", loud: 1,
    bestFor: ["jewelry", "beauty-skincare", "wedding", "hotel-travel", "furniture-home", "real-estate", "law-consulting"],
    avoidNiches: ["developer-tool", "kids-toys", "fitness-gym", "music-artist", "ai-product"],
    personality: ["luxurious", "timeless", "elegant", "classic", "calm", "premium", "refined", "heritage"],
    fits: "Quiet luxury: jewellery, skincare, a hotel lobby, a wedding venue, a heritage firm; as a hero or behind one product.",
    wrong: "Techy, sporty and playful briefs (it reads as a bathroom catalogue there).",
    tokens: ["--surface", "--text"],
    html: `<section class="bg bg-marble">
  <div class="bg-art" aria-hidden="true"><i></i></div>
  <div class="bg-content">…</div>
</section>`,
    css: `.bg-marble { background: var(--surface); }
.bg-marble > .bg-art { background: color-mix(in oklch, var(--text) 7%, transparent); -webkit-mask: ${MARBLE_CLOUD} center / cover; mask: ${MARBLE_CLOUD} center / cover; }
.bg-marble > .bg-art > i { position: absolute; inset: 0; background: color-mix(in oklch, var(--text) 26%, transparent); -webkit-mask: ${MARBLE} center / cover; mask: ${MARBLE} center / cover; }
@media (max-width: 600px) { .bg-marble > .bg-art, .bg-marble > .bg-art > i { -webkit-mask-position: 35% 50%; mask-position: 35% 50%; } }`,
    checks: [{ label: "Body text on the stone", ink: "var(--text)", stops: ["var(--surface)", "color-mix(in srgb, var(--text) 7%, var(--surface))", "color-mix(in srgb, var(--text) 30%, var(--surface))"] }],
    contrast: "Veins at 26% of the ink over clouds at 7% stay light enough that --text holds 4.5:1 even across a vein.",
    cost: "low",
    perf: "Two SVG turbulence masks rendered once at 1200×800 and scaled: static, no JS, no photo. (The browser rasterises the filter once; don't animate it.)",
    reduced: "Nothing moves; nothing to change.",
    phone: "The same stone recentred; at 375px the veins read finer, which is right for stone.",
    donts: ["Never a stock marble photo (they all look the same and weigh 400 KB).", "Never gold veins with a gold accent and a serif and a crest: pick one luxury cue.", "Never animate the turbulence."],
    seenOn: "The marble texture and terrazzo searches (jewellery, skincare and hotel pages on pale stone).",
  },
];

export function getBackground(id: string): BackgroundRecipe | undefined {
  return BG_RECIPES.find((r) => r.id === id);
}

export function bgFamilyOf(r: BackgroundRecipe): BgFamily {
  return BG_FAMILIES.find((f) => f.id === r.family)!;
}
