// Picks the page's header (navigation bar, top bar, menu) and its phone menu from the nav catalog. Every page has
// one, so this always runs: a full recipe (the bar, how it scrolls, what opens from it, what it needs from the
// client) plus the phone menu paired with it for this brief, the extras the brief calls for (bag, search, call,
// hours, language, donate), and two alternatives from other families.

import type { HeroRecipe } from "../data/heroes.js";
import { NAV_A11Y_RULES, NAV_FAMILIES, NAV_PHONE_MENUS, NAV_PHONE_RULES, NAV_RECIPES, getNav, navFamilyOf, type NavNeed, type NavPhoneMenu, type NavRecipe } from "../data/nav.js";
import { type Brief } from "./brief-utils.js";
import { briefFacts, enforceExclusions } from "./exclusions.js";
import { pageAction } from "./wording.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export interface NavDNA {
  recipe: NavRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  /** the phone menu paired with the header for this brief */
  menu: NavPhoneMenu;
  /** what the bar must carry for this brief (bag, search, call, hours, language, donate…) */
  extras: string[];
  /** the hero is a photo the header sits on */
  overPhoto: boolean;
  alternatives: NavRecipe[];
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());

const STORE_NICHES = new Set(["fashion-ecommerce", "beauty-skincare", "jewelry", "furniture-home", "kids-toys"]);
const PHOTO_NICHES = new Set(["hotel-travel", "restaurant", "wedding", "real-estate", "coffee-cafe", "furniture-home", "event-conference", "music-artist", "beauty-skincare", "architecture-studio", "photographer-portfolio", "automotive", "fitness-gym"]);

const ACTION_WORDS = /\b(?:book(?:ing)?s?|reserv\w*|donat\w*|sign ?up|free trial|start free|demo|order(?: online| now)?|tickets?|regist\w*|enquir\w*|apply|join|buy|subscribe|appointments?|consultations?|get a quote)\b/i;
// "book a call" is a booked video or phone call, not a number to dial: only "call us" / "call now" count.
const PHONE_WORDS = /\b(?:phone|call (?:us|now)|give us a call|whatsapp|hotline|helpline|tel)\b|\+\d{2}[\d\s-]{6,}|\b0\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}\b/i;
const HOURS_WORDS = /\b(?:opening hours|hours|open (?:daily|every|from|till|until|late|now)|mon(?:day)?\s*(?:–|-|to)\s*(?:fri|sat|sun)\w*|\d{1,2}\s?(?:am|pm)\s*(?:–|-|to)\s*\d{1,2}\s?(?:am|pm))\b/i;
const SELLS_WORDS = /\b(?:order|shop|store|buy|cart|checkout|delivery|deliver(?:s|ed)?|ships?)\b/i;
const BOOK_WORDS = /\b(?:book(?:ing)?s?|appointments?|reserv\w*|tables?|classes|consultations?|viewings?|test drives?|check availability|slots?)\b/i;
const CART_WORDS = /\b(?:online (?:store|shop)|e-?commerce|sell(?:s|ing)? online|shop online|cart|checkout|add to (?:bag|cart)|order online|delivery across|ships? (?:to|across|worldwide))\b/i;
const CATALOG_WORDS = /\b(?:categor\w+|collections?|catalogue|catalog|departments?|range of|men|women|kids|listings?|inventory|stock|properties|projects for sale|models)\b/i;
const SEARCH_WORDS = /\b(?:search|find (?:a|your|the)|listings?|properties|inventory|stock|catalogue|catalog|docs|documentation|knowledge base)\b/i;
const PRODUCT_WORDS = /\b(?:platform|suite|products|solutions|modules|integrations|for (?:teams|enterprise|startups) and)\b/i;
const ANNOUNCE_WORDS = /\b(?:free (?:delivery|shipping)|(?<!for )sale|\d+% off|discount|promo(?:tion)?|new (?:collection|drop|season)|limited (?:edition|time)|launch(?:es|ing)? (?:on|in)|announcement)\b/i;
const SECTIONS_WORDS = /\b(?:one[- ]page|single[- ]page|long page|microsite|annual report|impact report|scroll(?:ing)? story|programme|agenda|line-?up)\b/i;
const DOCS_WORDS = /\b(?:docs|documentation|api|sdk|cli|open[- ]source|github|changelog|npm|developers?)\b/i;
const WORK_WORDS = /\b(?:portfolio|case stud(?:y|ies)|selected work|our work|projects|photographs|showreel|commissions)\b/i;
const LANG_WORDS = /\b(?:urdu|arabic|bilingual|multilingual|languages?|translated|english (?:and|&) \w+|en\s*\/\s*(?:ur|ar|fr|de)|french|spanish|german|chinese|turkish)\b|اردو|عربي/i;
const CURRENCY_WORDS = /\b(?:currenc\w+|ships? (?:worldwide|internationally|abroad)|international (?:orders|customers|shipping)|usd|gbp|eur|aed)\b/i;
const DONATE_WORDS = /\bdonat\w*\b/i;
const APP_WORDS = /\b(?:app-?like|tab bar|bottom (?:nav|bar|menu)|thumb|mobile[- ]first|most (?:visitors|customers|users) (?:are )?on (?:their )?phones?)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;

/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "ruled-classic": /\b(?:simple (?:nav|header)|classic (?:nav|header))\b/i,
  "centred-split": /\b(?:cent(?:er|re)d logo|logo in the middle)\b/i,
  "index-numbered": /\b(?:numbered (?:nav|links|menu)|index nav)\b/i,
  "plain-text-row": /\b(?:plain links|text links only|no menu button|personal site)\b/i,
  "masthead-condense": /\b(?:masthead|newspaper|magazine|journal|annual report)\b/i,
  "floating-pill": /\b(?:floating (?:nav|pill|header|bar)|pill nav|capsule)\b/i,
  "transparent-solidify": /\b(?:transparent (?:nav|header)|over the (?:hero|photo))\b/i,
  "slim-autohide": /\b(?:hide on scroll|hides? (?:when|as) (?:you )?scroll|long reads?|case stud(?:y|ies)|reading progress)\b/i,
  "utility-strip": /\b(?:top bar|utility (?:bar|strip)|phone (?:number )?in the header|call (?:and|&) book)\b/i,
  "announcement-shop": /\b(?:announcement (?:bar|strip)|promo (?:bar|strip)|free (?:delivery|shipping))\b/i,
  "reserve-header": /\b(?:open now|reserve a table|reservations?|order (?:pickup|online))\b/i,
  "mega-columns": /\b(?:mega ?menu|many categories|departments)\b/i,
  "mega-products": /\b(?:products menu|solutions menu|several products|product suite)\b/i,
  "category-rail": /\b(?:category (?:row|bar|rail)|browse by)\b/i,
  "fullscreen-type": /\b(?:full[- ]?screen menu|menu overlay|big menu)\b/i,
  "overlay-preview": /\b(?:menu with (?:photos|images|previews))\b/i,
  "side-panel-chapters": /\b(?:chapters|side panel|slide-?out menu)\b/i,
  "fixed-sidebar": /\b(?:sidebar|side nav|vertical nav|left column)\b/i,
  "scrollspy-index": /\b(?:one[- ]page|jump to|section index|table of contents)\b/i,
  "search-first": /\b(?:search bar in the header|search first|find a (?:home|car|property|course))\b/i,
  "command-palette": /\b(?:⌘ ?k|cmd ?k|ctrl ?k|command (?:palette|menu)|search the docs)\b/i,
  "bottom-tab-bar": /\b(?:tab bar|bottom nav(?:igation)?|app-?like)\b/i,
  "thumb-dock": /\b(?:dock|bottom (?:menu|pill)|thumb)\b/i,
};

/** The nav recipe the brief asks for by id, family id or name ("nav: floating capsule", "mega-columns"). */
export function askedNav(text: string): NavRecipe | undefined {
  const t = text.toLowerCase();
  const byId = NAV_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = NAV_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = NAV_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  return fam ? NAV_RECIPES.find((r) => r.family === fam.id) : undefined;
}

/** True when the hero puts a photo behind the header (a transparent bar over it is possible). */
export function heroIsPhoto(h?: HeroRecipe): boolean {
  return !!h && (h.subject === "full-bleed-photo" || h.depth === "text-over-image" || h.mobile.layout === "text-on-photo");
}

/** How many top-level pages the brief names ("pages: Home, Menu, Visit", "5 pages"), if it says. */
export function briefPageCount(text: string): number | undefined {
  const list = text.match(/\bpages?\s*[:—-]\s*([^.\n;]+)/i);
  if (list) {
    const n = list[1].split(/,|\/|\band\b|·/).map((x) => x.trim()).filter(Boolean).length;
    if (n >= 2) return n;
  }
  const num = text.match(/\b(\d{1,2})\s*(?:-|\s)?pages?\b/i);
  if (num) return +num[1];
  if (/\b(?:one[- ]page|single[- ]page)\b/i.test(text)) return 1;
  return undefined;
}

export interface NavContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  has: Partial<Record<NavNeed, boolean>>;
  said?: Partial<Record<NavNeed, boolean>>;
  pages?: number;
  photoHero: boolean;
  app: boolean;
  dark?: boolean;
  text?: string;
}

/** How much each need is worth when present and costs when missing (a mega menu for a five-page site is theatre). */
const NEED_COST: Record<NavNeed, [number, number]> = {
  pages: [0, 0],
  cta: [0.8, -1.5],
  phone: [2, -3],
  hours: [2, -3],
  booking: [2, -3],
  cart: [4, -8],
  search: [2, -4],
  catalog: [3, -6],
  products: [4, -7],
  photos: [1, -4],
  announcement: [2, -4],
  sections: [3, -5],
  docs: [4, -7],
  work: [2, -3],
};
const NEED_WHY: Partial<Record<NavNeed, string>> = {
  phone: "people call before they come",
  hours: "opening hours matter before a visit",
  booking: "the main action is a booking",
  cart: "it sells online, so the bag stays in reach",
  search: "visitors arrive looking for something specific",
  catalog: "there are categories to browse",
  products: "there are several products to explain",
  photos: "the places are worth showing",
  announcement: "there's a real offer to announce",
  sections: "it is one long page with named sections",
  docs: "the docs are what people come back for",
  work: "the work should fill the screen",
};

export function scoreNav(p: NavRecipe, o: NavContext): { score: number; why: string[] } {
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
  // A store without a bag in the bar loses sales; a business without a store doesn't need one.
  if (o.has.cart && !p.needs.includes("cart") && ["overlay", "side", "thumb", "float"].includes(p.family)) s -= 5;
  // The hero decides whether the bar can sit on a photo.
  if (p.onPhoto === "needs") { if (o.photoHero) { s += 2.5; why.push("the hero is a photo it can sit on"); } else s -= 9; }
  if (p.onPhoto === "no" && o.photoHero) s -= 1.5;
  if (o.pages !== undefined) {
    if (o.pages === 1 && p.id === "scrollspy-index") s += 2;
    else if (o.pages > p.links[1] + 1) s -= 3;
    else if (o.pages > 1 && o.pages < p.links[0] - 1) s -= 2;
  }
  if (o.app && p.family === "thumb") { s += 3; why.push("most visitors are on phones"); }
  if (o.text && HINTS[p.id]?.test(o.text)) { s += 3; why.push("the brief points at it"); }
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.6 : 0;
  return { score: s, why };
}

export function navContext(b: Brief, opts: { nicheId?: string; directionWords?: string[]; hero?: HeroRecipe }): NavContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.audience, b.nav].filter(Boolean).join(" ");
  const n = opts.nicheId;
  const is = (...ids: string[]) => !!n && ids.includes(n);
  const photoHero = heroIsPhoto(opts.hero);
  const said: Partial<Record<NavNeed, boolean>> = {
    pages: true,
    cta: ACTION_WORDS.test(text),
    phone: PHONE_WORDS.test(text),
    hours: HOURS_WORDS.test(text),
    // Booking is read from what the person wrote, not the niche playbook folded into
    // content ("start a trial or book a demo" is research, not this brief).
    booking: BOOK_WORDS.test([b.product, b.goal, b.nav].filter(Boolean).join(" ")),
    cart: CART_WORDS.test(text),
    search: SEARCH_WORDS.test(text),
    catalog: CATALOG_WORDS.test(text),
    products: PRODUCT_WORDS.test(text),
    photos: /\bphotos?\b/i.test(text) || photoHero,
    announcement: ANNOUNCE_WORDS.test(text),
    sections: SECTIONS_WORDS.test(text),
    docs: DOCS_WORDS.test(text),
    work: WORK_WORDS.test(text),
  };
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, photoHero,
    pages: briefPageCount(text),
    app: APP_WORDS.test(text),
    has: {
      ...said,
      cta: said.cta || !is("designer-portfolio", "photographer-portfolio"),
      phone: said.phone || is("health-clinic", "law-consulting", "restaurant", "real-estate", "automotive", "hotel-travel"),
      hours: said.hours || is("restaurant", "coffee-cafe", "health-clinic", "fitness-gym"),
      // A niche that books implies a Book button, unless the brief sells things (an attar shop
      // under beauty-skincare orders; it never books).
      booking: said.booking || (is("health-clinic", "restaurant", "fitness-gym", "hotel-travel", "law-consulting", "beauty-skincare", "wedding") && !SELLS_WORDS.test([b.product, b.goal].filter(Boolean).join(" "))),
      cart: said.cart || is(...STORE_NICHES),
      search: said.search || is("real-estate", "automotive", "fashion-ecommerce", "furniture-home", "developer-tool"),
      catalog: said.catalog || is("fashion-ecommerce", "furniture-home", "kids-toys", "real-estate", "automotive"),
      photos: said.photos || is(...PHOTO_NICHES),
      announcement: said.announcement || is("fashion-ecommerce"),
      sections: said.sections || is("event-conference"),
      docs: said.docs || is("developer-tool"),
      work: said.work || is("designer-portfolio", "photographer-portfolio", "creative-agency", "architecture-studio"),
    },
    said,
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    text,
  };
}

/** What the bar carries for this brief, beyond its links. */
export function navExtras(b: Brief, ctx: NavContext): string[] {
  const text = ctx.text ?? "";
  const x: string[] = [];
  if (ctx.has.cart) x.push("the bag with a count badge, opening a cart drawer");
  if (ctx.has.search && (ctx.said?.search || ctx.has.catalog || ctx.has.docs)) x.push(ctx.has.docs ? "docs search (⌘K / Ctrl K)" : "search");
  const act = pageAction(ctx.nicheId, b);
  const book = /^(?:book|reserve)\b/i.test(act) ? `a '${act}' button` : "a Book button";
  // The niche implies a phone line, but only a number the brief gives goes in the bar.
  const tel = ctx.has.phone && (ctx.said?.phone ?? true);
  if (tel && ctx.has.booking) x.push(`the phone number as a tel: link and ${book}`);
  else if (tel) x.push("the phone number as a tel: link");
  else if (ctx.has.booking) x.push(book + (ctx.has.phone ? " (a tel: link joins it once the client gives a number)" : ""));
  if (ctx.has.hours && (ctx.said?.hours || ["restaurant", "coffee-cafe"].includes(ctx.nicheId ?? ""))) x.push("today's hours in words ('Open until 11pm')");
  if (DONATE_WORDS.test(text) || ctx.nicheId === "nonprofit") x.push("a Donate button always visible, phones too");
  if (ctx.has.docs) x.push("Docs and GitHub links");
  if (LANG_WORDS.test(text)) x.push("a language switch with each language named in itself (English / اردو), lang + hreflang");
  if (CURRENCY_WORDS.test(text)) x.push("a currency / country switch");
  if (ctx.said?.announcement) x.push("a one-line announcement strip (dismissible, never auto-rotating)");
  return x;
}

/** The phone menu for this recipe and brief: the recipe's own pairing unless the brief says otherwise. */
export function pickPhoneMenu(p: NavRecipe, ctx: NavContext): NavPhoneMenu {
  const ok = (m: NavPhoneMenu) => m === p.mobile.menu || p.mobile.also.includes(m);
  if (ctx.app) for (const m of ["tab-bar", "bottom-sheet"] as NavPhoneMenu[]) if (ok(m)) return m;
  if (ctx.pages !== undefined && ctx.pages <= 3 && ok("inline")) return "inline";
  if ((ctx.pages ?? 0) > 8 && ctx.has.catalog && ok("drill-in")) return "drill-in";
  return p.mobile.menu;
}

/** Picks the header and its phone menu. */
export function pickNav(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; hero?: HeroRecipe; rand: () => number }): NavDNA {
  const b = opts.brief;
  const ctx = navContext(b, opts);
  const scored = enforceExclusions(NAV_RECIPES.map((p) => ({ p, ...scoreNav(p, ctx) })), (x) => x.p.excludeWhen, briefFacts(opts.brief, opts.nicheId));
  const asked = b.nav ? askedNav(b.nav) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 4, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.p.family !== chosen.family && (x.p.onPhoto !== "needs" || ctx.photoHero)).sort((a, b2) => b2.score - a.score);
  const alternatives: NavRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return {
    recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"],
    menu: pickPhoneMenu(chosen, ctx), extras: navExtras(b, ctx), overPhoto: ctx.photoHero && chosen.onPhoto !== "no", alternatives,
  };
}

/** The recipe as a layout section pattern (so the page composition sees it). */
export function navAsPattern(p: NavRecipe): SectionPattern {
  return {
    id: p.id,
    name: `${p.name} (${navFamilyOf(p).name})`,
    description: "Built from the **Nav** block (above the hero).",
    personality: p.personality,
    bestFor: p.bestFor,
  };
}

const NEED_NOTE: Record<NavNeed, string> = {
  pages: "the real page names (what people look for, never 'Solutions')",
  cta: "the one action, in its real words",
  phone: "a phone number people may call",
  hours: "real opening hours",
  booking: "a booking link or form",
  cart: "a working cart",
  search: "something worth searching (stock, listings, docs)",
  catalog: "categories with real names",
  products: "several products, each with a one-line description",
  photos: "a real photo per place, or a photo hero",
  announcement: "a real offer or date worth one line",
  sections: "a long page with 4–8 named sections",
  docs: "docs and a changelog",
  work: "work strong enough to fill the screen",
};

/** The phone menu, closed and open. */
export function navPhoneBlock(p: NavRecipe, menu: NavPhoneMenu = p.mobile.menu): string {
  const m = p.mobile;
  return `### Header on phones (375px) — ${menu}${menu !== m.menu ? ` (instead of the recipe's ${m.menu}, for this brief)` : ""}
${NAV_PHONE_MENUS[menu]}
- **Closed bar:** ${m.bar}
- **Open menu, top to bottom:** ${m.opened.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}${m.also.length ? `\n- **Other phone menus that pair with it:** ${m.also.join(", ")}` : ""}
- **Every header on phones:** ${NAV_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone and accessibility rules every
 * header follows, is one call away). This replaces the older one-line nav rules in the Responsive block. */
export function navBlock(nd: NavDNA): string {
  const p = nd.recipe;
  const m = p.mobile;
  return `## Nav — ${p.name} (\`${p.id}\`, ${navFamilyOf(p).name})
${nd.asked ? "You asked for it." : `Why: ${nd.why.slice(0, 3).join("; ")}.`} ${p.summary}
- **Bar (${p.scroll}${nd.overPhoto ? ", over the hero photo with a top scrim" : ""}):** ${p.bar}${nd.extras.length ? `\n- **This brief adds:** ${nd.extras.join("; ")}.` : ""}
- **Phone (${nd.menu}):** closed: ${m.bar} Open: ${m.opened.join(" → ")}. ${m.watch}
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: \`get_nav_catalog({ id: "${p.id}" })\`. Others: ${nd.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function navRecipeDoc(p: NavRecipe, alternatives: NavRecipe[] = []): string {
  const fam = navFamilyOf(p);
  return `## Nav — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **Layout:** ${p.layout} · **On scroll:** ${p.scroll} · **Stage:** ${p.stage} · **Holds:** ${p.links[0]}–${p.links[1]} top-level links · **On a photo hero:** ${p.onPhoto} · **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Bar (1440px):** ${p.bar}
- **Links:** ${p.linkStyle}
- **Action and utilities:** ${p.action}
- **What opens:** ${p.opens}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${navPhoneBlock(p)}

- **Every header works for everyone:** ${NAV_A11Y_RULES.join(" ")}

Never a 64px white bar with five centred links, 'Sign in' plus a gradient 'Get started', a hamburger that drops the same five links, dropdowns that only open on hover, and no sign of which page you're on.${alternatives.length ? `\n\nOthers that fit (switch with \`nav: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${navFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function navCatalog(filter?: string): string {
  const one = filter ? getNav(filter) : undefined;
  if (one) return navRecipeDoc(one, NAV_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = NAV_FAMILIES.filter((fam) => !filter || fam.id === filter || NAV_RECIPES.some((p) => p.family === fam.id && p.bestFor.includes(filter)));
  return `# Nav catalog — ${NAV_RECIPES.length} recipes in ${NAV_FAMILIES.length} families
The header (navigation bar, top bar, menu) is on every page, so TasteKit always picks one, together with the phone menu that pairs with it. Each recipe names the bar, how it behaves on scroll (sticky, transparent then solid, hide on scroll down, condense), what opens from it (nothing, a dropdown, a mega panel, an overlay, a palette), what it needs from the client, and its phone menu (the closed bar at 375px and the open menu). Phone menus: ${Object.keys(NAV_PHONE_MENUS).join(", ")}. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`nav: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${NAV_RECIPES.filter((p) => p.family === fam.id && (!filter || filter === fam.id || p.bestFor.includes(filter)))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _On scroll:_ ${p.scroll}. _Needs:_ ${p.needs.join(", ")}. _Phone:_ ${p.mobile.menu}${p.mobile.also.length ? ` (or ${p.mobile.also.join(", ")})` : ""}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}

## Every header works for everyone
${NAV_A11Y_RULES.map((r) => `- ${r}`).join("\n")}

## Every header on phones
${NAV_PHONE_RULES.map((r) => `- ${r}`).join("\n")}`;
}
