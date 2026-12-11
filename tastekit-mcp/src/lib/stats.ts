// Picks the page's stats section (numbers, key figures, impact, track record) from the stats catalog: a full recipe
// (what carries the numbers, how they are arranged, what moves, what it needs from the client, the honesty it owes,
// a phone plan), plus two alternatives from other families.

import type { HeroRecipe } from "../data/heroes.js";
import type { TestimonialRecipe } from "../data/testimonials.js";
import { STATS_FAMILIES, STATS_HONESTY_RULES, STATS_PHONE_LAYOUTS, STATS_PHONE_RULES, STATS_RECIPES, getStats, statsFamilyOf, type StatsNeed, type StatsRecipe } from "../data/stats.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface StatsDNA {
  recipe: StatsRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: StatsRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());

/** A figure in the brief: "12,000 patients", "since 1998", "99.95% uptime", "Rs 4 bn", "40 years". */
export const FIGURE_WORDS = /(?:\b(?:since|founded in|established in|est\.?) (?:18|19|20)\d\d\b|(?:rs\.?|pkr|usd|\$|£|€)\s?\d[\d,.]*\s?(?:k|m|bn|million|billion|crore|lakh)?|\b\d[\d,.]*\s?(?:\+\s?)?(?:%|percent|k\b|m\b|bn\b|million|billion|crore|lakh|years?|yrs|decades?|clients?|customers?|patients?|members?|students?|graduates?|homes?|houses|properties|projects?|buildings?|offices?|branches|clinics?|locations?|stores?|shops?|outlets?|cities|countries|meals?|children|kids|girls|boys|families|trees|users?|downloads?|installs?|reviews?|ratings?|cases?|classes|lessons|courses|sessions|weddings?|couples?|events?|attendees|speakers?|cars?|vehicles?|rides?|orders?|transactions?|transfers?|ms\b|minutes?|hours?|days?|awards?|doctors?|teachers?|coaches|volunteers?|donors?|tonnes?|tons?|litres?|km\b))/gi;
/** Words that say the brief wants numbers shown, even before it gives them. */
export const STATS_ASK = /\b(?:stats?|results for (?:clients|customers)|client results|statistics|numbers|key (?:figures|facts|numbers|metrics)|by the numbers|in numbers|impact (?:numbers|report|figures)|track record|metrics|milestones|our results|results in numbers|uptime|p99|assets under management|aum|funds? raised|money raised)\b/i;

const PHOTO_NICHES = new Set(["hotel-travel", "restaurant", "wedding", "photographer-portfolio", "fitness-gym", "beauty-skincare", "event-conference", "real-estate", "architecture-studio", "edtech", "music-artist", "health-clinic", "jewelry", "furniture-home", "automotive", "coffee-cafe", "nonprofit"]);
const DRAWN_NICHES = new Set(["kids-toys"]);
const DRAWN_WORDS = /\b(?:illustrat\w*|drawn|hand-?drawn|doodle|playful|kids?|children|cute|whimsical|icons?|pictograms?|infographic)\b/i;
const SERIES_WORDS = /\b(?:grow(?:th|n|ing)|grew|aum|arr|mrr|assets under management|year on year|yoy|over the years|every year since|trend|compound\w*|returns?)\b/i;
const CHANGE_WORDS = /\b(?:results?|case stud\w*|before and after|reduc\w*|cut|faster|slower|increase\w*|improv\w*|uplift|lift|boost\w*|from \d[\d,.]*\s?\S* to \d|doubled|tripled|\d+(?:\.\d+)?\s?[x×]\b|\d+%\s?(?:more|less|fewer|faster|higher|lower))\b/i;
const LOGO_WORDS = /\b(?:clients? (?:like|include)|trusted by|brands? (?:like|include)|worked with|logos?|our clients)\b/i;
const BENCH_WORDS = /\b(?:faster than|cheaper than|lower fees than|than (?:the )?banks?|benchmarks?|vs\.?|versus|compared (?:to|with)|latency|p99|throughput)\b/i;
const BREAK_WORDS = /\b(?:where (?:the|your) (?:money|donations?) goes|every (?:rupee|dollar|pound)|overheads?|breakdown|split)\b/i;
const GOAL_WORDS = /\b(?:raise|raising|goal|target|appeal|crowdfund\w*|fundrais\w*|campaign to)\b/i;
const MILE_WORDS = /\b(?:since (?:18|19|20)\d\d|founded|established|est\.? (?:18|19|20)\d\d|heritage|history|generations?|milestones?|legacy|\d+ years (?:old|in business|of experience|of practice|on)|decades?)\b/i;
const PLACE_WORDS = /\b(?:\d+\s(?:branches|offices|clinics|locations|cities|countries|stores|shops|outlets|campuses|showrooms|hospitals|schools|districts|villages)|branches|nationwide|across (?:pakistan|the country|\d+ cities)|chain of)\b/i;
const SPEC_WORDS = /\b(?:range|km|kwh|battery|horsepower|hp|bhp|torque|0[-–]100|top speed|specs?|specifications|sq ?ft|square (?:feet|metres?)|marla|kanal|bedrooms?|dimensions|weight|capacity)\b/i;
const LIVE_WORDS = /\b(?:uptime|status page|real[- ]?time|live (?:numbers|counter|data|feed|total)|p99|latency|requests? (?:a|per) (?:second|day)|transactions? (?:a|per) (?:second|day)|api calls)\b/i;
const RATING_WORDS = /\b(?:ratings?|rated \d|reviews?|stars?|google|app store|play store|trustpilot|tripadvisor|marham)\b/i;
const GRADE_WORDS = /\b(?:accredit\w*|certified|certification|inspection|hygiene|ncap|jci|iso \d+|pass rate|grades?|licensed|regulated by|secp|sbp|pfa)\b/i;
const SEGMENT_WORDS = /\b(?:annual report|by year|year by year|each year|per city|by city|each (?:city|branch|campus|region)|impact report|by region)\b/i;
const ONE_WORDS = /\b(?:one number|a million|meals served|trees planted|lives? (?:saved|changed)|single figure)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;

/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "ruled-row": /\b(?:key figures|track record|in numbers)\b/i,
  "hero-docked-bar": /\b(?:stats? (?:bar|band|strip) (?:under|below) the hero|trust (?:bar|strip))\b/i,
  "switch-sets": SEGMENT_WORDS,
  "one-giant-figure": /\b(?:one (?:big )?number|meals served|trees planted|a million)\b/i,
  "sentence-figures": /\b(?:editorial|in a sentence|story in numbers)\b/i,
  "statement-rows": /\b(?:aum|assets under management|annual report|audited|financials?|transparency)\b/i,
  "before-after-pairs": /\b(?:before and after|results?|case stud\w*|reduced|faster|from \d[\d,.]*\s?\S* to \d)\b/i,
  "logo-results": /\b(?:clients? (?:like|include)|trusted by|worked with)\b/i,
  "annotated-growth": /\b(?:grow(?:th|n)|grew|aum|arr|returns?|over the years)\b/i,
  "benchmark-bars": /\b(?:benchmarks?|faster than|cheaper than|latency|p99|than (?:the )?banks?)\b/i,
  "where-it-goes": /\b(?:where (?:the|your) (?:money|donations?) goes|every (?:rupee|dollar)|overheads?|breakdown)\b/i,
  "goal-progress": /\b(?:raise|raising|goal|target|appeal|crowdfund\w*)\b/i,
  "milestone-line": /\b(?:milestones?|history|timeline|journey since)\b/i,
  "since-year": /\b(?:since (?:18|19)\d\d|heritage|generations?|family[- ]run|est\.? (?:18|19)\d\d)\b/i,
  "photo-tiles": /\b(?:bento|tiles)\b/i,
  "stacked-beside-photo": /\b(?:this (?:term|season|year)|students|classes)\b/i,
  "map-counts": PLACE_WORDS,
  "pictogram-units": /\b(?:\d+ in \d+|one in (?:four|five|ten)|pictograms?|icon array)\b/i,
  "spec-strip": /\b(?:range|0[-–]100|horsepower|specs?|km)\b/i,
  "live-status": /\b(?:uptime|status page|p99|latency)\b/i,
  "ticking-total": /\b(?:live (?:counter|total)|real[- ]?time total|sent today|served today)\b/i,
  "rating-sources": /\b(?:ratings?|rated \d|reviews? on|google reviews|app store|play store|tripadvisor)\b/i,
  "graded-card": GRADE_WORDS,
};

/** The stats recipe the brief asks for by id, family id or name ("stats: ruled numerals", "ruled-row"). */
export function askedStats(text: string): StatsRecipe | undefined {
  const t = text.toLowerCase();
  const byId = STATS_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = STATS_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = STATS_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  return fam ? STATS_RECIPES.find((r) => r.family === fam.id) : undefined;
}

/** How many figures the brief states ("12,000 patients since 2009" is two). */
export function briefFigures(text: string): string[] {
  return [...new Set((text.match(FIGURE_WORDS) ?? []).map((x) => x.trim().toLowerCase()))];
}

export interface StatsContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  /** what the brand can honestly supply */
  has: Partial<Record<StatsNeed, boolean>>;
  /** needs the brief states in its own words (the rest are only implied by the niche, and count for less) */
  said?: Partial<Record<StatsNeed, boolean>>;
  dark?: boolean;
  /** no motion at all on this page */
  still?: boolean;
  hero?: HeroRecipe;
  testimonials?: TestimonialRecipe;
  /** the brief's own words, for recipe hints */
  text?: string;
}

/** How much each need is worth when present and costs when missing (a fundraising bar for a dentist is far worse than a missing photo). */
const NEED_COST: Record<StatsNeed, [number, number]> = {
  numbers: [0, 0],
  series: [2, -4],
  change: [2.5, -4],
  logos: [1.5, -3],
  benchmark: [3, -5],
  breakdown: [3, -5],
  goal: [5, -9],
  milestones: [2, -3.5],
  places: [2.5, -4],
  photos: [0.8, -2],
  drawings: [1, -2.5],
  specs: [3, -5],
  live: [3, -6],
  ratings: [2.5, -4],
  grades: [3, -5],
  segments: [2.5, -3],
  one: [1.5, -1.5],
};
const NEED_WHY: Partial<Record<StatsNeed, string>> = {
  series: "there's a trend worth drawing",
  change: "the numbers are results, a before and an after",
  logos: "named clients can stand behind their numbers",
  benchmark: "the pitch is a comparison with the usual way",
  breakdown: "people want to know where the money goes",
  goal: "there's a goal to reach",
  milestones: "the numbers are a history",
  places: "it's about how many places, and where",
  photos: "each number has something worth photographing",
  drawings: "the brief invites drawings",
  specs: "the product is judged by its specs",
  live: "the numbers can be read live from the product",
  ratings: "reviews on public platforms are the proof",
  grades: "outside bodies grade the business",
  segments: "the figures come in sets (by year or by place)",
  one: "one number says it all",
};

export function scoreStats(p: StatsRecipe, o: StatsContext): { score: number; why: string[] } {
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
  if (o.text && HINTS[p.id]?.test(o.text)) { s += 3; why.push("the brief points at it"); }
  if (o.still && (p.interaction === "scroll" || p.interaction === "count")) s -= 0.5;
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.6 : 0;
  // Don't say the same thing twice on one page.
  if (o.hero) {
    const heroHasNumbers = /\bnumbers?|stats?\b/i.test(`${o.hero.id} ${o.hero.family} ${o.hero.summary}`);
    if (heroHasNumbers && (p.id === "hero-docked-bar" || p.id === "spec-strip")) s -= 6;
  }
  if (o.testimonials) {
    const t = o.testimonials.id;
    if (t === "rating-summary" && p.id === "rating-sources") s -= 5;
    if ((t === "result-cards" || t === "before-after-readouts") && (p.id === "before-after-pairs" || p.id === "logo-results")) s -= 3;
    if (t === "logo-tabs-panel" && p.id === "logo-results") s -= 3;
  }
  return { score: s, why };
}

export function statsContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; still?: boolean; hero?: HeroRecipe; testimonials?: TestimonialRecipe }): StatsContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.stats].filter(Boolean).join(" ");
  const n = opts.nicheId;
  const is = (...ids: string[]) => !!n && ids.includes(n);
  const figures = briefFigures(text);
  const said: Partial<Record<StatsNeed, boolean>> = {
    numbers: true,
    series: SERIES_WORDS.test(text),
    change: CHANGE_WORDS.test(text),
    logos: LOGO_WORDS.test(text),
    benchmark: BENCH_WORDS.test(text),
    breakdown: BREAK_WORDS.test(text),
    goal: GOAL_WORDS.test(text),
    milestones: MILE_WORDS.test(text),
    places: PLACE_WORDS.test(text),
    photos: /\bphotos?\b/i.test(text),
    drawings: DRAWN_WORDS.test(text),
    specs: SPEC_WORDS.test(text),
    live: LIVE_WORDS.test(text),
    ratings: RATING_WORDS.test(text),
    grades: GRADE_WORDS.test(text),
    segments: SEGMENT_WORDS.test(text),
    one: ONE_WORDS.test(text) || figures.length === 1,
  };
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, still: opts.still, hero: opts.hero, testimonials: opts.testimonials,
    has: {
      ...said,
      series: said.series || is("fintech", "saas"),
      change: said.change || is("creative-agency", "designer-portfolio", "saas"),
      logos: said.logos || is("creative-agency", "saas", "developer-tool"),
      benchmark: said.benchmark || is("developer-tool"),
      breakdown: said.breakdown || is("nonprofit"),
      milestones: said.milestones || is("law-consulting", "jewelry", "restaurant"),
      photos: said.photos || is(...PHOTO_NICHES),
      drawings: said.drawings || is(...DRAWN_NICHES),
      specs: said.specs || is("automotive"),
      live: said.live || is("developer-tool"),
      ratings: said.ratings || is("restaurant", "hotel-travel", "beauty-skincare"),
    },
    said,
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    text,
  };
}

/** Picks the stats recipe. */
export function pickStats(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; still?: boolean; hero?: HeroRecipe; testimonials?: TestimonialRecipe; rand: () => number; exclude?: (p: StatsRecipe) => boolean }): StatsDNA {
  const b = opts.brief;
  const ctx = statsContext(b, opts);
  const scored = enforceExclusions(STATS_RECIPES.map((p) => ({ p, ...scoreStats(p, ctx) })).map((x) => (opts.exclude?.(x.p) ? { ...x, score: -Infinity } : x)), (x) => x.p.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const asked = b.stats ? askedStats(b.stats) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.p.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: StatsRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). */
export function statsAsPattern(p: StatsRecipe): SectionPattern & { images: number } {
  return {
    id: p.id,
    name: `${p.name} (${statsFamilyOf(p).name})`,
    description: "Built from the **Stats** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: p.images,
    photoCarried: !!p.excludeWhen?.includes("no-photos"),
  };
}

const NEED_NOTE: Record<StatsNeed, string> = {
  numbers: "the real figures, each with unit, period and source",
  series: "the figure at regular dates (at least 4 points)",
  change: "a before and an after for each result, measured the same way",
  logos: "client names and logos they agreed to show, with their numbers",
  benchmark: "a comparison you can name the method of",
  breakdown: "an audited split of the whole",
  goal: "the goal, the live total and the end date",
  milestones: "the years and a count for each",
  places: "every place with its count",
  photos: "real photos of what the numbers count",
  drawings: "drawings in one consistent line style",
  specs: "the specs with their test or standard",
  live: "a live source (status page, API) with a timestamp",
  ratings: "the platforms' scores, review counts and the date read",
  grades: "current grades with the issuer, date and a link",
  segments: "the same figures for each year or place",
  one: "the one figure that says it all",
};

/** The stats section rebuilt for phones. */
export function statsPhoneBlock(p: StatsRecipe): string {
  const m = p.mobile;
  return `### Stats on phones (375px) — ${m.layout}
${STATS_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Figures:** ${m.items}
- **Picture:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every stats section on phones:** ${STATS_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone and honesty rules every stats
 * section follows, is one call away). */
export function statsBlock(sd: StatsDNA): string {
  const p = sd.recipe;
  const m = p.mobile;
  return `## Stats — ${p.name} (\`${p.id}\`, ${statsFamilyOf(p).name})
${sd.asked ? "You asked for it." : `Why: ${sd.why.join("; ")}.`} ${p.summary}
- **Each figure:** ${p.figure} **Honest:** ${p.honesty} Unit and period on every figure; no '10K+' habit. **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}; none to give, drop the section.
- **Phone (${m.layout}):** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. ${m.watch}
Full recipe: \`get_stats_catalog({ id: "${p.id}" })\`. Others: ${sd.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function statsRecipeDoc(p: StatsRecipe, alternatives: StatsRecipe[] = []): string {
  const fam = statsFamilyOf(p);
  return `## Stats — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Numbers carried by:** ${p.show} · **Moves:** ${p.interaction} · **Holds:** ${p.holds[0] === p.holds[1] ? p.holds[0] : `${p.holds[0]}–${p.holds[1]}`} figure${p.holds[1] > 1 ? "s" : ""} · **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${p.head}
- **Each figure:** ${p.figure}
- **Arrangement (1440px):** ${p.grid}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **Honesty:** ${p.honesty}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${statsPhoneBlock(p)}

- **Every stats section stays honest:** ${STATS_HONESTY_RULES.join(" ")}

Never four icon cards of '10K+ Happy Customers', '99% Satisfaction', '24/7 Support', '50+ Countries' counting up from zero with no source.${alternatives.length ? `\n\nOthers that fit (switch with \`stats: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${statsFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function statsCatalog(filter?: string): string {
  const one = filter ? getStats(filter) : undefined;
  if (one) return statsRecipeDoc(one, STATS_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = STATS_FAMILIES.filter((fam) => !filter || fam.id === filter || STATS_RECIPES.some((p) => p.family === fam.id && p.bestFor.includes(filter)));
  return `# Stats catalog — ${STATS_RECIPES.length} recipes in ${STATS_FAMILIES.length} families
The stats (numbers, key figures, impact, metrics, track record) section proves something with a count. Each recipe names what carries the numbers (type, cards, a chart, photos, a drawing, a table, the product's own UI), how they are arranged, what moves, what it needs from the client, the honesty it owes, and a phone plan. Only build one when the client has figures it can stand behind. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`stats: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${STATS_RECIPES.filter((p) => p.family === fam.id && (!filter || filter === fam.id || p.bestFor.includes(filter)))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _Numbers:_ ${p.show}. _Needs:_ ${p.needs.join(", ")}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}

## Honest numbers, every recipe
${STATS_HONESTY_RULES.map((r) => `- ${r}`).join("\n")}`;
}
