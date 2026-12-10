// Shape, component sizes, spacing, elevation and the responsive plan, calibrated on the
// DESIGN.md study set (research/design-md: measurements from 82 real sites).
// The direction's own words win; the data only fills what the direction leaves open,
// so a "sharp" direction stays sharp and a "999px buttons" direction stays pill.

import type { Direction } from "../data/directions.js";
import { library } from "./library.js";
import { pickWeighted } from "./seed.js";

export type ButtonShape = "pill" | "rounded" | "near-square" | "square";
export type Elevation = "hairline" | "flat-fill" | "overlays-only" | "soft" | "signature";

export interface UiSystem {
  buttonShape: ButtonShape;
  /** px per role; pill = 999 */
  radius: { button: number; input: number; card: number; image: number };
  /** where the shape came from */
  shapeFrom: "direction" | "style" | "calibrated";
  controls: { sm: number; md: number; lg: number; padX: { sm: number; md: number; lg: number }; input: number; touch: number };
  spacing: { base: 4; section: number; sectionSm: number; steps: number[] };
  elevation: { strategy: Elevation; overlayShadow: string; rules: string[]; directionNote: string };
  breakpoints: Array<{ name: string; px: number }>;
  responsive: string[];
  notes: string[];
}

/** Our niches mapped onto the study set's categories (used to weight picks). */
const NICHE_CATEGORY: Record<string, string> = {
  "ai-product": "AI & LLM Platforms",
  "developer-tool": "Developer Tools & IDEs",
  saas: "Productivity & SaaS",
  fintech: "Fintech & Crypto",
  "fashion-ecommerce": "E-commerce & Retail",
  "beauty-skincare": "E-commerce & Retail",
  jewelry: "E-commerce & Retail",
  "furniture-home": "E-commerce & Retail",
  "kids-toys": "E-commerce & Retail",
  automotive: "Automotive",
  "law-consulting": "Enterprise & Consulting",
  "editorial-media": "Media & Consumer Tech",
  "music-artist": "Media & Consumer Tech",
  "creative-agency": "Design & Creative Tools",
  "designer-portfolio": "Design & Creative Tools",
};
/** Product-UI niches: denser controls (40px buttons, 44px inputs). Everything else gets 44/48 for touch. */
const TECH = new Set(["saas", "ai-product", "developer-tool", "fintech"]);

const PILL = 999;
/** Every px number in a sentence, ranges included ("6–10px" → 6, 10). */
const nums = (s: string) =>
  [...s.matchAll(/(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*px/g)].flatMap((m) => (m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])]));

/** Read button shape and radii from a direction's `shape.radius` sentence. */
export function shapeFromText(text: string): { shape: ButtonShape; radius: UiSystem["radius"] } | null {
  const t = text.toLowerCase();
  if (!t.trim()) return null;
  const pillButtons = /(?:999px|pill)s?[^,.;]{0,20}\bbuttons?\b|\bbuttons?\b[^,.;]{0,20}(?:999px|pill)/.test(t);
  // "20–28px on images", "16–24px cards": radius named for a role
  const near = (role: RegExp) => {
    const m = t.match(new RegExp(`((?:\\d+\\s*[–-]\\s*)?\\d+)\\s*px[^,.;]{0,12}${role.source}`));
    if (!m) return null;
    const v = m[1].split(/[–-]/).map((x) => Number(x.trim()));
    return v.length > 1 ? Math.round((v[0] + v[1]) / 2) : v[0];
  };
  const all = nums(t).filter((n) => n < PILL);
  const sharp = /^0\b|^0px|sharp|\b0 with\b|^0 or\b/.test(t.trim()) || (all.length === 0 && /\bnone\b/.test(t));
  const irregular = /irregular|torn|taped/.test(t);
  const low = all.length ? Math.min(...all) : sharp ? 0 : irregular ? 6 : null;
  const high = all.length ? Math.max(...all) : low;
  if (low == null && !pillButtons) return null;
  const card = near(/(?:cards?|tiles?)/) ?? high ?? 0;
  const image = near(/(?:on )?images?/) ?? card;
  if (pillButtons) return { shape: "pill", radius: { button: PILL, input: Math.min(card || 8, 12), card, image } };
  const button = low ?? 0;
  const shape: ButtonShape = button === 0 ? "square" : button <= 4 ? "near-square" : "rounded";
  return { shape, radius: { button, input: button, card: Math.max(card, button), image } };
}

/** Median line-height and tracking for a font size, interpolated across the measured size curve. */
const BUCKET_MID: Record<string, number> = { "24-31": 28, "32-47": 40, "48-63": 56, "64-79": 72, "80-111": 96, "112+": 128 };
function curvePoints() {
  const c = library().calibration.sizeCurves;
  const pts = c.map((x) => ({ px: BUCKET_MID[x.size] ?? Number.parseFloat(x.size), lh: x.lineHeight, tr: x.trackingEm })).filter((p) => Number.isFinite(p.px));
  // Fallback when the calibration file is missing: the same medians, rounded.
  return pts.length >= 3
    ? pts.sort((a, b) => a.px - b.px)
    : [
        { px: 28, lh: 1.25, tr: 0 },
        { px: 40, lh: 1.2, tr: 0 },
        { px: 56, lh: 1.1, tr: -0.01 },
        { px: 72, lh: 1.05, tr: -0.02 },
        { px: 96, lh: 1.0, tr: -0.02 },
        { px: 128, lh: 0.9, tr: -0.01 },
      ];
}
function interp(px: number, key: "lh" | "tr"): number {
  const pts = curvePoints();
  if (px <= pts[0].px) return pts[0][key];
  for (let i = 1; i < pts.length; i++) {
    if (px <= pts[i].px) {
      const a = pts[i - 1];
      const b = pts[i];
      return a[key] + ((b[key] - a[key]) * (px - a.px)) / (b.px - a.px);
    }
  }
  return pts[pts.length - 1][key];
}
export const lineHeightFor = (px: number) => Math.round(interp(px, "lh") * 100) / 100;
/** Tracking in em. Never tighter than the measured median: product sites track lightly. */
export const trackingFor = (px: number) => Math.round(Math.min(0, interp(px, "tr")) * 1000) / 1000;

function weighted<T extends string>(shares: Record<string, number>, allowed: T[], rand: () => number, fallback: T): T {
  const items = allowed.filter((k) => (shares[k] ?? 0) > 0).map((k) => ({ item: k, score: Math.log(shares[k]) }));
  return pickWeighted(items, rand, items.length || 1, 1) ?? fallback;
}

export function pickUiSystem(opts: { direction?: Direction; nicheId?: string; styleId?: string; rand: () => number }): UiSystem {
  const C = library().calibration;
  const d = opts.direction;
  const cat = opts.nicheId ? C.byCategory[NICHE_CATEGORY[opts.nicheId] ?? ""] : undefined;
  const notes: string[] = [];

  // ---- shape ----
  let shapeFrom: UiSystem["shapeFrom"] = "calibrated";
  let read = d ? shapeFromText(d.shape.radius) : null;
  if (read) shapeFrom = "direction";
  if (!read) {
    const shares = cat && cat.sites >= 5 ? cat.buttonShape : C.shape.buttonShape;
    const shape = weighted<ButtonShape>(shares, ["pill", "rounded", "near-square", "square"], opts.rand, "rounded");
    const cardMed = (cat && cat.sites >= 5 ? cat.cardRadius?.median : undefined) ?? C.shape.cardRadiusPx?.median ?? 12;
    const radius =
      shape === "pill" ? { button: PILL, input: 8, card: Math.max(cardMed, 12), image: Math.max(cardMed, 12) }
      : shape === "square" ? { button: 0, input: 0, card: 0, image: 0 }
      : shape === "near-square" ? { button: 4, input: 4, card: 8, image: 8 }
      : { button: 8, input: 8, card: Math.max(cardMed, 12), image: Math.max(cardMed, 12) };
    read = { shape, radius };
    notes.push(`Button shape "${shape}" was picked from how ${cat && cat.sites >= 5 ? Object.entries(C.byCategory).find(([, v]) => v === cat)?.[0] : "real"} sites shape buttons (study set).`);
  }
  if (opts.styleId) {
    shapeFrom = "style";
    notes.push("The visual style's recipe wins on radius, borders and shadows; keep the sizes, spacing and responsive plan below.");
  }

  // ---- controls ----
  const tech = !!opts.nicheId && TECH.has(opts.nicheId);
  const controls = { sm: 36, md: tech ? 40 : 44, lg: 48, padX: { sm: 16, md: 20, lg: 24 }, input: tech ? 44 : 48, touch: 44 };

  // A radius of half the button height or more already reads as a pill.
  if (read.shape === "rounded" && read.radius.button * 2 >= controls.md) {
    read = { shape: "pill", radius: { ...read.radius, button: PILL } };
  }

  // ---- spacing ----
  const words = d ? [...d.keywords, ...d.layout, d.tagline].join(" ").toLowerCase() : "";
  const airy = /airy|editorial|luxur|quiet|gallery|generous|whitespace|calm|museum/.test(words);
  const dense = /dense|data|terminal|dashboard|compact|brutal|tight/.test(words);
  const section = airy ? 128 : dense ? 72 : (C.spacing.maxStepPx?.median ?? 96);
  const sectionSm = Math.max(40, Math.round((section * 0.6) / 8) * 8);
  const spacing = { base: 4 as const, section, sectionSm, steps: [4, 8, 12, 16, 24, 32, 48, 64, section].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b) };

  // ---- elevation ----
  const sh = (d?.shape.shadow ?? "").toLowerCase();
  const border = (d?.shape.border ?? "").toLowerCase();
  let strategy: Elevation;
  if (!d) strategy = weighted<Elevation>({ hairline: C.elevation.hairline ?? 0.55, "overlays-only": C.elevation["overlays-only"] ?? 0.32, "flat-fill": C.elevation["flat-fill"] ?? 0.11 }, ["hairline", "overlays-only", "flat-fill"], opts.rand, "hairline");
  else if (/^none\b|^none$/.test(sh.trim()) || sh.trim() === "") strategy = /hairline|1px|rule|border/.test(border) && !/^none|^rare/.test(border.trim()) ? "hairline" : "flat-fill";
  else if (/soft|layered|glow behind|large soft/.test(sh) && !/hard|offset/.test(sh)) strategy = "soft";
  else strategy = "signature";
  const pct = (k: string) => `${Math.round((C.elevation[k] ?? 0) * 100)}%`;
  const ELEVATION_RULES: Record<Elevation, string[]> = {
    hairline: ["Separate surfaces with 1px hairlines (--border) and close background tones, not shadows.", `Measured: ${pct("hairline")} of real sites build depth this way; only ${pct("shadow")} shadow ordinary cards.`],
    "flat-fill": ["Group content with flat fills one step off the page (--surface), no borders and no shadows.", `Measured: ${pct("flat-fill")} of real sites are this flat; it only works when the type does the hierarchy.`],
    "overlays-only": ["Cards and sections stay flat (fill or hairline). Shadows appear only on things that float: menus, popovers, modals, toasts, a sticky nav.", `Measured: ${pct("overlays-only")} of real sites keep shadows for overlays only.`],
    soft: ["This direction allows a soft shadow, but give it to ONE raised thing per section (the hero product shot, one featured card), never to every card.", "Menus, modals and toasts use --shadow-overlay.", `Measured: only ${pct("shadow")} of real sites shadow ordinary cards; ${pct("hairline")} use hairlines.`],
    signature: ["The direction's shadow is a signature, not elevation: use it exactly as written, on the elements it names.", "Floating UI (menus, modals, toasts) uses --shadow-overlay."],
  };

  // ---- responsive ----
  const breakpoints = [
    { name: "sm", px: 640 },
    { name: "md", px: 768 },
    { name: "lg", px: 1024 },
    { name: "xl", px: 1280 },
    { name: "2xl", px: 1536 },
  ];
  const bp = (n: number) => `${Math.round((C.responsive.breakpointsPx[`${n}px`] ?? 0) * 100)}%`;
  const responsive = [
    `Design at 375px and 1440px; check 768px and 1024px too (the two widths real sites break at most: ${bp(768)} and ${bp(1024)}). Breakpoints are Tailwind v4's defaults: sm 640, md 768, lg 1024, xl 1280.`,
    "Grids: 3-up → 2-up at md → 1-up below md. Never squeeze 3 columns into a phone.",
    "Rows that don't fit (logo strips, tabs, product rows, pricing comparison) become a horizontal scroll-snap row with the next item peeking, not a wrapped pile.",
    "Nav collapses to a menu button below lg. The primary CTA stays visible in the bar next to the menu button (most sites lose it; keeping it is an easy win).",
    `Every tap target is at least ${controls.touch}px tall. Small (sm) buttons and icon buttons keep a ${controls.touch}px hit area with padding or a ::before overlay.`,
    `Section spacing: ${section}px on desktop, ${sectionSm}px under md. Side padding 20–24px on phones.`,
    "Headlines step down with clamp(), and line-height loosens as size drops (see the size curve in Typography). Never set the mobile h1 at the desktop line-height.",
    "Images keep their aspect ratio and crop with object-fit; full-bleed bands stay full-bleed, framed images keep their radius.",
  ];

  return {
    buttonShape: read.shape,
    radius: read.radius,
    shapeFrom,
    controls,
    spacing,
    elevation: {
      strategy,
      overlayShadow: "0 12px 32px -12px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.06)",
      rules: ELEVATION_RULES[strategy],
      directionNote: d ? `radius ${d.shape.radius}; borders ${d.shape.border}; shadows ${d.shape.shadow}` : "",
    },
    breakpoints,
    responsive,
    notes,
  };
}

const rad = (n: number) => (n >= PILL ? "999px" : `${n}px`);

/** CSS custom properties for the UI system (merged into the spec's :root). */
export function uiCssVars(u: UiSystem): string[] {
  return [
    `  --radius-button: ${rad(u.radius.button)};`,
    `  --radius-input: ${rad(u.radius.input)};`,
    `  --radius-card: ${rad(u.radius.card)};`,
    `  --radius-image: ${rad(u.radius.image)};`,
    `  --radius-pill: 999px;`,
    `  --control-sm: ${u.controls.sm}px;`,
    `  --control-md: ${u.controls.md}px;`,
    `  --control-lg: ${u.controls.lg}px;`,
    `  --control-px: ${u.controls.padX.md}px;`,
    `  --input-h: ${u.controls.input}px;`,
    `  --touch-min: ${u.controls.touch}px;`,
    `  --space-section: ${u.spacing.section}px;`,
    `  --space-section-sm: ${u.spacing.sectionSm}px;`,
    `  --shadow-overlay: ${u.elevation.overlayShadow};`,
  ];
}

/** Tailwind v4 @theme block (literal values, so there is no var() self-reference). */
export function uiTheme(u: UiSystem): string {
  return [
    "@theme {",
    `  --radius-button: ${rad(u.radius.button)};`,
    `  --radius-input: ${rad(u.radius.input)};`,
    `  --radius-card: ${rad(u.radius.card)};`,
    `  --radius-image: ${rad(u.radius.image)};`,
    `  --spacing-control-sm: ${u.controls.sm}px;`,
    `  --spacing-control-md: ${u.controls.md}px;`,
    `  --spacing-control-lg: ${u.controls.lg}px;`,
    `  --spacing-input: ${u.controls.input}px;`,
    `  --spacing-touch: ${u.controls.touch}px;`,
    `  --spacing-section: ${u.spacing.section}px;`,
    `  --spacing-section-sm: ${u.spacing.sectionSm}px;`,
    `  --shadow-overlay: ${u.elevation.overlayShadow};`,
    "}",
  ].join("\n");
}

/** Markdown for the spec's "Shape & components" section. */
export function uiShapeBlock(u: UiSystem): string {
  const shapeLine =
    u.buttonShape === "pill" ? "pill (999px) buttons"
    : u.buttonShape === "square" ? "square (0px) buttons"
    : u.buttonShape === "near-square" ? `near-square (${u.radius.button}px) buttons`
    : `rounded (${u.radius.button}px) buttons`;
  return `## Shape & components
- Buttons: **${shapeLine}** · inputs ${rad(u.radius.input)} · cards ${rad(u.radius.card)} · images ${rad(u.radius.image)}${u.shapeFrom === "direction" ? " (from the direction)" : ""}. Use these four radii and the pill only; no other values.
- Control heights: sm ${u.controls.sm}px (nav, inline) · md ${u.controls.md}px (default) · lg ${u.controls.lg}px (hero / main CTA) · inputs ${u.controls.input}px. Horizontal padding ${u.controls.padX.sm}/${u.controls.padX.md}/${u.controls.padX.lg}px. One primary button per view; the second action is outline, text link or ghost.
- Spacing: 4px base, steps ${u.spacing.steps.join(" · ")}px. Section gap ${u.spacing.section}px (desktop) / ${u.spacing.sectionSm}px (mobile).
- Elevation — **${u.elevation.strategy}**:
${u.elevation.rules.map((r) => `  - ${r}`).join("\n")}
${u.elevation.directionNote ? `- Direction notes: ${u.elevation.directionNote}` : ""}
${u.notes.map((n) => `- ${n}`).join("\n")}`;
}

/** With a Nav block in the spec, its nav line moves there (the Nav block carries the header's phone plan). */
export function uiResponsiveBlock(u: UiSystem, navBlock = false): string {
  return `## Responsive
${u.responsive.filter((r) => !navBlock || !/^Nav collapses/.test(r)).map((r) => `- ${r}`).join("\n")}`;
}
