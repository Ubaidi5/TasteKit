// The design library's shape, its in-memory copy and the lookups the engine runs on it. Nothing here touches the
// filesystem: library.ts loads the JSON under /library from disk for node (the MCP server, the CLI, the skills'
// engine); the Brief Playground's browser bundle seeds the same object from JSON it fetches (src/browser/).
let cache;
let loader;
/** Where library() gets its data the first time it is asked: the node build reads /library from disk; a browser seeds it. */
export function setLibraryLoader(load) {
    loader = load;
}
/** Hand the engine an already-loaded library (the browser bundle does this with the JSON it fetched). */
export function seedLibrary(data) {
    cache = data;
}
export function library() {
    if (cache)
        return cache;
    if (!loader)
        throw new Error("TasteKit library not loaded: seedLibrary() or setLibraryLoader() first");
    cache = loader();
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
