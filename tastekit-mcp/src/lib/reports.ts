// Markdown renderers for the focused tools. Kept separate from the
// composer so the skills generator can reuse the same wording.

import type { Palette } from "../data/directions.js";
import { colorCss, shadeGuide, STEPS, type PaletteResult } from "./color.js";
import { contrast } from "./color.js";
import type { DesignDNA } from "./compose.js";
import { library, type ColorSystem, type Niche, type SectionPattern } from "./library.js";
import { systemCss } from "./systems.js";

const list = (xs: string[] = []) => xs.map((x) => `- ${x}`).join("\n");

export function nichePlaybook(n: Niche): string {
  const refs = n.references
    .map((r) => {
      const f = r.fonts && (r.fonts.display || r.fonts.body) ? ` — fonts: ${[r.fonts.display, r.fonts.body].filter(Boolean).join(" + ")}${r.fonts.verified ? " (verified)" : ""}` : "";
      const pal = r.palette?.length ? ` — palette: ${r.palette.slice(0, 5).join(" ")}` : "";
      return `- **${r.name}** (${r.url})${f}${pal}\n  ${r.whatMakesItDistinct ?? ""}${r.layoutNotes ? `\n  Layout: ${r.layoutNotes}` : ""}`;
    })
    .join("\n");
  return `# Niche playbook: ${n.name} (\`${n.id}\`)

${n.audienceExpectations}

## Sections
- Must have: ${n.sections.mustHave.join(", ")}
- Nice to have: ${n.sections.niceToHave.join(", ")}
- Typical order: ${n.sections.typicalOrder.join(" → ")}

## Layout patterns seen in this niche
${n.layoutPatterns.map((p) => `- **${p.name}** — ${p.description}${p.seenOn?.length ? ` (seen on ${p.seenOn.join(", ")})` : ""}`).join("\n")}

## Typography
Trends:
${list(n.typography.trends)}
Free pairings that fit:
${n.typography.recommendedPairings.map((p) => `- ${p.display} + ${p.body}${p.why ? ` — ${p.why}` : ""}`).join("\n")}
Avoid:
${list(n.typography.avoid)}

## Colour
${list(n.color.principles)}
Avoid:
${list(n.color.avoid)}

## Imagery
${list(n.imagery)}

## Motion
Typical level: ${n.motion.typicalLevel}
${list(n.motion.patterns)}

## Copy voice
Tones: ${n.copyVoice.tones.join(", ")}
${list(n.copyVoice.patterns)}
Avoid: ${n.copyVoice.avoid.join("; ")}

## Niche components
${list(n.components)}

## Clichés (the AI/template version of this niche — don't)
${list(n.cliches)}

## What converts
${list(n.conversion)}

## Reference sites (study the patterns, never copy)
${refs}
`;
}

export function typographyReport(ty: NonNullable<DesignDNA["typography"]>, niche?: Niche): string {
  const f = (x: typeof ty.display) =>
    `**${x.family}** — ${x.classification}, ${x.source}${x.license ? ` (${x.license})` : ""}, weights ${x.weights.join("/")}${x.italics ? " + italics" : ""}. ${x.notes ?? ""}`;
  const st = ty.pairing.setting ?? {};
  const rules = library().typeRules;
  return `# Typography${niche ? ` for ${niche.name}` : ""}

## Primary pairing${ty.fromBrand ? " (from your brand)" : ""}
- Display: ${f(ty.display)}
- Body: ${f(ty.body)}${ty.accent ? `\n- Accent: ${f(ty.accent)}` : ""}
- Why: ${ty.pairing.contrast}
- Personality: ${ty.pairing.personality.join(", ")}
- Setting: display ${st.displayWeight ?? 400} / tracking ${st.displayTracking ?? "-0.01em"} / case ${st.displayCase ?? "none"}; body ${st.bodySize ?? "17px"} / ${st.bodyLineHeight ?? 1.6}${st.labelStyle ? `; labels ${st.labelStyle}` : ""}
- Scale: ${ty.scale.id} (${ty.scale.ratio})

Load:
${ty.cssLinks.map((l) => "```html\n" + l + "\n```").join("\n")}

${ty.system ? `## Type system — ${ty.system.type.name}
Measured from: ${ty.system.type.from.join(", ")}
\`\`\`css
${systemCss(ty.system)}
\`\`\`
- Scale: ${ty.system.type.scale}
- **Headline copy:** ${ty.system.type.headlineCopy}
${list(ty.system.type.rules)}
- Section labels — **${ty.system.label.name}**: ${ty.system.label.css}
- Emphasis — **${ty.system.emphasis.name}**: ${ty.system.emphasis.how}
- Never italicise / recolour / swap the font of ONE word inside a headline.
` : `## Signature treatments
${ty.treatments.map((t) => `- **${t.name}** — ${t.description}`).join("\n")}
`}
## Alternatives
${ty.alternatives.map((a) => `- ${a.display} + ${a.body} — ${a.contrast}`).join("\n")}

## Rules
${list(rules.principles.slice(0, 10))}

## Never use (AI-default fonts)
${rules.overused.slice(0, 14).map((o) => `- ${o.family} → try ${o.useInstead.slice(0, 3).join(", ")}`).join("\n")}
`;
}

export function paletteReport(r: PaletteResult, niche?: Niche, cs?: ColorSystem | null): string {
  const checks = (p: Palette) =>
    [
      `text/bg ${contrast(p.text, p.bg).toFixed(1)}:1`,
      `muted/bg ${contrast(p.muted, p.bg).toFixed(1)}:1`,
      `accent-text/accent ${contrast(p.accentText, p.accent).toFixed(1)}:1`,
    ].join(" · ");
  return `# Colour: ${r.mood.name} (\`${r.mood.id}\`, ${r.mood.strategy})
Personality: ${r.mood.personality.join(", ")}
${r.notes.length ? "\n" + list(r.notes) + "\n" : ""}
## Shades
| step | ${STEPS.join(" | ")} |
|---|${STEPS.map(() => "---").join("|")}|
${(["primary", "secondary", "neutral"] as const).map((n) => `| ${n} | ${STEPS.map((st) => (r.scales[n].anchor === st ? `**${r.scales[n].steps[st]}**` : r.scales[n].steps[st])).join(" | ")} |`).join("\n")}

${shadeGuide(r)}

\`\`\`css
${colorCss(r, "both")}
\`\`\`
Contrast — light: ${checks(r.light)}
Contrast — dark: ${checks(r.dark)}
${cs ? `\n## Colour system — ${cs.name}\nAccent share: **${cs.accentShare}** (measured on ${cs.from.slice(0, 4).join(", ")}).\n${list(cs.rules)}\n` : ""}
## How to use it (${r.mood.strategy})
${
  {
    "ink-only": "- Almost no colour: hierarchy comes from type and space. --accent is the ink colour; use --highlight for at most one detail per screen.",
    "single-accent": "- One accent with ONE job (primary action, or tags, or stat units). Never a highlighted single word in a headline. Everything else is neutrals.",
    "two-tone": "- Two related tones: --accent for actions, --highlight for one recurring detail (price, label, rule). Never side by side as equals.",
    "colour-block": "- Use --accent as big FILLS: a full-bleed section, a sticker, a highlighter behind a word. Text on top uses --accent-text. For accent-coloured text use --accent-ink.",
  }[r.mood.strategy]
}
- Neutrals are tinted toward the accent hue; never replace them with pure #FFFFFF / #000000 / Tailwind grays.
${niche ? `\n## ${niche.name} colour notes\n${list(niche.color.principles.slice(0, 5))}\nAvoid: ${niche.color.avoid.slice(0, 4).join("; ")}` : ""}
`;
}

export function layoutReport(
  L: { grid?: { name: string; description: string }; rhythm?: { name: string; description: string }; sections: Array<{ slot: string; pattern: SectionPattern }> },
  niche?: Niche,
  listing = false,
): string {
  const secs = L.sections
    .map(
      (s) =>
        `### ${listing ? "" : s.slot + " — "}${s.pattern.name} (\`${s.pattern.id}\`)${s.pattern.generic ? " ⚠ GENERIC — the AI default, shown so you can avoid it" : ""}
${s.pattern.wireframe ? "```\n" + s.pattern.wireframe + "\n```\n" : ""}${s.pattern.description}
Personality: ${s.pattern.personality.join(", ")}${s.pattern.seenOn?.length ? ` · Seen on: ${s.pattern.seenOn.join(", ")}` : ""}`,
    )
    .join("\n\n");
  return `# Layout${niche ? ` for ${niche.name}` : ""}
${L.grid ? `- Grid: **${L.grid.name}** — ${L.grid.description}` : ""}
${L.rhythm ? `- Rhythm: **${L.rhythm.name}** — ${L.rhythm.description}` : ""}

${secs}
`;
}
