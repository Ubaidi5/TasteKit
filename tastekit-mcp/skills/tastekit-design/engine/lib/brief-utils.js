// Brief helpers with no dependencies, so the CLI/skills engine can run without zod.
export function motionLevel(brief) {
    const raw = (brief.motion ?? "").toLowerCase().trim();
    if (!raw)
        return "subtle";
    if (/^(?:none|no|static|still|off)\b\W*$/.test(raw) || /\b(?:none|no (?:animation|motion)s?|static|zero motion)\b/.test(raw))
        return "none";
    // Drop negated phrases ("no scroll jacking", "without wow effects") before looking for intent words.
    const m = raw.replace(/\b(?:no|not|without|avoid|never)\s+[\w-]+(?:\s+[\w-]+)?/g, " ");
    if (/\b(?:cinem\w*|wow|scroll[- ]?(?:driven|story|telling)|immersive)\b/.test(m))
        return "cinematic";
    if (/\b(?:expres\w*|playful|lots?|bold|lively|scroll[- ]?animat\w*|scroll[- ]?effects?|animat(?:ed|ions?)|motion[- ]rich|3d(?![- ]?print)|three\.?js|webgl|parallax)\b/.test(m))
        return "expressive";
    return "subtle";
}
export function themeChoice(brief, fallback) {
    const raw = (brief.theme ?? "").toLowerCase();
    const t = raw.replace(/\b(?:no|not|without|avoid|never)\s+(?:a\s+)?(?:dark|light)(?:\s+mode)?/g, (x) => x.replace(/dark|light/g, "_"));
    if (/\b(?:both|toggle|switch|auto|system)\b/.test(t) || (/\bdark\b/.test(t) && /\blight\b/.test(t)))
        return "both";
    if (/\bdark\b/.test(t))
        return "dark";
    if (/\blight\b/.test(t))
        return "light";
    if (/no _/.test(t))
        return raw.includes("dark") ? "light" : "dark";
    return fallback;
}
export function tokenize(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length > 2);
}
/**
 * Prices the brief states ("Rs 1,500 a month", "$29/mo", "PKR 1,450", "1,200 rupees", "free trial"), as written.
 * A stated price is content the page must show: it never gets dropped for want of a pricing section.
 */
export function statedPrices(text) {
    const t = text ?? "";
    const per = String.raw `(?:\s?(?:a|per|\/)\s?(?:month|mo|year|yr|week|session|class|night|person|head|plate|kg))?`;
    const money = new RegExp(String.raw `(?:\b(?:rs\.?|pkr|usd|aed|inr|eur|gbp)\s?|[$£€₹])\d[\d,]*(?:\.\d+)?(?:\s?(?:k|lakh|lac|crore))?${per}|\b\d[\d,]*(?:\.\d+)?\s?(?:rupees|dollars|pounds|euros|pkr|usd)\b${per}`, "gi");
    const out = [...t.matchAll(money)].map((m) => m[0].trim());
    const trial = t.match(/\b(?:free trial|\d+[- ]day trial|try (?:it )?free|freemium|free plan)\b/i)?.[0];
    if (trial)
        out.push(trial);
    return [...new Set(out)];
}
