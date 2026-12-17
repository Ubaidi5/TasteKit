// The section recipes that have lab code (get_section_code): every recipe of the twelve section catalogs. Built from
// the data modules, not from library/renders.json, so the spec (which also runs in the browser) can name the call.
import { CONTACT_RECIPES } from "../data/contact.js";
import { FAQ_RECIPES } from "../data/faq.js";
import { FEATURES } from "../data/features.js";
import { FOOTERS } from "../data/footers.js";
import { HEROES } from "../data/heroes.js";
import { NAV_RECIPES } from "../data/nav.js";
import { PRICING_RECIPES } from "../data/pricing.js";
import { PROCESS_RECIPES } from "../data/process.js";
import { STATS_RECIPES } from "../data/stats.js";
import { TEAM_RECIPES } from "../data/team.js";
import { TESTIMONIALS } from "../data/testimonials.js";
import { WORK_RECIPES } from "../data/work.js";

export const CODE_CATALOGS: Record<string, Array<{ id: string }>> = {
  hero: HEROES, nav: NAV_RECIPES, features: FEATURES, testimonials: TESTIMONIALS, process: PROCESS_RECIPES, pricing: PRICING_RECIPES,
  stats: STATS_RECIPES, work: WORK_RECIPES, team: TEAM_RECIPES, faq: FAQ_RECIPES, contact: CONTACT_RECIPES, footer: FOOTERS,
};
const IDS = new Set(Object.values(CODE_CATALOGS).flatMap((list) => list.map((r) => r.id)));
export const hasLabCode = (id: string | undefined): boolean => !!id && IDS.has(id);

/** The spec's line naming the get_section_code calls for the page's sections, four ids per call. */
export function sectionCodeLine(ids: Array<string | undefined>): string {
  const list = [...new Set(ids.filter(hasLabCode) as string[])];
  if (!list.length) return "";
  const chunks: string[] = [];
  for (let i = 0; i < list.length; i += 4) chunks.push(list.slice(i, i + 4).join(","));
  const calls = chunks.map((c) => `\`get_section_code({ ids: "${c}" })\``);
  return `**Section code (build from it).** Each of these sections has working HTML/CSS in the TasteKit lab, desktop and phone. Fetch it before building the section and keep its composition, with this spec's tokens and the client's content: ${calls.length > 1 ? `${calls.length} calls of up to four ids: ` : ""}${calls.join(", ")} (engine, all at once: \`code ${list.join(",")}\`).`;
}
