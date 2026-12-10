// Picks the page's work section (portfolio, selected work, case studies, gallery, listings, collection, dishes,
// before and after) from the work catalog: a full recipe (what carries the work, how each item is shown, what it
// needs from the client, a phone plan), plus two alternatives from other families. It reads what the business has
// to show (case studies with outcomes, a photo archive, products, listings, dishes, before-and-afters, films), how
// many items, whether they fall into categories, and the niche; it never offers a recipe for a kind of work the
// brief doesn't have (no listings grid for a studio, no before-and-after without the person's consent asked for).

import { WORK_FAMILIES, WORK_HONESTY_RULES, WORK_PHONE_LAYOUTS, WORK_PHONE_RULES, WORK_RECIPES, getWork, workFamilyOf, type WorkKind, type WorkNeed, type WorkRecipe } from "../data/work.js";
import { type Brief } from "./brief-utils.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface WorkDNA {
  recipe: WorkRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: WorkRecipe[];
  /** what the business has to show, as far as the brief and the niche say */
  kind: WorkKind;
  /** the brief (or the niche) says real photos of the work exist */
  photos: boolean;
  /** how many items the brief says there are, if it says */
  count?: number;
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());

/** Words that say the brief wants a work / gallery section. */
export const WORK_ASK = /\b(?:portfolio|our work|selected work|recent work|past work|case stud(?:y|ies)|customer stories|success stories|(?:past|recent|completed|our) projects|projects? (?:gallery|page|section|index|archive)|gallery|photo gallery|lookbook|showreel|reels|before (?:and|&|\/) afters?|before-and-afters?|results gallery|transformations|listings|homes for (?:sale|rent)|properties for (?:sale|rent)|cars for sale|inventory|shop the (?:collection|range)|new collection|signature dishes|our dishes|dish(?:es)? gallery|menu photos|map of (?:our |the )?projects|projects? map|where we (?:work|build))\b/i;
/** The brief says no work section (or there is nothing to show yet). */
export const WORK_NO = /\b(?:no (?:portfolio|gallery|work section|case stud(?:y|ies)|projects (?:to show|yet))(?: (?:section|page|yet))?|without (?:a |the )?(?:portfolio|gallery|work section)|skip (?:the )?(?:portfolio|gallery|work section)|drop (?:the )?(?:portfolio|gallery|work section)|nothing to show yet)\b/i;

const KIND_WORDS: Record<WorkKind, RegExp> = {
  beforeAfter: /\b(?:before (?:and|&|\/) afters?|before-and-afters?|transformations?|smile makeovers?|makeovers?|results gallery|renovations?|refits?|remodel\w*)\b/i,
  videos: /\b(?:showreel|reels?|films?|music videos?|videos?|wedding films?|documentar\w+)\b/i,
  dishes: /\b(?:dish(?:es)?|plates|food photos|menu photos|signature (?:dish|plate)\w*|our food)\b/i,
  listings: /\b(?:listings?|homes for (?:sale|rent)|propert(?:y|ies) for|plots?|apartments? for|flats? for|villas? for|for sale|for rent|inventory|cars for sale|used cars|pre-?owned|rooms? (?:and|&) suites)\b/i,
  products: /\b(?:online (?:store|shop)|web ?shop|e-?commerce|shop (?:online|the|our|now)|(?:new|spring|summer|winter|lawn|bridal) collections?|the collection|products|sell(?:s|ing)? (?:online|our)|catalog(?:ue)?|lawn|unstitched|ready to wear|bestsellers?|order online)\b/i,
  photos: /\b(?:photograph\w*|photo archive|weddings?|shoots?|galler(?:y|ies)|series|albums?|lookbook)\b/i,
  cases: /\b(?:case stud(?:y|ies)|customer stories|success stories|clients?|projects?|portfolio|brands we|buildings|commissions?)\b/i,
};
/** What each niche usually has to show when the brief doesn't say. */
const NICHE_KIND: Record<string, WorkKind> = {
  "creative-agency": "cases", "architecture-studio": "cases", "designer-portfolio": "cases", saas: "cases", fintech: "cases", "ai-product": "cases", "developer-tool": "cases", "law-consulting": "cases", edtech: "cases", nonprofit: "cases",
  "photographer-portfolio": "photos", wedding: "photos", "hotel-travel": "photos", "event-conference": "photos", "fitness-gym": "photos", "health-clinic": "photos",
  "music-artist": "videos",
  "fashion-ecommerce": "products", jewelry: "products", "furniture-home": "products", "kids-toys": "products", "beauty-skincare": "products", "coffee-cafe": "products",
  "real-estate": "listings", automotive: "listings",
  restaurant: "dishes",
};
/** Niches whose work is usually not photographed (logos, documents, screens): photo recipes only when the brief says so. */
const NO_PHOTO_NICHES = new Set(["law-consulting", "saas", "fintech", "ai-product", "developer-tool"]);
const PHOTO_WORDS = /\b(?:photos?|photograph\w*|pictures|images|shots|screenshots|renders?|imagery|we have (?:photos|pictures))\b/i;
const NO_PHOTO_WORDS = /\b(?:no (?:photos?|pictures|images|photography)|without (?:photos?|pictures|images)|don'?t have (?:any )?(?:photos?|pictures))\b/i;
const OUTCOME_WORDS = /(?:\d\s?%|\b(?:increase\w*|grew|growth|results?|roi|saved|cut (?:costs?|time)|from \d[\d,.]* to \d|\d+x faster|outcomes?|measured)\b)/i;
const CLIENT_WORDS = /\b(?:clients? (?:include|like|such as)|worked with|work(?:ed)? for|logos?|brands like|customer stories|customers include|trusted by)\b/i;
const CATEGORY_WORDS = /\b(?:categor\w+|residential|commercial|interiors?|hospitality|branding|packaging|web(?:sites?)?|filter\w*|unstitched|ready to wear|courses|kitchens?|bathrooms?|treatments|disciplines|typolog\w+|sectors?|types of)\b/i;
const YEAR_WORDS = /\b(?:since (?:19|20)\d\d|\d+ years|archive|founded in (?:19|20)\d\d|(?:19|20)\d\d\s*[-–]\s*(?:19|20)\d\d)\b/i;
const PRICE_WORDS = /(?:\b(?:rs\.?|pkr|prices?|crore|lakh|aed|usd)\b|[$£€]\s?\d)/i;
const SPEC_WORDS = /\b(?:beds?|bedrooms?|baths?|kanal|marla|sq ?ft|square feet|m²|sqm|mileage|km driven|model year|bhk)\b/i;
const CONSENT_WORDS = /\b(?:consent\w*|permission|agreed to (?:be )?(?:shown|share))\b/i;
const LOCATION_WORDS = /\b(?:map|across (?:pakistan|the country|\d+ (?:cities|districts|countries))|\d+ (?:cities|districts|countries)|cities|districts|where we (?:work|build)|sites in)\b/i;
const DRAWING_WORDS = /\b(?:drawings?|plans|sections|elevations|cad|blueprints?)\b/i;
const SERIES_WORDS = /\b(?:series|albums?|discography|editions|stories|trips|weddings|collections of|sets? of photos)\b/i;
const MANY_WORDS = /\b(?:archive|hundreds of|every project|all (?:our|of our) projects|since 19\d\d)\b/i;
const STAGE_WORDS = /\b(?:stages|progress (?:photos|updates)|from site|under construction|build diary|week by week|phases?|from slab|site to handover)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;

/** How many items the brief says there are ("40 projects", "120+ homes", "64 products"), if it says. */
export function workCount(text: string): number | undefined {
  const m = text.match(/\b(\d{1,4})\+?\s*(?:completed |built |past |selected )?(?:projects|homes|houses|properties|listings|products|designs|dishes|weddings|case studies|cases|clients|films|buildings|cars|pieces|items|shoots|brands)\b/i);
  return m ? +m[1] : undefined;
}

/** What the business has to show: the brief's own words first, then the niche. A gallery slot that the brief says
 * nothing about shows photographs (a café's gallery is the room and the cups, not its shop). */
export function workKind(text: string, nicheId?: string, slot?: string): WorkKind {
  const order: WorkKind[] = ["beforeAfter", "listings", "dishes", "videos", "products", "photos", "cases"];
  const said = order.filter((k) => KIND_WORDS[k].test(text));
  const niche = nicheId ? NICHE_KIND[nicheId] : undefined;
  // A clear signal in the brief wins; "projects" or "gallery" alone defer to the niche (an architect's projects are cases).
  const strong = said.find((k) => !["photos", "cases", "products"].includes(k));
  if (strong) return strong;
  if (niche && said.includes(niche)) return niche;
  const kind = niche ?? said[0] ?? "cases";
  return slot === "gallery" && (kind === "products" || kind === "listings") && !said.includes(kind) ? "photos" : kind;
}

/** The page slot that carries the work: the niche's showcase (a studio's work index, a photographer's gallery, a
 * shop's product grid), chosen by what there is to show. A product grid only carries products or listings. */
export function workSlot(order: string[], kind: WorkKind): string | undefined {
  const pref = kind === "products" || kind === "listings" ? ["product-grid", "gallery", "work-index"] : kind === "cases" || kind === "videos" ? ["work-index", "gallery"] : ["gallery", "work-index"];
  return pref.find((s) => order.includes(s));
}

/** The slot a work section is added as when the niche has none and the brief asks for one. */
export const workSlotFor = (kind: WorkKind) => (kind === "products" || kind === "listings" ? "product-grid" : kind === "cases" ? "work-index" : "gallery");

/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "index-hover-preview": /\b(?:index|list of projects|project list|hover preview)\b/i,
  "archive-table": /\b(?:archive|every project|table of projects|notable matters)\b/i,
  "logo-wall-cases": /\b(?:logos?|customer stories|clients include|trusted by)\b/i,
  "outcome-cards": OUTCOME_WORDS,
  "fullbleed-stack": /\b(?:full[- ]?screen|full[- ]bleed|immersive|one at a time)\b/i,
  "feature-plus-list": /\b(?:featured (?:case|project)|latest (?:case|project|work))\b/i,
  "filter-grid": /\b(?:filter\w*|by category|categories)\b/i,
  "masonry-gallery": /\b(?:masonry|photo wall|gallery of (?:the )?(?:space|venue|gym|studio))\b/i,
  "bento-mixed": /\b(?:bento|mixed sizes?)\b/i,
  "series-covers": SERIES_WORDS,
  "horizontal-strip": /\b(?:horizontal(?:ly)?|sideways|carousel|slider of projects)\b/i,
  "filmstrip-viewer": /\b(?:room gallery|photo viewer|lightbox|thumbnails)\b/i,
  "reel-grid": /\b(?:showreel|reels?|films?|videos?)\b/i,
  "property-listings": /\b(?:listings?|for sale|for rent|inventory)\b/i,
  "product-collection": /\b(?:store|shop|collection|new in|shop all|quick add)\b/i,
  "lookbook-shop": /\b(?:lookbook|shop the look|editorial)\b/i,
  "before-after-slider": /\b(?:slider|before (?:and|&|\/) after)\b/i,
  "results-pairs": /\b(?:results gallery|results|cases like (?:yours|mine))\b/i,
  "renovation-progress": STAGE_WORDS,
  "dish-gallery": /\b(?:menu photos|dish(?:es)? gallery|by course)\b/i,
  "signature-dishes": /\b(?:signature|known for|famous for)\b/i,
  "project-map": LOCATION_WORDS,
  "drawing-sheet": DRAWING_WORDS,
};

/** The work recipe the brief asks for by id, family id or name ("work: archive-table", "a masonry wall of photographs"). */
export function askedWork(text: string): WorkRecipe | undefined {
  const t = text.toLowerCase();
  const byId = WORK_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = WORK_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = WORK_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  return fam ? WORK_RECIPES.find((r) => r.family === fam.id) : undefined;
}

export interface WorkContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  kind: WorkKind;
  /** what the brand can honestly supply */
  has: Partial<Record<WorkNeed, boolean>>;
  /** needs the brief states in its own words (the rest are only implied by the niche or the kind, and count for less) */
  said?: Partial<Record<WorkNeed, boolean>>;
  photos: boolean;
  count?: number;
  dark?: boolean;
  /** the brief's own words, for recipe hints */
  text?: string;
}

/** How much each need is worth when present and costs when missing (a map with no locations is far worse than a missing year). */
const NEED_COST: Record<WorkNeed, [number, number]> = {
  items: [0, 0],
  photos: [1, -10],
  outcomes: [4, -5],
  clients: [3, -6],
  categories: [3, -5],
  years: [1.5, -2],
  prices: [2, -6],
  specs: [2, -4],
  consent: [1, -2],
  video: [5, -12],
  locations: [6, -12],
  drawings: [5, -8],
  series: [4, -6],
  many: [3, -6],
  stages: [6, -12],
};
const NEED_WHY: Partial<Record<WorkNeed, string>> = {
  outcomes: "there are measured results to lead with",
  clients: "named clients lend weight",
  categories: "the work falls into categories people filter by",
  years: "the years show the track record",
  prices: "each item has a price",
  specs: "people choose by the facts",
  video: "there are real films",
  locations: "the projects are spread across places",
  drawings: "there are drawings to show",
  series: "the work comes in series",
  many: "there is a lot of work to index",
  stages: "the build can be told in stages",
};

const OUTCOME_NICHES = new Set(["creative-agency", "saas", "fintech", "ai-product", "developer-tool"]);
const CLIENT_NICHES = new Set(["creative-agency", "saas", "fintech", "ai-product", "developer-tool"]);
const YEAR_NICHES = new Set(["architecture-studio", "law-consulting", "designer-portfolio"]);
const DRAWING_NICHES = new Set(["architecture-studio"]);
const SERIES_NICHES = new Set(["wedding", "photographer-portfolio", "music-artist"]);
const VIDEO_NICHES = new Set(["music-artist"]);

export function scoreWork(p: WorkRecipe, o: WorkContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  // Never a recipe for a kind of work the business doesn't have.
  if (!p.kinds.includes(o.kind)) s -= 14;
  else if (p.kinds[0] === o.kind) s += 1.5;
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
  // No photos of the work: only the recipes that stand on words, logos or tables.
  if (!o.photos && !p.needs.includes("photos")) { s += 3; why.push("works without photos of the work"); }
  if (o.count !== undefined && (o.count < p.holds[0] || o.count > p.holds[1])) s -= 4;
  if (o.text && HINTS[p.id]?.test(o.text)) { s += 3; why.push("the brief points at it"); }
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.6 : 0;
  return { score: s, why };
}

export function workContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; slot?: string }): WorkContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.audience, b.work].filter(Boolean).join(" ");
  const n = opts.nicheId;
  const is = (set: Set<string>) => !!n && set.has(n);
  const kind = workKind(text, n, opts.slot);
  const count = workCount(text);
  const photos = !NO_PHOTO_WORDS.test(text) && (!is(NO_PHOTO_NICHES) || PHOTO_WORDS.test(text) || kind !== "cases");
  const said: Partial<Record<WorkNeed, boolean>> = {
    items: true,
    photos: photos && PHOTO_WORDS.test(text),
    outcomes: OUTCOME_WORDS.test(text),
    clients: CLIENT_WORDS.test(text),
    categories: CATEGORY_WORDS.test(text) || (count ?? 0) >= 15,
    years: YEAR_WORDS.test(text),
    prices: PRICE_WORDS.test(text),
    specs: SPEC_WORDS.test(text),
    consent: CONSENT_WORDS.test(text),
    video: KIND_WORDS.videos.test(text),
    locations: LOCATION_WORDS.test(text),
    drawings: DRAWING_WORDS.test(text),
    series: SERIES_WORDS.test(text),
    many: MANY_WORDS.test(text) || (count ?? 0) >= 15,
    stages: STAGE_WORDS.test(text),
  };
  const sells = kind === "products" || kind === "listings" || kind === "dishes";
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, kind, photos, count,
    has: {
      ...said,
      photos,
      outcomes: said.outcomes || (kind === "cases" && is(OUTCOME_NICHES)),
      clients: said.clients || (kind === "cases" && is(CLIENT_NICHES)),
      categories: said.categories || kind === "products" || kind === "dishes",
      years: said.years || is(YEAR_NICHES),
      prices: said.prices || sells,
      specs: said.specs || kind === "listings",
      // Before-and-after recipes carry the consent rule; the block asks for the consent when the brief doesn't mention it.
      consent: said.consent || kind === "beforeAfter",
      video: said.video || is(VIDEO_NICHES),
      drawings: said.drawings || is(DRAWING_NICHES),
      series: said.series || is(SERIES_NICHES),
    },
    said,
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    text,
  };
}

/** Picks the work recipe. */
export function pickWork(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; slot?: string; rand: () => number }): WorkDNA {
  const b = opts.brief;
  const ctx = workContext(b, opts);
  const scored = WORK_RECIPES.map((p) => ({ p, ...scoreWork(p, ctx) }));
  const asked = b.work ? askedWork(b.work) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.p.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: WorkRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives, kind: ctx.kind, photos: ctx.photos, count: ctx.count };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it): one tile per real item. */
export function workAsPattern(w: WorkDNA): SectionPattern & { images: number } {
  const p = w.recipe;
  return {
    id: p.id,
    name: `${p.name} (${workFamilyOf(p).name})`,
    description: "Built from the **Work** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: w.photos ? Math.min(p.images, w.count ?? p.images) : 0,
  };
}

const NEED_NOTE: Record<WorkNeed, string> = {
  items: "the real projects, products, listings or dishes",
  photos: "real photos of each, one ratio and light",
  outcomes: "each case's measured result with period and source",
  clients: "client names and logos they agreed to show",
  categories: "the real categories, three items or more each",
  years: "the year of each item",
  prices: "real prices with currency",
  specs: "the facts people choose by (area, beds, size)",
  consent: "written consent for every before and after",
  video: "the films, with posters and captions",
  locations: "where each project is (area, not address)",
  drawings: "plans or sections the client can share",
  series: "the work grouped into real series with dates",
  many: "the full list of work",
  stages: "dated photos of each stage",
};

/** The one honesty line the spec carries for each kind of work. */
const KIND_HONEST: Record<WorkKind, string> = {
  cases: "real projects only, named with permission; outcomes are the client's figures; renders labelled.",
  photos: "only their own photographs; people shown with permission; no stock.",
  products: "real products, prices and stock; no stock packshots.",
  listings: "current listings, real price, unit and status; sold marked.",
  dishes: "their own plates in their own light, real prices; never stock food.",
  beforeAfter: "written consent, same light, angle and crop, no retouching, the time between, 'Results vary'.",
  videos: "their own films, credited; posters and captions, no autoplay on phones.",
};

/** The work section rebuilt for phones. */
export function workPhoneBlock(p: WorkRecipe): string {
  const m = p.mobile;
  return `### Work on phones (375px) — ${m.layout}
${WORK_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Items:** ${m.items}
- **Picture:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every work section on phones:** ${WORK_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone and honesty rules every work
 * section follows, is one call away). */
export function workBlock(w: WorkDNA): string {
  const p = w.recipe;
  const m = p.mobile;
  return `## Work — ${p.name} (\`${p.id}\`, ${workFamilyOf(p).name})
${w.asked ? "You asked for it." : `Why: ${w.why[0]}.`} ${p.summary}
- **Honest:** ${KIND_HONEST[w.kind]} **Needs:** ${p.needs.filter((n) => n !== "items").map((n) => NEED_NOTE[n]).join("; ") || NEED_NOTE.items}.
- **Phone (${m.layout}):** ${m.order.join(" → ")}; never sideways page scroll.
Full recipe: \`get_work_catalog({ id: "${p.id}" })\`. Others: ${w.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function workRecipeDoc(p: WorkRecipe, alternatives: WorkRecipe[] = []): string {
  const fam = workFamilyOf(p);
  return `## Work — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Work carried by:** ${p.show} · **The visitor:** ${p.interaction} · **Shows:** ${p.kinds.join(", ")} · **Holds:** ${p.holds[0]}–${p.holds[1]} items · **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${p.head}
- **Each item:** ${p.item}
- **Arrangement (1440px):** ${p.grid}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **The work, honestly:** ${p.honesty}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${workPhoneBlock(p)}

- **Every work section stays honest and works for everyone:** ${WORK_HONESTY_RULES.join(" ")}

Never a 3×2 grid of identical rounded cards with stock photos and 'View project', a carousel that hides five of six items, a masonry wall that scrolls the page sideways on a phone, or a before-and-after without consent.${alternatives.length ? `\n\nOthers that fit (switch with \`work: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${workFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function workCatalog(filter?: string): string {
  const one = filter ? getWork(filter) : undefined;
  if (one) return workRecipeDoc(one, WORK_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const kindFilter = (p: WorkRecipe) => p.kinds.includes(filter as WorkKind);
  const fams = WORK_FAMILIES.filter((fam) => !filter || fam.id === filter || WORK_RECIPES.some((p) => p.family === fam.id && (p.bestFor.includes(filter) || kindFilter(p))));
  return `# Work catalog — ${WORK_RECIPES.length} recipes in ${WORK_FAMILIES.length} families
The work (portfolio, selected work, case studies, gallery, listings, collection, dishes, before and after) section shows what the business has actually made, sold, built or served. Each recipe names what carries the work (a list, cards, a grid, a strip, listings, a comparison, a map, logos), how each item is shown, what kind of work it can show, what it needs from the client, and a phone plan. Pick by what there is to show and how much of it: a few deep cases, an archive, a photographer's series, a shop's collection, homes with their facts, dishes with prices, consented before-and-afters, films. Pass an id for the full recipe, a family id, a niche id or a kind (cases, photos, products, listings, dishes, beforeAfter, videos) to filter. Use one with \`work: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${WORK_RECIPES.filter((p) => p.family === fam.id && (!filter || filter === fam.id || p.bestFor.includes(filter) || kindFilter(p)))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _Carried by:_ ${p.show}. _Shows:_ ${p.kinds.join(", ")}. _Needs:_ ${p.needs.join(", ")}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}

## The real work, honestly shown
${WORK_HONESTY_RULES.map((r) => `- ${r}`).join("\n")}`;
}
