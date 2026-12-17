// Imagery as a seeded DNA layer: how many images the page gets (a budget, not "an image in every card"),
// which sections carry them and which deliberately don't, what each photo should show (with a search query
// the building AI can use to hot-link a free photo), ONE treatment and ONE frame for the whole set,
// and the brand's graphic language for placeholders and identity.

import { FRAMES, IMAGE_BASE, TREATMENTS, type Frame, type Treatment } from "../data/imagery.js";
import { type Motif, MOTIFS, motifCss } from "../data/motifs.js";
import { library, type ColorSystem, type Niche, type SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { expandVibe } from "./taste.js";
import type { MotionDNA } from "./motion-pick.js";

export interface Shot {
  slot: string;
  count: number;
  subject: string;
  query: string;
  aspect: string;
  /** index tiles (one per real item), a signature moment's photos and the photos a chosen recipe is carried by sit
   *  outside the editorial budget */
  of?: "tile" | "moment" | "recipe";
}

export interface ImageryDNA {
  budget: { min: number; max: number; why: string };
  shots: Shot[];
  /** sections that deliberately carry no photo */
  noImage: string[];
  treatment: Treatment;
  frame: Frame;
  motifs: { primary: Motif; accent?: Motif };
}

/**
 * Editorial images per homepage, measured on 46 real homepages (research/imagery/budgets.json).
 * Product / project index tiles are counted separately: they are the content, not decoration.
 */
export const BUDGETS: Record<string, { min: number; max: number; niches: string[]; note: string }> = {
  shop: { min: 6, max: 12, niches: ["coffee-cafe", "fashion-ecommerce", "beauty-skincare", "furniture-home", "kids-toys", "jewelry", "automotive"], note: "shops: hero, 3–6 category tiles, one product grid, one story image" },
  software: { min: 1, max: 6, niches: ["saas", "developer-tool", "ai-product", "fintech"], note: "software: mostly product UI, at most 3 real photos (usually one customer story)" },
  professional: { min: 1, max: 6, niches: ["law-consulting"], note: "law and advisory firms: mostly type, at most 3 real photos (the people, the office, the city)" },
  hospitality: { min: 8, max: 15, niches: ["hotel-travel", "restaurant", "real-estate", "event-conference"], note: "hotels and restaurants: hero photo/video, places, 2–3 experiences" },
  portfolio: { min: 0, max: 3, niches: ["architecture-studio", "creative-agency", "photographer-portfolio", "music-artist", "designer-portfolio"], note: "portfolios: the work itself is the imagery (index tiles); no decorative or stock photos" },
  care: { min: 4, max: 12, niches: ["health-clinic", "fitness-gym", "nonprofit", "wedding", "edtech"], note: "care: real, named people; outcomes, steps and the CTA stay image-free" },
};
/** Index tiles: one image per real item (product, project). Not counted in the editorial budget. */
const TILE_SLOTS = new Set(["product-grid", "work-index"]);

export const QUIET = ["minimal", "calm", "quiet", "editorial", "serious", "precise", "swiss", "monochrome"];

export function budgetFor(nicheId: string | undefined, vibe: string[], briefVibe?: string[]): ImageryDNA["budget"] {
  const group = Object.entries(BUDGETS).find(([, g]) => nicheId && g.niches.includes(nicheId));
  const b = group ? { ...group[1] } : { min: 3, max: 8, note: "" };
  const quiet = vibe.some((v) => QUIET.includes(v));
  if (quiet) b.max = Math.max(b.min, Math.round(b.max * 0.75));
  // Say where the quiet comes from: a bold brief on a calm direction is trimmed for the direction, not its feel.
  const whose = !briefVibe?.length || briefVibe.some((v) => QUIET.includes(v)) ? "the brand reads quiet" : "the direction's look is quiet";
  return { min: b.min, max: b.max, why: `Measured on real homepages — ${group ? group[1].note : "3–8 editorial images"}${quiet ? `; trimmed because ${whose}` : ""}. Strong pages leave 30–50% of sections with no photo` };
}

const HERO_NONE = /\b(?:no image|type[- ]only|oversized[- ]type|terminal|dashboard|ui card|product ui|mockup|canvas|marquee|manifesto|statement|waitlist|heading plus a single)\b/i;
const HERO_MANY = /\b(?:collage|grid of images|5-8 images|slider|carousel|rotating)\b/i;

function heroCount(p?: SectionPattern): number {
  const t = `${p?.id ?? ""} ${p?.description ?? ""}`;
  if (HERO_MANY.test(t)) return /collage|5-8/.test(t) ? 5 : 3;
  if (HERO_NONE.test(t) && !/\b(?:photo|image|portrait|cutout|video)\b/.test(t.replace(/no image/gi, ""))) return 0;
  return /\b(?:photo|image|portrait|cutout|cut-out|video|product)\b/i.test(t) ? 1 : 0;
}

/** Default photo count per slot, before the budget cap. */
function slotCount(slot: string, p: SectionPattern | undefined, nicheId?: string): number {
  const t = `${p?.description ?? ""}`;
  const mentions = /\b(?:photo|image|portrait|picture|video)s?\b/i.test(t);
  if (/\bno (?:images?|photos?|avatars?)\b|\bno card, no avatar\b/i.test(t)) return 0;
  switch (slot) {
    case "hero": return p?.images ?? heroCount(p);
    case "gallery": return p?.images !== undefined ? Math.min(p.images, 8) : 6;
    case "work-index": return p?.images !== undefined ? Math.min(p.images, 9) : mentions ? 5 : 0;
    case "product-grid": return p?.images !== undefined ? Math.min(p.images, 8) : 6;
    case "product-detail": return 3;
    case "case-study": return 2;
    case "story": return 1;
    case "menu-list": return mentions ? 3 : 0;
    case "team": return p?.images !== undefined ? Math.min(p.images, 4) : mentions ? 3 : 0;
    case "features": return mentions ? 2 : 0;
    case "process": return p?.images !== undefined ? Math.min(p.images, 4) : mentions ? 1 : 0;
    case "pricing": return p?.images !== undefined ? Math.min(p.images, 3) : 0;
    case "stats": return p?.images !== undefined ? Math.min(p.images, 3) : 0;
    case "faq": return p?.images !== undefined ? Math.min(p.images, 4) : 0;
    case "contact-booking": return p?.images !== undefined ? Math.min(p.images, 3) : ["restaurant", "coffee-cafe", "hotel-travel", "real-estate", "wedding", "fitness-gym", "health-clinic"].includes(nicheId ?? "") ? 1 : 0;
    default: return 0;
  }
}

/** Software sells a screen: its render hero shows the product's own UI, drawn, never a studio photo. */
export const UI_NICHES = new Set(["saas", "developer-tool", "ai-product", "fintech"]);
export const UI_HERO_SHOT = "the product's own object, drawn: its real UI on an SVG or CSS 3D shape in the palette, or a device frame with real screens (not a studio photo)";

/** Which slots lose images first when the page is over budget. */
const PRIORITY = ["hero", "product-grid", "gallery", "work-index", "product-detail", "case-study", "story", "menu-list", "features", "team", "process", "contact-booking"];

const ASPECT: Record<string, string> = {
  hero: "16:9 on desktop, 4:5 crop on phones",
  gallery: "mix 3:2 and 4:5 (never all square)",
  "work-index": "16:10 or 4:3, one consistent ratio",
  "product-grid": "4:5, product centred, same background on every item",
  "product-detail": "4:5 main + 1:1 details",
  "case-study": "3:2 wide + one 4:5 detail",
  story: "3:2",
  "menu-list": "1:1 close-ups, top-down or 45°",
  team: "4:5 portraits, same light and background",
  features: "4:3 real product or place moments, not stock concepts",
  process: "4:3",
  "contact-booking": "3:2 of the actual place or entrance",
  footer: "wide (21:9 on desktop, 4:5 crop on phones), calm area where the text sits",
  stats: "3:2 of the place the numbers count",
  faq: "4:5 of the place or the product in use",
  pricing: "4:3, one per package, same light",
};

const SLOT_WORDS: Record<string, RegExp> = {
  hero: /hero|full[- ]bleed|wide|landscape|atmos|interior|exterior|lifestyle|editorial|campaign/i,
  "product-grid": /product|packshot|cut-?out|bag|bottle|item|flat ?lay|object/i,
  "product-detail": /product|detail|close|macro|texture/i,
  gallery: /gallery|interior|lifestyle|editorial|documentary|scenes?|place/i,
  "work-index": /project|work|case|portfolio|editorial/i,
  "case-study": /project|process|detail|documentary/i,
  story: /people|hands|maker|founder|documentary|process|origin|farm|studio/i,
  "menu-list": /dish|food|plate|drink|coffee|cup|menu|close/i,
  team: /portrait|people|team|staff|founder|face/i,
  features: /in use|hands|real|product|people/i,
  footer: /exterior|street|place|landscape|atmos|interior|room/i,
  process: /process|hands|making|steps?/i,
  "contact-booking": /exterior|street|entrance|place|room|space|interior/i,
};

const STOP = new Set(["the", "a", "an", "of", "on", "in", "with", "and", "or", "rather", "than", "not", "no", "for", "to", "at", "as", "e.g", "eg", "like", "real", "shots", "shot", "photography", "photos", "photo", "images", "image", "style", "drives", "colour", "color", "flat", "stock"]);
const queryOf = (s: string, extra: string) =>
  [...new Set(`${extra} ${s}`.replace(/\([^)]*\)/g, " ").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)))].slice(0, 5).join(" ");

function subjectFor(slot: string, niche: Niche | undefined): string {
  // The niche notes mix shot ideas with delivery notes ("Large JPG/AVIF with srcset"); only shot ideas make a subject.
  const pool = (niche?.imagery ?? []).filter((x) => !/\b(?:jpe?g|avif|webp|srcset|px|lazy|placeholder|loading|cdn|file size|compress\w*|breakpoints?)\b|\b(?:desktop|tablet|mobile)\b[^.]*\bcrops?\b/i.test(x));
  const re = SLOT_WORDS[slot];
  return (re && pool.find((x) => re.test(x))) ?? pool[0] ?? "the real product, place or people of this brand";
}

/**
 * Photos a library layout pattern is built on (its description says how many): they are what the chosen recipe needs,
 * so the plan counts them in full and never trims them.
 */
export const RECIPE_IMAGES: Record<string, { count: number; shot: string }> = {
  "story-heritage-block-thumb-row": { count: 7, shot: "one large 4:3 photo of the place or the work + six thumbnails (real old photos; with none, recent photos of the area, the work or the product, never fake sepia)" },
  "story-timeline-alternating-years": { count: 6, shot: "two or three photos per year block, real ones from that year" },
  "story-chaptered-report": { count: 4, shot: "a small grid of photos of the work itself per chapter" },
  "story-subsection-numbering-longform": { count: 3, shot: "one 4:5 photo per subsection" },
  "story-alt-image-text-rows": { count: 3, shot: "one photo per row" },
  "menu-photo-rows": { count: 8, shot: "one round photo per menu row, every dish shot the same way: 8 is an 8-row menu, a longer menu gets one per row; without a real photo for every row, draw every thumb in the palette instead (all photos or all drawn, never a mix)" },
  "menu-cards-grid": { count: 6, shot: "one photo per dish card, same plate and light" },
  "feat-service-trio-tall-photo-columns": { count: 3, shot: "three tall 3:5 photos, one per service" },
  "feat-accordion-image-swap": { count: 4, shot: "one photo per accordion item" },
  "proc-method-image-grid": { count: 8, shot: "two or three photos of the artefacts of each stage" },
  "cs-repeating-program-module": { count: 4, shot: "a photo per stat card and a small grid of the programme" },
  "cs-hero-then-text-then-images": { count: 4, shot: "a full-width photo, then 1- and 2-up image blocks of the project" },
  "stats-big-callouts-share": { count: 3, shot: "one photo of the evidence beside each callout" },
  "proof-tearsheet-cover-row": { count: 5, shot: "4–5 real magazine covers or opening spreads" },
};
/** Motion patterns that swap one photo per item in the section they run on (the first of these slots on the page). */
export const PER_ITEM: Record<string, { slots: string[]; count: number; shot: string }> = {
  "sticky-media-swap": { slots: ["case-study", "features", "process", "work-index", "story"], count: 3, shot: "one photo per case or item: the sticky column swaps to it as that item's text scrolls past" },
  "hover-follow-image": { slots: ["menu-list", "work-index", "pricing", "features"], count: 6, shot: "one photo per row, shown beside the pointer on hover (pointer devices only)" },
};

/** The section's recipe is carried by its photos (catalog recipes say so; a menu of photo rows does too). */
const carried = (p?: SectionPattern) => !!p && (p.photoCarried ?? (/^menu-.*photo/i.test(p.id) || !!RECIPE_IMAGES[p.id]));

export function planShots(opts: {
  sections: Array<{ slot: string; pattern: SectionPattern }>;
  niche?: Niche;
  budget: ImageryDNA["budget"];
  moments?: MotionDNA["moments"];
  /** the page's motion patterns (a sticky media swap needs one photo per case) */
  patterns?: string[];
}): { shots: Shot[]; noImage: string[]; budget: ImageryDNA["budget"] } {
  const nicheWord = opts.niche?.name.split(/[\/(]/)[0].trim().toLowerCase() ?? "";
  const shots: Shot[] = [];
  const noImage: string[] = [];
  const portfolio = BUDGETS.portfolio.niches.includes(opts.niche?.id ?? "");
  const isTile = (slot: string) => TILE_SLOTS.has(slot) || (portfolio && slot === "gallery");
  // Per-item photo needs of the page's motion patterns, bound to the first section that hosts them.
  const perItem = new Map<string, { count: number; shot: string }>();
  for (const id of opts.patterns ?? []) {
    const need = PER_ITEM[id];
    const slot = need?.slots.find((s) => opts.sections.some((x) => x.slot === s));
    if (need && slot) perItem.set(slot, { count: Math.max(need.count, perItem.get(slot)?.count ?? 0), shot: need.shot });
  }
  const needsOf = (slot: string, p?: SectionPattern) => (p && RECIPE_IMAGES[p.id]) || perItem.get(slot);
  for (const { slot, pattern } of opts.sections) {
    if (slot === "nav") continue;
    // A footer only gets photos when its recipe is carried by one (a scene, a quote band over a photo).
    if (slot === "footer" && !carried(pattern)) continue;
    const owner = opts.moments?.find((m) => m.slot === slot)?.moment;
    const moment = owner?.id;
    let count = slotCount(slot, pattern, opts.niche?.id);
    // The chosen recipe is carried by photos (a mosaic, a photo per step, round photo rows): it gets them. A plan
    // that said "no photos in features" next to a photo mosaic contradicted itself.
    if (carried(pattern)) count = Math.max(count, Math.min(pattern.images || RECIPE_IMAGES[pattern.id]?.count || 3, 8));
    // A recipe or a motion pattern that needs one photo per item gets them all.
    const need = needsOf(slot, pattern);
    if (need) count = Math.max(count, need.count);
    // The hero needs what its recipe is built on (three cut-outs over a band, one arch photo).
    if (slot === "hero" && pattern.shot && pattern.images) count = Math.max(count, pattern.images);
    // A moment's section always gets the photos the moment needs (a counter-scrolling wall with no photos is nothing).
    if (owner?.minImages) count = Math.max(count, owner.id === "counter-columns" ? 9 : owner.minImages);
    if (moment === "pinned-image-sequence") count = 5;
    else if (moment === "horizontal-rail" && count) count = Math.max(count, 6);
    else if (moment === "zoom-through-hero") count = 1;
    // No decorative photos on portfolios; a recipe carried by photos, or a motion pattern that swaps a photo per item,
    // is fed the studio's own work instead.
    const fed = carried(pattern) || perItem.has(slot);
    if (portfolio && !isTile(slot) && slot !== "hero" && !moment && !fed) count = 0;
    if (!count) { noImage.push(slot); continue; }
    const subject = portfolio && fed && slot !== "hero" && !isTile(slot) ? "the studio's own project photos (real work, never stock)"
      : slot === "hero" && UI_NICHES.has(opts.niche?.id ?? "") && /product renders? or studio shots?/.test(pattern.shot ?? "") ? UI_HERO_SHOT
      : pattern.shot ?? needsOf(slot, pattern)?.shot ?? subjectFor(slot, opts.niche);
    shots.push({ slot, count, subject, query: queryOf(subject, nicheWord), aspect: moment === "pinned-image-sequence" ? "3:2, shown full-screen (pick photos with a clear subject away from the bottom-left caption area)" : ASPECT[slot] ?? "3:2" });
  }
  // Over budget: trim the lowest-priority sections first (down to 0, then they join noImage).
  const rank = (s: string) => { const i = PRIORITY.indexOf(s); return i < 0 ? PRIORITY.length : i; };
  const needs = (slot: string) => { const p = opts.sections.find((x) => x.slot === slot)?.pattern; return carried(p) || !!needsOf(slot, p) || (slot === "hero" && !!p?.shot); };
  // A moment's photos sit outside the budget, unless the section's recipe needs them anyway (a menu of photo rows).
  const owned = (slot: string) => !!opts.moments?.some((m) => m.slot === slot && m.moment.minImages >= 4) && !needsOf(slot, opts.sections.find((x) => x.slot === slot)?.pattern);
  const editorial = shots.filter((s) => !isTile(s.slot) && !needs(s.slot) && !owned(s.slot));
  // Photos a chosen recipe needs are never trimmed and use up the budget first. When they alone pass the measured
  // budget, the budget is what the recipes need: the plan never lists fewer photos than the page it describes.
  const required = shots.filter((s) => needs(s.slot) && !isTile(s.slot) && !owned(s.slot)).reduce((n, s) => n + s.count, 0);
  const measured = opts.budget;
  const budget = required > opts.budget.max
    ? { ...opts.budget, max: required, why: `${opts.budget.why}; raised to ${required} because the chosen recipes need that many (pick photo-free recipes to stay leaner)` }
    : opts.budget;
  opts = { ...opts, budget };
  let total = editorial.reduce((n, s) => n + s.count, 0) + shots.filter((s) => needs(s.slot)).reduce((n, s) => n + s.count, 0);
  for (const s of [...editorial].sort((a, b) => rank(b.slot) - rank(a.slot))) {
    if (total <= opts.budget.max) break;
    const need = opts.moments?.find((m) => m.slot === s.slot)?.moment.minImages ?? 0;
    const floor = Math.max(need, ["hero", "gallery"].includes(s.slot) || need ? Math.min(s.count, s.slot === "hero" ? 1 : 3) : 0);
    const cut = Math.min(s.count - floor, total - opts.budget.max);
    s.count -= cut;
    total -= cut;
  }
  // Leave at least 30% of sections without a photo (measured: strong pages leave 30–50%).
  const content = opts.sections.filter((s) => !["nav", "footer"].includes(s.slot)).length;
  const withImg = () => shots.filter((x) => x.count).length;
  for (const s of [...shots].sort((a, b) => rank(b.slot) - rank(a.slot))) {
    if (withImg() <= Math.floor(content * 0.7)) break;
    if (s.slot === "hero" || isTile(s.slot) || needs(s.slot) || opts.moments?.some((m) => m.slot === s.slot)) continue;
    s.count = 0;
  }
  for (const s of shots.filter((x) => !x.count)) noImage.push(s.slot);
  // The budget is honest: what is left after trimming (recipe photos plus the one hero photo) is what the page needs.
  const final = shots.filter((s) => s.count && !isTile(s.slot) && !owned(s.slot)).reduce((n, s) => n + s.count, 0);
  const honest = final > budget.max
    ? { ...budget, max: final, why: `${measured.why}; raised to ${final} because the chosen recipes need that many (pick photo-free recipes to stay leaner)` }
    : budget;
  return {
    shots: shots.filter((s) => s.count).map((s) =>
      isTile(s.slot) ? { ...s, of: "tile" as const, subject: `${s.subject} (one per real item: these are index tiles, not decoration)` }
      : owned(s.slot) ? { ...s, of: "moment" as const }
      : needs(s.slot) ? { ...s, of: "recipe" as const }
      : s),
    noImage,
    budget: honest,
  };
}

const fitScore = (personality: string[], vibe: Set<string>) => personality.filter((p) => vibe.has(p)).length;

export function pickImagery(opts: {
  niche?: Niche;
  vibe: string | undefined;
  words: string[];
  sections: Array<{ slot: string; pattern: SectionPattern }>;
  moments?: MotionDNA["moments"];
  /** the page's motion pattern ids (per-item photo needs) */
  patterns?: string[];
  colorSystem?: ColorSystem | null;
  radius?: string;
  styleId?: string;
  rand: () => number;
}): ImageryDNA {
  const vibe = new Set([...expandVibe(opts.vibe), ...opts.words].map((w) => w.toLowerCase()));
  const { shots, noImage, budget } = planShots({ sections: opts.sections, niche: opts.niche, budget: budgetFor(opts.niche?.id, [...vibe], expandVibe(opts.vibe).map((w) => w.toLowerCase())), moments: opts.moments, patterns: opts.patterns });
  const nicheId = opts.niche?.id ?? "";

  const treatment = pickWeighted(
    // "No hue" colour systems let photos carry the colour, so never strip it with a duotone.
    TREATMENTS.filter((t) => !t.never.includes(nicheId) && !(opts.colorSystem?.accentMode === "ink" && t.id === "duotone")).map((t) => ({
      item: t,
      score:
        2 * fitScore(t.personality, vibe) +
        (t.id === "full-colour" ? 1.5 : 0) + // the honest default
        (opts.colorSystem?.accentMode === "ink" && ["mono-to-colour", "full-colour"].includes(t.id) ? 2 : 0) +
        (opts.moments?.some((m) => m.moment.id === "pinned-image-sequence" || m.moment.id === "zoom-through-hero") && t.id === "dark-scrim" ? 2 : 0) +
        (shots.some((s) => s.slot === "product-grid") && t.id === "tinted-wells" ? 1.5 : 0),
    })),
    opts.rand,
    3,
    2,
  )!;

  const sharp = /^0|none/.test(opts.radius ?? "") || ["neubrutalism", "flat-design"].includes(opts.styleId ?? "");
  const frame = pickWeighted(
    FRAMES.map((f) => ({
      item: f,
      score: 2 * fitScore(f.personality, vibe) + (sharp ? (f.id === "hard" ? 3 : f.id === "soft" ? 0 : -2) : f.id === "soft" ? 1 : 0) + (opts.styleId === "claymorphism" && f.id === "pill" ? 2 : 0),
    })),
    opts.rand,
    3,
    2,
  )!;

  const motifPool = MOTIFS.filter((m) => !m.clashNiches.includes(nicheId) && !(opts.styleId && m.clashStyles.includes(opts.styleId)));
  const mScore = (m: Motif) => 2 * fitScore(m.personality, vibe) + (m.niches.includes(nicheId) ? 3 : 0);
  const primary = pickWeighted(motifPool.map((m) => ({ item: m, score: mScore(m) })), opts.rand, 4, 2) ?? MOTIFS[0];
  const accentPool = motifPool.filter((m) => m.id !== primary.id && m.role !== primary.role && mScore(m) >= 4);
  const accent = vibe.has("minimal") || vibe.has("quiet") ? undefined : pickWeighted(accentPool.map((m) => ({ item: m, score: mScore(m) })), opts.rand, 3, 2);

  return { budget, shots, noImage, treatment, frame, motifs: { primary, accent } };
}

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

/** The spec's one-line version of SOURCING[0..3]; the URL formats and steps come with get_imagery and the skill. */
export const SOURCING_SHORT = "Hot-link free photos by URL, no API key: Unsplash first (never Unsplash+ or plus.unsplash.com), Pexels as the fallback, Openverse or a Wikipedia file for real places, artworks and history (credit CC BY files). The exact search steps and URL formats (size, crop, quality) come with `get_imagery` or `tastekit-imagery/references/photos.md`; `source.unsplash.com` is dead.";
export const SOURCING = [
  "Hot-link free photos by URL (verified Dec 2026; no API key). Never download them into the project unless the user asks. Don't use the same photo twice.",
  "**Unsplash first:** fetch `https://unsplash.com/s/photos/<2–3 specific words>`, pick a `/photos/<slug>-<id>` whose slug matches the shot, fetch that page for its `images.unsplash.com/photo-…` URL and photographer. Skip anything on `plus.unsplash.com` or marked Unsplash+ (paid licence). URL: `https://images.unsplash.com/photo-…?w=<2× display width, max 2400>&h=<px>&fit=crop&crop=entropy&q=70&auto=format`. (`source.unsplash.com` is dead.)",
  "**Pexels fallback:** fetch `https://www.pexels.com/search/<query>/`, take the id from `/photo/<slug>-<id>/`, then `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=<px>&h=<px>&fit=crop` (if it 404s, take the exact URL from the photo page).",
  "**Real places, artworks, plants, history:** Openverse (`https://api.openverse.org/v1/images/?q=<query>&license=cc0,pdm`, no key) or a Wikipedia image via `Special:FilePath/<File>?width=960|1280|1920` (only those widths). Credit CC BY / BY-SA files next to the image.",
  "Check each URL returns an image before shipping. No picsum, no placeholder services, no AI renders.",
  "Size every URL for its slot: hero 1920–2400w, half-width 1200w, cards 800w, thumbnails 480w. Add `loading=\"lazy\"` below the fold and `width`/`height` attributes so nothing jumps.",
  "Every content image gets a descriptive `alt` (what's in the photo, not \"image\") and `data-replace=\"<section>: <what the real photo should show>\"` so the user can find and swap it later. Credit the photographer if the source asks for it (in the footer or an HTML comment).",
  "If you can't reach the web, or a photo fails to load, don't use grey boxes, picsum or emoji: render the graphic-language placeholder frame below at the same aspect ratio, with the same data-replace label.",
  "Pick photos that obey the treatment and frame below: similar light, the subject away from where text will sit, no watermarks, no AI-looking renders, no people looking at laptops and smiling.",
];

/** A shot that only this business's own photos can show (its premises, its work, its people, its area, its stock). */
export const OWN_PLACE_SHOT = /\b(?:the place|interiors?|exteriors?|the work|of the area|where it happened|the venue|the studio|the kitchen|the clinic|the team|named people|its surroundings|products?|packshots?|dish(?:es)?|listings?|developments?|projects?|cases?|items?|rooms?|portraits?)\b/i;
/** Slots that show this business's own work, people or stock whatever the shot says. */
const OWN_SLOTS = new Set(["product-grid", "work-index", "case-study", "team", "gallery", "menu-list", "product-detail"]);
/** The rows of the plan only the client's own photos can fill. */
export const ownShotRows = (im: ImageryDNA) => im.shots.filter((s) => s.subject !== UI_HERO_SHOT && (OWN_SLOTS.has(s.slot) || OWN_PLACE_SHOT.test(s.subject))).map((s) => s.slot);

/** No photos from the client: every row that shows this business's own place, work, people or stock gets honest stand-ins. */
export function standInLine(im: ImageryDNA): string {
  const rows = ownShotRows(im);
  return rows.length ? `- **No photos from the client (none in the brief):** free photos can't show THIS business. In ${rows.join(", ")}, use honest stand-ins (the material, the city, the street, captioned as stand-ins; items and cases labelled "Sample"; a named city, area or landmark: Wikimedia Commons, with author and licence credited) or the placeholder frame with its \`data-replace\` label, or the row's own fallback; never a stock interior, team, project or item passed off as theirs.` : "";
}

/** `surface`: the background recipe id when the primary motif became the page's background (its CSS lives there). */
export function imageryBlock(im: ImageryDNA, sourcesNote = "", surface?: string, sourcesFull = true): string {
  // Index tiles (one per real product/project) sit outside the editorial budget, so they are counted apart:
  // a single total ("15 images, budget 6–9") reads as a plan that breaks its own budget.
  const sum = (f: (s: Shot) => boolean) => im.shots.filter(f).reduce((n, s) => n + s.count, 0);
  // Photos a chosen recipe is carried by count as editorial, but are never trimmed to fit: past the budget, the plan
  // says so instead of telling the builder "no photos in features" beside a photo mosaic.
  const editorial = sum((s) => !s.of || s.of === "recipe"), tiles = sum((s) => s.of === "tile"), moment = sum((s) => s.of === "moment");
  const over = editorial > im.budget.max ? `; ${editorial - im.budget.max} over the budget because the chosen recipes are carried by photos (or pick photo-free recipes)` : "";
  const need = im.shots.filter((s) => s.of === "recipe");
  const needLine = need.length ? `\nThe chosen recipes are built on ${need.reduce((n, s) => n + s.count, 0)} of these (${need.map((s) => `${s.slot} ${s.count}`).join(", ")}): plan for all of them, or give a whole row its own fallback (drawn thumbs, the hero's "Without the asset" plan, the placeholder frame); never half a row.` : "";
  const tileNote = (tiles ? ` + ${tiles} index tile${tiles === 1 ? "" : "s"} (one per real item)` : "") + (moment ? ` + ${moment} for the signature moments` : "") + (tiles || moment ? ", outside the budget" : "");
  return `## Imagery — ${editorial} image${editorial === 1 ? "" : "s"} (budget ${im.budget.min}–${im.budget.max}${over})${tileNote}
${im.budget.why}. More is not better: an image in every card is the AI-template look.${needLine}

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
${im.shots.map((s, i) => {
  // a subject or query the row above already gives is printed once (several sections often share one shot brief)
  const prev = im.shots.slice(0, i);
  const same = (k: "subject" | "query") => prev.find((p) => p[k] === s[k])?.slot;
  return `| ${s.slot} | ${s.count} | ${same("subject") ? `as ${same("subject")}` : s.subject.replace(/\|/g, "/")} | ${same("query") ? `as ${same("query")}` : `\`${s.query}\``} | ${s.aspect} |`;
}).join("\n")}
${im.noImage.length ? `\nNo photos in: ${im.noImage.join(", ")}. Carry those with type, colour and the graphic language below.` : ""}

### Treatment — ${im.treatment.name} · Frame — ${im.frame.name}
${im.treatment.what} ${im.frame.what}
Wrap every content image as \`<figure class="ph t-… f-…" data-replace="…"><img …></figure>\`:
\`\`\`css
${IMAGE_BASE}
${im.treatment.css}
${im.frame.css}
\`\`\`

### Sourcing (no API keys)
${list(sourcesFull ? SOURCING : [SOURCING_SHORT, ...SOURCING.slice(4)])}
${sourcesNote}

${motifBlock(im.motifs, surface)}`;
}

export function motifBlock(m: ImageryDNA["motifs"], surface?: string): string {
  const one = (x: Motif, role: string, asSurface?: string) => `### ${role}: ${x.name} (\`${x.id}\`)
${x.what}
- Where: ${x.where}
- How much: ${x.howMuch}
- Don't: ${x.slop}
${asSurface ? `- It is the page's surface: build it from the **Background** block below (\`${asSurface}\`), the same texture with its phone plan; reuse that colour and mask for placeholders and gutters.` : `\`\`\`css
${motifCss(x)}
\`\`\`${x.html ? `\n\`\`\`html\n${x.html}\n\`\`\`` : ""}`}`;
  return `## Graphic language
The brand's own marks, so the page has identity before (and between) the photos. Use the primary motif in its places; the accent at most twice.

${one(m.primary, "Primary motif", surface)}
${m.accent ? `\n${one(m.accent, "Accent motif")}` : ""}

### Placeholder frame (no photo yet, or a photo failed)
\`\`\`css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; ${m.primary.placeholderFill} }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
\`\`\`
\`\`\`js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
\`\`\``;
}

export function imageryLibrary() {
  return { treatments: TREATMENTS, frames: FRAMES, motifs: MOTIFS, budgets: BUDGETS, lib: library };
}
