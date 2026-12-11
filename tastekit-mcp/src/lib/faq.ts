// Picks the page's FAQ section (frequently asked questions, questions and answers, before you book) from the FAQ
// catalog: a full recipe (what carries the questions, how they are arranged, how the disclosure works, what it needs
// from the client, a phone plan), plus two alternatives from other families.

import { FAQ_FAMILIES, FAQ_PHONE_LAYOUTS, FAQ_PHONE_RULES, FAQ_RECIPES, FAQ_WRITING_RULES, faqFamilyOf, getFaq, type FaqNeed, type FaqRecipe } from "../data/faq.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface FaqDNA {
  recipe: FaqRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: FaqRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());

/** Words that say the brief wants an FAQ. */
export const FAQ_ASK = /\b(?:faqs?|frequently asked|common questions|questions (?:people|customers|clients|patients|parents|buyers|students) ask|q ?& ?a|objections?|before you (?:book|buy|come|visit|sign|apply|enrol)|help (?:centre|center|page))\b/i;
/** Brief content that only an FAQ answers well: policies, coverage, eligibility, refunds, visit logistics, the doubts before paying. */
export const FAQ_SIGNAL = /\b(?:insurance|insurers?|panels?|coverage|covered|refunds?|returns? polic\w*|exchanges?|cancell?ation(?: polic\w*)?|cancel any ?time|warranty|guarantee|eligib\w*|qualify|requirements|admissions?|documents? (?:needed|required)|deposit|free trial|money[- ]back|no contract|hidden fees|what to bring|what to wear|parking|dress code|first[- ]timers?|first (?:visit|class|session|appointment)|visa|shipping|delivery (?:times?|charges?)|kyc|is it safe|does it hurt)\b/i;
/** The brief says no FAQ. */
export const FAQ_NO = /\b(?:no faqs?|without (?:an? )?faqs?|skip (?:the )?faqs?|drop (?:the )?faqs?)\b/i;

const PHOTO_NICHES = new Set(["hotel-travel", "restaurant", "wedding", "real-estate", "coffee-cafe", "furniture-home", "event-conference", "music-artist", "beauty-skincare"]);
const MANY_WORDS = /\b(?:help (?:centre|center|page)|support|knowledge base|docs|documentation|\d{2,} questions|orders?|shipping|returns|sizes?|size guide|online (?:store|shop)|e-?commerce|marketplace)\b/i;
const TOPIC_WORDS = /\b(?:topics?|categor\w*|(?:shipping|delivery|payment|returns?|booking|insurance|fees|admissions?)\b.*\b(?:shipping|delivery|payment|returns?|booking|insurance|fees|admissions?))\b/i;
const PERSON_WORDS = /\b(?:dr\.?\s+[A-Z]|doctor|dentist|surgeon|lawyer|advocate|attorney|barrister|partner|founder|owner|coach|trainer|agent|planner|photographer|answered by|reviewed by)\b/i;
const CONTACT_WORDS = /\b(?:whatsapp|phone|call|email|contact|front desk|hotline|helpline|reply|respond)\b/i;
const PRICE_WORDS = /\b(?:pric(?:es|ing|ed)|plans?|packages|tiers?|membership|subscriptions?|rs\.? ?\d|pkr|\$\d|fees?|tickets?)\b/i;
const POLICY_WORDS = /\b(?:insurance|insurers?|panels?|coverage|covered|refunds?|returns?|exchanges?|cancell?ation|cancel|warranty|guarantee|eligib\w*|qualify|requirements|polic(?:y|ies)|terms|fees?|deposit|visa|documents?|kyc|regulat\w*|licen[cs]ed?|secp|pmdc|bar council)\b/i;
const LOGISTICS_WORDS = /\b(?:parking|what to bring|what to wear|first[- ]timers?|first (?:visit|class|session|appointment)|arrive|directions|venue|dress code|tickets?|check-?in|walk-?ins?|reservations?|book(?:ing)?s?|opening hours|groups?|corkage|lockers?|showers?)\b/i;
const ASSISTANT_WORDS = /\b(?:ai|assistant|chat ?bot|copilot|agent that answers|ask (?:our|the) ai|llm)\b/i;
const COMMUNITY_WORDS = /\b(?:listings? pages?|marketplace|buyers? ask|q ?& ?a|questions from buyers|used cars?|pre-?owned)\b/i;
const MYTH_WORDS = /\b(?:myths?|misconceptions?|people (?:think|believe)|afraid|scared|fears?|worried|nervous|anxious|painless|does it hurt|is it safe)\b/i;
const FIT_WORDS = /\b(?:for you|right fit|good fit|who (?:it'?s|this is) for|eligib\w*|qualif\w*|beginners?|first[- ]timers?|candidates?|ideal (?:client|student|customer))\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;

/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "ruled-accordion": /\b(?:accordion|simple faq)\b/i,
  "numbered-index": /\b(?:numbered|index|\d+ (?:things|questions) (?:people|to))\b/i,
  "two-column-accordion": /\b(?:two columns?|2 columns?)\b/i,
  "photo-beside": /\b(?:beside a photo|with a photo)\b/i,
  "open-two-column": /\b(?:no accordion|all answers (?:open|visible)|good to know)\b/i,
  "question-margin": /\b(?:long answers|in detail|editorial)\b/i,
  "master-detail": /\b(?:still have questions|answer panel)\b/i,
  "topic-tabs": /\b(?:by topic|categories|tabs)\b/i,
  "sidebar-topics": /\b(?:help (?:centre|center|page)|knowledge base|support page)\b/i,
  "topic-cards": /\b(?:topic cards|help topics|browse by topic)\b/i,
  "search-hero": /\b(?:search(?:able)?|find an answer)\b/i,
  "ask-assistant": /\b(?:ask (?:our|the) ai|ai (?:support|assistant)|chat ?bot)\b/i,
  "chat-bubbles": /\b(?:chat|conversation|whatsapp style|messages?)\b/i,
  "signed-answers": /\b(?:reviewed by|answered by|medically reviewed|dr\.? [a-z])\b/i,
  "buyer-questions": COMMUNITY_WORDS,
  "contact-handoff": /\b(?:still have questions|talk to (?:a person|us)|book a call)\b/i,
  "pricing-objections": /\b(?:free trial|cancel any ?time|hidden fees|money[- ]back|no contract|objections?)\b/i,
  "myth-fact": MYTH_WORDS,
  "fit-check": /\b(?:for you|right fit|good fit|who (?:it'?s|this is) for)\b/i,
  "before-you-visit": /\b(?:what to bring|what to wear|parking|first[- ]timers?|first (?:visit|class)|before you come|know before you go)\b/i,
  "photo-cards": /\b(?:walk-?ins?|corkage|dress code|groups?)\b/i,
  "policy-table": /\b(?:insurance|panels?|coverage|cancellation (?:fee|policy)|policies|fees? schedule)\b/i,
  "eligibility-check": /\b(?:eligib\w*|qualify|can i apply|am i a candidate)\b/i,
};

/** The FAQ recipe the brief asks for by id, family id or name ("faq: topic tabs", "topic-tabs"). */
export function askedFaq(text: string): FaqRecipe | undefined {
  const t = text.toLowerCase();
  const byId = FAQ_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = FAQ_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = FAQ_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  return fam ? FAQ_RECIPES.find((r) => r.family === fam.id) : undefined;
}

export interface FaqContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  /** what the brand can honestly supply */
  has: Partial<Record<FaqNeed, boolean>>;
  /** needs the brief states in its own words (the rest are only implied by the niche, and count for less) */
  said?: Partial<Record<FaqNeed, boolean>>;
  dark?: boolean;
  /** the page has a pricing section (the FAQ sits right under it) */
  pricing?: boolean;
  /** the brief's own words, for recipe hints */
  text?: string;
}

/** How much each need is worth when present and costs when missing (an AI ask box for a dentist is far worse than a missing photo). */
const NEED_COST: Record<FaqNeed, [number, number]> = {
  questions: [0, 0],
  many: [2, -5],
  topics: [2, -4],
  photos: [0.8, -3],
  person: [2, -4],
  contact: [1, -2],
  prices: [3, -6],
  policies: [3, -4],
  logistics: [3, -5],
  assistant: [4, -9],
  community: [4, -8],
  myths: [2.5, -5],
  fit: [2, -3.5],
};
const NEED_WHY: Partial<Record<FaqNeed, string>> = {
  many: "there are enough questions to need a way through them",
  topics: "the questions fall into topics",
  photos: "the place is worth showing beside the answers",
  person: "a named person can stand behind the answers",
  contact: "there's a real person to hand over to",
  prices: "the doubts are about the price, right under it",
  policies: "the answers are policies (coverage, fees, refunds, deadlines)",
  logistics: "the visit has logistics (when, where, what to bring)",
  assistant: "the product can answer from its own FAQ",
  community: "buyers ask about a specific listing or product",
  myths: "a belief stops people, and the truth answers it",
  fit: "the visitor needs to know whether it's for them",
};

export function scoreFaq(p: FaqRecipe, o: FaqContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (o.nicheId) {
    if (p.bestFor.includes(o.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(o.vibe), lc(p.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${p.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.8 * p.personality.filter((x) => dir.has(x)).length;
  for (const n of p.needs) {
    const [bonus, cost] = NEED_COST[n];
    if (o.has[n]) {
      const b = o.said && !o.said[n] ? bonus * 0.4 : bonus;
      s += b;
      if (NEED_WHY[n] && b >= 1) why.push(NEED_WHY[n]!);
    }
    else s += cost;
  }
  // A short list holds a home-page section; a help-centre shape for six questions is theatre.
  if (!o.has.many && p.holds[0] >= 12) s -= 3;
  if (o.text && HINTS[p.id]?.test(o.text)) { s += 3; why.push("the brief points at it"); }
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.6 : 0;
  return { score: s, why };
}

export function faqContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; pricing?: boolean }): FaqContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.audience, b.faq].filter(Boolean).join(" ");
  const n = opts.nicheId;
  const is = (...ids: string[]) => !!n && ids.includes(n);
  const said: Partial<Record<FaqNeed, boolean>> = {
    questions: true,
    many: MANY_WORDS.test(text),
    topics: TOPIC_WORDS.test(text),
    photos: /\bphotos?\b/i.test(text),
    person: PERSON_WORDS.test(text),
    contact: CONTACT_WORDS.test(text),
    prices: !!opts.pricing || PRICE_WORDS.test(text),
    policies: POLICY_WORDS.test(text),
    logistics: LOGISTICS_WORDS.test(text),
    assistant: ASSISTANT_WORDS.test(text),
    community: COMMUNITY_WORDS.test([b.product, b.content, b.faq].filter(Boolean).join(" ")),
    myths: MYTH_WORDS.test(text),
    fit: FIT_WORDS.test(text),
  };
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, pricing: opts.pricing,
    has: {
      ...said,
      many: said.many || is("fashion-ecommerce", "furniture-home", "jewelry", "kids-toys"),
      topics: said.topics || said.many || is("fashion-ecommerce", "furniture-home", "fintech", "edtech"),
      photos: said.photos || is(...PHOTO_NICHES),
      person: said.person || is("health-clinic", "law-consulting", "wedding", "photographer-portfolio", "designer-portfolio", "creative-agency", "architecture-studio"),
      contact: said.contact || !is("saas", "developer-tool", "ai-product", "fashion-ecommerce", "music-artist"),
      policies: said.policies || is("health-clinic", "law-consulting", "fintech", "hotel-travel", "fashion-ecommerce"),
      logistics: said.logistics || is("event-conference", "fitness-gym", "restaurant", "coffee-cafe", "hotel-travel", "health-clinic", "wedding", "music-artist"),
      assistant: said.assistant || is("ai-product"),
      myths: said.myths || is("health-clinic", "law-consulting"),
      fit: said.fit || is("edtech"),
    },
    said,
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    text,
  };
}

/** Picks the FAQ recipe. */
export function pickFaq(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; pricing?: boolean; rand: () => number }): FaqDNA {
  const b = opts.brief;
  const ctx = faqContext(b, opts);
  const scored = enforceExclusions(FAQ_RECIPES.map((p) => ({ p, ...scoreFaq(p, ctx) })), (x) => x.p.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const asked = b.faq ? askedFaq(b.faq) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.p.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: FaqRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). */
export function faqAsPattern(p: FaqRecipe): SectionPattern & { images: number } {
  return {
    id: p.id,
    name: `${p.name} (${faqFamilyOf(p).name})`,
    description: "Built from the **FAQ** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: p.images,
    photoCarried: !!p.excludeWhen?.includes("no-photos"),
  };
}

const NEED_NOTE: Record<FaqNeed, string> = {
  questions: "the real questions customers ask (from calls, email, sales), each with an answer-first reply",
  many: "a dozen or more questions",
  topics: "the questions sorted into 3–6 topics",
  photos: "real photos of the place or thing",
  person: "a named person (face, role, credential) who answers",
  contact: "a real channel with hours and a reply time",
  prices: "the pricing section the doubts sit under",
  policies: "the written policies (coverage, fees, refunds, deadlines) with an updated date",
  logistics: "address, hours, parking, what to bring, cancellation rule",
  assistant: "an assistant that answers only from the written FAQ",
  community: "real buyer questions and the seller's answers",
  myths: "the beliefs that stop people, each with a checkable fact",
  fit: "who it is and isn't for, or the real eligibility rules",
};

/** The FAQ section rebuilt for phones. */
export function faqPhoneBlock(p: FaqRecipe): string {
  const m = p.mobile;
  return `### FAQ on phones (375px) — ${m.layout}
${FAQ_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Questions:** ${m.items}
- **Picture:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every FAQ on phones:** ${FAQ_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone and writing rules every FAQ
 * follows, is one call away). */
export function faqBlock(fd: FaqDNA): string {
  const p = fd.recipe;
  const m = p.mobile;
  return `## FAQ — ${p.name} (\`${p.id}\`, ${faqFamilyOf(p).name})
${fd.asked ? "You asked for it." : `Why: ${fd.why.slice(0, 3).join("; ")}.`} ${p.summary}
- **Answers:** ${p.answers} Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** ${p.needs.filter((n) => n !== "questions").map((n) => NEED_NOTE[n]).join("; ") || "nothing more"}; no real questions, no section.
- **Phone (${m.layout}):** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}. ${m.watch}
Full recipe: \`get_faq_catalog({ id: "${p.id}" })\`. Others: ${fd.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function faqRecipeDoc(p: FaqRecipe, alternatives: FaqRecipe[] = []): string {
  const fam = faqFamilyOf(p);
  return `## FAQ — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Questions carried by:** ${p.show} · **The visitor:** ${p.interaction} · **Holds:** ${p.holds[0]}–${p.holds[1]} questions · **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${p.head}
- **Each question:** ${p.item}
- **Arrangement (1440px):** ${p.grid}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **Answers:** ${p.answers}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${faqPhoneBlock(p)}

- **Every FAQ earns its place and works for everyone:** ${FAQ_WRITING_RULES.join(" ")}

Never a centred 'Frequently Asked Questions' over eight grey boxes of invented questions ('What makes you different?') with chevrons that open on hover and answers that start 'Great question!'.${alternatives.length ? `\n\nOthers that fit (switch with \`faq: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${faqFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function faqCatalog(filter?: string): string {
  const one = filter ? getFaq(filter) : undefined;
  if (one) return faqRecipeDoc(one, FAQ_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = FAQ_FAMILIES.filter((fam) => !filter || fam.id === filter || FAQ_RECIPES.some((p) => p.family === fam.id && p.bestFor.includes(filter)));
  return `# FAQ catalog — ${FAQ_RECIPES.length} recipes in ${FAQ_FAMILIES.length} families
The FAQ (frequently asked questions, questions and answers, help, before you book) section answers the doubts a visitor has right before they act. Each recipe names what carries the questions (an accordion, open pairs, tabs, search, a chat, cards, a table, a form), how they are arranged, how the disclosure works for keyboard and screen readers, what it needs from the client, and a phone plan. Only build one when there are real questions to answer: a complex or costly purchase, a regulated niche, doubts about the price, or a visit with logistics. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`faq: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${FAQ_RECIPES.filter((p) => p.family === fam.id && (!filter || filter === fam.id || p.bestFor.includes(filter)))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _Questions:_ ${p.show}. _Needs:_ ${p.needs.join(", ")}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}

## When an FAQ earns its place, and how it works
${FAQ_WRITING_RULES.map((r) => `- ${r}`).join("\n")}`;
}
