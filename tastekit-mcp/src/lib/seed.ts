// Deterministic variation. The same brand always gets the same design
// decisions (stable across calls), but two different brands in the same
// niche get different fonts, layouts and colours. `variant` re-rolls.

export function hashString(s: string): number {
  let h = 2166136261 >>> 0; // FNV-1a
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/** mulberry32 PRNG */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedFrom(...parts: Array<string | number | undefined>): number {
  return hashString(parts.filter((p) => p !== undefined && p !== "").join("|").toLowerCase());
}

/**
 * Weighted pick among the top-k scored candidates. Higher score = more likely,
 * but never a guaranteed winner, so the same niche doesn't always collapse to
 * one answer.
 */
export function pickWeighted<T>(items: Array<{ item: T; score: number }>, rand: () => number, k = 5, temperature = 4): T | undefined {
  const top = [...items].sort((a, b) => b.score - a.score).slice(0, k).filter((x) => x.score > -Infinity);
  if (!top.length) return undefined;
  // Softmax over the top-k: strong candidates are favoured, near-ties share fairly.
  const max = top[0].score;
  const weights = top.map((x) => Math.exp((x.score - max) / temperature));
  const total = weights.reduce((s, w) => s + w, 0);
  let r = rand() * total;
  for (let i = 0; i < top.length; i++) {
    r -= weights[i];
    if (r <= 0) return top[i].item;
  }
  return top[top.length - 1].item;
}

/** Pick n distinct items with pickWeighted. */
export function pickManyWeighted<T>(items: Array<{ item: T; score: number }>, rand: () => number, n: number, k = 6): T[] {
  const pool = [...items];
  const out: T[] = [];
  while (out.length < n && pool.length) {
    const chosen = pickWeighted(pool, rand, k);
    if (chosen === undefined) break;
    out.push(chosen);
    pool.splice(pool.findIndex((p) => p.item === chosen), 1);
  }
  return out;
}
