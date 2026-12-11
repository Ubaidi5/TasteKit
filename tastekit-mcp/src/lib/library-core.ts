// The design library's shape, its in-memory copy and the lookups the engine runs on it. Nothing here touches the
// filesystem: library.ts loads the JSON under /library from disk for node (the MCP server, the CLI, the skills'
// engine); the Brief Playground's browser bundle seeds the same object from JSON it fetches (src/browser/).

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
  /** capitals that read as other letters (Basteleur's uncial A makes "AI" read "aI"): wrong for all-caps names */
  capsCaution?: string;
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
  /** the recipe is carried by its photos (a mosaic, a photo per step): the imagery plan never strips them */
  photoCarried?: boolean;
  /** what the section's photos show, in the recipe's own terms (a hero's cut-out subjects), for the imagery plan */
  shot?: string;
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

export interface LibraryData {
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

let cache: LibraryData | undefined;
let loader: (() => LibraryData) | undefined;

/** Where library() gets its data the first time it is asked: the node build reads /library from disk; a browser seeds it. */
export function setLibraryLoader(load: () => LibraryData): void {
  loader = load;
}

/** Hand the engine an already-loaded library (the browser bundle does this with the JSON it fetched). */
export function seedLibrary(data: LibraryData): void {
  cache = data;
}

export function library(): LibraryData {
  if (cache) return cache;
  if (!loader) throw new Error("TasteKit library not loaded: seedLibrary() or setLibraryLoader() first");
  cache = loader();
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
  if (brief.niche) { const n = resolveNiche(brief.niche); if (n) return n; }
  return detectNiche(brief.product ?? "") ?? detectNiche([brief.product, brief.audience, brief.pageType].filter(Boolean).join(" "));
}

/**
 * Words that say the thing being sold is software (an app, a subscription, a sign-up), not a firm or a venue.
 * "AI" alone is not one: an AI-assisted law firm is still a law firm.
 */
export const PRODUCT_SHAPE = /\b(?:apps?|saas|software|platform|web ?app|free trial|(?:per|a|\/)\s?(?:month|mo|year)\b|monthly (?:plan|subscription)|subscriptions?|sign[- ]?ups?|download(?:s|able)?|ios|android|app store|play store|chrome extension|plugin)\b/i;
/** Niches that sell a service done by people (a firm, a studio): their topic words (tax, bookkeeping, legal, design)
 *  also describe software for the same job, so with a product shape in the brief they give way to a product niche. */
export const SERVICE_FIRMS = new Set(["law-consulting", "creative-agency", "architecture-studio"]);
/** Niches whose product is software (or is usually sold as an app): the ones a service firm gives way to. */
export const PRODUCT_NICHES = new Set(["saas", "ai-product", "fintech", "developer-tool", "edtech"]);
/** Aliases so generic they only lean ("app" is any software, and also a gym's or a bank's app). */
const LEANING_TERMS = new Set(["app"]);
/**
 * Aliases that often say who or where rather than what is sold: "home" is also where a service happens ("home
 * delivery restaurant"), "kids" and "children" also who a class is for ("kids coding bootcamp"), "classes" and
 * "lessons" also a gym's or a pool's. Alone they only lean; once another alias of the same niche is named
 * ("kids clothing", "home decor") they count in full.
 */
const QUALIFIER_TERMS = new Set(["home", "kids", "children", "classes", "lessons"]);
/** "kids coding bootcamp", "Quran classes for kids": with one of these in the brief, the kids are the students. */
const KIDS_LEARN = /\b(?:bootcamps?|coding|programming|courses?|academy|academies|class(?:es)?|lessons?|tuition|tutors?|tutoring|schools?(?! supplies)|montessori|madrass?a|quran|camps?)\b/;
/**
 * Where a qualifier is not the product. `phrases` are removed before the term is looked for ("home delivery",
 * "home tuition": home is where it happens, while "home decor" still counts); `unless` words anywhere in the brief
 * cancel the term.
 */
const NOT_THE_PRODUCT: Record<string, { phrases?: RegExp; unless?: RegExp }> = {
  home: { phrases: /\b(?:at (?:your )?home|home[- ]?(?:deliver\w*|services?|cleaning|tuition|tutors?|nursing|care|chefs?|cook(?:ed|ing)?|made|bak\w*|kitchens?|foods?|loans?|stay|gym|pick[- ]?ups?|salon|visits?|based))\b/g },
  kids: { unless: KIDS_LEARN },
  children: { unless: KIDS_LEARN },
};

/** Every niche's score for a text, highest first (the reasons behind detectNiche, for tests and the CLI). */
export function nicheScores(text: string): Array<{ id: string; score: number }> {
  const t = ` ${text.toLowerCase()} `;
  const product = PRODUCT_SHAPE.test(t);
  const out: Array<{ n: Niche; s: number }> = [];
  for (const n of library().niches) {
    const terms = [...new Set([n.id.replace(/-/g, " "), n.name, ...(n.aliases ?? [])].map((x) => x.toLowerCase()))];
    let s = 0;
    let qualifiers = 0;
    for (const term of terms) {
      if (!term) continue;
      const re = new RegExp(`(?<!\\w)${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:s|es)?(?![\\w-])`, "i");
      const not = NOT_THE_PRODUCT[term];
      if (not?.unless?.test(t) || !re.test(not?.phrases ? t.replace(not.phrases, " ") : t)) continue;
      if (QUALIFIER_TERMS.has(term)) qualifiers++;
      // Specific multi-word phrases ("recruitment agency") beat single generic words ("agency").
      else s += LEANING_TERMS.has(term) ? 1 : term.split(" ").length * 2 + 1;
    }
    s += qualifiers * (s ? 3 : 1);
    // Tie-break on the id's own words ("wedding photographer portfolio" → photographer-portfolio).
    if (s) for (const w of n.id.split("-")) if (w.length > 3 && new RegExp(`\\b${w}(?:s|es)?\\b`).test(t)) s += 1;
    out.push({ n, s });
  }
  if (product) {
    // "an AI bookkeeping app, free trial then Rs 1,500 a month": bookkeeping and tax are the app's topic, the app is
    // the product. A service firm's topic words count a quarter once a product niche scored, and a brief that is
    // software and nothing more specific is SaaS. ("Tax consultant, download our checklist" names no product niche,
    // so the firm keeps its score.)
    const other = out.some((x) => x.s > 0 && PRODUCT_NICHES.has(x.n.id));
    for (const x of out) {
      if (other && SERVICE_FIRMS.has(x.n.id)) x.s *= 0.25;
      if (x.n.id === "saas" && x.s > 0) x.s += 1;
    }
  }
  return out.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => ({ id: x.n.id, score: x.s }));
}

export function detectNiche(text: string): Niche | undefined {
  const top = nicheScores(text)[0];
  return top ? getNiche(top.id) : undefined;
}

/** A niche the user named: an id ("saas"), a name, or words that detect one. */
export function resolveNiche(q: string | undefined): Niche | undefined {
  const s = (q ?? "").trim();
  if (!s || /^you decide$/i.test(s)) return undefined;
  return getNiche(s.toLowerCase()) ?? library().niches.find((n) => n.name.toLowerCase() === s.toLowerCase()) ?? detectNiche(s);
}
