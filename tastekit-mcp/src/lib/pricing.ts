// Picks the page's pricing section from the pricing catalog: a full recipe (what carries the prices, how they are
// arranged, what moves, what it needs from the client, a phone plan), plus two alternatives from other families.

import type { FeatureRecipe } from "../data/features.js";
import type { ProcessRecipe } from "../data/process.js";
import { PRICING_FAMILIES, PRICING_PHONE_LAYOUTS, PRICING_PHONE_RULES, PRICING_RECIPES, getPricing, pricingFamilyOf, type PricingNeed, type PricingRecipe } from "../data/pricing.js";
import { statedPrices, type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface PricingDNA {
  recipe: PricingRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: PricingRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());
/** Niches with a place, a session or a room worth photographing for each package. */
const PHOTO_NICHES = new Set(["hotel-travel", "restaurant", "wedding", "photographer-portfolio", "fitness-gym", "beauty-skincare", "event-conference"]);
const DRAWN_NICHES = new Set(["kids-toys", "coffee-cafe"]);
const DRAWN_WORDS = /\b(?:illustrat\w*|drawn|hand-?drawn|doodle|playful|kids?|children|cute|whimsical)\b/i;
/** The price scales with one number the visitor knows. */
const USAGE_NICHES = new Set(["saas", "developer-tool", "ai-product"]);
const USAGE_WORDS = /\b(?:per (?:seat|user|member|property|unit|order|transaction|shop|store|location|employee|student|GB|request|credit|hour)|credits?|usage[- ]based|pay as you (?:go|grow)|metered|seats?|requests? per|api calls?)\b/i;
/** Buyers compare features line by line. */
const COMPARE_NICHES = new Set(["saas", "ai-product", "developer-tool", "edtech"]);
const COMPARE_WORDS = /\b(?:compar\w*|feature table|plans? (?:compared|side by side)|tiers?)\b/i;
/** Many priced items (treatments, services, repairs). */
const MANY_NICHES = new Set(["beauty-skincare", "health-clinic", "automotive"]);
const MANY_WORDS = /\b(?:treatments?|services|price list|rate card|menu of|haircuts?|facials?|massages?|manicures?|detailing|repairs?|tests?|scans?|procedures?)\b/i;
/** The price changes with the size of the thing. */
const SIZE_WORDS = /\b(?:detailing|car wash|valet\w*|haircuts?|hair (?:colou?r|extensions?)|braids|movers?|moving|deep clean\w*|sedans?|suvs?|hatchbacks?|vans?|by size|sizes?|short|medium|long hair|per room|\d[- ]?bed(?:room)?s?|sq ?ft|square (?:feet|metres?)|marla|kanal)\b/i;
const DATE_WORDS = /\b(?:early[- ]?bird|tickets?|sale ends|registration|cohort|batch starts|admission|passes? for the)\b/i;
const FINANCE_NICHES = new Set(["automotive", "furniture-home"]);
const FINANCE_WORDS = /\b(?:financ\w*|lease|leasing|instal+ments?|emi|monthly payments?|pay (?:it )?monthly|0% |mortgage|buy now pay later|bnpl|rent or buy)\b/i;
const RIVAL_WORDS = /\b(?:cheaper|than (?:your |the )?banks?|vs\.? (?:banks?|others|cards?)|compared (?:to|with) (?:banks?|others)|hidden fees|lower fees|fees? (?:of|from) (?:banks?|others))\b/i;
const DONATE_WORDS = /\b(?:donat\w*|zakat|sadaqah|sponsor a (?:child|student|girl|boy|family)|give monthly|fundrais\w*)\b/i;
/** The business sells projects (each one quoted). */
const PROJECT_NICHES = new Set(["creative-agency", "designer-portfolio", "architecture-studio", "photographer-portfolio", "wedding", "law-consulting", "furniture-home"]);
const PROJECT_WORDS = /\b(?:projects?|commission\w*|bespoke|custom|made to order|quotes?|per project|retainer|kitchens?|renovat\w*|fit-?outs?|interiors?)\b/i;
/** One plan or one membership. */
const SINGLE_WORDS = /\b(?:one plan|single plan|one price|flat (?:fee|price|rate)|all[- ]inclusive|everything included|one membership|annual membership|yearly membership|one subscription)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;
const NUM = { two: 2, three: 3, four: 4, five: 5, "2": 2, "3": 3, "4": 4, "5": 5 } as Record<string, number>;
/** "three membership plans", "4 packages": how many prices the brief says it has. */
const COUNT_WORDS = /\b(two|three|four|five|[2-5])\s+(?:\w+\s+)?(?:plans?|tiers?|packages?|memberships?|options|levels|collections?|passes)\b/i;
/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "fee-schedule": /\b(?:fees?|fee schedule|retainers?|hourly rates?|consultation fee)\b/i,
  "service-menu": /\b(?:price list|treatments?|rate card|menu of services|services and prices)\b/i,
  "price-matrix": /\b(?:by size|per size|sedans?|suvs?|detailing|car wash|hair length|per room|bedrooms?)\b/i,
  "pass-ladder": /\b(?:class(?:es)? pass(?:es)?|class packs?|drop-?in|per class|punch cards?|10-class|5-class)\b/i,
  "ticket-windows": /\b(?:early[- ]?bird|tickets?|sale windows?)\b/i,
  "project-prices": /\b(?:fixed (?:project )?prices?|per project|project prices|productised|productized)\b/i,
  "collection-bands": /\b(?:collections?|investment|luxury|bespoke packages)\b/i,
  "photo-packages": /\b(?:packages?|sessions?)\b/i,
  "quote-builder": /\b(?:quote|estimate|calculator|configur\w*)\b/i,
  "bill-preview": /\b(?:usage[- ]based|metered|pay as you go|bill)\b/i,
  "usage-slider": /\bper (?:seat|user|member|property|unit|shop|store|location|employee|student)\b/i,
  "plans-to-table": /\b(?:compar\w*|feature table)\b/i,
  "philosophy-then-plans": /\b(?:fair pricing|honest pricing|pricing philosophy|why we charge)\b/i,
  "starting-at": /\b(?:starting at|from rs|ranges?|ballpark|depends on)\b/i,
  "object-tiers": /\b(?:sizes? of (?:bag|box|plan)|bags?|boxes|crates?)\b/i,
};

/** The pricing recipe the brief asks for by id, family id or name ("pricing: size grid", "price-matrix"). */
export function askedPricing(text: string): PricingRecipe | undefined {
  const t = text.toLowerCase();
  const byId = PRICING_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = PRICING_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = PRICING_FAMILIES.find((f) => t.includes(f.id) || t.includes(f.name.toLowerCase()));
  return fam ? PRICING_RECIPES.find((r) => r.family === fam.id) : undefined;
}

export interface PricingContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  /** what the brand can honestly supply */
  has: Partial<Record<PricingNeed, boolean>>;
  /** needs the brief states in its own words (the rest are only implied by the niche, and count for less) */
  said?: Partial<Record<PricingNeed, boolean>>;
  dark?: boolean;
  /** no motion at all on this page */
  still?: boolean;
  features?: FeatureRecipe;
  process?: ProcessRecipe;
  /** how many plans or packages the brief says it has */
  count?: number;
  /** the brief's own words, for recipe hints */
  text?: string;
}

/** How much each need is worth when present and costs when missing (a donation picker for a dentist is far worse than a missing photo). */
const NEED_COST: Record<PricingNeed, [number, number]> = {
  prices: [0, 0],
  photos: [0.8, -2],
  drawings: [1, -2.5],
  usage: [2, -4],
  compare: [1.2, -2],
  many: [3, -4],
  sizes: [2.5, -4],
  dates: [5, -6],
  finance: [3, -5],
  rival: [3, -5],
  donate: [6, -12],
  project: [1.5, -3],
  single: [2.5, -3],
};
const NEED_WHY: Partial<Record<PricingNeed, string>> = {
  photos: "each package has a moment worth photographing",
  drawings: "the brief invites drawings",
  usage: "the price scales with one number the visitor knows",
  compare: "buyers compare features line by line",
  many: "there are many priced services",
  sizes: "the price depends on size",
  dates: "prices change with the sale window",
  finance: "buyers can pay monthly",
  rival: "the saving against the usual way is the pitch",
  donate: "it's a cause, so each amount should say what it does",
  project: "you sell projects, each one quoted",
  single: "there's one plan",
};

export function scorePricing(p: PricingRecipe, o: PricingContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (o.nicheId) {
    if (p.bestFor.includes(o.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(o.vibe), lc(p.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${p.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.8 * p.personality.filter((x) => dir.has(x)).length;
  for (const n of p.needs) {
    const [bonus, cost] = NEED_COST[n];
    if (o.has[n]) {
      const b = o.said && !o.said[n] ? bonus * 0.4 : bonus;
      s += b;
      if (NEED_WHY[n] && b >= 1) why.push(NEED_WHY[n]!);
    }
    else s += cost;
  }
  // One plan: tiered recipes don't fit; tiers: single-plan recipes don't.
  if (o.has.single && !p.needs.includes("single") && p.holds[0] >= 2 && p.family !== "list") s -= 4;
  // One plan at a flat price: a usage calculator only fits when the brief says the price scales.
  if (o.has.single && p.needs.includes("usage") && o.said && !o.said.usage) s -= 4;
  if (o.count && (o.count < p.holds[0] || o.count > p.holds[1])) s -= 8;
  if (o.text && HINTS[p.id]?.test(o.text)) { s += 3; why.push("the brief points at it"); }
  if (o.still && (p.interaction === "slider" || p.interaction === "hover")) s -= 1;
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.6 : 0;
  // Don't tell two sections the same way.
  if (o.process) {
    if (o.process.id === "step-table" && p.show === "table") s -= 1.5;
    if (o.process.family === "numbered" && (p.id === "project-prices" || p.id === "pass-ladder")) s -= 1;
  }
  if (o.features?.family === "editorial-list" && (p.id === "service-menu" || p.id === "fee-schedule")) s -= 1;
  return { score: s, why };
}

export function pricingContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; still?: boolean; features?: FeatureRecipe; process?: ProcessRecipe }): PricingContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.pricing].filter(Boolean).join(" ");
  const n = opts.nicheId;
  const inSet = (s: Set<string>) => (n ? s.has(n) : false);
  // One stated money price ("free trial then Rs 1,500 a month") is one plan: one price set large, not three tiers.
  const oneStated = statedPrices(text).filter((p) => /\d/.test(p)).length === 1 && !COUNT_WORDS.test(text);
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, still: opts.still, features: opts.features, process: opts.process,
    has: {
      prices: true,
      photos: inSet(PHOTO_NICHES) || /\bphotos?\b/i.test(text),
      drawings: inSet(DRAWN_NICHES) || DRAWN_WORDS.test(text),
      usage: inSet(USAGE_NICHES) || USAGE_WORDS.test(text),
      compare: inSet(COMPARE_NICHES) || COMPARE_WORDS.test(text),
      many: inSet(MANY_NICHES) || MANY_WORDS.test(text),
      sizes: SIZE_WORDS.test(text),
      dates: n === "event-conference" || DATE_WORDS.test(text),
      finance: inSet(FINANCE_NICHES) || FINANCE_WORDS.test(text),
      rival: (n === "fintech" && /\b(?:send|transfer|remit\w*|fees?|rates?|exchange)\b/i.test(text)) || RIVAL_WORDS.test(text),
      donate: n === "nonprofit" || DONATE_WORDS.test(text),
      project: inSet(PROJECT_NICHES) || PROJECT_WORDS.test(text),
      single: SINGLE_WORDS.test(text) || oneStated,
    },
    said: {
      prices: true,
      photos: /\bphotos?\b/i.test(text),
      drawings: DRAWN_WORDS.test(text),
      usage: USAGE_WORDS.test(text),
      compare: COMPARE_WORDS.test(text),
      many: MANY_WORDS.test(text),
      sizes: SIZE_WORDS.test(text),
      dates: DATE_WORDS.test(text),
      finance: FINANCE_WORDS.test(text),
      rival: RIVAL_WORDS.test(text) || (n === "fintech" && /\b(?:send|transfer|remit\w*|fees?|rates?|exchange)\b/i.test(text)),
      donate: DONATE_WORDS.test(text) || n === "nonprofit",
      project: PROJECT_WORDS.test(text),
      single: SINGLE_WORDS.test(text) || oneStated,
    },
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    count: ((m) => (m ? NUM[m[1].toLowerCase()] : undefined))(text.match(COUNT_WORDS)),
    text,
  };
}

/** Picks the pricing recipe. */
export function pickPricing(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; still?: boolean; features?: FeatureRecipe; process?: ProcessRecipe; rand: () => number }): PricingDNA {
  const b = opts.brief;
  const ctx = pricingContext(b, opts);
  const scored = enforceExclusions(PRICING_RECIPES.map((p) => ({ p, ...scorePricing(p, ctx) })), (x) => x.p.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const asked = b.pricing ? askedPricing(b.pricing) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.p.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: PricingRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). */
export function pricingAsPattern(p: PricingRecipe): SectionPattern & { images: number } {
  return {
    id: p.id,
    name: `${p.name} (${pricingFamilyOf(p).name})`,
    description: "Built from the **Pricing** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: p.images,
    photoCarried: !!p.excludeWhen?.includes("no-photos"),
  };
}

const NEED_NOTE: Record<PricingNeed, string> = {
  prices: "the real prices, with currency, period and what's included",
  photos: "a real photo of each package's moment",
  drawings: "drawings in one consistent line style",
  usage: "the unit you charge by and the price at each step",
  compare: "the real feature-by-plan values",
  many: "every service with its price and duration",
  sizes: "the price for each size",
  dates: "the real sale windows and dates",
  finance: "real finance terms (rate, deposit, total payable)",
  rival: "fees you can show for the usual way, honestly sourced",
  donate: "what each amount actually pays for",
  project: "the price range of real projects and what moves it",
  single: "the one plan and everything it includes",
};

/** The pricing section rebuilt for phones. */
export function pricingPhoneBlock(p: PricingRecipe): string {
  const m = p.mobile;
  return `### Pricing on phones (375px) — ${m.layout}
${PRICING_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Prices:** ${m.items}
- **Picture:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every pricing section on phones:** ${PRICING_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone rules every pricing section
 * follows, is one call away). */
export function pricingBlock(pd: PricingDNA): string {
  const p = pd.recipe;
  const m = p.mobile;
  return `## Pricing — ${p.name} (\`${p.id}\`, ${pricingFamilyOf(p).name})
${pd.asked ? "You asked for it." : `Why: ${pd.why.join("; ")}.`} ${p.summary}
- **Each price:** ${p.plan} Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}.
- **Phone (${m.layout}):** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. ${m.watch}
Full recipe and phone rules: \`get_pricing_catalog({ id: "${p.id}" })\`. Others: ${pd.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function pricingRecipeDoc(p: PricingRecipe, alternatives: PricingRecipe[] = []): string {
  const fam = pricingFamilyOf(p);
  return `## Pricing — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Prices carried by:** ${p.show} · **Moves:** ${p.interaction} · **Holds:** ${p.holds[0]}–${p.holds[1]} plans or prices · **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${p.head}
- **Each price:** ${p.plan}
- **Arrangement (1440px):** ${p.grid}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${pricingPhoneBlock(p)}

Rules that make any pricing section work: real numbers with currency and period (never "$XX" or a fake round price); say what's included in the buyer's words and what isn't (tax, travel, setup); at most one price marked as the pick, with the reason; the button names the plan or the thing; when the price depends on something, show how. Never three equal cards with the middle one raised, a purple gradient and twelve check marks each.${alternatives.length ? `\n\nOthers that fit (switch with \`pricing: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${pricingFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function pricingCatalog(filter?: string): string {
  const one = filter ? getPricing(filter) : undefined;
  if (one) return pricingRecipeDoc(one, PRICING_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = PRICING_FAMILIES.filter((fam) => !filter || fam.id === filter || PRICING_RECIPES.some((p) => p.family === fam.id && p.bestFor.includes(filter)));
  return `# Pricing catalog — ${PRICING_RECIPES.length} recipes in ${PRICING_FAMILIES.length} families
The pricing (plans, packages, price list, membership, tickets, fees) section tells a visitor what it costs and which one is theirs. Each recipe names what carries the prices (type, cards, a control the visitor sets, photos, drawings, a table), how they are arranged, what moves, what it needs from the client, and a phone plan. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`pricing: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${PRICING_RECIPES.filter((p) => p.family === fam.id && (!filter || filter === fam.id || p.bestFor.includes(filter)))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _Prices:_ ${p.show}. _Needs:_ ${p.needs.join(", ")}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}`;
}
