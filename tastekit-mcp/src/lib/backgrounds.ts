// Picks the page's background (the surface its sections sit on) from the backgrounds catalog, and writes its compact
// spec block. Backgrounds are a separate SURFACE layer that sits under the visual style and the graphic-language motif,
// with one rule for which wins:
//   1. `background` in the brief (an id, family or name; "none" drops it)
//   2. background words in the brief ("aurora", "gradient mesh", "shader background", "starfield", "blueprint"…)
//   3. the surface of a style the user asked for (aurora UI → drifting colour fields; glassmorphism / liquid glass →
//      frosted glass over colour); the style keeps its components, the background only supplies what is behind them
//   4. the brand's primary motif when it is a texture (film grain, dot grid, halftone, contour lines): the motif
//      becomes the page's surface instead of a second texture being added
//   5. a quiet surface chosen by niche, feel, direction and palette (paper grain, a tonal wash, a soft mesh…)
// Living (animated) surfaces are offered unasked only at expressive or cinematic motion, in a niche they fit; motion
// "none" (or a reduced-motion page) gets their still frame. There is one background per page, so never two living
// ones, and a living one never shares its section with a motion story, a pinned moment or a WebGL hero signature.

import { BG_FAMILIES, BG_PHONE_RULES, BG_PLACEMENTS, BG_RECIPES, BG_RULES, BG_BASE, BG_RUNTIME, bgFamilyOf, getBackground, type BackgroundRecipe, type BgContrastCheck, type BgPlacement } from "../data/backgrounds.js";
import { type Brief, type MotionLevel } from "./brief-utils.js";
import { contrast, hexToRgb, oklchToHex, rgbToHex, rgbToOklch, STEPS, type PaletteResult } from "./color.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface BackgroundDNA {
  recipe: BackgroundRecipe;
  /** named by the brief (field or words) */
  asked: boolean;
  /** where the surface comes from when it wasn't asked by name: the asked style, the motion layer's WebGL surface,
   *  or the brand's texture motif */
  from?: "style" | "motion" | "motif";
  why: string[];
  alternatives: BackgroundRecipe[];
  where: BgPlacement;
  /** the section slot it sits on (hero, cta, footer), or "page" */
  slot: string;
  /** runs animated on this page */
  live: boolean;
  /** why a living recipe runs as its still frame here */
  still?: string;
}

/** Words that ask for one recipe. */
export const BG_ASK: Record<string, RegExp> = {
  "paper-grain": /\b(?:grain(?:y)?(?: texture| background| overlay)?|film grain|noise (?:texture|overlay|background)|paper (?:texture|grain)|risograph)\b/i,
  "halftone-ramp": /\bhalf-?tone\b/i,
  "tonal-wash": /\b(?:subtle|soft|tonal|quiet) (?:gradient|wash)\b/i,
  "mesh-gradient": /\b(?:gradient mesh|mesh gradient|pastel gradient|gradient background)\b/i,
  "sky-time": /\b(?:sky (?:gradient|background)|time of day|sunrise (?:to|and) sunset|day (?:and|to) night)\b/i,
  "dot-grid": /\b(?:dot(?:ted)? grid|dots? background|grid background|graph paper|engineering paper)\b/i,
  blueprint: /\bblue-?prints?\b/i,
  "contour-lines": /\b(?:topographic|topo lines|contour lines?|contours)\b/i,
  "spotlight-cursor": /\b(?:spotlight|cursor (?:glow|light|spotlight|follow\w*)|follows? the (?:cursor|mouse|pointer)|mouse glow)\b/i,
  "product-glow": /\b(?:glow behind|product glow|conic (?:glow|gradient)|radial glow|glow(?:ing)? (?:behind|around) (?:the|our|a) product)\b/i,
  "light-rays": /\b(?:god ?rays|light rays|rays of light|light beams?|light leaks?|stage lights?)\b/i,
  "window-light": /\b(?:window light|window shadows?|leaf shadows?|dappled light|sunlight on (?:a|the) wall|gobo)\b/i,
  "aurora-blobs": /\b(?:aurora|northern lights|blurred blobs?|gradient blobs?|glow(?:ing)? blobs?|colou?r blobs?)\b/i,
  "liquid-gradient": /\b(?:shader (?:background|gradient)|webgl (?:background|gradient)|liquid gradient|animated gradient|flowing gradient|fluid gradient|moving gradient|animated background)\b/i,
  "silk-folds": /\b(?:silk (?:background|shader|folds?)|satin background|liquid metal|chrome background|metal(?:lic)? (?:background|shader))\b/i,
  starfield: /\b(?:star ?field|stars? background|night sky|space background|cosmic background|galaxy background|particles? background|particle field)\b/i,
  "dither-field": /\b(?:dither(?:ed|ing)?|bayer|1-bit|pixel(?:ated)? (?:background|texture))\b/i,
  "ascii-field": /\b(?:ascii|text-?mode background|characters? background)\b/i,
  "duotone-photo": /\bduo-?tone\b/i,
  "photo-wash": /\b(?:(?:photo|image) background|full[- ]bleed photo|background (?:photo|image))\b/i,
  "video-scrim": /\b(?:video background|background video|video hero|hero video|looping video|video loop)\b/i,
  "frosted-panel": /\b(?:frosted (?:glass|panel)|glass panel|glassmorphism|liquid glass)\b/i,
  terrazzo: /\bterrazzo\b/i,
  marble: /\bmarble(?:d)?\b/i,
};
/** The brief wants no background treatment at all. */
export const BG_NO = /\bbackground:\s*(?:none|plain)\b|\b(?:no (?:background (?:effects?|textures?|patterns?|animation)|fancy backgrounds?|textures?|gradients?)|plain (?:white |flat )?backgrounds?|flat colou?r backgrounds?)\b/i;
const NONE = /^(?:none|no|off|plain)$/i;
/** Drop negated phrases ("no aurora", "without a gradient") before looking for asks. */
const dropNegated = (t: string) => t.replace(/\b(?:no|not|without|avoid|never|hate[sd]?|dislike[sd]?|don'?t (?:like|want))\b[^.,;!?\n]*/gi, " ");

/** The surface a requested visual style implies. */
const STYLE_SURFACE: Record<string, string> = { "aurora-ui": "aurora-blobs", glassmorphism: "frosted-panel", "liquid-glass": "frosted-panel" };
/** WebGL signatures from the motion layer that are really a surface: the background catalog's living recipe takes the
 *  job, with the background runtime's budget, so the page has one living surface, never two. */
export const WEBGL_SURFACE: Record<string, string> = { "mesh-gradient-hero": "liquid-gradient", "grain-noise-field": "liquid-gradient", "flowing-lines": "silk-folds" };
/** Texture motifs that become the page's surface. */
export const MOTIF_SURFACE: Record<string, string> = { "grain-overlay": "paper-grain", "dot-grid": "dot-grid", halftone: "halftone-ramp", "topographic-lines": "contour-lines" };

const RANK: Record<MotionLevel, number> = { none: 0, subtle: 1, expressive: 2, cinematic: 3 };

/** The background the brief asks for by id, family id or name. */
export function askedBackground(text: string): BackgroundRecipe | undefined {
  const t = text.toLowerCase().trim();
  if (!t) return undefined;
  const byId = BG_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = BG_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = BG_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  if (fam) return BG_RECIPES.find((r) => r.family === fam.id);
  return backgroundWords(t);
}

/** The first recipe whose words appear in free text (negated phrases dropped). */
export function backgroundWords(text: string): BackgroundRecipe | undefined {
  const t = dropNegated(text);
  let best: { r: BackgroundRecipe; at: number } | undefined;
  for (const r of BG_RECIPES) {
    const m = BG_ASK[r.id]?.exec(t);
    if (m && (!best || m.index < best.at)) best = { r, at: m.index };
  }
  return best?.r;
}

export interface BackgroundContext {
  brief: Brief;
  nicheId?: string;
  directionWords?: string[];
  level: MotionLevel;
  /** the page theme */
  theme: "light" | "dark" | "both";
  /** an ink-only colour system or a near-grey primary: no hue to make colour fields with */
  inkOnly?: boolean;
  /** the visual style the user asked for, if any */
  styleId?: string;
  /** the brand's primary motif */
  motifId?: string;
  /** the hero is a full-bleed photo (a surface behind it would be hidden) */
  heroPhoto?: boolean;
  /** the hero already has a WebGL signature or a scroll moment of its own */
  heroBusy?: boolean;
  /** the page has a WebGL signature that is not a surface (a globe, particles, a product in 3D) */
  webgl?: boolean;
  /** the motion layer picked a WebGL surface shader: the living recipe that takes its place */
  webglSurface?: string;
  /** the page's section slots, in order */
  slots?: string[];
  /** slots that carry a scroll moment */
  momentSlots?: string[];
  /** the direction bans gradients: no gradient or glow surface */
  bansGradients?: boolean;
  /** the direction's id: a surface whose own `wrong` names it (a tonal wash on a print direction) is not offered */
  directionId?: string;
  rand: () => number;
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());

export function scoreBackground(r: BackgroundRecipe, o: BackgroundContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (r.offer === "default") s += 5;
  if (o.nicheId && r.bestFor.includes(o.nicheId)) { s += 3; why.push("real sites in this niche use this surface"); }
  const fit = groupFit(vibeGroups(o.brief.vibe), lc(r.personality));
  if (fit) { s += 1.5 * fit; why.push(`matches the feel (${r.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.5 * r.personality.filter((x) => dir.has(x)).length;
  if (r.surface === "dark" && o.theme === "light") s -= 3;
  if (r.surface === "dark" && o.theme === "dark") s += 1;
  s -= (r.loud - 1) * 1.5;
  if (r.kind === "living") s += o.level === "cinematic" ? 5 : 1;
  return { score: s, why };
}

/** Recipes that may be offered unasked on this page. */
function eligible(r: BackgroundRecipe, o: BackgroundContext): boolean {
  if (r.offer === "ask") return false;
  if (o.nicheId && r.avoidNiches.includes(o.nicheId)) return false;
  if (o.bansGradients && /gradient|aurora|glow|rays|silk/i.test(`${r.id} ${r.name}`)) return false;
  if (o.directionId && r.wrongDirections?.includes(o.directionId)) return false;
  if (r.needsHue && o.inkOnly) return false;
  if (r.surface === "light" && o.theme === "dark") return false;
  if (r.offer === "default") return true;
  const fitsNiche = o.nicheId ? r.bestFor.includes(o.nicheId) : groupFit(vibeGroups(o.brief.vibe), lc(r.personality)) >= 2;
  if (!fitsNiche) return false;
  if (r.offer === "living") return RANK[o.level] >= 2 && !o.webgl && groupFit(vibeGroups(o.brief.vibe), lc(r.personality)) >= 1;
  return true;
}

/** Where this recipe sits on this page, and whether it can run live there. */
function place(r: BackgroundRecipe, o: BackgroundContext, asked: boolean, from?: BackgroundDNA["from"]): Pick<BackgroundDNA, "where" | "slot" | "live" | "still"> {
  // A texture that came from the brand's motif covers the page when it can (it is the brand's own surface).
  let where: BgPlacement = from === "motif" && r.where.includes("page") ? "page" : r.where[0];
  const living = r.kind === "living";
  const slots = o.slots ?? [];
  const moments = new Set(o.momentSlots ?? []);
  const band = () => (slots.includes("cta") && !moments.has("cta") ? "cta" : "footer");
  // A loud or living surface can't sit behind a full-bleed photo hero, or share the hero with its own WebGL or moment.
  if (where === "hero" && ((r.loud >= 2 && o.heroPhoto && r.family !== "photo") || (living && o.heroBusy))) where = r.where.includes("section") ? "section" : "hero";
  const slot = where === "page" ? "page" : where === "hero" ? "hero" : where === "cards" ? (slots.includes("pricing") ? "pricing" : slots.includes("cta") ? "cta" : "hero") : band();
  if (!living) return { where, slot, live: false };
  if (o.level === "none") return { where, slot, live: false, still: "motion is none on this page" };
  if (where === "hero" && o.heroBusy) return { where, slot, live: false, still: "the hero already moves" };
  if (o.webgl && !asked) return { where, slot, live: false, still: "the page has a WebGL signature" };
  if (moments.has(slot)) return { where, slot, live: false, still: "that section has a scroll moment" };
  return { where, slot, live: true };
}

/**
 * Picks the background. Returns undefined when the brief asks for none ("background: none", "plain background").
 */
export function pickBackground(o: BackgroundContext): BackgroundDNA | undefined {
  const b = o.brief;
  const field = (b.background ?? "").trim();
  const text = [b.product, b.vibe, b.references, b.motion, b.style, b.pageType, b.goal].filter(Boolean).join(" . ");
  if (NONE.test(field) || (!field && BG_NO.test(text))) return undefined;
  let recipe: BackgroundRecipe | undefined;
  let asked = false;
  let from: BackgroundDNA["from"];
  const why: string[] = [];
  if (field) { recipe = askedBackground(field); asked = !!recipe; }
  if (!recipe) { recipe = backgroundWords(text); asked = !!recipe; }
  if (asked) why.push("you asked for it");
  if (!recipe && o.styleId && STYLE_SURFACE[o.styleId]) {
    recipe = getBackground(STYLE_SURFACE[o.styleId]);
    from = "style";
    why.push("the style you asked for sets the surface");
  }
  if (!recipe && o.webglSurface) {
    const m = getBackground(o.webglSurface);
    if (m && !(o.nicheId && m.avoidNiches.includes(o.nicheId)) && !(m.needsHue && o.inkOnly)) {
      recipe = m;
      from = "motion";
      why.push("the motion layer's WebGL surface becomes the page's one living background");
    }
  }
  const scored = BG_RECIPES.map((r) => ({ r, ...scoreBackground(r, o) }));
  if (!recipe && o.motifId && MOTIF_SURFACE[o.motifId]) {
    const m = getBackground(MOTIF_SURFACE[o.motifId])!;
    if (!(o.nicheId && m.avoidNiches.includes(o.nicheId))) {
      recipe = m;
      from = "motif";
      why.push("the brand's primary motif becomes the surface, so the page carries one texture");
    }
  }
  if (!recipe) {
    const pool = scored.filter((x) => eligible(x.r, o));
    recipe = pickWeighted(pool.map((x) => ({ item: x.r, score: x.score })), o.rand, 4, 2) ?? getBackground(o.directionId && getBackground("tonal-wash")!.wrongDirections?.includes(o.directionId) ? "paper-grain" : "tonal-wash")!;
    const w = scored.find((x) => x.r === recipe)!.why;
    why.push(...(w.length ? w : [recipe.offer === "default" ? "a quiet surface most pages read best on" : "a strong general fit"]));
    if (recipe.offer === "default" && !w.length) why.push("quiet first: most brands read best on a surface you barely notice");
  }
  const chosen = recipe;
  const ranked = scored.filter((x) => x.r.family !== chosen.family && eligible(x.r, o)).sort((a, c) => c.score - a.score);
  const alternatives: BackgroundRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.r.family)) alternatives.push(x.r);
  }
  return { recipe: chosen, asked, from, why, alternatives, ...place(chosen, o, asked, from) };
}

const WHERE: Record<BgPlacement, string> = { page: "Whole page (under every section)", hero: "The hero only", section: "", cards: "Behind one card or panel" };
const SLOT_NAME: Record<string, string> = { cta: "closing call", footer: "footer band", pricing: "pricing section", hero: "hero" };
const firstClause = (s: string, max = 84) => {
  const c = s.split(/(?<=[^0-9])[:;.](?=\s|$)/)[0].replace(/^./, (x) => x.toLowerCase());
  return c.length <= max ? c : c.slice(0, c.lastIndexOf(",", max) > 40 ? c.lastIndexOf(",", max) : c.lastIndexOf(" ", max));
};

/** Where it sits, in words. */
export function backgroundWhere(d: BackgroundDNA): string {
  return d.where === "section" ? `The ${SLOT_NAME[d.slot] ?? d.slot} only` : d.where === "cards" ? `Behind one card in the ${SLOT_NAME[d.slot] ?? d.slot}` : WHERE[d.where];
}

/** The compact block that goes into the build spec (the full recipe and its code are one call away). `opaque`: why the
 *  page's sections are opaque, so a fixed page layer behind them would never show. */
export function backgroundBlock(d: BackgroundDNA, opaque = ""): string {
  const r = d.recipe;
  const c = r.checks[0];
  const text = `${c.ink.replace(/var\((--[\w-]+)\)/g, "$1")}${c.scrim ? ` on a ${Math.round(c.scrim.alpha * 100)}% ${c.scrim.color.replace(/var\((--[\w-]+)\)/g, "$1")} scrim` : ", no scrim"}`;
  const motion = r.kind === "living" ? (d.live ? `living (${r.engine}), the page's only one; pauses off screen` : `a still frame (${d.still})`) : r.kind === "reactive" ? "follows the pointer (rests on phones)" : "static";
  const why = d.asked ? "You asked for it." : `Why: ${d.why[0]}.`;
  return `## Background — ${r.name} (\`${r.id}\`, ${bgFamilyOf(r).name})
${backgroundWhere(d)}; ${motion}. ${why}
- **Text:** ${text}, 4.5:1. **Phone:** ${firstClause(r.phone)}.${r.kind === "living" ? " **Reduced motion:** one still frame." : ""}${opaque && d.slot === "page" ? `\n- **Opaque sections** (${opaque}): a fixed layer behind them never shows; paint it on each light section instead (a first-child layer over its own --bg), never on ink bands, cards or photos.` : ""}
Code: \`get_background_catalog({ id: "${r.id}" })\`.${d.alternatives.length ? ` Or: ${d.alternatives.map((a) => `\`${a.id}\``).join(", ")}.` : ""}`;
}

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

/** The full recipe, for the catalog tool. */
export function backgroundRecipeDoc(r: BackgroundRecipe, alternatives: BackgroundRecipe[] = [], withRuntime = true): string {
  const fam = bgFamilyOf(r);
  const runtime = r.js && /\bBG\./.test(r.js);
  return `## Background — ${r.name} (\`${r.id}\`)
Family: **${fam.name}**: ${fam.idea}

${r.summary}

- **Kind:** ${r.kind} · **Engine:** ${r.engine} · **Cost:** ${r.cost} · **Surface:** ${r.surface === "page" ? "follows the page theme" : `always ${r.surface}`} · **Offered:** ${r.offer === "default" ? "as a quiet default" : r.offer === "fit" ? "when niche and feel fit" : r.offer === "living" ? "unasked only at expressive or cinematic motion, in a niche it fits" : "only when asked"}
- **Where:** ${r.where.map((w) => `${w} (${BG_PLACEMENTS[w].split(":")[0]})`).join(", ")}
- **Fits:** ${r.fits}
- **Wrong for:** ${r.wrong}${r.avoidNiches.length ? ` (never offered to: ${r.avoidNiches.join(", ")})` : ""}
- **Reads tokens:** ${r.tokens.join(", ")}
- **Contrast:** ${r.contrast}
- **Performance budget:** ${r.perf}
- **Reduced motion / transparency:** ${r.reduced}
- **Phone (375px):** ${r.phone}
- **Don'ts:** ${r.donts.join(" ")}

### Code
\`\`\`html
${r.html}
\`\`\`
\`\`\`css
/* base, once per site */
${BG_BASE.css}
/* ${r.id} */
${r.css}
\`\`\`
${r.js ? `\`\`\`js\n${runtime ? "// needs the shared runtime below, once per page\n" : ""}${r.js}\n\`\`\`\n` : ""}${runtime && !withRuntime ? "(Uses the shared runtime, printed once at the top.)\n" : ""}${runtime && withRuntime ? `The shared runtime (lazy start, pause off screen and in a hidden tab, DPR and fps caps, still frame for reduced motion, CSS poster fallback):\n\`\`\`js\n${BG_RUNTIME}\n\`\`\`\n` : ""}
Seen on: ${r.seenOn}${alternatives.length ? `\n\nOthers that fit (switch with \`background: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${bgFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

const KINDS = ["static", "reactive", "living"];
const ENGINES = ["css", "svg", "css-js", "canvas", "webgl", "video"];

export function backgroundCatalog(filter?: string): string {
  const f = filter?.trim().toLowerCase();
  const one = f ? getBackground(f) : undefined;
  if (one) return backgroundRecipeDoc(one, BG_RECIPES.filter((r) => r.family !== one.family && r.bestFor.some((n) => one.bestFor.includes(n))).slice(0, 2)) + `\n\n## Every background keeps\n${list(BG_RULES)}\n\n## Phones\n${list(BG_PHONE_RULES)}`;
  const match = (r: BackgroundRecipe) => !f || r.family === f || r.bestFor.includes(f) || (KINDS.includes(f) && r.kind === f) || (ENGINES.includes(f) && r.engine === f);
  const fams = BG_FAMILIES.filter((fam) => BG_RECIPES.some((r) => r.family === fam.id && match(r)));
  return `# Backgrounds catalog — ${BG_RECIPES.length} recipes in ${BG_FAMILIES.length} families
The surface sections sit on, from quiet to living. Each recipe reads only the palette tokens (so it recolours with the brand and the theme), names the briefs it fits and where it is wrong, gives the build in plain CSS/SVG or a small vanilla canvas or WebGL program, the contrast rule with the scrim text needs, the performance budget, the reduced-motion plan and a phone plan. decide_design picks one for every page: the background you name, else the surface of a style you asked for, else the brand's texture motif, else a quiet surface (paper grain, a tonal wash, a soft mesh) by niche, feel and palette; living ones only at expressive or cinematic motion or when asked, one per page. Pass an id for the full recipe and code, or a family, niche, kind (${KINDS.join(", ")}) or engine (${ENGINES.join(", ")}) to filter. Use one with \`background: "<id>"\` in decide_design / get_design_spec (\`background: "none"\` for a plain page).
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${BG_RECIPES.filter((r) => r.family === fam.id && match(r))
    .map((r) => `- **${r.name}** (\`${r.id}\`) — ${r.summary} _Kind:_ ${r.kind} (${r.engine}). _Where:_ ${r.where.join(", ")}. _Best for:_ ${r.bestFor.slice(0, 5).join(", ")}. _Not for:_ ${r.avoidNiches.slice(0, 4).join(", ") || "—"}.`)
    .join("\n")}`)
  .join("\n")}

## Every background keeps
${list(BG_RULES)}

## Phones
${list(BG_PHONE_RULES)}`;
}

// ---------- contrast, measured on the engine's own palettes ----------

/** Every token a recipe can read, as hex, for one palette in one theme (semantic roles, sources and all shades). */
export function paletteVars(p: PaletteResult, theme: "light" | "dark"): Record<string, string> {
  const out: Record<string, string> = {};
  for (const n of ["primary", "secondary", "neutral"] as const) for (const s of STEPS) out[`--${n}-${s}`] = p.scales[n].steps[s];
  out["--primary"] = p.scales.primary.source;
  out["--secondary"] = p.scales.secondary.source;
  const roles = (theme === "dark" ? p.dark : p.light) as unknown as Record<string, string>;
  for (const [k, v] of Object.entries(roles)) if (v) out[`--${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}`] = v;
  return out;
}

function split(args: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = "";
  for (const ch of args) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/** Resolve the colour expressions the catalog uses (var(), #hex, color-mix in oklch or srgb) to hex. */
export function resolveColor(expr: string, vars: Record<string, string>): string {
  const e = expr.trim();
  if (/^#[0-9a-f]{6}$/i.test(e)) return e.toUpperCase();
  const v = e.match(/^var\((--[\w-]+)(?:,\s*(.+))?\)$/);
  if (v) {
    if (vars[v[1]]) return resolveColor(vars[v[1]], vars);
    if (v[2]) return resolveColor(v[2], vars);
    throw new Error(`unknown token ${v[1]}`);
  }
  const m = e.match(/^color-mix\(in (oklch|srgb),\s*(.+)\)$/);
  if (m) {
    const [a, b] = split(m[2]);
    const pa = a.match(/^(.*?)\s+([\d.]+)%$/);
    const ca = resolveColor(pa ? pa[1] : a, vars), cb = resolveColor(b.replace(/\s+[\d.]+%$/, ""), vars);
    const t = pa ? +pa[2] / 100 : 0.5;
    if (m[1] === "srgb") {
      const [x, y] = [hexToRgb(ca), hexToRgb(cb)];
      return rgbToHex([0, 1, 2].map((i) => x[i] * t + y[i] * (1 - t)) as [number, number, number]);
    }
    const [x, y] = [rgbToOklch(hexToRgb(ca)), rgbToOklch(hexToRgb(cb))];
    let hx = x.h, hy = y.h;
    if (x.c < 0.02) hx = hy;
    if (y.c < 0.02) hy = hx;
    const d = hx - hy;
    if (d > 180) hy += 360;
    else if (d < -180) hx += 360;
    return oklchToHex({ l: x.l * t + y.l * (1 - t), c: x.c * t + y.c * (1 - t), h: ((hx * t + hy * (1 - t)) % 360 + 360) % 360 });
  }
  throw new Error(`can't resolve colour ${expr}`);
}

/** The worst contrast of one check on one palette: every stop, with the scrim composited over it. */
export function checkContrast(c: BgContrastCheck, vars: Record<string, string>): { ratio: number; stop: string } {
  const ink = resolveColor(c.ink, vars);
  let worst = { ratio: Infinity, stop: "" };
  for (const s of c.stops) {
    let under = resolveColor(s, vars);
    if (c.scrim) {
      const sc = hexToRgb(resolveColor(c.scrim.color, vars)), u = hexToRgb(under), a = c.scrim.alpha;
      under = rgbToHex([0, 1, 2].map((i) => sc[i] * a + u[i] * (1 - a)) as [number, number, number]);
    }
    const ratio = contrast(ink, under);
    if (ratio < worst.ratio) worst = { ratio, stop: s };
  }
  return worst;
}

export { BG_RECIPES, BG_FAMILIES };
