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
        const n = resolveNiche(brief.niche);
        if (n)
            return n;
    }
    return detectNiche(brief.product ?? "") ?? detectNiche([brief.product, brief.audience, brief.pageType].filter(Boolean).join(" "));
}
/**
 * Words that say the thing being sold is software (an app, a subscription, a sign-up), not a firm or a venue.
 * "AI" alone is not one: an AI-assisted law firm is still a law firm.
 */
export const PRODUCT_SHAPE = /\b(?:apps?|saas|software|platform|web ?app|free trial|(?:per|a|\/)\s?(?:month|mo|year)\b|monthly (?:plan|subscription)|subscriptions?|sign[- ]?ups?|download(?:s|able)?|ios|android|app store|play store|chrome extension|plugin)\b/i;
/** Niches that sell a service done by people (a firm, a studio): their topic words (tax, bookkeeping, legal, design)
 *  also describe software for the same job, so with a product shape in the brief they give way to a product niche. */
export const SERVICE_FIRMS = new Set(["law-consulting", "creative-agency", "architecture-studio"]);
/** Niches whose product is software (or is usually sold as an app): the ones a service firm gives way to. */
export const PRODUCT_NICHES = new Set(["saas", "ai-product", "fintech", "developer-tool", "edtech"]);
/** Aliases so generic they only lean ("app" is any software, and also a gym's or a bank's app). */
const LEANING_TERMS = new Set(["app"]);
/**
 * Aliases that often say who or where rather than what is sold: "home" is also where a service happens ("home
 * delivery restaurant"), "kids" and "children" also who a class is for ("kids coding bootcamp"), "classes" and
 * "lessons" also a gym's or a pool's. Alone they only lean; once another alias of the same niche is named
 * ("kids clothing", "home decor") they count in full.
 */
const QUALIFIER_TERMS = new Set(["home", "kids", "children", "classes", "lessons"]);
/** "kids coding bootcamp", "Quran classes for kids": with one of these in the brief, the kids are the students. */
const KIDS_LEARN = /\b(?:bootcamps?|coding|programming|courses?|academy|academies|class(?:es)?|lessons?|tuition|tutors?|tutoring|schools?(?! supplies)|montessori|madrass?a|quran|camps?)\b/;
/**
 * Where a qualifier is not the product. `phrases` are removed before the term is looked for ("home delivery",
 * "home tuition": home is where it happens, while "home decor" still counts); `unless` words anywhere in the brief
 * cancel the term.
 */
const NOT_THE_PRODUCT = {
    home: { phrases: /\b(?:at (?:your )?home|home[- ]?(?:deliver\w*|services?|cleaning|tuition|tutors?|nursing|care|chefs?|cook(?:ed|ing)?|made|bak\w*|kitchens?|foods?|loans?|stay|gym|pick[- ]?ups?|salon|visits?|based))\b/g },
    kids: { unless: KIDS_LEARN },
    children: { unless: KIDS_LEARN },
};
/** Every niche's score for a text, highest first (the reasons behind detectNiche, for tests and the CLI). */
export function nicheScores(text) {
    const t = ` ${text.toLowerCase()} `;
    const product = PRODUCT_SHAPE.test(t);
    const out = [];
    for (const n of library().niches) {
        const terms = [...new Set([n.id.replace(/-/g, " "), n.name, ...(n.aliases ?? [])].map((x) => x.toLowerCase()))];
        let s = 0;
        let qualifiers = 0;
        for (const term of terms) {
            if (!term)
                continue;
            const re = new RegExp(`(?<!\\w)${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:s|es)?(?![\\w-])`, "i");
            const not = NOT_THE_PRODUCT[term];
            if (not?.unless?.test(t) || !re.test(not?.phrases ? t.replace(not.phrases, " ") : t))
                continue;
            if (QUALIFIER_TERMS.has(term))
                qualifiers++;
            // Specific multi-word phrases ("recruitment agency") beat single generic words ("agency").
            else
                s += LEANING_TERMS.has(term) ? 1 : term.split(" ").length * 2 + 1;
        }
        s += qualifiers * (s ? 3 : 1);
        // Tie-break on the id's own words ("wedding photographer portfolio" → photographer-portfolio).
        if (s)
            for (const w of n.id.split("-"))
                if (w.length > 3 && new RegExp(`\\b${w}(?:s|es)?\\b`).test(t))
                    s += 1;
        out.push({ n, s });
    }
    if (product) {
        // "an AI bookkeeping app, free trial then Rs 1,500 a month": bookkeeping and tax are the app's topic, the app is
        // the product. A service firm's topic words count a quarter once a product niche scored, and a brief that is
        // software and nothing more specific is SaaS. ("Tax consultant, download our checklist" names no product niche,
        // so the firm keeps its score.)
        const other = out.some((x) => x.s > 0 && PRODUCT_NICHES.has(x.n.id));
        for (const x of out) {
            if (other && SERVICE_FIRMS.has(x.n.id))
                x.s *= 0.25;
            if (x.n.id === "saas" && x.s > 0)
                x.s += 1;
        }
    }
    return out.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => ({ id: x.n.id, score: x.s }));
}
export function detectNiche(text) {
    const top = nicheScores(text)[0];
    return top ? getNiche(top.id) : undefined;
}
/** A niche the user named: an id ("saas"), a name, or words that detect one. */
export function resolveNiche(q) {
    const s = (q ?? "").trim();
    if (!s || /^you decide$/i.test(s))
        return undefined;
    return getNiche(s.toLowerCase()) ?? library().niches.find((n) => n.name.toLowerCase() === s.toLowerCase()) ?? detectNiche(s);
}
