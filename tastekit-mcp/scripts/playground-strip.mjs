// What engine.js (the Brief Playground's plan: decide → composeDNA → toPlan) ships without: the fields of each data
// array that no picker reads, only the spec prints. scripts/build-playground.mjs removes them from the array literals
// at bundle time (spec.js keeps every word); scripts/unit.mjs runs the plan over many briefs with every field of these
// arrays instrumented and fails if any dropped field is read, and checks the bundle plans exactly as node does.
// A path is a property of each element ("summary") or of an object inside it ("type.size"). Catalog recipes also
// keep only the phone-plan fields the page shows (PHONE_KEEP).

/** prose the section catalogs share: wireframes, layer notes, a11y notes and the parts of the recipe text */
const PROSE = ["wireframe", "a11y", "studiedFrom", "layers", "colour", "avoidWhen", "head", "grid", "item", "plan", "step", "figure", "quote", "people", "honesty", "answers", "body",
  "states", "fields", "links", "closingBand", "legal", "brand", "extras", "image", "satellites", "cta", "bar", "linkStyle", "opens", "action"];
/** of a recipe's phone plan, the page shows one line built from these (nav's `bar` there is that line; its top-level `bar` is prose) */
export const PHONE_KEEP = ["layout", "order", "height", "menu", "bar"];
const catalog = (...more) => ({ drop: [...PROSE, "summary", "motion", "type", ...more], phone: true });

/** data file → exported array → what its elements lose */
export const STRIP = {
  "contact.ts": { CONTACT_RECIPES: catalog("carrier") },
  "faq.ts": { FAQ_RECIPES: catalog("show", "interaction") },
  "features.ts": { FEATURES: catalog("items") },
  "footers.ts": { FOOTERS: catalog() },
  "nav.ts": { NAV_RECIPES: catalog("layout", "scroll") },
  "pricing.ts": { PRICING_RECIPES: catalog() },
  "process.ts": { PROCESS_RECIPES: catalog("visual", "steps") },
  "stats.ts": { STATS_RECIPES: catalog("show", "holds") },
  "team.ts": { TEAM_RECIPES: catalog("show", "interaction", "images") },
  "testimonials.ts": { TESTIMONIALS: catalog("voice", "quotes", "length") },
  "work.ts": { WORK_RECIPES: catalog("show", "interaction") },
  // the hero keeps its summary (the page composition reads it) and its type face (a serif hero wants a serif)
  "heroes.ts": {
    HEROES: { drop: [...PROSE, "motion", "composition", "type.size", "type.leading", "type.tracking", "type.case", "type.emphasis", "type.placement"], phone: true },
    HERO_FAMILIES: { drop: ["idea", "depth"] },
  },
  // a motion story is picked by its objects, level, pins and fit; how it is staged, built and prompted is spec text
  "stories.ts": {
    STORY_RECIPES: { drop: [...PROSE, "summary", "engine", "screens", "gentle", "chapters", "stage", "build", "perf", "assets", "prompts", "noAi", "reduced", "donts", "briefs", "slice"], phone: true },
    STORY_FAMILIES: { drop: ["idea"] },
  },
  "backgrounds.ts": {
    BG_RECIPES: { drop: [...PROSE, "html", "css", "js", "checks", "contrast", "perf", "reduced", "donts", "seenOn", "fits", "wrong", "tokens", "summary", "cost"], phone: true },
    BG_FAMILIES: { drop: ["idea"] },
  },
  // the directions' own fonts, scale, dark palette and prose: the DNA picks fonts and builds the palette itself
  "directions.ts": {
    DIRECTIONS: { drop: ["fonts.display", "fonts.body", "fonts.googleFamilies", "scale", "palette.light.surface", "palette.light.text", "palette.light.muted", "palette.light.accentText", "palette.dark",
      "components", "motion.durations", "motion.recipes", "imagery", "copy"] },
  },
  "moments.ts": { MOMENTS: { drop: ["html", "css", "js", "knobs", "reducedMotion", "mobile", "avoidWhen"] } },
  "motifs.ts": { MOTIFS: { drop: ["html", "css", "placeholderFill", "slop", "name", "what", "clashStyles", "seenOn", "where", "howMuch"] } },
  "motion.ts": { MOTION: { drop: ["html", "css", "js", "notes"] } },
  "imagery.ts": { TREATMENTS: { drop: ["name", "what", "css"] }, FRAMES: { drop: ["name", "what", "css"] } },
};

/** Every dropped path, as "ARRAY.path" (the phone-plan fields outside PHONE_KEEP are "ARRAY.mobile.*"). */
export function droppedPaths() {
  const out = [];
  for (const arrays of Object.values(STRIP)) for (const [name, rule] of Object.entries(arrays)) {
    for (const p of rule.drop) out.push(`${name}.${p}`);
    if (rule.phone) out.push(`${name}.mobile.*`);
  }
  return out;
}

/** Briefs the read tracker runs on top of the decision snapshot's: motion stories, 3D, WebGL, odd niches, asked-for sections. */
export const TRACK_BRIEFS = ["A new dental clinic in Lahore, patients book on WhatsApp", "Karachi restaurant, book a table online", "Portfolio for a freelance product designer",
  "glassmorphism landing page for an AI note-taking app, dark mode", "a law firm in Karachi, no FAQ, three partners", "something with no niche at all",
  "an AI research lab, cinematic motion", "a music artist releasing an album, cinematic", "an AI app, aurora background, cinematic",
  "sneaker brand launching a new running shoe, product story, scroll animation", "electric scooter launch, cinematic 3D", "perfume launch, scroll story",
  "headphones product page, exploded view", "a wedding planner in Lahore", "online course platform for coding", "jewelry store with rings and necklaces",
  "furniture showroom in Karachi", "car dealership with test drives", "tech conference in Dubai, tickets", "developer API docs landing page",
  "coffee shop, subscription beans, motion story of the pour", "a dental clinic, no animation, minimal", "fintech neobank app, dark, webgl hero",
  "therapist practice, calm, book a session", "skincare serum product launch, video scrub", "watch brand, 3D product rotation", "a mobile game launch page, neon",
  "a gym with a pricing table, team of trainers, FAQ and a map", "a photographer with a gallery, testimonials and a contact form, grain background"];

/**
 * `node scripts/playground-strip.mjs --track` (after `tsc`): every field of every array above becomes a getter that
 * records its reads, THEN the plan's modules load and the plan runs for each brief × 4 variants. Prints the dropped
 * paths that were read (none, or engine.js would plan differently) as JSON. A separate process, so module-level reads
 * in the pickers count too.
 */
if (process.argv.includes("--track")) {
  const reads = new Set();
  const plain = (v) => v && typeof v === "object" && !Array.isArray(v);
  const watch = (o, path) => {
    for (const k of Object.keys(o)) {
      const v = o[k], p = `${path}.${k}`;
      if (plain(v)) watch(v, p);
      Object.defineProperty(o, k, { get() { reads.add(p); return v; }, enumerable: true, configurable: true });
    }
  };
  for (const [file, arrays] of Object.entries(STRIP)) {
    const m = await import(new URL(`../dist/data/${file.replace(/\.ts$/, ".js")}`, import.meta.url).href);
    for (const name of Object.keys(arrays)) for (const el of m[name]) if (plain(el)) watch(el, name);
  }
  const { SNAPSHOT_BRIEFS } = await import("./decision-snapshot.mjs");
  const { run } = await import("../dist/browser/plan.js");
  let runs = 0;
  for (const b of [...SNAPSHOT_BRIEFS, ...TRACK_BRIEFS]) for (const v of [0, 1, 2, 3]) { run(b, v); runs++; }
  const dropped = droppedPaths();
  const keep = new Set(PHONE_KEEP);
  const hit = [...reads].filter((r) => dropped.some((d) => {
    if (!d.endsWith(".mobile.*")) return r === d || r.startsWith(d + ".");
    const base = d.slice(0, -2);
    return r.startsWith(base + ".") && !keep.has(r.slice(base.length + 1).split(".")[0]);
  }));
  process.stdout.write(JSON.stringify({ runs, read: reads.size, dropped: dropped.length, hit }) + "\n");
}
