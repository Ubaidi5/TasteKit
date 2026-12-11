// What a direction forbids, read from its own "avoid" list, so every layer that adds a surface, a footer, a hero or
// a motion pattern can honour it (a neo-brutalist page that bans gradients used to get a gradient footer scrim and a
// drifting gradient). Plus the page-level rules that keep a spec from contradicting itself (one history section).

import { type Direction } from "../data/directions.js";
import { contrast } from "./color.js";
import { briefFacts, excludedBy, type ExcludeRule } from "./exclusions.js";
import { statedPrices, type Brief } from "./brief-utils.js";
import type { DesignDNA } from "./compose.js";

export interface DirectionBans {
  /** "Gradients" in the direction's never-do list (not a narrower "purple-to-blue gradients") */
  gradients: boolean;
  /** soft, blurry shadows and frosted glass */
  softness: boolean;
  /** the serif is never italicised / no italics */
  italic: boolean;
}

export function directionBans(d?: Direction): DirectionBans {
  const avoid = d?.avoid ?? [];
  const rules = [...(d?.fonts.rules ?? []), ...(d?.avoid ?? [])].join(" ");
  return {
    gradients: avoid.some((a) => /^gradients?\b/i.test(a.trim())),
    softness: avoid.some((a) => /^soft (?:blurry )?shadows\b/i.test(a.trim())),
    italic: /\bnever italici[sz]ed\b|\bno italics?\b|never (?:in )?italic\b/i.test(rules),
  };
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

/** Sections that tell the business's history. A page gets one; three in a row repeat each other. */
export const HISTORY_IDS = new Set(["milestone-line", "since-year", "company-timeline", "story-heritage-block-thumb-row", "story-timeline-alternating-years"]);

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
  const pins = !!(dna.features?.recipe.pins || dna.story?.pins || dna.process?.recipe.pins || dna.motion?.moments.some((m) => m.moment.pins));
  if (pins && dna.layout.rhythm?.id === "rhythm-sticky-stack") add("rhythm", "sticky-stack rhythm on a page that already pins a section");
  if (dna.layout.sections.length >= 8 && dna.layout.rhythm?.id === "rhythm-compact-utility") add("rhythm", "compact utility rhythm on a long page");
  for (const s of dna.layout.sections) if (/enough (?:website|scrolling)|still here\?|made it this far/i.test(`${s.pattern.wireframe ?? ""} ${s.pattern.description}`)) add("copy", `${s.pattern.id} models a self-aware closer the copy rules ban`);
  const facts = briefFacts(brief, dna.niche?.id);
  const picks: Array<[string, { asked: boolean; recipe: { id: string; excludeWhen?: ExcludeRule[] } } | undefined]> = [["features", dna.features], ["footer", dna.footer], ["stats", dna.stats], ["pricing", dna.pricing], ["faq", dna.faq], ["process", dna.process], ["contact", dna.contact], ["nav", dna.nav]];
  for (const [slot, x] of picks) {
    const why = x && !x.asked ? excludedBy(x.recipe.excludeWhen, facts) : undefined;
    if (why) add("exclusion", `${slot} ${x!.recipe.id} picked although ${why}`);
  }
  if (statedPrices([brief.product, brief.content].filter(Boolean).join(" ")).length && (!/\*\*Stated price:\*\*/.test(spec) || !dna.layout.sections.some((s) => s.slot === "pricing" || s.slot === "menu-list" || s.slot === "product-grid"))) add("price", "the brief states a price the page has no place for");
  return out;
}
