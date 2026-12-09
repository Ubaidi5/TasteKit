// Personality matching for design choices. Users describe a vibe in their own
// words ("earthy, crafted"); the library tags things in its own vocabulary
// ("warm", "literary", "civic"). This module bridges the two and knows which
// personalities clash, so an earthy handmade brand never gets an
// "institutional" type pairing just because both are "calm".

import { tokenize } from "./brief-utils.js";

/** User vibe word (stem) → library tags it implies. */
const SYNONYMS: Record<string, string[]> = {
  earthy: ["warm", "natural", "organic", "handmade", "tactile", "human", "crafted", "rustic"],
  earth: ["warm", "natural", "organic"],
  craft: ["handmade", "crafted", "artisan", "tactile", "warm", "human", "personal"],
  handmade: ["handmade", "crafted", "personal", "warm", "quirky", "human"],
  artisan: ["crafted", "handmade", "heritage", "warm"],
  organic: ["natural", "warm", "soft", "human"],
  natural: ["warm", "soft", "calm", "organic"],
  rustic: ["warm", "heritage", "sturdy", "crafted"],
  cozy: ["warm", "soft", "friendly", "human"],
  homely: ["warm", "friendly", "soft"],
  warm: ["warm", "friendly", "human", "soft"],
  premium: ["refined", "elegant", "luxurious", "editorial", "quiet"],
  luxury: ["luxurious", "elegant", "refined", "fashion", "quiet"],
  luxurious: ["luxurious", "elegant", "refined", "fashion"],
  elegant: ["elegant", "refined", "fashion", "literary"],
  classy: ["elegant", "refined", "classic"],
  timeless: ["classic", "heritage", "editorial", "literary"],
  heritage: ["heritage", "classic", "literary"],
  calm: ["calm", "quiet", "soft", "clean"],
  minimal: ["minimal", "clean", "neutral", "quiet"],
  clean: ["clean", "clear", "neutral", "minimal"],
  modern: ["modern", "contemporary", "clean"],
  bold: ["bold", "confident", "loud", "poster"],
  loud: ["loud", "poster", "bold", "urgent"],
  raw: ["bold", "brutal", "loud", "sturdy", "industrial"],
  gritty: ["brutal", "industrial", "loud"],
  energetic: ["energetic", "bold", "sporty", "loud", "urgent"],
  sporty: ["sporty", "energetic", "bold", "wide"],
  confident: ["confident", "bold", "sharp"],
  playful: ["playful", "quirky", "friendly", "fun"],
  fun: ["playful", "quirky", "friendly"],
  goofy: ["playful", "quirky", "friendly"],
  quirky: ["quirky", "playful", "indie", "artsy"],
  cute: ["playful", "friendly", "soft"],
  friendly: ["friendly", "approachable", "warm"],
  trustworthy: ["trustworthy", "clear", "calm", "readable"],
  professional: ["trustworthy", "clear", "neutral", "corporate"],
  serious: ["trustworthy", "editorial", "sharp"],
  technical: ["technical", "precise", "techy", "developer"],
  precise: ["precise", "technical", "crisp", "engineered"],
  futuristic: ["futuristic", "techy", "wide", "retro-tech", "cinematic", "technical", "dramatic", "immersive"],
  immersive: ["immersive", "cinematic", "dramatic"],
  nostalgic: ["retro", "nostalgic", "heritage"],
  retro: ["retro", "nostalgic"],
  vintage: ["retro", "nostalgic", "heritage"],
  editorial: ["editorial", "literary", "newsy", "bookish"],
  literary: ["literary", "bookish", "editorial"],
  dramatic: ["dramatic", "poster", "bold"],
  cinematic: ["dramatic", "poster", "elegant"],
  moody: ["dramatic", "quiet", "gothic"],
  rebellious: ["brutal", "loud", "indie", "experimental"],
  artsy: ["artsy", "experimental", "indie", "quirky"],
  creative: ["artsy", "experimental", "quirky"],
  soft: ["soft", "gentle", "calm", "friendly"],
  gentle: ["soft", "gentle", "calm"],
  feminine: ["soft", "elegant", "romantic", "delicate"],
  romantic: ["romantic", "elegant", "delicate"],
  clinical: ["clean", "clear", "trustworthy"],
  genz: ["playful", "loud", "quirky", "bold"],
};

/** Groups of personalities that fight each other. */
const CLASHES: Array<[string[], string[]]> = [
  // earthy / handmade ↔ institutional / engineered
  [["warm", "natural", "organic", "handmade", "crafted", "tactile", "human", "rustic", "soft", "cozy", "personal"], ["corporate", "civic", "institutional", "techy", "developer", "startup", "engineered", "technical", "generic"]],
  // luxury ↔ loud / brutal / gaming
  [["luxurious", "elegant", "refined", "delicate", "romantic", "quiet"], ["loud", "brutal", "gaming", "urgent", "poster", "heavy", "cliche"]],
  // calm ↔ loud
  [["calm", "quiet", "gentle"], ["loud", "urgent", "brutal", "gaming"]],
  // raw / sporty / bold ↔ delicate / romantic
  [["brutal", "loud", "sporty", "energetic", "industrial"], ["delicate", "romantic", "soft", "bookish"]],
  // technical ↔ handmade / romantic
  [["technical", "precise", "developer", "techy"], ["handmade", "romantic", "quirky", "cute"]],
  // playful ↔ institutional
  [["playful", "quirky", "fun"], ["corporate", "civic", "institutional", "scholarly"]],
];

const stem = (w: string) => w.toLowerCase().replace(/[^a-z]/g, "");

/** One group per vibe word: the word plus the library tags it implies. */
export function vibeGroups(vibe: string | undefined): string[][] {
  const words = tokenize((vibe ?? "").replace(/gen[\s-]?z/gi, "genz"));
  return words.map((w) => {
    const s = stem(w);
    const key = Object.keys(SYNONYMS).find((k) => s === k || (s.length >= 5 && (s.startsWith(k) || k.startsWith(s))));
    return [...new Set([w, ...(key ? SYNONYMS[key] : [])])];
  });
}

/** Expand the user's vibe words into library tags (keeps the originals). */
export function expandVibe(vibe: string | undefined): string[] {
  return [...new Set(vibeGroups(vibe).flat())];
}

/** How many of the user's vibe WORDS the traits satisfy (synonyms of one word count once). */
export function groupFit(groups: string[][], traits: string[]): number {
  const t = new Set(traits);
  return groups.filter((g) => g.some((x) => t.has(x))).length;
}

/** Words found in free text (a pairing's "why", a font's notes) that are personality tags we know. */
const KNOWN_TAGS = new Set([...Object.values(SYNONYMS).flat(), ...CLASHES.flat(2), "institution", "institutional"]);
export function textTraits(text: string | undefined): string[] {
  return tokenize(text ?? "")
    .map((w) => (w === "institution" ? "institutional" : w))
    .filter((w) => KNOWN_TAGS.has(w));
}

export function clashCount(vibeTags: string[], traits: string[]): number {
  const v = new Set(vibeTags);
  const t = new Set(traits);
  let n = 0;
  for (const [a, b] of CLASHES) {
    if (a.some((x) => v.has(x)) && b.some((x) => t.has(x))) n++;
    else if (b.some((x) => v.has(x)) && a.some((x) => t.has(x))) n++;
  }
  return n;
}

export function fitCount(vibeTags: string[], traits: string[]): number {
  const t = new Set(traits);
  return new Set(vibeTags.filter((x) => t.has(x))).size;
}

/** Vibe words the user already used in free text ("a bold, playful site for my café" → bold, playful). */
export function vibeWordsIn(text: string | undefined): string[] {
  const keys = new Set(Object.keys(SYNONYMS));
  return [...new Set(tokenize((text ?? "").replace(/gen[\s-]?z/gi, "genz")).map(stem).filter((w) => keys.has(w)))];
}
