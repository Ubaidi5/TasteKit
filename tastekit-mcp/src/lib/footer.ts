// Picks the page's footer from the footer catalog: a full recipe (closing band, stage, link groups, the parts
// around them, bottom row, phone plan), plus two alternatives from other families.

import { FOOTER_FAMILIES, FOOTER_PHONE_LAYOUTS, FOOTER_PHONE_RULES, FOOTER_PHONE_SUMMARY, FOOTERS, footerFamilyOf, getFooter, type FooterRecipe } from "../data/footers.js";
import type { HeroRecipe } from "../data/heroes.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface FooterDNA {
  recipe: FooterRecipe;
  /** true when the brief named this footer or its family */
  asked: boolean;
  why: string[];
  alternatives: FooterRecipe[];
  /** the page's separate closing CTA section was dropped because this footer's closing band is the last ask */
  replacesCta?: boolean;
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());
const ASSET_WORDS = /\b(?:cut-?outs?|png|transparent|remove ?bg|packshots?|renders?|3d)\b/i;
const APP_WORDS = /\b(?:app store|play store|google play|ios|android|mobile app|our app|the app|download the app)\b/i;
const PLACE_WORDS = /\b(?:visit|walk-?ins?|opening hours|hours|address|branch|location|clinic|caf[eé]|restaurant|studio in|gym|salon|shop in)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;

/** The footer the brief asks for by id, family id or name ("footer: scene", "the glow panel footer"). */
export function askedFooter(text: string): FooterRecipe | undefined {
  const t = text.toLowerCase();
  const byId = FOOTERS.find((f) => t.includes(f.id));
  if (byId) return byId;
  const fam = FOOTER_FAMILIES.find((f) => t.includes(f.id) || t.includes(f.name.toLowerCase()));
  return fam ? FOOTERS.find((f) => f.family === fam.id) : FOOTERS.find((f) => t.includes(f.name.toLowerCase()));
}

export function scoreFooter(
  f: FooterRecipe,
  opts: { nicheId?: string; vibe?: string; directionWords?: string[]; hasAssets?: boolean; hasApp?: boolean; hasPlace?: boolean; dark?: boolean; hero?: HeroRecipe },
): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (opts.nicheId) {
    if (f.bestFor.includes(opts.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(opts.vibe), lc(f.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${f.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(opts.directionWords ?? []));
  s += 0.8 * f.personality.filter((p) => dir.has(p)).length;
  if (f.closing === "app") {
    if (opts.hasApp) { s += 6; why.push("you have an app to send people to"); }
    else s -= 6; // never close on store badges for a product without an app
  }
  if (f.family === "visit-info" && opts.hasPlace) { s += 1.5; why.push("people visit you, so the address and hours lead"); }
  if (f.assets === "cutout" || f.assets === "render") {
    if (opts.hasAssets) { s += 1; why.push("you have cut-outs/renders to build it with"); }
    else s -= 1.5;
  }
  if (opts.dark !== undefined) s += (f.stage === "dark") === opts.dark ? 0.6 : 0;
  // Don't repeat the hero's big idea at the bottom: two names-with-a-person, or two glowing panels.
  if (opts.hero) {
    if (opts.hero.depth === "subject-over-type" && f.family === "name-floor") s -= 2;
    if (opts.hero.family === "abstract-split" && f.id === "statement-glow-panel") s -= 1;
  }
  return { score: s, why };
}

export function pickFooter(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; hero?: HeroRecipe; rand: () => number; exclude?: (f: FooterRecipe) => boolean }): FooterDNA {
  const b = opts.brief;
  const text = [b.product, b.goal, b.content, b.references, b.pageType].filter(Boolean).join(" ");
  const scored = enforceExclusions(FOOTERS.map((f) => ({
    f,
    ...scoreFooter(f, {
      nicheId: opts.nicheId, vibe: b.vibe, directionWords: opts.directionWords, hero: opts.hero,
      hasAssets: ASSET_WORDS.test([b.hero, b.references, b.content].filter(Boolean).join(" ")),
      hasApp: APP_WORDS.test(text), hasPlace: PLACE_WORDS.test(text),
      dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    }),
  })).map((x) => (opts.exclude?.(x.f) ? { ...x, score: -Infinity } : x)), (x) => x.f.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const asked = b.footer ? askedFooter(b.footer) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.f, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.f.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: FooterRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.f.family)) alternatives.push(x.f);
  }
  const why = asked ? ["you asked for it"] : scored.find((x) => x.f === chosen)!.why;
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** Footers whose closing band is the page's last call to action (so the page needs no separate CTA section). */
export const closesThePage = (f: FooterRecipe) => f.closing === "cta" || f.closing === "newsletter" || f.closing === "app" || f.closing === "statement";

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). */
export function footerAsPattern(f: FooterRecipe): SectionPattern & { images: number } {
  return {
    id: f.id,
    name: `${f.name} (${footerFamilyOf(f).name})`,
    description: "Built from the **Footer** block below.",
    personality: f.personality,
    bestFor: f.bestFor,
    images: f.images,
    // A footer built over a photo (a quote band, a scene) needs it: the imagery plan lists it with the others.
    photoCarried: !!f.excludeWhen?.includes("no-photos") || f.images > 0,
    shot: f.images > 0 ? "a calm, wide photo of the place or its surroundings (the band the footer's text sits on)" : undefined,
  };
}

const ASSET_NOTE: Record<FooterRecipe["assets"], string> = {
  none: "No photos needed.",
  photo: "Real photos (hot-link free ones per the Imagery plan if the user has none).",
  illustration: "A drawn scene: inline SVG in the brand's tones (or a commissioned illustration); never a stock clip-art landscape.",
  cutout: "A cut-out person or product (transparent PNG/WebP). Ask the user for one or cut one with a background remover; without it, pick another footer.",
  render: "A product render or cut-out on a transparent background.",
  ui: "Real app screens from the product; invented numbers are marked [REPLACE].",
};

/** The footer rebuilt for phones. */
export function footerPhoneBlock(f: FooterRecipe, short = false): string {
  const m = f.mobile;
  const head = `**Phone (${m.layout}):** ${FOOTER_PHONE_LAYOUTS[m.layout]}`;
  if (short) return `- ${head} Order: ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. Links: ${m.links} Taps: ${m.tap}`;
  return `### Footer on phones (375px) — ${m.layout}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Links:** ${m.links}
- **Visual:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every footer on phones:** ${FOOTER_PHONE_RULES.join(" ")}`;
}

/** The compact footer block that goes into the build spec (the full recipe is one call away). */
export function footerBlock(fd: FooterDNA): string {
  const f = fd.recipe;
  const m = f.mobile;
  return `## Footer — ${f.name} (\`${f.id}\`, ${footerFamilyOf(f).name})
${fd.asked ? "You asked for it." : `Why: ${fd.why.join("; ")}.`} ${f.summary}${fd.replacesCta ? " **Its closing band is the page's last call to action, so there is no separate CTA section above it.**" : ""}
- **Closing band:** ${f.closingBand}
- **Links:** ${f.links} **Bottom row:** ${f.legal}
- **Colour:** ${f.colour}${f.assets === "none" ? "" : ` **Assets:** ${ASSET_NOTE[f.assets]}`}
- **Phone (${m.layout}):** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. ${m.tap} All footers: ${FOOTER_PHONE_SUMMARY}
Read the full recipe before building (layers, type, extras, wireframe, phone plan): \`get_footer_catalog({ id: "${f.id}" })\`. Others: ${fd.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function footerRecipeDoc(f: FooterRecipe, alternatives: FooterRecipe[] = []): string {
  const fam = footerFamilyOf(f);
  return `## Footer — ${f.name} (\`${f.id}\`)
Family: **${fam.name}**: ${fam.idea}

${f.summary}

\`\`\`
${f.wireframe}
\`\`\`

- **Closes with:** ${f.closing} · **Stage:** ${f.stage} · **Assets:** ${ASSET_NOTE[f.assets]}
- **Layers, back to front:** ${f.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Closing band:** ${f.closingBand}
- **Links:** ${f.links}
- **Brand:** ${f.brand}
- **Also:** ${f.extras.join("; ")}.
- **Bottom row:** ${f.legal}
- **Type:** ${f.type}
- **Colour:** ${f.colour}
- **Motion:** ${f.motion} Reduced motion: everything static in its final place.
- **Accessibility:** ${f.a11y} The footer is a <footer> landmark; link groups are in a <nav aria-label="Footer"> with real headings.
- **Don't use when:** ${f.avoidWhen}

${footerPhoneBlock(f)}

Footer rules that make this work: the closing band says one thing and asks for one action; link groups are named for what people look for (never "Quick links"); phone, email and address are links, set larger than the nav links; the footer's colours come from the page or the photo, never a new colour.${alternatives.length ? `\n\nOthers that fit (switch with \`footer: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${footerFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function footerCatalog(filter?: string): string {
  const one = filter ? getFooter(filter) : undefined;
  if (one) return footerRecipeDoc(one, FOOTERS.filter((f) => f.family !== one.family && f.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = FOOTER_FAMILIES.filter((fam) => !filter || fam.id === filter || FOOTERS.some((f) => f.family === fam.id && f.bestFor.includes(filter)));
  return `# Footer catalog — ${FOOTERS.length} recipes in ${FOOTER_FAMILIES.length} families
A footer is how the page closes: the closing band, the stage it sits on, the link groups, the parts around them, the bottom row and a phone plan. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`footer: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${FOOTERS.filter((f) => f.family === fam.id && (!filter || filter === fam.id || f.bestFor.includes(filter) || !FOOTERS.some((x) => x.bestFor.includes(filter))))
    .map((f) => `- **${f.name}** (\`${f.id}\`) — ${f.summary} _Closes with:_ ${f.closing}. _Phone:_ ${f.mobile.layout}. _Best for:_ ${f.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}`;
}
