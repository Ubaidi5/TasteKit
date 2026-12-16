// Picks the page's contact section (contact us, get in touch, book, reserve, enquire, visit us, RSVP, donate) from
// the contact catalog: a full recipe (what the visitor does, the channels it shows, the form done accessibly and
// honestly, a phone plan), plus two alternatives from other families. It reads what the visitor should do (book a
// time, reserve a table, ask about a listing, send a project brief, chat on WhatsApp, come by, RSVP, give, just
// write), which channels the brief actually supplies (phone, WhatsApp, email, address, hours, branches, a booking
// system), how many locations, and the niche. It never offers a recipe whose channels the brief doesn't have: no
// WhatsApp block without a WhatsApp number, no slot picker without a calendar to read slots from, no map without an
// address. With no channel at all it falls back to a short form with a reply promise.

import { CONTACT_FAMILIES, CONTACT_FORM_RULES, CONTACT_PHONE_LAYOUTS, CONTACT_PHONE_RULES, CONTACT_RECIPES, contactFamilyOf, getContact, type ContactAction, type ContactChannel, type ContactRecipe } from "../data/contact.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface ContactDNA {
  recipe: ContactRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: ContactRecipe[];
  /** what the visitor should do here */
  action: ContactAction;
  /** the channels the brief supplies (only these appear on the page) */
  channels: ContactChannel[];
  /** how many locations the brief names, if it says */
  locations?: number;
  /** the reply promise in the brief's own words, if it gives one ("within 2 hours") */
  promise?: string;
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());

/** Words that say the brief wants a contact / booking section. */
export const CONTACT_ASK = /\b(?:contact (?:us|form|section|page|details)|get in touch|book (?:an? |your )?(?:appointment|consultation|visit|call|demo|table|test drive|viewing|slot|session|class|trial)|booking (?:form|section|widget)|online booking|book(?:ings?)? online|(?:book|order)(?:ing)? (?:on|via) whats ?app|appointments?|reserv(?:e|ations?)(?: a table)?|enquir(?:y|ies) form|inquiry form|whats ?app (?:us|button|chat|booking|orders?)|chat (?:with us|on whats ?app)|visit us|find us|come (?:by|and see us)|our (?:branches|locations|showroom)|store locator|branch(?:es)? (?:list|finder)|rsvp|donate (?:now|online|button|form)|donation form|project brief|request a quote|get a quote)\b/i;
/** The brief says no contact section. */
export const CONTACT_NO = /\b(?:no (?:contact|booking|enquiry) (?:section|form|page)|without (?:a |the )?contact (?:section|form)|skip (?:the )?contact (?:section|form)|drop (?:the )?contact (?:section|form))\b/i;

const RX = {
  email: /[\w.+-]+@[\w-]+\.[\w.]+|\bemail (?:us|address)\b/i,
  phone: /(?:\+\d{1,3}[\s-]?\(?\d|\b0\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}\b|\b(?:uan|landline|helpline|phone number|tel(?:ephone)?:)|\bcall (?:us|on|the clinic|the restaurant)\b)/i,
  whatsapp: /\bwhats\s?app\b|\bwa\.me\b/i,
  address: /\b(?:address|road|rd\.|street|plaza|mall|market|floor|block [a-z0-9]+|phase \d+|sector [a-z]-?\d+|boulevard|near (?:the )?\w+|opposite|landmark)\b/i,
  hours: /\b(?:\d{1,2}(?::\d{2})?\s?(?:am|pm)\b|open (?:daily|every|till|until|from|7 days|24)|opening hours|timings|hours (?:are|:)|(?:mon|tue|wed|thu|fri|sat|sun)\w*\s?[-–]\s?(?:mon|tue|wed|thu|fri|sat|sun))/i,
  booking: /\b(?:book(?:ings?)? (?:online|system|widget|an? \w+|your \w+)|online booking|appointments?|reservations?|reserve|slots?|calendly|cal\.com|oladoc|marham|sehatkahani|opentable|resy|schedule a (?:call|demo|visit|consultation)|book a (?:call|demo|table|test drive|viewing|visit|class|trial)|test drives?|viewings?|demo calls?)\b/i,
  listing: /\b(?:listings?|for sale|for rent|propert(?:y|ies)|plots?|houses? for|apartments? for|inventory|used cars|cars for sale|pre-?owned|test drive)\b/i,
  person: /\b(?:Dr\.?|Chef|Advocate|Barrister)\s+[A-Z][a-z]+|\b(?:I'?m|founder|partner|our agent|the owner)\b/,
  event: /\b(?:rsvp|wedding|walima|mehndi|nikah|gala|conference|summit|festival|concert|guest list|save the date|invitation)\b/i,
  payment: /\b(?:donat\w+|zakat|sadaqah|give monthly|sponsor a (?:child|meal|student)|jazzcash|easypaisa|bank transfer|fundrais\w+)\b/i,
  departments: /\b(?:press|media enquiries|careers|support|sales|partnerships|billing)\b/gi,
  photos: /\b(?:photos?|photograph\w*|pictures|portraits?|headshots?)\b/i,
};
const NUM_WORDS: Record<string, number> = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12 };
const PLACES = /(\d{1,3}|two|three|four|five|six|seven|eight|nine|ten|twelve)\s+(?:branches|locations|clubs|outlets|stores|shops|clinics|campuses|cafés|cafes|restaurants|showrooms|offices|studios|centres|centers)\b/i;
const CITIES = /\b(?:lahore|karachi|islamabad|rawalpindi|faisalabad|multan|peshawar|quetta|sialkot|dubai|abu dhabi|sharjah|doha|riyadh|jeddah|london|manchester|toronto|new york)\b/gi;

/** How many locations the brief names ("3 branches", "clubs in Lahore, Karachi and Islamabad"). */
export function contactLocations(text: string): number | undefined {
  const m = text.match(PLACES);
  if (m) return NUM_WORDS[m[1].toLowerCase()] ?? +m[1];
  if (/\b(?:branches|locations|outlets|offices|studios|clubs|showrooms) in\b/i.test(text)) {
    const cities = new Set((text.match(CITIES) ?? []).map((c) => c.toLowerCase()));
    if (cities.size >= 2) return cities.size;
  }
  return undefined;
}

/** The reply promise in the brief's own words ("we reply within 2 hours" → "within 2 hours"). */
export function contactPromise(text: string): string | undefined {
  const m = text.match(/\b(?:reply|replies|respond|responds|get back(?: to you)?|answer|call back)\w*\s+((?:with)?in\s+(?:an?|one|two|three|\d+)\s+(?:working |business )?(?:minutes?|hours?|days?)|the same day|same day)/i);
  return m ? m[1].trim().replace(/[.,;]$/, "") : undefined;
}

/** The channels the brief really supplies; the page shows these and no others. */
export function contactChannels(text: string, nicheId?: string): ContactChannel[] {
  const has = new Set<ContactChannel>(["form"]);
  for (const k of ["email", "phone", "whatsapp", "address", "hours", "booking", "person", "event", "payment"] as const) if (RX[k].test(text)) has.add(k);
  if (RX.listing.test(text) || (nicheId === "real-estate" || nicheId === "automotive") && /\b(?:homes?|houses?|cars?|properties|apartments|flats|villas|plots|models)\b/i.test(text)) has.add("listing");
  if ((contactLocations(text) ?? 0) >= 2) has.add("locations");
  if (new Set((text.match(RX.departments) ?? []).map((x) => x.toLowerCase())).size >= 2) has.add("departments");
  if (["email", "phone", "whatsapp", "address"].filter((c) => has.has(c as ContactChannel)).length >= 2) has.add("channels");
  return [...has];
}

const ACTION_WORDS: Array<[ContactAction, RegExp]> = [
  ["donate", /\b(?:donat\w+|zakat|sadaqah|give monthly|sponsor a)\b/i],
  ["rsvp", /\b(?:rsvp|guest list|save the date|invitation)\b/i],
  ["reserve", /\b(?:reserv\w+|book a table|tables? for|private (?:dining|hire|room)|check availability|rooms? (?:and|&) suites|book (?:a|your) (?:room|stay|court))\b/i],
  ["enquire", /\b(?:enquir\w+|inquir\w+|listings?|for sale|for rent|viewings?|test drives?)\b/i],
  ["book", /\b(?:book(?:ings?)? (?:online|an? (?:appointment|consultation|visit|call|demo|class|trial|session|cleaning))|appointments?|schedule a (?:call|demo)|book a (?:call|demo)|demo calls?|free consultation|consultations?)\b/i],
  ["brief", /\b(?:project brief|request a quote|get a quote|quote|new projects?|commissions?|start a project|tell us about your project)\b/i],
  ["chat", /\bwhats\s?app\b/i],
  ["visit", /\b(?:visit us|visit (?:the|our) (?:shop|store|bakery|counter)|order ahead|find us|come (?:by|in|and see)|walk[- ]ins?|showroom|our (?:branches|locations)|store locator|opening hours)\b/i],
  ["call", /\b(?:call us|phone (?:orders|bookings))\b/i],
];
/** What the visitor usually does when the brief doesn't say. */
const NICHE_ACTION: Record<string, ContactAction> = {
  restaurant: "reserve", "hotel-travel": "reserve", "coffee-cafe": "visit", "furniture-home": "visit", "fitness-gym": "visit", jewelry: "visit",
  "health-clinic": "book", "beauty-skincare": "book", saas: "book", "ai-product": "book", "developer-tool": "book", fintech: "book", "law-consulting": "book",
  "real-estate": "enquire", automotive: "enquire", "event-conference": "visit", wedding: "message",
  "creative-agency": "brief", "architecture-studio": "brief", "designer-portfolio": "message", "photographer-portfolio": "message", "music-artist": "message",
  nonprofit: "message", edtech: "message", "fashion-ecommerce": "message", "kids-toys": "message",
};

/** What the visitor should do: the brief's words first, then the niche. */
export function contactAction(text: string, nicheId?: string): ContactAction {
  const said = ACTION_WORDS.find(([, re]) => re.test(text));
  return said ? said[0] : (nicheId && NICHE_ACTION[nicheId]) || "message";
}

/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "split-form-details": /\b(?:contact form|contact details|form and details)\b/i,
  "person-and-form": /\b(?:talk to (?:me|the founder|a partner)|direct line|I read every)\b/i,
  "sentence-form": /\b(?:fill in the blanks|mad ?libs|sentence form)\b/i,
  "big-email-statement": /\b(?:just (?:an )?email|email only|big email|say hello)\b/i,
  "channel-cards": /\b(?:call, whats ?app|whats ?app, email|several channels)\b/i,
  "department-split": /\b(?:press|careers|partnerships)\b/i,
  "closing-band": /\b(?:closing cta|final cta|one last)\b/i,
  "whatsapp-first": /\bwhats\s?app\b/i,
  "whatsapp-topics": /\bwhats\s?app (?:topics|for (?:prices|bookings|orders))\b/i,
  "slot-picker": /\b(?:slots?|time slots|appointments? online|online booking)\b/i,
  "provider-first": /\b(?:choose (?:your|a) (?:doctor|stylist|trainer)|our doctors|specialists)\b/i,
  "book-a-call": /\b(?:book a (?:call|demo)|schedule a (?:call|demo)|demo calls?|calendly|cal\.com)\b/i,
  "table-reservation": /\b(?:book a table|table reservations?|reserve a table)\b/i,
  "availability-bar": /\b(?:check availability|rooms?|courts?|stays?)\b/i,
  "private-hire-enquiry": /\b(?:private (?:dining|hire|room|events?)|events? (?:space|venue)|catering)\b/i,
  "listing-enquiry": /\b(?:listings?|for sale|for rent|enquir\w+ (?:about|per) (?:listing|property|car))\b/i,
  "viewing-slots": /\b(?:viewings?|test drives?)\b/i,
  "project-brief-steps": /\b(?:project brief|request a quote|budget|multi-?step)\b/i,
  "visit-block": /\b(?:visit us|visit (?:the|our) (?:shop|store|bakery|counter)|find us|come by|address|opening hours|parking|directions)\b/i,
  "branch-list": /\b(?:branches|locations|store locator|clubs|outlets)\b/i,
  "offices-clocks": /\b(?:offices in|studios in|time zones?)\b/i,
  "rsvp-card": /\b(?:rsvp|guest list|invitation)\b/i,
  "donation-form": /\b(?:donat\w+|zakat|give monthly)\b/i,
};

/** The contact recipe the brief asks for by id, family id or name ("contact: slot-picker", "WhatsApp first"). */
export function askedContact(text: string): ContactRecipe | undefined {
  const t = text.toLowerCase();
  const byId = CONTACT_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = CONTACT_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = CONTACT_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  return fam ? CONTACT_RECIPES.find((r) => r.family === fam.id) : undefined;
}

export interface ContactContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  action: ContactAction;
  channels: ContactChannel[];
  locations?: number;
  promise?: string;
  /** the brief's own words, for recipe hints */
  text?: string;
  dark?: boolean;
}

/** What a missing channel costs: a WhatsApp block with no WhatsApp number, or a map with no address, is a lie. */
const MISSING: Record<ContactChannel, number> = {
  form: 0, email: -18, phone: -16, whatsapp: -30, address: -24, hours: -6, booking: -24, locations: -24, listing: -24, person: -20, event: -30, payment: -30, departments: -10, channels: -12,
};
const HAVE_WHY: Partial<Record<ContactChannel, string>> = {
  whatsapp: "the business answers on WhatsApp",
  booking: "there is a calendar to book from",
  address: "there is a door to find",
  locations: "there are several branches",
  listing: "the question is about one listing",
  person: "a named person answers",
  event: "there is an event to reply to",
  payment: "it takes donations",
  departments: "different teams answer different things",
  channels: "there are several real channels",
};
const ACTION_WHY: Record<ContactAction, string> = {
  message: "the visitor writes first",
  call: "the visitor calls",
  chat: "the visitor chats",
  book: "the visitor books a time",
  reserve: "the visitor reserves",
  enquire: "the visitor asks about one thing",
  brief: "the visitor sends a project brief",
  visit: "the visitor comes by",
  rsvp: "the visitor replies to an invitation",
  donate: "the visitor gives",
};

export function scoreContact(p: ContactRecipe, o: ContactContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (p.actions[0] === o.action) { s += 8; why.push(ACTION_WHY[o.action]); }
  else if (p.actions.includes(o.action)) s += 4;
  else s -= 6;
  if (o.nicheId) {
    if (p.bestFor.includes(o.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(o.vibe), lc(p.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${p.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.6 * p.personality.filter((x) => dir.has(x)).length;
  // Never a recipe for a channel the brief doesn't have.
  for (const n of p.needs) {
    if (o.channels.includes(n)) { if (n !== "form") { s += 3; if (HAVE_WHY[n]) why.push(HAVE_WHY[n]!); } }
    else s += MISSING[n];
  }
  // WhatsApp-first businesses (most in Pakistan and the Gulf) get a WhatsApp recipe over a form.
  if (o.channels.includes("whatsapp") && p.family === "chat") s += 3;
  // Several branches want the list; one address wants the visit block.
  if ((o.locations ?? 0) >= 2 && p.id === "visit-block") s -= 6;
  // Statements need a channel to state; with none, a form with a reply promise is the honest default.
  if (o.channels.length === 1 && p.id === "split-form-details") { s += 5; why.push("no channel given, so a form with a reply promise"); }
  // One last button needs somewhere real to send the visitor.
  if (p.id === "closing-band" && !o.channels.some((x) => ["booking", "phone", "whatsapp", "email"].includes(x))) s -= 8;
  if (o.text && HINTS[p.id]?.test(o.text)) { s += 3; why.push("the brief points at it"); }
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.5 : 0;
  return { score: s, why };
}

export function contactContext(b: Brief, opts: { nicheId?: string; directionWords?: string[] }): ContactContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.audience, b.contact].filter(Boolean).join(" ");
  return {
    nicheId: opts.nicheId, vibe: b.vibe, directionWords: opts.directionWords,
    action: contactAction(text, opts.nicheId),
    channels: contactChannels(text, opts.nicheId),
    locations: contactLocations(text),
    promise: contactPromise(text),
    text,
    dark: b.theme ? /\b(?:dark|night|moody|black)\b/i.test(b.theme) : undefined,
  };
}

/** Picks the contact recipe. */
export function pickContact(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; rand: () => number }): ContactDNA {
  const b = opts.brief;
  const ctx = contactContext(b, opts);
  const scored = enforceExclusions(CONTACT_RECIPES.map((p) => ({ p, ...scoreContact(p, ctx) })), (x) => x.p.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const asked = b.contact ? askedContact(b.contact) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 4, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.p.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: ContactRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives, action: ctx.action, channels: ctx.channels, locations: ctx.locations, promise: ctx.promise };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). A photo only of what the
 * client has: the place, the listing, or the person when the brief says real photos of them exist. */
export function contactAsPattern(c: ContactDNA, briefText = ""): SectionPattern & { images: number } {
  const p = c.recipe;
  const people = p.needs.includes("person");
  return {
    id: p.id,
    name: `${p.name} (${contactFamilyOf(p).name})`,
    description: "Built from the **Contact** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: people && !RX.photos.test(briefText) ? 0 : p.images,
  };
}

const CHANNEL_NAME: Record<ContactChannel, string> = {
  form: "form", email: "email", phone: "phone", whatsapp: "WhatsApp", address: "address", hours: "hours", booking: "booking calendar", locations: "branches", listing: "listing", person: "the person who answers", event: "event details", payment: "payment methods", departments: "departments", channels: "two or more channels",
};

/** The channels line: what the brief gave, what the recipe still needs from the client, and the reply promise. */
function channelsLine(c: ContactDNA): string {
  const real = c.channels.filter((x) => !["form", "channels", "person", "event", "listing", "departments"].includes(x)).map((x) => CHANNEL_NAME[x]);
  const missing = c.recipe.needs.filter((n) => n !== "form" && !c.channels.includes(n)).map((n) => CHANNEL_NAME[n]);
  const promise = c.promise ? `"We reply ${c.promise}"` : `"We reply within [fill in]"`;
  return `${real.length ? `only ${real.join(", ")}` : "none in the brief: form only"}; invent none.${missing.length ? ` Ask for: ${missing.join(", ")}.` : ""} Promise: ${promise}.`;
}

/** The contact section rebuilt for phones. */
export function contactPhoneBlock(p: ContactRecipe): string {
  const m = p.mobile;
  return `### Contact on phones (375px) — ${m.layout}
${CONTACT_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Controls:** ${m.controls}
- **Sticks:** ${m.sticky}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every contact section on phones:** ${CONTACT_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone and form rules every contact
 * section follows, is one call away). */
export function contactBlock(c: ContactDNA): string {
  const p = c.recipe;
  const m = p.mobile;
  const form = p.carrier === "statement" || p.carrier === "buttons" ? "" : "\n- **Form:** labels, autocomplete, tel/email types, inline errors, privacy note, success/error states, honeypot.";
  return `## Contact — ${p.name} (\`${p.id}\`, ${contactFamilyOf(p).name})
${c.asked ? "You asked for it." : `Why: ${c.why[0]}.`} ${p.summary}
- **Channels:** ${channelsLine(c)}${form}
- **Phone (${m.layout}):** ${m.order.slice(0, 3).join(" → ")}; 44px+ taps.
Full recipe: \`get_contact_catalog({ id: "${p.id}" })\`. Others: ${c.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function contactRecipeDoc(p: ContactRecipe, alternatives: ContactRecipe[] = []): string {
  const fam = contactFamilyOf(p);
  return `## Contact — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Carried by:** ${p.carrier} · **The visitor:** ${p.actions.join(", ")} · **Needs from the client:** ${p.needs.map((n) => CHANNEL_NAME[n]).join(", ")} · **Photos:** ${p.images || "none"}
- **Fields:** ${p.fields}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${p.head}
- **Body:** ${p.body}
- **Arrangement (1440px):** ${p.grid}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **After the visitor acts:** ${p.states}
- **Honest:** ${p.honesty}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${contactPhoneBlock(p)}

- **Every contact form is accessible and honest:** ${CONTACT_FORM_RULES.join(" ")}

Never a centred 'Get in touch' over a form with placeholder-only labels and a CAPTCHA wall, a made-up phone number or '123 Main Street', an embedded map that traps the phone's scroll, or a floating chat bubble covering the page's own buttons.${alternatives.length ? `\n\nOthers that fit (switch with \`contact: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${contactFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

const ACTIONS: ContactAction[] = ["message", "call", "chat", "book", "reserve", "enquire", "brief", "visit", "rsvp", "donate"];
const CHANNELS: ContactChannel[] = ["email", "phone", "whatsapp", "address", "hours", "booking", "locations", "listing", "person", "event", "payment", "departments"];

export function contactCatalog(filter?: string): string {
  const one = filter ? getContact(filter) : undefined;
  if (one) return contactRecipeDoc(one, CONTACT_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const match = (p: ContactRecipe) => !filter || p.family === filter || p.bestFor.includes(filter) || (ACTIONS.includes(filter as ContactAction) && p.actions.includes(filter as ContactAction)) || (CHANNELS.includes(filter as ContactChannel) && p.needs.includes(filter as ContactChannel));
  const fams = CONTACT_FAMILIES.filter((fam) => CONTACT_RECIPES.some((p) => p.family === fam.id && match(p)));
  return `# Contact catalog — ${CONTACT_RECIPES.length} recipes in ${CONTACT_FAMILIES.length} families
The contact (contact us, get in touch, book, reserve, enquire, visit us, RSVP, donate) section is where the visitor finally acts. Each recipe names what the visitor does there, the channels it needs from the client (never invented: no made-up phone, WhatsApp, address, hours or booking system), its fields and states, and a phone plan. Pick by the visitor's job and the channels the business really answers on: a clinic's slots, a restaurant's party size and time, a dealer's WhatsApp with the car in the message, an agency's brief in steps, a café's hours and the last turn, a charity's amounts. Pass an id for the full recipe, a family id, a niche id, an action (message, call, chat, book, reserve, enquire, brief, visit, rsvp, donate) or a channel (whatsapp, booking, address, locations…) to filter. Use one with \`contact: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${CONTACT_RECIPES.filter((p) => p.family === fam.id && match(p))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _The visitor:_ ${p.actions.join(", ")}. _Needs:_ ${p.needs.map((n) => CHANNEL_NAME[n]).join(", ")}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}

## Accessible, honest forms
${CONTACT_FORM_RULES.map((r) => `- ${r}`).join("\n")}`;
}
