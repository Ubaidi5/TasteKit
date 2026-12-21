import { getDirection } from "../data/directions.js";
import { library } from "./library.js";
import { copyStats, detectCopyTells, notXCount } from "./copy.js";
import { inventedFacts } from "./facts-check.js";
const count = (code, re) => (code.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g")) ?? []).length;
const first = (code, re) => code.match(re)?.[0]?.slice(0, 80);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Regex rules are bounded; very large inputs are truncated so the audit can't stall the server.
const MAX_INPUT = 400_000;
const SLOP_PHRASES = [
    "unlock", "unleash", "seamless", "seamlessly", "revolutionize", "revolutionise", "revolutionizing", "elevate your", "empower", "supercharge",
    "game-changer", "game changer", "cutting-edge", "cutting edge", "next-level", "next level", "effortless", "effortlessly", "streamline",
    "harness the power", "fast-paced", "transform your", "world-class", "all-in-one", "take your", "look no further", "embark", "delve",
    "tailored solutions", "boost your productivity", "your journey", "reimagine", "redefine",
];
const GENERIC_FONTS = ["Inter", "Roboto", "Arial", "Poppins", "Montserrat", "Open Sans", "Helvetica Neue", "Lato"];
// Fonts that AI tools reach for by default. Merged with the library's overused list.
const AI_DEFAULT_FONTS = ["Manrope", "DM Sans", "Space Grotesk", "Plus Jakarta Sans", "Outfit", "Playfair Display", "Cormorant Garamond", "Raleway", "Nunito", "Work Sans"];
const CSS_GENERIC = new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded", "inherit", "initial", "unset", "emoji", "math"]);
const cleanFamily = (s) => s
    .trim()
    .replace(/^["'`]+|["'`]+$/g, "")
    .replace(/\+/g, " ")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();
/**
 * The PRIMARY font families the code actually uses (the first family of each
 * stack, Google/Fontshare loader params, next/font imports). Fallbacks such as
 * "…, Arial, sans-serif" are deliberately ignored.
 */
export function primaryFamilies(code) {
    const out = [];
    const push = (s) => {
        const f = cleanFamily(s);
        if (f && !CSS_GENERIC.has(f.toLowerCase()) && !/^var\(/i.test(f) && !/^-/.test(f))
            out.push(f);
    };
    // font-family: "A", B, serif;   (stop at ; } or newline)
    for (const m of code.matchAll(/font-family\s*:\s*([^;}\n]+)/gi))
        push(m[1].split(",")[0]);
    // font: 400 1rem/1.6 "A", serif;
    for (const m of code.matchAll(/(?:^|[\s{;])font\s*:\s*[^;}\n]*?\d(?:px|rem|em|%)?(?:\/[\d.]+\w*)?\s+((?:["'][^"']+["']|[A-Za-z][\w -]*?))\s*(?:,|;|}|$)/gim))
        push(m[1]);
    // fontFamily: "A, B"  / fontFamily: ['A', 'B']
    for (const m of code.matchAll(/fontFamily\s*[:=]\s*\{?\s*\[?\s*(["'`])([^"'`]+)\1/g))
        push(m[2].split(",")[0]);
    // --font-display: "A", serif;
    for (const m of code.matchAll(/--font-[\w-]+\s*:\s*([^;}\n]+)/g))
        push(m[1].split(",")[0]);
    // Google: family=Inter+Tight:wght@...
    for (const m of code.matchAll(/[?&]family=([^&"':]+)/g))
        push(decodeURIComponent(m[1]));
    // Fontshare: f[]=general-sans@400
    for (const m of code.matchAll(/f\[\]=([a-z0-9-]+)/gi))
        push(m[1].replace(/-/g, " "));
    // next/font: import { Inter_Tight, Fraunces } from "next/font/google"
    for (const m of code.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']next\/font\/google["']/g))
        m[1].split(",").forEach((x) => push(x.split(/\s+as\s+/)[0]));
    // Tailwind arbitrary font-['Inter']
    for (const m of code.matchAll(/font-\[(["']?)([^\]"']+)\1\]/g))
        push(m[2]);
    return [...new Set(out.map((x) => x.toLowerCase()))];
}
/** Visible copy only: no <script>/<style>, no tags, no attribute values. */
function visibleText(code) {
    return code
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<!--[\s\S]*?-->/g, " ")
        .replace(/<[^>]*>/g, " ");
}
/** Tags of one element type, tolerant of JSX attribute values containing ">" (e.g. onLoad={() => …}). */
function tags(code, name) {
    return code.match(new RegExp(`<${name}\\b(?:[^>"'{]|"[^"]*"|'[^']*'|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*>`, "gi")) ?? [];
}
// Approximate "purple" hues (Tailwind violet/indigo/purple ramps) as RGB.
const PURPLE_RGB = /rgba?\(\s*(?:139\s*,\s*92\s*,\s*246|124\s*,\s*58\s*,\s*237|99\s*,\s*102\s*,\s*241|79\s*,\s*70\s*,\s*229|168\s*,\s*85\s*,\s*247|147\s*,\s*51\s*,\s*234|109\s*,\s*40\s*,\s*217)/i;
const PURPLE_HEX = /#(?:8b5cf6|7c3aed|6366f1|4f46e5|a855f7|9333ea|6d28d9|818cf8|c084fc|a78bfa|7e22ce|4338ca)\b|\b(?:purple|indigo|violet|blueviolet|mediumpurple|rebeccapurple)\b/i;
export function audit(rawCode, directionId, fonts, brief) {
    const code = rawCode.length > MAX_INPUT ? rawCode.slice(0, MAX_INPUT) : rawCode;
    const issues = [];
    const lower = code.toLowerCase();
    const add = (i) => issues.push(i);
    const allowed = new Set((fonts ?? []).map((f) => f.toLowerCase()));
    // --- Colour ---
    const purpleTw = /\b(?:from|via|to)-(?:purple|indigo|violet|fuchsia)-\d{2,3}\b/;
    const gradients = code.match(/(?:linear|radial|conic)-gradient\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/gi) ?? [];
    const purpleGrad = gradients.find((g) => PURPLE_HEX.test(g) || PURPLE_RGB.test(g));
    if (purpleTw.test(code) || purpleGrad)
        add({ rule: "purple-gradient", severity: "error", message: "Purple/indigo gradient — the #1 visual signature of AI-generated UI.", fix: "Use the spec's solid --accent. If a gradient is truly needed, use a subtle tonal one within one hue.", evidence: first(code, purpleTw) ?? purpleGrad?.slice(0, 80) });
    const twDefaultPrimary = count(code, /\b(?:bg|text|border)-(?:indigo|blue|purple|violet)-(?:500|600|700)\b/g);
    if (twDefaultPrimary >= 2)
        add({ rule: "default-tailwind-palette", severity: "warning", message: `Raw Tailwind palette colours used ${twDefaultPrimary}× (indigo/blue/purple). Looks like every other Tailwind site.`, fix: "Map colours to tokens (bg-accent, text-muted...) defined from the design spec." });
    const gradText = count(code, /bg-clip-text|background-clip:\s*text/g);
    if (gradText > 1)
        add({ rule: "gradient-text", severity: "warning", message: `Gradient text used ${gradText}×.`, fix: "Use solid text colour; emphasise a whole line by size, weight or muted colour instead." });
    // --- Typography ---
    const families = primaryFamilies(code);
    const genericUsed = GENERIC_FONTS.filter((f) => families.includes(f.toLowerCase()) && !allowed.has(f.toLowerCase()));
    if (genericUsed.length)
        add({ rule: "generic-font", severity: "error", message: `Generic font(s): ${genericUsed.join(", ")}.`, fix: "Use the fonts from the design spec (or pass the brand's fonts in `fonts` if these really are the brand fonts)." });
    const libOverused = library().typeRules.overused.map((o) => o.family);
    const overusedList = [...new Set([...AI_DEFAULT_FONTS, ...libOverused])].filter((f) => !GENERIC_FONTS.includes(f));
    const overusedHit = overusedList.filter((f) => families.includes(f.toLowerCase()) && !allowed.has(f.toLowerCase()));
    if (overusedHit.length) {
        const alt = library().typeRules.overused.find((o) => o.family === overusedHit[0])?.useInstead.slice(0, 3);
        add({ rule: "overused-font", severity: "warning", message: `AI-default font(s): ${overusedHit.join(", ")}. Every AI-built site uses these, so the page reads as generated.`, fix: `Use the spec's fonts (get_typography)${alt?.length ? `, e.g. ${alt.join(", ")}` : ""}.` });
    }
    if (!families.length && !/fonts\.googleapis|fontshare|next\/font|@font-face/.test(code))
        add({ rule: "no-font-choice", severity: "warning", message: "No font is loaded or declared — the page will fall back to the default system/Tailwind font.", fix: "Load the spec's display + body fonts." });
    if (fonts?.length) {
        const missing = fonts.filter((f) => !families.includes(f.toLowerCase()) && !new RegExp(`["'\\s]${esc(f)}["',\\s]`, "i").test(code));
        if (missing.length)
            add({ rule: "spec-font-missing", severity: "error", message: `The spec chose ${missing.join(", ")} but it isn't in the code.`, fix: "Load and apply the fonts from the spec." });
    }
    const d = directionId ? getDirection(directionId) : undefined;
    if (d && !/var\(\s*--(?:accent|bg|text|primary|secondary|neutral)\b|\b(?:bg|text|border)-(?:accent|primary|secondary|neutral)\b/.test(code))
        add({ rule: "tokens-not-used", severity: "warning", message: "Design tokens (--accent, --bg, --text, --primary-*) aren't referenced; colours are probably hard-coded.", fix: "Paste the spec's :root tokens and use them everywhere." });
    if (/<h1/.test(code) && !/letter-spacing|tracking-|clamp\(/.test(code))
        add({ rule: "flat-type", severity: "info", message: "Headlines have no tracking or fluid size — type looks default.", fix: "Set display tracking and a clamp() hero size from the spec's type setting." });
    // --- Copy (visible text only, whole words) ---
    const text = visibleText(code);
    const slopHits = SLOP_PHRASES.filter((p) => new RegExp(`\\b${esc(p)}\\b`, "i").test(text));
    if (slopHits.length)
        add({ rule: "slop-copy", severity: slopHits.length > 2 ? "error" : "warning", message: `Generic AI copy: "${slopHits.join('", "')}".`, fix: "Replace with a specific claim about this product: a number, a concrete outcome, a real example." });
    if (/lorem ipsum|dolor sit amet/i.test(code))
        add({ rule: "lorem", severity: "error", message: "Lorem ipsum placeholder text.", fix: "Write real copy for this product, mark invented bits [REPLACE]." });
    // Copy SHAPE (measured: 43 real homepages vs generated pages). Distinct tells are counted; >=3 reads as AI.
    const tells = detectCopyTells(code);
    // One ", not X" on a page is the allowance real sites use (the copy rules say "allow one per page"): a lone one with
    // no other tell is not worth a note.
    const loneNotX = tells.score === 1 && tells.findings[0].id === "not-x-antithesis" && notXCount(code) <= 1;
    if (loneNotX) { /* allowed */ }
    else if (tells.score >= tells.threshold)
        add({ rule: "copy-shape", severity: "warning", message: `${tells.score} structural AI-copy tells (3+ appear on 2% of real homepages): ${tells.findings.map((f) => `${f.name} ("${f.evidence}")`).join("; ")}.`, fix: tells.findings.map((f) => f.fix).filter(Boolean).slice(0, 3).join(" ") || "Rewrite heads as plain labels or full sentences; drop stacked fragments and mirrored pairs." });
    else if (tells.score)
        add({ rule: "copy-shape", severity: "info", message: `Copy tells: ${tells.findings.map((f) => `${f.name} ("${f.evidence}")`).join("; ")}. One or two also occur on real sites; three or more reads as AI.`, fix: tells.findings[0].fix });
    const cs = copyStats(code);
    if (cs.heads >= 5 && cs.medianWords <= 2 && cs.sentenceShare === 0 && cs.subheadShare < 0.6)
        add({ rule: "short-heads", severity: "info", message: `Section heads are all short labels (median ${cs.medianWords} words, no full sentences). Real homepages: median 4 words, ~39% full sentences.`, fix: "Keep labels for utility sections (Menu, FAQ, Visit); write argument sections (what, why, proof) as full sentences that name the brand or a number." });
    const fakeNames = text.match(/\b(?:John Doe|Jane Doe|Jane Smith|John Smith|Acme(?: Inc| Corp)?|Company Name|Your Company)\b/g);
    if (fakeNames)
        add({ rule: "fake-names", severity: "warning", message: `Placeholder names: ${[...new Set(fakeNames)].join(", ")}.`, fix: "Use realistic, specific names or the user's real testimonials." });
    if (/via\.placeholder\.com|placehold\.co|placekitten|picsum\.photos/i.test(code))
        add({ rule: "placeholder-images", severity: "info", message: "Placeholder image services used.", fix: "Use real product images, or styled frames with [REPLACE] labels that fit the direction." });
    if (/★★★★★|⭐⭐⭐⭐⭐/.test(code))
        add({ rule: "star-wall", severity: "info", message: "5-star rating rows read as fake social proof.", fix: "Use one specific, attributed quote." });
    // Visible placeholders in display type (headlines) wreck the design; keep [REPLACE] in comments or small text.
    const placeholderHeading = [...code.matchAll(/<h([1-3])\b[^>]*>([\s\S]{0,400}?)<\/h\1>/gi)].find((m) => /\[REPLACE/i.test(m[2].replace(/<!--[\s\S]*?-->/g, "")));
    if (placeholderHeading)
        add({ rule: "placeholder-in-display", severity: "warning", message: "A visible [REPLACE …] sits in a headline, where it dominates the design.", fix: "Write a believable placeholder in the headline and mark it with an HTML comment <!-- [REPLACE] … -->.", evidence: placeholderHeading[0].slice(0, 60) });
    // The #1 AI headline tell: ONE word in a different style (serif italic / colour / highlight) inside a headline.
    // Measured: 0 of 30 professional Webflow templates do this. Whole-line spans (two-tone lines) are fine.
    const styledWord = /<(em|i|mark)\b[^>]*>([^<]{1,40})<\/\1>|<span\b[^>]*(?:class|style)\s*=\s*["'][^"']*(?:italic|serif|accent|highlight|emph|script)[^"']*["'][^>]*>([^<]{1,40})<\/span>/i;
    const accentWordHeads = [...code.matchAll(/<h([1-3])\b[^>]*>([\s\S]{0,500}?)<\/h\1>/gi)].filter((m) => {
        const inner = m[2].replace(/<!--[\s\S]*?-->/g, "");
        const hit = inner.match(styledWord);
        if (!hit)
            return false;
        const word = (hit[2] ?? hit[3] ?? "").trim();
        const rest = inner.replace(hit[0], " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
        // Line-level emphasis is what professionals do: the styled part is a whole line (its own <br>-separated line
        // or a block span), or the headline is a two/three-word name split into tones (NOOR HEIGHTS).
        const lines = inner.split(/<br\s*\/?>/i).map((l) => l.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
        const wholeLine = lines.length > 1 && lines.some((l) => l === word);
        const block = /display\s*:\s*block|\b(?:line|block|row)\b/i.test(hit[0].slice(0, hit[0].indexOf(">")));
        // A name split into two tones: 2–3 capitalised words, the styled one only recoloured (not italic/serif/script).
        const all = `${rest} ${word}`.split(/\s+/);
        const nameSplit = all.length <= 3 && all.every((w) => /^[A-Z0-9]/.test(w)) && !/<(?:em|i)\b|italic|serif|script/i.test(hit[0].slice(0, hit[0].indexOf(">") + 1));
        if (wholeLine || block || nameSplit)
            return false;
        return word.split(/\s+/).length <= 3 && rest.length > 0;
    });
    if (accentWordHeads.length)
        add({ rule: "accent-word-headline", severity: accentWordHeads.length >= 3 ? "error" : "warning", message: `${accentWordHeads.length} headline(s) style one word differently (italic/serif/colour). This is the #1 AI-generated tell — 0 of 30 professional templates do it.`, fix: "Emphasise a WHOLE line or clause (muted second line, split alignment, size jump), or attach an object (number, image, index). See the spec's Type system → Emphasis.", evidence: accentWordHeads[0][0].slice(0, 80) });
    // Letter-spaced tiny-caps eyebrows over every section (rare in professional templates).
    const trackedCaps = count(code, /letter-spacing\s*:\s*0?\.(?:1[2-9]|[2-9]\d?)\d*em[^}]{0,200}text-transform\s*:\s*uppercase|text-transform\s*:\s*uppercase[^}]{0,200}letter-spacing\s*:\s*0?\.(?:1[2-9]|[2-9]\d?)\d*em|\buppercase\b[^"']{0,80}\btracking-(?:widest|\[0\.(?:1[5-9]|[2-9])\d*em\])/g);
    const eyebrowUses = count(code, /class\s*=\s*["'][^"']*\b(?:eyebrow|kicker|overline|pre-?title|section-label)\b/gi);
    if (trackedCaps >= 1 && eyebrowUses >= 4)
        add({ rule: "tracked-caps-eyebrows", severity: "info", message: `${eyebrowUses} letter-spaced tiny-caps eyebrows. Professional templates label sections with mono, brackets, numbers, rules or chips instead.`, fix: "Use the spec's Section labels system." });
    // Emoji: Emoji_Presentation (pictures), not text symbols like ™ © ↗.
    const headingWithEmoji = [...code.matchAll(/<h([1-4])\b[^>]*>([\s\S]{0,600}?)<\/h\1>/gi)].find((m) => /\p{Emoji_Presentation}/u.test(m[2].replace(/<[^>]*>/g, "")));
    if (headingWithEmoji)
        add({ rule: "emoji-heading", severity: "warning", message: "Emoji in a heading.", fix: "Remove; use type, an SVG icon, or the direction's graphic language.", evidence: headingWithEmoji[0].slice(0, 60) });
    // Emoji used as an icon: alone in an element, OR leading a short label/chip ("☕ Chai Rs 180").
    const emojiIcons = count(code, /<(?:div|span|i)\b[^>]*>\s*\p{Emoji_Presentation}\s*<\/(?:div|span|i)>/gu) +
        count(code, /<(?:span|li|a|button|div|p)\b[^>]*>\s*\p{Emoji_Presentation}\uFE0F?\s+[^<]{1,40}/gu);
    if (emojiIcons >= 1)
        add({ rule: "emoji-icons", severity: "warning", message: `${emojiIcons} emoji used as icons.`, fix: "Use a consistent SVG icon set (Lucide, Phosphor) or no icons." });
    // --- Layout ---
    const classAttrs = code.match(/\bclass(?:Name)?\s*=\s*(?:"[^"]*"|'[^']*'|\{`[^`]*`\})/g) ?? [];
    // Three equal columns are only the AI tell when they hold feature/service cards. Photo walls (counter-scrolling
    // columns, galleries), pricing collections the spec prescribes, stats rows, footnote lists and footers are not that.
    const NOT_CARDS = /drift|gallery|photo|image|img|masonry|price|pricing|plan|tier|collection|package|stats?\b|stat-|metric|nums?\b|numbers|figures?\b|kpis?\b|counts?\b|facts?\b|docs?\b|documents?|files?\b|reports?\b|accounts\b|footer|credits?|logo|calendar|month|slots?\b|times?\b|hours|days?\b|dates?\b|week|schedule|\bdl\b|\bdt\b|\bdd\b|definition|quick|actions?\b|toolbar|dock|notes?\b|footnotes?|refs?\b|references|sources?\b|citations?/i;
    // One grid counts once: the same selector set again inside a media query (or repeated for a breakpoint) is the
    // same grid, not a second card row.
    const cssThree = new Set([...code.matchAll(/([^{}]{0,200})\{[^{}]*grid-template-columns\s*:\s*repeat\(\s*3\s*,/g)].map((m) => m[1].replace(/@media[^{]*$/, "").trim()).filter((sel) => !NOT_CARDS.test(sel))).size;
    const threeCols = classAttrs.filter((c) => /(?:^|[\s"'`:])(?:\w+:)?grid-cols-3\b/.test(c) && !NOT_CARDS.test(c)).length + cssThree;
    const iconCircles = classAttrs.filter((c) => /\brounded-full\b/.test(c) && /\bbg-[a-z]+-(?:50|100)\b/.test(c)).length;
    if (threeCols >= 2 || (threeCols >= 1 && iconCircles >= 2))
        add({ rule: "three-card-grid", severity: "warning", message: "The classic 3-identical-cards feature grid (often with icons in coloured circles).", fix: "Show features as real product moments: alternating rows, a bento with unequal tiles, a numbered list, or one deep-dive." });
    // Generic hero: the first <h1> sits in a CENTRED block followed by two buttons/links side by side.
    // Linear scan (no backtracking regex), bounded windows.
    const h1 = code.search(/<h1\b/i);
    if (h1 >= 0) {
        const before = code.slice(Math.max(0, h1 - 1500), h1);
        const open = before.lastIndexOf("<section") >= 0 ? before.slice(before.lastIndexOf("<section")) : before.lastIndexOf("<header") >= 0 ? before.slice(before.lastIndexOf("<header")) : before.slice(-400);
        const h1Tag = code.slice(h1, code.indexOf(">", h1) + 1);
        const centred = /\btext-center\b|text-align\s*:\s*center/.test(open.split(">")[0] + h1Tag) || /\btext-center\b/.test(open);
        const after = code.slice(h1, h1 + 2000);
        const actions = (after.match(/<(?:a|button)\b[^>]*(?:\bbtn\b|button|\bcta\b|rounded|px-\d|bg-)/gi) ?? []).length;
        if (centred && actions >= 2)
            add({ rule: "generic-hero", severity: "warning", message: "Centered hero with headline + subtext + two buttons — the default AI hero.", fix: "Use the hero pattern from the spec (get_layout_patterns section:'hero'): one primary action, asymmetric or type-led composition." });
    }
    const softCards = classAttrs.filter((c) => /\brounded-(?:xl|2xl|3xl)\b/.test(c) && /\bshadow-(?:md|lg|xl|2xl)\b/.test(c)).length;
    if (softCards >= 5)
        add({ rule: "card-soup", severity: "warning", message: `${softCards} rounded + shadowed cards. Everything-is-a-card flattens hierarchy.`, fix: "Use the direction's containers: rules, bands, full-bleed sections, plain text blocks." });
    const centered = count(code, /\btext-center\b|text-align:\s*center/g);
    const headings = count(code, /<h[1-3]\b/g);
    if (centered >= 6 && centered >= headings)
        add({ rule: "center-everything", severity: "info", message: `text-center used ${centered}×. Fully centered pages look templated.`, fix: "Left-align most sections; keep centering for one or two moments." });
    // Count the places that blur, not the declarations: a -webkit- prefix beside the standard property, a
    // `backdrop-filter: none` fallback (reduced transparency) and the same rule repeated in a media query are one place.
    const blurRules = new Set();
    for (const m of code.matchAll(/([^{}]{0,200})\{([^{}]*)\}/g))
        if (/(?:^|[;\s])(?:-webkit-)?backdrop-filter\s*:\s*(?!none\b)[^;]*blur/i.test(m[2]))
            blurRules.add(m[1].replace(/@media[^{]*$/, "").trim());
    const blur = blurRules.size + count(code, /(?<![\w-])backdrop-blur(?:-[\w[\].]+)?(?=[\s"'`])/g);
    if (blur > 3)
        add({ rule: "glass-overuse", severity: "info", message: `Glassmorphism used ${blur}×.`, fix: "Keep blur for the nav at most." });
    const scaleHovers = count(code, /hover:scale-1(?:05|10)|:hover[^{]{0,200}\{[^}]{0,400}scale\(1\.0[5-9]/g);
    if (scaleHovers > 3)
        add({ rule: "scale-hover-everywhere", severity: "info", message: `hover:scale on ${scaleHovers} elements.`, fix: "Pick one considered hover behaviour per component type (see spec motion recipes)." });
    // --- Shape, components & type mechanics (calibrated on research/design-md: 82 real sites) ---
    const cssText = (code.match(/<style[\s\S]*?<\/style>/gi) ?? []).map((b) => b.replace(/<\/?style[^>]*>/gi, " ")).join("\n") || (/<[a-z]/i.test(code) ? "" : code);
    const cssRules = [...cssText.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));
    const pxOf = (v) => {
        const vals = [...v.matchAll(/([\d.]+)\s*(px|rem)\b/g)].map((m) => Number(m[1]) * (m[2] === "rem" ? 16 : 1));
        return vals.length ? Math.max(...vals) : null;
    };
    const tapTags = [...tags(code, "button"), ...tags(code, "a")];
    const hiddenField = (t) => /\b(?:hidden|aria-hidden="true"|tabindex="-1")|\b(?:sr-only|visually-hidden|honeypot|hp)\b/i.test(t);
    const smallTw = tapTags.filter((t) => /\b(?:h|size)-(?:6|7|8|9)\b/.test(t) && !/\bmin-h-(?:1[1-9]|touch|\[4\d)/.test(t) && !hiddenField(t)).length;
    // Only rules that size the control itself: `.btn svg` / `button .icon` size an icon inside a 44px button, and a
    // visually hidden honeypot field is never tapped.
    const sizesControl = (sel) => sel.split(",").some((one) => {
        const last = one.trim().split(/\s*[\s>+~]\s*/).pop() ?? "";
        return /^(?:button|\.btn[\w-]*|\.button[\w-]*|\.cta[\w-]*)(?:[.:\[][^\s]*)?$/.test(last) && !/::?(?:before|after)\b/.test(last) && !/hp|honeypot|visually-hidden|sr-only|\bvh\b/i.test(last);
    });
    const smallCss = cssRules.filter((r) => sizesControl(r.sel) && /(?:^|[;\s])height\s*:\s*([\d.]+)px/.test(r.body) && Number(r.body.match(/(?:^|[;\s])height\s*:\s*([\d.]+)px/)[1]) < 40).length;
    if (smallTw + smallCss)
        add({ rule: "small-touch-target", severity: smallTw + smallCss >= 3 ? "warning" : "info", message: `${smallTw + smallCss} button(s)/link(s) sized under 40px tall. Real sites size main buttons 40–48px and keep tap targets at 44px.`, fix: "Use the spec's control heights (h-control-md / --control-md); small and icon buttons keep a 44px hit area (min-h-11 or a ::before overlay)." });
    const TW_WEIGHT = { thin: 100, extralight: 200, light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };
    const headingWeights = new Set();
    for (const n of ["h1", "h2", "h3"])
        for (const t of tags(code, n)) {
            const m = t.match(/\bfont-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)\b/);
            if (m)
                headingWeights.add(TW_WEIGHT[m[1]]);
        }
    // h1/h2 rules count wherever they sit; an h3 counts only as a page-wide rule (a card title inside a listing or a
    // pricing tier is component UI, not a heading level).
    const headingRule = (sel) => sel.split(",").some((one) => { const parts = one.trim().split(/\s*[\s>+~]\s*/); const last = parts.pop() ?? ""; return /^h[12]\b/.test(last) || (/^h3\b/.test(last) && !parts.length); });
    for (const r of cssRules.filter((r) => headingRule(r.sel))) {
        const w = r.body.match(/font-weight\s*:\s*(\d{3}|bold|normal)/);
        if (w)
            headingWeights.add(w[1] === "bold" ? 700 : w[1] === "normal" ? 400 : Number(w[1]));
    }
    if (headingWeights.size >= 3)
        add({ rule: "heading-weight-sprawl", severity: "info", message: `${headingWeights.size} different heading weights (${[...headingWeights].sort().join(", ")}). 55% of real sites use one heading weight and 83% use two or fewer.`, fix: "Use the Type system's h1/h2 weights for every heading; make hierarchy with size, case or colour instead." });
    const radii = new Set();
    for (const c of classAttrs)
        for (const m of c.matchAll(/\brounded(?:-[trblse]{1,2})?(?:-(xs|sm|md|lg|xl|2xl|3xl|4xl|\[[^\]]+\]|[a-z]+))?(?=[\s"'`]|$)/g))
            if (!/^(?:full|none)$/.test(m[1] ?? ""))
                radii.add(`tw:${m[1] ?? "DEFAULT"}`);
    for (const r of cssRules)
        for (const m of r.body.matchAll(/border-radius\s*:\s*([^;]+)/g)) {
            const v = m[1].trim();
            if (/var\(|^0(?:px)?$|50%|9999?px|999px/.test(v))
                continue;
            radii.add(`css:${v}`);
        }
    if (radii.size > 5)
        add({ rule: "radius-sprawl", severity: "info", message: `${radii.size} different corner radii. Real design systems use about 4–5 steps plus a pill, each with a job.`, fix: "Use the spec's radius roles only: --radius-button, --radius-input, --radius-card, --radius-image and the pill." });
    const looseCss = cssRules.filter((r) => {
        if (!/(?:^|[\s,>])(?:h1|\.display|\.hero[\w-]*title)\b/.test(r.sel))
            return false;
        const size = pxOf(r.body.match(/font-size\s*:\s*([^;]+)/)?.[1] ?? "");
        const lhRaw = r.body.match(/line-height\s*:\s*([^;]+)/)?.[1]?.trim();
        if (!size || size < 48 || !lhRaw)
            return false;
        const lh = /px/.test(lhRaw) ? Number.parseFloat(lhRaw) / size : /%/.test(lhRaw) ? Number.parseFloat(lhRaw) / 100 : Number.parseFloat(lhRaw);
        return lh >= 1.3;
    }).length;
    const looseTw = tags(code, "h1").filter((t) => /\btext-(?:[5-9]xl|\[(?:4[89]|[5-9]\d|1\d\d)px\])/.test(t) && /\bleading-(?:snug|normal|relaxed|loose)\b/.test(t)).length;
    if (looseCss + looseTw)
        add({ rule: "loose-display-leading", severity: "info", message: "A 48px+ headline is set at line-height 1.3 or more. Measured on real sites: about 1.1 at 48–63px, 1.05 at 64–79px, 1.0 at 80px+.", fix: "Tighten display line-height to the spec's size curve (leading-none / leading-tight in Tailwind); loosen it only on the mobile size." });
    // --- Motion & a11y ---
    const styles = (code.match(/<style[\s\S]*?<\/style>|style=\{\{[\s\S]*?\}\}|style="[^"]*"/gi) ?? []).join("\n");
    const cssish = /<html|<body|<div|<section/i.test(code) ? styles + "\n" + classAttrs.join("\n") : code; // plain CSS/JS input: scan all
    const animates = /@keyframes|(?:^|[;{\s])transition\s*:|(?:^|[;{\s])animation\s*:|\btransition-(?:all|colors|opacity|transform)\b|\banimate-[a-z]/m.test(cssish) ||
        /framer-motion|from\s+["']motion(?:\/react)?["']|\bgsap\b(?:\.|\s*from)|@keyframes/.test(code);
    if (animates && !/prefers-reduced-motion|motion-reduce|motion-safe|useReducedMotion|reducedMotion/.test(code))
        add({ rule: "no-reduced-motion", severity: "error", message: "Animations without a prefers-reduced-motion fallback.", fix: "Add the global reduced-motion block from the spec (or motion-safe:/motion-reduce: variants / useReducedMotion)." });
    // Motion slop (phase-2 research: award sites reveal 1-3 moments per page; AOS-style fade-up on everything is the AI default).
    if (/\baos(?:\.min)?\.(?:js|css)\b|\bdata-aos\s*=|AOS\.init\(/.test(code))
        add({ rule: "aos-fade-everything", severity: "warning", message: "AOS (unmaintained since 2018) — its uniform fade-up on every block is the signature AI-generated motion.", fix: "Use the spec's motion patterns; for simple reveals use CSS animation-timeline: view() with an IntersectionObserver fallback." });
    const revealMarks = count(code, /\bdata-(?:reveal|aos|animate|scroll-reveal)\b|class\s*=\s*["'][^"']*\b(?:reveal|fade-up|fade-in-up|animate-on-scroll|scroll-reveal)\b/g);
    const sectionCount = count(code, /<section\b/g);
    if (revealMarks >= 8 && sectionCount >= 4 && revealMarks >= sectionCount * 1.5)
        add({ rule: "reveal-everything", severity: "info", message: `${revealMarks} scroll-reveal hooks across ${sectionCount} sections — everything fades up, so nothing stands out.`, fix: "Keep 1–3 deliberate reveal moments (headline, key image, one list); let the rest simply be there." });
    const lift = count(code, /:hover[^{]{0,120}\{[^}]{0,300}translateY\(\s*-\d[^}]{0,300}box-shadow|:hover[^{]{0,120}\{[^}]{0,300}box-shadow[^}]{0,300}translateY\(\s*-\d|hover:-translate-y-\d[^"']{0,120}hover:shadow-|hover:shadow-[^"']{0,120}hover:-translate-y-\d/g);
    if (lift >= 2)
        add({ rule: "card-lift-hover", severity: "info", message: `${lift} hover rules lift + shadow a card. Measured on 30 professional templates: transform hovers are rare; they change something INSIDE a still frame.`, fix: "Zoom the image inside an overflow:hidden frame (1.03–1.1), roll the label, or sweep a fill." });
    if (/transition:\s*all\b|\btransition-all\b/.test(code))
        add({ rule: "transition-all", severity: "warning", message: "`transition: all` animates layout properties and causes jank.", fix: "Transition only transform, opacity, colour." });
    const imgTags = tags(code, "img");
    const noAlt = imgTags.filter((t) => !/\salt\s*=/.test(t)).length;
    if (noAlt)
        add({ rule: "img-alt", severity: "warning", message: `${noAlt} <img> without alt.`, fix: 'Add meaningful alt, or alt="" for decorative images.' });
    // Images without a size make the page jump as they load (Cumulative Layout Shift, a Core Web Vital
    // that PageSpeed scores). Width/height attributes, or an aspect-ratio, let the browser reserve the box.
    const hasAttr = (t, a) => new RegExp(`\\s${a}\\s*=`, "i").test(t);
    const unsized = imgTags.filter((t) => !(hasAttr(t, "width") && hasAttr(t, "height")) && !/\baspect-|aspect-ratio/.test(t)).length;
    if (unsized)
        add({ rule: "img-size", severity: "warning", message: `${unsized} <img> without width and height: the page jumps while images load, which costs Core Web Vitals (CLS) points.`, fix: "Give every <img> width and height attributes with the image's real size (CSS can still resize it), or an aspect-ratio." });
    if (imgTags.length >= 4 && !imgTags.some((t) => /\sloading\s*=\s*["'{]?\s*["']?lazy/i.test(t)))
        add({ rule: "img-lazy", severity: "info", message: `${imgTags.length} images and none lazy-loaded: the browser downloads all of them before the page settles.`, fix: 'Add loading="lazy" decoding="async" to images below the first screen; keep the first visible image eager.' });
    if (/<div\b[^>]*\bonClick=/i.test(code))
        add({ rule: "div-button", severity: "warning", message: "Clickable <div>. Not keyboard accessible.", fix: "Use <button> or <a>." });
    if (/outline:\s*none|outline-none/.test(code) && !/focus-visible/.test(code))
        add({ rule: "no-focus", severity: "warning", message: "Focus outline removed with no focus-visible replacement.", fix: "Add a :focus-visible style using --accent." });
    if (/<html|<body/i.test(code) && !/<main\b/.test(code))
        add({ rule: "no-main", severity: "info", message: "No <main> landmark.", fix: "Wrap the page content in <main>." });
    // Search basics. Only on whole pages (a fragment has no <head> or <body> to judge).
    // Several pages can arrive in one string (a host lints a whole site at once), so each
    // <html>/<!doctype> starts a page and every page is judged on its own.
    // <title> inside an inline <svg> is the icon's name, not the page title, so svg is cut out first.
    const pages = code.split(/(?=<!doctype\b|<html\b)/i).filter((p) => /<head\b|<body\b/i.test(p));
    const of = (n) => (pages.length > 1 ? `${n} of ${pages.length} pages have ` : "The page has ");
    const seo = { lang: 0, title: 0, dupTitle: 0, desc: 0, noH1: 0, manyH1: 0, withHead: 0, withBody: 0 };
    for (const page of pages) {
        const htmlTag = tags(page, "html")[0];
        if (htmlTag && !/\slang\s*=\s*["']?[a-z]{2}/i.test(htmlTag))
            seo.lang++;
        if (/<head\b/i.test(page)) {
            seo.withHead++;
            const titles = page.replace(/<svg\b[\s\S]*?<\/svg>/gi, " ").match(/<title\b[^>]*>([\s\S]*?)<\/title>/gi) ?? [];
            if (!titles.some((t) => t.replace(/<[^>]*>/g, "").trim()))
                seo.title++;
            else if (titles.length > 1)
                seo.dupTitle++;
            const desc = (tags(page, "meta").find((t) => /name\s*=\s*["']?description\b/i.test(t)) ?? "").match(/content\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
            if (!desc || !(desc[1] ?? desc[2] ?? "").trim())
                seo.desc++;
        }
        if (/<body\b/i.test(page)) {
            seo.withBody++;
            const h1s = tags(page, "h1").length;
            if (!h1s)
                seo.noH1++;
            else if (h1s > 1)
                seo.manyH1++;
        }
    }
    if (seo.lang)
        add({ rule: "no-html-lang", severity: "warning", message: `${of(seo.lang)}no lang on <html>. Search engines and screen readers have to guess the page's language.`, fix: 'Add the page language: <html lang="en"> (or the language the copy is written in).' });
    if (seo.title)
        add({ rule: "no-title", severity: "error", message: `${of(seo.title)}no <title> (or an empty one). Search results and browser tabs show the address instead.`, fix: "Add <title>Business name: what it does, where</title> to <head>, about 50-60 characters, different on every page." });
    if (seo.dupTitle)
        add({ rule: "duplicate-title", severity: "warning", message: `${of(seo.dupTitle)}more than one <title>. Browsers and search engines use only one, so the others are ignored or the wrong one is picked.`, fix: "Keep one <title> in each page's <head>." });
    if (seo.desc)
        add({ rule: "no-meta-description", severity: "warning", message: `${of(seo.desc)}no meta description. Search engines make up the snippet under the link from whatever text they find.`, fix: 'Add <meta name="description" content="…"> to <head>: one sentence of about 120-155 characters on what the business does and for whom.' });
    if (seo.noH1)
        add({ rule: "no-h1", severity: "warning", message: `${of(seo.noH1)}no <h1>, so no main heading for search engines and screen readers.`, fix: "Make the hero headline an <h1> (one per page)." });
    if (seo.manyH1)
        add({ rule: "multiple-h1", severity: "info", message: `${of(seo.manyH1)}more than one <h1>. One clear main heading reads better to search engines and screen readers.`, fix: "Keep the hero headline as the only <h1>; make the others <h2>." });
    // Phones. These are the three ways a hero most often breaks on a 375px screen.
    if (/<head\b/i.test(code) && !/<meta[^>]+name\s*=\s*["']?viewport/i.test(code))
        add({ rule: "no-viewport-meta", severity: "error", message: "No viewport meta tag: phones render the page at 980px wide and shrink it, so every size and breakpoint is wrong.", fix: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> to <head>.' });
    const fullVh = count(code, /(?:^|[\s;{:])(?:min-)?height\s*:\s*100vh\b|(?<![\w:-])(?:min-)?h-screen\b/g);
    if (fullVh && !/\b\d+(?:svh|dvh)\b|(?<![\w-])(?:min-)?h-(?:svh|dvh)\b/.test(code))
        add({ rule: "full-height-vh", severity: "warning", message: `${fullVh} element(s) sized to 100vh. On phones 100vh is taller than the visible screen while the browser bar shows, so the bottom of the hero (often its button) is cut off.`, fix: "Use 100svh (Tailwind min-h-svh), keeping 100vh only as a fallback line before it." });
    const h1Rules = cssRules.filter((r) => /(?:^|[\s,>])(?:h1|\.display|\.hero[\w-]*title)\b/.test(r.sel) && /font-size\s*:/.test(r.body));
    const fluid = (v) => /clamp\(|vw|vmin|cqi|min\(|max\(/.test(v);
    const fixedBig = h1Rules.filter((r) => { const v = r.body.match(/font-size\s*:\s*([^;]+)/)[1]; return !fluid(v) && (pxOf(v) ?? 0) >= 64; });
    const relieved = h1Rules.some((r) => { const v = r.body.match(/font-size\s*:\s*([^;]+)/)[1]; return fluid(v) || ((pxOf(v) ?? 99) < 64); });
    const twFixed = tags(code, "h1").filter((t) => /(?<![\w:-])text-(?:[6-9]xl|\[(?:6[4-9]|[7-9]\d|1\d\d)px\])/.test(t) && !/\b(?:sm|md|lg|xl|2xl):text-/.test(t)).length;
    if ((fixedBig.length && !relieved) || twFixed)
        add({ rule: "fixed-display-size", severity: "warning", message: `The display headline has a fixed size of 64px or more${fixedBig.length ? ` (${fixedBig[0].body.match(/font-size\s*:\s*([^;]+)/)[1].trim()})` : ""} with no smaller phone size. At 375px it runs off the screen or breaks mid-word.`, fix: "Use the hero recipe's phone size: a clamp() whose middle value is in vw, or a smaller size under 768px (text-5xl md:text-8xl)." });
    // --- Facts: every number on the page is the client's (only when the brief is passed) ---
    if (brief?.trim()) {
        const made = inventedFacts(code, brief);
        const KIND = { count: "counts", rating: "ratings", percent: "percentages", price: "prices", since: "'since' years", phone: "phone numbers" };
        if (made.length)
            add({ rule: "invented-figure", severity: "error", message: `${made.length} figure(s) on the page that the brief doesn't give (${[...new Set(made.map((m) => KIND[m.kind]))].join(", ")}): ${made.slice(0, 8).map((m) => `"${m.text}"`).join(", ")}${made.length > 8 ? " …" : ""}.`, fix: "Use the client's real figure, or hold the gap with a labelled placeholder marked `data-replace` ('Count to come', 'Rating to come', 'Price on request'). Never invent a number, a rating, a price or a phone number.", evidence: made.slice(0, 8).map((m) => m.text).join(" | ") });
    }
    return { issues };
}
const LINT_NOTE = "This is a lint for known AI-slop patterns, not a quality score: a clean result does NOT mean the page looks designed. Still look at it yourself at 375px and 1440px.";
export function formatAudit(r) {
    if (!r.issues.length)
        return `# Anti-slop lint: no known patterns found\n${LINT_NOTE}`;
    const order = { error: 0, warning: 1, info: 2 };
    const n = (sev) => r.issues.filter((i) => i.severity === sev).length;
    const lines = [...r.issues]
        .sort((a, b) => order[a.severity] - order[b.severity])
        .map((i) => `- **[${i.severity.toUpperCase()}] ${i.rule}** — ${i.message}${i.evidence ? ` (\`${i.evidence}\`)` : ""}\n  Fix: ${i.fix}`);
    return `# Anti-slop lint: ${n("error")} error(s), ${n("warning")} warning(s), ${n("info")} note(s)\nFix the errors and warnings, then lint again. ${LINT_NOTE}\n\n${lines.join("\n")}`;
}
