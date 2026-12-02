import { DIRECTIONS, type Direction } from "../data/directions.js";
import { type Brief, motionLevel, tokenize } from "./brief-utils.js";
import { detectNiche } from "./library.js";

// Which directions suit each niche (best first). Informed by the niche research.
export const NICHE_DIRECTIONS: Record<string, string[]> = {
  "coffee-cafe": ["warm-organic", "quiet-luxury", "neo-brutalist", "handmade-collage", "newsprint", "monochrome-ink"],
  restaurant: ["warm-organic", "newsprint", "quiet-luxury", "cinematic-dark", "neo-brutalist", "handmade-collage"],
  "hotel-travel": ["quiet-luxury", "cinematic-dark", "warm-organic", "swiss-editorial"],
  wedding: ["quiet-luxury", "warm-organic", "handmade-collage", "newsprint"],
  "event-conference": ["kinetic-studio", "neo-brutalist", "retro-future", "swiss-editorial", "bento-grid"],
  "fashion-ecommerce": ["swiss-editorial", "monochrome-ink", "quiet-luxury", "neo-brutalist", "kinetic-studio"],
  "beauty-skincare": ["quiet-luxury", "soft-product", "warm-organic", "monochrome-ink"],
  jewelry: ["quiet-luxury", "cinematic-dark", "swiss-editorial", "monochrome-ink"],
  "furniture-home": ["swiss-editorial", "warm-organic", "quiet-luxury", "monochrome-ink"],
  "kids-toys": ["handmade-collage", "neo-brutalist", "soft-product", "warm-organic"],
  saas: ["bento-grid", "soft-product", "monochrome-ink", "swiss-editorial", "dev-noir"],
  "ai-product": ["monochrome-ink", "dev-noir", "bento-grid", "swiss-editorial", "cinematic-dark"],
  "developer-tool": ["dev-noir", "data-terminal", "monochrome-ink", "bento-grid", "retro-future"],
  fintech: ["soft-product", "monochrome-ink", "swiss-editorial", "bento-grid", "data-terminal"],
  automotive: ["cinematic-dark", "swiss-editorial", "monochrome-ink", "kinetic-studio"],
  "health-clinic": ["soft-product", "warm-organic", "swiss-editorial", "monochrome-ink"],
  "fitness-gym": ["neo-brutalist", "kinetic-studio", "cinematic-dark", "monochrome-ink"],
  "real-estate": ["quiet-luxury", "swiss-editorial", "cinematic-dark", "monochrome-ink"],
  "law-consulting": ["swiss-editorial", "monochrome-ink", "newsprint", "quiet-luxury"],
  nonprofit: ["newsprint", "warm-organic", "handmade-collage", "swiss-editorial"],
  edtech: ["soft-product", "handmade-collage", "bento-grid", "neo-brutalist", "newsprint"],
  "architecture-studio": ["swiss-editorial", "monochrome-ink", "quiet-luxury", "kinetic-studio"],
  "photographer-portfolio": ["cinematic-dark", "swiss-editorial", "monochrome-ink", "quiet-luxury"],
  "designer-portfolio": ["swiss-editorial", "kinetic-studio", "neo-brutalist", "monochrome-ink", "newsprint"],
  "creative-agency": ["kinetic-studio", "swiss-editorial", "neo-brutalist", "cinematic-dark", "retro-future"],
  "music-artist": ["kinetic-studio", "retro-future", "cinematic-dark", "neo-brutalist", "handmade-collage"],
};

export interface Recommendation {
  id: string;
  name: string;
  tagline: string;
  score: number;
  why: string[];
}

function phraseHits(text: string, phrases: string[]): string[] {
  const t = text.toLowerCase();
  return phrases.filter((p) => new RegExp(`(?<![\\w-])${p.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:s|es)?(?![\\w-])`).test(t));
}

function scoreDirection(d: Direction, brief: Brief, nicheId?: string): Recommendation {
  const why: string[] = [];
  let score = 0;

  const fits = nicheId ? NICHE_DIRECTIONS[nicheId] ?? [] : [];
  const rank = fits.indexOf(d.id);
  if (rank >= 0) {
    score += 4.5 - Math.min(rank, 3);
    why.push(`proven in this niche (${nicheId})`);
  } else if (nicheId && fits.length) {
    // Off-list directions stay possible when the vibe clearly asks for them ("earthy, crafted" fashion → Warm Organic).
    score -= 1.5;
  }

  const vibeText = brief.vibe ?? "";
  const vibeWords = tokenize(vibeText);
  const stem = (w: string) => w.slice(0, Math.max(4, Math.min(6, w.length - 2)));
  const vibeHits = d.keywords.filter(
    (k) => phraseHits(vibeText, [k]).length > 0 || vibeWords.some((w) => !k.includes(" ") && stem(w) === stem(k)),
  );
  if (vibeHits.length) {
    score += vibeHits.length * 4;
    why.push(`matches the feel you asked for: ${vibeHits.join(", ")}`);
  }

  const contextText = [brief.product, brief.audience, brief.pageType, brief.goal].filter(Boolean).join(" ");
  const fitHits = phraseHits(contextText, d.bestFor);
  if (fitHits.length) {
    score += fitHits.length * 2.5;
    why.push(`made for this kind of project: ${fitHits.join(", ")}`);
  }
  const ctxKeywordHits = d.keywords.filter((k) => !vibeHits.includes(k) && phraseHits(contextText, [k]).length > 0);
  score += ctxKeywordHits.length;

  const refHits = phraseHits(brief.references ?? "", d.keywords);
  if (refHits.length) {
    score += refHits.length;
    why.push(`echoes your references (${refHits.join(", ")})`);
  }

  const m = motionLevel(brief);
  if (d.goodWithMotion.includes(m)) {
    score += 2;
  } else {
    score -= 3;
  }

  const t = (brief.theme ?? "").toLowerCase();
  if ((t.includes("dark") && d.defaultTheme === "dark") || (t.includes("light") && d.defaultTheme === "light")) score += 1;

  if (/dashboard|admin|analytics|internal tool/.test(contextText.toLowerCase())) {
    if (d.id === "data-terminal") score += 6;
    else if (["kinetic-studio", "cinematic-dark", "quiet-luxury", "handmade-collage"].includes(d.id)) score -= 6;
  }

  return { id: d.id, name: d.name, tagline: d.tagline, score: Math.round(score * 10) / 10, why };
}

export function recommend(brief: Brief, count = 3): { picks: Recommendation[]; wildcard: Recommendation } {
  const niche = detectNiche([brief.product, brief.audience, brief.pageType].filter(Boolean).join(" "));
  const ranked = DIRECTIONS.map((d) => scoreDirection(d, brief, niche?.id)).sort((a, b) => b.score - a.score);
  const picks = ranked.slice(0, Math.max(1, count - 1));
  // A deliberately different option so the user isn't choosing between near-identical looks.
  const pickedThemes = new Set(picks.map((p) => DIRECTIONS.find((d) => d.id === p.id)!.defaultTheme));
  const m = motionLevel(brief);
  const wildcard =
    ranked.slice(picks.length).find((r) => {
      const d = DIRECTIONS.find((x) => x.id === r.id)!;
      const nicheOk = !niche || (NICHE_DIRECTIONS[niche.id] ?? []).includes(d.id) || r.why.some((w) => w.startsWith("matches the feel"));
      return nicheOk && d.goodWithMotion.includes(m) && (!pickedThemes.has(d.defaultTheme) || r.score > 0);
    }) ?? ranked[picks.length];
  if (!wildcard.why.length) wildcard.why.push("a bolder alternative, so you can compare against something different");
  return { picks, wildcard };
}
