// Visual styles layer (glassmorphism, bento, neubrutalism…). Styles are OPTIONAL flavours:
// one applies only when the user asks for it (brief.style, or an explicit style name in the brief).
// Otherwise we only suggest, and "none" is a first-class answer: a minimal brand gets no effect.

import type { Brief } from "./brief-utils.js";
import { hexToRgb, rgbToOklch, type PaletteResult } from "./color.js";
import { library, type VisualStyle } from "./library.js";
import { expandVibe } from "./taste.js";

export type StyleIntensity = "accent" | "full";
export interface PickedStyle {
  style: VisualStyle;
  intensity: StyleIntensity;
  /** the words in the brief that asked for it */
  matched: string;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const has = (text: string, phrase: string) => new RegExp(`(?<![\\w-])${esc(phrase)}(?![\\w-])`, "i").test(text);
/** Drop negated phrases ("no glassmorphism", "hate bento grids", "without neumorphism"). */
const dropNegated = (t: string) => t.replace(/\b(?:no|not|without|avoid|never|hate[sd]?|dislike[sd]?|don'?t (?:like|want))\b[^.,;!?\n]*/gi, " ");

function longestMatch(text: string, words: (s: VisualStyle) => string[]): { style: VisualStyle; matched: string } | undefined {
  let best: { style: VisualStyle; matched: string } | undefined;
  for (const s of library().styles)
    for (const w of words(s)) if (w && has(text, w) && (!best || w.length > best.matched.length)) best = { style: s, matched: w };
  return best;
}

export function listStyles(): VisualStyle[] {
  return library().styles;
}

/** Find a style by id, name or any of its keywords ("glass", "bento grid", "neo-brutalist"). */
export function getStyle(query: string): VisualStyle | undefined {
  const q = query.toLowerCase().trim();
  return library().styles.find((s) => s.id === q) ?? longestMatch(q, (s) => s.keywords)?.style;
}

const NONE = /^(?:none|no|nope|nothing|skip|n\/?a)\b|\bno (?:visual )?(?:style|effects?)\b|\bjust (?:clean|plain)\b/i;
const DEFER = /\b(?:you decide|up to you|surprise me|any(?:thing)?|not sure|dunno|don'?t know|whatever)\b/i;

/**
 * What the brief asks for. `none` = the user said no style. `picked` = a style was named.
 * Neither = suggest (or leave it out).
 */
export function styleRequest(brief: Brief): { none: boolean; picked?: PickedStyle } {
  const raw = (brief.style ?? "").trim();
  let match: { style: VisualStyle; matched: string } | undefined;
  let source = raw;
  if (raw) {
    if (NONE.test(raw)) return { none: true };
    match = longestMatch(dropNegated(raw), (s) => s.keywords);
    if (!match && DEFER.test(raw)) return { none: false };
  }
  if (!match) {
    // Only explicit style names count here; vibe words like "clean" or "bold" never trigger a style.
    source = [brief.product, brief.vibe, brief.references, brief.pageType].filter(Boolean).join(" . ");
    match = longestMatch(dropNegated(source), (s) => s.triggers);
  }
  if (!match) return { none: false };
  const intensity: StyleIntensity = /\b(?:full|whole|entire|everywhere|all over|heavy|maximal|all[- ]in)\b/i.test(source)
    ? "full"
    : /\b(?:subtle|accents?|touch|hint|little|bit of|light)\b/i.test(source)
      ? "accent"
      : match.style.defaultIntensity;
  return { none: false, picked: { style: match.style, intensity, matched: match.matched } };
}

const QUIET = ["minimal", "calm", "quiet", "editorial", "luxurious", "luxury", "refined", "elegant", "timeless", "serious", "classic", "understated"];

/** Up to two optional styles that fit the niche and vibe. `noneFirst` when the brand reads quiet/minimal. */
export function suggestStyles(brief: Brief, nicheId?: string): { noneFirst: boolean; options: Array<{ style: VisualStyle; why: string[] }> } {
  const vibe = expandVibe(brief.vibe);
  const noneFirst = vibe.some((w) => QUIET.includes(w));
  const scored = library()
    .styles.filter((s) => s.id !== "minimalism")
    .map((s) => {
      const why: string[] = [];
      let score = 0;
      if (nicheId && s.fitsNiches.includes(nicheId)) (score += 3), why.push(`fits ${nicheId}`);
      if (nicheId && s.avoidNiches.includes(nicheId)) score -= 5;
      const v = s.fitsVibes.filter((x) => vibe.includes(x));
      if (v.length) (score += 2 * v.length), why.push(`matches ${v.join(", ")}`);
      return { style: s, why, score };
    })
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score || a.style.id.localeCompare(b.style.id));
  return { noneFirst, options: scored.slice(0, 2).map(({ style, why }) => ({ style, why })) };
}

const hueGap = (a: string, b: string) => {
  const [x, y] = [rgbToOklch(hexToRgb(a)), rgbToOklch(hexToRgb(b))];
  if (x.c < 0.03 || y.c < 0.03) return 0;
  const d = Math.abs(x.h - y.h) % 360;
  return Math.min(d, 360 - d);
};

/**
 * Fit a recipe's `@media (prefers-color-scheme: dark)` blocks to the page theme, so a light-only
 * site never turns half-dark for a visitor whose OS is in dark mode.
 *   light → dark blocks removed · dark → unwrapped (always on) · both → kept, and also applied under [data-theme="dark"] via a note
 */
export function themeCss(css: string, theme: "light" | "dark" | "both"): string {
  if (theme === "both") return css;
  const re = /@media[^{]*prefers-color-scheme:\s*dark[^{]*\{/g;
  let out = "";
  let last = 0;
  for (let m = re.exec(css); m; m = re.exec(css)) {
    let depth = 1;
    let i = m.index + m[0].length;
    for (; i < css.length && depth; i++) depth += css[i] === "{" ? 1 : css[i] === "}" ? -1 : 0;
    out += css.slice(last, m.index);
    if (theme === "dark") out += css.slice(m.index + m[0].length, i - 1).replace(/^\n/, "");
    last = i;
    re.lastIndex = i;
  }
  return (out + css.slice(last)).replace(/\n{3,}/g, "\n\n").trim();
}

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

/** The spec section for an applied style. */
export function styleBlock(p: PickedStyle, color?: PaletteResult, theme: "light" | "dark" | "both" = "both"): string {
  const s = p.style;
  const notes: string[] = [];
  if (color && ["aurora-ui", "glassmorphism", "liquid-glass"].includes(s.id)) {
    const gap = hueGap(color.scales.primary.source, color.scales.secondary.source);
    if (gap > 90) notes.push(`--primary and --secondary are ${Math.round(gap)}° apart in hue; blended in blurred fields they turn muddy. Build the background fields from primary shades and keep secondary to ONE small field at the far edge.`);
  }
  const tokens = Object.entries(s.recipe.tokens);
  return `## Visual style — ${s.name} (${p.intensity})
The user asked for it ("${p.matched}"). ${s.summary}
Where the style and the direction disagree on shape, shadow or surfaces, the style wins; keep the direction's type, colour and layout.

**${p.intensity === "accent" ? "Accent use (default for this style)" : "Full use"}:** ${p.intensity === "accent" ? s.intensity.accent : s.intensity.full}
${p.intensity === "accent" ? `_Only if the user wants more:_ ${s.intensity.full}` : ""}

### Recipe (uses the shade variables from Tokens)
${tokens.length ? "```css\n:root {\n" + tokens.map(([k, v]) => `  ${k}: ${v};`).join("\n") + "\n}\n```\n" : ""}\`\`\`css
${themeCss(s.recipe.css, theme)}
\`\`\`
${theme === "both" && /prefers-color-scheme:\s*dark/.test(s.recipe.css) ? "- The dark blocks above follow the OS setting; if the page has a theme toggle, apply the same rules under `[data-theme=\"dark\"]` too.\n" : ""}${list(s.recipe.rules)}

### Colour in this style
- Light: ${s.color.light}
- Dark: ${s.color.dark}
- Hues: ${s.color.hueCount}
${list(s.color.principles)}
${s.color.avoid.length ? `- Avoid: ${s.color.avoid.join("; ")}` : ""}
${notes.length ? list(notes) : ""}

### Which components
${list(s.components)}

### Type and motion with this style
${list([...s.typography, ...s.motion])}

### Accessibility and performance
${list([...s.accessibility, ...s.performance])}
- Support: ${s.browserSupport}

### The AI-slop version of ${s.name} (don't build this)
${list(s.sloppyVersion)}
${s.clashesWith.length ? `\nDon't mix with: ${s.clashesWith.join(", ")}.` : ""}`;
}

/** Full reference for one style (tool + skill references). */
export function styleDoc(s: VisualStyle): string {
  const refs = s.references.map((r) => `- ${r.name}${r.url ? ` — ${r.url}` : ""}${r.verified ? " (verified CSS)" : ""}${r.notes ? `: ${r.notes}` : ""}`);
  return `# ${s.name} (\`${s.id}\`)
${s.summary}

- Era: ${s.era}
- Default intensity: **${s.defaultIntensity}**
- Fits niches: ${s.fitsNiches.join(", ") || "—"} · Avoid for: ${s.avoidNiches.join(", ") || "—"}
- Fits vibes: ${s.fitsVibes.join(", ")}
- Triggered by: ${s.triggers.join(", ") || "only when named in the brief's style answer"}
- Accent use: ${s.intensity.accent}
- Full use: ${s.intensity.full}
${s.combinesWith.length ? `- Combines with: ${s.combinesWith.join(", ")}` : ""}

${styleBlock({ style: s, intensity: s.defaultIntensity, matched: s.id }).split("\n").slice(4).join("\n")}

## References
${refs.join("\n")}
`;
}

export function styleCatalog(): string {
  return `# Visual styles (${listStyles().length})
Optional flavours. Apply one only when the user asks for it (or picks a suggestion). Most brands need none.

${listStyles()
  .map((s) => `- \`${s.id}\` — **${s.name}** (default ${s.defaultIntensity}). ${s.summary.split(/(?<=\.)\s/)[0]} Fits: ${s.fitsNiches.slice(0, 5).join(", ") || "—"}.`)
  .join("\n")}

Call get_visual_style with an id for the full recipe, or with product + vibe for suggestions.`;
}
