// get_section_code: the labs' own HTML/CSS for a section recipe, desktop and phone. A builder given only a
// description writes the page it would have written anyway; given the composition as code, it keeps what makes the
// recipe distinctive (what sits where, the scale, the overlaps, the phone order) and swaps in the brief's content.

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface CatalogBase { fonts: string[]; css: string; phoneCss: string }
interface RecipeCode { catalog: string; css: string; html: string; phoneCss?: string; phoneHtml?: string }
interface Renders { catalogs: Record<string, CatalogBase>; recipes: Record<string, RecipeCode> }

const here = dirname(fileURLToPath(import.meta.url));
let cache: Renders | undefined;
function renders(): Renders {
  if (cache) return cache;
  const file = [join(here, "..", "..", "library", "renders.json"), join(here, "..", "library", "renders.json")].find(existsSync);
  cache = file ? (JSON.parse(readFileSync(file, "utf8")) as Renders) : { catalogs: {}, recipes: {} };
  return cache;
}

/** Recipe ids that have code, by catalog. */
export function sectionCodeIds(): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [id, r] of Object.entries(renders().recipes)) (out[r.catalog] ??= []).push(id);
  return out;
}

export const hasSectionCode = (id: string): boolean => !!renders().recipes[id];

const MAX_IDS = 4;
const HOW = [
  "**How to use this code.** It is the TasteKit lab's own render of the recipe: a 1440×900 desktop stage and a 375px phone, with sample copy for a made-up brand, free stand-in photos and the lab's colours and fonts.",
  "- **Keep** the composition: what sits where, the relative sizes, the overlaps and crops, the type scale against the frame, and the phone's own order and sizes. That is what makes the section distinctive; don't fall back to a generic layout.",
  "- **Swap** the colours, fonts and radii for the spec's tokens, the copy for the client's content, and the photos for the client's (or the spec's imagery plan). Never ship the sample copy, names or numbers.",
  "- **Rebuild, don't paste.** The stage uses fixed px and absolute positions so it can be drawn at one size. Rebuild it as a real section: fluid sizes (`clamp()`), grid or flow where the layout allows, real links and buttons, alt text, and the phone version below 640px.",
].join("\n");

/** The code for one or more recipes (comma-separated ids; the MCP tool answers four at a time, the CLI all), or a
 *  list of what exists. */
export function sectionCode(ids?: string, max = MAX_IDS): string {
  const all = renders();
  const want = (ids ?? "").split(/[\s,]+/).map((x) => x.trim()).filter(Boolean);
  if (!want.length) {
    const by = sectionCodeIds();
    return [`# Section code (${Object.keys(all.recipes).length} recipes)`, "", "Pass a recipe id (the ids the spec names, e.g. `wordmark-subject-front`), or up to four separated by commas.", "", ...Object.entries(by).map(([c, list]) => `- **${c}** (${list.length}): ${list.join(", ")}`)].join("\n");
  }
  const unknown = want.filter((id) => !all.recipes[id]);
  const found = [...new Set(want.filter((id) => all.recipes[id]))];
  const known = found.slice(0, max);
  const rest = found.slice(max);
  const parts: string[] = [];
  if (unknown.length) parts.push(`No code for: ${unknown.map((x) => `\`${x}\``).join(", ")}. Call get_section_code with no id for the list; motion stories and backgrounds come with their own code from get_story_catalog and get_background_catalog.`);
  if (rest.length) parts.push(`This call answers ${max} ids at a time. Still to fetch: \`get_section_code({ ids: "${rest.join(",")}" })\`.`);
  if (!known.length) return parts.join("\n\n");
  parts.push(HOW);
  const catalogs = [...new Set(known.map((id) => all.recipes[id]!.catalog))];
  for (const c of catalogs) {
    const base = all.catalogs[c];
    if (!base) continue;
    parts.push(`## Shared lab CSS (${c})\nThe classes the renders below use (\`.stage\`, \`.ph\`, \`.abs\`, \`.pill\`, \`.mono\` …). Lab fonts: ${base.fonts.map((f) => `<${f}>`).join(" ")}\n\n\`\`\`css\n${base.css}\n\n/* phone */\n${base.phoneCss}\n\`\`\``);
  }
  for (const id of known) {
    const r = all.recipes[id]!;
    parts.push(`## \`${id}\` (${r.catalog}): desktop, 1440×900 stage\n\n\`\`\`html\n<style>\n${r.css}\n</style>\n${r.html}\n\`\`\``);
    if (r.phoneHtml) parts.push(`### \`${id}\`: phone, 375px\n\n\`\`\`html\n<style>\n${r.phoneCss}\n</style>\n${r.phoneHtml}\n\`\`\``);
  }
  return parts.join("\n\n");
}
