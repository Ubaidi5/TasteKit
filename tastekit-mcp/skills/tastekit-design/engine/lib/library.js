// Loads the curated design library (JSON under /library) once, lazily.
// The same files feed the Claude skills (see scripts/build-skills.mjs),
// so the MCP and the skills never disagree.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
// dist/lib -> <package>/library ; bundled skill engine: engine/lib -> engine/library
const ROOT = [join(here, "..", "library"), join(here, "..", "..", "library")].find((p) => existsSync(join(p, "typography"))) ?? join(here, "..", "..", "library");
function readJson(rel, fallback) {
    const p = join(ROOT, rel);
    if (!existsSync(p))
        return fallback;
    return JSON.parse(readFileSync(p, "utf8"));
}
let cache;
export function library() {
    if (cache)
        return cache;
    const nicheDir = join(ROOT, "niches");
    const niches = existsSync(nicheDir)
        ? readdirSync(nicheDir)
            .filter((f) => f.endsWith(".json"))
            .sort()
            .map((f) => readJson(`niches/${f}`, undefined))
        : [];
    cache = {
        fonts: readJson("typography/fonts.json", []),
        pairings: readJson("typography/pairings.json", []),
        typeRules: readJson("typography/rules.json", { overused: [], principles: [], scales: [], treatments: [] }),
        layout: readJson("layout/patterns.json", { grids: [], sections: {}, pageRhythms: [] }),
        niches,
        motion: undefined,
        styles: readJson("styles/styles.json", []),
        copy: readJson("copy/copy.json", { composite: { tells: [], threshold: 3 }, measured: {}, tells: [], patterns: [] }),
        calibration: readJson("calibration/design-md.json", { about: "", source: {}, findings: [], sizeCurves: [], typography: { scaleRatio: null, displaySizePx: null, displayWeight: {}, distinctHeadingWeights: {}, familyCount: {} }, shape: { buttonShape: {}, buttonRadiusPx: null, cardRadiusPx: null, inputRadiusPx: null, cardVsButtonRadius: {} }, components: { buttonHeightPx: null, buttonPadXPx: null, inputHeightPx: null }, spacing: { base: {}, maxStepPx: null }, elevation: {}, responsive: { breakpointsPx: {}, touchTargetPx: null }, byCategory: {} }),
        systems: readJson("webflow/systems.json", { about: "", findings: [], typeSystems: [], labelSystems: [], emphasisDevices: [], colorSystems: [], bannedTreatments: [], antiSlop: [] }),
    };
    const ms = readJson("motion/systems.json", {});
    cache.motion = {
        patterns: readJson("motion/patterns.json", []),
        systems: ms.systems ?? [],
        easings: ms.easings ?? [],
        aiSlop: ms.aiSlop ?? [],
        findings: ms.findings ?? [],
        conventions: ms.conventions ?? "",
        measured: ms.measured ?? {},
        webglRules: ms.webglRules ?? [],
        tools: readJson("motion/tools.json", { libraries: [], native: [], decisions: [], findings: [] }),
    };
    const banned = new Set(cache.systems.bannedTreatments);
    cache.typeRules.treatments = cache.typeRules.treatments.filter((t) => !banned.has(t.id));
    return cache;
}
export function getFont(family) {
    const f = family.toLowerCase();
    return library().fonts.find((x) => x.family.toLowerCase() === f);
}
export function getNiche(id) {
    return library().niches.find((n) => n.id === id);
}
/** Match free text (product description etc.) to a niche id. */
/**
 * The brief's niche. A niche pinned by decide_design wins; otherwise the product line decides, and only
 * when it names nothing do audience/page type count. (The decided audience sentence mentions "brides",
 * which used to flip "wedding and portrait photographer" from the photographer niche to the wedding one.)
 */
export function nicheOf(brief) {
    if (brief.niche) {
        const n = library().niches.find((x) => x.id === brief.niche);
        if (n)
            return n;
    }
    return detectNiche(brief.product ?? "") ?? detectNiche([brief.product, brief.audience, brief.pageType].filter(Boolean).join(" "));
}
export function detectNiche(text) {
    const t = ` ${text.toLowerCase()} `;
    let best;
    for (const n of library().niches) {
        const terms = [...new Set([n.id.replace(/-/g, " "), n.name, ...(n.aliases ?? [])].map((x) => x.toLowerCase()))];
        let s = 0;
        for (const term of terms) {
            if (!term)
                continue;
            const re = new RegExp(`(?<!\\w)${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:s|es)?(?![\\w-])`, "i");
            // Specific multi-word phrases ("recruitment agency") beat single generic words ("agency").
            if (re.test(t))
                s += term.split(" ").length * 2 + 1;
        }
        // Tie-break on the id's own words ("wedding photographer portfolio" → photographer-portfolio).
        if (s)
            for (const w of n.id.split("-"))
                if (w.length > 3 && new RegExp(`\\b${w}(?:s|es)?\\b`).test(t))
                    s += 1;
        if (s && (!best || s > best.s))
            best = { n, s };
    }
    return best?.n;
}
