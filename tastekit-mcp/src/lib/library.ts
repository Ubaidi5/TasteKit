// Loads the curated design library (JSON under /library) once, lazily.
// The same files feed the Claude skills (see scripts/build-skills.mjs),
// so the MCP and the skills never disagree.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export interface Font {
  family: string;
  source: "google" | "fontshare" | "other";
  license?: string;
  cssUrl: string | null;
  downloadUrl?: string;
  category: "serif" | "sans" | "mono" | "display" | "script";
  classification: string;
  variable?: boolean;
  weights: number[];
  italics?: boolean;
  personality: string[];
  roles: string[];
  bestFor: string[];
  overuse: "high" | "medium" | "low";
  notes?: string;
  verified?: boolean;
}

export interface Pairing {
  id: string;
  display: string;
  body: string;
  accent?: string | null;
  personality: string[];
  bestFor: string[];
  contrast: string;
  setting: {
    displayWeight?: number;
    displayTracking?: string;
    displayCase?: string;
    bodySize?: string;
    bodyLineHeight?: number;
    labelStyle?: string;
  };
  seenOn?: string[];
}

export interface TypeTreatment {
  id: string;
  name: string;
  description: string;
  personality: string[];
}

export interface TypographyRules {
  overused: Array<{ family: string; why: string; useInstead: string[] }>;
  principles: string[];
  scales: Array<{ id: string; ratio: number; use: string }>;
  treatments: TypeTreatment[];
}

export interface SectionPattern {
  id: string;
  name: string;
  wireframe?: string;
  description: string;
  personality: string[];
  bestFor: string[];
  generic?: boolean;
  seenOn?: string[];
  /** regex (case-insensitive) the brief's product/content must match: a pattern for one kind of business inside a broad niche (a planning app's toolset strip is not for a wedding photographer) */
  onlyFor?: string;
  /** photos this section carries (set by the hero catalog) */
  images?: number;
}

export interface LayoutLibrary {
  grids: Array<{ id: string; name: string; description: string; personality: string[] }>;
  sections: Record<string, SectionPattern[]>;
  pageRhythms: Array<{ id: string; name: string; description: string; personality: string[] }>;
}

export interface NicheReference {
  name: string;
  url: string;
  source?: string;
  fonts?: { display?: string; body?: string; other?: string[]; verified?: boolean };
  palette?: string[];
  whatMakesItDistinct?: string;
  layoutNotes?: string;
}

export interface Niche {
  id: string;
  name: string;
  aliases: string[];
  audienceExpectations: string;
  references: NicheReference[];
  sections: { mustHave: string[]; niceToHave: string[]; typicalOrder: string[] };
  layoutPatterns: Array<{ id: string; name: string; description: string; seenOn?: string[] }>;
  typography: {
    observed: Array<{ display?: string; body?: string; site?: string }>;
    trends: string[];
    recommendedPairings: Array<{ display: string; body: string; source?: string; why?: string; personality?: string[] }>;
    avoid: string[];
  };
  color: { observedPalettes: Array<{ site?: string; colors: string[]; mood?: string }>; principles: string[]; avoid: string[] };
  imagery: string[];
  motion: { typicalLevel: string; patterns: string[] };
  copyVoice: { tones: string[]; patterns: string[]; avoid: string[] };
  components: string[];
  cliches: string[];
  conversion: string[];
  sources?: string[];
}

const here = dirname(fileURLToPath(import.meta.url));
// dist/lib -> <package>/library ; bundled skill engine: engine/lib -> engine/library
const ROOT = [join(here, "..", "library"), join(here, "..", "..", "library")].find((p) => existsSync(join(p, "typography"))) ?? join(here, "..", "..", "library");

function readJson<T>(rel: string, fallback: T): T {
  const p = join(ROOT, rel);
  if (!existsSync(p)) return fallback;
  return JSON.parse(readFileSync(p, "utf8")) as T;
}

export interface TypeRole { size: string; weight: number; lineHeight: number; tracking: string; case: "none" | "upper" }
export interface TypeSystem {
  id: string; name: string; from: string[]; personality: string[];
  /** display-font kinds it works with: sans | serif | display | condensed */
  needs: string[];
  h1: TypeRole; h2: TypeRole; body: { size: string; weight: number; lineHeight: number };
  scale: string; headlineCopy: string; rules: string[]; singleFamily?: boolean;
}
export interface LabelSystem { id: string; name: string; from: string[]; personality: string[]; css: string; requiresMono?: boolean }
export interface EmphasisDevice { id: string; name: string; from: string[]; personality: string[]; how: string }
export interface ColorSystem { id: string; name: string; from: string[]; personality: string[]; accentShare: string; rules: string[]; accentMode: "ink" | "accent" | "ramp" | "flood" }
export interface WebflowSystems {
  about: string; findings: string[];
  typeSystems: TypeSystem[]; labelSystems: LabelSystem[]; emphasisDevices: EmphasisDevice[]; colorSystems: ColorSystem[];
  bannedTreatments: string[]; antiSlop: string[];
}

export interface MotionPattern {
  id: string; name: string; group: string; level: "subtle" | "expressive" | "cinematic"; trigger: string;
  personality: string[]; bestFor: string[]; seenOn: string[]; params: Record<string, unknown>;
  library: string; cost: string; html: string; css: string; js: string; fallback: string; perf: string; reducedMotion: string; avoidWhen: string;
}
export interface MotionSystem { id: string; name: string; personality: string[]; description: string; patternIds: string[]; seenOn: string[] }
export interface MotionLibrary {
  patterns: MotionPattern[];
  systems: MotionSystem[];
  easings: Array<{ name: string; value: string; feel: string; seenOn?: string[] }>;
  aiSlop: string[];
  findings: string[];
  conventions: string;
  measured: Record<string, unknown> & { findings?: string[] };
  webglRules: string[];
  tools: { libraries: Array<Record<string, unknown>>; native: Array<Record<string, unknown>>; decisions: Array<{ need: string; use: string; notThis: string; why: string }>; findings: string[] };
}

export interface VisualStyle {
  id: string; name: string; summary: string; era: string;
  keywords: string[]; triggers: string[];
  fitsNiches: string[]; avoidNiches: string[]; fitsVibes: string[];
  defaultIntensity: "accent" | "full";
  intensity: { accent: string; full: string };
  recipe: { tokens: Record<string, string>; css: string; rules: string[] };
  color: { light: string; dark: string; principles: string[]; hueCount: string; avoid: string[] };
  typography: string[]; components: string[]; motion: string[]; accessibility: string[]; performance: string[]; browserSupport: string;
  combinesWith: string[]; clashesWith: string[]; sloppyVersion: string[];
  references: Array<{ name: string; url: string; verified: boolean; notes: string }>;
}

/** Quartiles of one measurement across the DESIGN.md study set. */
export interface Quantiles { n: number; min: number; p25: number; median: number; p75: number; max: number }
/** Distributions measured across real sites' DESIGN.md files (research/design-md). Shares are fractions 0–1. */
export interface Calibration {
  about: string;
  source: Record<string, unknown>;
  findings: string[];
  sizeCurves: Array<{ size: string; n: number; lineHeight: number; trackingEm: number }>;
  typography: { scaleRatio: Quantiles | null; displaySizePx: Quantiles | null; displayWeight: Record<string, number>; distinctHeadingWeights: Record<string, number>; familyCount: Record<string, number> };
  shape: { buttonShape: Record<string, number>; buttonRadiusPx: Quantiles | null; cardRadiusPx: Quantiles | null; inputRadiusPx: Quantiles | null; cardVsButtonRadius: Record<string, number> };
  components: { buttonHeightPx: Quantiles | null; buttonPadXPx: Quantiles | null; inputHeightPx: Quantiles | null };
  spacing: { base: Record<string, number>; maxStepPx: Quantiles | null };
  elevation: Record<string, number>;
  responsive: { breakpointsPx: Record<string, number>; touchTargetPx: Quantiles | null };
  byCategory: Record<string, { sites: number; buttonShape: Record<string, number>; elevation: Record<string, number>; cardRadius: Quantiles | null; displaySize: Quantiles | null }>;
}

export interface CopyTell { id: string; name: string; description: string; detection: string; fix: string; verdict: string; realShare: number; aiShare: number; examples: string[] }
export interface CopyPattern { id: string; description: string; niches: string[]; seenOn: string[]; template: string; avoids: string }
export interface CopyLibrary { composite: { tells: string[]; threshold: number }; measured: Record<string, any>; tells: CopyTell[]; patterns: CopyPattern[] }

let cache:
  | {
      fonts: Font[];
      pairings: Pairing[];
      typeRules: TypographyRules;
      layout: LayoutLibrary;
      niches: Niche[];
      systems: WebflowSystems;
      motion: MotionLibrary;
      styles: VisualStyle[];
      copy: CopyLibrary;
      calibration: Calibration;
    }
  | undefined;

export function library() {
  if (cache) return cache;
  const nicheDir = join(ROOT, "niches");
  const niches: Niche[] = existsSync(nicheDir)
    ? readdirSync(nicheDir)
        .filter((f) => f.endsWith(".json"))
        .sort()
        .map((f) => readJson<Niche>(`niches/${f}`, undefined as unknown as Niche))
    : [];
  cache = {
    fonts: readJson<Font[]>("typography/fonts.json", []),
    pairings: readJson<Pairing[]>("typography/pairings.json", []),
    typeRules: readJson<TypographyRules>("typography/rules.json", { overused: [], principles: [], scales: [], treatments: [] }),
    layout: readJson<LayoutLibrary>("layout/patterns.json", { grids: [], sections: {}, pageRhythms: [] }),
    niches,
    motion: undefined as unknown as MotionLibrary,
    styles: readJson<VisualStyle[]>("styles/styles.json", []),
    copy: readJson<CopyLibrary>("copy/copy.json", { composite: { tells: [], threshold: 3 }, measured: {}, tells: [], patterns: [] }),
    calibration: readJson<Calibration>("calibration/design-md.json", { about: "", source: {}, findings: [], sizeCurves: [], typography: { scaleRatio: null, displaySizePx: null, displayWeight: {}, distinctHeadingWeights: {}, familyCount: {} }, shape: { buttonShape: {}, buttonRadiusPx: null, cardRadiusPx: null, inputRadiusPx: null, cardVsButtonRadius: {} }, components: { buttonHeightPx: null, buttonPadXPx: null, inputHeightPx: null }, spacing: { base: {}, maxStepPx: null }, elevation: {}, responsive: { breakpointsPx: {}, touchTargetPx: null }, byCategory: {} }),
    systems: readJson<WebflowSystems>("webflow/systems.json", { about: "", findings: [], typeSystems: [], labelSystems: [], emphasisDevices: [], colorSystems: [], bannedTreatments: [], antiSlop: [] }),
  };
  const ms = readJson<Partial<MotionLibrary> & { systems?: MotionSystem[] }>("motion/systems.json", {});
  cache.motion = {
    patterns: readJson<MotionPattern[]>("motion/patterns.json", []),
    systems: ms.systems ?? [],
    easings: ms.easings ?? [],
    aiSlop: ms.aiSlop ?? [],
    findings: ms.findings ?? [],
    conventions: ms.conventions ?? "",
    measured: ms.measured ?? {},
    webglRules: ms.webglRules ?? [],
    tools: readJson("motion/tools.json", { libraries: [], native: [], decisions: [], findings: [] }),
  };
  const banned = new Set(cache.systems.bannedTreatments);
  cache.typeRules.treatments = cache.typeRules.treatments.filter((t) => !banned.has(t.id));
  return cache;
}

export function getFont(family: string): Font | undefined {
  const f = family.toLowerCase();
  return library().fonts.find((x) => x.family.toLowerCase() === f);
}

export function getNiche(id: string): Niche | undefined {
  return library().niches.find((n) => n.id === id);
}

/** Match free text (product description etc.) to a niche id. */
/**
 * The brief's niche. A niche pinned by decide_design wins; otherwise the product line decides, and only
 * when it names nothing do audience/page type count. (The decided audience sentence mentions "brides",
 * which used to flip "wedding and portrait photographer" from the photographer niche to the wedding one.)
 */
export function nicheOf(brief: { niche?: string; product?: string; audience?: string; pageType?: string }): Niche | undefined {
  if (brief.niche) { const n = library().niches.find((x) => x.id === brief.niche); if (n) return n; }
  return detectNiche(brief.product ?? "") ?? detectNiche([brief.product, brief.audience, brief.pageType].filter(Boolean).join(" "));
}

export function detectNiche(text: string): Niche | undefined {
  const t = ` ${text.toLowerCase()} `;
  let best: { n: Niche; s: number } | undefined;
  for (const n of library().niches) {
    const terms = [...new Set([n.id.replace(/-/g, " "), n.name, ...(n.aliases ?? [])].map((x) => x.toLowerCase()))];
    let s = 0;
    for (const term of terms) {
      if (!term) continue;
      const re = new RegExp(`(?<!\\w)${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:s|es)?(?![\\w-])`, "i");
      // Specific multi-word phrases ("recruitment agency") beat single generic words ("agency").
      if (re.test(t)) s += term.split(" ").length * 2 + 1;
    }
    // Tie-break on the id's own words ("wedding photographer portfolio" → photographer-portfolio).
    if (s) for (const w of n.id.split("-")) if (w.length > 3 && new RegExp(`\\b${w}(?:s|es)?\\b`).test(t)) s += 1;
    if (s && (!best || s > best.s)) best = { n, s };
  }
  return best?.n;
}
