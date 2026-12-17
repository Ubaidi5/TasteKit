import { sectionCodeLine } from "./section-code-ids.js";
import { type Direction, type Palette } from "../data/directions.js";
import { MOTION, REDUCED_MOTION_BASE, REVEAL_OBSERVER, type MotionRecipe } from "../data/motion.js";
import { PAGE_STRUCTURES } from "../data/brief.js";
import { type Brief, motionLevel, statedPrices, themeChoice, type MotionLevel } from "./brief-utils.js";
import { type DesignDNA, paletteSummary } from "./compose.js";
import { library, type MotionPattern, type SectionPattern } from "./library.js";
import { systemCss } from "./systems.js";
import { colorCss, shadeGuide, STEPS } from "./color.js";
import { styleBlock } from "./styles.js";
import { UI_NICHES, imageryBlock, standInLine } from "./imagery.js";
import { footerBlock } from "./footer.js";
import { featuresBlock } from "./features.js";
import { testimonialsBlock } from "./testimonials.js";
import { processBlock } from "./process.js";
import { pricingBlock } from "./pricing.js";
import { statsBlock } from "./stats.js";
import { faqBlock } from "./faq.js";
import { teamBlock } from "./team.js";
import { workBlock } from "./work.js";
import { contactBlock } from "./contact.js";
import { storyBlock } from "./stories.js";
import { backgroundBlock } from "./backgrounds.js";
import { navBlock } from "./nav.js";
import { heroBlock } from "./hero.js";
import { localFooter, localSeals, localTeam, localize, nicheCautions } from "./wording.js";
import { accentAskers, accentBudget, bansLine, componentLines, directionBans, FAR_SHADE, focusableSlots, heroProofLine, heroSurfaceLayer, opaqueSections, ROUNDED, sharpUi } from "./consistency.js";
import { NO_SCORE, briefFacts, type BriefFacts } from "./exclusions.js";
import { copyBlock } from "./copy.js";
import { MOMENTS, type Moment } from "../data/moments.js";
import { lineHeightFor, pickUiSystem, trackingFor, uiCssVars, uiResponsiveBlock, uiShapeBlock, uiTheme } from "./ui-system.js";
import { rng, seedFrom } from "./seed.js";

export const ANTI_SLOP_RULES = [
  "No purple/indigo/violet-to-blue gradients. No gradient text unless the direction asks for it.",
  "No AI-default fonts (Inter, Roboto, Arial, Poppins, Montserrat, Manrope, DM Sans, Space Grotesk, Playfair Display, Cormorant Garamond…). Use ONLY the fonts in this spec.",
  "No grid of 3 (or 6) identical cards with an icon in a coloured circle + title + paragraph.",
  "No emoji as icons or in headings.",
  "No generic copy: 'Unlock', 'Unleash', 'Elevate', 'Seamless', 'Revolutionize', 'Supercharge', 'Empower', 'Next-level', 'Cutting-edge', 'In today's fast-paced world'. Write specific claims about THIS product.",
  "No Lorem ipsum, 'John Doe', 'Acme Inc', or round fake numbers (10,000+ users). Use the user's real content, or realistic specific placeholders clearly marked [REPLACE].",
  "Not everything centered. Use the direction's layout rules; left-aligned asymmetric layouts read as designed.",
  "Not every element is a rounded-2xl card with shadow-lg. Vary containers: rules, bands, full-bleed, plain text.",
  "One primary accent colour used with restraint. Colours come ONLY from the tokens and the primary / secondary / neutral shades below.",
  "Every animation must have a prefers-reduced-motion fallback. Never `transition: all`.",
  "Real hierarchy: one dominant element per section. Big type contrast between headline and body.",
  "Never style ONE word differently inside a headline sentence (an italic/serif word, a coloured word, a highlighted word). 0 of 30 professional templates do it; it is the #1 AI tell. Emphasis applies to a whole line set on its own line (a serif second line in italic), a whole clause, a brand or product name split into two tones, or an attached object (number, image, index).",
  "No 4–6 word slogan headlines on every section. Follow the Type system's headline-copy rule (a name/label, or a full sentence with a full stop).",
  "Accessible: 4.5:1 text contrast, visible focus states, alt text, semantic HTML landmarks.",
];

/** The one-word rule once the Type system's Emphasis block (printed above) names the page's own device. */
const ONE_WORD_SHORT = "Never style ONE word differently inside a headline sentence (italic, serif, colour, highlight): the #1 AI tell (0 of 30 professional templates). Use the Emphasis device above.";

function hexes(s: string | undefined): string[] {
  return (s ?? "").match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) ?? [];
}

function luminance(hex: string): number {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function applyBrand(p: Palette, brand: string | undefined): Palette {
  const [a, h] = hexes(brand);
  if (!a) return p;
  const cw = (luminance("#FFFFFF") + 0.05) / (luminance(a) + 0.05);
  const cb = (luminance(a) + 0.05) / (luminance("#0A0A0A") + 0.05);
  return { ...p, accent: a, accentText: cw >= cb ? "#FFFFFF" : "#0A0A0A", highlight: h ?? p.highlight };
}

function cssVars(p: Palette, indent = "  "): string {
  return Object.entries(p)
    .map(([k, v]) => `${indent}--${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}: ${v};`)
    .join("\n");
}

function typeScale(d: Direction, ratioOverride?: number, heroOverride?: string): string {
  const base = d.scale.base;
  const ratio = ratioOverride ?? d.scale.ratio;
  const steps = ["sm", "base", "lg", "xl", "2xl", "3xl", "4xl"];
  return steps
    .map((s, i) => `  --text-${s}: ${((base * Math.pow(ratio, i - 1)) / 16).toFixed(3)}rem;`)
    .concat([`  --text-hero: ${heroOverride ?? d.scale.heroClamp};`])
    .join("\n");
}

function recipesFor(d: Direction, level: MotionLevel): MotionRecipe[] {
  if (level === "none") return [];
  const allowed: Record<MotionLevel, string[]> = {
    none: [],
    subtle: ["subtle"],
    expressive: ["subtle", "expressive"],
    cinematic: ["subtle", "expressive", "cinematic"],
  };
  return d.motion.recipes
    .map((id) => MOTION.find((m) => m.id === id))
    .filter((m): m is MotionRecipe => !!m && allowed[level].includes(m.level));
}

const COMMERCE_NICHES = new Set(["fashion-ecommerce", "beauty-skincare", "jewelry", "furniture-home", "kids-toys"]);

function structureFor(brief: Brief, nicheId?: string) {
  const page = (brief.pageType ?? "").toLowerCase();
  const t = `${page} ${brief.product}`.toLowerCase();
  const key =
    Object.keys(PAGE_STRUCTURES).find((k) => page.includes(k)) ??
    (/\b(?:dashboard|admin)\b/.test(t) ? "dashboard / app screen"
      : /\bportfolio\b/.test(t) ? "portfolio"
      : /\b(?:e-?commerce|online store|product page)\b/.test(page) || (nicheId && COMMERCE_NICHES.has(nicheId)) ? "e-commerce / product page"
      : t.includes("blog") || t.includes("newsletter") ? "blog / content"
      : t.includes("event") || t.includes("launch") ? "event / launch page"
      : "landing page");
  return { key, ...PAGE_STRUCTURES[key] };
}

const fallbackStack = (category: string) =>
  category === "serif" ? "Georgia, serif" : category === "mono" ? "ui-monospace, monospace" : category === "script" ? "cursive" : "system-ui, sans-serif";

/** Rewrite a hero recipe's italic emphasis into an upright one when the face or the rules have no italic. */
export function uprightHero(block: string, reason: string): string {
  if (!reason) return block;
  return block
    .replace(/(\*\*Emphasis:\*\* )([^\n]*?italic[^\n]*?)(\. Line-level only)/i, `$1Second line in muted ink, upright (no italic: ${reason})$3`)
    .replace(/\b(an|its|the) italic second line\b/gi, (_, a: string) => `${a === "an" ? "a" : a} muted second line`)
    .replace(/\bitalic second line\b/gi, "muted second line")
    .replace(/\(italic\)/g, "(muted)")
    .replace(/\bin italic\b/gi, "in muted ink");
}

/** Software's render hero is its own UI, drawn on the page's stage (a studio photo with multiply needs a light one). */
function uiHero(block: string, nicheId?: string): string {
  return UI_NICHES.has(nicheId ?? "") ? block.replace(/A product render or studio photo on a plain background \(mix-blend-mode: multiply on a light stage works for white backgrounds\)\./, "The product's own object, drawn: its real UI on an SVG or CSS 3D shape in the palette, on this page's own stage (not a studio photo).") : block;
}

/** The price the brief states, and where it goes: it is content, never dropped. */
function statedPriceLine(brief: Brief, dna?: DesignDNA): string {
  const prices = statedPrices([brief.product, brief.content, brief.goal].filter(Boolean).join(" "));
  if (!prices.length) return "";
  const slots = dna?.layout.sections.map((s) => s.slot) ?? [];
  const where = slots.includes("pricing")
    ? "in the Pricing section (the plan, what it includes, and the trial or first step), and once more beside the hero's main button"
    : slots.includes("menu-list")
      ? "on the dish's menu row and in the hero beside the order button (\"Order the Double · Rs 1,450\" shape)"
      : "in the hero beside the main button and again in the closing call to action";
  return `- **Stated price:** ${prices.join(" · ")} — show it ${where}. A price the client gave is content: never drop it or round it.`;
}

export function buildSpec(d: Direction, brief: Brief, dna?: DesignDNA): string {
  return localSeals(specText(d, brief, dna), dna?.niche?.id, brief);
}

function specText(d: Direction, brief: Brief, dna?: DesignDNA): string {
  const level = motionLevel(brief);
  const theme = themeChoice(brief, d.defaultTheme);
  const light = dna ? dna.color.light : applyBrand(d.palette.light, brief.brand);
  const dark = dna ? dna.color.dark : applyBrand(d.palette.dark, brief.brand);
  const ty = dna?.typography ?? null;
  const primary = theme === "dark" ? dark : light;
  const recipes = recipesFor(d, level);
  const structure = structureFor(brief, dna?.niche?.id);
  const stack = (brief.stack ?? "").toLowerCase();
  const tailwind = /tailwind|react|next|vue|nuxt|svelte/.test(stack);
  const ui = dna?.ui ?? pickUiSystem({ direction: d, rand: rng(seedFrom(d.id, brief.product, "ui")) });
  const bans = directionBans(d);
  // Italic emphasis needs a display face that has an italic, and a type system and direction that allow one.
  const noItalic = !ty ? "" : !ty.display.italics ? `${ty.display.family} has no italic` : bans.italic ? `${d.name} never italicises the display face` : [...(ty.system?.type.rules ?? []), ty.system?.type.headlineCopy ?? ""].some((r) => /never italici|no italics/i.test(r)) ? "the type system never italicises the serif" : "";

  const tokens = [
    dna ? colorCss(dna.color, theme) : "",
    `:root {`,
    ty ? `  --font-display: "${ty.display.family}", ${fallbackStack(ty.display.category)};` : `  --font-display: "${d.fonts.display}", serif;`,
    ty ? `  --font-body: "${ty.body.family}", ${fallbackStack(ty.body.category)};` : `  --font-body: "${d.fonts.body}", sans-serif;`,
    ty?.accent ? `  --font-accent: "${ty.accent.family}", ${fallbackStack(ty.accent.category)};` : "",
    ty?.mono ? `  --font-mono: "${ty.mono.family}", ui-monospace, monospace;` : !ty && d.fonts.mono ? `  --font-mono: "${d.fonts.mono}", monospace;` : `  --font-mono: ui-monospace, monospace;`,
    dna ? "" : cssVars(primary),
    `  --radius: ${d.shape.radius.match(/\d+px/)?.[0] ?? "0px"};`,
    ...uiCssVars(ui),
    `  --ease: ${d.motion.easing.match(/cubic-bezier\([^)]+\)/)?.[0] ?? "cubic-bezier(0.16, 1, 0.3, 1)"};`,
    typeScale(d, ty?.scale.ratio, ty?.system?.h1Size),
    `}`,
    theme === "both" && !dna
      ? `[data-theme="dark"] {\n${cssVars(dark)}\n}\n@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {\n${cssVars(dark, "    ")}\n  } }`
      : "",
    `body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }`,
    ty?.system ? systemCss(ty.system) : `h1, h2, h3 { font-family: var(--font-display); }`,
    REDUCED_MOTION_BASE,
  ]
    .filter(Boolean)
    .join("\n");

  const tailwindBlock = tailwind
    ? `
### Tailwind mapping
Keep the CSS variables above in your global CSS, then extend Tailwind so classes use the tokens (never raw Tailwind palette colours like \`bg-indigo-600\`):

\`\`\`js
// tailwind.config.js  (Tailwind v4: put the same names under @theme in CSS)
theme: { extend: {
  colors: { bg: 'var(--bg)', surface: 'var(--surface)', text: 'var(--text)', muted: 'var(--muted)', border: 'var(--border)', accent: 'var(--accent)', 'accent-text': 'var(--accent-text)', highlight: 'var(--highlight)',${dna ? `\n    ${["primary", "secondary", "neutral"].map((n) => `${n}: { ${STEPS.map((st) => `${st}: 'var(--${n}-${st})'`).join(", ")} }`).join(",\n    ")}` : ""} },
  fontFamily: { display: 'var(--font-display)', body: 'var(--font-body)', mono: 'var(--font-mono)' },
  borderRadius: { DEFAULT: 'var(--radius)', button: 'var(--radius-button)', input: 'var(--radius-input)', card: 'var(--radius-card)', image: 'var(--radius-image)' },
  spacing: { 'control-sm': 'var(--control-sm)', 'control-md': 'var(--control-md)', 'control-lg': 'var(--control-lg)', input: 'var(--input-h)', touch: 'var(--touch-min)', section: 'var(--space-section)', 'section-sm': 'var(--space-section-sm)' },
  boxShadow: { overlay: 'var(--shadow-overlay)' },
  transitionTimingFunction: { brand: 'var(--ease)' },
}}
\`\`\`
Tailwind v4 (CSS-first): add this to your main CSS for the shape, size and spacing utilities (\`rounded-card\`, \`rounded-button\`, \`h-control-md\`, \`h-input\`, \`min-h-touch\`, \`py-section\`, \`md:py-section\` with \`py-section-sm\` on mobile, \`shadow-overlay\`):
\`\`\`css
${uiTheme(ui)}
\`\`\`
Use \`motion-reduce:\` variants (or the global reduced-motion block) on every animated element.`
    : "";

  let sharedObserverPrinted = false;
  const recipeBlocks = recipes
    .map((r) => {
      let js = r.js;
      if (js === REVEAL_OBSERVER) {
        if (sharedObserverPrinted) js = "// uses the shared [data-reveal] observer printed above";
        sharedObserverPrinted = true;
      }
      return [
        `#### ${r.name} (\`${r.id}\`, ${r.level})`,
        `Use for: ${r.use}`,
        r.html ? "```html\n" + r.html + "\n```" : "",
        "```css\n" + r.css + "\n```",
        js ? "```js\n" + js + "\n```" : "",
        r.notes ? `Note: ${r.notes}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

  // The section recipes, built first: the page-level lines above them (accent budget, radius, surface) read them.
  const facts = dna ? briefFacts(brief, dna.niche?.id) : undefined;
  const surface = dna?.background && (dna.background.slot === "hero" || dna.background.slot === "page") ? heroSurfaceLayer(dna.hero.recipe.layers) : undefined;
  const heroText = dna ? uprightHero(uiHero(heroBlock(dna.hero), dna.niche?.id) + bansLine(bans, heroBlock(dna.hero)), noItalic) + (surface ? `\n- **One surface:** layer 1 (${surface}) gives way to the page's \`${dna.background!.recipe.id}\` background; never a second texture or grid over it.` : "") + heroProofLine(dna.hero.recipe, facts!) : "";
  const sectionText = dna ? [dna.story && storyBlock(dna.story), dna.stats && statsBlock(dna.stats), dna.work && workBlock(dna.work), dna.features && featuresBlock(dna.features), dna.process && processBlock(dna.process), dna.testimonials && testimonialsBlock(dna.testimonials, facts), dna.team && localTeam(teamBlock(dna.team), dna.niche?.id, brief), dna.pricing && pricingBlock(dna.pricing), dna.faq && faqBlock(dna.faq), dna.contact && contactBlock(dna.contact)].filter(Boolean).map((b) => `\n${b}\n`).join("") : "";
  const footerText = dna ? localFooter(footerBlock(dna.footer), dna.niche?.id, brief) + bansLine(bans, footerBlock(dna.footer)) : "";
  const pageText = dna ? localize(navBlock(dna.nav) + "\n\n" + heroText + "\n\n" + layoutBlock(structure, dna, facts, brief), dna.niche?.id, brief) : layoutBlock(structure, dna);
  const asks = accentAskers(`\n${pageText}\n${sectionText}\n${footerText}`);
  const sharp = !!dna && sharpUi(dna) && ROUNDED.test(`${pageText}${sectionText}${footerText}${dna.imagery.motifs.primary.css}${dna.imagery.motifs.accent?.css ?? ""}`);
  const opaque = dna?.background?.slot === "page" ? opaqueSections(d, dna) : "";
  const standIn = dna && facts && !facts.ownPhotos ? standInLine(dna.imagery) : "";
  // Under a 0px direction the motif and placeholder CSS lose their small radii too (pills and circles stay).
  const square = (t: string) => (sharp ? t.replace(/border-radius:\s*[1-9]\d?px/g, "border-radius: 0") : t);

  return `# Design spec — ${d.name}${dna?.niche ? ` × ${dna.niche.name}` : ""}
> ${d.tagline}
> Feeling to aim for: ${d.reference}
${dna ? `> Design DNA #${dna.seed.toString(36)}: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another ${dna.niche?.name.toLowerCase() ?? "brand"} gets a different combination. Pass \`variant: 1, 2…\` to re-roll.` : ""}
${dna?.niche ? `\n## Niche: ${dna.niche.name}\n${dna.niche.audienceExpectations}\n- Must have: ${dna.niche.sections.mustHave.join(", ")}\n- Niche components: ${dna.niche.components.slice(0, 6).join("; ")}\n- What converts: ${dna.niche.conversion.slice(0, 4).join("; ")}\n${nicheCautions(dna.niche.id, brief).map((c) => `- **Caution:** ${c}\n`).join("")}` : ""}
Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** ${brief.product}
- **Audience:** ${brief.audience ?? "—"}
- **Goal:** ${brief.goal ?? "—"}
- **Feel:** ${brief.vibe}
- **Theme:** ${theme} · **Motion:** ${level} · **Stack:** ${brief.stack ?? "single HTML file"}
${statedPriceLine(brief, dna)}
${brief.references ? `- **References:** ${brief.references}` : ""}
${brief.brand ? `- **Brand (overrides defaults):** ${brief.brand}` : ""}

## Typography
${typographyBlock(d, ty, tailwind, dna)}
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): ${[24, 32, 40, 56, 72, 96, 128].map((px) => `${px}px → ${lineHeightFor(px)} / ${trackingFor(px) === 0 ? "0" : trackingFor(px) + "em"}`).join(" · ")} (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
\`\`\`css
${tokens}
\`\`\`
${tailwindBlock}
${dna ? `\n### Shades\n${shadeGuide(dna.color)}${tailwind ? "\n- Tailwind: `text-primary-500`, `bg-primary-100`, `border-neutral-200`, `bg-secondary-500/20` (opacity modifiers work on the shade variables in Tailwind v4)." : ""}\n${dna.color.notes.length ? list(dna.color.notes) : ""}` : ""}
${dna?.colorSystem ? `
### Colour system — ${dna.colorSystem.name}
Accent share of the page: **${dna.colorSystem.accentShare}** (measured on ${dna.colorSystem.from.slice(0, 4).join(", ")}).
${list(dna.colorSystem.rules)}
- Muted text = the text colour at 60–80% opacity (or --muted). Separate sections with 1px hairlines / close tones; ${d.layout.some((l) => /inversion as the main rhythm/i.test(l)) ? "black/white inversion is this direction's rhythm, so inverted bands may repeat, but never two in a row and never more than one section in three" : dna?.layout.rhythm?.id === "rhythm-dark-light-switch" ? "the page rhythm inverts the hero and the closing section: those two are the page's only inverted bands" : "at most ONE inverted band"}.` : ""}

${uiShapeBlock(ui)}${sharp ? "\n- **0px wins over the recipes:** this direction is square, so every recipe or motif below that rounds a panel, card, frame or tile (or gives a radius in px) is square here; only the pill for tags and true circles (avatars, dots, pins) stay round." : ""}

${dna?.style ? styleBlock(dna.style, dna.color, theme) + "\n" : ""}
## Layout
${list(d.layout)}${accentBudgetLine(d, dna, asks)}

${pageText}
${sectionText}${dna ? "\n" + footerText + "\n" : ""}

${uiResponsiveBlock(ui, !!dna?.nav)}

## Components
${list(componentLines(d, dna, asks))}

## Motion — ${level}
${level === "none" ? "No animation beyond 150ms colour/opacity hover transitions." : dna?.motion ? motionBlock(dna.motion, level, recipes) : `Personality: ${d.motion.personality}\nEasing: \`${d.motion.easing}\` · Durations: ${d.motion.durations}\n${recipeBlocks}`}

${dna ? square(ownStamp(imageryBlock(dna.imagery, standIn, dna.background?.from === "motif" ? dna.background.recipe.id : undefined, false), brief)) + (dna.background ? `\n\n${backgroundBlock(dna.background, opaque)}` : "") + `\n\nDirection notes on imagery:\n${list(d.imagery)}` : `## Imagery\n${list(d.imagery)}`}

${dna ? copyBlock(dna.copy, { niche: dna.niche, headlineRule: ty?.system?.type.headlineCopy, content: brief.content, fetch: COPY_FETCH }) + `\n\nDirection notes on copy:\n${list(d.copy)}` : `## Copy\n${list(d.copy)}\n${brief.content ? `\nUse the user's real content:\n> ${brief.content.slice(0, 2000)}` : "\nNo content was provided: write specific, believable copy for THIS product and mark anything invented with [REPLACE]."}`}

## Never do (this direction)
${list(d.avoid)}

${dna?.niche ? `## Never do (${dna.niche.name} clichés)\n${list(dna.niche.cliches.slice(0, 8))}\n` : ""}
## Never do (anti-slop rules)
${list(ty?.system ? ANTI_SLOP_RULES.map((r) => (r.startsWith("Never style ONE word") ? ONE_WORD_SHORT : r)) : ANTI_SLOP_RULES)}

## Before you show the result
1. Run \`audit_ui\` with your code and \`directionId: "${d.id}"\`${ty ? `, \`fonts: ${JSON.stringify([...new Set([ty.display.family, ty.body.family, ...(ty.accent ? [ty.accent.family] : []), ...(ty.mono ? [ty.mono.family] : [])])])}\`` : ""}. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
`.replace(/\n{3,}/g, "\n\n");
}

/** Where the copy tells' examples and fixes live (the spec names the tells; get_copy_guide prints them in full). */
const COPY_FETCH = "`get_copy_guide` with this brief's `product` and `vibe` (engine: `copy --product … --vibe …`)";

/** Sections too tall or too interactive to stick (forms, grids, lists, accordions, directories). */
const TALL_SLOTS = /^(?:nav|hero|footer|contact|contact-booking|product-grid|menu|pricing|faq|team|work|case-study|features|process|testimonials|donate|signup|listings)$/;
/** A sticky stack only works on sections that fit one screen and hold nothing to tab to: name them. */
function stickyStackLine(slots: string[], focusable: Set<string> = new Set()): string {
  const ok = slots.filter((x) => !TALL_SLOTS.test(x) && !focusable.has(x));
  return ok.length
    ? ` Stick only sections that fit one screen and hold nothing focusable: here ${ok.map((x) => `**${x}**`).join(", ")}; every other section scrolls normally (forms, grids, lists and accordions never stick, or their bottoms hide). Desktop (≥1024px) only, none under reduced motion.`
    : " No section on this page fits one screen without a form, grid or list, so apply it nowhere and let the page scroll normally.";
}

/** A direction that caps the accent ("max 3 places"), or a colour system that gives it one job, outranks recipes that
 *  each ask for it: the direction's cap is always printed; one job only when the chosen recipes ask past it. */
function accentBudgetLine(d: Direction, dna: DesignDNA | undefined, asks: string[]): string {
  const b = accentBudget(d, dna);
  if (!b) return "";
  if (b.why === "direction") {
    const n = d.layout.find((l) => /\baccent\b[^.]*\bplaces\b/i.test(l))!.match(/\b(?:max|at most|exactly)\s+(\w+)\s+places\b/i)![1];
    return `\n- **Accent budget (${n} places) beats the recipes:** recipes below that each ask for the accent (a nav button, units, rings, arrows, underlines) share these ${n}. Spend them on the main action first, then the one or two things the page is about; everything else (the full recipes too) uses ink or ${FAR_SHADE}.`;
  }
  return asks.length > b.n ? `\n- **Accent budget (one job) beats the recipes:** ${asks.join(", ")} each ask for the accent; it does one job here, the main action's button. Every other accent they name (units, rings, links, underlines, glows) uses ink or ${FAR_SHADE}.` : "";
}

/** The weights the links load: anything a direction, recipe or system names outside them snaps to the nearest. */
function loadedLine(loaded: Record<string, number[]> | undefined): string {
  const fams = Object.entries(loaded ?? {}).filter(([, w]) => w.length);
  if (!fams.length) return "";
  return `\n- **Weights loaded:** ${fams.map(([f, w]) => `${f} ${w.join("/")}`).join(" · ")}. Any other weight named below means the nearest of these (no faux bold).`;
}

function typographyBlock(d: Direction, ty: DesignDNA["typography"], tailwind: boolean, dna?: DesignDNA): string {
  const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");
  if (!ty) {
    return `- Display: **${d.fonts.display}** · Body: **${d.fonts.body}**${d.fonts.mono ? ` · Mono: **${d.fonts.mono}**` : ""}
- Load: \`<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=${d.fonts.googleFamilies}&display=swap" rel="stylesheet">\`
${list(d.fonts.rules)}`;
  }
  const st = ty.pairing.setting ?? {};
  const fmt = (f: typeof ty.display, role: string) =>
    `**${f.family}** (${role}; ${f.classification}, ${f.source}${f.license ? `, ${f.license}` : ""}) — ${f.notes ?? ""}`;
  // The scale is already chosen above ("Type scale: …"), so the rule for choosing one is left out. With a Type
  // system the rest are decided too: the rules for choosing fonts (overuse, family count, contrast axes) picked
  // this pairing, and its sizes and the size curve's tracking state the clamp and tracking rules. They stay one
  // call away (get_typography prints them), for when the user swaps fonts.
  const principles = ty.system ? [] : library().typeRules.principles.slice(0, 6).filter((p) => !/^Type-scale ratio follows personality/i.test(p));
  return `${ty.fromBrand ? "Using your brand fonts.\n" : ""}- Display: ${fmt(ty.display, "headlines")}
- Body: ${fmt(ty.body, "text & UI")}${ty.accent ? `\n- Accent: ${fmt(ty.accent, "labels / numerals")}` : ""}${ty.mono && ty.mono !== ty.accent ? `\n- Mono: ${fmt(ty.mono, "code / data / labels")}` : ""}
- Why this pair: ${ty.pairing.contrast}
- Setting: display weight ${st.displayWeight ?? 400}, tracking ${st.displayTracking ?? "-0.01em"}, case ${st.displayCase ?? "none"} · body ${st.bodySize ?? "17px"} / ${st.bodyLineHeight ?? 1.6}${st.labelStyle ? ` · labels: ${st.labelStyle}` : ""}
- Type scale: ${ty.scale.id} (ratio ${ty.scale.ratio}) — ${ty.scale.use}
- Load:
${ty.cssLinks.map((l) => "  `" + l + "`").join("\n")}${tailwind ? "\n  (Next.js: prefer `next/font/google` / `next/font/local` with the same families)" : ""}${ty.googleSwap ? `\n- **Google Fonts only?** ${ty.googleSwap.names.join(", ")} (same role, close shape; Fontshare is free but some stacks and rules can't load it). Load instead: \`${ty.googleSwap.link}\`` : ""}${loadedLine(ty.loaded)}

${ty.system ? systemBlock(ty.system, dna) : `Headline treatments to use (pick one as the page's signature, use it max 2–3 times):
${ty.treatments.map((t) => `- **${t.name}** — ${t.description}`).join("\n")}
`}
${principles.length ? `Typography rules:\n${list(principles)}` : `Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? \`get_typography\` with this brief's \`product\`, \`vibe\` and \`directionId: "${d.id}"\` lists them (engine: \`typography --product … --vibe … --direction ${d.id}\`).`}
- Direction's type attitude (applied to THESE fonts): ${(d.fonts.rules[0] ?? "")
    .replaceAll(d.fonts.display, "the display font")
    .replaceAll(d.fonts.body, "the body font")
    .replace(/\b[1-9]00\/[1-9]00\b/g, `${ty.pairing.setting?.displayWeight ?? 400}`)
    // Drop clauses that name fonts this spec doesn't use (e.g. "or Instrument Serif for …").
    .split(/,\s*or\s+|;\s*/)
    .filter((clause) => !library().fonts.some((f) => f.family.length > 4 && clause.includes(f.family) && ![ty.display.family, ty.body.family, ty.accent?.family, ty.mono?.family].includes(f.family)))
    .join(", or ")}

If the user dislikes the fonts, offer these alternatives: ${ty.alternatives.map((a) => `${a.display} + ${a.body}`).join(" · ")} (or call get_design_spec with a new \`variant\`).`;
}

/** Every motion recipe: researched library patterns (incl. WebGL) + the directions' legacy recipes. */
export function motionCatalog(): string {
  const lib = library().motion.patterns;
  const groups = [...new Set(lib.map((p) => p.group))];
  return [
    ...groups.map((g) => `### ${g}\n${lib.filter((p) => p.group === g).map((p) => `- \`${p.id}\` (${p.level}${p.library !== "none" ? `, ${p.library}` : ""}) — ${p.name}${p.avoidWhen ? `. Avoid: ${p.avoidWhen.slice(0, 90)}` : ""}`).join("\n")}`),
    `### signature moments (dependency-free; bind each to ONE section)\n${MOMENTS.map((m) => `- \`${m.id}\` (${m.minLevel}+) — ${m.name}: ${m.what.split(". ")[0]}. Sections: ${m.slots.join(", ")}`).join("\n")}`,
    `### direction signatures\n${MOTION.filter((m) => !lib.some((p) => p.id === m.id)).map((m) => `- \`${m.id}\` (${m.level}) — ${m.name}: ${m.use}`).join("\n")}`,
  ].join("\n\n");
}

/** A moment without its code (the code is one get_motion_recipes call away, to keep the spec under the MCP
 * output limit). The page's main moment also keeps its knobs, phone plan and reduced-motion plan; the others' come
 * with their code (momentBlock prints all of them), and so does every "don't use for": the picker already bound
 * each moment to a section it fits. */
export function momentSummary(m: Moment, where: { slot: string; patternName?: string; asked?: boolean }, main = false): string {
  return [
    `#### ${m.name} (\`${m.id}\`) → the **${where.slot}** section${where.patternName ? ` (built with the *${where.patternName}* pattern)` : ""}`,
    where.asked ? "The user asked for this." : "",
    m.what,
    main ? `Code: fetch \`${m.id}\` with \`get_motion_recipes\` (listed in the fetch line below).` : "Code, knobs, phone and reduced-motion plan: the fetch line below.",
    main ? `Knobs: ${m.knobs.join(" · ")}` : "",
    main ? `Mobile: ${m.mobile}` : "",
    main ? `Reduced motion: ${m.reducedMotion}` : "",
  ].filter(Boolean).join("\n");
}

/** A signature moment recipe, optionally bound to a section of this page. */
export function momentBlock(m: Moment, where?: { slot: string; patternName?: string; asked?: boolean }): string {
  return [
    `#### ${m.name} (\`${m.id}\`)${where ? ` → the **${where.slot}** section${where.patternName ? ` (built with the *${where.patternName}* pattern)` : ""}` : ""}`,
    where?.asked ? "The user asked for this." : "",
    m.what,
    "```html\n" + m.html + "\n```",
    "```css\n" + m.css + "\n```",
    "```js\n" + m.js + "\n```",
    `Knobs:\n${m.knobs.map((k) => `- ${k}`).join("\n")}`,
    `Mobile: ${m.mobile}`,
    `Reduced motion: ${m.reducedMotion}`,
    `Don't use for: ${m.avoidWhen}`,
  ].filter(Boolean).join("\n");
}

export function motionRecipeDoc(id: string): string {
  const mo = MOMENTS.find((x) => x.id === id);
  if (mo) return momentBlock(mo);
  const p = library().motion.patterns.find((x) => x.id === id);
  if (p) return patternBlock(p);
  const r = MOTION.find((m) => m.id === id);
  if (!r) return `## ${id}\nUnknown recipe.`;
  return `## ${r.name} (\`${r.id}\`)\n${r.use}\n${r.html ? "\`\`\`html\n" + r.html + "\n\`\`\`\n" : ""}\`\`\`css\n${r.css}\n\`\`\`\n${r.js ? "\`\`\`js\n" + r.js + "\n\`\`\`\n" : ""}${r.notes ? `Note: ${r.notes}` : ""}`;
}

export function patternBlock(p: MotionPattern): string {
  const params = Object.entries(p.params ?? {}).filter(([, v]) => v !== "" && v != null).map(([k, v]) => `${k} ${typeof v === "object" ? JSON.stringify(v) : v}`).join(" · ");
  return [
    `#### ${p.name} (\`${p.id}\`, ${p.level}${p.library !== "none" ? `, ${p.library}` : ""})`,
    params ? `Measured: ${params}` : "",
    p.seenOn.length ? `Seen on: ${p.seenOn.slice(0, 2).join(" · ")}` : "",
    p.html ? "```html\n" + p.html + "\n```" : "",
    p.css ? "```css\n" + p.css + "\n```" : "",
    p.js ? "```js\n" + p.js + "\n```" : "",
    p.fallback ? `Fallback: ${p.fallback}` : "",
    p.perf ? `Performance: ${p.perf}` : "",
    p.reducedMotion ? `Reduced motion: ${p.reducedMotion}` : "",
    p.avoidWhen ? `Don't use for: ${p.avoidWhen}` : "",
    p.group === "webgl" && library().motion.webglRules.length ? `WebGL rules:\n${library().motion.webglRules.slice(0, 6).map((r) => `- ${r}`).join("\n")}` : "",
  ].filter(Boolean).join("\n");
}

/**
 * A recipe without its code: the spec names it and its limits, and the code comes from get_motion_recipes.
 * Full code for every recipe pushed get_design_spec past the MCP output limit (65k chars for one café page).
 * Its reduced-motion plan, fallback and "Don't use for" note come with the code too (patternBlock prints all three;
 * the picker already kept the pattern away from the "don't use for" cases).
 */
export function patternSummary(p: MotionPattern): string {
  const params = Object.entries(p.params ?? {}).filter(([, v]) => v !== "" && v != null).map(([k, v]) => `${k} ${typeof v === "object" ? JSON.stringify(v) : v}`).join(" · ");
  return `- **${p.name}** (\`${p.id}\`, ${p.level}${p.library !== "none" ? `, ${p.library}` : ""})${params ? ` · measured: ${params}` : ""}`;
}

/** The motion habits that read as AI-generated, with what real sites do instead. */
export const motionNeverDo = (): string[] => library().motion.aiSlop.slice(0, 8);

/** get_motion_recipes / `tastekit recipes <ids>`: the code for each id, then the never-do list the spec names. */
export function motionRecipesDoc(ids: string[]): string {
  const never = motionNeverDo();
  return ids.map(motionRecipeDoc).join("\n\n") + (never.length ? `\n\n## Motion never-do (habits that read as AI-generated)\n${never.map((x) => `- ${x}`).join("\n")}` : "");
}

function fetchLine(ids: string[]): string {
  return `**Get the code before you build:** call \`get_motion_recipes\` with \`ids: [${ids.map((i) => `"${i}"`).join(", ")}]\` (engine: \`recipes ${ids.join(" ")}\`). Use it as-is; tune only the knobs it names.`;
}

/** The direction's own signature (e.g. a terminal typewriter for dev tools), if it isn't a generic reveal. A WebGL
 * signature already owns the hero; don't stack the direction's cinematic hero on top. */
function directionSignature(m: NonNullable<DesignDNA["motion"]>, directionRecipes: MotionRecipe[]): MotionRecipe | undefined {
  return directionRecipes.find((r) => !(m.webgl && r.level === "cinematic") && !/fade-up|stagger|underline|smooth-scroll/.test(r.id) && !m.patterns.some((p) => p.id === r.id));
}

/** Never-do habits the Motion system bullets already rule out, by their short names. */
const SYSTEM_SAYS = /fades up|above-the-fold|lift \+ shadow|generic easing|same duration in and out/i;

function motionBlock(m: NonNullable<DesignDNA["motion"]>, level: string, directionRecipes: MotionRecipe[] = []): string {
  const M = library().motion;
  const meas = M.measured as { durations?: { by_trigger?: Record<string, { median: number; p25: number; p75: number }> } };
  const bt = meas.durations?.by_trigger ?? {};
  const dur = (k: string) => (bt[k] ? `${bt[k].p25}–${bt[k].p75}ms (median ${bt[k].median})` : "");
  return `### Motion system — ${m.system.name}
${m.system.description}
${m.system.seenOn.length ? `Seen on: ${m.system.seenOn.join(", ")}.` : ""}
- **One easing for the whole page:** \`${m.easing}\`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers ${dur("hover") || "300–600ms"}, clicks ${dur("click") || "250–500ms"}. Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

${m.moments.length ? `### Signature moments (${m.moments.length}) — build these, they are what visitors remember
Each one owns exactly the section named. Everything else on the page stays calm around it.

${m.moments.map((x, i) => momentSummary(x.moment, { slot: x.slot, patternName: x.pattern?.name, asked: x.asked }, i === 0)).join("\n\n")}

` : ""}Use exactly these patterns (${m.patterns.length}; each one's reduced-motion plan and "don't use for" come with its code):
${m.patterns.map(patternSummary).join("\n")}
${(() => {
  // The direction's own signature (e.g. a terminal typewriter for dev tools), if it isn't a generic reveal.
  // A WebGL signature already owns the hero; don't stack the direction's cinematic hero on top.
  const sig = directionSignature(m, directionRecipes);
  return sig ? `\n#### Direction signature: ${sig.name} (\`${sig.id}\`, ${sig.level})\n${sig.use}\nCode: fetch \`${sig.id}\` with \`get_motion_recipes\` (listed in the fetch line below).` : "";
})()}
${m.webgl ? `\n### ${level === "cinematic" ? "WebGL signature — build it in the hero (or one full-bleed band)" : "Optional WebGL signature — use once, in the hero or one band"}\n${patternSummary(m.webgl)}\nIts no-WebGL fallback${M.webglRules.length ? ", the WebGL rules (one effect per viewport, the canvas never the LCP, text stays real DOM, one static frame for reduced motion)" : ""} and its "don't use for" come with its code from \`get_motion_recipes\`.` : ""}

${(() => {
  const sig = directionSignature(m, directionRecipes);
  const ids = [...m.moments.map((x) => x.moment.id), ...m.patterns.map((p) => p.id), ...(m.webgl ? [m.webgl.id] : []), ...(sig ? [sig.id] : [])];
  const never = motionNeverDo();
  // The fetch above returns the never-do list in full (what real sites do instead); without a fetch it stays here.
  // Named here: only the habits the system rules above don't already rule out (uniform fade-ups, above-the-fold
  // fades, card lifts, one generic ease, equal in/out durations).
  const left = never.filter((x) => !SYSTEM_SAYS.test(x.split(" - ")[0]));
  return ids.length
    ? `${fetchLine(ids)}\n\nMotion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and\n${left.map((x) => `- ${x}`).join("\n")}`
    : `Motion never-do (habits that read as AI-generated):\n${never.map((x) => `- ${x}`).join("\n")}`;
})()}`;
}

/** Footers whose brand block is itself a giant name (the type system's footer wordmark fits them). */
const GIANT_FOOTER = /\bwordmark\b|cropped name|brand name[^.]*full width|name[^.]*(?:huge|giant)/i;

function systemBlock(p: NonNullable<NonNullable<DesignDNA["typography"]>["system"]>, dna?: DesignDNA): string {
  const t = p.type;
  const footer = dna?.footer?.recipe;
  // One owner per size: the hero recipe sizes the hero h1, the footer recipe its own brand block.
  const footerOwnsSize = !!footer && t.rules.some((r) => /footer wordmark/i.test(r)) && !GIANT_FOOTER.test(`${footer.summary} ${footer.brand}`);
  const rules = t.rules.filter((r) => !(footerOwnsSize && /footer wordmark/i.test(r)));
  const heroSize = dna?.hero?.recipe.type.size;
  const owners = [
    heroSize ? `hero h1 → the Hero block's size (${heroSize})` : "",
    footerOwnsSize ? `footer → \`${footer!.id}\` sizes its own brand block (no giant footer repeat)` : "",
  ].filter(Boolean);
  return `### Type system — ${t.name}
Measured from real templates: ${t.from.join(", ")}. Its exact CSS is in the Tokens block below — use it as-is.
- h1: ${p.h1Size}, weight ${p.h1Weight}, line-height ${t.h1.lineHeight}, tracking ${p.h1Tracking}${p.h1Case === "upper" ? ", UPPERCASE" : ""}
- h2: ${p.h2Size}, weight ${p.h2Weight}, tracking ${p.h2Tracking}${p.h2Case === "upper" ? ", UPPERCASE" : ""} · body ${t.body.size} / ${t.body.lineHeight}, weight ${p.bodyWeight}
- Scale: ${t.scale}
- **Headline copy:** ${t.headlineCopy}
${rules.map((r) => `- ${r}`).join("\n")}${owners.length ? `\n- **Size owners:** ${owners.join("; ")}; every other heading → this system.` : ""}

### Section labels — ${p.label.name}
${p.label.css}. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — ${p.emphasis.name}
${p.emphasis.how}
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.
${library().typeRules.treatments.length ? `\nOptional extra signature (once at most): **${library().typeRules.treatments.find((x) => x.personality.some((q) => t.personality.includes(q)))?.name ?? library().typeRules.treatments[0].name}**.` : ""}`;
}

/** A layout pattern that prints a review score, count or sources. */
const SCORE_PATTERN = /\b(?:aggregate rating|review count|rating with|star rating|score at \d)/i;

/** The year the brief says the business started ("since 2006", "founded in 1998"), if it says. */
const briefYear = (brief?: Brief) => [brief?.product, brief?.content, brief?.goal].filter(Boolean).join(" ").match(/\b(?:since|est\.?|established|founded(?: in)?)\s+((?:19|20)\d\d)\b/i)?.[1];

/** The stamp motif's sample text ("Roasted in Lahore • Since 2013") becomes this brand's name and its own fact. */
function ownStamp(text: string, brief: Brief): string {
  const name = (brief.product ?? "").split(/[,—–:|]/)[0].trim();
  const fact = briefYear(brief) ? `Since ${briefYear(brief)}` : "[REPLACE] one real fact";
  const line = `${name.length && name.length <= 24 ? name : "[REPLACE] Name"} • ${fact} •`;
  return text.replace(/aria-label="Roasted in Lahore since 2013"/g, `aria-label="${line.replace(/ •/g, ",").replace(/,$/, "")}"`).replace(/Roasted in Lahore • Since 2013 •/g, line);
}

/** A heritage pattern's "Since 19xx" is the brief's own year (or a placeholder), never an invented one. */
function sinceYear(p: SectionPattern, brief?: Brief): SectionPattern {
  if (!/Since 19(?:xx|\d\d)\b/.test(`${p.description}\n${p.wireframe ?? ""}`)) return p;
  const y = briefYear(brief);
  const year = y ?? "[year]";
  return { ...p, description: p.description.replace(/'Since 19xx'/g, y ? `'Since ${y}' (the brief's year)` : "'Since [year]' (ask for the year; never invent one)"), wireframe: p.wireframe?.replace(/\bSince 19(?:xx|\d\d)\b/g, `Since ${year}`) };
}

function layoutBlock(structure: { key: string; sections: string[]; antiTemplate: string }, dna?: DesignDNA, facts?: BriefFacts, brief?: Brief): string {
  if (!dna || !dna.layout.sections.length) {
    return `## Page structure (${structure.key})
${structure.sections.map((s, i) => `${i + 1}. ${s}`).join("\n")}

**Anti-template:** ${structure.antiTemplate}`;
  }
  const L = dna.layout;
  // A niche's own pattern whose full recipe (wireframe, phone plan) lives in the layout catalog prints from there.
  const full = (slot: string, p: SectionPattern) => (p.wireframe ? p : library().layout.sections[slot]?.find((x) => x.id === p.id)) ?? p;
  const secs = L.sections
    .map((s) => ({ ...s, pattern: sinceYear(full(s.slot, s.pattern), brief) }))
    .map(
      (s, i) =>
        `${i + 1}. **${s.slot} — ${s.pattern.name}** (\`${s.pattern.id}\`)\n   ${s.pattern.id === dna.hero?.recipe.id ? "Full recipe in the **Hero** block below." : s.pattern.description}${s.mustHave?.length ? `\n   **Must include for this niche:** ${s.mustHave.join("; ")}` : ""}${facts && !facts.reviews && SCORE_PATTERN.test(`${s.pattern.name} ${s.pattern.description}`) ? `\n   **No reviews in the brief:** the score, count and sources are ${NO_SCORE}, until the real ones are given.` : ""}${facts && !facts.releases && s.pattern.id === "changelog-on-homepage" ? "\n   **Sample content:** the brief names no releases: write four dated sample rows, each with a visible \"Sample\" label and `data-replace`, until the client gives four real ones from the last three months; with none, swap the section for the features it would list." : ""}${s.pattern.wireframe ? `\n   \`\`\`\n${s.pattern.wireframe
          .split("\n")
          .map((l) => "   " + l)
          .join("\n")}\n   \`\`\`` : ""}`,
    )
    .join("\n");
  return `## Page composition (${structure.key}${dna.niche ? `, ${dna.niche.name}` : ""})
${L.grid ? `- Grid: **${L.grid.name}** — ${L.grid.description}` : ""}
${L.rhythm ? `- Rhythm: **${L.rhythm.name}** — ${L.rhythm.description}${L.rhythm.id === "rhythm-sticky-stack" ? stickyStackLine(L.sections.map((x) => x.slot), focusableSlots(dna)) : ""}` : ""}

${secs}
${(() => { const line = sectionCodeLine([dna.nav?.recipe.id, ...L.sections.map((x) => x.pattern.id), dna.footer?.recipe.id]); return line ? `\n${line}\n` : ""; })()}${L.leftOut?.length ? `\nLeft out: ${L.leftOut.map((l) => `**${l.slot}** (${l.why})`).join("; ")}.\n` : ""}
Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** ${structure.antiTemplate}`;
}
