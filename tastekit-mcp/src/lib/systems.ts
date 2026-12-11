// Type / label / emphasis / colour systems measured from 30 professional Webflow templates
// (research/webflow). Each brand gets one of each, seeded, so headlines follow a real
// designer's system instead of the model's habit ("4-6 words + one italic serif word").

import { library, type ColorSystem, type EmphasisDevice, type Font, type LabelSystem, type TypeSystem } from "./library.js";
import { patternExcluded, type BriefFacts } from "./exclusions.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";
import { lineHeightFor, trackingFor } from "./ui-system.js";

const overlap = (a: string[] = [], b: string[] = []) => {
  const s = new Set(b.map((x) => x.toLowerCase()));
  return a.filter((x) => s.has(x.toLowerCase())).length;
};

/** Which kinds of display face a font counts as. */
export function fontKinds(f: Font): string[] {
  const k: string[] = [f.category];
  if (/condens|compress|narrow|tall|gothic/i.test(f.classification)) k.push("condensed");
  if (f.category === "display" && /serif|didone|slab|clarendon/i.test(f.classification)) k.push("serif");
  if (f.category !== "display" && /display|poster|fat|heavy|wide|extended|idiosyncratic/i.test(f.classification)) k.push("display");
  return k;
}

export function systemFits(sys: TypeSystem, display: Font): boolean {
  const kinds = fontKinds(display);
  if (!sys.needs.some((n) => kinds.includes(n))) return false;
  // Hairline systems need a face that actually goes light.
  if (sys.h1.weight <= 300 && !display.weights.some((w) => w <= 300)) return false;
  return true;
}

/** Largest size in a clamp()/px/rem value, in rem. */
export function maxRem(size: string): number {
  const vals = [...size.matchAll(/([\d.]+)(rem|px)/g)].map((m) => (m[2] === "px" ? Number(m[1]) / 16 : Number(m[1])));
  return vals.length ? Math.max(...vals) : 0;
}

export const snapWeight = (f: Font, w: number) =>
  f.weights.length ? f.weights.reduce((b, x) => (Math.abs(x - w) < Math.abs(b - w) ? x : b), f.weights[0]) : w;

export interface PickedSystems {
  type: TypeSystem;
  label: LabelSystem;
  emphasis: EmphasisDevice;
  /** resolved weights for THESE fonts */
  h1Weight: number;
  h2Weight: number;
  bodyWeight: number;
  /** tracking adjusted for the face (serifs never go below -0.01em) */
  h1Tracking: string;
  h2Tracking: string;
  /** sizes adjusted for the face's width (wide/extended faces set ~35% smaller) */
  h1Size: string;
  h2Size: string;
  /** caps-only display faces are always set uppercase */
  h1Case: "none" | "upper";
  h2Case: "none" | "upper";
}

/** Scale every number in a clamp()/rem/vw/px size. */
export function scaleSize(size: string, f: number): string {
  if (f === 1) return size;
  return size.replace(/([\d.]+)(rem|vw|px|em)/g, (_, n, u) => `${+(Number(n) * f).toFixed(2)}${u}`);
}

/** Emphasis devices that belong with a type system. */
const NATURAL_EMPHASIS: Record<string, string[]> = {
  "giant-wordmark-drop": ["superscript-index", "inline-image", "two-tone-line"],
  "sentence-statement": ["dimmed-connectors", "two-tone-line", "inline-image"],
  "condensed-caps-regular": ["split-alignment", "outlined-repeat", "two-tone-line"],
  "modular-small-hero": ["ghost-numerals", "unit-accent", "two-tone-line"],
  "serif-upright-quiet": ["whole-line-face-swap", "two-tone-line", "unit-accent"],
  "serif-caps-masthead": ["whole-line-face-swap", "superscript-index"],
  "thin-display": ["two-tone-line", "dimmed-connectors"],
  "one-family-weight-ladder": ["two-tone-line", "hanging-size-jump", "unit-accent"],
  "stacked-index-list": ["superscript-index", "inline-image"],
  "numbers-lead": ["unit-accent", "ghost-numerals"],
  "split-two-line": ["split-alignment", "two-tone-line", "whole-line-face-swap"],
};

export function pickSystems(opts: {
  vibe: string | undefined;
  directionWords: string[];
  pairingPersonality: string[];
  words: string[];
  display: Font;
  body: Font;
  hasMono: boolean;
  light: boolean;
  heavy: boolean;
  /** direction asks for huge / edge-to-edge type */
  big?: boolean;
  /** the brief's facts: an emphasis device whose own rule holds (a photo chip between words on a serious brand) is out */
  facts?: BriefFacts;
  rand: () => number;
}): PickedSystems | null {
  const S = library().systems;
  if (!S.typeSystems.length) return null;
  const groups = vibeGroups(opts.vibe);
  const twoFamilies = opts.display.family !== opts.body.family;

  const fitting = S.typeSystems.filter((t) => systemFits(t, opts.display));
  const pool = fitting.length ? fitting : S.typeSystems;
  const type = pickWeighted(
    pool.map((t) => ({
      item: t,
      score:
        groupFit(groups, t.personality) * 3 +
        overlap(t.personality, opts.directionWords) * 1.2 +
        overlap(t.personality, opts.pairingPersonality) +
        overlap(t.personality, opts.words) * 0.3 +
        (t.singleFamily ? (twoFamilies ? -2 : 2) : 0) +
        // A light direction ("never bold") shouldn't land on bold-led systems.
        (opts.light && t.h1.weight >= 600 ? -2 : 0) +
        (opts.heavy && t.h1.weight <= 300 ? -3 : 0) +
        (opts.big ? (maxRem(t.h1.size) >= 8 ? 3 : -2) : 0) +
        // Use a face for what makes it distinctive: condensed faces want condensed/split systems, big notes want big type.
        (fontKinds(opts.display).includes("condensed") && t.needs.includes("condensed") ? 3 : 0) +
        (/\b(?:9[6-9]|1\d\d)px\+|display sizes? only|48px\+ only/i.test(opts.display.notes ?? "") && maxRem(t.h1.size) < 5 ? -2 : 0),
    })),
    opts.rand,
    4,
    2.5,
  )!;

  const label = pickWeighted(
    S.labelSystems
      .filter((l) => !l.requiresMono || opts.hasMono)
      .map((l) => ({ item: l, score: groupFit(groups, l.personality) * 2 + overlap(l.personality, opts.directionWords) + overlap(l.personality, type.personality) * 0.8 })),
    opts.rand,
    4,
    4,
  )!;

  const natural = NATURAL_EMPHASIS[type.id] ?? [];
  const emphasis = pickWeighted(
    S.emphasisDevices
      .filter((e) => (e.id !== "whole-line-face-swap" || twoFamilies) && !(opts.facts && patternExcluded(e.id, opts.facts)))
      .map((e) => ({ item: e, score: (natural.includes(e.id) ? 4 : 0) + groupFit(groups, e.personality) * 1.5 + overlap(e.personality, opts.directionWords) * 0.8 })),
    opts.rand,
    3,
    4,
  )!;

  let h1 = type.h1.weight;
  if (opts.light) h1 = Math.min(h1, 400);
  if (opts.heavy && type.id !== "condensed-caps-regular") h1 = Math.max(h1, 600);
  const h1Weight = snapWeight(opts.display, h1);
  const h2Weight = snapWeight(opts.display, opts.light ? Math.min(type.h2.weight, 400) : opts.heavy ? Math.max(type.h2.weight, 600) : type.h2.weight);
  const bodyWeight = snapWeight(opts.body, type.body.weight);
  const capsOnly = /\bcaps\b|caps-only|all-caps|uppercase only/i.test(`${opts.display.classification} ${opts.display.notes ?? ""}`) && !/small caps/i.test(opts.display.classification);
  const wide = /\bwide\b|extended|expanded/i.test(opts.display.classification);
  const factor = wide ? 0.62 : 1;
  const serifSafe = (tr: string) => (opts.display.category === "serif" && parseFloat(tr) < -0.01 ? "-0.01em" : tr);
  return { type, label, emphasis, h1Weight, h2Weight, bodyWeight, h1Tracking: wide ? "0em" : serifSafe(type.h1.tracking), h2Tracking: wide ? "0em" : serifSafe(type.h2.tracking), h1Size: scaleSize(type.h1.size, factor), h2Size: scaleSize(type.h2.size, factor), h1Case: capsOnly ? "upper" : type.h1.case, h2Case: capsOnly ? "upper" : type.h2.case };
}

export function pickColorSystem(opts: { vibe: string | undefined; directionWords: string[]; words: string[]; nicheId?: string; hasBrandColour: boolean; rand: () => number }): ColorSystem | null {
  const S = library().systems;
  if (!S.colorSystems.length) return null;
  const groups = vibeGroups(opts.vibe);
  // A brand colour must stay visible: no "no hue" systems.
  const pool = S.colorSystems.filter((c) => !(opts.hasBrandColour && c.accentMode === "ink"));
  return pickWeighted(
    pool.map((c) => ({
      item: c,
      score: groupFit(groups, c.personality) * 3 + overlap(c.personality, opts.directionWords) * 1.2 + overlap(c.personality, opts.words) * 0.3,
    })),
    opts.rand,
    4,
    4,
  ) ?? null;
}

const caseCss = (c: string) => (c === "upper" ? " text-transform: uppercase;" : "");

/** Smallest rendered size of a clamp()/vw/rem/px value, in px (vw measured at a 375px phone). */
export function minPx(size: string): number | null {
  const first = size.match(/clamp\(\s*([^,]+),/)?.[1] ?? size;
  const m = first.match(/([\d.]+)\s*(rem|px|vw|em)/);
  if (!m) return null;
  const n = Number(m[1]);
  return m[2] === "px" ? n : m[2] === "vw" ? n * 3.75 : n * 16;
}

/**
 * Line-height and tracking for the mobile size of a headline. A 0.9 line-height that suits 96px
 * makes a 40px phone headline collide; the measured size curve loosens it. Caps have no descenders: skipped.
 */
export function mobileHeadingCss(p: PickedSystems): string {
  const rows: string[] = [];
  const one = (sel: string, size: string, lh: string, tracking: string, kase: string) => {
    const px = minPx(size);
    if (px == null || px >= 48 || kase === "upper") return;
    const want = lineHeightFor(px);
    const have = Number.parseFloat(lh);
    if (!Number.isFinite(have) || want - have < 0.08) return;
    const tr = Math.max(Number.parseFloat(tracking) || 0, trackingFor(px));
    rows.push(`  ${sel} { line-height: ${want}; letter-spacing: ${tr === 0 ? "0" : `${tr}em`}; }`);
  };
  one("h1, .display", p.h1Size, String(p.type.h1.lineHeight), p.h1Tracking, p.h1Case);
  one("h2", p.h2Size, String(p.type.h2.lineHeight), p.h2Tracking, p.h2Case);
  return rows.length ? `@media (max-width: 767px) { /* mobile sizes: line-height from the measured size curve */\n${rows.join("\n")}\n}` : "";
}

/** Exact CSS for the picked system (uses the spec's font variables). */
export function systemCss(p: PickedSystems): string {
  const t = p.type;
  return [
    `h1, .display { font-family: var(--font-display); font-size: ${p.h1Size}; font-weight: ${p.h1Weight}; line-height: ${t.h1.lineHeight}; letter-spacing: ${p.h1Tracking};${caseCss(p.h1Case)} text-wrap: balance; font-synthesis: none; }`,
    `h2 { font-family: var(--font-display); font-size: ${p.h2Size}; font-weight: ${p.h2Weight}; line-height: ${t.h2.lineHeight}; letter-spacing: ${p.h2Tracking};${caseCss(p.h2Case)} text-wrap: balance; font-synthesis: none; }`,
    `body { font-size: ${t.body.size}; font-weight: ${p.bodyWeight}; line-height: ${t.body.lineHeight}; }`,
    `h1 em, h1 i, h2 em, h2 i { font-style: normal; } /* no single-word italic emphasis — see Type system */`,
    mobileHeadingCss(p),
  ]
    .filter(Boolean)
    .join("\n");
}
