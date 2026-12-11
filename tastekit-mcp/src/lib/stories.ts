// Picks the page's motion story (a scroll-driven product story section) from the stories catalog, or none. A story is
// offered only when the brief has a product, dish or place worth staging AND either the user asked for one ("scroll
// animation", "3D", "product story", "360", "configurator", "house tour", "ingredients falling into a bowl") or the
// niche is one where real sites tell the product's story with scroll (food and drink, beauty, fashion, jewellery,
// furniture, cars, villas and hotels) at an expressive or cinematic motion level. It never stages nothing: a SaaS, a
// clinic or a law firm gets none unless it asks and names a physical thing to show. A subtle brief that asks gets the
// recipe's gentle version (no long pin); "no scroll animation" or motion "none" drops it.

import { getStory, STORY_ASSET_RULES, STORY_CODE, STORY_FAMILIES, STORY_PHONE_LAYOUTS, STORY_PHONE_RULES, STORY_RECIPES, STORY_RULES, storyFamilyOf, type StoryLevel, type StoryObject, type StoryRecipe } from "../data/stories.js";
import { type Brief, motionLevel, type MotionLevel } from "./brief-utils.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface StoryDNA {
  recipe: StoryRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  /** true when the brief asked for a scroll story at all (words or the story field) */
  wanted: boolean;
  why: string[];
  alternatives: StoryRecipe[];
  /** what the story stages */
  object: StoryObject;
  /** build the recipe's gentle version (subtle brief, or 'no scroll-jacking') */
  gentle: boolean;
  /** pins the screen on this page (the recipe pins and it is not the gentle version) */
  pins: boolean;
}

/** Words that ask for a scroll story. */
export const STORY_ASK = /\b(?:scroll(?:[- ]?(?:driven|triggered|based))? (?:animations?|stor(?:y|ies)|effects?|experience)|scroll ?telling|scrollytelling|(?:product|motion|brand) stor(?:y|ies) (?:section|on scroll|website|page)|motion stor(?:y|ies)|3d (?:product|bottle|can|model|scroll|animation|landing|website|effect)|360(?:°|-degree| degree)? ?(?:view|spin|turn|rotation|product)|turntable|exploded (?:view|diagram)|configurator|build (?:your|my) (?:own )?(?:car|bike|sofa)|(?:image|frame) sequence|video scrub\w*|scrub(?:bed|bing)? (?:video|film)|ingredients? (?:fall\w*|drop\w*|float\w*)|(?:falls?|falling|drops?|dropping) into (?:a|the) bowl|layers? (?:build\w*|stack\w*|assembl\w*)|(?:house|villa|home|room|cabin|hotel|property) tour|walk ?through (?:the )?(?:rooms|house|villa|home)|colou?rway (?:slider|selector|switch)|flavou?r (?:slider|carousel|switch\w*)|unboxing|like a product story)\b/i;
/** The brief says no scroll story. */
export const STORY_NO = /\b(?:no (?:scroll (?:animations?|effects?|story|stories)|motion story|product story|3d|fancy (?:animations?|scroll\w*)|story section)|without (?:any )?scroll (?:animations?|effects?))\b/i;
/** The brief allows a story but no long pin. */
const NO_PIN = /\b(?:no (?:scroll ?-?jack\w*|pinn?(?:ed|ing)|sticky sections?)|don'?t (?:hijack|pin))\b/i;

const OBJECT_RX: Record<StoryObject, RegExp> = {
  food: /\b(?:bak(?:ery|eries|ed goods)|patisserie|croissants?|pastr(?:y|ies)|cakes?|cookies?|bread|sourdough|donuts?|doughnuts?|burgers?|sandwich(?:es)?|shawarma|pizzas?|ice ?cream|gelato|desserts?|chocolates?|granola|cereal|snacks?|poke|salad bowls?|parfaits?|biryani|kebabs?|dumplings|noodles|honey|jams?)\b/i,
  drink: /\b(?:coffee|cold brew|espresso|lattes?|tea|chai|matcha|juices?|smoothies?|kombucha|sodas?|(?:drink|soda|aluminium|aluminum) cans?|cans of|energy drinks?|drinks?|beverages?|lemonade|sparkling|fizzy|cans|milkshakes?|mocktails?|water bottles?)\b/i,
  beauty: /\b(?:perfumes?|fragrances?|attars?|oud|colognes?|serums?|skin ?care|lipsticks?|cosmetics|make-?up|face creams?|moisturi[sz]ers?|lotions?|candles?|soaps?|nail polish|body wash|shampoos?|beauty products?)\b/i,
  shoe: /\b(?:sneakers?|shoes?|trainers|footwear|boots|sandals|kicks)\b/i,
  wearable: /\b(?:watches|watch (?:brand|store|shop|maker)|wrist ?watch\w*|jewel(?:le)?ry|rings|necklaces?|bracelets?|earrings|handbags?|backpacks?|sunglasses|eyewear|leather (?:bags?|goods|jackets?)|jackets?|wallets?)\b/i,
  gadget: /\b(?:headphones|earbuds|speakers?|gadgets?|smart ?(?:watch|ring|glasses|home)|keyboards?|cameras?|drones?|laptops?|phone cases?|chargers?|power banks?|consoles?|e-?bikes?|hardware (?:product|device|startup))\b/i,
  vehicle: /\b(?:cars?|suvs?|evs?|electric (?:vehicles?|cars?)|sedans?|hatchbacks?|motor ?(?:bikes?|cycles?)|scooters?|pick-?ups?)\b/i,
  space: /\b(?:villas?|penthouses?|cabins?|chalets?|farm ?houses?|resorts?|hotels?|lodges?|guest ?houses?|residences|show ?homes?|model homes?|townhouses?|bungalows?|apartment (?:project|tower|building)s?|retreats?)\b/i,
  furniture: /\b(?:furniture|sofas?|armchairs?|chairs?|dining tables?|coffee tables?|lamps?|lighting|beds?|kitchen (?:design|cabinets)|wardrobes?|rugs?)\b/i,
};
/** What a niche stages when the brief asks for a story but names no product. */
const NICHE_OBJECT: Record<string, StoryObject> = {
  restaurant: "food", "coffee-cafe": "drink", "beauty-skincare": "beauty", jewelry: "wearable", "fashion-ecommerce": "wearable",
  automotive: "vehicle", "real-estate": "space", "hotel-travel": "space", "furniture-home": "furniture", "kids-toys": "food",
};
/** Niches where real sites tell the product's story with the scroll: offered here without being asked. */
const STORY_NICHES = new Set(["restaurant", "coffee-cafe", "beauty-skincare", "jewelry", "fashion-ecommerce", "furniture-home", "kids-toys", "automotive", "real-estate", "hotel-travel"]);
/** Trust-first niches: a story only when the brief asks for one and names a thing to show. */
const CALM_NICHES = new Set(["health-clinic", "law-consulting", "fintech", "nonprofit", "edtech", "developer-tool", "saas", "ai-product"]);

const RANK: Record<MotionLevel | StoryLevel, number> = { none: 0, subtle: 1, expressive: 2, cinematic: 3 };

/** The thing worth staging, from the brief's words (strong) or, when the brief asks for a story, from the niche (weak). */
export function storyObject(text: string, nicheId?: string): { object?: StoryObject; strong: boolean } {
  // The product line names the thing; a "hotel" in "near the hotel" elsewhere should not win over "perfume" in it.
  const hits = (Object.keys(OBJECT_RX) as StoryObject[]).map((k) => ({ k, at: text.search(OBJECT_RX[k]) })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at);
  // A niche's own object wins a tie (a café that mentions cakes is still a café's drinks story unless cakes come first).
  if (hits.length) return { object: hits[0].k, strong: true };
  const n = nicheId ? NICHE_OBJECT[nicheId] : undefined;
  return { object: n, strong: false };
}

/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "ingredient-drop": /\b(?:ingredients? (?:fall|drop|float)\w*|into (?:a|the) bowl|bak(?:ery|e|ed)|croissants?|smoothie bowls?|recipe)\b/i,
  "layer-stack": /\b(?:burgers?|sandwich\w*|layers?|stack\w*|parfaits?|layer cakes?|pizzas?|shawarma)\b/i,
  "exploded-view": /\b(?:exploded|parts|components|how it'?s built|engineered|tear ?down|headphones|speakers?|keyboards?)\b/i,
  "turntable-scrub": /\b(?:360|turntable|spin\w*|rotat\w*|every angle|sneakers?|watches)\b/i,
  "flavour-spin": /\b(?:flavou?rs?|cans?|sodas?|energy drinks?|kombucha)\b/i,
  "orbit-callouts": /\b(?:details?|callouts?|craftsmanship|watches|jewel\w*|perfume bottles?)\b/i,
  "colourway-sync": /\b(?:colou?rways?|colou?r options|shades|smoothies?|swatch\w*)\b/i,
  "configurator-steps": /\b(?:configur\w*|build (?:your|my)|choose (?:your )?(?:colou?r|trim|wheels)|trims?|new (?:model|launch)|customi[sz]\w*|made to order)\b/i,
  "video-scrub": /\b(?:video|film|scrub\w*|footage|pour\w*)\b/i,
  "pour-fill": /\b(?:perfumes?|attars?|oud|serums?|oils?|fill\w*|layered (?:latte|coffee|drink)|cocktails?|mocktails?)\b/i,
  "mist-reveal": /\b(?:perfumes?|fragrances?|attars?|oud|smoke|mist|mysterious|incense|candles?)\b/i,
  "unbox-lift": /\b(?:unbox\w*|gift (?:box|set)|kits?|in the box|subscription box|packaging)\b/i,
  "macro-zoom": /\b(?:handmade|hand-?(?:stitched|woven|made)|leather|fabrics?|handloom|textures?|materials?|crumb|sourdough|craft\w*)\b/i,
  "room-walkthrough": /\b(?:tour|walk ?through|rooms|villas?|penthouses?|cabins?|guest ?houses?)\b/i,
  "plan-and-rooms": /\b(?:floor ?plans?|apartments?|units|bedrooms|sq ?ft|m²|marla|kanal|layouts?)\b/i,
  "day-to-dusk": /\b(?:sunsets?|dusk|evenings?|nights?|rooftop|terrace|pool|views?|golden hour)\b/i,
  "pinned-chapters": /\b(?:product story|chapters?|origin|our story|single origin)\b/i,
  "made-journey": /\b(?:farms?|sourc\w*|how it'?s made|from (?:farm|bean|seed|tree|field)|journey|supply chain|artisans?|makers?)\b/i,
  "tap-stories": /\b(?:mobile[- ]first|instagram|stories|tiktok|gen ?z)\b/i,
  "cutout-parallax": /\b(?:parallax|cut-?outs?|big (?:name|type))\b/i,
  "ingredient-orbit": /\b(?:ingredients?|botanicals?|superfoods?|turmeric|fruits?)\b/i,
};

/** The story recipe the brief asks for by id, family id or name ("story: flavour-spin", "Layers that build it"). */
export function askedStory(text: string): StoryRecipe | undefined {
  const t = text.toLowerCase();
  const byId = STORY_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = STORY_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = STORY_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  return fam ? STORY_RECIPES.find((r) => r.family === fam.id) : undefined;
}

export interface StoryContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  level: MotionLevel;
  object: StoryObject;
  text: string;
  wanted: boolean;
  noPin: boolean;
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());
const OBJECT_WHY: Record<StoryObject, string> = {
  food: "there is food worth building in front of the visitor",
  drink: "there is a drink worth staging",
  beauty: "there is a bottle or jar worth staging",
  shoe: "there is a shoe worth turning in the hand",
  wearable: "there is an object worth seeing up close",
  gadget: "there is a product with parts worth showing",
  vehicle: "there is a car worth staging",
  space: "there is a place worth walking through",
  furniture: "there is a piece worth seeing from every side",
};

export function scoreStory(p: StoryRecipe, o: StoryContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  const at = p.objects.indexOf(o.object);
  if (at === 0) { s += 8; why.push(OBJECT_WHY[o.object]); }
  else if (at > 0) s += 4;
  else s -= 20;
  if (o.nicheId) {
    if (p.bestFor.includes(o.nicheId)) { s += 4; why.push("real sites in this niche tell it this way"); }
    else s -= 1;
  }
  const fit = groupFit(vibeGroups(o.vibe), lc(p.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${p.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.6 * p.personality.filter((x) => dir.has(x)).length;
  // A story above the brief's motion level is the wrong one (unless the brief asked for a story; then its gentle version).
  if (RANK[p.level] > RANK[o.level]) s -= o.wanted ? 3 : 6;
  if ((o.level === "subtle" || o.noPin) && p.pins) s -= o.noPin ? 4 : 2;
  if (HINTS[p.id]?.test(o.text)) { s += 7; why.push("the brief points at it"); }
  return { score: s, why };
}

export function storyContext(b: Brief, opts: { nicheId?: string; directionWords?: string[] }): StoryContext & { strong: boolean; found?: StoryObject } {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.motion, b.story].filter(Boolean).join(" ");
  const what = [b.product, b.content].filter(Boolean).join(" ");
  const found = storyObject(what || text, opts.nicheId);
  const wanted = STORY_ASK.test(text) || !!(b.story && !/^(?:none|no|off)$/i.test(b.story.trim()));
  return {
    nicheId: opts.nicheId, vibe: b.vibe, directionWords: opts.directionWords, level: motionLevel(b),
    object: found.object ?? "food", found: found.object, strong: found.strong, text, wanted, noPin: NO_PIN.test(text),
  };
}

/** Why the page gets no story although the brief asked for one (for the "left out" list), or undefined. */
export function storySkipReason(b: Brief, nicheId?: string): string | undefined {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.motion, b.story].filter(Boolean).join(" ");
  const wanted = STORY_ASK.test(text) || !!(b.story && !/^(?:none|no|off)$/i.test(b.story.trim()));
  if (!wanted || STORY_NO.test(text)) return undefined;
  if (motionLevel(b) === "none") return "the brief asks for no motion, so there is no scroll story; a composed still of the product does the job";
  if (!storyObject([b.product, b.content].filter(Boolean).join(" ") || text, nicheId).object) return "a scroll story needs a product, dish or place to stage and the brief names none; say what it is (\"the cold brew can\", \"the villa\") to get one";
  return undefined;
}

/**
 * Picks the motion story, or none. Offered when the brief asks for one, or when the niche tells its product's story
 * with scroll and the motion level is expressive or cinematic, and always only with a product, dish or place to stage.
 */
export function pickStory(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; rand: () => number }): StoryDNA | undefined {
  const b = opts.brief;
  const ctx = storyContext(b, opts);
  if (STORY_NO.test(ctx.text) || /^(?:none|no|off)$/i.test((b.story ?? "").trim())) return undefined;
  if (ctx.level === "none") return undefined;
  const asked = b.story ? askedStory(b.story) : undefined;
  if (!asked) {
    if (!ctx.found || (!ctx.strong && !ctx.wanted)) return undefined;
    if (!ctx.wanted) {
      // Unasked: a niche that tells its product's story with scroll, or a product brand with no niche of its own
      // (a can, a pair of headphones), and expressive motion or more.
      if (RANK[ctx.level] < 2 || (opts.nicheId ? !STORY_NICHES.has(opts.nicheId) : !ctx.strong)) return undefined;
    } else if (opts.nicheId && CALM_NICHES.has(opts.nicheId) && !ctx.strong) return undefined;
  }
  const scored = STORY_RECIPES.map((p) => ({ p, ...scoreStory(p, ctx) }));
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 4, 2)!;
  const ranked = scored.filter((x) => x.p.family !== chosen.family).sort((a, c) => c.score - a.score);
  const alternatives: StoryRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const gentle = ctx.level === "subtle" || ctx.noPin;
  const why = asked ? ["you asked for it"] : [...(ctx.wanted ? ["you asked for a scroll story"] : []), ...(scored.find((x) => x.p === chosen)?.why ?? [])];
  return { recipe: chosen, asked: !!asked, wanted: ctx.wanted, why: why.length ? why : ["a strong general fit"], alternatives, object: chosen.objects.includes(ctx.object) ? ctx.object : chosen.objects[0], gentle, pins: chosen.pins && !gentle };
}

/** The story as a layout section pattern. Its assets are planned in the story block, not in the page's photo budget. */
export function storyAsPattern(s: StoryDNA): SectionPattern & { images: number } {
  const p = s.recipe;
  return {
    id: p.id,
    name: `${p.name} (${storyFamilyOf(p).name})`,
    description: "Built from the **Motion story** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: 0,
  };
}

function assetLine(p: StoryRecipe): string {
  if (p.engine === "canvas-frames") return "one 5–8 s clip sliced to 72 frames (36 on phones)";
  return `${p.assets.length} asset${p.assets.length > 1 ? "s" : ""}`;
}

/** The compact block that goes into the build spec (the full recipe, prompts and code are one call away). */
export function storyBlock(s: StoryDNA): string {
  const p = s.recipe;
  const m = p.mobile;
  const how = s.gentle ? `Gentle version: ${p.gentle.split(/:|;|\.(?=\s|$)/)[0].replace(/^./, (c) => c.toLowerCase())}.` : p.pins ? `Pins ${p.screens} screens: the page's only pin; moments stay calm here.` : "Runs as it passes, no pin.";
  return `## Motion story — ${p.name} (\`${p.id}\`, ${storyFamilyOf(p).name})
${s.asked ? "You asked for it." : `Why: ${s.why[0]}.`} Right after the hero. ${how}
- **Assets:** ${assetLine(p)}, planned not made (prompts in the recipe); no AI: real photos or CSS shapes. Text stays real text.
- **Phone:** ${m.layout}, ${s.gentle || !p.pins ? "no pin either (gentle on every width)" : m.pin.split(/;|\.(?=\s|$)/)[0].replace(/^./, (c) => c.toLowerCase())}. **Reduced motion:** the composed still.
Recipe, code, prompts: \`get_story_catalog({ id: "${p.id}" })\`. Others: ${s.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The phone plan, in full. */
export function storyPhoneBlock(p: StoryRecipe): string {
  const m = p.mobile;
  return `### On phones (375px) — ${m.layout}
${STORY_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Pin:** ${m.pin}
- **Load:** ${m.load}
- **Controls:** ${m.controls}`;
}

/** The full recipe, for the catalog tool. */
export function storyRecipeDoc(p: StoryRecipe, alternatives: StoryRecipe[] = []): string {
  const fam = storyFamilyOf(p);
  const code = p.engine === "tap-steps" ? "" : `\n\n### Code (shared runtime: a CSS scroll timeline, with a JS fallback that sets \`--p\`)\n\`\`\`html\n${STORY_CODE.html}\n\`\`\`\n\`\`\`css\n${STORY_CODE.css}\n\`\`\`\n\`\`\`js\n${STORY_CODE.js}\n\`\`\`${p.engine === "canvas-frames" ? `\n\`\`\`js\n${STORY_CODE.frames}\n\`\`\`` : ""}`;
  return `## Motion story — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Stages:** ${p.objects.join(", ")} · **Engine:** ${p.engine} · **Pins:** ${p.pins ? `yes, ${p.screens} screens on desktop` : "no"} · **Offered from:** ${p.level} motion
- **Fits:** ${p.briefs}
- **Don't use when:** ${p.avoidWhen}
- **Chapters (real text):** ${p.chapters}
- **Stage, back to front:** ${p.stage}
- **Build:** ${p.build}
- **Gentle version:** ${p.gentle}
- **Performance budget:** ${p.perf}
- **Reduced motion:** ${p.reduced}
- **Accessibility:** ${p.a11y}
- **Don'ts:** ${p.donts.join(" ")}

### Assets (TasteKit plans them; you make them in your own tool, or use real photos)
${p.assets.map((a) => `- ${a}`).join("\n")}
${p.prompts.map((x) => `\n**${x.asset}** · ${x.tool} · ${x.size}\n> ${x.prompt}`).join("\n")}
${p.slice ? `\n- **Slice:** ${p.slice}` : ""}
- **No AI assets:** ${p.noAi}

${storyPhoneBlock(p)}${code}

Seen on: ${p.studiedFrom}${alternatives.length ? `\n\nOthers that fit (switch with \`story: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${storyFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

const OBJECTS: StoryObject[] = ["food", "drink", "beauty", "shoe", "wearable", "gadget", "vehicle", "space", "furniture"];

export function storyCatalog(filter?: string): string {
  const one = filter ? getStory(filter) : undefined;
  if (one) return storyRecipeDoc(one, STORY_RECIPES.filter((p) => p.family !== one.family && p.objects[0] === one.objects[0]).slice(0, 2)) + `\n\n## Every story keeps\n${STORY_RULES.map((r) => `- ${r}`).join("\n")}\n\n## Phones\n${STORY_PHONE_RULES.map((r) => `- ${r}`).join("\n")}\n\n## Assets\n${STORY_ASSET_RULES.map((r) => `- ${r}`).join("\n")}`;
  const match = (p: StoryRecipe) => !filter || p.family === filter || p.bestFor.includes(filter) || (OBJECTS.includes(filter as StoryObject) && p.objects.includes(filter as StoryObject)) || p.engine === filter;
  const fams = STORY_FAMILIES.filter((fam) => STORY_RECIPES.some((p) => p.family === fam.id && match(p)));
  return `# Motion stories catalog — ${STORY_RECIPES.length} recipes in ${STORY_FAMILIES.length} families
A motion story is a scroll-driven product story section: ingredients falling into a bowl, a burger building itself, a can turning through its flavours, a colourway recolouring the whole stage, a car configurator, a villa walked room by room, a product film scrubbed by the scroll. Offered only when there is a real product, dish or place to stage and the niche fits (or the user asks: "scroll animation", "3D", "product story"); never for a brief with nothing to show. It sits right after the hero and is the page's one pinned mechanism. Each recipe has the build (CSS scroll-driven animations with a small JS fallback, no library required), a performance budget, the honest asset list with the exact image and video prompts to run in your own tool (TasteKit plans the assets, it doesn't make them), a no-AI fallback, a phone plan and a reduced-motion plan. Pass an id for the full recipe, or a family, niche, object (${OBJECTS.join(", ")}) or engine to filter. Use one with \`story: "<id>"\` in decide_design / get_design_spec (\`story: "none"\` drops it).
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${STORY_RECIPES.filter((p) => p.family === fam.id && match(p))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _Stages:_ ${p.objects.join(", ")}. _Pins:_ ${p.pins ? `${p.screens} screens` : "no"}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}

## Every story keeps
${STORY_RULES.map((r) => `- ${r}`).join("\n")}`;
}
