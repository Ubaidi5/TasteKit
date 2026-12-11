// Copy layer. Measured on 43 real homepages vs TasteKit's 6 generated pages (research/copy):
// generated copy doesn't read as AI because of buzzwords (real sites use more of those) but because
// of SHAPE — 2-word section heads, stacked fragments, mirrored pairs, ", not X", "people who…",
// friendly-aside headings. This module teaches the shape real writers use and detects the tells.

import type { Brief } from "./brief-utils.js";
import { library, type CopyPattern, type Niche } from "./library.js";
import { pickManyWeighted } from "./seed.js";
import { expandVibe } from "./taste.js";

// ---------- detection ----------

const decode = (s: string) =>
  s.replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&#x27;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"').replace(/&mdash;/g, "—").replace(/&ndash;/g, "–");
const strip = (s: string) => decode(s.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();

export function headlines(code: string): string[] {
  const clean = code.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  return [...clean.matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => strip(m[2])).filter((h) => h && h.length < 160);
}

/** Visible body text (no headings, scripts, styles), split into sentences. */
export function bodySentences(code: string): string[] {
  const body = code
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<h[1-3]\b[\s\S]*?<\/h[1-3]>/gi, " ");
  return strip(body).split(/(?<=[.!?])\s+(?=[A-Z0-9"“'‘])/).map((s) => s.trim()).filter((s) => s.split(" ").length >= 3);
}

const words = (s: string) => s.replace(/[^\p{L}\p{N}'’\s-]/gu, " ").split(/\s+/).filter(Boolean);
const segments = (h: string) => h.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);

/** Disclaimers the law asks for ("General information, not legal advice", "software, not a tax adviser") are not a
 *  rhetorical ", not X": take them out before looking for one. Nor is an honest label on a stand-in or a sample
 *  ("Stand-in photo, not our office", "Sample review, not a real customer"). */
const disclaimersOut = (s: string) => s.replace(/\b(?:stand-?in|stock|sample|illustrative|example|placeholder)\b[^.,;]{0,30},?\s*not\s+[^.;]{1,40}/gi, " ").replace(/,?\s*(?:and\s+)?not (?:legal|financial|medical|tax|investment|professional) advice\b|,?\s*not an? (?:law firm|tax advis[eo]r|financial advis[eo]r|lawyer|doctor|substitute for [^.,;]{1,30}|cpa firm|regulated [^.,;]{1,20})\b|,\s*not to scale\b/gi, " ");

type Detector = { id: string; test: (heads: string[], body: string[], all: string, ctx: { unanswered: string[] }) => string | undefined };

const NOT_X = /[^.]{0,30},\s+not\s+(?:your\s+|the\s+|a\s+)?\w+/gi;

/** How many ", not X" antitheses the visible copy has (the copy rules allow one per page). */
export function notXCount(code: string): number {
  // The same line repeated (a marquee's duplicate track) is one.
  return new Set((disclaimersOut([...headlines(code), ...bodySentences(code)].join(" . ")).match(NOT_X) ?? []).map((x) => x.match(/\w+,\s+not\s+.*$/i)?.[0].toLowerCase() ?? x)).size;
}

/**
 * Question heads that are NOT answered right there. A question is fine as a head when the answer is the next thing
 * on the page: an FAQ entry (a <summary>, a <dt>, an accordion button, a FAQPage JSON-LD question) or a head whose
 * next paragraph opens with the answer ("Yes.", "No,", "Rs 250…", "About two weeks").
 */
export function unansweredQuestions(code: string): string[] {
  const clean = code.replace(/<style[\s\S]*?<\/style>/gi, " ");
  const ld = [...code.matchAll(/"@type"\s*:\s*"Question"\s*,\s*"name"\s*:\s*"([^"]+)"/g)].map((m) => decode(m[1]).trim());
  const out: string[] = [];
  const heads = [...clean.replace(/<script[\s\S]*?<\/script>/gi, " ").matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>(?=([\s\S]{0,600}))/gi)].slice(1);
  for (const m of heads) {
    const h = strip(m[2]);
    if (!/\?$/.test(h)) continue;
    if (/aria-expanded|aria-controls|<summary\b/i.test(m[2]) || ld.some((q) => q === h || h.endsWith(q))) continue;
    const next = strip(m[3].replace(/^\s*(?:<\/?(?:div|section|header|span|button)\b[^>]*>\s*)*/i, "").match(/^<(?:p|dd|div)\b[^>]*>([\s\S]*?)<\/(?:p|dd|div)>/i)?.[1] ?? "");
    if (/^(?:yes|no|not|only|usually|always|never|about|around|up to|from|it|we|you|most|every|each|rs\.?|pkr|\$|£|€|\d)\b/i.test(next) && next.split(/\s+/).length >= 4) continue;
    out.push(h);
  }
  return out;
}

const DETECTORS: Detector[] = [
  { id: "for-people-who", test: (_h, _b, all) => all.match(/[^.]{0,40}\b(?:for )?people who\b[^.]{0,30}/i)?.[0] },
  { id: "before-you-heading", test: (h) => h.find((x) => /^(?:before you|first time|new here|still deciding|two ways in|pick your)\b/i.test(x)) },
  { id: "short-fragment-with-full-stop", test: (h) => h.find((x) => segments(x).length === 1 && /^\S+(?:\s\S+){0,3}\.$/.test(x)) },
  {
    id: "mirrored-pair-headline",
    test: (h) => h.find((x) => {
      const parts = x.split(/[.,;]/).map((p) => p.trim()).filter(Boolean);
      if (parts.length !== 2) return false;
      const ws = parts.map(words);
      const [a, b] = ws.map((w) => w.length);
      if (a !== b || a < 1 || a > 4) return false;
      // A fact with a number ("10 marla plot, sold in November") is a caption, not a slogan.
      if (ws.some((w) => w.some((t) => /\d/.test(t)))) return false;
      if (a <= 2) return true;
      // Three or four words a side only mirror when they echo: the same opening word ("Your X, your Y"), the same
      // small word in the same place ("Built for X. Loved by Y" shares the shape), or the same ending on the verbs.
      const [p, q] = ws.map((w) => w.map((t) => t.toLowerCase()));
      const suffix = (t: string) => t.match(/(?:ed|er|ly|ing|est)$/)?.[0];
      return p[0] === q[0] || p.some((t, i) => i > 0 && t.length <= 4 && q[i] === t) || (!!suffix(p[0]) && suffix(p[0]) === suffix(q[0]));
    }),
  },
  { id: "not-x-antithesis", test: (_h, _b, all) => disclaimersOut(all).match(new RegExp(NOT_X.source, "i"))?.[0] ?? all.match(/\bnot (?:just|only|merely) [^.]{1,40}?(?:,|—|\bbut\b)/i)?.[0] },
  { id: "fragment-stack-headline", test: (h) => h.find((x) => { const s = segments(x); return s.length >= 2 && s.every((p) => /[.!?]$/.test(p) && words(p).length <= 4); }) },
  { id: "two-word-comma-headline", test: (h) => h.find((x) => /^\p{L}+,\s\p{L}+\.?$/u.test(x)) },
  { id: "cute-self-aware-closer", test: (_h, _b, all) => all.match(/\b(?:enough scrolling|still here\?|made it (?:this far|to the bottom)|you scrolled|bottom of the page)\b/i)?.[0] },
  { id: "future-self-aphorism", test: (_h, _b, all) => all.match(/\b(?:your future self|thank (?:you|us) later|you won'?t miss it)\b/i)?.[0] },
  { id: "your-x-your-y-your-z", test: (_h, _b, all) => all.match(/\byour \w+, your \w+,? (?:and|or) your \w+/i)?.[0] },
  { id: "rhetorical-question-headline", test: (_h, _b, _all, ctx) => ctx.unanswered[0] },
];

export interface CopyFinding { id: string; name: string; evidence: string; fix: string }

/**
 * Count DISTINCT structural tells. Measured: a score >= 3 flags 4/6 generated pages and 1/43 real
 * homepages (2% false positives); single tells also appear on good real sites, so they are only notes.
 */
export function detectCopyTells(code: string): { score: number; findings: CopyFinding[]; threshold: number } {
  const lib = library().copy;
  const heads = headlines(code);
  const body = bodySentences(code);
  const all = [...heads, ...body].join(" . ");
  const ctx = { unanswered: unansweredQuestions(code) };
  const used = new Set(lib.composite.tells.length ? lib.composite.tells : DETECTORS.map((d) => d.id));
  const findings: CopyFinding[] = [];
  for (const d of DETECTORS) {
    if (!used.has(d.id)) continue;
    const ev = d.test(heads, body, all, ctx);
    if (!ev) continue;
    const t = lib.tells.find((x) => x.id === d.id);
    findings.push({ id: d.id, name: t?.name ?? d.id, evidence: ev.trim().slice(0, 70), fix: t?.fix ?? "" });
  }
  return { score: findings.length, findings, threshold: lib.composite.threshold || 3 };
}

/** Page-level shape stats (for reports): section-head length, full-sentence share. */
export function copyStats(code: string) {
  const clean = code.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  // Section heads: the h2s when the page has enough of them (h3s are then group labels inside a section: a menu's
  // "Sides", a directory's "Donor care"), else every h2/h3. Visually hidden heads and heads inside the nav or a menu
  // dialog are not section heads.
  const vis = (tag: string) => !/\b(?:vh|sr-only|visually-hidden)\b/.test(tag);
  const body = clean.replace(/<nav\b[\s\S]*?<\/nav>|<dialog\b[\s\S]*?<\/dialog>/gi, " ");
  const h2s = [...body.matchAll(/<h2\b([^>]*)>[\s\S]*?<\/h2>/gi)].filter((m) => vis(m[1]));
  const levels = h2s.length >= 3 ? "2" : "23";
  const heads = h2s.length >= 3 ? h2s.map((m) => strip(m[0])) : headlines(code).slice(1);
  const lens = heads.map((h) => words(h).length);
  const median = lens.length ? [...lens].sort((a, b) => a - b)[Math.floor(lens.length / 2)] : 0;
  const sentences = heads.filter((h) => words(h).length >= 5 && /[.!?]$/.test(h)).length;
  // A short label with a one-sentence subhead right under it is the type systems' "1–3 word head, argument in the
  // subhead" (giant wordmark heads, plain-noun labels): the argument is there, one line down.
  const subheaded = [...body.matchAll(new RegExp(`<h([${levels}])\\b([^>]*)>[\\s\\S]*?<\\/h\\1>\\s*(?:<[^>]+>\\s*){0,3}<p\\b[^>]*>([\\s\\S]*?)<\\/p>`, "gi"))].filter((m) => vis(m[2]) && words(strip(m[3])).length >= 8).length;
  return { heads: heads.length, medianWords: median, sentenceShare: heads.length ? sentences / heads.length : 0, subheadShare: heads.length ? Math.min(1, subheaded / heads.length) : 0 };
}

// ---------- the copy plan ----------

export interface CopyDNA {
  stance: string;
  patterns: CopyPattern[];
  joke: boolean;
}

export function pickCopy(brief: Brief, niche: Niche | undefined, rand: () => number): CopyDNA {
  const lib = library().copy;
  const vibe = new Set(expandVibe(brief.vibe));
  const playful = ["playful", "fun", "goofy", "cheeky", "quirky", "gen-z", "rebellious"].some((w) => vibe.has(w));
  const nid = niche?.id ?? "";
  const fit = lib.patterns.filter((p) => p.id !== "let-sentences-run-long" && (p.id !== "one-joke-then-facts" || playful));
  const picked = pickManyWeighted(
    fit.map((p) => ({ item: p, score: (p.niches.includes(nid) ? 4 : 0) + (p.niches.includes("general") ? 1 : 0) + 0.5 })),
    rand,
    3,
  );
  const long = lib.patterns.find((p) => p.id === "let-sentences-run-long");
  const hospitality = ["restaurant", "coffee-cafe", "hotel-travel", "furniture-home", "fashion-ecommerce", "wedding", "kids-toys", "nonprofit"].includes(nid);
  return {
    stance: hospitality
      ? "\"We\" for what you make and do (the kitchen, the roastery, the team), plain third person for the product; \"you\" only where the visitor acts (book, order, visit)."
      : "Third person or the product's name for what it does; \"you\" only where the visitor acts. Keep you/your under about a third of sentences.",
    patterns: long ? [...picked, long] : picked,
    joke: playful,
  };
}

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

/**
 * The copy guide. `fetch` (the build spec passes it) prints the structural tells by name only, with the call that
 * returns each one's real example and fix (get_copy_guide prints this block in full, without `fetch`).
 */
export function copyBlock(c: CopyDNA, opts: { niche?: Niche; headlineRule?: string; content?: string; fetch?: string }): string {
  const lib = library().copy;
  const real = (lib.measured as { real?: Record<string, number> }).real ?? {};
  const avoid = lib.tells.filter((t) => lib.composite.tells.includes(t.id));
  const n = opts.niche;
  return `## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.
${opts.content ? `\nUse the user's real content first:\n> ${opts.content.slice(0, 2000)}\n` : "\nNo content was provided: write specific, believable copy for THIS brand and mark anything invented with [REPLACE] (in an HTML comment when it sits in display type).\n"}
### Shape (measured on real sites)
- **Section heads:** median ${real.sectionHeadlineWordsMedian ?? 4} words, not 2. About ${Math.round((real.headlineForms as unknown as Record<string, number>)?.sentence * 100 || 39)}% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
${opts.headlineRule ? `- **Headline system:** ${opts.fetch ? "the Type system's **Headline copy** rule (Typography, above)." : opts.headlineRule}${/\b1-[23] words?\b|\b1-3 caps\b|plain noun/i.test(opts.headlineRule) ? "\n  This system uses short labels: keep them plain nouns (no full stop, no fragments, no pairs) and put the argument in a one-sentence subhead under each (12–25 words, with a specific)." : ""}` : ""}
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** ${c.stance}
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
${c.joke ? "- **One joke per page, then plain facts.** The joke is specific to this brand; never a self-aware closer about scrolling." : "- **No jokes or cute asides.** Plain, specific statements."}
${n ? `- **${n.name} voice:** ${n.copyVoice.tones.join(", ")}. ${n.copyVoice.patterns.slice(0, 3).join("; ")}.` : ""}

### Patterns to use (real sites)
${c.patterns.map((p) => `- **${p.id}** — ${p.description} Template: \`${p.template}\`${p.seenOn.length ? ` _(seen on ${p.seenOn.slice(0, 3).join(", ")})_` : ""}`).join("\n")}

### Structural tells — never write these
${opts.fetch
  ? `- ${avoid.map((t) => `**${t.name}**${t.examples.length && t.examples[0].length <= 40 ? ` ("${t.examples[0]}")` : ""}`).join(" · ")}.\n- Each one's real example and fix: ${opts.fetch}.`
  : avoid.map((t) => `- **${t.name}**${t.examples.length ? ` (e.g. "${t.examples[0]}")` : ""} → ${t.fix}`).join("\n")}
- Also keep out: buzzwords (unlock, elevate, seamless…), "Whether you're A or B", "Meet X", "Trusted by thousands", "From X to Y" taglines, exclamation marks in heads.
${n?.copyVoice.avoid.length ? `- ${n.name} clichés: ${n.copyVoice.avoid.slice(0, 4).join("; ")}` : ""}

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).`;
}

export function copyGuideLib() {
  return library().copy;
}

export const _test = { DETECTORS };
export { list as _list };
