// Motion as a seeded DNA layer. Motion systems + patterns come from phase-2 research
// (award sites, 631 measured Webflow interactions, vetted WebGL recipes), so two brands
// in the same direction no longer get the same 4 animations.
import { tokenize } from "./brief-utils.js";
import { library } from "./library.js";
import { pickWeighted } from "./seed.js";
import { expandVibe, groupFit, vibeGroups } from "./taste.js";
const overlap = (a = [], b = []) => {
    const s = new Set(b.map((x) => x.toLowerCase()));
    return a.filter((x) => s.has(x.toLowerCase())).length;
};
const RANK = { subtle: 1, expressive: 2, cinematic: 3 };
export function getPattern(id) {
    return library().motion.patterns.find((p) => p.id === id);
}
/** How intense a system is: the strongest level among its patterns (WebGL excluded). */
function intensity(s) {
    return Math.max(1, ...s.patternIds.map((id) => RANK[getPattern(id)?.level ?? "subtle"]));
}
export function pickMotion(opts) {
    const M = library().motion;
    if (opts.level === "none" || !M.systems.length)
        return null;
    const lvl = RANK[opts.level];
    const groups = vibeGroups(opts.vibe);
    const dirWords = opts.direction ? [...opts.direction.keywords, ...tokenize(opts.direction.motion.personality)] : [];
    const nicheFit = (ids) => (opts.nicheId ? ids.filter((id) => getPattern(id)?.bestFor.includes(opts.nicheId)).length : 0);
    const system = pickWeighted(M.systems.map((s) => {
        const gap = intensity(s) - lvl;
        return {
            item: s,
            score: groupFit(groups, s.personality) * 3 +
                overlap(s.personality, dirWords) * 1.2 +
                Math.min(nicheFit(s.patternIds), 3) * 1.5 +
                (gap > 0 ? -2.5 * gap : 0) + // a cinematic system for a "subtle" brief
                (gap < -1 ? -1 : 0),
        };
    }), opts.rand, 4, 2.5);
    // Each recipe says when NOT to use it ("Organic/warm brands", "calm/trust-based", "Local businesses"…). Honour it.
    const vibeTags = new Set(expandVibe(opts.vibe).map((t) => t.toLowerCase()));
    const avoidHits = (p) => Math.min(2, [...new Set(tokenize(p.avoidWhen.toLowerCase()).map((w) => w.replace(/s$/, "")))].filter((w) => w.length > 3 && vibeTags.has(w)).length);
    const global = /\b(?:global|worldwide|international|countries|abroad|cross-border|shipping|logistics|remittances?|airlines?|export)\b/i.test(opts.briefText ?? "");
    const outOfScope = (p) => /local business/i.test(p.avoidWhen) && !global;
    const allowed = (p) => RANK[p.level] <= lvl && p.group !== "webgl" && (p.id !== "smooth-scroll-lenis" || opts.level === "cinematic");
    const score = (p) => -3 * avoidHits(p) +
        groupFit(groups, p.personality) * 2 + overlap(p.personality, system.personality) + (opts.nicheId && p.bestFor.includes(opts.nicheId) ? 2 : 0) + overlap(p.personality, dirWords) * 0.5;
    // The system's patterns, minus niche-specific ones that don't fit this brand.
    const chosen = system.patternIds
        .map(getPattern)
        .filter((p) => !!p && allowed(p))
        .filter((p) => !opts.nicheId || !p.bestFor.length || p.bestFor.includes(opts.nicheId) || score(p) >= 2);
    const has = (g) => chosen.some((p) => p.group === g);
    const add = (pool) => {
        const p = pickWeighted(pool.filter((x) => allowed(x) && !chosen.includes(x)).map((x) => ({ item: x, score: score(x) })), opts.rand, 3, 2.5);
        if (p)
            chosen.push(p);
    };
    // Every page gets one considered hover behaviour; expressive+ pages one reveal for text or images.
    if (!has("micro"))
        add(M.patterns.filter((p) => p.group === "micro" && /hover|button|link/i.test(`${p.trigger} ${p.id}`)));
    if (lvl >= 2 && !has("text") && !has("image"))
        add(M.patterns.filter((p) => p.group === "text" || p.group === "image"));
    const patterns = chosen.slice(0, lvl === 1 ? 4 : 5);
    // WebGL only where the brief wants spectacle and a recipe really fits the brand.
    let webgl;
    const wantsSpectacle = lvl === 3 || (lvl === 2 && groups.some((g) => g.some((t) => ["cinematic", "futuristic", "immersive", "techy", "dramatic", "experimental"].includes(t))));
    if (wantsSpectacle) {
        const pool = M.patterns
            .filter((p) => p.group === "webgl" && RANK[p.level] <= lvl && !outOfScope(p))
            .map((p) => ({ item: p, score: -3 * avoidHits(p) + groupFit(groups, p.personality) * 3 + (opts.nicheId && p.bestFor.includes(opts.nicheId) ? 3 : 0) + overlap(p.personality, system.personality) }))
            .filter((x) => x.score >= 4);
        webgl = pickWeighted(pool, opts.rand, 3, 2);
    }
    const easing = system.description.match(/cubic-bezier\([^)]+\)/)?.[0] ?? opts.direction?.motion.easing.match(/cubic-bezier\([^)]+\)/)?.[0] ?? "cubic-bezier(.25,1,.5,1)";
    return { system, easing, patterns, webgl };
}
