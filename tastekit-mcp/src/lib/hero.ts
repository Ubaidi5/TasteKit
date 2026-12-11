// Picks the page's hero from the hero catalog: a full recipe (composition, depth order, subject, a type
// treatment tuned to the subject, the small objects around the headline, stage, mobile, motion), plus two
// alternatives from other families so the user can switch in one word.

import { HERO_FAMILIES, HERO_PHONE_SUMMARY, HEROES, PHONE_LAYOUTS, familyOf, getHero, type HeroRecipe } from "../data/heroes.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";
import type { SectionPattern } from "./library.js";

export interface HeroDNA {
  recipe: HeroRecipe;
  /** true when the brief named this hero or its family */
  asked: boolean;
  why: string[];
  alternatives: HeroRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());
const ASSET_WORDS = /\b(?:cut-?outs?|png|transparent|remove ?bg|packshots?|renders?|3d|studio shots?)\b/i;

/** The hero the brief asks for by id, family id or family/recipe name ("hero: peek-band", "the annotated photo hero"). */
export function askedHero(text: string): HeroRecipe | undefined {
  const t = text.toLowerCase();
  const byId = HEROES.find((h) => t.includes(h.id));
  if (byId) return byId;
  const fam = HERO_FAMILIES.find((f) => t.includes(f.id) || t.includes(f.name.toLowerCase()));
  return fam ? HEROES.find((h) => h.family === fam.id) : HEROES.find((h) => t.includes(h.name.toLowerCase()));
}

export function scoreHero(h: HeroRecipe, opts: { nicheId?: string; vibe?: string; directionWords?: string[]; displayCategory?: string; hasAssets?: boolean }): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (opts.nicheId) {
    if (h.bestFor.includes(opts.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(opts.vibe), lc(h.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${h.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(opts.directionWords ?? []));
  s += 0.8 * h.personality.filter((p) => dir.has(p)).length;
  const face = h.type.face.toLowerCase();
  const cat = opts.displayCategory ?? "";
  if (cat === "serif" && /serif|didone/.test(face) && !/sans/.test(face)) { s += 1.5; why.push("the display face is a serif, which this hero is set in"); }
  else if (cat === "script" && /script/.test(face)) { s += 1.5; why.push("needs a script display, and the pairing has one"); }
  else if ((cat === "sans" || cat === "display") && /grotesk|sans|condensed/.test(face)) s += 1;
  else if (cat === "sans" && /serif|didone|script/.test(face) && !/or/.test(face)) s -= 1;
  if (h.assets === "cutout" || h.assets === "render") {
    if (opts.hasAssets) { s += 1; why.push("you have cut-outs/renders to build it with"); }
    else s -= 1.2; // still possible with the recipe's fallback, just less likely
  }
  return { score: s, why };
}

export function pickHero(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; displayCategory?: string; rand: () => number; exclude?: (h: HeroRecipe) => boolean }): HeroDNA {
  const text = [opts.brief.hero, opts.brief.references, opts.brief.content].filter(Boolean).join(" ");
  const hasAssets = ASSET_WORDS.test(text);
  const scored = enforceExclusions(HEROES.map((h) => ({ h, ...scoreHero(h, { nicheId: opts.nicheId, vibe: opts.brief.vibe, directionWords: opts.directionWords, displayCategory: opts.displayCategory, hasAssets }) })).map((x) => (opts.exclude?.(x.h) ? { ...x, score: -Infinity } : x)), (x) => x.h.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const asked = opts.brief.hero ? askedHero(opts.brief.hero) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.h, score: x.score })), opts.rand, 6, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.h.family !== chosen.family).sort((a, b) => b.score - a.score);
  const alternatives: HeroRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.h.family)) alternatives.push(x.h);
  }
  const why = asked ? ["you asked for it"] : scored.find((x) => x.h === chosen)!.why;
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** The recipe as a layout section pattern (so the page composition, imagery plan and moments see it). */
export function heroAsPattern(h: HeroRecipe): SectionPattern & { images: number } {
  return {
    id: h.id,
    name: `${h.name} (${familyOf(h).name})`,
    description: `${h.summary} Full recipe in the **Hero** block below.`,
    personality: h.personality,
    bestFor: h.bestFor,
    images: h.images,
    shot: heroShot(h),
  };
}

/** What the hero's photos show, from the recipe: a cut-out hero needs cut-out subjects, not interiors. */
function heroShot(h: HeroRecipe): string | undefined {
  const n = h.images;
  if (!n) return undefined;
  if (h.assets === "cutout") return `${n === 1 ? "one cut-out subject" : `${n} cut-out subjects`}: the product, dish or object itself (or the person the page is about) on a transparent background, same light (without cut-outs, the Hero block's "Without the asset" plan)`;
  if (h.assets === "render") return `${n === 1 ? "one product render or studio shot" : `${n} product renders or studio shots`} on a plain background`;
  if (h.subject === "photo-tiles" || h.subject === "photo-card") return `${n} photos of the real place, product or work, one light and one crop family`;
  return undefined;
}

const ASSET_NOTE: Record<HeroRecipe["assets"], string> = {
  none: "No photos needed: the hero is type, CSS art or a diagram.",
  photo: "One strong real photo (hot-link a free one per the Imagery plan if the user has none).",
  cutout: "A cut-out subject (transparent PNG/WebP). Free stock photos are rarely cut out: ask the user for one, cut one with a background remover, or use the recipe's fallback. Never fake a cut-out with a rectangular photo and a drop shadow.",
  render: "A product render or studio photo on a plain background (mix-blend-mode: multiply on a light stage works for white backgrounds).",
  ui: "Real interface fragments from the product (screens, cards, numbers); invented numbers are marked [REPLACE].",
};

/** The hero rebuilt for phones: its own order, sizes, crop and action, plus the rules every hero follows. */
export function phoneBlock(h: HeroRecipe): string {
  const m = h.mobile;
  return `### Hero on phones (375px) — ${m.layout}, ${m.height === "100svh" ? "fills the screen (min-height: 100svh)" : "content height"}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Headline:** ${m.headline.size}, at most ${m.headline.maxLines} line${m.headline.maxLines > 1 ? "s" : ""}.
- **Visual:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "headline, visual and action only"}.${m.drop.length ? ` **Drops:** ${m.drop.join("; ")}.` : ""}
- **Action:** ${m.cta}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **All heroes:** ${HERO_PHONE_SUMMARY}`;
}

export function heroBlock(hd: HeroDNA): string {
  const h = hd.recipe;
  const f = familyOf(h);
  const ind = (s: string) => s.split("\n").map((l) => "   " + l).join("\n");
  return `## Hero — ${h.name} (\`${h.id}\`)
Family: **${f.name}**: ${f.idea}
${hd.asked ? "You asked for this hero." : `Why: ${hd.why.join("; ")}.`}

${h.summary}

\`\`\`
${h.wireframe}
\`\`\`

- **Composition:** ${h.composition} · **Depth:** ${h.depth} · **Subject:** ${h.subject}
- **Layers, back to front:** ${h.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Assets:** ${ASSET_NOTE[h.assets]}
- **Headline type:** ${h.type.face} · ${h.type.size} · line-height ${h.type.leading} · tracking ${h.type.tracking}${h.type.case === "upper" ? " · UPPERCASE" : ""}. ${h.type.placement}. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** ${h.type.emphasis}. Line-level only: never one word inside a sentence.
- **Colour:** ${h.colour}
- **Image:** focal point: ${h.image.focal}. Text safe zone: ${h.image.safeZone}. Without the asset: ${h.image.fallback}.
- **Around the headline:** ${h.satellites.join("; ")}.
- **Action:** ${h.cta}
- **Motion:** ${h.motion} Reduced motion: everything static in its final place.
- **Accessibility:** ${h.a11y}
- **Don't use when:** ${h.avoidWhen}

${phoneBlock(h)}

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with \`hero: "<id>"\`): ${hd.alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${familyOf(a).name})`).join(" · ")}. Browse all ${HEROES.length} in the Hero Lab or with \`get_hero_catalog\`.`;
}

export function heroCatalog(filter?: string): string {
  const one = filter ? getHero(filter) : undefined;
  if (one) return heroBlock({ recipe: one, asked: true, why: [], alternatives: HEROES.filter((h) => h.family !== one.family && h.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2) });
  const fams = HERO_FAMILIES.filter((f) => !filter || f.id === filter || HEROES.some((h) => h.family === f.id && h.bestFor.includes(filter)));
  return `# Hero catalog — ${HEROES.length} recipes in ${HERO_FAMILIES.length} families
A hero is a composition + depth order + subject + a type treatment tuned to that subject + the small objects around the headline. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`hero: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((f) => `\n## ${f.name} (\`${f.id}\`, ${f.depth})\n${f.idea}\n${HEROES.filter((h) => h.family === f.id && (!filter || filter === f.id || h.bestFor.includes(filter) || !HEROES.some((x) => x.bestFor.includes(filter))))
    .map((h) => `- **${h.name}** (\`${h.id}\`) — ${h.summary} _Assets:_ ${h.assets}. _Best for:_ ${h.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}`;
}
