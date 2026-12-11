// Colour engine. Builds light + dark palettes in OKLCH from either the
// user's brand colour or a mood, and enforces WCAG contrast on every text
// pairing so generated palettes are always usable.

import type { Palette } from "../data/directions.js";

type RGB = [number, number, number];
type OKLCH = { l: number; c: number; h: number };

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export function hexToRgb(hex: string): RGB {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RGB;
}

export function rgbToHex([r, g, b]: RGB): string {
  return "#" + [r, g, b].map((v) => Math.round(clamp01(v) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

export function rgbToOklch(rgb: RGB): OKLCH {
  const [r, g, b] = rgb.map(toLinear);
  const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const c = Math.sqrt(A * A + B * B);
  let h = (Math.atan2(B, A) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { l: L, c, h };
}

function oklchToRgbRaw({ l, c, h }: OKLCH): RGB {
  const hr = (h * Math.PI) / 180;
  const A = c * Math.cos(hr);
  const B = c * Math.sin(hr);
  const l_ = Math.pow(l + 0.3963377774 * A + 0.2158037573 * B, 3);
  const m_ = Math.pow(l - 0.1055613458 * A - 0.0638541728 * B, 3);
  const s_ = Math.pow(l - 0.0894841775 * A - 1.291485548 * B, 3);
  return [
    toGamma(4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_),
    toGamma(-1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_),
    toGamma(-0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_),
  ];
}

/** Convert with gamut mapping by reducing chroma until in sRGB. */
export function oklchToHex(o: OKLCH): string {
  let c = o.c;
  for (let i = 0; i < 40; i++) {
    const rgb = oklchToRgbRaw({ ...o, c });
    if (rgb.every((v) => v >= -0.001 && v <= 1.001)) return rgbToHex(rgb);
    c *= 0.92;
  }
  return rgbToHex(oklchToRgbRaw({ ...o, c: 0 }));
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

/** Move lightness away from `bg` until contrast >= target. */
export function ensureContrast(fg: string, bg: string, target: number): string {
  if (contrast(fg, bg) >= target) return fg;
  const o = rgbToOklch(hexToRgb(fg));
  const bgDark = luminance(bg) < 0.18;
  for (let i = 0; i < 60; i++) {
    o.l = clamp01(o.l + (bgDark ? 0.015 : -0.015));
    const hex = oklchToHex(o);
    if (contrast(hex, bg) >= target) return hex;
  }
  return bgDark ? "#FFFFFF" : "#000000";
}

/** Best text colour on a fill: prefer white, then the tinted ink, then pure black — whichever first reaches 4.5:1. */
export function textOn(fill: string, ink: string): string {
  for (const c of ["#FFFFFF", ink, "#000000"]) if (contrast(c, fill) >= 4.5) return c;
  return contrast("#FFFFFF", fill) >= contrast("#000000", fill) ? "#FFFFFF" : "#000000";
}

export interface ColorMood {
  id: string;
  name: string;
  /** neutral temperature: hue of the tinted greys, chroma of the tint */
  neutralHue: number;
  neutralChroma: number;
  /** default accent if no brand colour */
  accent: OKLCH;
  /** optional second accent hue offset (deg) from accent, used sparingly */
  highlightShift: number;
  /** light background lightness (0.93–0.99) */
  paperL: number;
  /** dark background lightness (0.12–0.2) */
  inkL: number;
  /** accent strategy */
  strategy: "ink-only" | "single-accent" | "two-tone" | "colour-block";
  personality: string[];
  /** niches where this mood fits (from the niche research) */
  bestFor: string[];
}

export const MOODS: ColorMood[] = [
  { id: "parchment-ink", name: "Parchment & ink", neutralHue: 75, neutralChroma: 0.018, accent: { l: 0.25, c: 0.02, h: 60 }, highlightShift: 0, paperL: 0.965, inkL: 0.16, strategy: "ink-only", personality: ["luxurious", "editorial", "calm", "timeless"], bestFor: ["hotel-travel", "wedding", "jewelry", "architecture-studio", "law-consulting", "real-estate", "photographer-portfolio", "ai-product"] },
  { id: "terracotta-clay", name: "Terracotta & clay", neutralHue: 60, neutralChroma: 0.025, accent: { l: 0.58, c: 0.13, h: 40 }, highlightShift: 110, paperL: 0.955, inkL: 0.18, strategy: "single-accent", personality: ["warm", "earthy", "organic", "handmade"], bestFor: ["restaurant", "coffee-cafe", "furniture-home", "beauty-skincare", "ai-product"] },
  { id: "espresso-crema", name: "Espresso & crema", neutralHue: 65, neutralChroma: 0.03, accent: { l: 0.42, c: 0.08, h: 55 }, highlightShift: 25, paperL: 0.95, inkL: 0.17, strategy: "two-tone", personality: ["warm", "cozy", "premium", "coffee"], bestFor: ["coffee-cafe", "restaurant"] },
  { id: "olive-grove", name: "Olive grove", neutralHue: 105, neutralChroma: 0.02, accent: { l: 0.5, c: 0.09, h: 120 }, highlightShift: -80, paperL: 0.96, inkL: 0.17, strategy: "single-accent", personality: ["natural", "calm", "organic", "wellness"], bestFor: ["restaurant", "beauty-skincare", "nonprofit", "health-clinic", "furniture-home"] },
  { id: "forest-brass", name: "Forest & brass", neutralHue: 150, neutralChroma: 0.015, accent: { l: 0.36, c: 0.07, h: 160 }, highlightShift: -80, paperL: 0.955, inkL: 0.15, strategy: "two-tone", personality: ["heritage", "premium", "trustworthy", "classic"], bestFor: ["health-clinic", "fintech", "law-consulting", "real-estate", "hotel-travel"] },
  { id: "oxblood", name: "Oxblood", neutralHue: 30, neutralChroma: 0.012, accent: { l: 0.4, c: 0.14, h: 22 }, highlightShift: 0, paperL: 0.96, inkL: 0.15, strategy: "single-accent", personality: ["bold", "editorial", "fashion", "confident"], bestFor: ["fashion-ecommerce", "restaurant", "wedding", "music-artist"] },
  { id: "signal-red", name: "Signal red on newsprint", neutralHue: 90, neutralChroma: 0.01, accent: { l: 0.58, c: 0.21, h: 30 }, highlightShift: 0, paperL: 0.97, inkL: 0.14, strategy: "single-accent", personality: ["bold", "swiss", "graphic", "confident"], bestFor: ["creative-agency", "event-conference", "designer-portfolio", "saas"] },
  { id: "cobalt-paper", name: "Cobalt on paper", neutralHue: 250, neutralChroma: 0.008, accent: { l: 0.47, c: 0.2, h: 264 }, highlightShift: 0, paperL: 0.975, inkL: 0.15, strategy: "single-accent", personality: ["precise", "technical", "trustworthy", "graphic"], bestFor: ["saas", "fintech", "developer-tool", "edtech", "health-clinic"] },
  { id: "ultramarine-block", name: "Ultramarine block", neutralHue: 260, neutralChroma: 0.01, accent: { l: 0.42, c: 0.22, h: 268 }, highlightShift: 150, paperL: 0.97, inkL: 0.14, strategy: "colour-block", personality: ["bold", "artistic", "confident", "creative", "futuristic"], bestFor: ["creative-agency", "event-conference", "designer-portfolio", "coffee-cafe"] },
  { id: "acid-lime", name: "Acid lime", neutralHue: 120, neutralChroma: 0.006, accent: { l: 0.9, c: 0.2, h: 125 }, highlightShift: 180, paperL: 0.97, inkL: 0.13, strategy: "colour-block", personality: ["rebellious", "gen-z", "loud", "sporty", "creative"], bestFor: ["fitness-gym", "event-conference", "music-artist", "fashion-ecommerce"] },
  { id: "safety-orange", name: "Safety orange", neutralHue: 60, neutralChroma: 0.008, accent: { l: 0.68, c: 0.2, h: 45 }, highlightShift: 0, paperL: 0.965, inkL: 0.14, strategy: "single-accent", personality: ["energetic", "industrial", "sporty", "technical"], bestFor: ["fitness-gym", "developer-tool", "automotive", "event-conference"] },
  { id: "bubblegum", name: "Bubblegum pop", neutralHue: 350, neutralChroma: 0.02, accent: { l: 0.72, c: 0.15, h: 350 }, highlightShift: 140, paperL: 0.97, inkL: 0.17, strategy: "colour-block", personality: ["playful", "gen-z", "cute", "fun"], bestFor: ["kids-toys", "beauty-skincare", "edtech"] },
  { id: "blush-skin", name: "Blush & skin", neutralHue: 40, neutralChroma: 0.02, accent: { l: 0.62, c: 0.07, h: 25 }, highlightShift: 0, paperL: 0.965, inkL: 0.18, strategy: "single-accent", personality: ["soft", "beauty", "gentle", "feminine"], bestFor: ["beauty-skincare", "wedding", "jewelry"] },
  { id: "sage-clinic", name: "Sage clinic", neutralHue: 165, neutralChroma: 0.012, accent: { l: 0.45, c: 0.06, h: 170 }, highlightShift: -120, paperL: 0.97, inkL: 0.17, strategy: "single-accent", personality: ["calm", "trustworthy", "healthy", "clean"], bestFor: ["health-clinic", "beauty-skincare", "nonprofit"] },
  { id: "sand-sea", name: "Sand & sea", neutralHue: 80, neutralChroma: 0.02, accent: { l: 0.5, c: 0.08, h: 215 }, highlightShift: -140, paperL: 0.96, inkL: 0.17, strategy: "two-tone", personality: ["relaxed", "travel", "airy", "coastal"], bestFor: ["hotel-travel", "real-estate", "wedding"] },
  { id: "midnight-gold", name: "Midnight & gold", neutralHue: 260, neutralChroma: 0.015, accent: { l: 0.76, c: 0.11, h: 85 }, highlightShift: 0, paperL: 0.96, inkL: 0.14, strategy: "single-accent", personality: ["luxurious", "night", "cinematic", "premium"], bestFor: ["jewelry", "hotel-travel", "automotive", "music-artist"] },
  { id: "graphite-mint", name: "Graphite & mint", neutralHue: 240, neutralChroma: 0.006, accent: { l: 0.82, c: 0.14, h: 160 }, highlightShift: 0, paperL: 0.975, inkL: 0.13, strategy: "single-accent", personality: ["technical", "developer", "precise", "modern", "futuristic"], bestFor: ["developer-tool", "ai-product", "fintech", "saas"] },
  { id: "plum-velvet", name: "Plum velvet", neutralHue: 330, neutralChroma: 0.015, accent: { l: 0.4, c: 0.12, h: 340 }, highlightShift: 70, paperL: 0.965, inkL: 0.15, strategy: "two-tone", personality: ["sensual", "night", "music", "moody"], bestFor: ["music-artist", "beauty-skincare", "event-conference"] },
  { id: "chalk-charcoal", name: "Chalk & charcoal", neutralHue: 0, neutralChroma: 0, accent: { l: 0.2, c: 0, h: 0 }, highlightShift: 0, paperL: 0.97, inkL: 0.13, strategy: "ink-only", personality: ["minimal", "architectural", "serious", "monochrome"], bestFor: ["architecture-studio", "photographer-portfolio", "automotive", "designer-portfolio", "fashion-ecommerce"] },
  { id: "sunflower-ink", name: "Sunflower & ink", neutralHue: 90, neutralChroma: 0.015, accent: { l: 0.86, c: 0.17, h: 95 }, highlightShift: 180, paperL: 0.97, inkL: 0.15, strategy: "colour-block", personality: ["cheerful", "kids", "friendly", "optimistic"], bestFor: ["kids-toys", "edtech", "nonprofit", "coffee-cafe"] },
  { id: "rust-denim", name: "Rust & denim", neutralHue: 70, neutralChroma: 0.012, accent: { l: 0.55, c: 0.13, h: 45 }, highlightShift: 200, paperL: 0.955, inkL: 0.17, strategy: "two-tone", personality: ["rugged", "streetwear", "vintage", "casual"], bestFor: ["fashion-ecommerce", "furniture-home", "coffee-cafe"] },
  { id: "cream-cocoa-pop", name: "Cream, cocoa & pop", neutralHue: 70, neutralChroma: 0.03, accent: { l: 0.62, c: 0.19, h: 30 }, highlightShift: -170, paperL: 0.95, inkL: 0.18, strategy: "colour-block", personality: ["playful", "warm", "gen-z", "goofy", "coffee"], bestFor: ["coffee-cafe", "kids-toys", "restaurant"] },
];

// ---------- shade scales ----------
// Two brand scales (primary, secondary) and a tinted neutral scale, 11 steps each.
// Each scale follows ONE source variable (--primary, --secondary, --neutral-tint), so a user
// who changes one brand colour re-themes every shade. The hex values are a fallback; browsers
// with relative colour syntax derive the steps live from the source.

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type Step = (typeof STEPS)[number];
const BRAND_L: Record<Step, number> = { 50: 0.975, 100: 0.95, 200: 0.9, 300: 0.83, 400: 0.74, 500: 0.65, 600: 0.56, 700: 0.47, 800: 0.39, 900: 0.31, 950: 0.22 };
const BRAND_C: Record<Step, number> = { 50: 0.12, 100: 0.22, 200: 0.42, 300: 0.66, 400: 0.88, 500: 1, 600: 1, 700: 0.92, 800: 0.8, 900: 0.68, 950: 0.55 };
const NEUTRAL_L: Record<Step, number> = { 50: 0.985, 100: 0.962, 200: 0.895, 300: 0.83, 400: 0.71, 500: 0.58, 600: 0.48, 700: 0.39, 800: 0.29, 900: 0.205, 950: 0.15 };
const NEUTRAL_C: Record<Step, number> = { 50: 0.4, 100: 0.65, 200: 0.8, 300: 0.9, 400: 1, 500: 1.1, 600: 1.2, 700: 1.2, 800: 1.1, 900: 0.9, 950: 0.75 };

export type ScaleName = "primary" | "secondary" | "neutral";
export interface Scale {
  name: ScaleName;
  /** value of the source variable (--primary / --secondary / --neutral-tint) */
  source: string;
  /** step that IS the source colour (null for neutral) */
  anchor: Step | null;
  /** fallback hex per step */
  steps: Record<Step, string>;
  /** live CSS derivation per step (relative colour syntax) */
  derived: Record<Step, string>;
}
export type Scales = Record<ScaleName, Scale>;
/** Semantic token -> shade reference ("neutral-100") or a literal hex. */
export type RoleMap = Omit<Record<keyof Palette, string>, "accentInk"> & { accentInk?: string };

const varName = (k: string) => k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());

/** Largest chroma that stays inside sRGB at this lightness + hue (so CSS and the fallback agree). */
function maxChroma(l: number, h: number): number {
  let lo = 0, hi = 0.4;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    const rgb = oklchToRgbRaw({ l, c: mid, h });
    if (rgb.every((v) => v >= 0 && v <= 1)) lo = mid;
    else hi = mid;
  }
  return Math.floor(lo * 1000) / 1000;
}

function brandScale(name: "primary" | "secondary", hex: string): Scale {
  const o = rgbToOklch(hexToRgb(hex));
  const anchor = STEPS.reduce((b, s) => (Math.abs(BRAND_L[s] - o.l) < Math.abs(BRAND_L[b] - o.l) ? s : b), 500 as Step);
  const steps = {} as Record<Step, string>;
  const derived = {} as Record<Step, string>;
  for (const s of STEPS) {
    if (s === anchor) {
      steps[s] = hex.toUpperCase();
      derived[s] = `var(--${name})`;
    } else {
      const cap = maxChroma(BRAND_L[s], o.h);
      steps[s] = oklchToHex({ l: BRAND_L[s], c: Math.min(o.c * BRAND_C[s], cap), h: o.h });
      derived[s] = `oklch(from var(--${name}) ${BRAND_L[s]} min(calc(c * ${BRAND_C[s]}), ${cap}) h)`;
    }
  }
  return { name, source: hex.toUpperCase(), anchor, steps, derived };
}

function neutralScale(hue: number, chroma: number, source: string): Scale {
  const steps = {} as Record<Step, string>;
  const derived = {} as Record<Step, string>;
  for (const s of STEPS) {
    const c = +(chroma * NEUTRAL_C[s]).toFixed(4);
    steps[s] = oklchToHex({ l: NEUTRAL_L[s], c, h: hue });
    derived[s] = `oklch(from var(--neutral-tint) ${NEUTRAL_L[s]} ${c} h)`;
  }
  return { name: "neutral", source, anchor: null, steps, derived };
}

/** Resolve a role reference ("primary-600" or "#FFFFFF") to hex. */
export function resolveRef(scales: Scales, ref: string): string {
  const m = ref.match(/^(primary|secondary|neutral)-(\d+)$/);
  return m ? scales[m[1] as ScaleName].steps[Number(m[2]) as Step] : ref;
}
const refVar = (ref: string) => (/^(primary|secondary|neutral)-\d+$/.test(ref) ? `var(--${ref})` : ref);

/** First step (in the given order) whose colour reaches `target` contrast on `bg`. */
function firstStep(scale: Scale, order: readonly Step[], bg: string, target: number): Step | undefined {
  return order.find((s) => contrast(scale.steps[s], bg) >= target);
}
const darkerFrom = (a: Step) => STEPS.slice(STEPS.indexOf(a));
const lighterFrom = (a: Step) => STEPS.slice(0, STEPS.indexOf(a) + 1).reverse();

export interface PaletteResult {
  mood: ColorMood;
  light: Palette;
  dark: Palette;
  notes: string[];
  scales: Scales;
  roles: { light: RoleMap; dark: RoleMap };
}

/** Resolve role references into a hex palette. */
export function resolveRoles(scales: Scales, roles: RoleMap): Palette {
  const out = {} as Record<string, string>;
  for (const [k, v] of Object.entries(roles)) if (v) out[k] = resolveRef(scales, v);
  return out as unknown as Palette;
}

/**
 * Build a full light + dark palette on top of three shade scales. `brandHexes[0]` (if any) is
 * --primary, `brandHexes[1]` --secondary. Neutrals are tinted toward the brand hue so the page
 * feels of one piece (pure #FFF/#000 greys read as template). Every text pair reaches WCAG AA.
 */
export function buildPalette(mood: ColorMood, brandHexes: string[] = [], opts: { secondaryHue?: number } = {}): PaletteResult {
  const notes: string[] = [];
  let accent = mood.accent;
  let m = mood;
  const tintFromBrand = !!brandHexes[0] && rgbToOklch(hexToRgb(brandHexes[0])).c > 0.02;
  if (brandHexes[0]) {
    accent = rgbToOklch(hexToRgb(brandHexes[0]));
    m = { ...mood, neutralHue: tintFromBrand ? accent.h : mood.neutralHue };
    notes.push(`--primary is your brand colour ${brandHexes[0].toUpperCase()}${tintFromBrand ? "; the neutral greys are tinted toward its hue" : ""}.`);
  }

  const primaryHex = brandHexes[0]?.toUpperCase() ?? oklchToHex(accent);
  const sameHighlight = !brandHexes[1] && !m.highlightShift;
  const secondaryHex =
    brandHexes[1]?.toUpperCase() ??
    (opts.secondaryHue !== undefined
      ? oklchToHex({ l: Math.min(0.75, Math.max(0.5, accent.l)), c: Math.max(0.1, Math.min(0.16, accent.c * 0.9)), h: opts.secondaryHue })
      : m.highlightShift
      ? oklchToHex({ l: Math.min(0.75, Math.max(0.45, accent.l)), c: Math.max(0.08, accent.c * 0.9), h: (accent.h + m.highlightShift + 360) % 360 })
      : oklchToHex({ l: Math.min(0.75, Math.max(0.45, accent.l)), c: accent.c * 0.6, h: (accent.h + 30) % 360 }));

  const scales: Scales = {
    primary: brandScale("primary", primaryHex),
    secondary: brandScale("secondary", secondaryHex),
    neutral: neutralScale(m.neutralHue, m.neutralChroma, tintFromBrand ? "var(--primary)" : oklchToHex({ l: 0.6, c: Math.max(0.04, m.neutralChroma * 3), h: m.neutralHue })),
  };
  const P = scales.primary, N = scales.neutral;
  const H = sameHighlight ? P : scales.secondary;
  const hx = (ref: string) => resolveRef(scales, ref);
  const ref = (s: Scale, step: Step | undefined, fallback: string) => (step ? `${s.name}-${step}` : fallback);

  // ---- light ----
  const lbg = N.steps[100];
  const lmuted = ref(N, firstStep(N, [600, 700, 800], lbg, 4.6), "neutral-900");
  const anchor = P.anchor!;
  let laccent = `primary-${anchor}`;
  const inkStep = firstStep(P, darkerFrom(anchor), lbg, 4.5);
  const laccentInk = ref(P, inkStep, "neutral-900");
  if (m.strategy === "colour-block" && contrast(P.steps[anchor], lbg) < 3) {
    notes.push(`--primary ${P.steps[anchor]} is too light for text on the light background: use it as a colour BLOCK (section fill, sticker, highlighter) with --text on top, and use --accent-ink (${hx(laccentInk)}) for accent-coloured text.`);
  } else if (contrast(P.steps[anchor], lbg) < 3) {
    laccent = laccentInk;
    notes.push(`In light mode --accent uses ${laccent} (darker than --primary) for contrast; dark mode uses a lighter step.`);
  }
  const ltextHex = N.steps[900];
  let lAccentText = textOn(hx(laccent), ltextHex);
  // Body text on the accent must pass 4.5:1. A mid-tone brand colour where neither white nor the ink does (a pop red
  // at L≈0.6) moves --accent to the nearest darker shade where white passes; --primary stays the brand colour for
  // blocks and display-size type.
  if (contrast(lAccentText, hx(laccent)) < 4.5 && laccent.startsWith("primary-")) {
    const at = STEPS.indexOf(Number(laccent.split("-")[1]) as Step);
    const step = STEPS.slice(at + 1).find((s) => contrast("#FFFFFF", P.steps[s]) >= 4.5);
    if (step) {
      notes.push(`--accent uses primary-${step} (not ${laccent}): no text colour reaches 4.5:1 on ${hx(laccent)}, white does on primary-${step}. Keep ${laccent} for blocks and display-size type only.`);
      laccent = `primary-${step}`;
      lAccentText = "#FFFFFF";
    }
  }
  const light: RoleMap = {
    bg: "neutral-100",
    surface: "neutral-50",
    text: "neutral-900",
    muted: lmuted,
    border: "neutral-200",
    accent: laccent,
    accentText: lAccentText === ltextHex ? "neutral-900" : lAccentText,
    highlight: ref(H, firstStep(H, darkerFrom(H.anchor!), lbg, 4.5), "neutral-900"),
  };
  if (m.strategy === "colour-block" || contrast(hx(laccent), lbg) < 4.5) light.accentInk = laccentInk;

  // ---- dark ----
  const dbg = N.steps[950];
  const daccent =
    m.strategy === "ink-only"
      ? ref(N, firstStep(N, [300, 200, 100], dbg, 4.5), "neutral-50")
      : ref(P, firstStep(P, lighterFrom(anchor), dbg, 4.5), "neutral-100");
  const dAccentText = textOn(hx(daccent), dbg);
  const dark: RoleMap = {
    bg: "neutral-950",
    surface: "neutral-900",
    text: "neutral-100",
    muted: ref(N, firstStep(N, [400, 300, 200], dbg, 4.6), "neutral-100"),
    border: "neutral-800",
    accent: daccent,
    accentText: dAccentText === dbg ? "neutral-950" : dAccentText,
    // Highlight is used for small text (prices, labels), so it must pass 4.5:1 too.
    highlight: ref(H, firstStep(H, lighterFrom(H.anchor!), dbg, 4.5), "neutral-100"),
  };

  return { mood: m, light: resolveRoles(scales, light), dark: resolveRoles(scales, dark), notes, scales, roles: { light, dark } };
}

/** CSS declarations for semantic tokens pointing at shade variables. */
export function roleVars(roles: RoleMap, indent = "  "): string {
  return Object.entries(roles)
    .filter(([, v]) => v)
    .map(([k, v]) => `${indent}--${varName(k)}: ${refVar(v!)};`)
    .join("\n");
}

/**
 * Full colour CSS: source variables, the three scales (hex fallback + live derivation),
 * and the semantic tokens for the chosen theme.
 */
export function colorCss(r: PaletteResult, theme: "light" | "dark" | "both" = "light"): string {
  const S = r.scales;
  const scaleLines = (key: "steps" | "derived", indent: string) =>
    (["primary", "secondary", "neutral"] as const)
      .map((n) => STEPS.map((s) => `${indent}--${n}-${s}: ${S[n][key][s]};`).join("\n"))
      .join("\n");
  const base = theme === "dark" ? r.roles.dark : r.roles.light;
  return [
    `:root {`,
    `  /* Brand colours: change these and every shade + token follows. */`,
    `  --primary: ${S.primary.source};`,
    `  --secondary: ${S.secondary.source};`,
    `  --neutral-tint: ${S.neutral.source};`,
    `  /* Shades (fallback values; derived live below where supported) */`,
    scaleLines("steps", "  "),
    `  /* Semantic tokens: always style with these or with the shades, never raw hex */`,
    roleVars(base),
    `}`,
    `@supports (color: oklch(from red l c h)) {`,
    `  :root {`,
    scaleLines("derived", "    "),
    `  }`,
    `}`,
    theme === "both"
      ? `[data-theme="dark"] {\n${roleVars(r.roles.dark)}\n}\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n${roleVars(r.roles.dark, "    ")}\n  }\n}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Which text colour each brand shade takes when a section, chip or button is filled with it: the ink (--text) when
 * it reaches 4.5:1, else white, else the shade is for blocks and display-size type only. Section colour chapters and
 * coloured bands read this instead of guessing (dark text on a pop red is about 3.5–4.7:1, white on it fails).
 */
export function textOnShades(r: PaletteResult, scale: "primary" | "secondary"): Array<{ steps: Step[]; text: "--text" | "white" | "large only"; ratio: number }> {
  const ink = r.light.text;
  const out: Array<{ steps: Step[]; text: "--text" | "white" | "large only"; ratio: number }> = [];
  for (const st of STEPS) {
    const fill = r.scales[scale].steps[st];
    const ci = contrast(ink, fill), cw = contrast("#FFFFFF", fill);
    const text = ci >= 4.5 && ci >= cw ? "--text" : cw >= 4.5 ? "white" : ci >= 4.5 ? "--text" : "large only";
    const ratio = text === "--text" ? ci : text === "white" ? cw : Math.max(ci, cw);
    const last = out[out.length - 1];
    if (last && last.text === text) { last.steps.push(st); last.ratio = Math.min(last.ratio, ratio); }
    else out.push({ steps: [st], text, ratio });
  }
  return out;
}

function textOnLine(r: PaletteResult, scale: "primary" | "secondary"): string {
  const rng = (s: Step[]) => (s.length > 1 ? `${s[0]}–${s[s.length - 1]}` : `${s[0]}`);
  return textOnShades(r, scale).map((g) => `${rng(g.steps)} → ${g.text === "large only" ? `large type only (best ${(Math.floor(g.ratio * 10) / 10).toFixed(1)}:1)` : `${g.text} (≥${(Math.floor(g.ratio * 10) / 10).toFixed(1)}:1)`}`).join("; ");
}

/** Short guide to the shade system, shared by the spec and the palette report. */
export function shadeGuide(r: PaletteResult): string {
  const a = (n: "primary" | "secondary") => `--${n} = ${r.scales[n].source} (sits on ${n}-${r.scales[n].anchor})`;
  return [
    `- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary ${textOnLine(r, "primary")}. Secondary ${textOnLine(r, "secondary")}.`,
    `- Two brand colours, each with 11 shades: ${a("primary")}; ${a("secondary")}. Greys come from \`--neutral-*\`${r.scales.neutral.source === "var(--primary)" ? ", tinted by --primary" : ""}.`,
    `- Use shades by step: \`--primary-500\`, \`--primary-100\` for a tinted panel, \`--neutral-200\` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.`,
    `- To re-theme, change only \`--primary\` / \`--secondary\`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.`,
    `- Never add colours outside these scales.`,
  ].join("\n");
}

/** How close the mood's accent hue is to accents actually observed in a niche (0..1). */
export function paletteAffinity(mood: ColorMood, observed: string[]): number {
  const accents = observed
    .filter((h) => /^#[0-9a-f]{6}$/i.test(h))
    .map((h) => rgbToOklch(hexToRgb(h)))
    .filter((o) => o.c > 0.06); // ignore neutrals
  if (!accents.length || mood.accent.c < 0.03) return 0;
  const best = Math.min(...accents.map((o) => Math.min(Math.abs(o.h - mood.accent.h), 360 - Math.abs(o.h - mood.accent.h))));
  return Math.max(0, 1 - best / 60);
}

export function moodScore(mood: ColorMood, words: string[]): number {
  return mood.personality.reduce((s, p) => s + (words.some((w) => w.startsWith(p.slice(0, 5)) || p.startsWith(w.slice(0, 5))) ? 1 : 0), 0);
}
