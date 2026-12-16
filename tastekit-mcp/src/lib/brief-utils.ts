// Brief helpers with no dependencies, so the CLI/skills engine can run without zod.

export interface Brief {
  product: string;
  audience?: string;
  goal?: string;
  pageType?: string;
  vibe: string;
  references?: string;
  theme?: string;
  motion?: string;
  brand?: string;
  content?: string;
  stack?: string;
  /** optional visual style: glassmorphism, bento grid, neubrutalism… or none */
  style?: string;
  /** niche id, pinned by decide_design so later layers never re-guess it from the audience text */
  niche?: string;
  /** a hero recipe or family from the hero catalog (id or name) */
  hero?: string;
  /** a footer recipe or family from the footer catalog (id or name) */
  footer?: string;
  /** a features recipe or family from the features catalog (id or name) */
  features?: string;
  /** a testimonials recipe or family from the testimonials catalog (id or name) */
  testimonials?: string;
  /** a how-it-works recipe or family from the process catalog (id or name) */
  process?: string;
  /** a pricing recipe or family from the pricing catalog (id or name) */
  pricing?: string;
  /** a stats recipe or family from the stats catalog (id or name) */
  stats?: string;
  /** an FAQ recipe or family from the FAQ catalog (id or name) */
  faq?: string;
  /** a nav (header) recipe or family from the nav catalog (id or name) */
  nav?: string;
  /** a team (about, meet the team) recipe or family from the team catalog (id or name) */
  team?: string;
  /** a work (portfolio, gallery, case studies, listings, collection, dishes, before and after) recipe or family from the work catalog (id or name) */
  work?: string;
  /** a contact (contact us, book, reserve, enquire, visit us, RSVP, donate) recipe or family from the contact catalog (id or name) */
  contact?: string;
  /** a motion story (scroll-driven product story) recipe or family from the stories catalog (id or name), or "none" */
  story?: string;
  /** a background (the surface sections sit on) from the backgrounds catalog (id, family or name), or "none" */
  background?: string;
}

export type MotionLevel = "none" | "subtle" | "expressive" | "cinematic";

/** A bakery, sweet shop or dessert bar: filed under "restaurant" but sells over the counter and to order, with no table to book. */
export const COUNTER_SHOP = /\b(?:bak(?:ery|eries|er|e shop)|cakes?|patisseri?e?s?|pastr(?:y|ies)|mithai|sweets? shop|desserts?|donuts?|doughnuts?|cookies)\b/i;

export function motionLevel(brief: Brief): MotionLevel {
  const raw = (brief.motion ?? "").toLowerCase().trim();
  if (!raw) return "subtle";
  if (/^(?:none|no|static|still|off)\b\W*$/.test(raw) || /\b(?:none|no (?:animation|motion)s?|static|zero motion)\b/.test(raw)) return "none";
  // Drop negated phrases ("no scroll jacking", "without wow effects") before looking for intent words.
  const m = raw.replace(/\b(?:no|not|without|avoid|never)\s+[\w-]+(?:\s+[\w-]+)?/g, " ");
  if (/\b(?:cinem\w*|wow|scroll[- ]?(?:driven|story|telling)|immersive)\b/.test(m)) return "cinematic";
  if (/\b(?:expres\w*|playful|lots?|bold|lively|scroll[- ]?animat\w*|scroll[- ]?effects?|animat(?:ed|ions?)|motion[- ]rich|3d(?![- ]?print)|three\.?js|webgl|parallax)\b/.test(m)) return "expressive";
  return "subtle";
}

export function themeChoice(brief: Brief, fallback: "light" | "dark"): "light" | "dark" | "both" {
  const raw = (brief.theme ?? "").toLowerCase();
  const t = raw.replace(/\b(?:no|not|without|avoid|never)\s+(?:a\s+)?(?:dark|light)(?:\s+mode)?/g, (x) => x.replace(/dark|light/g, "_"));
  if (/\b(?:both|toggle|switch|auto|system)\b/.test(t) || (/\bdark\b/.test(t) && /\blight\b/.test(t))) return "both";
  if (/\bdark\b/.test(t)) return "dark";
  if (/\blight\b/.test(t)) return "light";
  if (/no _/.test(t)) return raw.includes("dark") ? "light" : "dark";
  return fallback;
}

export function tokenize(text: string): string[] {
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
export function statedPrices(text: string): string[] {
  const t = text ?? "";
  const per = String.raw`(?:\s?(?:a|per|\/)\s?(?:month|mo|year|yr|week|session|class|night|person|head|plate|kg))?`;
  const money = new RegExp(String.raw`(?:\b(?:rs\.?|pkr|usd|aed|inr|eur|gbp)\s?|[$£€₹])\d[\d,]*(?:\.\d+)?(?:\s?(?:k|lakh|lac|crore))?${per}|\b\d[\d,]*(?:\.\d+)?\s?(?:rupees|dollars|pounds|euros|pkr|usd)\b${per}`, "gi");
  const out = [...t.matchAll(money)].map((m) => m[0].trim());
  const trial = t.match(/\b(?:free trial|\d+[- ]day trial|try (?:it )?free|freemium|free plan)\b/i)?.[0];
  if (trial) out.push(trial);
  return [...new Set(out)];
}

/** Figures a brief can state: years in business, counts with their unit, money, percentages. */
export const FIGURE_WORDS = /(?:\b(?:since|founded in|established in|est\.?) (?:18|19|20)\d\d\b|(?:rs\.?|pkr|usd|\$|£|€)\s?\d[\d,.]*\s?(?:k|m|bn|million|billion|crore|lakh)?|\b\d[\d,.]*\s?(?:\+\s?)?(?:%|percent|k\b|m\b|bn\b|million|billion|crore|lakh|years?|yrs|decades?|clients?|customers?|patients?|members?|students?|graduates?|homes?|houses|properties|projects?|buildings?|offices?|branches|clinics?|locations?|stores?|shops?|outlets?|cities|countries|meals?|children|kids|girls|boys|families|trees|users?|downloads?|installs?|reviews?|ratings?|cases?|classes|lessons|courses|sessions|weddings?|couples?|events?|attendees|speakers?|cars?|vehicles?|rides?|orders?|transactions?|transfers?|ms\b|minutes?|hours?|days?|awards?|doctors?|teachers?|coaches|volunteers?|donors?|tonnes?|tons?|litres?|km\b))/gi;

/** How many figures the brief states ("12,000 patients since 2009" is two). */
export function briefFigures(text: string): string[] {
  return [...new Set((text.match(FIGURE_WORDS) ?? []).map((x) => x.trim().toLowerCase()))];
}

/** Figures that are a track record: no prices ("Rs 1,500 a month" is a price, not a stat) and no short durations
 *  ("2 days", "30 minutes"), unless the money was raised, saved or paid out. */
export function trackRecord(text: string): string[] {
  const prices = /\b(?:raised|donated|saved|disbursed|funded|paid out|turnover|revenue|gmv)\b/i.test(text) ? [] : statedPrices(text).map((p) => p.toLowerCase());
  return briefFigures(text).filter((f) => !/^(?:[1-9]|1[0-2])\s?(?:days?|hours?|minutes?)$/.test(f) && !prices.some((p) => p.startsWith(f.replace(/[,.\s]+$/, ""))));
}

/** Who the page is for: businesses/teams (B2B) or individual people (consumer). */
export function audienceType(brief?: Brief): "b2b" | "consumer" | "unknown" {
  const t = [brief?.audience, brief?.product, brief?.goal].filter(Boolean).join(" ").toLowerCase();
  if (/\b(?:b2b|teams?|companies|company|enterprises?|businesses|startups?|developers?|engineers?|agencies|hr|finance teams?|ops|procurement|sales teams?|smbs?|founders)\b/.test(t)) return "b2b";
  if (/\b(?:people|aged|\d{2}\s*[-–]\s*\d{2}|young|students?|women|men|parents|families|kids|couples|gen ?z|millennials|locals|customers|members|fans|shoppers|first[- ]time|beginners|individuals)\b/.test(t)) return "consumer";
  return "unknown";
}
