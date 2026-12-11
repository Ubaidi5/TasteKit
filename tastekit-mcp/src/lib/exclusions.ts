// Structured "don't use when" rules. Every catalog recipe says in prose when it is wrong ("there is no live
// availability", "fewer than 4 data points", "an online product"); the pickers used to read only the prose's
// author's intent through scores, so a recipe could still win against its own rule. The rules a picker can check
// from the brief live here as data: a recipe lists them in `excludeWhen`, the brief's facts are read once, and a
// recipe whose rule holds is out of the running (unless the user asked for it by name).

import { PRODUCT_NICHES, PRODUCT_SHAPE } from "./library-core.js";
import { type Brief } from "./brief-utils.js";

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
  | "no-phone";

export const EXCLUDE_WHY: Record<ExcludeRule, string> = {
  "no-live-availability": "the brief has no live availability to check",
  "few-dated-points": "the brief has fewer than four dated figures to plot",
  "online-only": "there are no premises to visit (an online product)",
  "not-sold-by-class": "nothing here is sold by the class or session",
  "no-photos": "this page will have no real photos to carry it",
  "single-location": "the business is in one place",
  "no-phone": "the brief gives no phone number",
};

export interface BriefFacts {
  liveAvailability: boolean;
  datedPoints: number;
  onlineOnly: boolean;
  soldByClass: boolean;
  photos: boolean;
  locations: number;
  phone: boolean;
}

/** Niches whose page has no photos to lean on unless the client has them: software shows its own screens (the
 *  imagery plan budgets it almost no photos), and a cause's people are never stock (a stock photo of other children
 *  captioned as the charity's students is dishonest). Everywhere else free photos of the thing itself can stand in. */
const NO_STOCK = new Set(["saas", "ai-product", "developer-tool", "fintech", "law-consulting", "nonprofit"]);
const PHOTO_WORDS = /\b(?:(?:our|real|own|have|has|with|professional)\s+(?:\w+\s+)?(?:photos?|photography|pictures|images|shots)|photo ?shoot|lookbook|gallery)\b/i;
const LIVE = /\b(?:live availability|check availability|real[- ]time availability|availability calendar|booking (?:system|engine|calendar|widget)|book online|online booking|reserve online|instant booking|opentable|resy|calendly|cal\.com|booking\.com|airbnb calendar)\b/i;
const CLASSES = /\b(?:class(?:es)?|sessions?|lessons?|drop-?ins?|passes|class packs?|batches|cohorts?)\b/i;
const CLASS_NICHES = new Set(["fitness-gym", "edtech"]);
const ONLINE_ONLY = /\b(?:online[- ]only|no (?:shop|store|office|premises)|fully online|remote[- ]first|100% online)\b/i;
const PREMISES = /\b(?:visit us|walk[- ]?in|our (?:shop|store|office|clinic|branch|showroom|studio)|opening hours|open (?:daily|from)|address|located (?:at|in))\b/i;
const MANY_PLACES = /\b(?:branches|outlets|(?:two|three|four|five|six|\d+)\s+(?:offices|branches|locations|cities|outlets|stores|shops|clinics|campuses)|offices in \w+ (?:and|&) \w+|locations in)\b/i;
const PHONE = /(?:\+?\d[\d\s-]{8,}\d)|\b(?:call us|call now|phone|tel(?:ephone)?|landline|helpline|hotline|uan|whatsapp)\b/i;

export function briefFacts(b: Brief, nicheId?: string): BriefFacts {
  const text = [b.product, b.goal, b.content, b.references, b.pageType].filter(Boolean).join(" ");
  const years = new Set((text.match(/\b(?:19|20)\d{2}\b/g) ?? []).map(Number));
  const product = !!nicheId && PRODUCT_NICHES.has(nicheId) && PRODUCT_SHAPE.test(text);
  return {
    liveAvailability: LIVE.test(text),
    datedPoints: years.size,
    onlineOnly: ONLINE_ONLY.test(text) || (product && !PREMISES.test(text)),
    soldByClass: (!!nicheId && CLASS_NICHES.has(nicheId)) || CLASSES.test(text),
    photos: PHOTO_WORDS.test(text) || !nicheId || !NO_STOCK.has(nicheId),
    locations: MANY_PLACES.test(text) ? 2 : 1,
    phone: PHONE.test(text),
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
    : false);
}

/** Take recipes whose own rules hold out of a picker's scored list (asked recipes are picked before this runs). */
export function enforceExclusions<T extends { score: number }>(scored: T[], rulesOf: (x: T) => ExcludeRule[] | undefined, f: BriefFacts): T[] {
  const kept = scored.map((x) => (excludedBy(rulesOf(x), f) ? { ...x, score: -Infinity } : x));
  // Never leave a picker with nothing: if every recipe is ruled out, the scores stand.
  return kept.some((x) => x.score > -Infinity) ? kept : scored;
}
