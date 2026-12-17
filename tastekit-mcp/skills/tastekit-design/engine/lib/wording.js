// Niche-aware wording for recipes written from one kind of business. The hero, nav and layout catalogs were studied
// mostly from restaurants and charities, so some recipe copy says "Reserve a table", "date, guests" or "[GIVE NOW]";
// on a fragrance shop, an estate agency or a law firm those words are wrong. The spec rewrites them into the page's
// own action, and adds the cautions a niche's rules or a missing detail call for.
import { COUNTER_SHOP } from "./brief-utils.js";
/** Niches whose own action is reserving a table. */
const TABLE_NICHES = new Set(["restaurant", "coffee-cafe"]);
/** A table niche, unless the brief is a counter shop (a bakery under "restaurant" has no table to book). */
const tables = (nicheId, brief) => TABLE_NICHES.has(nicheId ?? "") && !COUNTER_SHOP.test(brief.product ?? "");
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
    if (/\b(?:order|buy) (?:online|on whatsapp|now)\b|\bwhatsapp\b/i.test(t) && !tables(nicheId, brief))
        return /whatsapp/i.test(t) ? "Order on WhatsApp" : "Order";
    if (/\border ahead\b/i.test(t))
        return "Order ahead";
    if (/\bdonat\w*|\bzakat\b/i.test(t))
        return "Donate";
    if (nicheId && ACTIONS[nicheId])
        return ACTIONS[nicheId];
    if (tables(nicheId, brief))
        return "Reserve a table";
    if (/\b(?:shop|store|order|buy)\b/i.test(t) || ["beauty-skincare", "fashion-ecommerce", "jewelry", "furniture-home", "kids-toys"].includes(nicheId ?? ""))
        return "Order";
    return "Get in touch";
}
/** Rewrite another niche's booking words into this page's action (restaurants and cafés keep theirs). */
export function localize(text, nicheId, brief) {
    const action = pageAction(nicheId, brief);
    let t = text.replace(/\[\s*Main action\s*\]/g, `[ ${action} ]`);
    if (tables(nicheId, brief) || action === "Reserve a table")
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
        .replace(/\(date, guests, time open in a sheet from the button\)/g, estate ? "(buy or rent, area and budget open in a sheet from a separate round search button beside it: one button never both books and searches)" : "(the choices open in a sheet from the button)")
        .replace(/\[date\]\[guests\]\[Check ->\]/g, estate ? "[buy/rent][area][budget][Search ->]" : `[choice][choice][${action} ->]`)
        .replace(/Booking bar with its three fields/g, estate ? "Search bar with its fields" : "The action bar with its fields")
        .replace(/A three-field booking bar/g, estate ? "A four-field search bar" : "A multi-field bar")
        .replace(/\bbooking bar\b/g, estate ? "search bar" : "action bar");
    return t;
}
/** The groups a team-by-role section shows, and the credential it asks for, per niche (the recipe was studied on clinics). */
const TEAM_ROLES = {
    "real-estate": ["Sales by area, Rentals, Files and transfers", "the real agency registration and dealer licences, where they exist"],
    "law-consulting": ["Partners, Associates, Clerks", "the real bar enrolments and qualifications"],
    nonprofit: ["Teachers, Field staff, Donor care", "the real roles and qualifications"],
    "fitness-gym": ["Trainers, Coaches, Front desk", "the real certifications"],
    edtech: ["Teachers, Mentors, Support", "the real qualifications"],
    restaurant: ["Kitchen, Floor, Front of house", "each person's role and years in the trade"],
    "coffee-cafe": ["Roasters, Baristas, Front of house", "each person's role and years in the trade"],
};
/** A team recipe written from a clinic (dentists, registration numbers, 'Book an appointment') speaks this niche. */
export function localTeam(text, nicheId, brief) {
    if (nicheId === "health-clinic")
        return text;
    const [roles, cred] = TEAM_ROLES[nicheId ?? ""] ?? ["the groups the visitor meets", "the real qualifications (registration numbers only where the profession has them)"];
    const t = text.replace(/\(Dentists, Hygienists, Front desk\)/g, `(${roles})`).replace(/\bthe real qualifications and registration numbers\b/g, cred);
    return /`care-team-by-role`/.test(t) ? t.replace(/(\*\*Phone \([^)]*\):\*\* [^\n]*?)\.(?=\n)/, `$1 → a 48px '${pageAction(nicheId, brief)}' button after the last group.`) : t;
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
const PHONE_IN = /(?:\+?\d[\d\s-]{8,}\d)|\b(?:call us|call now|phone|tel(?:ephone)?|landline|helpline|hotline|uan|whatsapp)\b/i;
const EMAIL_IN = /\b[\w.+-]+@[\w-]+\.\w|\be-?mail\b/i;
const SOCIAL_IN = /\b(?:instagram|insta|facebook|tiktok|youtube|linkedin|twitter|x\.com|threads|pinterest|social)\b|@\w{3,}/i;
const REVIEWS_IN = /\b(?:reviews?|rated|ratings?|stars?|★|google rating|tripadvisor|trustpilot)\b/i;
// The client's answers (`content`) hold whole sentences about the business ("reminders go by email"), so from them
// only a real number, address or handle counts.
const PHONE_GIVEN = /\+?\d[\d\s-]{8,}\d/;
const EMAIL_GIVEN = /\b[\w.+-]+@[\w-]+\.\w/;
const SOCIAL_GIVEN = /(?<![\w.])@[a-z][\w.]{2,}|\b(?:instagram|facebook|tiktok|youtube|linkedin|twitter|x)\.com\/\w/i;
/** The email a footer shows when the brief gives none: plain text, never a mailto: link to an address that isn't real. */
export const EMAIL_PLACEHOLDER = "`[REPLACE] hello@your-domain` (plain text with `data-replace`, not a mailto: link until the client gives the real address)";
/** A footer that shows an email as contact (not a newsletter's email field). */
export const showsEmail = (t) => /\be-?mail\b/i.test(t.replace(/\be-?mail (?:field|input|signup|sign-up)\b|\bemail(?= field)/gi, " "));
/** Footer groups for a scene footer when the business is not a travel company. */
const FOOTER_GROUPS = {
    "real-estate": "About, Buy, Rent, Contact",
    restaurant: "About, Menu, Visit, Contact",
    wedding: "About, Packages, Gallery, Contact",
};
/** Footer recipes were studied from travel sites and practices with a phone line; rewrite what this brief does not have. */
export function localFooter(text, nicheId, brief) {
    const said = [brief.product, brief.goal, brief.nav].filter(Boolean).join(" ");
    const given = brief.content ?? "";
    const phone = PHONE_IN.test(said) || PHONE_GIVEN.test(given);
    const hasEmail = EMAIL_IN.test(said) || EMAIL_GIVEN.test(given);
    const social = SOCIAL_IN.test(said) || SOCIAL_GIVEN.test(given);
    const notes = [];
    let t = text;
    if (nicheId !== "hotel-travel") {
        t = t
            .replace(/the kind of traveller/g, "who it is for")
            .replace(/\(About, Experiences, Destinations, Support\)/g, `(${FOOTER_GROUPS[nicheId ?? ""] ?? "About, what it offers, Visit or Contact, Support"})`);
    }
    if (!REVIEWS_IN.test(said)) {
        const before = t;
        t = t
            .replace(/,? and a small star rating with a review count\./g, ".")
            .replace(/Star rating with a real review count under the button/g, "Under the button, one real figure from the brief in place of a star rating")
            .replace(/(\d\)) rating (?=\d\))/g, "$1 one real figure from the brief (no rating) ");
        if (t !== before)
            notes.push("No reviews in the brief, so no star rating: one real figure from the brief, or nothing.");
    }
    if (!phone) {
        const action = pageAction(nicheId, brief);
        const email = hasEmail;
        const big = email ? `the main action ('${action}') and the email` : `the main action ('${action}')`;
        const before = t;
        t = t
            .replace(/\b(?:the )?[Pp]hone and email in large type\b/g, `${big} in large type`)
            .replace(/\b[Pp]hone and email at (\d+)/g, (_m, n) => `${big.replace(/^the/, "The")} at ${n}`)
            .replace(/phone and email large/g, `${big} large`)
            .replace(/phone and email, large/g, `${big}, large`)
            .replace(/Phone and email as tel:\/mailto: links/g, email ? "The action as a button and the email as a mailto: link" : "The action as a button");
        if (t !== before)
            notes.push("No phone in the brief: the big contact slot carries the main action; never invent a number.");
    }
    if (!hasEmail) {
        const action = pageAction(nicheId, brief);
        // A footer whose headline IS the email: with no email the biggest line would be a placeholder, so the headline
        // becomes the main action and the email waits in the small row.
        if (/\bThe email address itself\b/.test(t)) {
            t = t
                .replace(/\bThe email address itself\b/g, `The main action ('${action}') in the email's place and size`)
                .replace(/\bthe contact email in the display face\b/g, "the main action in the display face")
                .replace(/\bthe email, broken at the @ onto two lines\b/g, "the action, one link")
                .replace(/The whole email is one mailto: link; on phones it breaks after the @ \([^)]*\) so it never overflows\./g, "The action line is one link that wraps between words, never overflowing.");
            notes.push(`No email in the brief, so the headline is the main action, not a placeholder: '${action}' at the email's size, one link (the phone's full-width button is '${action}' too); the email waits in the small row as ${EMAIL_PLACEHOLDER}.`);
        }
        else if (showsEmail(t))
            notes.push(`No email in the brief: wherever this footer shows the email, set ${EMAIL_PLACEHOLDER}; never invent one.`);
    }
    if (!social) {
        const before = t;
        t = t
            .replace(/\b(?:\d(?:–\d)?|three|four) (?:small |round |round outline )?social (?:icons|links)(?: as words)?(?: in soft tinted squares)?|\b(?:round )?social (?:icons|links)(?: as words)?|\bsocials?(?: as words)?\b/gi, "own channels")
            .replace(/\bFollow us\b/g, "Reach us")
            .replace(/\bExplore, Social\b/g, "Explore, Contact");
        if (t !== before)
            notes.push("No social accounts in the brief: 'own channels' are the ones it names (WhatsApp, phone, email) or nothing; never icons for accounts that may not exist.");
    }
    return notes.length ? `${t}\n- **For this brief:** ${notes.join(" ")}` : t;
}
