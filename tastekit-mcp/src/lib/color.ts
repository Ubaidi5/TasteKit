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
  { id: "ultramarine-block", name: "Ultramarine block", neutralHue: 260, neutralChroma: 0.01, accent: { l: 0.42, c: 0.22, h: 268 }, highlightShift: 150, paperL: 0.97, inkL: 0.14, strategy: "colour-block", personality: ["bold", "artistic", "confident", "creative"], bestFor: ["creative-agency", "event-conference", "designer-portfolio", "coffee-cafe"] },
  { id: "acid-lime", name: "Acid lime", neutralHue: 120, neutralChroma: 0.006, accent: { l: 0.9, c: 0.2, h: 125 }, highlightShift: 180, paperL: 0.97, inkL: 0.13, strategy: "colour-block", personality: ["rebellious", "gen-z", "loud", "sporty", "creative"], bestFor: ["fitness-gym", "event-conference", "music-artist", "fashion-ecommerce"] },
  { id: "safety-orange", name: "Safety orange", neutralHue: 60, neutralChroma: 0.008, accent: { l: 0.68, c: 0.2, h: 45 }, highlightShift: 0, paperL: 0.965, inkL: 0.14, strategy: "single-accent", personality: ["energetic", "industrial", "sporty", "technical"], bestFor: ["fitness-gym", "developer-tool", "automotive", "event-conference"] },
  { id: "bubblegum", name: "Bubblegum pop", neutralHue: 350, neutralChroma: 0.02, accent: { l: 0.72, c: 0.15, h: 350 }, highlightShift: 140, paperL: 0.97, inkL: 0.17, strategy: "colour-block", personality: ["playful", "gen-z", "cute", "fun"], bestFor: ["kids-toys", "beauty-skincare", "edtech"] },
  { id: "blush-skin", name: "Blush & skin", neutralHue: 40, neutralChroma: 0.02, accent: { l: 0.62, c: 0.07, h: 25 }, highlightShift: 0, paperL: 0.965, inkL: 0.18, strategy: "single-accent", personality: ["soft", "beauty", "gentle", "feminine"], bestFor: ["beauty-skincare", "wedding", "jewelry"] },
  { id: "sage-clinic", name: "Sage clinic", neutralHue: 165, neutralChroma: 0.012, accent: { l: 0.45, c: 0.06, h: 170 }, highlightShift: -120, paperL: 0.97, inkL: 0.17, strategy: "single-accent", personality: ["calm", "trustworthy", "healthy", "clean"], bestFor: ["health-clinic", "beauty-skincare", "nonprofit"] },
  { id: "sand-sea", name: "Sand & sea", neutralHue: 80, neutralChroma: 0.02, accent: { l: 0.5, c: 0.08, h: 215 }, highlightShift: -140, paperL: 0.96, inkL: 0.17, strategy: "two-tone", personality: ["relaxed", "travel", "airy", "coastal"], bestFor: ["hotel-travel", "real-estate", "wedding"] },
  { id: "midnight-gold", name: "Midnight & gold", neutralHue: 260, neutralChroma: 0.015, accent: { l: 0.76, c: 0.11, h: 85 }, highlightShift: 0, paperL: 0.96, inkL: 0.14, strategy: "single-accent", personality: ["luxurious", "night", "cinematic", "premium"], bestFor: ["jewelry", "hotel-travel", "automotive", "music-artist"] },
  { id: "graphite-mint", name: "Graphite & mint", neutralHue: 240, neutralChroma: 0.006, accent: { l: 0.82, c: 0.14, h: 160 }, highlightShift: 0, paperL: 0.975, inkL: 0.13, strategy: "single-accent", personality: ["technical", "developer", "precise", "modern"], bestFor: ["developer-tool", "ai-product", "fintech", "saas"] },
  { id: "plum-velvet", name: "Plum velvet", neutralHue: 330, neutralChroma: 0.015, accent: { l: 0.4, c: 0.12, h: 340 }, highlightShift: 70, paperL: 0.965, inkL: 0.15, strategy: "two-tone", personality: ["sensual", "night", "music", "moody"], bestFor: ["music-artist", "beauty-skincare", "event-conference"] },
  { id: "chalk-charcoal", name: "Chalk & charcoal", neutralHue: 0, neutralChroma: 0, accent: { l: 0.2, c: 0, h: 0 }, highlightShift: 0, paperL: 0.97, inkL: 0.13, strategy: "ink-only", personality: ["minimal", "architectural", "serious", "monochrome"], bestFor: ["architecture-studio", "photographer-portfolio", "automotive", "designer-portfolio", "fashion-ecommerce"] },
  { id: "sunflower-ink", name: "Sunflower & ink", neutralHue: 90, neutralChroma: 0.015, accent: { l: 0.86, c: 0.17, h: 95 }, highlightShift: 180, paperL: 0.97, inkL: 0.15, strategy: "colour-block", personality: ["cheerful", "kids", "friendly", "optimistic"], bestFor: ["kids-toys", "edtech", "nonprofit", "coffee-cafe"] },
  { id: "rust-denim", name: "Rust & denim", neutralHue: 70, neutralChroma: 0.012, accent: { l: 0.55, c: 0.13, h: 45 }, highlightShift: 200, paperL: 0.955, inkL: 0.17, strategy: "two-tone", personality: ["rugged", "streetwear", "vintage", "casual"], bestFor: ["fashion-ecommerce", "furniture-home", "coffee-cafe"] },
  { id: "cream-cocoa-pop", name: "Cream, cocoa & pop", neutralHue: 70, neutralChroma: 0.03, accent: { l: 0.62, c: 0.19, h: 30 }, highlightShift: -170, paperL: 0.95, inkL: 0.18, strategy: "colour-block", personality: ["playful", "warm", "gen-z", "goofy", "coffee"], bestFor: ["coffee-cafe", "kids-toys", "restaurant"] },
];

export interface PaletteResult {
  mood: ColorMood;
  light: Palette;
  dark: Palette;
  notes: string[];
}

function neutral(l: number, mood: ColorMood, chromaScale = 1): string {
  return oklchToHex({ l, c: mood.neutralChroma * chromaScale, h: mood.neutralHue });
}

/**
 * Build a full light + dark palette. `brandHexes[0]` (if any) becomes the accent,
 * `brandHexes[1]` the highlight. Neutrals are tinted toward the accent so the
 * page feels of one piece (pure #FFF/#000 greys read as template).
 */
export function buildPalette(mood: ColorMood, brandHexes: string[] = []): PaletteResult {
  const notes: string[] = [];
  let accent = mood.accent;
  let m = mood;
  if (brandHexes[0]) {
    accent = rgbToOklch(hexToRgb(brandHexes[0]));
    // tint neutrals toward the brand hue, gently
    m = { ...mood, neutralHue: accent.c > 0.02 ? accent.h : mood.neutralHue };
    notes.push(`Accent taken from your brand colour ${brandHexes[0].toUpperCase()}; neutrals tinted toward its hue.`);
  }

  const accentHex = brandHexes[0]?.toUpperCase() ?? oklchToHex(accent);
  const highlightHex = brandHexes[1]?.toUpperCase() ?? (m.highlightShift
    ? oklchToHex({ l: Math.min(0.75, Math.max(0.45, accent.l)), c: Math.max(0.08, accent.c * 0.9), h: (accent.h + m.highlightShift + 360) % 360 })
    : accentHex);

  // ---- light ----
  const lbg = neutral(m.paperL, m, 0.65);
  const lsurface = neutral(Math.min(0.995, m.paperL + 0.02), m, 0.4);
  const ltext = neutral(0.2, m, 1.2);
  let lmuted = neutral(0.48, m, 1.2);
  lmuted = ensureContrast(lmuted, lbg, 4.6);
  const lborder = neutral(m.paperL - 0.09, m);
  // accent used for buttons/links on light bg: must reach 3:1 for UI, 4.5:1 if used as text
  let laccent = accentHex;
  const laccentAsText = ensureContrast(accentHex, lbg, 4.5);
  if (m.strategy === "colour-block" && contrast(accentHex, lbg) < 3) {
    notes.push(`Accent ${accentHex} is too light for text on the light background: use it as a colour BLOCK (section fill, sticker, highlighter) with --text on top, and use --accent-ink (${laccentAsText}) for accent-coloured text.`);
  } else if (contrast(accentHex, lbg) < 3) {
    laccent = laccentAsText;
    notes.push(`Accent darkened to ${laccent} for contrast on the light background.`);
  }
  const laccentText = textOn(laccent, ltext);

  // ---- dark ----
  const dbg = neutral(m.inkL, m, 0.7);
  const dsurface = neutral(m.inkL + 0.045, m, 0.7);
  const dtext = neutral(0.93, m, 0.8);
  const dmuted = ensureContrast(neutral(0.68, m, 0.9), dbg, 4.6);
  const dborder = neutral(m.inkL + 0.1, m);
  const accentO = rgbToOklch(hexToRgb(accentHex));
  let daccent = accentO.l < 0.55 ? oklchToHex({ ...accentO, l: Math.max(0.72, accentO.l + 0.3), c: Math.min(accentO.c, 0.16) }) : accentHex;
  if (m.strategy === "ink-only") daccent = oklchToHex({ l: 0.8, c: 0.08, h: m.neutralHue });
  daccent = ensureContrast(daccent, dbg, 4.5);
  const daccentText = textOn(daccent, dbg);
  // Highlight is used for small text (prices, labels), so it must pass 4.5:1 too.
  const dhighlight = ensureContrast(highlightHex, dbg, 4.5);
  const lhighlight = ensureContrast(highlightHex, lbg, 4.5);

  const light: Palette = { bg: lbg, surface: lsurface, text: ltext, muted: lmuted, border: lborder, accent: laccent, accentText: laccentText, highlight: lhighlight };
  const dark: Palette = { bg: dbg, surface: dsurface, text: dtext, muted: dmuted, border: dborder, accent: daccent, accentText: daccentText, highlight: dhighlight };
  if (m.strategy === "colour-block" || contrast(laccent, lbg) < 4.5) light.accentInk = laccentAsText;
  return { mood: m, light, dark, notes };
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
