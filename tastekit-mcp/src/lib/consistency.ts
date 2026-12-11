// What a direction forbids, read from its own "avoid" list, so every layer that adds a surface, a footer, a hero or
// a motion pattern can honour it (a neo-brutalist page that bans gradients used to get a gradient footer scrim and a
// drifting gradient). Plus the page-level rules that keep a spec from contradicting itself (one history section).

import { type Direction } from "../data/directions.js";
import { contrast, hexToRgb, rgbToOklch } from "./color.js";
import { NO_SCORE, briefFacts, excludedBy, patternExcluded, type BriefFacts, type ExcludeRule } from "./exclusions.js";
import type { HeroRecipe } from "../data/heroes.js";
import { PER_ITEM, QUIET, RECIPE_IMAGES, UI_NICHES, ownShotRows } from "./imagery.js";
import { expandVibe } from "./taste.js";
import { heroShowsNumbers } from "./stats.js";
import { showsEmail } from "./wording.js";
import { statedPrices, type Brief } from "./brief-utils.js";
import type { DesignDNA } from "./compose.js";

export interface DirectionBans {
  /** "Gradients" in the direction's never-do list (not a narrower "purple-to-blue gradients") */
  gradients: boolean;
  /** soft, blurry shadows and frosted glass */
  softness: boolean;
  /** the serif is never italicised / no italics */
  italic: boolean;
  /** hue ranges (OKLCH degrees) the never-do list rules out: "Corporate blue", "Cold blues and greys" */
  hues: Array<[number, number]>;
}

/** Hue words in a never-do line, as OKLCH hue ranges. */
const HUE_BANS: Array<[RegExp, [number, number]]> = [
  [/^corporate blue\b/i, [215, 266]],
  [/^cold blues?\b/i, [190, 280]],
];

export function directionBans(d?: Direction): DirectionBans {
  const avoid = d?.avoid ?? [];
  const rules = [...(d?.fonts.rules ?? []), ...(d?.avoid ?? [])].join(" ");
  return {
    gradients: avoid.some((a) => /^gradients?\b/i.test(a.trim())),
    softness: avoid.some((a) => /^soft (?:blurry )?shadows\b/i.test(a.trim())),
    italic: /\bnever italici[sz]ed\b|\bno italics?\b|never (?:in )?italic\b/i.test(rules),
    hues: HUE_BANS.filter(([re]) => avoid.some((a) => re.test(a.trim()))).map(([, r]) => r),
  };
}

/** A colour (hex) whose hue the direction's never-do list bans (greys and near-greys are never "a blue"). */
export function bannedHue(hex: string, b: DirectionBans): boolean {
  const o = rgbToOklch(hexToRgb(hex));
  return o.c >= 0.06 && b.hues.some(([lo, hi]) => o.h >= lo && o.h <= hi);
}

/** A recipe whose look IS a gradient or a glow (a gradient sphere, a gradient card, a drifting wash); a scrim that
 *  only keeps text legible over a photo is not one (it becomes a solid scrim under a no-gradient direction). */
export function decorativeGradient(text: string): boolean {
  const t = text.replace(/\b(?:bottom |dark |top |soft )?scrim\b[^.;]*/gi, " ").replace(/\bgets its gradient\b|\bits own gradient\b/gi, " ");
  return /\bgradient|\bglow panel|\baurora\b|\bmesh\b/i.test(t);
}

/** Frosted glass (backdrop blur) as a look. */
export function frosted(text: string): boolean {
  return /\bfrosted|\bglass bar\b|\bbackdrop[- ]?(?:filter|blur)|\bglass columns?\b/i.test(text);
}

/** The override line a block gets when its recipe still mentions a gradient scrim or glass under a direction that bans them. */
export function bansLine(b: DirectionBans, text: string): string {
  const g = b.gradients && /gradient|scrim/i.test(text);
  const s = b.softness && frosted(text);
  if (!g && !s) return "";
  return `\n- **Direction override:** this direction bans ${[g ? "gradients" : "", s ? "soft shadows and frosted glass" : ""].filter(Boolean).join(" and ")}: make every ${[g ? "gradient or scrim a solid colour block (a solid scrim at 70–85% where text sits on a photo)" : "", s ? "glass bar a solid bar with a hard ink edge" : ""].filter(Boolean).join(", every ")}.`;
}

/** A direction layout rule that is itself a page grid ("12-column grid", "columns 3-10", "compact sidebar"). */
export const DIRECTION_GRID = /\b\d+-column grid\b|\bcolumns? \d+\s*[-–]\s*\d+\b|\bmulti-column\b|\bcompact sidebar\b|^bento grid\b/i;

/** Sections that tell the business's history. A page gets one; three in a row repeat each other. */
export const HISTORY_IDS = new Set(["milestone-line", "since-year", "company-timeline", "story-heritage-block-thumb-row", "story-timeline-alternating-years"]);

// ---------- page-level rules a recipe can't see on its own ----------

/** The catalog blocks of a spec (one per section recipe), by their "## Name — " heading. */
const RECIPE_BLOCKS = /^(?:Nav|Hero|Motion story|Stats|Work|Features|How it works|Testimonials|Team|Pricing|FAQ|Contact|Footer) — /;

/** The section recipes whose block asks for the accent (a button, units, a ring, an underline, a pin). */
export function accentAskers(spec: string): string[] {
  return spec.split("\n## ").filter((b) => RECIPE_BLOCKS.test(b) && /\baccent\b(?![-_])/i.test(b)).map((b) => b.slice(0, b.indexOf(" — ")));
}

/** How many places the page may spend the accent: the direction's cap ("max 3 places") or a colour system that gives
 *  it one job. A recipe that asks for it past that number gets ink or a primary shade instead. */
export function accentBudget(d: Direction, dna?: DesignDNA): { n: number; why: "direction" | "one-job" } | undefined {
  const rule = d.layout.find((l) => /\baccent\b[^.]*\b(?:max|at most|exactly)\s+(\w+)\s+places\b/i.test(l));
  if (rule) {
    const w = rule.match(/\b(?:max|at most|exactly)\s+(\w+)\s+places\b/i)![1];
    return { n: Number(w) || ({ one: 1, two: 2, three: 3, four: 4, five: 5 } as Record<string, number>)[w.toLowerCase()] || 3, why: "direction" };
  }
  if (dna?.colorSystem?.id === "one-job-accent") return { n: 1, why: "one-job" };
  return undefined;
}

/** What the accent's other askers use instead: a shade far enough from the accent that it never reads as a second one. */
export const FAR_SHADE = "a primary step far from the accent (100–200 or 800–900), never a near step that reads as the accent";

/** A direction's button line that gives the main action a colour other than the accent. */
const INK_BUTTON = /^(?:Primary button is the inverse of the background|Buttons are solid black)/;

/** The direction's component lines, with its button line deferring to an accent budget the spec prints (the budget
 *  spends the accent on the main action's button first). */
export function componentLines(d: Direction, dna: DesignDNA | undefined, asks: string[]): string[] {
  const b = dna ? accentBudget(d, dna) : undefined;
  if (!b || (b.why === "one-job" && asks.length <= b.n)) return d.components;
  return d.components.map((c) => !INK_BUTTON.test(c) ? c : c
    .replace(/^Primary button is the inverse of the background \([^)]*\),?/, "Primary button (the main action) is the accent, its one job under the Accent budget;")
    .replace(/^(Buttons are solid black rectangles[^.]*)\./, "$1; the main action's button is the one in the accent (Accent budget)."));
}

/** Sections whose chosen recipe holds something to tab to (footnote links, a button, a form): they never stick. */
export function focusableSlots(dna: DesignDNA): Set<string> {
  const out = new Set<string>();
  const FOCUS = /\b(?:links?|buttons?|forms?|inputs?|accordions?|tabs)\b/i;
  if (dna.stats && FOCUS.test(`${dna.stats.recipe.mobile.tap} ${dna.stats.recipe.a11y}`)) out.add("stats");
  for (const s of dna.layout.sections) if (s.slot !== "stats" && FOCUS.test(s.pattern.description ?? "")) out.add(s.slot);
  return out;
}

const HERO_RATING = /\b(?:ratings?|reviews?|trust score|stars?)\b/i;
const HERO_COUNT = /\b(?:happy customers|customer number|stat with|proof numbers|a single stat)\b/i;
/** A hero that prints a rating or a customer count the brief doesn't give: the same placeholder rule as the reviews. */
export function heroProofLine(h: HeroRecipe, f: BriefFacts): string {
  const t = `${h.summary} ${h.satellites.join("; ")}`;
  const rating = !f.reviews && HERO_RATING.test(t), count = f.figures === 0 && HERO_COUNT.test(t);
  if (!rating && !count) return "";
  const what = [rating ? "the rating" : "", count ? "any count" : ""].filter(Boolean).join(" and ");
  return `\n- **Proof numbers:** the brief gives no ${rating && count ? "reviews or figures" : rating ? "reviews" : "figures"}: ${what} the hero prints is ${rating ? NO_SCORE : NO_SCORE.replace("'Rating to come'", "'Count to come'")}, or one real fact from the brief instead.`;
}

/** Why this page's sections are opaque (so a fixed page layer behind them never shows), or "". */
export function opaqueSections(d: Direction, dna: DesignDNA): string {
  if (dna.layout.rhythm?.id === "rhythm-sticky-stack" || dna.motion?.moments.some((m) => m.moment.id === "stacked-sticky-sections")) return "the sticky stack needs opaque sections";
  if (dna.layout.rhythm?.id === "rhythm-colour-chapters") return "each section is its own full-bleed colour";
  if (d.layout.some((l) => /\bsolid colou?r backgrounds\b/i.test(l))) return "the direction fills its sections with solid colour";
  return "";
}

/** The hero recipe's back layer when it is a surface of its own (a grid, a texture, a glow, a gradient canvas). */
export function heroSurfaceLayer(layers: string[]): string | undefined {
  const l = layers[0] ?? "";
  return /\b(?:grid|texture|grain|noise|glow|gradient|dots|halftone|swoosh)\b/i.test(l) ? l : undefined;
}

/** The UI is square everywhere (a 0px direction): recipe radii give way to it. */
export const sharpUi = (dna: DesignDNA) => dna.ui.radius.button === 0 && dna.ui.radius.card === 0 && dna.ui.radius.image === 0;
/** A recipe or motif that still rounds something (a radius in px under 100, a "rounded" panel or frame). */
export const ROUNDED = /border-radius:\s*[1-9]\d?px|\brounded (?:panel|card|frame|corners|tiles?|hero frame)\b|\bone big rounded\b|\d+px corners\b/i;

// ---------- the self-check: a generated spec must not contradict itself ----------


export interface Conflict { rule: string; detail: string }

/**
 * Every class of contradiction the showcase builds found inside one spec: italic asked of a face with no italic,
 * gradients under a direction that bans them, count-ups from 0 against the anti-slop rule, "one inverted band" against
 * a direction whose rhythm is inversion, a reading-progress bar on a landing page, a pale --border on an ink-outline
 * direction, two history sections, a photo-carried recipe in a section the imagery plan leaves photo-free, a gentle
 * story with a pinned phone plan, a page rhythm the page can't have, recipes picked against their own rules, and a
 * stated price with nowhere to go. Used by the tests over many generated specs; empty means consistent.
 */
export function specConflicts(d: Direction, brief: Brief, dna: DesignDNA, spec: string): Conflict[] {
  const out: Conflict[] = [];
  const add = (rule: string, detail: string) => out.push({ rule, detail });
  const bans = directionBans(d);
  const ty = dna.typography;
  // One "## " block of the spec, up to the next one.
  const block = (head: string) => { const i = spec.indexOf(`\n## ${head}`); if (i < 0) return ""; const j = spec.indexOf("\n## ", i + 4); return spec.slice(i, j < 0 ? undefined : j); };
  const hero = block("Hero — ");
  const noItalic = !!ty && (!ty.display.italics || bans.italic || [...(ty.system?.type.rules ?? []), ty.system?.type.headlineCopy ?? ""].some((r) => /never italici|no italics/i.test(r)));
  const emphasis = (hero.match(/\*\*Emphasis:\*\*[^\n]*/)?.[0] ?? "").replace(/\(no italic[^)]*\)/gi, "");
  if (noItalic && /\bitalic\b/i.test(emphasis)) add("italic", `the hero asks for italic but ${ty!.display.family} has none or the rules forbid it`);
  if (bans.gradients) {
    for (const p of dna.motion?.patterns ?? []) if (/gradient/i.test(`${p.id} ${p.name}`)) add("gradient", `motion pattern ${p.id} under ${d.id}`);
    if (dna.background && /gradient|aurora|glow|rays|silk/i.test(dna.background.recipe.id) && !dna.background.asked) add("gradient", `background ${dna.background.recipe.id} under ${d.id}`);
    for (const x of [dna.hero, dna.footer]) if (!x.asked && x.recipe.looks?.includes("gradient")) add("gradient", `${x.recipe.id} is a gradient look under ${d.id}`);
    for (const [name, text] of [["hero", hero], ["footer", block("Footer — ")]] as const) if (/gradient/i.test(text) && !/Direction override/.test(text)) add("gradient", `the ${name} block mentions a gradient with no override`);
  }
  for (const line of spec.split("\n")) {
    if (!/^#/.test(line) && /count(?:s|-)? ?ups?\b|counts? up\b/i.test(line) && !/80%|never from 0|from 0 on every stat/i.test(line)) add("count-up", line.trim().slice(0, 90));
  }
  if (d.layout.some((l) => /inversion as the main rhythm/i.test(l)) && /at most ONE inverted band/.test(spec)) add("inversion", `${d.id} inverts as rhythm but the colour system allows one band`);
  if (/landing/i.test(brief.pageType ?? "") && dna.motion?.patterns.some((p) => p.id === "scroll-progress-bar")) add("progress-bar", "reading-progress bar on a landing page");
  if (contrast(d.palette.light.border, d.palette.light.bg) >= 3 && contrast(dna.color.light.border, dna.color.light.bg) < 3) add("border", `${d.id} draws in ink outlines but --border is ${dna.color.light.border}`);
  const history = dna.layout.sections.filter((s) => HISTORY_IDS.has(s.pattern.id)).map((s) => s.pattern.id);
  if (history.length > 1) add("history", history.join(", "));
  for (const s of dna.layout.sections) if (s.pattern.photoCarried && dna.imagery.noImage.includes(s.slot)) add("imagery", `${s.slot} (${s.pattern.id}) is carried by photos but the plan gives it none`);
  if (dna.footer.recipe.excludeWhen?.includes("no-photos") && !dna.imagery.shots.some((x) => x.slot === "footer")) add("imagery", `footer ${dna.footer.recipe.id} needs a photo the plan doesn't list`);
  if (dna.story?.gentle) {
    const story = block("Motion story — ");
    if (/\*\*Phone:\*\*[^\n]*\b(?:short-)?pin(?:s|ned)?\b(?![^\n]*no pin)/i.test(story)) add("story", "gentle story with a pinned phone plan");
  }
  const pins = !!(dna.features?.recipe.pins || dna.story?.pins || dna.process?.recipe.pins || dna.motion?.moments.some((m) => m.moment.pins || m.moment.sticks));
  const holders = [dna.features?.recipe.pins ? "features" : "", dna.story?.pins ? "story" : "", dna.process?.recipe.pins ? "process" : "", ...(dna.motion?.moments ?? []).filter((m) => m.moment.pins || m.moment.sticks).map((m) => m.moment.id)].filter(Boolean);
  if (holders.length > 1) add("pins", `more than one section holds the screen: ${holders.join(", ")}`);
  if (pins && dna.layout.rhythm?.id === "rhythm-sticky-stack") add("rhythm", "sticky-stack rhythm on a page that already pins a section");
  if (dna.layout.sections.length >= 8 && dna.layout.rhythm?.id === "rhythm-compact-utility") add("rhythm", "compact utility rhythm on a long page");
  for (const s of dna.layout.sections) if (/enough (?:website|scrolling)|still here\?|made it this far/i.test(`${s.pattern.wireframe ?? ""} ${s.pattern.description}`)) add("copy", `${s.pattern.id} models a self-aware closer the copy rules ban`);
  const facts = briefFacts(brief, dna.niche?.id);
  const picks: Array<[string, { asked: boolean; recipe: { id: string; excludeWhen?: ExcludeRule[] } } | undefined]> = [["features", dna.features], ["footer", dna.footer], ["stats", dna.stats], ["pricing", dna.pricing], ["faq", dna.faq], ["process", dna.process], ["contact", dna.contact], ["nav", dna.nav]];
  for (const [slot, x] of picks) {
    const why = x && !x.asked ? excludedBy(x.recipe.excludeWhen, facts) : undefined;
    if (why) add("exclusion", `${slot} ${x!.recipe.id} picked although ${why}`);
  }
  // Recipes and patterns picked against their own structured "don't use when".
  for (const [slot, x] of [["hero", dna.hero], ["team", dna.team], ["testimonials", dna.testimonials]] as const) {
    const why = x && !x.asked ? excludedBy((x.recipe as { excludeWhen?: ExcludeRule[] }).excludeWhen, facts) : undefined;
    if (why) add("exclusion", `${slot} ${x!.recipe.id} picked although ${why}`);
  }
  for (const s of dna.layout.sections) { const why = patternExcluded(s.pattern.id, facts); if (why) add("exclusion", `${s.slot} ${s.pattern.id} picked although ${why}`); }
  for (const p of dna.motion?.patterns ?? []) { const why = patternExcluded(p.id, facts); if (why) add("exclusion", `motion ${p.id} picked although ${why}`); }
  if (ty?.system) { const why = patternExcluded(ty.system.emphasis.id, facts); if (why) add("exclusion", `emphasis ${ty.system.emphasis.id} picked although ${why}`); }
  // Palette: body text on every surface the palette names, and no hue the direction bans (unless the brand chose it).
  for (const mode of ["light", "dark"] as const) {
    const P = dna.color[mode];
    for (const [fg, bg] of [["text", "bg"], ["text", "surface"], ["accentText", "accent"]] as const) {
      const c = contrast(P[fg], P[bg]);
      if (c < 4.5) add("contrast", `${mode} ${fg} on ${bg} is ${c.toFixed(2)}:1`);
    }
  }
  if (!/#[0-9a-f]{3,6}\b/i.test(brief.brand ?? "")) {
    for (const role of ["primary", "secondary"] as const) {
      const hex = dna.color.scales[role]?.source;
      if (hex && bannedHue(hex, bans)) add("palette", `${role} ${hex} is a hue ${d.id} bans`);
    }
  }
  // One page grid, wide enough for the sections it holds.
  if (dna.layout.sections.length >= 7 && /single[- ]column|one centred column/i.test(`${dna.layout.grid?.id} ${dna.layout.grid?.description}`)) add("grid", `${dna.layout.grid?.id} for ${dna.layout.sections.length} sections`);
  if (d.layout.some((l) => DIRECTION_GRID.test(l)) && dna.layout.grid?.id !== "grid-direction") add("grid", `${d.id} has its own grid rule but the page composition names ${dna.layout.grid?.id}`);
  // Imagery: every photo a chosen recipe or motion pattern needs is in the plan.
  const shotsOf = (slot: string) => dna.imagery.shots.filter((x) => x.slot === slot).reduce((n, x) => n + x.count, 0);
  const owned = (slot: string) => dna.motion?.moments.some((m) => m.slot === slot);
  for (const s of dna.layout.sections) {
    const need = RECIPE_IMAGES[s.pattern.id];
    if (need && !owned(s.slot) && shotsOf(s.slot) < need.count) add("imagery", `${s.slot} ${s.pattern.id} needs ${need.count} photos, the plan lists ${shotsOf(s.slot)}`);
  }
  for (const p of dna.motion?.patterns ?? []) {
    const need = PER_ITEM[p.id];
    const slot = need?.slots.find((x) => dna.layout.sections.some((s) => s.slot === x));
    if (need && slot && !owned(slot) && shotsOf(slot) < need.count) add("imagery", `${p.id} needs ${need.count} photos in ${slot}, the plan lists ${shotsOf(slot)}`);
  }
  const heroP = dna.layout.sections.find((s) => s.slot === "hero")?.pattern;
  if (heroP?.shot && (heroP.images ?? 0) > 0 && !owned("hero") && shotsOf("hero") < (heroP.images ?? 0)) add("imagery", `hero ${heroP.id} is built on ${heroP.images} images, the plan lists ${shotsOf("hero")}`);
  const head = spec.match(/## Imagery — (\d+) images? \(budget (\d+)–(\d+)/);
  if (head && +head[1] > +head[3]) add("imagery", `the plan lists ${head[1]} images against a budget of ${head[2]}–${head[3]}`);
  // Fonts: every weight the spec names for a family is one its link loads.
  if (ty) {
    const loaded = ty.loaded ?? {};
    const need: Array<[string, number]> = [];
    if (ty.system) need.push([ty.display.family, ty.system.h1Weight], [ty.display.family, ty.system.h2Weight], [ty.body.family, ty.system.bodyWeight]);
    for (const part of (ty.pairing.setting?.labelStyle ?? "").split(/;\s*/)) {
      const f = [ty.display, ty.body, ty.accent, ty.mono].find((x) => x && part.startsWith(x.family));
      const w = Number(part.match(/\b([1-9]00)\b(?![\w%])/)?.[1] ?? 0);
      if (f && w && f.weights.includes(w)) need.push([f.family, w]);
    }
    for (const [fam, w] of need) if (loaded[fam]?.length && !loaded[fam].includes(w)) add("font-weight", `${fam} ${w} is used but the link loads ${loaded[fam].join("/")}`);
  }
  // Type sizes: one owner each.
  const typeSys = spec.slice(spec.indexOf("### Type system"), spec.indexOf("### Section labels"));
  if (/footer wordmark/i.test(typeSys) && !/\bwordmark\b|cropped name|brand name[^.]*full width|name[^.]*(?:huge|giant)/i.test(`${dna.footer.recipe.summary} ${dna.footer.recipe.brand}`)) add("type", `the type system asks for a footer wordmark but ${dna.footer.recipe.id} sets its own brand size`);
  // Copy from another niche.
  const said = [brief.product, brief.goal, brief.nav].filter(Boolean).join(" ");
  const adds = spec.match(/\*\*This brief adds:\*\*[^\n]*/)?.[0] ?? "";
  if (/\bBook\b|'Reserve/.test(adds) && !/\b(?:book(?:ing)?s?|appointments?|reserv\w*|tables?|classes|consultations?|viewings?|test drives?|slots?)\b/i.test(said) && /\b(?:order|shop|store|buy|app|software|platform)\b/i.test(said)) add("nav", "a Book button for a brief that sells and never asked to book");
  const footerBlockText = block("Footer — ");
  if (dna.niche?.id !== "hotel-travel" && /Experiences|Destinations|traveller/.test(footerBlockText)) add("footer", "travel wording in a non-travel footer");
  if (/star rating with a (?:real )?review count|small star rating/i.test(footerBlockText) && !/\b(?:reviews?|rated|ratings?|stars?)\b/i.test(said)) add("footer", "a star rating in the footer for a brief with no reviews");
  if (/\b[Pp]hone and email (?:in large type|at \d)/.test(footerBlockText) && !/(?:\+?\d[\d\s-]{8,}\d)|\b(?:call us|call now|phone|tel(?:ephone)?|landline|helpline|hotline|uan|whatsapp)\b/i.test(said)) add("footer", "the footer's big slot is a phone number the brief doesn't have");
  // Round three: content the brief doesn't have is a labelled sample, and page-level rules outrank the recipes.
  const testi = block("Testimonials — ");
  const t = dna.testimonials?.recipe;
  if (t && (!facts.quotes || (t.needs.includes("ratings") && !facts.reviews) || (t.needs.includes("results") && !facts.cases)) && !/\*\*Sample content:\*\*/.test(testi)) add("sample", `${t.id} is built on quotes, scores or results the brief doesn't give, and the spec never says to label them as samples`);
  if (/The email address itself/.test(dna.footer.recipe.closingBand) && !facts.email && !/\[REPLACE\] hello@/.test(footerBlockText)) add("footer", `${dna.footer.recipe.id}'s headline is an email the brief doesn't give, with no placeholder`);
  const standIn = spec.match(/\*\*No photos from the client[^\n]*/)?.[0] ?? "";
  if (!facts.ownPhotos && ownShotRows(dna.imagery).length && !standIn) add("imagery", "the plan asks for photos of this business's own place, work or people, which the brief doesn't have");
  for (const x of dna.imagery.shots) if (/all photos or all drawn/i.test(x.subject) && /\ba row without one\b/i.test(x.subject)) add("imagery", `${x.slot}: ${x.count} photos under an all-or-none rule that lets rows go without one`);
  const budget = accentBudget(d, dna);
  const asks = accentAskers(spec);
  if (budget && asks.length > budget.n && !/\*\*Accent budget \([^)]*\) beats the recipes:\*\*/.test(spec)) add("accent", `${asks.join(", ")} ask for the accent; the page allows ${budget.n}`);
  if (dna.background?.slot === "page" && opaqueSections(d, dna) && !/\*\*Opaque sections\*\*/.test(block("Background — "))) add("background", `${dna.background.recipe.id} is a fixed layer behind sections that are opaque (${opaqueSections(d, dna)})`);
  if (dna.background && ["hero", "page"].includes(dna.background.slot) && heroSurfaceLayer(dna.hero.recipe.layers) && !/\*\*One surface:\*\*/.test(hero)) add("background", `the hero draws its own surface (${heroSurfaceLayer(dna.hero.recipe.layers)}) under the ${dna.background.recipe.id} background`);
  if (sharpUi(dna) && ROUNDED.test(spec.slice(spec.indexOf("\n## Layout"), spec.indexOf("\n## Never do"))) && !/\*\*0px wins over the recipes:\*\*/.test(spec)) add("radius", `${d.id} is 0px but a recipe or motif still rounds something`);
  // Round five: honest picks and one rule per thing, wherever a recipe would print another.
  if (dna.testimonials && !dna.testimonials.asked) { const why = excludedBy(dna.testimonials.recipe.redrawWhen, facts); if (why) add("exclusion", `testimonials ${dna.testimonials.recipe.id} is built on what the brief lacks (${why})`); }
  if (dna.stats && !dna.stats.asked && heroShowsNumbers(dna.hero.recipe) && facts.figures <= 4) add("stats", `${dna.stats.recipe.id} repeats the figures of the hero's number row (${dna.hero.recipe.id})`);
  const footNote = footerBlockText.replace(/\n- \*\*For this brief:\*\*[^\n]*/, "");
  if (!facts.email && /\bThe email address itself\b/.test(footNote)) add("footer", `${dna.footer.recipe.id}'s headline is an email placeholder, the biggest text on the page`);
  if (!facts.email && showsEmail(footNote) && !/\[REPLACE\] hello@your-domain[^\n]*not a mailto: link/.test(footerBlockText)) add("footer", `${dna.footer.recipe.id} shows an email the brief doesn't give, with no plain-text placeholder`);
  if (!/\b(?:instagram|insta|facebook|tiktok|youtube|linkedin|twitter|x\.com|threads|pinterest|social)\b|@\w{3,}/i.test(said) && /\bsocial (?:icons|links)\b|\bsocials\b|\bFollow us\b/i.test(footNote)) add("footer", "the footer asks for social icons the brief never names");
  const sampleN = testi.match(/write (\d+) believable samples/)?.[1];
  const phoneShows = testi.match(/\b(\d+) (?:\w+ )?(?:reviews|quotes|testimonials)\b[^\n]*Show more/)?.[1];
  if (sampleN && phoneShows && +phoneShows >= +sampleN && !/'Show more' waits/.test(testi)) add("sample", `${sampleN} samples, then a phone plan that shows ${phoneShows} and 'Show more'`);
  if (/score, count and sources? (?:is|are) a labelled sample/.test(spec)) add("sample", "a score rule that lets a sample number stand in (the rule is a placeholder, never a number)");
  if (heroProofLine(dna.hero.recipe, facts) && !/\*\*Proof numbers:\*\*/.test(hero)) add("sample", `${dna.hero.recipe.id} prints a rating or a count the brief doesn't give, with no placeholder rule`);
  if (!facts.releases && dna.layout.sections.some((x) => x.pattern.id === "changelog-on-homepage") && !/changelog-on-homepage[^\n]*\n[^\n]*\n\s*\*\*Sample content:\*\*|\*\*Sample content:\*\* the brief names no releases/.test(spec)) add("sample", "a changelog with no releases in the brief and no sample rule");
  const imagerySec = block("Imagery — ");
  if (/never trim them/.test(imagerySec) && /draw every thumb|Without the asset|or fewer photos/.test(spec)) add("imagery", "the plan says never trim the photos while a row offers a fallback or fewer photos");
  if (standIn) {
    const missing = ownShotRows(dna.imagery).filter((r) => !standIn.includes(r));
    if (missing.length) add("imagery", `the stand-in line misses ${missing.join(", ")}`);
    if (!/Wikimedia Commons/.test(standIn)) add("imagery", "the stand-in line names no source for real photos of a named place");
  }
  if (/never fake sepia/.test(spec) && /\bsepia photo\b/.test(spec)) add("imagery", "a sepia photo in a wireframe while the plan says never fake sepia");
  const said_ = [brief.product, brief.content, brief.goal].filter(Boolean).join(" ");
  for (const m of spec.matchAll(/\bSince (19xx|(?:19|20)\d\d)\b/gi)) if (!said_.includes(m[1])) add("copy", `'Since ${m[1]}' is not a year the brief gives`);
  if (dna.niche && !UI_NICHES.has(dna.niche.id) && /software: mostly product UI/.test(imagerySec)) add("imagery", `the software image note on a ${dna.niche.id} page`);
  if (dna.niche && UI_NICHES.has(dna.niche.id) && /\bhero \| \d+ \| [^|]*studio shot/.test(imagerySec)) add("imagery", "a studio photo for a software hero (it shows its own UI, drawn)");
  if (/trimmed because the brand reads quiet/.test(imagerySec) && brief.vibe && !expandVibe(brief.vibe).some((v) => QUIET.includes(v.toLowerCase()))) add("imagery", "'the brand reads quiet' for a brief that asks for a loud one");
  if (dna.niche?.id !== "health-clinic" && /\b(?:Dentists|Hygienists|registration numbers|Book an appointment)\b/.test(block("Team — "))) add("team", "clinic wording in another niche's team section");
  const stuck = spec.match(/Stick only sections[^:]*: here ([^;]+);/)?.[1] ?? "";
  for (const x of focusableSlots(dna)) if (new RegExp(`\\*\\*${x}\\*\\*`).test(stuck)) add("rhythm", `the sticky stack sticks ${x}, which holds links or a button`);
  const components = block("Components");
  if (/\*\*Accent budget/.test(spec) && components.split("\n").some((l) => INK_BUTTON.test(l.replace(/^- /, "")) && !/Accent budget/.test(l))) add("accent", "the components line gives the main button a colour the accent budget gives the accent");
  if (/\*\*Accent budget[^\n]*ink or a primary shade\./.test(spec)) add("accent", "the accent budget lets any primary shade (even a near one) stand in for the accent");
  if (statedPrices([brief.product, brief.content].filter(Boolean).join(" ")).length && (!/\*\*Stated price:\*\*/.test(spec) || !dna.layout.sections.some((s) => s.slot === "pricing" || s.slot === "menu-list" || s.slot === "product-grid"))) add("price", "the brief states a price the page has no place for");
  return out;
}
