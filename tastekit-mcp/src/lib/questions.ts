// Ask the client first. A page built on a one-line brief is mostly placeholders, and two builders fill the same
// placeholders the same way. Before deciding the look, TasteKit lists the facts this page needs and the brief lacks,
// so the builder asks once (one message, at most six questions) and builds on the answers.

import { statedPrices, type Brief } from "./brief-utils.js";
import { briefFacts, saidNone } from "./exclusions.js";

export interface ClientQuestion {
  /** what the answer is: name, photos, prices, contact, place, reviews, figures, team, work */
  key: string;
  ask: string;
  /** what the page does with the answer, and what it does without one */
  why: string;
}

const MAX = 6;
/** Niches that sell software: screenshots, plans and a sign-up link, not photos, menus and a phone number. */
const SOFTWARE = new Set(["saas", "ai-product", "developer-tool", "fintech"]);
/** Niches whose past work is confidential: no client cases to ask for. */
const CONFIDENTIAL = new Set(["law-consulting", "health-clinic", "fintech"]);
const PLACE_NAMES = /^(?:Lahore|Karachi|Islamabad|Rawalpindi|Peshawar|Quetta|Multan|Faisalabad|Hyderabad|Sialkot|Pakistan|Dubai|Abu Dhabi|Sharjah|London|DHA|Gulberg|Clifton)$/;
const ADDRESS = /\b(?:address|located (?:at|in)|road|street|block [a-z0-9]|phase \d|sector [a-z]-?\d|plot \d|shop (?:no\.?|#)\s?\d|floor|plaza|mall|market)\b/i;
const HOURS = /\b(?:opening hours|open (?:daily|from|till|until|\d)|\d{1,2}\s?(?:am|pm)|\d{1,2}:\d{2}|closed on|24\/7|hours)\b/i;
const CHANNEL = /\bwhats ?app\b|\be-?mail\b|[\w.+-]+@[\w-]+\.\w|\+?\d[\d\s-]{8,}\d|\b(?:call us|phone|instagram|facebook page)\b/i;
/** The answers name people with a role: "Coaches: Usman Tariq (head coach)", "started by Amna Riaz", "Dr. Sana Mirza". */
const ROLE = /\b(?:team|coach(?:es)?|trainers?|staff|partners?|founders?|founded by|started by|run by|owners?|chefs?|doctors?|dr\.?|barrister|advocate|mr\.?|ms\.?|mrs\.?)(?![\w])/gi;
function namesPeople(text: string): boolean {
  for (const m of text.matchAll(ROLE)) if (/^[^.\n]{0,40}?\b[A-Z][a-z]+ [A-Z][a-z]+/.test(text.slice((m.index ?? 0) + m[0].length))) return true;
  return false;
}
const OFFER_LIST = /\b(?:menu|price list|rates?|packages?|plans?|memberships?|fees?|tiers?|services? (?:include|are)|we (?:sell|offer|make|bake|serve))\b[^.]*\d/i;

/** True when the brief already names the business ("Attar House, …", "website for Chai Khana", "called Noor"). */
export function namesTheBusiness(request: string, brand?: string): boolean {
  if (brand?.trim()) return true;
  if (/\b(?:called|named)\s+\S/i.test(request) || /["“][^"”]{2,40}["”]/.test(request)) return true;
  const lead = request.match(/^\s*([A-Z][\w'&.-]*(?:\s+[A-Z][\w'&.-]*){0,3})\s*(?:,|:|–|—|-\s)/)?.[1];
  if (lead && !PLACE_NAMES.test(lead) && !/^(?:A|An|The|Website|Site|Landing|Page|Portfolio)$/.test(lead)) return true;
  const after = request.match(/\b(?:for|by|at)\s+([A-Z][\w'&.-]*(?:\s+[A-Z][\w'&.-]*){0,3})/)?.[1];
  return !!after && !after.split(/\s+/).every((w) => PLACE_NAMES.test(w));
}

/** The questions to put to the client before building, most useful first, at most six. */
export function clientQuestions(b: Brief, slots: string[], nicheId?: string, request = b.product ?? ""): ClientQuestion[] {
  const text = [b.product, b.content, b.references, b.contact, b.stats, b.team].filter(Boolean).join(" ");
  const f = briefFacts(b, nicheId);
  const has = (s: string) => slots.includes(s);
  const app = SOFTWARE.has(nicheId ?? "");
  const out: ClientQuestion[] = [];
  if (!namesTheBusiness(request, b.brand)) out.push({ key: "name", ask: "What is the business called, and is there a logo?", why: "the logo, the page title and the copy use it; without it the page says `[Business name]`" });
  if (app && !/\b(?:screenshots?|screen recording|demo video|product video)\b/i.test(text)) out.push({ key: "photos", ask: "Can you share screenshots of the product (or a short screen recording)?", why: "the hero and the feature sections show the real screens; without them the page draws labelled mock screens" });
  else if (!app && !f.ownPhotos) out.push({ key: "photos", ask: "Do you have photos: the place, the products, the people? Send them or a link (Google Drive, Instagram).", why: "the hero and the gallery are built round real photos; without them the page uses free stand-ins, each marked for replacing" });
  if ((has("pricing") || has("menu-list") || has("product-grid") || has("product-detail")) && !statedPrices(text).length && !OFFER_LIST.test(text))
    out.push({ key: "prices", ask: app ? "What are the plans and prices? Is there a free plan or a trial?" : "What do you sell, and at what prices? A menu, plans, packages or a price list is perfect.", why: "the menu, pricing or products section shows the real items; without them every price is a placeholder" });
  if (app && !/https?:\/\/|\b(?:sign[- ]?up link|app store|play store|book a demo|demo link)\b/i.test(text)) out.push({ key: "contact", ask: "Where should the main button go: a sign-up link, a demo booking or an app store page? And a support email?", why: "every 'Start' button points there; without it the buttons wait for a link" });
  else if (!app && !CHANNEL.test(text)) out.push({ key: "contact", ask: "How should people reach you: WhatsApp, phone, email or a booking link?", why: "the main button and the contact section go to it; without one they wait for a link and no number is invented" });
  const visit = !f.onlineOnly && ["restaurant", "coffee-cafe", "fitness-gym", "health-clinic", "beauty-skincare", "furniture-home", "jewelry", "hotel-travel"].includes(nicheId ?? "");
  if (visit && (!ADDRESS.test(text) || !HOURS.test(text))) out.push({ key: "place", ask: "Where are you, and what are your opening hours?", why: "the visit block, the map link and the footer show them; people who come by look for them first" });
  const noReviews = saidNone(b).some((n) => n.slot === "testimonials");
  if ((has("testimonials") || has("proof")) && !f.reviews && !f.quotes && !noReviews)
    out.push({ key: "reviews", ask: "Any real reviews or customer words? Paste two or three with first names, or say where they are posted (Google, Instagram).", why: "the proof section quotes them; without them it shows a labelled sample and no star rating" });
  if (has("stats") && f.figures === 0) out.push({ key: "figures", ask: "Any real numbers worth showing: years open, customers served, orders a month?", why: "the numbers band uses them; without them it is left out or labelled, never invented" });
  if (has("team") && !f.teamSize && !f.faces && !namesPeople(text)) out.push({ key: "team", ask: "Who is on the team? Names, roles and a photo each, if you have them.", why: "the team section introduces them; without them it shows roles only" });
  if ((has("work-index") || has("case-study") || has("gallery")) && !f.cases && !f.ownPhotos && !CONFIDENTIAL.has(nicheId ?? ""))
    out.push({ key: "work", ask: "Which past projects or orders can we show? A name, a photo and one line on each.", why: "the work section is built from them; without them it shows marked samples" });
  return out.slice(0, MAX);
}

/** The block that opens decide_design's answer, or "" when the brief already holds every fact the page needs. */
export function questionsBlock(qs: ClientQuestion[]): string {
  if (!qs.length) return "";
  return [
    "## Ask the client first",
    "This page needs facts the brief doesn't give. **Before building, ask the user these in ONE message** (numbered, short, in their language), then call `decide_design` again with the request plus their answers in `content` (and the name in `brand`). If they say \"you decide\" or don't know, build now with the spec as it stands: every gap is a marked placeholder, never an invented fact.",
    "",
    ...qs.map((q, i) => `${i + 1}. ${q.ask} _(${q.why})_`),
  ].join("\n");
}
