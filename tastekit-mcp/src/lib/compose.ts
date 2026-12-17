// The "design DNA" composer. Given a brief (and optionally a direction),
// it picks typography, colour, layout and motion from the library with
// seeded variation, so every brand gets its own combination.

import { GOOGLE_ALTERNATIVE, GOOGLE_ONLY } from "../data/font-alternatives.js";
import { MOMENTS } from "../data/moments.js";
import { closesThePage, footerAsPattern, pickFooter, type FooterDNA } from "./footer.js";
import { featuresAsPattern, pickFeatures, type FeaturesDNA } from "./features.js";
import { pickTestimonials, testimonialsAsPattern, type TestimonialsDNA } from "./testimonials.js";
import { pickProcess, processAsPattern, type ProcessDNA } from "./process.js";
import { pickPricing, pricingAsPattern, type PricingDNA } from "./pricing.js";
import { STATS_ASK, heroShowsNumbers, pickStats, statsAsPattern, type StatsDNA } from "./stats.js";
import { FAQ_ASK, FAQ_NO, FAQ_SIGNAL, faqAsPattern, pickFaq, type FaqDNA } from "./faq.js";
import { heroAsPattern, pickHero, type HeroDNA } from "./hero.js";
import { heroIsPhoto, navAsPattern, pickNav, type NavDNA } from "./nav.js";
import { WORK_ASK, WORK_NO, pickWork, workAsPattern, workKind, workSlot, workSlotFor, type WorkDNA } from "./work.js";
import { CONTACT_ASK, CONTACT_NO, contactAsPattern, pickContact, type ContactDNA } from "./contact.js";
import { pickStory, storyAsPattern, storySkipReason, type StoryDNA } from "./stories.js";
import { WEBGL_SURFACE, pickBackground, type BackgroundDNA } from "./backgrounds.js";
import { TEAM_ASK, TEAM_NAMED, TEAM_NO, TEAM_SIGNAL, pickTeam, teamAsPattern, type TeamDNA } from "./team.js";
import { pickUiSystem, type UiSystem } from "./ui-system.js";
import { DIRECTION_GRID, HISTORY_IDS, directionBans } from "./consistency.js";
import { briefFacts, patternExcluded, saidNone } from "./exclusions.js";
import { getDirection, type Direction, type Palette } from "../data/directions.js";
import { type Brief, audienceType, motionLevel, statedPrices, themeChoice, tokenize, trackRecord } from "./brief-utils.js";
import { buildPalette, contrast, resolveRoles, type RoleMap, MOODS, moodScore, paletteAffinity, hexToRgb, rgbToOklch, type ColorMood, type PaletteResult } from "./color.js";
import { pickColorSystem, pickSystems, type PickedSystems } from "./systems.js";
import { pickMotion, type MotionDNA } from "./motion-pick.js";
import { styleRequest, type PickedStyle } from "./styles.js";
import { pickImagery, type ImageryDNA } from "./imagery.js";
import { pickCopy, type CopyDNA } from "./copy.js";
import { detectNiche, nicheOf, getFont, library, type ColorSystem, type Font, type Niche, type Pairing, type SectionPattern, type TypeTreatment } from "./library.js";
import { pickManyWeighted, pickWeighted, rng, seedFrom } from "./seed.js";
import { clashCount, expandVibe, fitCount, groupFit, textTraits, vibeGroups } from "./taste.js";

export interface DesignDNA {
  seed: number;
  niche?: Niche;
  words: string[];
  typography: {
    pairing: Pairing;
    display: Font;
    body: Font;
    accent?: Font;
    /** mono face for code/labels when the direction uses one (loaded with the others) */
    mono?: Font;
    cssLinks: string[];
    /** the weights the font links load, per family (what the page may use; anything else snaps to the nearest) */
    loaded: Record<string, number[]>;
    treatments: TypeTreatment[];
    /** headline/label/emphasis system measured from real templates */
    system: PickedSystems | null;
    scale: { id: string; ratio: number; use: string };
    alternatives: Pairing[];
    fromBrand: boolean;
    /** Google stand-ins for any Fontshare face, with their load link. */
    googleSwap?: { names: string[]; link: string };
  } | null;
  color: PaletteResult;
  colorSystem: ColorSystem | null;
  motion: MotionDNA | null;
  /** optional visual style (glass, bento…) — only when the user asked for one */
  style: PickedStyle | null;
  /** image budget, shot list, treatment, frame and graphic-language motifs */
  imagery: ImageryDNA;
  /** voice, shape rules, real-site patterns and the structural tells to avoid */
  copy: CopyDNA;
  /** radius per role, control sizes, spacing, elevation and the responsive plan (calibrated on real sites) */
  ui: UiSystem;
  /** the hero recipe from the hero catalog */
  hero: HeroDNA;
  /** the footer recipe from the footer catalog */
  footer: FooterDNA;
  /** the features recipe from the features catalog (when the page has a features section) */
  features?: FeaturesDNA;
  /** the testimonials recipe from the testimonials catalog (when the page has a testimonials section) */
  testimonials?: TestimonialsDNA;
  /** the how-it-works recipe from the process catalog (when the page has a process section) */
  process?: ProcessDNA;
  /** the pricing recipe from the pricing catalog (when the page has a pricing section) */
  pricing?: PricingDNA;
  /** the stats recipe from the stats catalog (when the page has a stats section) */
  stats?: StatsDNA;
  /** the FAQ recipe from the FAQ catalog (when the page has an FAQ section) */
  faq?: FaqDNA;
  /** the team recipe from the team catalog (when the page has a team / about section) */
  team?: TeamDNA;
  /** the work recipe from the work catalog (when the page shows its work: portfolio, gallery, listings, collection) */
  work?: WorkDNA;
  /** the contact recipe from the contact catalog (when the page has a contact / booking section) */
  contact?: ContactDNA;
  /** the motion story from the stories catalog (a scroll-driven product story right after the hero), when there is
   *  something to stage and the niche or the brief calls for one */
  story?: StoryDNA;
  /** the surface the sections sit on, from the backgrounds catalog (every page gets one unless the brief says none) */
  background?: BackgroundDNA;
  /** the header and its phone menu from the nav catalog (every page has one) */
  nav: NavDNA;
  layout: {
    grid?: { id: string; name: string; description: string };
    rhythm?: { id: string; name: string; description: string };
    sections: Array<{ slot: string; pattern: SectionPattern; mustHave?: string[] }>;
    /** sections the niche usually has that were left out because the brief gives them no content */
    leftOut?: Array<{ slot: string; why: string }>;
  };
}

const SECTION_ALIASES: Array<[RegExp, string]> = [
  [/\bfooter\b/, "footer"],
  [/\b(?:nav|navigation|header|menu bar|promo (?:bar|strip)|announcement bar)\b/, "nav"],
  [/\b(?:hero|intro|above the fold|opening|identity line|search)\b/, "hero"],
  [/\b(?:menu|coffee list|drinks list|price list|treatments|dietary|allergens?)\b/, "menu-list"],
  [/\b(?:case stud(?:y|ies)|project detail)\b/, "case-study"],
  [/\b(?:selected work|work|projects?|portfolio|series|index|tour dates|featured weddings)\b/, "work-index"],
  [/\b(?:how it works|how (?:a|the) \w+ works|process|steps?|method|journey|schedule|agenda|timeline|itinerary|programme|program)\b/, "process"],
  [/\b(?:logos?|press|proof|trust|awards?|as seen|clients?|client roster|roster|publications|accreditations?|sponsors?|partners|ratings|transparency)\b/, "proof"],
  [/\b(?:testimonials?|reviews?|quotes?|outcomes)\b/, "testimonials"],
  [/\b(?:contact|booking|book a|reserv\w*|enquir\w*|inquir\w*|appointments?|visit|locations?|hours|map|directions|venue|finder|locator|showroom|dealer|private hire|market grid|club (?:finder|counts))\b/, "contact-booking"],
  [/\b(?:pricing|prices?|plans?|tiers?|membership|subscriptions?|club|tickets?|offers|donation|donate|financing)\b/, "pricing"],
  [/\b(?:faqs?|questions?|objections?|shipping|returns)\b/, "faq"],
  [/\b(?:product detail|pdp|size guide|fit info|cart drawer)\b/, "product-detail"],
  [/\b(?:features?|benefits?|capabilit\w*|what we do|what it does|services?|disciplines|programs?|use cases?|integrations?|amenities|security|demo|try-it|why attend|real app ui|outcomes?|dining|experiences|ways to (?:help|get involved)|coverage)\b/, "features"],
  [/\b(?:products?|shop|collections?|catalog(?:ue)?|best[- ]?sellers?|featured coffees|tiles|categor\w*|gifts?|order online|online order|bestsellers|rooms|listings|discography|latest release|releases|merch|store teaser)\b/, "product-grid"],
  [/\b(?:galler\w*|lookbook|instagram|photos?|lightbox|viewer|highlights|editorial strip|video)\b/, "gallery"],
  [/\b(?:team|people|founders?|staff|doctors?|chefs?|speakers?|line-?up|artists?|instructors?|faculty|agents|lawyers?|advisors?|advocates?|attorneys?|solicitors?)\b/, "team"],
  [/\b(?:stats?|numbers|impact|metrics?|key[- ]specs?|spec strip)\b/, "stats"],
  [/\b(?:story|about|mission|philosoph\w*|origin|values|statement|sustainab\w*|sourcing|approach|manifesto|journal|news|blog|writing|recognition|stories|insights?|thought leadership|area guides?)\b/, "story"],
  [/\b(?:cta|sign ?up|newsletter|closing|join|email capture|waitlist|mailing list)\b/, "cta"],
];

/** Regulated niches whose research has no FAQ but whose visitors always ask the same things first (fees, confidentiality, what happens if we lose). */
const FAQ_NICHES = new Set(["law-consulting"]);

/** Niches where saying yes starts something with steps the visitor wants to see before they commit. */
const PROCESS_NICHES = new Set(["health-clinic", "fintech", "real-estate", "law-consulting", "architecture-studio", "creative-agency", "developer-tool", "event-conference", "fitness-gym"]);

/** The slot a niche's must-have item belongs to: the alias that appears FIRST in it wins ("Featured listings with
 *  price, beds/baths" is the listings, not pricing; "named lawyers with credentials and photos" is the team). */
export function mustHaveSlot(label: string): string | undefined {
  const l = label.toLowerCase();
  let best: { slot: string; at: number } | undefined;
  for (const [re, slot] of SECTION_ALIASES) {
    const m = re.exec(l);
    if (m && (!best || m.index < best.at)) best = { slot, at: m.index };
  }
  return best?.slot;
}

export function sectionSlot(label: string): string | undefined {
  const l = label.toLowerCase();
  // Judge by the head of the label first ("project index (name, location…)" is a work index, not contact).
  const head = l.split(/[(:—]| - /)[0];
  return SECTION_ALIASES.find(([re]) => re.test(head))?.[1] ?? SECTION_ALIASES.find(([re]) => re.test(l))?.[1];
}

function overlap(a: string[] = [], b: string[] = []): number {
  const B = b.map((x) => x.toLowerCase());
  return a.reduce((s, x) => {
    const xl = x.toLowerCase();
    return s + (B.some((y) => y === xl || (xl.length > 4 && y.length > 4 && (y.startsWith(xl.slice(0, 5)) || xl.startsWith(y.slice(0, 5))))) ? 1 : 0);
  }, 0);
}

/** Nearest available weights to what a role needs (don't ship 18 font files). */
function neededWeights(f: Font, wanted: number[]): number[] {
  if (!f.weights.length) return [];
  const pick = (w: number) => f.weights.reduce((best, x) => (Math.abs(x - w) < Math.abs(best - w) ? x : best), f.weights[0]);
  return [...new Set(wanted.map(pick))].sort((a, b) => a - b);
}

function fontCss(fonts: Font[], wantedByFamily: Record<string, number[]> = {}): string[] {
  const links: string[] = [];
  const google = fonts.filter((f) => f.source === "google");
  if (google.length) {
    const fam = google
      .map((f) => {
        const w = neededWeights(f, wantedByFamily[f.family] ?? [400, 500, 700]);
        const name = f.family.replace(/ /g, "+");
        if (f.italics) return `family=${name}:ital,wght@${[...w.map((x) => `0,${x}`), ...w.slice(0, 2).map((x) => `1,${x}`)].join(";")}`;
        return w.length ? `family=${name}:wght@${w.join(";")}` : `family=${name}`;
      })
      .join("&");
    links.push(`<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?${fam}&display=swap" rel="stylesheet">`);
  }
  for (const f of fonts.filter((x) => x.source !== "google")) {
    if (f.cssUrl && f.source === "fontshare") {
      const slug = f.cssUrl.match(/f\[\]=([a-z0-9-]+)/i)?.[1];
      const w = neededWeights(f, wantedByFamily[f.family] ?? [400, 500, 700]);
      const url = slug ? `https://api.fontshare.com/v2/css?f[]=${slug}@${w.join(",")}&display=swap` : f.cssUrl;
      links.push(`<link href="${url}" rel="stylesheet"> <!-- ${f.family} (Fontshare) -->`);
    } else if (f.cssUrl) links.push(`<link href="${f.cssUrl}" rel="stylesheet"> <!-- ${f.family} (${f.source}) -->`);
    else if (f.downloadUrl) links.push(`<!-- ${f.family}: self-host from ${f.downloadUrl} with @font-face -->`);
  }
  return links;
}

/** Library fonts named in the brand text, in the order they appear ("X for headings, Y for body"). Whole-word matches only. */
function brandFonts(brief: Brief): Font[] {
  const t = `${brief.brand ?? ""}`;
  if (!t.trim()) return [];
  const hits = library()
    .fonts.map((f) => {
      const m = new RegExp(`(?<![\\w-])${f.family.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`, "i").exec(t);
      return m ? { f, at: m.index } : null;
    })
    .filter((x): x is { f: Font; at: number } => !!x)
    // a longer family containing a shorter one wins ("Inter Tight" over "Inter")
    .filter((x, _, all) => !all.some((y) => y !== x && y.f.family.length > x.f.family.length && y.at <= x.at && y.at + y.f.family.length >= x.at + x.f.family.length));
  return hits.sort((a, b) => a.at - b.at).map((x) => x.f);
}

export function pickTypography(brief: Brief, words: string[], niche: Niche | undefined, rand: () => number, direction?: Direction, exclude: Set<string> = new Set()) {
  const lib = library();
  if (!lib.pairings.length) return null;
  const overusedNames = new Set(lib.typeRules.overused.map((o) => o.family.toLowerCase()));

  // Personality fit: the brief's vibe (expanded to library vocabulary) matters most, then the direction,
  // then the niche. Clashing personalities (earthy brand × "institutional" pairing) are penalised hard.
  const vibeTags = expandVibe(brief.vibe);
  const groups = vibeGroups(brief.vibe);
  const dirTags = direction ? expandVibe(direction.keywords.join(" ")) : [];
  // The brand name carries an all-caps acronym (AI, DHA, PK): display faces with odd capitals are out.
  const acronym = /\b[A-Z]{2,4}\b/.test(brandKeyRaw(brief));
  const googleOnly = GOOGLE_ONLY.test([brief.brand, brief.product, brief.content, brief.references].filter(Boolean).join(" "));
  const scored = lib.pairings
    .map((p) => {
      const d = getFont(p.display);
      const b = getFont(p.body);
      if (!d || !b) return { item: p, score: -Infinity };
      const traits = [...new Set([...p.personality, ...d.personality, ...b.personality, ...textTraits(p.contrast), ...textTraits(d.notes)])];
      let s = 0;
      s += groupFit(groups, traits) * 4;
      s += Math.min(fitCount(dirTags, traits), 3) * 1.2;
      const clash = clashCount(vibeTags, traits);
      s -= clash * 6;
      s -= clashCount(dirTags, traits) * 2.5;
      if (niche && p.bestFor.includes(niche.id)) s += 2;
      if (niche?.typography.recommendedPairings.some((r) => r.display === p.display && r.body === p.body)) s += 1.5;
      for (const f of [d, b]) {
        if (f.overuse === "high" || overusedNames.has(f.family.toLowerCase())) s -= 9;
        else if (f.overuse === "medium") s -= 1.5;
        else s += 1;
        if (niche && f.bestFor.includes(niche.id)) s += 0.5;
        if (f.verified === false) s -= 20;
      }
      // A display face whose capitals read as other letters can't set a name with an acronym ("Hisaab AI" → "aI").
      if (d.capsCaution && acronym) s -= 12;
      return { item: p, score: s, clash };
    })
    .filter((x) => x.score > -Infinity)
    // "Google Fonts only" in the brief: every pairing with a Fontshare or other face is out.
    .filter((x) => !googleOnly || [x.item.display, x.item.body, x.item.accent].every((f) => !f || getFont(f)?.source === "google"));

  // Brand fonts override everything.
  const bf = brandFonts(brief);
  let pairing: Pairing | undefined;
  let fromBrand = false;
  if (bf.length >= 2) {
    // Two brand fonts: honour both, in the order the user named them.
    const exact = lib.pairings.find((p) => p.display === bf[0].family && p.body === bf[1].family);
    pairing = exact ?? { id: "brand", display: bf[0].family, body: bf[1].family, personality: [...new Set([...bf[0].personality, ...bf[1].personality])], bestFor: [], contrast: "Your brand fonts.", setting: {} };
    fromBrand = true;
  } else if (bf.length === 1) {
    // One brand font: keep it, find it the best partner.
    const withIt = scored.filter((x) => x.item.display === bf[0].family || x.item.body === bf[0].family);
    pairing = pickWeighted(withIt, rand, 3) ?? { id: "brand", display: bf[0].family, body: bf[0].family, personality: bf[0].personality, bestFor: [], contrast: "Your brand font, used for everything.", setting: {} };
    fromBrand = true;
  }
  if (!pairing) {
    // Variety only among pairings that genuinely fit: within 5 points of the best, skipping ones already shown (re-rolls).
    const fresh = scored.filter((x) => !exclude.has(x.item.id));
    const noClash = fresh.filter((x) => x.clash === 0);
    const pool = noClash.length ? noClash : fresh;
    const best = Math.max(...pool.map((x) => x.score));
    const close = pool.filter((x) => x.score >= best - 6);
    pairing = pickWeighted(close.length ? close : pool, rand, 8);
  }
  if (!pairing) return null;
  const alternatives = pickManyWeighted(scored.filter((x) => x.item !== pairing), rand, 2, 8);

  const display = getFont(pairing.display)!;
  const body = getFont(pairing.body)!;
  const accent = pairing.accent ? getFont(pairing.accent) : undefined;
  // Directions that use a mono (dev tools, terminals): reuse a mono accent, else the direction's mono if it's in the library,
  // else the best low-overuse mono for this brand.
  let mono: Font | undefined;
  if (direction?.fonts.mono) {
    mono =
      (accent?.category === "mono" ? accent : undefined) ??
      getFont(direction.fonts.mono) ??
      pickWeighted(lib.fonts.filter((f) => f.category === "mono").map((f) => ({ item: f, score: overlap(f.personality, words) * 2 + (f.overuse === "low" ? 2 : f.overuse === "high" ? -5 : 0) })), rand, 4);
  }

  // The direction's attitude beats the pairing's default weight (e.g. Quiet Luxury: "never bold").
  const lightDirection = !!direction && /never bold|300\/400|light weight|\bthin\b/i.test(direction.fonts.rules.join(" "));
  const heavyDirection = !!direction && /\b(?:800|900|black|extra ?bold|heavy)\b/i.test(direction.fonts.rules.join(" "));
  const baseWeight = pairing.setting?.displayWeight ?? 400;
  const wantedWeight = lightDirection ? Math.min(baseWeight, 400) : heavyDirection ? Math.max(baseWeight, 700) : baseWeight;
  // Snap to a weight the font really has (no faux bold on single-weight display faces).
  const snapped = display.weights.length ? display.weights.reduce((b, w) => (Math.abs(w - wantedWeight) < Math.abs(b - wantedWeight) ? w : b), display.weights[0]) : wantedWeight;
  // The headline system (measured from real templates) sets the final weights, tracking and case.
  const system = pickSystems({
    vibe: brief.vibe,
    directionWords: direction ? direction.keywords : [],
    pairingPersonality: pairing.personality,
    words,
    display,
    body,
    hasMono: !!mono || accent?.category === "mono",
    light: lightDirection,
    heavy: heavyDirection,
    big: !!direction && /enormous|edge-to-edge|\bhuge\b|giant|\d+vw/i.test(direction.fonts.rules.join(" ")),
    facts: briefFacts(brief, niche?.id),
    rand,
  });
  const displayWeight = system?.h1Weight ?? snapped;
  pairing = {
    ...pairing,
    setting: {
      ...pairing.setting,
      displayWeight,
      ...(system ? { displayTracking: system.h1Tracking, displayCase: system.h1Case, bodyLineHeight: system.type.body.lineHeight, bodySize: system.type.body.size } : {}),
    },
  };

  // Treatments and scale follow the brief's own vibe + direction, not niche-wide tone words.
  const vibe = [...tokenize(brief.vibe ?? ""), ...(direction ? direction.keywords : [])];
  const treatments = pickManyWeighted(
    lib.typeRules.treatments.map((t) => ({ item: t, score: overlap(t.personality, vibe) * 3 + overlap(t.personality, pairing!.personality) * 1.5 + overlap(t.personality, words) * 0.5 })),
    rand,
    2,
    6,
  );

  const energetic = overlap(vibe, ["bold", "loud", "playful", "expressive", "rebellious", "dramatic", "cinematic", "gen-z", "raw", "energetic"]) > 0;
  const calm = overlap(vibe, ["calm", "minimal", "quiet", "clinical", "trustworthy", "technical", "precise", "earthy", "natural", "luxurious", "premium"]) > 0;
  const scales = lib.typeRules.scales.length ? lib.typeRules.scales : [{ id: "perfect-fourth", ratio: 1.333, use: "default" }];
  const wantRatio = energetic ? 1.5 : calm ? 1.25 : 1.333;
  const scale = [...scales].sort((a, b) => Math.abs(a.ratio - wantRatio) - Math.abs(b.ratio - wantRatio))[0];

  const families = [display, body, ...(accent ? [accent] : []), ...(mono ? [mono] : [])].filter((f, i, a) => a.findIndex((x) => x.family === f.family) === i);
  const wanted: Record<string, number[]> =
    display.family === body.family
      ? { [display.family]: [system?.bodyWeight ?? 400, 400, 500, displayWeight, system?.h2Weight ?? 500] }
      : { [display.family]: [displayWeight, system?.h2Weight ?? (displayWeight >= 600 ? 400 : 300)], [body.family]: [system?.bodyWeight ?? 400, 400, 500, 600], ...(accent ? { [accent.family]: [400, 500] } : {}), ...(mono ? { [mono.family]: [400, 500] } : {}) };
  // The label style names its own face and weight ("Gabarito 13px uppercase 0.06em 700"): load that weight too.
  const label = pairing.setting?.labelStyle ?? "";
  for (const f of families) {
    for (const part of label.split(/;\s*/)) {
      if (!part.startsWith(f.family)) continue;
      const w = Number(part.match(/\b([1-9]00)\b(?![\w%])/)?.[1] ?? 0);
      if (w) wanted[f.family] = [...(wanted[f.family] ?? [400]), w];
    }
  }
  const loaded = Object.fromEntries(families.map((f) => [f.family, neededWeights(f, wanted[f.family] ?? [400, 500, 700])]));
  // A Fontshare face gets its Google stand-in (same role, close shape) for stacks that only load Google Fonts.
  const swaps = families.filter((f) => f.source !== "google" && GOOGLE_ALTERNATIVE[f.family]).map((f) => ({ from: f, to: getFont(GOOGLE_ALTERNATIVE[f.family]) })).filter((x): x is { from: Font; to: Font } => !!x.to && x.to.source === "google");
  const googleSwap = swaps.length
    ? { names: swaps.map((x) => `${x.from.family} → **${x.to.family}**`), link: fontCss(swaps.map((x) => x.to), Object.fromEntries(swaps.map((x) => [x.to.family, loaded[x.from.family] ?? [400, 500, 700]])))[0] }
    : undefined;
  return {
    pairing,
    display,
    body,
    accent,
    mono,
    cssLinks: fontCss(families, wanted),
    loaded,
    googleSwap,
    treatments,
    system,
    scale,
    alternatives,
    fromBrand,
  };
}

/**
 * How each direction uses colour, so the mood answers the direction and not only the niche: a neo-brutalist page
 * IS the colour (a loud block, never an ink-only or earthy one), quiet luxury never shouts, monochrome ink is ink plus
 * at most one hard accent. Scores are added to the mood's fit.
 */
const DIRECTION_COLOUR: Record<string, { strategy: Partial<Record<ColorMood["strategy"], number>>; chroma?: "high" | "low" | "ink-or-high" }> = {
  "neo-brutalist": { strategy: { "colour-block": 5, "single-accent": 1, "two-tone": -2, "ink-only": -6 }, chroma: "high" },
  "retro-future": { strategy: { "colour-block": 4, "single-accent": 1, "ink-only": -5 }, chroma: "high" },
  "handmade-collage": { strategy: { "colour-block": 3, "two-tone": 1, "ink-only": -4 }, chroma: "high" },
  "kinetic-studio": { strategy: { "colour-block": 3, "single-accent": 1, "ink-only": -2 }, chroma: "high" },
  "monochrome-ink": { strategy: { "ink-only": 3, "single-accent": 2, "two-tone": -4, "colour-block": -1 }, chroma: "ink-or-high" },
  "swiss-editorial": { strategy: { "single-accent": 2, "ink-only": 2, "two-tone": -1 } },
  newsprint: { strategy: { "single-accent": 2, "ink-only": 2, "colour-block": -2 } },
  "quiet-luxury": { strategy: { "ink-only": 3, "two-tone": 1, "colour-block": -5 }, chroma: "low" },
  "cinematic-dark": { strategy: { "two-tone": 1, "ink-only": 1, "single-accent": 1, "colour-block": -3 } },
  "warm-organic": { strategy: { "single-accent": 1, "two-tone": 1, "colour-block": -2 }, chroma: "low" },
  "soft-product": { strategy: { "single-accent": 2, "two-tone": 1, "ink-only": -2 } },
  "bento-grid": { strategy: { "single-accent": 2, "colour-block": 1, "ink-only": -1 } },
  "data-terminal": { strategy: { "single-accent": 2, "colour-block": -2 } },
  "dev-noir": { strategy: { "single-accent": 2, "ink-only": 1, "colour-block": -1 } },
};

/** Moods a direction can never wear: an ink-only mood on a direction that IS colour, a loud block on quiet luxury. */
export function moodFitsDirection(m: ColorMood, directionId?: string): boolean {
  // A primary hue the direction's never-do list names ("Corporate blue", "Cold blues and greys").
  const bans = directionId ? directionBans(getDirection(directionId)) : undefined;
  if (bans && m.accent.c >= 0.06 && bans.hues.some(([lo, hi]) => m.accent.h >= lo && m.accent.h <= hi)) return false;
  const d = directionId ? DIRECTION_COLOUR[directionId] : undefined;
  if (!d) return true;
  if ((d.strategy[m.strategy] ?? 0) <= -4) return false;
  if (d.chroma === "high" && m.accent.c < 0.12) return false;
  if (d.chroma === "low" && m.accent.c > 0.18) return false;
  // black and white plus, at most, one hard accent: a soft sage or olive is neither
  if (d.chroma === "ink-or-high" && m.strategy !== "ink-only" && m.accent.c < 0.12) return false;
  return true;
}

export function pickMood(words: string[], niche: Niche | undefined, rand: () => number, direction?: Direction, product = ""): ColorMood {
  const nicheWords = niche ? [niche.id, ...niche.copyVoice.tones, ...niche.color.observedPalettes.map((p) => p.mood ?? "")] : [];
  const observed = niche ? [...niche.color.observedPalettes.flatMap((p) => p.colors), ...niche.references.flatMap((r) => r.palette ?? [])] : [];
  const dc = direction ? DIRECTION_COLOUR[direction.id] : undefined;
  // The direction's own accent and highlight hues: a mood near them keeps the direction's colour idea.
  const dirHues = direction ? [direction.palette.light.accent, direction.palette.light.highlight] : [];
  const productWords = tokenize(product);
  const scored = MOODS.filter((m) => moodFitsDirection(m, direction?.id)).map((m) => ({
    item: m,
    score:
      moodScore(m, words) * 3 +
      moodScore(m, productWords) * 2 +
      moodScore(m, tokenize(nicheWords.join(" "))) +
      (niche && m.bestFor.includes(niche.id) ? 5 : 0) +
      paletteAffinity(m, observed) * 2 +
      paletteAffinity(m, dirHues) * 2 +
      (dc?.strategy[m.strategy] ?? 0) +
      (dc?.chroma === "high" || dc?.chroma === "ink-or-high" ? (m.accent.c >= 0.17 ? 2 : 0) : dc?.chroma === "low" ? (m.accent.c <= 0.1 ? 1 : 0) : 0),
  }));
  return pickWeighted(scored, rand, 3, 3) ?? MOODS[0];
}

/**
 * The brand's own take on its mood: the accent turns a few degrees and its chroma and lightness move a little,
 * seeded by the brand, so two brands that land on one mood still get two palettes. Ink-only moods stay ink.
 */
export function brandMood(m: ColorMood, rand: () => number, bans: Array<[number, number]> = []): ColorMood {
  if (m.accent.c < 0.03) return m;
  const dh = Math.round((rand() * 2 - 1) * 14);
  const kc = 0.88 + rand() * 0.24;
  const dl = (rand() * 2 - 1) * 0.035;
  // The nudge never carries an allowed hue into one the direction bans (a teal nudged into "corporate blue"): it
  // turns the other way, or stays put.
  const banned = (x: number) => bans.some(([lo, hi]) => x >= lo && x <= hi);
  const h = [m.accent.h + dh, m.accent.h - dh, m.accent.h].map((x) => (x + 360) % 360).find((x) => !banned(x)) ?? m.accent.h;
  return { ...m, accent: { l: Math.min(0.92, Math.max(0.2, m.accent.l + dl)), c: +(m.accent.c * kc).toFixed(4), h }, highlightShift: m.highlightShift ? m.highlightShift + Math.round((rand() * 2 - 1) * 10) : 0 };
}

export { audienceType };

const B2B_PATTERN = /\b(?:teams?|enterprise|b2b|company logos?|logo quotes?|offices|sales|procurement|seats|organi[sz]ations|customer logos)\b/i;

/**
 * Sections that only exist when the business sells that thing. A café page is a location page with a menu;
 * it gets a product grid and subscription tiles only when the brief says it sells beans or a subscription online.
 * Keyed by niche id: slot -> the brief words that prove the offer exists.
 */
const OFFER_SECTIONS: Record<string, Record<string, { proof: RegExp; why: string }>> = {
  "coffee-cafe": {
    "product-grid": {
      proof: /\b(?:online|e-?commerce|web ?shop|deliver(?:y|ies|s)?|ship(?:s|ping)?|roaster(?:y|ies)?|retail|bags? of|beans? (?:to|for) (?:buy|sale|take home)|sells?|selling|store|order (?:online|ahead))\b/,
      why: "the brief doesn't say the café sells beans or orders online; add it back if it does",
    },
    pricing: {
      proof: /\b(?:subscri\w*|club|membership|monthly|plans?)\b/,
      why: "the brief has no subscription or club; add it back if there is one",
    },
  },
};

export function dropUnofferedSections(order: string[], nicheId: string | undefined, brief?: Brief): { order: string[]; leftOut: Array<{ slot: string; why: string }> } {
  const rules = nicheId ? OFFER_SECTIONS[nicheId] : undefined;
  if (!rules || !brief) return { order, leftOut: [] };
  const text = [brief.product, brief.goal, brief.pageType, brief.content, brief.audience].filter(Boolean).join(" ").toLowerCase();
  const leftOut = Object.entries(rules)
    .filter(([slot, r]) => order.includes(slot) && !r.proof.test(text))
    .map(([slot, r]) => ({ slot, why: r.why }));
  return { order: order.filter((x) => !leftOut.some((l) => l.slot === x)), leftOut };
}

export function pickLayout(words: string[], niche: Niche | undefined, rand: () => number, slots?: string[], primary?: string[], brief?: Brief) {
  const lib = library().layout;
  const groups = vibeGroups(brief?.vibe);
  const vibeTags = expandVibe(brief?.vibe);
  const aud = audienceType(brief);
  const facts = brief ? briefFacts(brief, niche?.id) : undefined;
  let order =
    slots ??
    (niche?.sections.typicalOrder?.length
      ? [...new Set(["nav", ...niche.sections.typicalOrder.map(sectionSlot).filter((x): x is string => !!x), "footer"])]
      : ["nav", "hero", "proof", "story", "features", "testimonials", "faq", "cta", "footer"]);
  // Must-have sections the typical order left out go in before the closing CTA/footer.
  if (!slots && niche) {
    const must = niche.sections.mustHave.map(sectionSlot).filter((x): x is string => !!x && !order.includes(x));
    if (must.length) {
      const at = order.findIndex((x) => x === "cta" || x === "footer");
      order = [...order.slice(0, at), ...new Set(must), ...order.slice(at)];
    }
  }
  // Customers speak in their own section when the niche's research calls for reviews, outcomes or named stories
  // (hotel "press/reviews", nonprofit "stories with named people") or the brief asks for testimonials.
  if (!slots && !order.includes("testimonials")) {
    const said = [...(niche?.sections.typicalOrder ?? []), ...(niche?.sections.mustHave ?? [])].join(" | ");
    const asked = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.testimonials].filter(Boolean).join(" ");
    if (/\b(?:reviews?|testimonials?|outcomes?|ratings|stories with named)\b/i.test(said) || /\b(?:testimonials?|reviews?|kind words|client quotes)\b/i.test(asked)) {
      const at = ["faq", "pricing", "cta", "contact-booking", "footer"].map((x) => order.indexOf(x)).find((i) => i > 0) ?? order.length;
      order = [...order.slice(0, at), "testimonials", ...order.slice(at)];
    }
  }
  // A how-it-works section where saying yes starts something with steps (a treatment, an application, a
  // project, a custom order), or when the brief asks for one.
  if (!slots && !order.includes("process")) {
    const asked = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.process].filter(Boolean).join(" ");
    if ((niche && PROCESS_NICHES.has(niche.id)) || /\b(?:how (?:it|this|we) works?|our process|the process|step[- ]by[- ]step|\d (?:easy |simple )?steps|what happens (?:next|after))\b/i.test(asked) || !!brief?.process) {
      const after = order.indexOf("features");
      const at = after > 0 ? after + 1 : (["testimonials", "faq", "pricing", "cta", "contact-booking", "footer"].map((x) => order.indexOf(x)).find((i) => i > 0) ?? order.length);
      order = [...order.slice(0, at), "process", ...order.slice(at)];
    }
  }
  // A pricing section when the brief says there are prices to show (plans, packages, rates, tickets) and the
  // niche's usual order has none.
  if (!slots && !order.includes("pricing")) {
    const asked = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.pricing].filter(Boolean).join(" ");
    // A price the brief states ("free trial then Rs 1,500 a month") is content: it gets a pricing section, except on a
    // menu page, where a dish's price sits on its menu row and in the hero (see the Brief block's stated price).
    const stated = statedPrices(asked).length > 0 && !order.includes("menu-list");
    if (stated || /\b(?:pric(?:es|ing|ed)|plans and prices|packages|rates|membership (?:tiers|plans|prices)|tickets|fees|how much)\b/i.test(asked) || !!brief?.pricing) {
      const at = ["faq", "cta", "contact-booking", "footer"].map((x) => order.indexOf(x)).find((i) => i > 0) ?? order.length;
      order = [...order.slice(0, at), "pricing", ...order.slice(at)];
    }
  }
  // A stats section only when there are numbers worth showing: the brief states figures (years, patients, homes,
  // uptime, money raised) or asks for them, and the niche's usual order has none. A niche that usually has one
  // (a clinic's stats bar) loses it when the brief is a new business with no figures yet.
  const statsText = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.stats].filter(Boolean).join(" ");
  // A price is not a track record: "Rs 1,500 a month" asks for a pricing section, not a stats band (money raised,
  // saved or paid out still counts).
  const figures = trackRecord(statsText);
  const statsDrop: Array<{ slot: string; why: string }> = [];
  if (!slots && !order.includes("stats") && (figures.length >= 2 || figures.some((f) => /%|rs|pkr|\$|£|€|since|founded|establish|est\.|\d{3}|million|billion|bn|crore|lakh|years?|decades?/.test(f)) || STATS_ASK.test(statsText) || !!brief?.stats)) {
    const story = order.indexOf("story"), hero = order.indexOf("hero");
    const at = story > 0 ? story + 1 : hero >= 0 ? hero + 1 : 1;
    order = [...order.slice(0, at), "stats", ...order.slice(at)];
  }
  if (!slots && order.includes("stats") && !figures.length && !STATS_ASK.test(statsText) && !brief?.stats && /\b(?:new|just (?:opened|opening|launched|launching)|launch(?:ing)?|pre-?launch|coming soon|opening soon|first (?:year|clinic|shop|branch))\b/i.test(statsText)) {
    order = order.filter((x) => x !== "stats");
    statsDrop.push({ slot: "stats", why: "a new business has no track record to count yet; add it back when there are real figures (patients seen, homes sold, years open)" });
  }
  // An FAQ only when there are real questions to answer: the niche's research calls for one (a clinic, an event,
  // a store's returns), the brief asks for one, or the brief carries what only an FAQ answers well (insurance,
  // refunds, eligibility, what to bring, doubts about a trial). It sits right under the prices when there are any.
  // A brief that says no FAQ loses the niche's default one, and says why.
  const faqText = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.faq].filter(Boolean).join(" ");
  if (!slots && FAQ_NO.test(faqText) && order.includes("faq")) {
    order = order.filter((x) => x !== "faq");
    statsDrop.push({ slot: "faq", why: "the brief asks for no FAQ; put the one or two answers that block a booking next to the button instead" });
  } else if (!slots && !order.includes("faq") && !FAQ_NO.test(faqText) && ((niche && FAQ_NICHES.has(niche.id)) || FAQ_ASK.test(faqText) || FAQ_SIGNAL.test(faqText) || !!brief?.faq)) {
    const price = order.indexOf("pricing");
    const at = price > 0 ? price + 1 : (["cta", "contact-booking", "footer"].map((x) => order.indexOf(x)).find((i) => i > 0) ?? order.length);
    order = [...order.slice(0, at), "faq", ...order.slice(at)];
  }
  // A team section when the niche's research has one (a clinic's care team, a gym's instructors, a law firm's
  // people), the brief asks for one (about us, meet the team, founder, advisors, careers), or the brief names the
  // people behind it (Dr Ayesha, Chef Usman, a family business since 1962). It sits after how it works (or the
  // features), before the proof and the prices. A brief that says no team section loses the niche's one.
  const teamText = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.team].filter(Boolean).join(" ");
  if (!slots && TEAM_NO.test(teamText) && order.includes("team")) {
    order = order.filter((x) => x !== "team");
    statsDrop.push({ slot: "team", why: "the brief asks for no team section; name the person the visitor deals with beside the contact button instead" });
  } else if (!slots && !order.includes("team") && !TEAM_NO.test(teamText) && (TEAM_ASK.test(teamText) || TEAM_SIGNAL.test(teamText) || TEAM_NAMED.test(teamText) || !!brief?.team)) {
    const after = ["process", "features", "story"].map((x) => order.indexOf(x)).find((i) => i > 0);
    const at = after !== undefined ? after + 1 : (["testimonials", "pricing", "faq", "cta", "contact-booking", "footer"].map((x) => order.indexOf(x)).find((i) => i > 0) ?? order.length);
    order = [...order.slice(0, at), "team", ...order.slice(at)];
  }
  // A work section (portfolio, gallery, case studies, listings, collection, dishes, before and after): the niche's
  // showcase slot carries it (a studio's work index, a photographer's gallery, a shop's product grid), or it is added
  // when the brief asks for one, after the features (or the menu, the stats, the hero). A brief that says there is
  // nothing to show yet loses the niche's slot.
  const workText = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.work].filter(Boolean).join(" ");
  const workHere = workSlot(order, workKind(workText, niche?.id));
  if (!slots && WORK_NO.test(workText) && workHere) {
    order = order.filter((x) => x !== workHere);
    statsDrop.push({ slot: workHere, why: "the brief says there is no work to show yet; add it back when there are real projects, photos or items, with permission to show them" });
  } else if (!slots && !workHere && !WORK_NO.test(workText) && (WORK_ASK.test(workText) || !!brief?.work)) {
    const slot = workSlotFor(workKind(workText, niche?.id));
    const after = ["features", "menu-list", "stats", "hero"].map((x) => order.indexOf(x)).find((i) => i >= 0);
    const at = after !== undefined ? after + 1 : Math.min(2, order.length);
    if (!order.includes(slot)) order = [...order.slice(0, at), slot, ...order.slice(at)];
  }
  // A contact section (contact, book, reserve, enquire, visit us, RSVP, donate): the niche's contact-booking slot
  // carries it, or it is added near the end of the page (before the closing CTA and the footer) when the brief asks
  // for one. A brief that says no contact section loses the niche's one.
  const contactText = [brief?.product, brief?.goal, brief?.content, brief?.pageType, brief?.contact].filter(Boolean).join(" ");
  if (!slots && CONTACT_NO.test(contactText) && order.includes("contact-booking")) {
    order = order.filter((x) => x !== "contact-booking");
    statsDrop.push({ slot: "contact-booking", why: "the brief asks for no contact section; keep one way to reach the business in the footer" });
  } else if (!slots && !order.includes("contact-booking") && !CONTACT_NO.test(contactText) && (CONTACT_ASK.test(contactText) || !!brief?.contact)) {
    const at = ["cta", "footer"].map((x) => order.indexOf(x)).find((i) => i > 0) ?? order.length;
    order = [...order.slice(0, at), "contact-booking", ...order.slice(at)];
  }
  // The contact section is always the last section before the footer, whatever the niche's own order says.
  if (!slots && order.includes("contact-booking")) {
    order = order.filter((x) => x !== "contact-booking");
    const foot = order.indexOf("footer");
    const at = foot >= 0 ? foot : order.length;
    order = [...order.slice(0, at), "contact-booking", ...order.slice(at)];
  }
  const offer =slots ? { order, leftOut: [] } : dropUnofferedSections(order, niche?.id, brief);
  order = offer.order;
  offer.leftOut.push(...statsDrop);
  if (!slots && brief) for (const none of saidNone(brief)) if (order.includes(none.slot)) { order = order.filter((x) => x !== none.slot); offer.leftOut.push(none); }

  // Patterns made for one kind of business inside a broad niche only compete when the brief is that business.
  const what = `${brief?.product ?? ""} ${brief?.content ?? ""}`;
  const scoped = (p: SectionPattern) => !p.onlyFor || new RegExp(p.onlyFor, "i").test(what);
  // Niche-specific patterns found by the niche researchers, slotted by name.
  const nicheExtras: Record<string, SectionPattern[]> = {};
  for (const np of niche?.layoutPatterns ?? []) {
    const slot = sectionSlot(np.name);
    if (!slot) continue;
    (nicheExtras[slot] ??= []).push({
      id: np.id || np.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: np.name,
      description: np.description,
      personality: [],
      bestFor: [niche!.id],
      seenOn: np.seenOn,
    });
  }

  // Niche components ("instructor card", "class schedule grid"…) slotted, as a last-resort pattern source.
  const componentFallback = (slot: string): SectionPattern | undefined => {
    const c = niche?.components.find((x) => sectionSlot(x) === slot);
    return c
      ? { id: `niche-component-${slot}`, name: `${niche!.name.split(/[ /(]/)[0]} component: ${c}`, description: `No library pattern fits this section for ${niche!.name}. Build the niche's own component instead: ${c}. Keep it in the direction's visual language (type, rules, colour) rather than a generic card grid.`, personality: [], bestFor: [niche!.id] }
      : undefined;
  };

  const sections = order
    .map((slot) => {
      // A pattern whose own rule holds for this brief (company story links for a page sold to individuals) is out.
      const lib_ = (lib.sections[slot] ?? []).filter((p) => !p.generic && scoped(p) && !(facts && patternExcluded(p.id, facts)));
      const scoreOf = (p: SectionPattern) => {
        const traits = [...p.personality, ...textTraits(p.description)];
        let sc = overlap(p.personality, primary ?? words) * 2 + overlap(p.personality, words) * 0.5 + (p.seenOn?.length ? 0.5 : 0);
        sc += groupFit(groups, traits) * 2;
        sc -= clashCount(vibeTags, traits) * 5;
        if (aud === "consumer" && (B2B_PATTERN.test(p.description + " " + (p.wireframe ?? "")) || p.personality.includes("corporate"))) sc -= 6;
        return sc;
      };
      const extras = nicheExtras[slot] ?? [];
      // A niche pattern that also has a full recipe in the library competes once (as the niche's own).
      const fit = (niche ? lib_.filter((p) => p.bestFor.includes(niche.id)) : lib_).filter((p) => !extras.some((x) => x.id === p.id));
      // The niche's own patterns for this slot were ruled out by what the brief lacks (no press, no reviews): the
      // section has nothing true to show, so it is left out rather than filled from other niches' patterns.
      const ruledOut = !!niche && !!facts && (lib.sections[slot] ?? []).some((p) => !p.generic && scoped(p) && p.bestFor.includes(niche.id) && !!patternExcluded(p.id, facts));
      if (ruledOut && !fit.length && !extras.length) return undefined;
      let options: Array<{ item: SectionPattern; score: number }>;
      if (fit.length || extras.length) {
        // Only patterns that suit this niche compete; unrelated patterns can't win by personality alone.
        options = [...fit.map((p) => ({ item: p, score: 5 + scoreOf(p) })), ...extras.map((p) => ({ item: p, score: 6 + (p.seenOn?.length ? 1 : 0) + scoreOf(p) }))];
        // Every niche option is a bad fit for THIS brief (clashing vibe, B2B pattern for consumers): widen to all patterns.
        if (Math.max(...options.map((o) => o.score)) < 3 && !(ruledOut && !fit.length)) {
          const seen = new Set(options.map((o) => o.item.id));
          // Only general-purpose patterns (fit 3+ niches): a coffee-club builder must not leak into fintech.
          options.push(...lib_.filter((p) => !seen.has(p.id) && p.bestFor.length >= 3).map((p) => ({ item: p, score: 2 + scoreOf(p) })));
        }
      } else {
        const comp = componentFallback(slot);
        if (comp) return { slot, pattern: comp };
        // No niche signal at all: allow a personality match, but not a random pick.
        options = lib_.map((p) => ({ item: p, score: scoreOf(p) })).filter((x) => x.score >= 2);
      }
      const pattern = pickWeighted(options, rand, 6, 2.5);
      return pattern ? { slot, pattern } : undefined;
    })
    .filter((s): s is { slot: string; pattern: SectionPattern } => !!s);

  const top = primary ?? words;
  const gScore = (personality: string[]) => (personality.includes("generic") ? -99 : overlap(personality, top) * 3 + overlap(personality, words));
  // A one-column grid can't hold a long page of grids (listings, directories, tiers): only short pages get one.
  const narrow = (g: { id: string; description: string }) => /single[- ]column|one centred column/i.test(`${g.id} ${g.description}`);
  const grid = pickWeighted(lib.grids.filter((g) => order.length < 7 || !narrow(g)).map((g) => ({ item: g, score: gScore(g.personality) })), rand, 3, 1.5);
  // Sideways page rhythms only when the brief asks for sideways scrolling (as a default it felt hijacked).
  const sideways = !!MOMENTS.find((m) => m.id === "horizontal-rail")?.asks.test([brief?.product, brief?.vibe, brief?.references, brief?.motion, brief?.content].filter(Boolean).join(" "));
  const rhythm = pickWeighted(lib.pageRhythms.filter((r) => sideways || !/\b(?:sideways|horizontal)\b/i.test(`${r.name} ${r.description}`)).map((r) => ({ item: r, score: gScore(r.personality) })), rand, 3, 1.5);
  // Attach the niche's must-have items to the section they belong to (a store's nav must have search + bag).
  const withMust = sections.map((x) => ({
    ...x,
    mustHave: (niche?.sections.mustHave ?? []).filter((m) => mustHaveSlot(m) === x.slot || (x.slot === "nav" && /announcement|promo bar|search|bag|cart icon/i.test(m))),
  }));
  return { grid, rhythm, sections: withMust, leftOut: offer.leftOut };
}

/** A direction layout line that sets the page's grid itself. */

export function briefWords(brief: Brief, direction?: Direction, niche?: Niche): string[] {
  const dirLayout = direction ? tokenize([...direction.layout, direction.tagline].join(" ")).filter((w) => w.length > 4) : [];
  return [
    ...dirLayout,
    ...tokenize(brief.vibe ?? ""),
    ...tokenize(brief.audience ?? ""),
    ...(niche ? niche.copyVoice.tones.flatMap((t) => tokenize(t)) : []),
    ...(direction ? direction.keywords : []),
  ];
}

export function brandHexes(brief: Brief): string[] {
  return ((brief.brand ?? "").match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z])/g) ?? []).map((h) =>
    h.length === 4 ? ("#" + h.slice(1).split("").map((c) => c + c).join("")).toUpperCase() : h.toUpperCase(),
  );
}

/** The brand name as written (case kept), for checks on its letters. */
function brandKeyRaw(brief: Brief): string {
  const p = (brief.product ?? "").trim();
  return p.match(/^([^—–:|,.]{2,40}?)\s*(?:—|–|:|\||,| - | is | ka | ki )/i)?.[1] ?? p.split(/\s+/).slice(0, 4).join(" ");
}

/** Stable brand identity for seeding: the brand name if one is given ("GoofyJin — a coffee shop…"), else the product text. */
export function brandKey(brief: Brief): string {
  const p = (brief.product ?? "").trim();
  const m = p.match(/^([^—–:|,.]{2,40}?)\s*(?:—|–|:|\||,| - | is | ka | ki )/i);
  return (m ? m[1] : p).toLowerCase().replace(/\s+/g, " ").trim();
}

export function composeDNA(brief: Brief, direction?: Direction, variant = 0): DesignDNA {
  const niche = nicheOf(brief);
  const words = briefWords(brief, direction, niche);
  const seed = seedFrom(brandKey(brief), brief.brand, direction?.id, variant);
  const rand = rng(seed);
  // A re-roll (variant N) never repeats the pairing of variants 0..N-1.
  const shown = new Set<string>();
  for (let v = 0; v < variant; v++) {
    const prev = composeDNA(brief, direction, v).typography?.pairing.id;
    if (prev) shown.add(prev);
  }
  const typography = pickTypography(brief, words, niche, rand, direction, shown);
  const mood = brandMood(pickMood(words, niche, rand, direction, brief.product), rng(seedFrom(seed, "tint")), directionBans(direction).hues);
  const hexes = brandHexes(brief);
  const colorSystem = pickColorSystem({ vibe: brief.vibe, directionWords: direction ? direction.keywords : [], words, nicheId: niche?.id, hasBrandColour: hexes.length > 0, rand });
  const color = inkBorders(applyColorSystem(buildPalette(mood, hexes, { secondaryHue: hexes[1] ? undefined : secondaryHueFor(mood, directionBans(direction).hues, niche?.id) }), colorSystem), direction);
  const primary = [...tokenize(brief.vibe ?? ""), ...(direction ? direction.keywords : [])];
  const layout = pickLayout(words, niche, rand, undefined, primary, brief);
  // One grid rule per page: a direction that draws its own grid (Swiss labels in columns 1–3, a newspaper's columns,
  // a bento, a terminal's sidebar) keeps it, instead of a second library grid that disagrees with it.
  const ownGrid = direction?.layout.find((l) => DIRECTION_GRID.test(l));
  if (ownGrid) layout.grid = { id: "grid-direction", name: `${direction!.name}'s own grid`, description: `${ownGrid.replace(/\.$/, "")}. The page's one grid rule: every section snaps to it (prose still capped at about 65ch).`, personality: [] };
  // The hero comes from the hero catalog (a full recipe), on its own seed so other layers don't shift it.
  // What the direction forbids (gradients, soft glass) keeps recipes whose look is exactly that out of the running.
  const bans = directionBans(direction);
  const bannedLook = (looks: Array<"gradient" | "glass"> = []) => (bans.gradients && looks.includes("gradient")) || (bans.softness && looks.includes("glass"));
  const hero = pickHero({ brief, nicheId: niche?.id, directionWords: primary, displayCategory: typography ? getFont(typography.pairing.display)?.category : undefined, rand: rng(seedFrom(seed, "hero")), exclude: (h) => bannedLook(h.looks) });
  const heroAt = layout.sections.findIndex((s) => s.slot === "hero");
  const heroSection = { slot: "hero", pattern: heroAsPattern(hero.recipe), mustHave: heroAt >= 0 ? layout.sections[heroAt].mustHave : [] };
  if (heroAt >= 0) layout.sections[heroAt] = heroSection;
  else layout.sections.splice(layout.sections[0]?.slot === "nav" ? 1 : 0, 0, heroSection);
  // A hero that sets the brief's figures as its own number row leaves nothing for a stats section but the same
  // numbers again (38 schools, 6,400 students, since 2011, twice): with four figures or fewer, the stats section goes.
  if (!brief.stats && heroShowsNumbers(hero.recipe) && briefFacts(brief, niche?.id).figures <= 4 && layout.sections.some((s) => s.slot === "stats")) {
    layout.sections = layout.sections.filter((s) => s.slot !== "stats");
    (layout.leftOut ??= []).push({ slot: "stats", why: `the hero's number row (\`${hero.recipe.id}\`) already shows the brief's figures; a stats section would say them twice. Add it back with figures the hero doesn't show` });
  }
  // The header comes from the nav catalog (every page has one), paired with a phone menu and read against the hero
  // it sits on; on its own seed so other layers don't shift.
  const nav = pickNav({ brief, nicheId: niche?.id, directionWords: primary, hero: hero.recipe, rand: rng(seedFrom(seed, "nav")) });
  const navAt = layout.sections.findIndex((s) => s.slot === "nav");
  const navSection = { slot: "nav", pattern: navAsPattern(nav.recipe), mustHave: navAt >= 0 ? layout.sections[navAt].mustHave : [] };
  if (navAt >= 0) layout.sections[navAt] = navSection;
  else layout.sections.unshift(navSection);
  // The footer comes from the footer catalog too. When its closing band is the page's last ask, the separate
  // closing CTA section goes: two calls to action stacked at the bottom read as one too many.
  const footer = pickFooter({ brief, nicheId: niche?.id, directionWords: primary, hero: hero.recipe, rand: rng(seedFrom(seed, "footer")), exclude: (f) => bannedLook(f.looks) });
  const footerSection = { slot: "footer", pattern: footerAsPattern(footer.recipe), mustHave: layout.sections.find((s) => s.slot === "footer")?.mustHave ?? [] };
  const footAt = layout.sections.findIndex((s) => s.slot === "footer");
  if (footAt >= 0) layout.sections[footAt] = footerSection;
  else layout.sections.push(footerSection);
  if (closesThePage(footer.recipe) && layout.sections.some((s) => s.slot === "cta")) {
    layout.sections = layout.sections.filter((s) => s.slot !== "cta");
    footer.replacesCta = true;
  }
  // The features section comes from the features catalog when the page has one (features, services, amenities).
  const featAt = layout.sections.findIndex((s) => s.slot === "features");
  const still = motionLevel(brief) === "none";
  const featRand = () => rng(seedFrom(seed, "features"));
  let features = featAt >= 0 ? pickFeatures({ brief, nicheId: niche?.id, directionWords: primary, hero: hero.recipe, still, rand: featRand() }) : undefined;
  if (features) layout.sections[featAt] = { ...layout.sections[featAt], pattern: featuresAsPattern(features.recipe) };
  // A motion story (a scroll-driven product story) right after the hero, only with a product, dish or place to stage.
  // It is the page's one pinned mechanism; a pinned moment the user asked for by name keeps the pin and the story
  // becomes its gentle version.
  const askText = [brief.product, brief.goal, brief.vibe, brief.references, brief.motion, brief.pageType, brief.style].filter(Boolean).join(" . ");
  const story = still ? undefined : pickStory({ brief, nicheId: niche?.id, directionWords: primary, rand: rng(seedFrom(seed, "story")) });
  if (story) {
    if (story.pins && !story.asked && MOMENTS.some((m) => m.pins && m.asks.test(askText))) { story.gentle = true; story.pins = false; }
    const at = layout.sections.findIndex((s) => s.slot === "hero");
    layout.sections.splice(at >= 0 ? at + 1 : 0, 0, { slot: "motion-story", pattern: storyAsPattern(story), mustHave: [] });
  } else {
    const skip = storySkipReason(brief, niche?.id);
    if (skip) (layout.leftOut ??= []).push({ slot: "motion-story", why: skip });
  }
  const motion = pickMotion({
    vibe: brief.vibe, direction, nicheId: niche?.id, level: motionLevel(brief), rand, facts: briefFacts(brief, niche?.id),
    briefText: [brief.product, brief.audience, brief.goal].filter(Boolean).join(" "),
    askText,
    sections: layout.sections,
    story: story ? { pins: story.pins } : undefined,
    pageType: brief.pageType,
  });
  // Only one section sticks to the screen: a features recipe that pins gives way to a pinned scroll moment, or to
  // any moment that runs on the features section itself.
  if (features?.recipe.pins && (story?.pins || motion?.moments.some((m) => m.moment.pins || m.moment.sticks || m.slot === "features"))) {
    features = pickFeatures({ brief, nicheId: niche?.id, directionWords: primary, hero: hero.recipe, still, noPin: true, rand: featRand() });
    const pattern = featuresAsPattern(features.recipe);
    const fa = layout.sections.findIndex((s) => s.slot === "features");
    layout.sections[fa] = { ...layout.sections[fa], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "features") m.pattern = pattern;
  }
  // The testimonials section comes from the testimonials catalog when the page has one.
  const testAt = layout.sections.findIndex((s) => s.slot === "testimonials");
  const testimonials = testAt >= 0 ? pickTestimonials({ brief, nicheId: niche?.id, directionWords: primary, still, footer: footer.recipe, features: features?.recipe, rand: rng(seedFrom(seed, "testimonials")) }) : undefined;
  if (testimonials) {
    const pattern = testimonialsAsPattern(testimonials.recipe);
    layout.sections[testAt] = { ...layout.sections[testAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "testimonials") m.pattern = pattern;
  }
  // The how-it-works section comes from the process catalog when the page has one; it may pin only when nothing
  // else on the page does.
  const procAt = layout.sections.findIndex((s) => s.slot === "process");
  const procNoPin = !!(features?.recipe.pins || story?.pins || motion?.moments.some((m) => m.moment.pins || m.moment.sticks || m.slot === "process"));
  const process = procAt >= 0 ? pickProcess({ brief, nicheId: niche?.id, directionWords: primary, still, noPin: procNoPin, features: features?.recipe, rand: rng(seedFrom(seed, "process")) }) : undefined;
  if (process) {
    const pattern = processAsPattern(process.recipe);
    layout.sections[procAt] = { ...layout.sections[procAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "process") m.pattern = pattern;
  }
  // The pricing section comes from the pricing catalog when the page has one.
  const priceAt = layout.sections.findIndex((s) => s.slot === "pricing");
  const pricing = priceAt >= 0 ? pickPricing({ brief, nicheId: niche?.id, directionWords: primary, still, features: features?.recipe, process: process?.recipe, rand: rng(seedFrom(seed, "pricing")) }) : undefined;
  if (pricing) {
    const pattern = pricingAsPattern(pricing.recipe);
    layout.sections[priceAt] = { ...layout.sections[priceAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "pricing") m.pattern = pattern;
  }
  // The stats section comes from the stats catalog when the page has one (the brief has numbers, or the niche
  // calls for them).
  const statsAt = layout.sections.findIndex((s) => s.slot === "stats");
  // One history section per page: a heritage story, a line of years and a company timeline say the same thing three
  // times. The story keeps it when it tells the history; the stats and the team then tell something else.
  const historyStory = layout.sections.some((x) => x.slot === "story" && HISTORY_IDS.has(x.pattern.id));
  const stats = statsAt >= 0 ? pickStats({ brief, nicheId: niche?.id, directionWords: primary, still, hero: hero.recipe, testimonials: testimonials?.recipe, rand: rng(seedFrom(seed, "stats")), exclude: historyStory ? (p) => HISTORY_IDS.has(p.id) : undefined }) : undefined;
  if (stats) {
    const pattern = statsAsPattern(stats.recipe);
    layout.sections[statsAt] = { ...layout.sections[statsAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "stats") m.pattern = pattern;
  }
  // The FAQ comes from the FAQ catalog when the page has one.
  const faqAt = layout.sections.findIndex((s) => s.slot === "faq");
  const faq = faqAt >= 0 ? pickFaq({ brief, nicheId: niche?.id, directionWords: primary, pricing: layout.sections.some((s) => s.slot === "pricing"), rand: rng(seedFrom(seed, "faq")) }) : undefined;
  if (faq) {
    const pattern = faqAsPattern(faq.recipe);
    layout.sections[faqAt] = { ...layout.sections[faqAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "faq") m.pattern = pattern;
  }
  // The team comes from the team catalog when the page has one; with no real photos of the people it uses no faces.
  const teamAt = layout.sections.findIndex((s) => s.slot === "team");
  const historyTaken = historyStory || (!!stats && HISTORY_IDS.has(stats.recipe.id));
  const team = teamAt >= 0 ? pickTeam({ brief, nicheId: niche?.id, directionWords: primary, rand: rng(seedFrom(seed, "team")), exclude: historyTaken ? (p) => HISTORY_IDS.has(p.id) : undefined }) : undefined;
  if (team) {
    const pattern = teamAsPattern(team);
    layout.sections[teamAt] = { ...layout.sections[teamAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "team") m.pattern = pattern;
  }
  // The work comes from the work catalog when the page has a showcase slot; it only shows the kind of work the brief has.
  const workText = [brief.product, brief.goal, brief.content, brief.pageType, brief.work].filter(Boolean).join(" ");
  const workSlotId = workSlot(layout.sections.map((s) => s.slot), workKind(workText, niche?.id));
  const workAt = workSlotId ? layout.sections.findIndex((s) => s.slot === workSlotId) : -1;
  const work = workAt >= 0 ? pickWork({ brief, nicheId: niche?.id, directionWords: primary, slot: workSlotId, rand: rng(seedFrom(seed, "work")) }) : undefined;
  if (work) {
    const pattern = workAsPattern(work);
    layout.sections[workAt] = { ...layout.sections[workAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === workSlotId) m.pattern = pattern;
  }
  // The contact section comes from the contact catalog when the page has one; it shows only the channels the brief gives.
  const contactAt = layout.sections.findIndex((s) => s.slot === "contact-booking");
  const contact = contactAt >= 0 ? pickContact({ brief, nicheId: niche?.id, directionWords: primary, rand: rng(seedFrom(seed, "contact")) }) : undefined;
  if (contact) {
    const pattern = contactAsPattern(contact, [brief.product, brief.goal, brief.content, brief.contact].filter(Boolean).join(" "));
    layout.sections[contactAt] = { ...layout.sections[contactAt], pattern };
    for (const m of motion?.moments ?? []) if (m.slot === "contact-booking") m.pattern = pattern;
  }
  // The page rhythm can't contradict the page it ended up with: no "sections stick and overlap" when a section already
  // pins, no "everything within 2 viewports" on a page of eight or more sections.
  const pins = !!(features?.recipe.pins || story?.pins || process?.recipe.pins || motion?.moments.some((m) => m.moment.pins || m.moment.sticks));
  const rhythmClash = (r?: { id: string }) => !!r && ((pins && r.id === "rhythm-sticky-stack") || (layout.sections.length >= 8 && r.id === "rhythm-compact-utility"));
  if (rhythmClash(layout.rhythm)) {
    const pool = library().layout.pageRhythms.filter((r) => !rhythmClash(r) && !/sticky|horizontal|uniform|compact/i.test(r.id));
    const rr = rng(seedFrom(seed, "rhythm"));
    layout.rhythm = pool[Math.floor(rr() * pool.length)] ?? layout.rhythm;
  }
  const style = styleRequest(brief).picked ?? null;
  const imagery = pickImagery({ niche, vibe: brief.vibe, words, sections: layout.sections, moments: motion?.moments, patterns: motion?.patterns.map((p) => p.id), colorSystem, radius: direction?.shape.radius, styleId: style?.style.id, rand: rng(seedFrom(seed, "imagery")) });
  const copy = pickCopy(brief, niche, rng(seedFrom(seed, "copy")));
  const ui = pickUiSystem({ direction, nicheId: niche?.id, styleId: style?.style.id, rand: rng(seedFrom(seed, "ui")) });
  // The surface under the sections: the background the brief names, else the asked style's surface, else the texture
  // motif, else a quiet surface for this niche, feel and palette. One per page, so never two living ones; a living one
  // never shares the hero with a WebGL signature or a hero moment, and never takes the story's section.
  const heroMoment = !!motion?.moments.some((m) => m.slot === "hero");
  // A WebGL layer's page surface is a gradient field (liquid-gradient, silk): not on a direction that bans gradients.
  const surface = motion?.webgl && !(bans.gradients && /gradient|aurora|glow|rays|silk/i.test(WEBGL_SURFACE[motion.webgl.id] ?? "")) ? WEBGL_SURFACE[motion.webgl.id] : undefined;
  const background = pickBackground({
    brief, nicheId: niche?.id, directionWords: primary, level: motionLevel(brief),
    theme: themeChoice(brief, direction?.defaultTheme ?? "light"),
    inkOnly: colorSystem?.accentMode === "ink" || rgbToOklch(hexToRgb(color.scales.primary.source)).c < 0.04,
    styleId: style?.style.id, motifId: imagery.motifs.primary.id, heroPhoto: heroIsPhoto(hero.recipe), bansGradients: bans.gradients, directionId: direction?.id,
    heroBusy: (!!motion?.webgl && !surface) || heroMoment, webgl: !!motion?.webgl && !surface, webglSurface: surface,
    slots: layout.sections.map((s) => s.slot), momentSlots: (motion?.moments ?? []).map((m) => m.slot),
    rand: rng(seedFrom(seed, "background")),
  });
  // A WebGL surface shader from the motion layer gives way to the living background (one living surface per page).
  if (motion?.webgl && surface && background?.recipe.kind === "living") motion.webgl = undefined;
  return { seed, niche, words, typography, color, colorSystem, motion, style, imagery, copy, ui, hero, footer, features, testimonials, process, pricing, stats, faq, team, work, contact, story, background, nav, layout };
}

const FOOD_NICHES = new Set(["restaurant", "coffee-cafe"]);
const hueDist = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

/**
 * The secondary hue, when the mood's own would break a rule: a hue the direction's never-do list bans (a pop cyan
 * under "Corporate blue"), or a cold hue on a food brand whose drawn food needs its natural colours (a bun, cheese,
 * pickles: warm yellow and green, never blue). Undefined keeps the mood's secondary.
 */
export function secondaryHueFor(m: ColorMood, bans: Array<[number, number]>, nicheId?: string): number | undefined {
  if (m.accent.c < 0.03) return undefined;
  const h = m.accent.h;
  const def = m.highlightShift ? (h + m.highlightShift + 360) % 360 : (h + 30) % 360;
  const banned = (x: number) => bans.some(([lo, hi]) => x >= lo && x <= hi);
  const food = !!nicheId && FOOD_NICHES.has(nicheId);
  const cold = (x: number) => x >= 180 && x <= 300;
  if (!banned(def) && !(food && cold(def))) return undefined;
  const candidates = food ? [92, 135, 60, 25] : [(h - (m.highlightShift || 30) + 360) % 360, (h + 120) % 360, (h + 240) % 360, (h + 60) % 360, (h + 300) % 360];
  return candidates.find((x) => !banned(x) && !(food && cold(x)) && hueDist(x, h) >= 40) ?? candidates.find((x) => !banned(x));
}

/**
 * Directions drawn in ink outlines (neo-brutalist, monochrome ink: their own border is the ink) keep that border:
 * the mood's pale neutral-200 hairline would quietly turn a hard-edged direction soft.
 */
function inkBorders(p: PaletteResult, d?: Direction): PaletteResult {
  if (!d || contrast(d.palette.light.border, d.palette.light.bg) < 3) return p;
  const roles = { light: { ...p.roles.light, border: p.roles.light.text }, dark: { ...p.roles.dark, border: p.roles.dark.text } };
  return { ...p, roles, light: resolveRoles(p.scales, roles.light), dark: resolveRoles(p.scales, roles.dark), notes: [...p.notes, `--border is the ink (${d.name} draws in ink outlines, not pale hairlines).`] };
}

/** "No hue" systems: the accent becomes the ink, so buttons are solid ink and photos carry the colour. */
function applyColorSystem(p: PaletteResult, cs: ColorSystem | null): PaletteResult {
  if (!cs || cs.accentMode !== "ink") return p;
  const inkify = (x: RoleMap): RoleMap => ({ ...x, accent: x.text, accentText: x.bg, accentInk: x.text, highlight: x.accent });
  const roles = { light: inkify(p.roles.light), dark: inkify(p.roles.dark) };
  return {
    ...p,
    roles,
    light: resolveRoles(p.scales, roles.light),
    dark: resolveRoles(p.scales, roles.dark),
    notes: [...p.notes, `Colour system "${cs.name}": no accent hue — ink and paper only. --primary (${p.scales.primary.source}) moves to --highlight (focus rings, one tiny detail at most).`],
  };
}

export function paletteSummary(p: Palette): string {
  return `bg ${p.bg} · text ${p.text} · accent ${p.accent}${p.accentInk ? ` (as text: ${p.accentInk})` : ""} · highlight ${p.highlight}`;
}

export function accentHue(hex: string): number {
  return Math.round(rgbToOklch(hexToRgb(hex)).h);
}

export { motionLevel };

/**
 * DNA for several directions at once, re-rolling later options so the user isn't
 * shown the same fonts/colour twice. Returns the variant to pass to get_design_spec.
 */
export function diverseDNAs(brief: Brief, directions: Direction[]): Array<{ direction: Direction; dna: DesignDNA; variant: number }> {
  const out: Array<{ direction: Direction; dna: DesignDNA; variant: number }> = [];
  for (const d of directions) {
    let best: { dna: DesignDNA; variant: number; clash: number } | undefined;
    for (let v = 0; v < 8; v++) {
      const dna = composeDNA(brief, d, v);
      const clash = out.reduce(
        (c, o) =>
          c +
          (o.dna.typography?.display.family === dna.typography?.display.family ? 2 : 0) +
          (o.dna.typography?.body.family === dna.typography?.body.family ? 1 : 0) +
          (o.dna.color.mood.id === dna.color.mood.id ? 2 : 0),
        0,
      );
      if (!best || clash < best.clash) best = { dna, variant: v, clash };
      if (clash === 0) break;
    }
    out.push({ direction: d, dna: best!.dna, variant: best!.variant });
  }
  return out;
}
