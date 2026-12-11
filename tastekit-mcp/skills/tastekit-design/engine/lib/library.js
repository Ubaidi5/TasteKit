// Loads the curated design library (JSON under /library) from disk, once, lazily.
// The same files feed the Claude skills (see scripts/build-skills.mjs),
// so the MCP and the skills never disagree. Everything but the file reading lives in library-core.ts,
// which the Brief Playground's browser bundle uses with a library it fetched as JSON instead.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { setLibraryLoader } from "./library-core.js";
export * from "./library-core.js";
const here = dirname(fileURLToPath(import.meta.url));
// dist/lib -> <package>/library ; bundled skill engine: engine/lib -> engine/library
const ROOT = [join(here, "..", "library"), join(here, "..", "..", "library")].find((p) => existsSync(join(p, "typography"))) ?? join(here, "..", "..", "library");
function readJson(rel, fallback) {
    const p = join(ROOT, rel);
    if (!existsSync(p))
        return fallback;
    return JSON.parse(readFileSync(p, "utf8"));
}
function loadFromDisk() {
    const nicheDir = join(ROOT, "niches");
    const niches = existsSync(nicheDir)
        ? readdirSync(nicheDir)
            .filter((f) => f.endsWith(".json"))
            .sort()
            .map((f) => readJson(`niches/${f}`, undefined))
        : [];
    const cache = {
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
setLibraryLoader(loadFromDisk);
