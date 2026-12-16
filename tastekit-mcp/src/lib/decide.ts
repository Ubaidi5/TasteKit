// The creative director. Users shouldn't have to brainstorm a design: from one line
// ("a site for my bakery in Lahore") TasteKit decides audience, goal, page type, feel,
// motion and direction from its niche research, seeded per brand so two bakeries differ.
// Anything the user did say always wins; every decision comes with its reason.

import { DIRECTIONS, getDirection, type Direction } from "../data/directions.js";
import { composeDNA, type DesignDNA } from "./compose.js";
import { COUNTER_SHOP, type Brief } from "./brief-utils.js";
import { detectNiche, resolveNiche, type Niche } from "./library.js";
import { recommend } from "./recommend.js";
import { rng, seedFrom } from "./seed.js";
import { vibeWordsIn } from "./taste.js";

type Level = "subtle" | "expressive" | "cinematic";
interface Call {
  /** 2–3 distinct feels that suit the niche; one is chosen per brand */
  vibes: string[];
  motion: Level;
  goal: string;
  /** The niche's usual offer, used only when the brief names an offer itself ("free trial", "first class free"). */
  offer?: string;
  pageType: string;
}

// Researched defaults per niche: where a visitor's trust comes from (calm vs show), and what the page must make them do.
// Motion goes one step past the niche's "typical" level only where awards-level sites in the niche do (portfolios, travel, food, fashion).
const CALLS: Record<string, Call> = {
  "coffee-cafe": { vibes: ["warm, crafted, playful", "calm, minimal, warm", "bold, retro, friendly"], motion: "expressive", goal: "Visit the café or order beans online", pageType: "Landing page" },
  restaurant: { vibes: ["warm, bold, playful", "moody, cinematic, elegant", "earthy, heritage, warm"], motion: "expressive", goal: "Book a table or see the menu", pageType: "Landing page" },
  "hotel-travel": { vibes: ["adventurous, cinematic, calm", "calm, luxurious, editorial", "warm, earthy, story"], motion: "cinematic", goal: "Check dates and book", pageType: "Full marketing site" },
  wedding: { vibes: ["warm, timeless, elegant", "editorial, calm, romantic", "playful, handmade, warm"], motion: "expressive", goal: "Send an enquiry with the wedding date", pageType: "Landing page" },
  "event-conference": { vibes: ["bold, energetic, futuristic", "editorial, confident, bold", "playful, loud, retro"], motion: "expressive", goal: "Buy a ticket", pageType: "Event / launch page" },
  "fashion-ecommerce": { vibes: ["editorial, minimal, confident", "bold, raw, gen-z", "calm, luxurious, timeless"], motion: "expressive", goal: "Shop the collection", pageType: "E-commerce / product page" },
  "beauty-skincare": { vibes: ["calm, clean, premium", "playful, soft, friendly", "earthy, natural, warm"], motion: "subtle", goal: "Add a product to bag", pageType: "E-commerce / product page" },
  jewelry: { vibes: ["calm, luxurious, timeless", "moody, cinematic, elegant", "editorial, minimal, modern"], motion: "expressive", goal: "Shop or book a consultation", pageType: "E-commerce / product page" },
  "furniture-home": { vibes: ["calm, crafted, editorial", "warm, earthy, minimal", "modern, precise, calm"], motion: "expressive", goal: "Shop the pieces", pageType: "E-commerce / product page" },
  "kids-toys": { vibes: ["playful, warm, friendly", "handmade, cute, bold", "calm, soft, natural"], motion: "expressive", goal: "Shop by age", pageType: "E-commerce / product page" },
  saas: { vibes: ["confident, clean, precise", "friendly, modern, bold", "calm, technical, minimal"], motion: "expressive", goal: "Sign up", offer: "Start a free trial", pageType: "Landing page" },
  "ai-product": { vibes: ["precise, minimal, confident", "futuristic, calm, technical", "editorial, serious, clean"], motion: "expressive", goal: "Try it now", pageType: "Landing page" },
  "developer-tool": { vibes: ["technical, precise, minimal", "bold, raw, technical", "retro, technical, playful"], motion: "subtle", goal: "Install it or get an API key", pageType: "Landing page" },
  fintech: { vibes: ["trustworthy, calm, modern", "confident, precise, clean", "friendly, bold, modern"], motion: "subtle", goal: "Open an account", pageType: "Landing page" },
  automotive: { vibes: ["cinematic, bold, precise", "calm, luxurious, modern", "sporty, energetic, bold"], motion: "cinematic", goal: "Book a test drive", pageType: "Landing page" },
  "health-clinic": { vibes: ["calm, warm, trustworthy", "clean, friendly, modern", "soft, calm, natural"], motion: "subtle", goal: "Book an appointment", pageType: "Landing page" },
  "fitness-gym": { vibes: ["bold, energetic, raw", "confident, sporty, modern", "calm, minimal, premium"], motion: "expressive", goal: "Book a first class", offer: "Claim a free first class", pageType: "Landing page" },
  "real-estate": { vibes: ["calm, luxurious, editorial", "modern, precise, confident", "warm, local, friendly"], motion: "expressive", goal: "Book a viewing", pageType: "Full marketing site" },
  "law-consulting": { vibes: ["serious, calm, precise", "editorial, confident, timeless", "modern, clean, trustworthy"], motion: "subtle", goal: "Book a consultation", offer: "Book a free consultation", pageType: "Landing page" },
  nonprofit: { vibes: ["human, warm, editorial", "bold, urgent, confident", "handmade, warm, playful"], motion: "subtle", goal: "Donate", pageType: "Landing page" },
  edtech: { vibes: ["friendly, playful, clear", "confident, modern, warm", "editorial, calm, clean"], motion: "expressive", goal: "Start learning", offer: "Start learning free", pageType: "Landing page" },
  "architecture-studio": { vibes: ["minimal, precise, calm", "editorial, confident, modern", "warm, crafted, calm"], motion: "expressive", goal: "Send a project enquiry", pageType: "Portfolio" },
  "photographer-portfolio": { vibes: ["cinematic, moody, editorial", "calm, minimal, timeless", "bold, editorial, confident"], motion: "cinematic", goal: "Book a shoot", pageType: "Portfolio" },
  "designer-portfolio": { vibes: ["editorial, confident, creative", "playful, bold, quirky", "minimal, precise, calm"], motion: "cinematic", goal: "Be impressed by the work (portfolio)", pageType: "Portfolio" },
  "creative-agency": { vibes: ["bold, confident, playful", "editorial, cinematic, confident", "quirky, loud, artsy"], motion: "cinematic", goal: "Start a project conversation", pageType: "Full marketing site" },
  "music-artist": { vibes: ["moody, cinematic, bold", "playful, retro, loud", "raw, gritty, energetic"], motion: "cinematic", goal: "Stream the new release", pageType: "Landing page" },
};
const FALLBACK: Call = { vibes: ["confident, clean, warm", "bold, modern, playful", "calm, editorial, precise"], motion: "expressive", goal: "Get in touch", pageType: "Landing page" };

export interface Decision {
  field: keyof Brief | "direction";
  value: string;
  why: string;
  /** true when it came from the user's own words */
  given: boolean;
}

export interface Decided {
  brief: Brief;
  niche?: Niche;
  direction: Direction;
  /** true when the user named the niche (brief field `niche`, CLI --niche) */
  nicheGiven?: boolean;
  /** the runner-up, offered as the one alternative */
  alternative?: Direction;
  decisions: Decision[];
}

/** An offer the brief itself names. "gluten-free", "hands-free" and "freelancers" are not offers. */
const OFFER_WORDS = /(?<![-\w])(?:free|trial|complimentary)(?![-\w])/i;
const CHANNEL: Record<string, string> = { whatsapp: "WhatsApp", instagram: "Instagram", facebook: "Facebook", phone: "the phone", "the phone": "the phone", email: "email", online: "online" };
const BOOKABLE = "consultations?|appointments?|tables?|sessions?|class(?:es)?|visits?|viewings?|calls?|demos?|trials?|stays?|rooms?|shoots?|test drives?|tours?|lessons?|fittings?|check-?ups?|cleanings?|treatments?|massages?|haircuts?";
const STOP = /^(?:takes?|taking|accepts?|accepting|for|and|with|that|who|also|we|our|your|their)$/i;
const article = (w: string) => (/^[aeiou]/i.test(w) ? "an" : "a");

/**
 * The actions the brief itself names, in the order it names them: "takes custom cake orders on WhatsApp" →
 * "Order a custom cake on WhatsApp", "book a consultation online" → "Book a consultation online". The page's goal is
 * what the client asked visitors to do, before any niche default.
 */
export function briefActions(request: string): string[] {
  const t = request.replace(/\s+/g, " ");
  const found: { at: number; text: string }[] = [];
  const add = (at: number, text: string) => { if (!found.some((f) => f.text.toLowerCase() === text.toLowerCase())) found.push({ at, text }); };
  for (const m of t.matchAll(/\b((?:[a-z][\w-]* ){0,3})orders? (?:on|via|through|over|by) (whatsapp|instagram|facebook|the phone|phone|email)\b/gi)) {
    const item = m[1].trim().split(" ").filter((w) => w && !STOP.test(w)).slice(-2).join(" ");
    add(m.index!, item ? `Order ${article(item)} ${item} on ${CHANNEL[m[2].toLowerCase()]}` : `Order on ${CHANNEL[m[2].toLowerCase()]}`);
  }
  for (const m of t.matchAll(/\b(order|book)(?:ing)? (?:on |via |through )?(whatsapp|instagram|online)\b/gi)) {
    add(m.index!, `${m[1][0].toUpperCase()}${m[1].slice(1).toLowerCase()} ${m[2].toLowerCase() === "online" ? "online" : `on ${CHANNEL[m[2].toLowerCase()]}`}`);
  }
  for (const m of t.matchAll(new RegExp(String.raw`\b(book|reserve|schedule)(?:ing)? (an? |your |the |a free )?((?:[a-z-]+ )?(?:${BOOKABLE}))\b( online| on whatsapp)?`, "gi"))) {
    const noun = m[3].toLowerCase();
    const art = (m[2] ?? "").trim().toLowerCase();
    const a = art === "your" || art === "the" ? art : art === "a free" ? "a free" : /s$/.test(noun) && !/(?:class|glass)$/.test(noun) ? "" : article(noun);
    add(m.index!, `${m[1][0].toUpperCase()}${m[1].slice(1).toLowerCase()} ${a ? `${a} ` : ""}${noun}${m[4] ? (m[4].trim().toLowerCase() === "online" ? " online" : " on WhatsApp") : ""}`);
  }
  // "book on WhatsApp" inside "book a table on WhatsApp" says the same thing twice: keep the longer one.
  const kept = found.filter((f) => !found.some((g) => g !== f && g.text.length > f.text.length && Math.abs(g.at - f.at) < 4));
  return kept.sort((a, b) => a.at - b.at).slice(0, 2).map((f, i) => (i ? f.text[0].toLowerCase() + f.text.slice(1) : f.text));
}

const firstSentence = (s = "") => (s.match(/^[^.!?]+[.!?]?/)?.[0] ?? s).trim();
const MOTION_WORDS = /\b(?:no (?:animation|motion)s?|static|subtle|expressive|cinematic|wow|scroll[- ]?(?:driven|story|telling)|immersive|lots of animation)\b/i;
/** Words that ask to see motion without naming a level. Negated phrases ("no scroll animation") never count. */
const MOTION_INTENT = /\b(?:scroll[- ]?animat\w*|scroll[- ]?effects?|animat(?:ed|ions?)|motion[- ]rich|3d(?![- ]?print)|three\.?js|webgl|parallax)\b/i;
const THEME_WORDS = /\b(?:dark|light)(?: mode| theme)?\b/i;

/**
 * Decide the whole brief from one request. `given` fields (what the user actually said) are kept verbatim.
 * `variant` re-rolls the feel and the direction for the same brand.
 */
export function decide(request: string, given: Partial<Brief> = {}, variant = 0): Decided {
  const text = [request, given.product, given.audience].filter(Boolean).join(" ");
  // A niche the user named (brief field `niche`, CLI --niche) wins over detection.
  const forced = resolveNiche(given.niche);
  const niche = forced ?? detectNiche(text);
  const call = (niche && CALLS[niche.id]) || FALLBACK;
  const rand = rng(seedFrom("decide", (given.product ?? request).toLowerCase().slice(0, 80), variant));
  const decisions: Decision[] = [];
  const keep = <K extends keyof Brief>(field: K, mine: string, why: string): string => {
    const g = given[field];
    if (typeof g === "string" && g.trim() && !/^you decide$/i.test(g.trim())) {
      decisions.push({ field, value: g, why: "you said so", given: true });
      return g;
    }
    decisions.push({ field, value: mine, why, given: false });
    return mine;
  };

  const product = given.product?.trim() || request.trim();
  const said = vibeWordsIn(request);
  const vibeChoice = said.length >= 2 ? said.slice(0, 3).join(", ") : call.vibes[Math.floor(rand() * call.vibes.length)];
  const vibe = keep("vibe", vibeChoice, said.length >= 2 ? "the words you used" : niche ? `one of the feels that work for ${niche.name.toLowerCase()} sites, chosen for this brand (re-roll for another)` : "a feel that suits most small brands");
  // A bakery, sweet shop or dessert bar sits under "restaurant" but sells over the counter and to order: no table to book.
  const counter = niche?.id === "restaurant" && COUNTER_SHOP.test(request);
  const audience = counter
    ? keep("audience", "Walk-in locals want the address, opening hours and what's fresh today within seconds on a phone; others want to order a cake or a box ahead.", "a counter shop, not a dining room: people come by or order ahead")
    : keep("audience", niche ? firstSentence(niche.audienceExpectations) : "People hearing about this for the first time, on a phone", niche ? "from the niche research" : "a safe default");
  const actions = briefActions(request);
  const offered = call.offer && OFFER_WORDS.test(request);
  const goal = actions.length
    ? keep("goal", actions.join(" or "), "the action your brief names")
    : keep("goal", counter ? "Order ahead or visit the shop" : offered ? call.offer! : call.goal, niche ? `what converts in this niche: ${firstSentence(niche.conversion?.[0] ?? "")}${call.offer && !offered ? ` (no offer assumed: the brief names none, so the button asks for the step itself, not "${call.offer.toLowerCase()}")` : ""}` : "the simplest next step");
  const pageType = keep("pageType", call.pageType, "fits what this kind of business needs");
  const asksMotion = request.match(MOTION_WORDS)?.[0];
  // "scroll animation", "3D", "animated": the user wants to see motion, so the page gets at least expressive motion
  // (the niche's own level when it is higher). No niche's research rules motion out; a calm niche's quiet default
  // is a default, not a ban.
  const wantsMotion = !asksMotion && request.replace(/\b(?:no|not|without|avoid|never)\s+[\w-]+(?:\s+[\w-]+)?/gi, " ").match(MOTION_INTENT)?.[0];
  const motion = wantsMotion
    ? keep("motion", call.motion === "cinematic" ? `cinematic (you asked for ${wantsMotion})` : `expressive (you asked for ${wantsMotion})`, "the words you used: motion you can see, at least expressive")
    : keep("motion", asksMotion ?? call.motion, asksMotion ? "the words you used" : call.motion === "subtle" ? "trust comes from calm here; one signature moment is still allowed if you ask" : call.motion === "cinematic" ? "award-level sites in this niche tell the story with scroll; you get signature moments" : "noticeable motion with 1–2 signature moments, never on every section");
  const theme = keep("theme", request.match(THEME_WORDS)?.[0] ?? "you decide", "the direction's own default");
  const style = keep("style", "none", "most brands read best without a visual effect");

  const brief: Brief = { ...given, product, vibe, audience, goal, pageType, motion, theme, style, ...(niche ? { niche: niche.id } : {}) };
  const { picks } = recommend(brief);
  // The top pick usually; the runner-up for some brands (and on re-roll) so a niche doesn't always get one look.
  const top = picks.slice(0, 2);
  const chosen = top.length > 1 && (variant % 2 === 1 || (variant === 0 && rand() < 0.35)) ? top[1] : top[0];
  const direction = getDirection(chosen.id) ?? DIRECTIONS[0];
  const alternative = getDirection(top.find((p) => p.id !== chosen.id)?.id ?? "") ?? undefined;
  decisions.push({ field: "direction", value: `${direction.name} (${direction.id})`, why: chosen.why.join("; ") || "best overall fit", given: false });
  return { brief, niche, nicheGiven: !!forced, direction, alternative, decisions };
}

export function formatDecisions(d: Decided): string {
  const rows = d.decisions.map((x) => `| ${x.field} | ${x.value.replace(/\|/g, "/")} | ${x.given ? "**yours**" : x.why.replace(/\|/g, "/")} |`).join("\n");
  return `## What TasteKit decided
${d.niche ? `Niche: **${d.niche.name}** (${d.nicheGiven ? "yours; " : ""}research playbook applied${d.nicheGiven ? "" : "; wrong? pass `niche` with the right id"}).` : "No niche matched: generic defaults, so the real content matters more than usual."}

| Layer | Decision | Why |
|---|---|---|
${rows}

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (\`variant: 1, 2…\`).${d.alternative ? ` The runner-up direction is **${d.alternative.name}** (\`${d.alternative.id}\`).` : ""}`;
}

/**
 * The design DNA a focused tool (palette, typography) shows for a brief. With a direction it is that direction's
 * DNA for the brief as given (what get_design_spec gives); without one it runs decide first, so `palette --product X`
 * shows the palette `decide "X"` builds (it used to compose with no direction and a bare brief, so the two disagreed).
 */
export function focusedDNA(brief: Brief, direction?: Direction, variant = 0): DesignDNA {
  if (direction) return composeDNA(brief, direction, variant);
  const given = Object.fromEntries(Object.entries(brief).filter(([k, v]) => k !== "product" && typeof v === "string" && v.trim())) as Partial<Brief>;
  const d = decide(brief.product, given, variant);
  return composeDNA(d.brief, d.direction, variant);
}
