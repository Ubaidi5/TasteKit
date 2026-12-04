// Image treatments and frames. ONE treatment and ONE frame per page, so the photos read
// as one art-directed set even when they come from different photographers.
// Colours come only from the shade variables (--primary-*, --secondary-*, --neutral-*).

export interface Treatment {
  id: string;
  name: string;
  what: string;
  personality: string[];
  /** niches where this treatment is wrong (e.g. no grayscale food) */
  never: string[];
  css: string;
}

export interface Frame {
  id: string;
  name: string;
  what: string;
  personality: string[];
  css: string;
}

/** Wrap every content image: <figure class="ph"><img …></figure>. Treatment and frame classes go on .ph */
export const IMAGE_BASE = `.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }`;

export const TREATMENTS: Treatment[] = [
  {
    id: "full-colour",
    name: "Full colour, consistent crop",
    what: "Photos carry the colour; the UI stays neutral. Consistency comes from crop, light and frame, not filters.",
    personality: ["natural", "warm", "playful", "commerce", "fashion", "food", "friendly", "fun", "bold", "gen-z", "modern", "product"],
    never: [],
    css: `/* Full colour: no filter. Keep every photo's light similar (all daylight, or all warm interior). */`,
  },
  {
    id: "warm-grade",
    name: "Warm grade",
    what: "A gentle shared grade (slightly warmer, a touch less saturated, lifted blacks) so photos from different sources sit together like one shoot.",
    personality: ["warm", "earthy", "organic", "cozy", "handmade", "heritage", "calm", "crafted", "coffee", "hospitality", "luxurious"],
    never: [],
    css: `.ph.t-warm > img { filter: saturate(.9) sepia(.08) contrast(.98) brightness(1.02); }
.ph.t-warm::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: color-mix(in oklch, var(--primary-100) 22%, transparent); mix-blend-mode: multiply; }`,
  },
  {
    id: "mono-to-colour",
    name: "Black & white, colour on hover",
    what: "Photos are grayscale at rest and regain colour on hover/focus. Lets type and the single accent lead; suits portraits, architecture, studios.",
    personality: ["minimal", "architectural", "editorial", "serious", "monochrome", "precise", "professional", "timeless", "swiss"],
    never: ["restaurant", "coffee-cafe", "kids-toys", "beauty-skincare", "fashion-ecommerce", "jewelry"],
    css: `.ph.t-mono > img { filter: grayscale(1) contrast(1.05); transition: filter .6s var(--ease, cubic-bezier(.22, 1, .36, 1)); }
.ph.t-mono:hover > img, .ph.t-mono:focus-within > img, a:focus-visible .ph.t-mono > img { filter: none; }
@media (hover: none) { .ph.t-mono > img { filter: grayscale(.6); } }
@media (prefers-reduced-motion: reduce) { .ph.t-mono > img { transition: none; } }`,
  },
  {
    id: "duotone",
    name: "Brand duotone",
    what: "Shadows become --primary-800, highlights --secondary-200: every photo, even mismatched stock, turns into one graphic set in brand colours. Bold and poster-like; use when the brand is graphic, not when the photo itself must sell (food, product, skin).",
    personality: ["bold", "graphic", "creative", "rebellious", "poster", "music", "techy", "loud", "confident", "swiss"],
    never: ["restaurant", "coffee-cafe", "beauty-skincare", "fashion-ecommerce", "jewelry", "furniture-home", "real-estate", "hotel-travel", "health-clinic", "wedding"],
    css: `.ph.t-duo { background: var(--secondary-200); isolation: isolate; }        /* highlights become the light shade */
.ph.t-duo > img { filter: grayscale(1) contrast(1.2); mix-blend-mode: multiply; }
.ph.t-duo::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: var(--primary-800); mix-blend-mode: lighten; }                   /* shadows become the dark shade */`,
  },
  {
    id: "dark-scrim",
    name: "Cinematic scrim",
    what: "Full-bleed photos under a bottom gradient of --neutral-950, so white captions and headlines read on any photo. For moody, premium, night and travel brands.",
    personality: ["cinematic", "dramatic", "night", "moody", "premium", "luxurious", "immersive", "adventurous", "automotive"],
    never: [],
    css: `.ph.t-scrim::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to top, color-mix(in oklch, var(--neutral-950) 68%, transparent), color-mix(in oklch, var(--neutral-950) 8%, transparent) 55%); }
.ph.t-scrim > figcaption, .ph.t-scrim > .ph-text { position: absolute; left: clamp(16px, 4vw, 48px); bottom: clamp(16px, 4vw, 48px); z-index: 1; color: var(--neutral-50); }`,
  },
  {
    id: "grain",
    name: "Film grain",
    what: "A fine static grain over photos (and optionally the page) so clean stock looks shot on film. For analog, crafted, music and coffee brands.",
    personality: ["analog", "vintage", "crafted", "warm", "music", "coffee", "nostalgic", "rugged", "handmade", "retro", "film"],
    never: ["health-clinic", "fintech", "law-consulting"],
    css: `.ph.t-grain::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .18; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.ph.t-grain > img { filter: contrast(1.04) saturate(.94); }`,
  },
  {
    id: "tinted-wells",
    name: "Cut-outs on tinted wells",
    what: "Products or objects contained (not cropped) on a pale --primary-50 or --neutral-100 panel, so every item reads as one catalogue. For commerce, kids, skincare and gear.",
    personality: ["commerce", "product", "clean", "friendly", "playful", "precise", "modern", "cute"],
    never: ["hotel-travel", "real-estate", "architecture-studio", "photographer-portfolio", "wedding"],
    css: `.ph.t-well { background: var(--primary-50); }
.ph.t-well > img { object-fit: contain; padding: clamp(12px, 6%, 40px); mix-blend-mode: multiply; }
.ph.t-well:nth-child(3n + 2) { background: var(--neutral-100); }`,
  },
];

export const FRAMES: Frame[] = [
  { id: "hard", name: "Hard rectangle", what: "Square corners, edge to edge where possible. Editorial, architectural, swiss.", personality: ["editorial", "swiss", "architectural", "minimal", "serious", "precise", "brutal", "bold"], css: `.ph.f-hard { border-radius: 0; }` },
  { id: "soft", name: "Soft radius", what: "One small radius everywhere (the token --radius, 6–12px). Product, friendly, modern.", personality: ["modern", "friendly", "product", "clean", "calm", "commerce"], css: `.ph.f-soft { border-radius: var(--radius, 8px); }` },
  { id: "arch", name: "Arch", what: "Tall images with a full round top (a doorway). Hospitality, wedding, wellness, luxury.", personality: ["luxurious", "romantic", "calm", "warm", "elegant", "wellness", "heritage", "organic"], css: `.ph.f-arch { border-radius: 999px 999px 0 0 / 50% 50% 0 0; aspect-ratio: 3 / 4; }` },
  { id: "pill", name: "Pill and circle cut-outs", what: "Images cut into pills (wide) or circles (portraits, small details). Playful, kids, food, friendly.", personality: ["playful", "friendly", "fun", "cute", "gen-z", "warm", "bubbly"], css: `.ph.f-pill { border-radius: 999px; }
.ph.f-pill.is-round { aspect-ratio: 1; border-radius: 50%; }` },
  { id: "inset", name: "Inset double frame", what: "The image sits inside a tinted outer frame with a larger radius (outer --primary-50 or --neutral-100, padding 8–12px). Premium product and tech.", personality: ["premium", "technical", "precise", "product", "modern", "confident"], css: `.ph.f-inset { padding: clamp(6px, 1vw, 12px); background: var(--neutral-100); border-radius: calc(var(--radius, 8px) * 2); }
.ph.f-inset > img { border-radius: var(--radius, 8px); }` },
];

export function getTreatment(id: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.id === id);
}
