// Picks the page's testimonials section from the testimonials catalog: a full recipe (what makes each voice
// believable, how the quotes are arranged, what switches, a phone plan), plus two alternatives from other families.

import type { FeatureRecipe } from "../data/features.js";
import type { FooterRecipe } from "../data/footers.js";
import { TESTIMONIAL_FAMILIES, TESTIMONIAL_PHONE_LAYOUTS, TESTIMONIAL_PHONE_RULES, TESTIMONIAL_PHONE_SUMMARY, TESTIMONIALS, getTestimonial, testimonialFamilyOf, type TestimonialNeed, type TestimonialRecipe } from "../data/testimonials.js";
import { type Brief } from "./brief-utils.js";
import { NO_SCORE, briefFacts, enforceExclusions, redrawn, type BriefFacts } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface TestimonialsDNA {
  recipe: TestimonialRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: TestimonialRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());
/** Niches that sell to companies, so customers come with logos. */
const LOGO_NICHES = new Set(["saas", "ai-product", "developer-tool", "fintech", "creative-agency", "law-consulting", "architecture-studio"]);
const LOGO_WORDS = /\b(?:b2b|enterprise|companies|teams|agencies|brands we|clients? like|startups?)\b/i;
/** Niches where customers measure what they got. */
const RESULT_NICHES = new Set(["saas", "fintech", "ai-product", "developer-tool", "edtech", "fitness-gym", "health-clinic", "creative-agency", "law-consulting", "nonprofit", "beauty-skincare"]);
const RESULT_WORDS = /\b(?:results?|roi|grew|growth|increase[ds]?|saved|before and after|outcomes?|case stud(?:y|ies)|\d+ ?%)\b/i;
const VIDEO_WORDS = /\b(?:video (?:testimonials?|reviews?|stories)|testimonial videos?|customer videos?|filmed (?:our )?(?:clients|customers|patients|students))\b/i;
/** Niches where people buy and review online, or book and rate a stay. */
const RATING_NICHES = new Set(["beauty-skincare", "fashion-ecommerce", "jewelry", "furniture-home", "kids-toys", "coffee-cafe", "restaurant", "automotive", "hotel-travel"]);
const RATING_WORDS = /\b(?:reviews?|stars?|ratings?|rated|google|trustpilot|tripadvisor|booking\.com|airbnb|daraz|amazon)\b/i;
/** Niches with a place or a moment worth photographing where the customer was. */
const PLACE_NICHES = new Set(["hotel-travel", "restaurant", "real-estate", "wedding", "coffee-cafe", "nonprofit", "photographer-portfolio", "fitness-gym"]);
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;
/** People buy here: reviews of what they bought help the next buyer more than any quote. */
const SHOP_NICHES = new Set(["fashion-ecommerce", "beauty-skincare", "jewelry", "furniture-home", "kids-toys"]);
const SHOP_WORDS = /\b(?:online (?:store|shop)|e-?commerce|shop|store|order online|buy online|checkout|cart)\b/i;

/** The testimonials recipe the brief asks for by id, family id or name ("testimonials: wall", "the card deck"). */
export function askedTestimonials(text: string): TestimonialRecipe | undefined {
  const t = text.toLowerCase();
  const byId = TESTIMONIALS.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = TESTIMONIALS.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = TESTIMONIAL_FAMILIES.find((f) => t.includes(f.id) || t.includes(f.name.toLowerCase()));
  return fam ? TESTIMONIALS.find((r) => r.family === fam.id) : undefined;
}

export interface TestimonialContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  /** what the brand can honestly supply */
  has: Partial<Record<TestimonialNeed, boolean>>;
  /** what the brief itself names (a review score), not only what the niche usually has: the Why claims only these */
  said?: Partial<Record<TestimonialNeed, boolean>>;
  dark?: boolean;
  /** an online shop: buyers read reviews of the product */
  shop?: boolean;
  /** no motion at all on this page */
  still?: boolean;
  footer?: FooterRecipe;
  features?: FeatureRecipe;
}

/** How much each missing need costs (a video wall without videos is far worse than a portrait row without portraits). */
const NEED_COST: Record<TestimonialNeed, [number, number]> = {
  // [bonus when present, penalty when missing]
  words: [0, 0],
  portraits: [0.3, -1],
  logos: [1, -4],
  results: [1.5, -4],
  video: [5, -6],
  photos: [0.8, -1.5],
  ratings: [1.5, -4],
};
const NEED_WHY: Partial<Record<TestimonialNeed, string>> = {
  logos: "your customers are companies, so their logos carry weight",
  results: "your customers can point to a measured result",
  video: "you have video testimonials",
  photos: "there's a place or a moment to photograph where the customer was",
  ratings: "you have a review score with a source to cite",
};

export function scoreTestimonials(t: TestimonialRecipe, o: TestimonialContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (o.nicheId) {
    if (t.bestFor.includes(o.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(o.vibe), lc(t.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${t.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.8 * t.personality.filter((p) => dir.has(p)).length;
  // The section is only as honest as what the brand can supply.
  for (const n of t.needs) {
    const [bonus, cost] = NEED_COST[n];
    if (o.has[n]) { s += bonus; if (NEED_WHY[n] && bonus >= 1 && o.said?.[n] !== false) why.push(NEED_WHY[n]!); }
    else s += cost;
  }
  if (o.shop && t.family === "ratings") { s += 2.5; why.push("buyers read reviews of the product before they buy"); }
  if ((t.interaction === "drift" || t.interaction === "hover") && o.still) s -= 3;
  if (o.dark !== undefined) s += (t.stage === "dark") === o.dark ? 0.6 : 0;
  // Don't say it the same way twice on one page.
  if (o.footer?.closing === "quote" && t.family === "one-voice") s -= 2;
  if (o.features?.family === "numbered" && t.family === "results") s -= 1.5;
  if (o.features?.carrier === "photo" && t.id === "photo-strip-quote") s -= 0.5;
  return { score: s, why };
}

export function testimonialContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; still?: boolean; footer?: FooterRecipe; features?: FeatureRecipe }): TestimonialContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.testimonials].filter(Boolean).join(" ");
  const n = opts.nicheId;
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, still: opts.still, footer: opts.footer, features: opts.features,
    has: {
      words: true,
      portraits: true,
      logos: (n ? LOGO_NICHES.has(n) : false) || LOGO_WORDS.test(text),
      results: (n ? RESULT_NICHES.has(n) : false) || RESULT_WORDS.test(text),
      video: VIDEO_WORDS.test(text),
      photos: (n ? PLACE_NICHES.has(n) : false) || /\bphotos?\b/i.test(text),
      ratings: (n ? RATING_NICHES.has(n) : false) || RATING_WORDS.test(text),
    },
    said: { ratings: RATING_WORDS.test(text) },
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    shop: (n ? SHOP_NICHES.has(n) : false) && SHOP_WORDS.test(text) || /\b(?:online (?:store|shop)|e-?commerce)\b/i.test(text),
  };
}

export function pickTestimonials(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; still?: boolean; footer?: FooterRecipe; features?: FeatureRecipe; rand: () => number }): TestimonialsDNA {
  const b = opts.brief;
  const ctx = testimonialContext(b, opts);
  const facts = briefFacts(b, opts.nicheId);
  const scored = enforceExclusions(TESTIMONIALS.map((t) => ({ t, ...scoreTestimonials(t, ctx) })), (x) => x.t.excludeWhen, facts);
  const asked = b.testimonials ? askedTestimonials(b.testimonials) : undefined;
  const pool = scored.map((x) => ({ item: x.t, score: x.score }));
  const draw = (items: typeof pool) => pickWeighted(items, opts.rand, 5, 2);
  const chosen = asked ?? redrawn(draw(pool)!, pool, (t) => t.redrawWhen, facts, draw);
  const ranked = scored.filter((x) => x.score > -Infinity && x.t.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: TestimonialRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.t.family)) alternatives.push(x.t);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.t === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). */
export function testimonialsAsPattern(t: TestimonialRecipe): SectionPattern & { images: number } {
  return {
    id: t.id,
    name: `${t.name} (${testimonialFamilyOf(t).name})`,
    description: "Built from the **Testimonials** block below.",
    personality: t.personality,
    bestFor: t.bestFor,
    images: t.images,
  };
}

const NEED_NOTE: Record<TestimonialNeed, string> = {
  words: "real quotes with names",
  portraits: "real portraits (or initials, never stock faces)",
  logos: "the customers' logos, with permission",
  results: "measured results the customer approved",
  video: "recorded videos with captions",
  photos: "photos of the customer where it happened",
  ratings: "a review score with its source and count",
};

/** The testimonials section rebuilt for phones. */
export function testimonialsPhoneBlock(t: TestimonialRecipe): string {
  const m = t.mobile;
  return `### Testimonials on phones (375px) — ${m.layout}
${TESTIMONIAL_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Quotes:** ${m.items}
- **Picture:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every testimonials section on phones:** ${TESTIMONIAL_PHONE_RULES.join(" ")}`;
}

/**
 * What the brief can't supply for this recipe (no quotes, no review score, no written case studies): the section is
 * built with placeholders that say they are samples, never with invented customers, scores or results shown as real.
 */
export function sampleLine(t: TestimonialRecipe, f: BriefFacts): string {
  const n = t.quotes[0] >= 9 ? t.quotes[0] : Math.min(t.quotes[1], Math.max(t.quotes[0], 3));
  // A phone plan that shows N and then 'Show more' has nothing more to show when N samples are all there is.
  const order = t.mobile.order.join(" ");
  const shown = Number(order.match(/\b(\d+) (?:\w+ )?(?:reviews|quotes|testimonials)\b/)?.[1] ?? 0);
  const more = /show more/i.test(order) && shown >= n ? `; on phones all ${n} show and 'Show more' waits for real ones` : "";
  const parts = [
    !f.quotes ? (t.quotes[0] >= 9 ? `no quotes: a wall of samples is still samples, so write the wall's minimum (${n} short ones) and put no count in the head until real ones exist` : `no quotes: write ${n} believable samples${more}`) : "",
    t.needs.includes("ratings") && !f.reviews ? `no review score: the score, count and source are ${NO_SCORE}` : "",
    t.needs.includes("results") && !f.cases ? `no case studies: each result and fact is a labelled sample${/Read the story/.test(t.quote) ? " and the 'Read the story' link waits for a written story" : ""}` : "",
  ].filter(Boolean);
  return parts.length ? `\n- **Sample content:** ${parts.join("; ")}. Each one carries a visible "Sample" label and \`data-replace\`; never present a sample as a real customer.` : "";
}

/** The compact testimonials block that goes into the build spec (the full recipe is one call away). */
export function testimonialsBlock(td: TestimonialsDNA, f?: BriefFacts): string {
  const t = td.recipe;
  const m = t.mobile;
  return `## Testimonials — ${t.name} (\`${t.id}\`, ${testimonialFamilyOf(t).name})
${td.asked ? "You asked for it." : `Why: ${td.why.join("; ")}.`} ${t.summary}
- **Each testimonial:** ${t.quote} **Holds** ${t.quotes[0]}–${t.quotes[1]}, ${t.length} quotes. **Needs:** ${t.needs.map((n) => NEED_NOTE[n]).join("; ")}.${f ? sampleLine(t, f) : ""}
- **Phone (${m.layout}):** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. All: ${TESTIMONIAL_PHONE_SUMMARY}
Full recipe (layers, grid, type, wireframe, phone plan): \`get_testimonials_catalog({ id: "${t.id}" })\`. Others: ${td.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function testimonialsRecipeDoc(t: TestimonialRecipe, alternatives: TestimonialRecipe[] = []): string {
  const fam = testimonialFamilyOf(t);
  return `## Testimonials — ${t.name} (\`${t.id}\`)
Family: **${fam.name}**: ${fam.idea}

${t.summary}

\`\`\`
${t.wireframe}
\`\`\`

- **Voice carried by:** ${t.voice} · **Moves:** ${t.interaction} · **Holds:** ${t.quotes[0]}–${t.quotes[1]} ${t.length} quotes · **Needs:** ${t.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${t.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${t.head}
- **Each testimonial:** ${t.quote}
- **Arrangement (1440px):** ${t.grid}
- **Type:** ${t.type}
- **Colour:** ${t.colour}
- **Motion:** ${t.motion}
- **Accessibility:** ${t.a11y}
- **Don't use when:** ${t.avoidWhen}

${testimonialsPhoneBlock(t)}

Rules that make any testimonials section work: every quote is specific (a before, a detail, a number, a name), never "Amazing service, highly recommend"; every quote has a real name and something that places the person (role and company, city, when they came); stars only with their source and count; no stock faces passed off as customers (initials or a logo instead); heads are not "What our clients say".${alternatives.length ? `\n\nOthers that fit (switch with \`testimonials: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${testimonialFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function testimonialsCatalog(filter?: string): string {
  const one = filter ? getTestimonial(filter) : undefined;
  if (one) return testimonialsRecipeDoc(one, TESTIMONIALS.filter((t) => t.family !== one.family && t.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = TESTIMONIAL_FAMILIES.filter((fam) => !filter || fam.id === filter || TESTIMONIALS.some((t) => t.family === fam.id && t.bestFor.includes(filter)));
  return `# Testimonials catalog — ${TESTIMONIALS.length} recipes in ${TESTIMONIAL_FAMILIES.length} families
The testimonials section is where customers speak. Each recipe names what makes each voice believable (the size of one quote, the volume of many, a result, a face or a video, the letter or message it came on, a score with its source), how the quotes are arranged, what switches, what it needs from the client, and a phone plan. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`testimonials: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${TESTIMONIALS.filter((t) => t.family === fam.id && (!filter || filter === fam.id || t.bestFor.includes(filter)))
    .map((t) => `- **${t.name}** (\`${t.id}\`) — ${t.summary} _Voice:_ ${t.voice}. _Needs:_ ${t.needs.join(", ")}. _Phone:_ ${t.mobile.layout}. _Best for:_ ${t.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}`;
}
