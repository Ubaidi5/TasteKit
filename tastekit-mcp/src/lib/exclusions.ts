// Structured "don't use when" rules. Every catalog recipe says in prose when it is wrong ("there is no live
// availability", "fewer than 4 data points", "an online product"); the pickers used to read only the prose's
// author's intent through scores, so a recipe could still win against its own rule. The rules a picker can check
// from the brief live here as data: a recipe lists them in `excludeWhen`, the brief's facts are read once, and a
// recipe whose rule holds is out of the running (unless the user asked for it by name).

import { PRODUCT_NICHES, PRODUCT_SHAPE } from "./library-core.js";
import { audienceType, trackRecord, type Brief } from "./brief-utils.js";

export type ExcludeRule =
  /** needs a booking system with live slots (a WhatsApp request is not one) */
  | "no-live-availability"
  /** a chart that needs at least four dated data points */
  | "few-dated-points"
  /** needs premises, an address and opening hours: wrong for an app or an online-only shop */
  | "online-only"
  /** prices are class passes or sessions: wrong for a business that doesn't sell classes */
  | "not-sold-by-class"
  /** carried by photos: wrong when the page will have none (software, or a cause whose people can't be stock) */
  | "no-photos"
  /** needs two or more offices or cities */
  | "single-location"
  /** needs a phone line people should call */
  | "no-phone"
  /** a booking card with times: wrong when bookings are a WhatsApp request and there is no live system */
  | "booked-on-whatsapp"
  /** built on real figures (a stat shelf, a number band): wrong when the brief states none */
  | "no-figures"
  /** built on sourced percentages: wrong when the brief gives none */
  | "no-percentages"
  /** an audited split of where the money goes */
  | "no-spending-split"
  /** built on real faces (an orbit of portraits, a portrait row): wrong when the brief has no photos of the people */
  | "no-faces"
  /** a directory with filters: wrong for a small or family team (it needs about 12 people or more) */
  | "small-team"
  /** company logos and case studies: wrong when the customers are individual people */
  | "consumer-audience"
  /** a texture or effect that costs small-text legibility: wrong on a text-heavy, serious brand */
  | "serious-reading"
  /** a footer directory of links: wrong for a site of fewer than about 15 pages */
  | "few-pages"
  /** points to the next page: wrong for a one-page site */
  | "one-page"
  /** built on a review score with its source and count: wrong when the brief names no reviews */
  | "no-reviews"
  /** a written case study per customer (a result, the facts, a link to the story): wrong when the brief has none */
  | "no-case-studies"
  /** a map of places with a count each: wrong when the brief names no places (one total is not "where") */
  | "no-places"
  /** press coverage shown as covers, mastheads or pull quotes: wrong when the brief names no press */
  | "no-press"
  /** a ledger of awards with year and issuer: wrong when the brief names no awards */
  | "no-awards"
  /** customer logos: wrong when the client says it has none to show */
  | "no-logos"
  /** a letter in the founder's own words: wrong when the brief gives none (it would be a page-sized placeholder) */
  | "no-founder-words";

export const EXCLUDE_WHY: Record<ExcludeRule, string> = {
  "no-live-availability": "the brief has no live availability to check",
  "few-dated-points": "the brief has fewer than four dated figures to plot",
  "online-only": "there are no premises to visit (an online product)",
  "not-sold-by-class": "nothing here is sold by the class or session",
  "no-photos": "this page will have no real photos to carry it",
  "single-location": "the business is in one place",
  "no-phone": "the brief gives no phone number",
  "booked-on-whatsapp": "bookings are a WhatsApp request, with no live booking system",
  "no-figures": "the brief states no real figures (never invent stats)",
  "no-percentages": "the brief gives no sourced percentages",
  "no-spending-split": "the brief has no audited split of the spending",
  "no-faces": "the brief has no real photos of the people (a stock face is worse than none)",
  "small-team": "the team is small (a directory needs about 12 people or more)",
  "consumer-audience": "the customers are individual people, not companies with logos",
  "serious-reading": "the brand is serious and text-heavy (it would cost small-text legibility)",
  "few-pages": "the site has fewer than about 15 pages",
  "one-page": "it is a one-page site",
  "no-reviews": "the brief names no reviews (no score, count or source to cite)",
  "no-case-studies": "the brief has no written case studies to tell or link to",
  "no-places": "the brief names no places with their own figures (a total is not a map)",
  "no-press": "the brief names no press coverage (no covers or mastheads to show)",
  "no-awards": "the brief names no awards",
  "no-founder-words": "the brief has no words from the founder to set as a letter",
  "no-logos": "the client says it has no customer logos to show",
};

/** The one rule for a score, count or rating the brief doesn't give, wherever a section or a hero prints one. */
export const NO_SCORE = "a labelled placeholder ('Rating to come', with `data-replace`), never a number";

export interface BriefFacts {
  liveAvailability: boolean;
  datedPoints: number;
  onlineOnly: boolean;
  soldByClass: boolean;
  photos: boolean;
  locations: number;
  phone: boolean;
  /** the business answers (and takes bookings) on WhatsApp */
  whatsapp: boolean;
  /** track-record figures the brief states (counts, years, money raised; prices excluded) */
  figures: number;
  /** percentages the brief states */
  percentages: number;
  /** the brief has a split of where the money goes (audited accounts, "of every rupee") */
  spendingSplit: boolean;
  /** the brief says real photos of the people exist (customers, patients, the team) */
  faces: boolean;
  /** people on the team, when the brief says ("four partners", "a team of 14") */
  teamSize?: number;
  /** the brief points at a big staff (a directory, branches, 12+ people) */
  manyPeople: boolean;
  /** the customers are individual people (consumers, freelancers, donors), not companies */
  individuals: boolean;
  /** a serious, text-heavy brand (law, finance, health, software) or a serious feel */
  serious: boolean;
  /** pages the site has: what the brief says, else one for a landing page and many for a shop */
  pages: number;
  /** the brief names reviews: a score, a count or where they are (Google, Tripadvisor, Daraz) */
  reviews: boolean;
  /** the brief has written case studies or client stories (with results) */
  cases: boolean;
  /** the brief has real quotes or testimonials to use */
  quotes: boolean;
  /** the brief names places with their own figures: a list of cities, "branches in", "12 districts" */
  places: boolean;
  /** the client gave its own photos (of the place, the work, the people): free photos can't show THIS business */
  ownPhotos: boolean;
  /** the brief gives an email address (or says there is one) */
  email: boolean;
  /** the brief names releases, a changelog or how often the product ships */
  releases: boolean;
  /** the brief names press coverage: a magazine, a newspaper, "featured in" */
  press: boolean;
  /** the brief names awards */
  awards: boolean;
  /** the brief gives the founder's own words (a note, a letter, a first-person quote from them) */
  founderWords: boolean;
  /** the client says it has no customer logos (only said, never assumed: most briefs don't mention logos) */
  noLogos: boolean;
}

/** How many people the brief says there are ("a team of 14", "40 staff", "four partners"), if it says. */
const NUM_WORDS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
export function teamSize(text: string): number | undefined {
  // A customer's quote ("fed 200 people") and a class size ("6 people max") are not the team.
  text = text.replace(/["“][^"”]*["”]/g, " ").replace(/\b\d{1,3}\s*people\s*(?:max(?:imum)?|per|a (?:session|class|group)|each)\b/gi, " ");
  const m = text.match(/\b(\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s*(?:people|staff|employees|doctors|dentists|lawyers|partners|chefs|trainers|coaches|instructors|consultants|agents|architects|designers|engineers|specialists|members of staff|team members|person team|-person team)\b/i) ?? text.match(/\bteam of (\d{1,3}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/i);
  if (!m) return undefined;
  return /^\d+$/.test(m[1]) ? +m[1] : NUM_WORDS[m[1].toLowerCase()];
}
const MANY_PEOPLE = /\b(?:directory|find a (?:doctor|lawyer|agent|specialist)|hospitals?|branches|offices in|across \d+ (?:cities|offices|branches))\b/i;
const FACES = /\b(?:photos? of (?:the |our )?(?:team|staff|doctors?|people|founders?|chefs?|trainers?|partners|us|customers|clients|guests|students|patients|donors|families|members)|(?:team|staff|customer|client|guest|member) photos?|group photo|headshots?|portraits?|photoshoot|photo ?shoot|video testimonials?|real photos|we have photos)\b/i;
const NO_FACES = /\b(?:no (?:team |staff |real )?(?:photos?|headshots?|portraits?|pictures|faces)|without (?:photos?|headshots?|faces)|faceless)\b/i;
const SPLIT = /\b(?:where (?:the|your) (?:money|donations?|gift) goes|(?:of )?every (?:rupee|dollar|pound|euro)|overheads?|spending (?:split|breakdown)|cost breakdown|audited (?:accounts|split|spending)|\d+\s?% (?:(?:goes|go|went) )?(?:to|on|into) (?:programmes|programs|schools|the field|running costs|admin))\b/i;
const INDIVIDUALS = /\b(?:freelancers?|individuals|self-employed|creators|solo (?:workers|founders)|households?|homeowners|parents|students|patients|donors|diners|shoppers|families)\b/i;
const SHOP_NICHES = new Set(["fashion-ecommerce", "beauty-skincare", "jewelry", "furniture-home", "kids-toys"]);
/** Pages the site has: "pages: home, menu, about" or "a 5-page site" when the brief says; a one-page site; else a
 *  shop with a catalogue has many and everything else is the one landing page TasteKit builds. */
function pageCount(text: string, nicheId?: string): number {
  const list = text.match(/\bpages?\s*[:—-]\s*([^.\n;]+)/i);
  if (list) { const n = list[1].split(/,|\/|\band\b|·/).map((x) => x.trim()).filter(Boolean).length; if (n >= 2) return n; }
  const num = text.match(/\b(\d{1,3})\s*(?:-|\s)?pages?\b/i);
  if (num) return +num[1];
  if (/\b(?:one[- ]page|single[- ]page|landing page)\b/i.test(text)) return 1;
  return (nicheId && SHOP_NICHES.has(nicheId)) || /\b(?:online (?:store|shop)|e-?commerce|catalogue|catalog|blog|docs|documentation|multi-?page|full (?:web)?site)\b/i.test(text) ? 20 : 1;
}
const SERIOUS_NICHES = new Set(["law-consulting", "fintech", "health-clinic", "saas", "ai-product", "developer-tool"]);
const SERIOUS_FEEL = /\b(?:serious|clinical|corporate|institutional|trustworthy|sober|formal|authoritative|legal)\b/i;
const PLAYFUL_FEEL = /\b(?:playful|fun|goofy|loud|quirky|cheeky|cinematic|moody)\b/i;

/** Niches whose page has no photos to lean on unless the client has them: software shows its own screens (the
 *  imagery plan budgets it almost no photos), and a cause's people are never stock (a stock photo of other children
 *  captioned as the charity's students is dishonest). Everywhere else free photos of the thing itself can stand in. */
const NO_STOCK = new Set(["saas", "ai-product", "developer-tool", "fintech", "law-consulting", "nonprofit"]);
const PHOTO_WORDS = /\b(?:(?:our|real|own|have|has|with|professional)\s+(?:\w+\s+)?(?:photos?|photography|pictures|images|shots)|photo ?shoot|lookbook|gallery)\b/i;
/** Links to the client's own images: a file that is an image, or a photo host or shared folder. */
export const IMAGE_LINK = /https?:\/\/\S+?\.(?:jpe?g|png|webp|avif|gif)\b|https?:\/\/(?:images\.unsplash\.com|images\.pexels\.com|res\.cloudinary\.com|i\.imgur\.com|drive\.google\.com|photos\.app\.goo\.gl|photos\.google\.com|(?:www\.)?dropbox\.com|we\.tl)\/\S+/i;
/** A "Photos:" line that hands them over ("Photos. Ours, use as they are", "Photos: attached", "photos: https://…"). */
const PHOTO_LABEL = /\b(?:photos?|pictures|images)(?:\s+(?:and|&)\s+\w+)?\s*\**\s*[:.–—-]\s*\**\s*(?:ours|attached|below|here|see (?:the )?(?:link|folder|drive)|in (?:the )?(?:link|folder|drive)|https?:)/i;
const NO_PHOTOS = /\b(?:no (?:photos?|pictures|images|photography)(?: yet)?|without (?:photos?|pictures|images)|don'?t have (?:any )?(?:photos?|pictures)|(?:photos?|pictures|images)(?:\s+(?:and|&)\s+\w+)?\s*\**\s*[:.–—-]\s*\**\s*(?:none|no\b|not yet))/i;
/** The client handed over photos of its own: said so, gave a "Photos:" line, or linked image files. */
export function clientPhotos(text: string): boolean {
  return (PHOTO_WORDS.test(text) || PHOTO_LABEL.test(text) || IMAGE_LINK.test(text)) && !NO_PHOTOS.test(text.replace(IMAGE_LINK, " "));
}
const LIVE = /\b(?:live availability|check availability|real[- ]time availability|availability calendar|booking (?:system|engine|calendar|widget)|book online|online booking|reserve online|instant booking|opentable|resy|calendly|cal\.com|booking\.com|airbnb calendar)\b/i;
const CLASSES = /\b(?:class(?:es)?|sessions?|lessons?|drop-?ins?|passes|class packs?|batches|cohorts?)\b/i;
const CLASS_NICHES = new Set(["fitness-gym", "edtech"]);
const ONLINE_ONLY = /\b(?:online[- ]only|no (?:shop|store|office|premises)|fully online|remote[- ]first|100% online)\b/i;
const PREMISES = /\b(?:visit us|walk[- ]?in|our (?:shop|store|office|clinic|branch|showroom|studio)|opening hours|open (?:daily|from)|address|located (?:at|in))\b/i;
const MANY_PLACES = /\b(?:branches|outlets|(?:two|three|four|five|six|\d+)\s+(?:offices|branches|locations|cities|outlets|stores|shops|clinics|campuses)|offices in \w+ (?:and|&) \w+|locations in)\b/i;
const REVIEWS = /\b(?:reviews?|rated|ratings?|\d(?:\.\d)?\s?(?:stars?|★)|google rating|tripadvisor|trustpilot|yelp|daraz|app store rating|play store rating)\b/i;
const CASES = /\b(?:case stud(?:y|ies)|client stories|customer stories|success stories|stories from (?:our )?(?:clients|customers)|results for|clients? (?:like|include)|worked with)\b/i;
/** The client says it has none: "Testimonials: none", "no customer logos or reviews yet". */
const NO_REVIEWS = /\bno (?:\w+ )?(?:\w+ )?(?:or |and )?(?:reviews?|testimonials?|quotes)(?: yet)?\b|\b(?:reviews?|testimonials?)\s*\**\s*[:.–—-]\s*\**\s*(?:none|not yet|no\b)/i;
const NO_CASES = /\bno (?:\w+ )?(?:case stud(?:y|ies)|client stories|portfolio)(?: yet)?\b|\bcase stud(?:y|ies)\s*\**\s*[:.–—-]\s*\**\s*(?:none|not yet)|\b(?:clients?'?s?|their) (?:matters|cases|work) (?:are|is|stay) (?:private|confidential)\b/i;
/** Sections the client says it can't fill ("Testimonials: none", "no case studies"): left out, never sampled. */
export function saidNone(b: Brief): Array<{ slot: string; why: string }> {
  const text = [b.product, b.content].filter(Boolean).join(" ");
  const out: Array<{ slot: string; why: string }> = [];
  if (NO_REVIEWS.test(text)) out.push({ slot: "testimonials", why: "the client has no reviews or testimonials to quote; add it back when there are real ones" });
  if (NO_CASES.test(text)) out.push({ slot: "case-study", why: "the client has no case studies it can show; add it back when there is one" });
  return out;
}
const NO_LOGOS = /\bno (?:\w+ )?(?:customer |client )?logos\b|\blogos\s*\**\s*[:.–—-]\s*\**\s*(?:none|not yet)/i;
const QUOTES = /\b(?:testimonials?|quotes? from|reviews?|what (?:our )?(?:clients|customers|guests|parents|students|patients|donors|members|diners|buyers|users) (?:say|said|tell us|told us)|kind words|feedback from)\b|["“][^"”]{20,}["”]\s*\**\s*[—–-]{1,2}\s*\**\s*[A-Z]/i;
const PRESS = /\b(?:featured in|as seen in|press (?:coverage|mentions?|features?)|in the press|written up in|wrote about us|magazine|newspaper|interviewed (?:in|by)|dawn|express tribune|the news|vogue|forbes|techcrunch|bbc|cnn)\b/i;
const AWARDS = /\b(?:awards?|award-winning|winner of|won (?:the|a|best)|shortlisted|finalist)\b/i;
const FOUNDER_WORDS = /\b(?:founder'?s? (?:letter|note|words)|letter from|note from (?:the )?(?:founder|owner)|in (?:my|her|his|their) own words|i started|i founded|i opened)\b|["“][^"”]{30,}["”]\s*\**\s*[—–-]{1,2}\s*\**\s*[A-Z][^,\n]{0,40},?\s*(?:the )?(?:founder|owner|co-founder)/i;
const NUM = "(?:\\d+|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)";
const PLACES = new RegExp(`\\b(?:${NUM}\\s+(?:cities|towns|districts|provinces|regions|countries|branches|outlets|locations|campuses|offices)|(?:branches|outlets|offices|locations|campuses|clinics|schools|stores|shops) (?:in|across) [A-Z][a-z]+(?:,\\s*[A-Z][a-z]+)*,?\\s+(?:and|&)\\s+[A-Z][a-z]+|nationwide|chain of|across ${NUM} (?:cities|districts|provinces|countries))\\b`);
const EMAIL = /\b[\w.+-]+@[\w-]+\.\w|\be-?mail\b/i;
const RELEASES = /\b(?:changelog|release notes?|releases?|ships? (?:weekly|monthly|every)|new version|v\d+\.\d+)\b/i;
const PHONE = /(?:\+?\d[\d\s-]{8,}\d)|\b(?:call us|call now|phone|tel(?:ephone)?|landline|helpline|hotline|uan|whatsapp)\b/i;

export function briefFacts(b: Brief, nicheId?: string): BriefFacts {
  const text = [b.product, b.goal, b.content, b.references, b.pageType].filter(Boolean).join(" ");
  const years = new Set((text.match(/\b(?:19|20)\d{2}\b/g) ?? []).map(Number));
  const product = !!nicheId && PRODUCT_NICHES.has(nicheId) && PRODUCT_SHAPE.test(text);
  const size = teamSize([text, b.team].filter(Boolean).join(" "));
  const aud = audienceType(b);
  return {
    liveAvailability: LIVE.test(text),
    datedPoints: years.size,
    onlineOnly: ONLINE_ONLY.test(text) || (product && !PREMISES.test(text)),
    soldByClass: (!!nicheId && CLASS_NICHES.has(nicheId)) || CLASSES.test(text),
    photos: clientPhotos(text) || !nicheId || !NO_STOCK.has(nicheId),
    locations: MANY_PLACES.test(text) ? 2 : 1,
    phone: PHONE.test(text),
    whatsapp: /\bwhats ?app\b/i.test(text),
    figures: trackRecord([b.product, b.goal, b.content, b.stats].filter(Boolean).join(" ")).length,
    percentages: (text.match(/\b\d[\d.]*\s?(?:%|percent)/gi) ?? []).length,
    spendingSplit: SPLIT.test(text),
    faces: FACES.test(text) && !NO_FACES.test(text),
    teamSize: size,
    manyPeople: MANY_PEOPLE.test(text) || (size ?? 0) >= 12,
    individuals: aud !== "b2b" && (aud === "consumer" || INDIVIDUALS.test([b.product, b.audience].filter(Boolean).join(" "))),
    pages: pageCount(text, nicheId),
    serious: (!!nicheId && SERIOUS_NICHES.has(nicheId) && !PLAYFUL_FEEL.test(b.vibe ?? "")) || SERIOUS_FEEL.test(b.vibe ?? ""),
    reviews: REVIEWS.test(text) && !NO_REVIEWS.test(text),
    cases: CASES.test(text),
    quotes: QUOTES.test(text) && !NO_REVIEWS.test(text),
    places: PLACES.test(text) || MANY_PLACES.test(text),
    ownPhotos: clientPhotos(text),
    email: EMAIL.test([b.product, b.goal, b.content, b.nav].filter(Boolean).join(" ")),
    releases: RELEASES.test(text),
    press: PRESS.test(text),
    awards: AWARDS.test(text),
    founderWords: FOUNDER_WORDS.test(text),
    noLogos: NO_LOGOS.test(text),
  };
}

/** The first rule of a recipe that holds for this brief (the recipe is then out), or undefined. */
export function excludedBy(rules: ExcludeRule[] | undefined, f: BriefFacts): ExcludeRule | undefined {
  return (rules ?? []).find((r) =>
    r === "no-live-availability" ? !f.liveAvailability
    : r === "few-dated-points" ? f.datedPoints < 4
    : r === "online-only" ? f.onlineOnly
    : r === "not-sold-by-class" ? !f.soldByClass
    : r === "no-photos" ? !f.photos
    : r === "single-location" ? f.locations < 2
    : r === "no-phone" ? !f.phone
    : r === "booked-on-whatsapp" ? f.whatsapp && !f.liveAvailability
    : r === "no-figures" ? f.figures === 0
    : r === "no-percentages" ? f.percentages === 0
    : r === "no-spending-split" ? !f.spendingSplit
    : r === "no-faces" ? !f.faces
    : r === "small-team" ? !f.manyPeople
    : r === "consumer-audience" ? f.individuals
    : r === "serious-reading" ? f.serious
    : r === "few-pages" ? f.pages < 15
    : r === "one-page" ? f.pages <= 1
    : r === "no-reviews" ? !f.reviews
    : r === "no-case-studies" ? !f.cases
    : r === "no-places" ? !f.places
    : r === "no-press" ? !f.press
    : r === "no-awards" ? !f.awards
    : r === "no-founder-words" ? !f.founderWords
    : r === "no-logos" ? f.noLogos
    : false);
}

/** Take recipes whose own rules hold out of a picker's scored list (asked recipes are picked before this runs). */
export function enforceExclusions<T extends { score: number }>(scored: T[], rulesOf: (x: T) => ExcludeRule[] | undefined, f: BriefFacts): T[] {
  const kept = scored.map((x) => (excludedBy(rulesOf(x), f) ? { ...x, score: -Infinity } : x));
  // Never leave a picker with nothing: if every recipe is ruled out, the scores stand.
  return kept.some((x) => x.score > -Infinity) ? kept : scored;
}

/**
 * A recipe built around content the brief doesn't give (a score section with no score, a case story with no case
 * study) is redrawn rather than excluded: it keeps its weight in the draw, so a brief that never lands on it picks
 * exactly as before, and a brief that does land on it draws again from the recipes the brief can fill.
 */
export function redrawn<T>(chosen: T, pool: Array<{ item: T; score: number }>, rulesOf: (x: T) => ExcludeRule[] | undefined, f: BriefFacts, draw: (items: Array<{ item: T; score: number }>) => T | undefined): T {
  if (!excludedBy(rulesOf(chosen), f)) return chosen;
  return draw(pool.filter((x) => !excludedBy(rulesOf(x.item), f))) ?? chosen;
}

/**
 * Rules for recipes that live outside the catalogs (layout patterns from the research library, motion patterns, the
 * type system's emphasis devices): the same structured "don't use when", keyed by id, read by the same facts.
 */
export const PATTERN_EXCLUDE: Record<string, ExcludeRule[]> = {
  // layout patterns
  "proof-customer-story-links": ["consumer-audience"],
  "proof-stat-row-four": ["no-figures"],
  "proof-customer-metric-list": ["no-figures"],
  "proof-press-pull-quotes-logos": ["no-press", "no-logos"],
  "proof-partner-count-logo-grid": ["no-logos", "no-figures"],
  "proof-logo-strip": ["no-logos"],
  "test-logo-quotes-with-claim": ["no-logos"],
  "stats-count-with-logos": ["no-logos"],
  "hero-logo-carousel-over-graphic": ["no-logos"],
  "proof-tearsheet-cover-row": ["no-press"],
  "proof-awards-ledger-year-issuer": ["no-awards"],
  "proof-guest-rating-breakdown": ["no-reviews"],
  "proof-clients-publications-wordlist": ["no-press"],
  // motion patterns
  "film-grain-static": ["serious-reading"],
  // emphasis devices (type system)
  "inline-image": ["serious-reading"],
};

/** The rule that keeps one of those ids off this page, if any. */
export function patternExcluded(id: string, f: BriefFacts): ExcludeRule | undefined {
  return excludedBy(PATTERN_EXCLUDE[id], f);
}
