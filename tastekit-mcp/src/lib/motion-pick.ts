// Motion as a seeded DNA layer. Motion systems + patterns come from phase-2 research
// (award sites, 631 measured Webflow interactions, vetted WebGL recipes), so two brands
// in the same direction no longer get the same 4 animations.

import { type Direction } from "../data/directions.js";
import { tokenize, type MotionLevel } from "./brief-utils.js";
import { library, type MotionPattern, type MotionSystem, type SectionPattern } from "./library.js";
import { MOMENTS, type Moment } from "../data/moments.js";
import { pickWeighted } from "./seed.js";
import { patternExcluded, type BriefFacts } from "./exclusions.js";
import { expandVibe, groupFit, vibeGroups } from "./taste.js";

const overlap = (a: string[] = [], b: string[] = []) => {
  const s = new Set(b.map((x) => x.toLowerCase()));
  return a.filter((x) => s.has(x.toLowerCase())).length;
};
const RANK = { subtle: 1, expressive: 2, cinematic: 3 } as const;

export interface MotionDNA {
  system: MotionSystem;
  easing: string;
  patterns: MotionPattern[];
  webgl?: MotionPattern;
  /** signature scroll moments, each bound to one section of this page */
  moments: Array<{ moment: Moment; slot: string; pattern?: SectionPattern; asked: boolean }>;
}

/** Section patterns built from type alone: no room for a photo moment. */
export const TEXT_ONLY = /\bno (?:images?|photos?|thumbnails?)\b|\b(?:type|text)[- ]only\b|\bcredits?[- ]roll|\bword ?list\b|\binline text list\b|\bnames? (?:index|list)\b|\bmarquee of names\b/i;

/** GSAP patterns that pin a section; dropped when a signature moment already pins one. */
const PINNING = new Set(["pinned-steps", "horizontal-scroll-section", "sticky-cards-stack"]);

/**
 * Pick the page's signature moments. Optional by design: subtle/none briefs get none unless they ask
 * for one by name; expressive gets up to 2, cinematic up to 3. Each owns one free section, and at most
 * ONE moment per page pins the screen (two pinned sections make the scroll feel hijacked).
 */
export function pickMoments(opts: {
  level: MotionLevel;
  vibe: string | undefined;
  nicheId?: string;
  briefText: string;
  sections: Array<{ slot: string; pattern: SectionPattern }>;
  rand: () => number;
  /** the hero is already owned (e.g. by a WebGL signature) */
  heroTaken?: boolean;
  /** the page has a motion story (a scroll-driven product story): it counts as one moment, and when it pins, no
   *  moment pins */
  story?: { pins: boolean };
}): MotionDNA["moments"] {
  if (opts.level === "none") return [];
  const lvl = RANK[opts.level];
  const vibe = new Set(expandVibe(opts.vibe).map((t) => t.toLowerCase()));
  const taken = new Set<string>(opts.heroTaken ? ["hero"] : []);
  // A photo moment never lands on a section whose pattern is type-only (a credits roll, a name list):
  // the moment would need photos the section's own design and the imagery plan both leave out.
  const holds = (m: Moment, slot: string) => {
    if (!m.minImages) return true;
    const p = opts.sections.find((x) => x.slot === slot)?.pattern;
    return !p || !TEXT_ONLY.test(`${p.id} ${p.name} ${p.description}`);
  };
  const slotFor = (m: Moment) => m.slots.find((s) => !taken.has(s) && opts.sections.some((x) => x.slot === s) && holds(m, s));
  const scored = MOMENTS.map((m) => {
    const asked = m.asks.test(opts.briefText);
    const nicheFit = !!opts.nicheId && m.bestFor.includes(opts.nicheId);
    const vibeFit = m.personality.filter((p) => vibe.has(p)).length;
    // Unasked moments need the niche AND the vibe to point at them, so one moment doesn't land on every site.
    const score = (asked ? 10 : 0) + (nicheFit ? 3 : 0) + 2 * vibeFit;
    return { m, asked, score, fits: nicheFit && vibeFit >= 1 };
  }).filter((x) => x.asked || (RANK[x.m.minLevel] <= lvl && x.fits && x.score >= 5));
  const max = Math.max(0, (lvl >= 3 ? 3 : lvl === 2 ? 2 : 0) - (opts.story ? 1 : 0));
  const out: MotionDNA["moments"] = [];
  // A sticky stack holds the screen too: it never shares a page with a pinned moment or a pinned story.
  const pinned = () => !!opts.story?.pins || out.some((x) => x.moment.pins || x.moment.sticks);
  const holdsScreen = (m: Moment) => m.pins || !!m.sticks;
  // Asked-for moments first (always, up to 2, still only one that pins), then seeded picks up to the level's budget.
  for (const x of scored.filter((y) => y.asked)) {
    if (out.length >= 2) break;
    if (holdsScreen(x.m) && pinned()) continue;
    // Asked for but no matching section on this page: add one for it.
    const slot = slotFor(x.m) ?? (x.m.slots[0] === "hero" ? undefined : `${x.m.slots[0]} (new section — add it)`);
    if (!slot) continue;
    taken.add(slot);
    out.push({ moment: x.m, slot, pattern: opts.sections.find((s) => s.slot === slot)?.pattern, asked: true });
  }
  let pool = scored.filter((y) => !y.asked);
  while (out.length < max && pool.length) {
    const pick = pickWeighted(pool.filter((y) => slotFor(y.m) && !(holdsScreen(y.m) && pinned())).map((y) => ({ item: y, score: y.score })), opts.rand, 4, 2);
    if (!pick) break;
    const slot = slotFor(pick.m)!;
    taken.add(slot);
    out.push({ moment: pick.m, slot, pattern: opts.sections.find((s) => s.slot === slot)?.pattern, asked: false });
    pool = pool.filter((y) => y !== pick);
  }
  return out;
}

export function getPattern(id: string): MotionPattern | undefined {
  return library().motion.patterns.find((p) => p.id === id);
}

/** How intense a system is: the strongest level among its patterns (WebGL excluded). */
function intensity(s: MotionSystem): number {
  return Math.max(1, ...s.patternIds.map((id) => RANK[getPattern(id)?.level ?? "subtle"]));
}

export function pickMotion(opts: {
  vibe: string | undefined;
  direction?: Direction;
  nicheId?: string;
  level: MotionLevel;
  rand: () => number;
  /** product + audience + goal, to honour recipes' "avoid when" scope notes */
  briefText?: string;
  /** the page's sections, so signature moments can be bound to one */
  sections?: Array<{ slot: string; pattern: SectionPattern }>;
  /** full brief text (incl. vibe, references, motion answer) to catch explicit asks */
  askText?: string;
  /** the page's motion story, if any (see pickMoments) */
  story?: { pins: boolean };
  /** the brief's page type (a landing page never gets a reading-progress bar) */
  pageType?: string;
  /** the brief's facts: a pattern whose own rule holds (grain over small text on a serious brand) is out */
  facts?: BriefFacts;
}): MotionDNA | null {
  const M = library().motion;
  if (opts.level === "none" || !M.systems.length) return null;
  const lvl = RANK[opts.level];
  const groups = vibeGroups(opts.vibe);
  const dirWords = opts.direction ? [...opts.direction.keywords, ...tokenize(opts.direction.motion.personality)] : [];
  const nicheFit = (ids: string[]) => (opts.nicheId ? ids.filter((id) => getPattern(id)?.bestFor.includes(opts.nicheId!)).length : 0);

  const system = pickWeighted(
    M.systems.map((s) => {
      const gap = intensity(s) - lvl;
      return {
        item: s,
        score:
          groupFit(groups, s.personality) * 3 +
          overlap(s.personality, dirWords) * 1.2 +
          Math.min(nicheFit(s.patternIds), 3) * 1.5 +
          (gap > 0 ? -2.5 * gap : 0) + // a cinematic system for a "subtle" brief
          (gap < -1 ? -1 : 0),
      };
    }),
    opts.rand,
    4,
    2.5,
  )!;

  // Each recipe says when NOT to use it ("Organic/warm brands", "calm/trust-based", "Local businesses"…). Honour it.
  const vibeTags = new Set(expandVibe(opts.vibe).map((t) => t.toLowerCase()));
  const avoidHits = (p: MotionPattern) => Math.min(2, [...new Set(tokenize(p.avoidWhen.toLowerCase()).map((w) => w.replace(/s$/, "")))].filter((w) => w.length > 3 && vibeTags.has(w)).length);
  const global = /\b(?:global|worldwide|international|countries|abroad|cross-border|shipping|logistics|remittances?|airlines?|export)\b/i.test(opts.briefText ?? "");
  const outOfScope = (p: MotionPattern) => /local business/i.test(p.avoidWhen) && !global;
  // Sideways scrolling only when the user asks for it: as a default it landed on half the sites and felt hijacked.
  const askedSideways = !!MOMENTS.find((m) => m.id === "horizontal-rail")?.asks.test(opts.askText ?? opts.briefText ?? "");
  // A direction that bans gradients gets no drifting gradient; a landing page gets no reading-progress bar (its own
  // recipe says it only means something on long reads).
  const noGradient = !!opts.direction?.avoid.some((a) => /^gradients?\b/i.test(a.trim()));
  const landing = /\blanding\b/i.test(opts.pageType ?? "");
  const allowed = (p: MotionPattern) => !(opts.facts && patternExcluded(p.id, opts.facts)) && !(noGradient && /gradient/i.test(`${p.id} ${p.name}`)) && !(landing && p.id === "scroll-progress-bar") && RANK[p.level] <= lvl && p.group !== "webgl" && (p.id !== "smooth-scroll-lenis" || opts.level === "cinematic") && (p.id !== "horizontal-scroll-section" || askedSideways);
  const score = (p: MotionPattern) =>
    -3 * avoidHits(p) +
    groupFit(groups, p.personality) * 2 + overlap(p.personality, system.personality) + (opts.nicheId && p.bestFor.includes(opts.nicheId) ? 2 : 0) + overlap(p.personality, dirWords) * 0.5;

  // The system's patterns, minus niche-specific ones that don't fit this brand.
  const chosen: MotionPattern[] = system.patternIds
    .map(getPattern)
    .filter((p): p is MotionPattern => !!p && allowed(p))
    .filter((p) => !opts.nicheId || !p.bestFor.length || p.bestFor.includes(opts.nicheId) || score(p) >= 2);
  const has = (g: string) => chosen.some((p) => p.group === g);
  const add = (pool: MotionPattern[]) => {
    const p = pickWeighted(pool.filter((x) => allowed(x) && !chosen.includes(x)).map((x) => ({ item: x, score: score(x) })), opts.rand, 3, 2.5);
    if (p) chosen.push(p);
  };
  // Every page gets one considered hover behaviour; expressive+ pages one reveal for text or images.
  if (!has("micro")) add(M.patterns.filter((p) => p.group === "micro" && /hover|button|link/i.test(`${p.trigger} ${p.id}`)));
  if (lvl >= 2 && !has("text") && !has("image")) add(M.patterns.filter((p) => p.group === "text" || p.group === "image"));
  let patterns = chosen.slice(0, lvl === 1 ? 4 : 5);

  // WebGL only where the brief wants spectacle and a recipe really fits the brand.
  let webgl: MotionPattern | undefined;
  const wantsSpectacle = lvl === 3 || (lvl === 2 && groups.some((g) => g.some((t) => ["cinematic", "futuristic", "immersive", "techy", "dramatic", "experimental"].includes(t))));
  if (wantsSpectacle) {
    const pool = M.patterns
      .filter((p) => p.group === "webgl" && RANK[p.level] <= lvl && !outOfScope(p))
      .map((p) => ({ item: p, score: -3 * avoidHits(p) + groupFit(groups, p.personality) * 3 + (opts.nicheId && p.bestFor.includes(opts.nicheId) ? 3 : 0) + overlap(p.personality, system.personality) }))
      .filter((x) => x.score >= 4);
    webgl = pickWeighted(pool, opts.rand, 3, 2);
  }

  const easing = system.description.match(/cubic-bezier\([^)]+\)/)?.[0] ?? opts.direction?.motion.easing.match(/cubic-bezier\([^)]+\)/)?.[0] ?? "cubic-bezier(.25,1,.5,1)";
  const moments = pickMoments({ level: opts.level, vibe: opts.vibe, nicheId: opts.nicheId, briefText: opts.askText ?? opts.briefText ?? "", sections: opts.sections ?? [], rand: opts.rand, heroTaken: !!webgl, story: opts.story });
  // One pinning mechanism per page: a moment (or the motion story) that pins replaces the GSAP pinned patterns.
  if (opts.story?.pins || moments.some((x) => x.moment.pins || x.moment.sticks)) patterns = patterns.filter((p) => !PINNING.has(p.id));
  return { system, easing, patterns, webgl, moments };
}
