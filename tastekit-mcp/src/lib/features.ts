// Picks the page's features section from the features catalog: a full recipe (what carries each feature, how
// the items are arranged, what switches or scrolls, a phone plan), plus two alternatives from other families.

import { FEATURE_FAMILIES, FEATURE_PHONE_LAYOUTS, FEATURE_PHONE_RULES, FEATURE_PHONE_SUMMARY, FEATURES, featureFamilyOf, getFeature, type FeatureRecipe } from "../data/features.js";
import type { HeroRecipe } from "../data/heroes.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface FeaturesDNA {
  recipe: FeatureRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: FeatureRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());
/** Niches whose product is a screen (so a crop of the UI can carry a feature). */
const SCREEN_NICHES = new Set(["saas", "ai-product", "developer-tool", "fintech", "edtech"]);
const SCREEN_WORDS = /\b(?:app|apps|dashboard|platform|software|saas|tool|api|sdk|plugin|extension|web ?app)\b/i;
const APP_WORDS = /\b(?:app store|play store|google play|ios|android|mobile app|our app|the app|phone app|wallet app)\b/i;
/** Niches that sell one physical object worth photographing close up. */
const OBJECT_NICHES = new Set(["jewelry", "automotive", "furniture-home", "fashion-ecommerce"]);
const OBJECT_WORDS = /\b(?:watch|watches|ring|necklace|chair|sofa|lamp|bike|car|headphones?|speaker|bottle|grinder|espresso machine|knife|bag|shoe|sneaker)\b/i;
const ILLUSTRATION_WORDS = /\b(?:illustrat\w*|drawn|hand-?drawn|doodle|playful|kids?|children)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;

/** The features recipe the brief asks for by id, family id or name ("features: bento", "the proof bars"). */
export function askedFeatures(text: string): FeatureRecipe | undefined {
  const t = text.toLowerCase();
  const byId = FEATURES.find((f) => t.includes(f.id));
  if (byId) return byId;
  const byName = FEATURES.find((f) => t.includes(f.name.toLowerCase()));
  if (byName) return byName;
  const fam = FEATURE_FAMILIES.find((f) => t.includes(f.id) || t.includes(f.name.toLowerCase()));
  return fam ? FEATURES.find((f) => f.family === fam.id) : undefined;
}

export interface FeatureContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  /** the product is a screen (an app, a dashboard) */
  hasScreen?: boolean;
  /** there is a mobile app */
  hasApp?: boolean;
  /** the brand sells one object worth a close-up */
  hasObject?: boolean;
  /** the brief invites drawings */
  drawn?: boolean;
  dark?: boolean;
  /** no motion at all on this page */
  still?: boolean;
  hero?: HeroRecipe;
}

export function scoreFeatures(f: FeatureRecipe, o: FeatureContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (o.nicheId) {
    if (f.bestFor.includes(o.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(o.vibe), lc(f.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${f.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.8 * f.personality.filter((p) => dir.has(p)).length;
  // The carrier must exist: no UI crops without a screen, no spec sheet without an object.
  if (f.assets === "ui") {
    if (o.hasScreen) { s += 1; why.push("your product's own screens carry each feature"); }
    else s -= 5;
  }
  if (f.id === "sticky-device-steps") {
    if (o.hasApp) { s += 3; why.push("the phone app is shown changing as the steps scroll"); }
    else s -= 6;
  }
  if (f.assets === "product") {
    if (o.hasObject) { s += 2; why.push("the object itself is the best proof"); }
    else s -= 3;
  }
  if (f.assets === "illustration") s += o.drawn ? 1.5 : -1;
  if (f.interaction === "scroll" && o.still) s -= 4;
  if (o.dark !== undefined) s += (f.stage === "dark") === o.dark ? 0.6 : 0;
  // Don't repeat the hero's idea one section later.
  if (o.hero) {
    if (o.hero.family === "product-theatre" && f.family === "bento") s -= 1.5;
    if (o.hero.family === "proof-shelf" && f.family === "numbered") s -= 1.5;
    if (o.hero.family === "image-strip" && f.id === "numbered-pillars") s -= 1.5;
    if (o.hero.family === "product-stage" && f.id === "product-spec-sheet") s -= 1;
  }
  return { score: s, why };
}

export function featureContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; hero?: HeroRecipe; still?: boolean }): FeatureContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType].filter(Boolean).join(" ");
  return {
    nicheId: opts.nicheId, vibe: b.vibe, directionWords: opts.directionWords, hero: opts.hero, still: opts.still,
    hasScreen: (opts.nicheId ? SCREEN_NICHES.has(opts.nicheId) : false) || SCREEN_WORDS.test(text),
    hasApp: APP_WORDS.test(text),
    hasObject: (opts.nicheId ? OBJECT_NICHES.has(opts.nicheId) : false) || OBJECT_WORDS.test(text),
    drawn: ILLUSTRATION_WORDS.test([text, b.vibe, b.style].filter(Boolean).join(" ")),
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
  };
}

/**
 * Picks the features recipe. `noPin` keeps out recipes that stick to the screen (the page already pins a section,
 * or a scroll moment runs on the features section itself).
 */
export function pickFeatures(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; hero?: HeroRecipe; still?: boolean; noPin?: boolean; rand: () => number }): FeaturesDNA {
  const b = opts.brief;
  const ctx = featureContext(b, opts);
  const scored = enforceExclusions(FEATURES.filter((f) => !(opts.noPin && f.pins)).map((f) => ({ f, ...scoreFeatures(f, ctx) })), (x) => x.f.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const askedRaw = b.features ? askedFeatures(b.features) : undefined;
  const asked = askedRaw && !(opts.noPin && askedRaw.pins) ? askedRaw : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.f, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.f.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: FeatureRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.f.family)) alternatives.push(x.f);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.f === chosen)?.why ?? []);
  if (askedRaw && !asked) why.unshift(`${askedRaw.name} sticks to the screen and this page already pins a section`);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** The recipe as a layout section pattern (so the page composition, scroll moments and imagery plan see it). */
export function featuresAsPattern(f: FeatureRecipe): SectionPattern & { images: number } {
  return {
    id: f.id,
    name: `${f.name} (${featureFamilyOf(f).name})`,
    description: "Built from the **Features** block below.",
    personality: f.personality,
    bestFor: f.bestFor,
    images: f.images,
    photoCarried: !!f.excludeWhen?.includes("no-photos"),
  };
}

const ASSET_NOTE: Record<FeatureRecipe["assets"], string> = {
  none: "No photos needed.",
  photo: "Real photos (hot-link free ones per the Imagery plan if the user has none).",
  ui: "Crops of the real product UI (or a faithful drawn version); invented numbers are marked [REPLACE].",
  illustration: "Drawings in one style (inline SVG or commissioned), never mixed stock clip-art.",
  product: "One excellent close-up photo or render of the product; without it, pick another recipe.",
};

/** The features section rebuilt for phones. */
export function featuresPhoneBlock(f: FeatureRecipe): string {
  const m = f.mobile;
  return `### Features on phones (375px) — ${m.layout}
${FEATURE_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Items:** ${m.items}
- **Visual:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every features section on phones:** ${FEATURE_PHONE_RULES.join(" ")}`;
}

/** The compact features block that goes into the build spec (the full recipe is one call away). */
export function featuresBlock(fd: FeaturesDNA): string {
  const f = fd.recipe;
  const m = f.mobile;
  return `## Features — ${f.name} (\`${f.id}\`, ${featureFamilyOf(f).name})
${fd.asked ? "You asked for it." : `Why: ${fd.why.join("; ")}.`} ${f.summary}
- **Each feature:** ${f.item} **Holds** ${f.items[0]}–${f.items[1]}. ${f.assets === "none" ? "" : `**Assets:** ${ASSET_NOTE[f.assets]}`}
- **Phone (${m.layout}):** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. All: ${FEATURE_PHONE_SUMMARY}
Full recipe (layers, grid, type, wireframe, phone plan): \`get_features_catalog({ id: "${f.id}" })\`. Others: ${fd.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function featuresRecipeDoc(f: FeatureRecipe, alternatives: FeatureRecipe[] = []): string {
  const fam = featureFamilyOf(f);
  return `## Features — ${f.name} (\`${f.id}\`)
Family: **${fam.name}**: ${fam.idea}

${f.summary}

\`\`\`
${f.wireframe}
\`\`\`

- **Carried by:** ${f.carrier} · **Moves:** ${f.interaction}${f.pins ? " (sticks to the screen on desktop: the only pinned section on the page)" : ""} · **Holds:** ${f.items[0]}–${f.items[1]} features · **Assets:** ${ASSET_NOTE[f.assets]}
- **Layers, back to front:** ${f.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${f.head}
- **Each feature:** ${f.item}
- **Arrangement (1440px):** ${f.grid}
- **Type:** ${f.type}
- **Colour:** ${f.colour}
- **Motion:** ${f.motion}
- **Accessibility:** ${f.a11y}
- **Don't use when:** ${f.avoidWhen}

${featuresPhoneBlock(f)}

Rules that make any features section work: each feature is a specific noun phrase and one sentence with a concrete detail (a time, a count, a name), never "Fast" or "Seamless"; the carrier (a crop, a photo, a number, the product) is the proof, never an icon in a coloured circle; 3–6 features, the rest in a quieter list or a link.${alternatives.length ? `\n\nOthers that fit (switch with \`features: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${featureFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function featuresCatalog(filter?: string): string {
  const one = filter ? getFeature(filter) : undefined;
  if (one) return featuresRecipeDoc(one, FEATURES.filter((f) => f.family !== one.family && f.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = FEATURE_FAMILIES.filter((fam) => !filter || fam.id === filter || FEATURES.some((f) => f.family === fam.id && f.bestFor.includes(filter)));
  return `# Features catalog — ${FEATURES.length} recipes in ${FEATURE_FAMILIES.length} families
The features section says what you get (product features, services, amenities). Each recipe names what carries each feature (a crop of the product, a photo, a number, type, the object itself), how the items are arranged, what switches or scrolls, and a phone plan. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`features: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${FEATURES.filter((f) => f.family === fam.id && (!filter || filter === fam.id || f.bestFor.includes(filter)))
    .map((f) => `- **${f.name}** (\`${f.id}\`) — ${f.summary} _Carried by:_ ${f.carrier}. _Phone:_ ${f.mobile.layout}. _Best for:_ ${f.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}`;
}
