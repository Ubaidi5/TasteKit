// Picks the page's how-it-works section from the process catalog: a full recipe (what carries each step, how the
// steps are arranged, what moves, what it needs from the client, a phone plan), plus two alternatives from other
// families.

import type { FeatureRecipe } from "../data/features.js";
import { PROCESS_FAMILIES, PROCESS_PHONE_LAYOUTS, PROCESS_PHONE_RULES, PROCESS_RECIPES, getProcess, processFamilyOf, type ProcessNeed, type ProcessRecipe } from "../data/process.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface ProcessDNA {
  recipe: ProcessRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: ProcessRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());
/** Niches whose product is a screen, so a step can show the real UI. */
const UI_NICHES = new Set(["saas", "ai-product", "developer-tool", "fintech", "edtech"]);
const UI_WORDS = /\b(?:app|apps|dashboard|platform|software|saas|tool|api|portal|web ?app|sign ?up|onboarding)\b/i;
/** Niches with a place, a room or people worth photographing at each step. */
const PHOTO_NICHES = new Set(["hotel-travel", "restaurant", "real-estate", "wedding", "coffee-cafe", "nonprofit", "photographer-portfolio", "fitness-gym", "health-clinic", "beauty-skincare", "automotive", "architecture-studio", "law-consulting", "furniture-home", "jewelry"]);
/** Niches that make one object that visibly changes from step to step. */
const OBJECT_NICHES = new Set(["jewelry", "furniture-home", "fashion-ecommerce", "coffee-cafe", "automotive", "beauty-skincare"]);
const OBJECT_WORDS = /\b(?:custom|made to order|bespoke|handmade|tailor(?:ed|ing)|engraved|printed|we make|we build|ring|card|cake|chair|sofa|suit)\b/i;
const DRAWN_WORDS = /\b(?:illustrat\w*|drawn|hand-?drawn|doodle|playful|kids?|children|blueprint|technical drawing)\b/i;
const DRAWN_NICHES = new Set(["kids-toys", "architecture-studio", "edtech"]);
/** The work happens in one day (an install, a shoot, a treatment, an event). */
const DAY_WORDS = /\b(?:one day|same day|in a day|install(?:ation)? day|on the day|shoot day|wedding day|treatment day|day of|hour by hour|by \d{1,2}(?::\d\d)? ?(?:am|pm)|agenda|schedule|itinerary)\b/i;
const DAY_NICHES = new Set(["wedding", "event-conference"]);
/** The work is a project measured in weeks. */
const WEEK_NICHES = new Set(["creative-agency", "architecture-studio", "designer-portfolio", "developer-tool", "law-consulting"]);
const WEEK_WORDS = /\b(?:weeks?|months?|timeline|project|phases?|roadmap|milestones?|sprints?)\b/i;
const CODE_WORDS = /\b(?:cli|sdk|api|npm|pip|terminal|command line|deploy|developers?|devs?)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;
/** The visitor will track their case or order (an application, a build, a claim). */
const TRACK_WORDS = /\b(?:track(?:ing)?|status|application|apply|claim|order|delivery|mortgage|loan|visa|case)\b/i;

/** The process recipe the brief asks for by id, family id or name ("process: timeline", "the step table"). */
export function askedProcess(text: string): ProcessRecipe | undefined {
  const t = text.toLowerCase();
  const byId = PROCESS_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = PROCESS_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = PROCESS_FAMILIES.find((f) => t.includes(f.id) || t.includes(f.name.toLowerCase()));
  return fam ? PROCESS_RECIPES.find((r) => r.family === fam.id) : undefined;
}

export interface ProcessContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  /** what the brand can honestly supply */
  has: Partial<Record<ProcessNeed, boolean>>;
  /** the visitor will follow their own case or order after they start */
  tracks?: boolean;
  /** the brief names a command line (a CLI, an SDK, npm): the terminal is the product */
  cli?: boolean;
  dark?: boolean;
  /** no motion at all on this page */
  still?: boolean;
  features?: FeatureRecipe;
}

/** How much each need is worth when present and costs when missing (a terminal for a bakery is far worse than a missing photo). */
const NEED_COST: Record<ProcessNeed, [number, number]> = {
  words: [0, 0],
  ui: [1.5, -5],
  photos: [0.8, -2],
  object: [2, -4],
  drawings: [1, -2.5],
  day: [4, -5],
  weeks: [1.5, -3],
  code: [5, -7],
};
const NEED_WHY: Partial<Record<ProcessNeed, string>> = {
  ui: "each step happens on a screen you can show",
  photos: "there's a place or a person to photograph at each step",
  object: "what you make visibly changes from step to step",
  drawings: "the brief invites drawings",
  day: "the work happens in one day, so the clock is the story",
  weeks: "it's a project measured in weeks",
  code: "your users start in a terminal",
};

export function scoreProcess(p: ProcessRecipe, o: ProcessContext): { score: number; why: string[] } {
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
    if (o.has[n]) { s += bonus; if (NEED_WHY[n] && bonus >= 1) why.push(NEED_WHY[n]!); }
    else s += cost;
  }
  if (o.cli && p.needs.includes("code")) s += 3;
  if (o.tracks && p.id === "status-tracker") { s += 2; why.push("visitors will want to follow their own case"); }
  if (o.still && (p.interaction === "scroll" || p.interaction === "hover")) s -= 2;
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.6 : 0;
  // Don't tell two sections the same way.
  if (o.features) {
    if (o.features.family === "numbered" && p.family === "numbered") s -= 2;
    if (o.features.family === "switcher" && p.id === "list-and-visual") s -= 2.5;
    if (o.features.family === "scroll-story" && p.interaction === "scroll") s -= 2;
    if (o.features.carrier === "ui" && p.id === "screen-cards") s -= 1.5;
    if (o.features.family === "editorial-list" && (p.id === "index-rows" || p.id === "step-table")) s -= 1.5;
  }
  return { score: s, why };
}

export function processContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; still?: boolean; features?: FeatureRecipe }): ProcessContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.process].filter(Boolean).join(" ");
  const n = opts.nicheId;
  const inSet = (s: Set<string>) => (n ? s.has(n) : false);
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, still: opts.still, features: opts.features,
    has: {
      words: true,
      ui: inSet(UI_NICHES) || UI_WORDS.test(text),
      photos: inSet(PHOTO_NICHES) || /\bphotos?\b/i.test(text),
      object: inSet(OBJECT_NICHES) || OBJECT_WORDS.test(text),
      drawings: inSet(DRAWN_NICHES) || DRAWN_WORDS.test(text),
      day: inSet(DAY_NICHES) || DAY_WORDS.test(text),
      weeks: inSet(WEEK_NICHES) || WEEK_WORDS.test(text),
      code: n === "developer-tool" || (n === "ai-product" && CODE_WORDS.test(text)) || /\b(?:cli|sdk|npm|terminal|command line)\b/i.test(text),
    },
    cli: /\b(?:cli|command line|terminal|npm|pip install|sdk)\b/i.test(text),
    tracks: TRACK_WORDS.test(text) || n === "real-estate" || n === "law-consulting",
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
  };
}

/**
 * Picks the how-it-works recipe. `noPin` keeps out recipes that stick to the screen (the page already pins a
 * section; only one may).
 */
export function pickProcess(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; still?: boolean; noPin?: boolean; features?: FeatureRecipe; rand: () => number }): ProcessDNA {
  const b = opts.brief;
  const ctx = processContext(b, opts);
  const pool = PROCESS_RECIPES.filter((p) => !(opts.noPin && p.pins));
  const scored = enforceExclusions(pool.map((p) => ({ p, ...scoreProcess(p, ctx) })), (x) => x.p.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const askedRaw = b.process ? askedProcess(b.process) : undefined;
  const asked = askedRaw && !(opts.noPin && askedRaw.pins) ? askedRaw : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.p.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: ProcessRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). */
export function processAsPattern(p: ProcessRecipe): SectionPattern & { images: number } {
  return {
    id: p.id,
    name: `${p.name} (${processFamilyOf(p).name})`,
    description: "Built from the **How it works** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: p.images,
    photoCarried: !!p.excludeWhen?.includes("no-photos"),
  };
}

const NEED_NOTE: Record<ProcessNeed, string> = {
  words: "the real steps, who does each and how long",
  ui: "a real screen (or a faithful mock) for each step",
  photos: "a real photo of each step happening",
  object: "the object photographed at each stage, same angle and light",
  drawings: "drawings in one consistent line style",
  day: "the real times of the day",
  weeks: "realistic week ranges for each phase",
  code: "commands that actually work",
};

/** The how-it-works section rebuilt for phones. */
export function processPhoneBlock(p: ProcessRecipe): string {
  const m = p.mobile;
  return `### How it works on phones (375px) — ${m.layout}
${PROCESS_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Steps:** ${m.items}
- **Picture:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every how-it-works section on phones:** ${PROCESS_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone rules every how-it-works
 * section follows, is one call away). */
export function processBlock(pd: ProcessDNA): string {
  const p = pd.recipe;
  const m = p.mobile;
  return `## How it works — ${p.name} (\`${p.id}\`, ${processFamilyOf(p).name})
${pd.asked ? "You asked for it." : `Why: ${pd.why.join("; ")}.`} ${p.summary}
- **Each step:** ${p.step} ${p.steps[0]}–${p.steps[1]} steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}.${p.pins ? " **Pins** (the page's one pinned section)." : ""}
- **Phone (${m.layout}):** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. ${m.watch}
Full recipe and phone rules: \`get_process_catalog({ id: "${p.id}" })\`. Others: ${pd.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function processRecipeDoc(p: ProcessRecipe, alternatives: ProcessRecipe[] = []): string {
  const fam = processFamilyOf(p);
  return `## How it works — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Steps carried by:** ${p.visual} · **Moves:** ${p.interaction}${p.pins ? " (pins)" : ""} · **Holds:** ${p.steps[0]}–${p.steps[1]} steps · **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${p.head}
- **Each step:** ${p.step}
- **Arrangement (1440px):** ${p.grid}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${processPhoneBlock(p)}

Rules that make any how-it-works section work: every step is something that happens, with who does it, never an abstract verb; say how long per step and in total; 3–5 steps (group more into phases); the last step ends somewhere the visitor wants to be, followed by the action that starts step one; never three icon circles joined by a dotted line with "Sign up / Customise / Launch".${alternatives.length ? `\n\nOthers that fit (switch with \`process: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${processFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function processCatalog(filter?: string): string {
  const one = filter ? getProcess(filter) : undefined;
  if (one) return processRecipeDoc(one, PROCESS_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = PROCESS_FAMILIES.filter((fam) => !filter || fam.id === filter || PROCESS_RECIPES.some((p) => p.family === fam.id && p.bestFor.includes(filter)));
  return `# How it works catalog — ${PROCESS_RECIPES.length} recipes in ${PROCESS_FAMILIES.length} families
The how-it-works (process, steps, our approach) section tells a visitor what happens after they say yes. Each recipe names what carries each step (the number set large, a line to follow, the product at that step, the clock or calendar, a diagram, photos or drawings, a tracker), how the steps are arranged, what moves, what it needs from the client, and a phone plan. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`process: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${PROCESS_RECIPES.filter((p) => p.family === fam.id && (!filter || filter === fam.id || p.bestFor.includes(filter)))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _Steps:_ ${p.visual}${p.pins ? ", pins" : ""}. _Needs:_ ${p.needs.join(", ")}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}`;
}
