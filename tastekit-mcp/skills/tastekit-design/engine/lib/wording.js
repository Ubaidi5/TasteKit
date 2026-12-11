// Niche-aware wording for recipes written from one kind of business. The hero, nav and layout catalogs were studied
// mostly from restaurants and charities, so some recipe copy says "Reserve a table", "date, guests" or "[GIVE NOW]";
// on a fragrance shop, an estate agency or a law firm those words are wrong. The spec rewrites them into the page's
// own action, and adds the cautions a niche's rules or a missing detail call for.
/** Niches whose own action is reserving a table. */
const TABLE_NICHES = new Set(["restaurant", "coffee-cafe"]);
const ACTIONS = {
    "hotel-travel": "Check dates",
    "real-estate": "Book a viewing",
    "health-clinic": "Book an appointment",
    "fitness-gym": "Book a class",
    "law-consulting": "Book a consultation",
    nonprofit: "Donate",
    wedding: "Check your date",
    "event-conference": "Get tickets",
    saas: "Start free",
    "ai-product": "Try it",
    "developer-tool": "Get started",
    fintech: "Open an account",
    edtech: "Start learning",
    automotive: "Book a test drive",
};
/** The page's one action, in two or three words, for button labels in recipes that assume another niche's. */
export function pageAction(nicheId, brief) {
    const t = [brief.product, brief.goal].filter(Boolean).join(" ");
    if (/\b(?:book|reserve) a table\b/i.test(t))
        return "Reserve a table";
    if (/\bbook a (?:call|consultation|viewing|visit|sitting|class|session|demo|test drive)\b/i.test(t))
        return (t.match(/\bbook a (?:call|consultation|viewing|visit|sitting|class|session|demo|test drive)\b/i)[0]).replace(/^./, (c) => c.toUpperCase());
    if (/\bfree trial\b/i.test(t))
        return "Start free trial";
    if (/\b(?:order|buy) (?:online|on whatsapp|now)\b|\bwhatsapp\b/i.test(t) && !TABLE_NICHES.has(nicheId ?? ""))
        return /whatsapp/i.test(t) ? "Order on WhatsApp" : "Order";
    if (/\bdonat\w*|\bzakat\b/i.test(t))
        return "Donate";
    if (nicheId && ACTIONS[nicheId])
        return ACTIONS[nicheId];
    if (nicheId && TABLE_NICHES.has(nicheId))
        return "Reserve a table";
    if (/\b(?:shop|store|order|buy)\b/i.test(t) || ["beauty-skincare", "fashion-ecommerce", "jewelry", "furniture-home", "kids-toys"].includes(nicheId ?? ""))
        return "Order";
    return "Get in touch";
}
/** Rewrite another niche's booking words into this page's action (restaurants and cafés keep theirs). */
export function localize(text, nicheId, brief) {
    const action = pageAction(nicheId, brief);
    let t = text.replace(/\[\s*Main action\s*\]/g, `[ ${action} ]`);
    if (TABLE_NICHES.has(nicheId ?? "") || action === "Reserve a table")
        return t;
    const estate = nicheId === "real-estate";
    t = t
        .replace(/Reserve a table/g, action)
        .replace(/\[\s*Reserve\s*\]/g, `[ ${action} ]`)
        .replace(/\bReserve\b(?! a\b)/g, action)
        .replace(/\ba (?=(?:Order|Open|Ask|Enquire|Email)\b)/g, "an ");
    // A hotel's bar really is dates and guests; everyone else's is not.
    if (nicheId === "hotel-travel")
        return t;
    t = t
        .replace(/ \(lights on in windows, a lit table\)/g, " (lights on in the windows)")
        .replace(/booking bar \(date, guests, button\)/g, estate ? "search bar (buy or rent, area, type, budget, then the button)" : "action bar (the one or two choices this visitor makes, then the button)")
        .replace(/\(date, guests, time open in a sheet from the button\)/g, estate ? "(buy or rent, area, budget open in a sheet from the button)" : "(the choices open in a sheet from the button)")
        .replace(/\[date\]\[guests\]\[Check ->\]/g, estate ? "[buy/rent][area][budget][Search ->]" : `[choice][choice][${action} ->]`)
        .replace(/Booking bar with its three fields/g, estate ? "Search bar with its fields" : "The action bar with its fields")
        .replace(/A three-field booking bar/g, estate ? "A four-field search bar" : "A multi-field bar")
        .replace(/\bbooking bar\b/g, estate ? "search bar" : "action bar");
    return t;
}
/** Cautions the niche's rules or a missing detail call for, as spec lines. */
export function nicheCautions(nicheId, brief) {
    const t = [brief.product, brief.content, brief.goal].filter(Boolean).join(" ");
    const out = [];
    const phone = /(?:\+?\d[\d\s-]{8,}\d)|\b(?:call us|call now|phone|tel(?:ephone)?|landline|helpline|hotline|uan|whatsapp)\b/i.test(t);
    if (!phone)
        out.push("No phone number in the brief: where this playbook says \"with phone\" or a recipe adds a `tel:` link, use the booking or contact action instead and ask the client for a number. Never invent one.");
    if (nicheId === "law-consulting")
        out.push("Advertising rules: lawyers' advertising is regulated (in Pakistan the bar councils' canons of professional conduct restrict advocates' advertising and soliciting; elsewhere bar and solicitor regulators limit testimonials and past-result claims). Treat client quotes and case results as samples for the firm to clear, add \"Past results do not guarantee future outcomes\", and keep \"General information, not legal advice\" near the footer.");
    if (nicheId === "health-clinic")
        out.push("Medical claims and patient stories need the patient's written consent and must not promise outcomes.");
    if (nicheId === "nonprofit")
        out.push("Ratings and seals: only real ones from bodies that rate this organisation in its own country (a registration number, an audited-accounts link); no US charity ratings for a non-US cause.");
    return out;
}
/** The niche research is mostly US sites: their charity seals and tax ids are not the brand's unless it is in the US. */
export function localSeals(text, nicheId, brief) {
    if (nicheId !== "nonprofit")
        return text;
    const t = [brief.product, brief.content, brief.audience, brief.goal].filter(Boolean).join(" ");
    if (/\b(?:usa|u\.s\.a?\.?|united states|america|american|501\(c\)|ein)\b|\$\s?\d/i.test(t))
        return text;
    return text
        .replace(/\((?:Charity Navigator|CharityWatch|Charity Watch|Candid|GuideStar|BBB|The Life You Can Save)(?:,\s*(?:Charity Navigator|CharityWatch|Charity Watch|Candid|GuideStar|BBB|The Life You Can Save))*\)/g, "(only real ones: the bodies that register or rate charities where it works)")
        .replace(/\bEIN\s*\/\s*registered charity number\b/g, "registered charity number")
        .replace(/\bEIN\s*\/\s*charity number\b/g, "charity registration number")
        .replace(/\bthe EIN\/charity number\b/g, "the registration number");
}
