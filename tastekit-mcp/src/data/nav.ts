// The navigation catalog. Every page has a header, so unlike the other sections this one is always built: the
// question is which header, and which phone menu goes with it. The AI default is a 64px white bar with the logo on
// the left, five links in the middle, "Sign in" and a gradient "Get started" on the right, a hamburger icon on
// phones that opens a dropdown of the same five links, a dropdown that only opens on hover, and no way to see which
// page you are on. Real sites pick the header from what the visitor came to do: a store puts search and the bag in
// reach, a clinic puts the phone number and the booking button there, a studio lets the work fill the screen and
// hides the links behind one word, a docs site puts search first, an app-like page puts the menu under the thumb.
// Each recipe is that bar, how it behaves on scroll, what opens from it, what it needs from the client, and its
// phone menu (the closed bar at 375px and the opened menu), with the accessibility every menu needs.
// Studied from 845 Dribbble shots (25 searches: navigation bar, website header, navbar design, header navigation,
// mega menu, mobile menu, hamburger menu, menu overlay, navigation menu website, sticky header, navbar landing page,
// ecommerce header, mega menu ecommerce, saas navbar, dropdown menu website, fullscreen menu, mobile navigation,
// tab bar mobile web, sidebar navigation portfolio, restaurant website header, clinic website header, law firm
// website header, command menu, announcement bar, menu drawer), about 145 looked at closely on contact sheets,
// about 80 ideas noted, plus the twelve nav patterns already in the layout library and the niche studies.
//
// Rules that hold for every recipe:
//  - A skip link is the first thing in the page; the header is a <header> holding <nav aria-label="Main">; the
//    current page carries aria-current="page" and looks different by more than colour.
//  - The menu button is a real <button aria-expanded aria-controls> with a visible word ("Menu") or an aria-label;
//    an open overlay or drawer traps focus, closes on Esc and on its close button, returns focus to the button,
//    and locks the page behind it from scrolling.
//  - Dropdowns and mega menus open on click, Enter and Space; hover may open them after a short delay, but never
//    only on hover. Every tap target is at least 44px.
//  - The primary action (Book, Donate, the bag, Start free) stays visible in the bar on phones.

import type { ExcludeRule } from "../lib/exclusions.js";
export type NavLayout = "bar" | "split" | "floating" | "two-tier" | "mega" | "overlay" | "sidebar" | "search" | "bottom";
/** How the header behaves as the page scrolls. */
export type NavScroll = "static" | "sticky" | "solidify" | "autohide" | "condense" | "fixed";
export type NavStage = "light" | "dark" | "over-photo" | "glass";
/** What the header needs from the client before it can be built honestly. */
export type NavNeed = "pages" | "cta" | "phone" | "hours" | "cart" | "search" | "catalog" | "products" | "photos" | "announcement" | "sections" | "docs" | "booking" | "work";

/** How the menu works on a 375px screen. */
export type NavPhoneMenu = "drawer" | "fullscreen" | "top-sheet" | "bottom-sheet" | "tab-bar" | "drill-in" | "accordion" | "inline" | "search-sheet";

export const NAV_PHONE_MENUS: Record<NavPhoneMenu, string> = {
  drawer: "A panel slides in from the right edge (85% wide, the page dimmed behind it): links as 56px rows, the action button at the bottom in thumb reach, a close button where the menu button was.",
  fullscreen: "The menu fills the screen: links large (32–44px) and left-aligned, contact or socials at the bottom, the close button exactly where the menu button was so one thumb opens and closes it.",
  "top-sheet": "A panel drops from under the bar, full width, as tall as its links (never past the screen): the bar stays on top with the menu button turned into a close button.",
  "bottom-sheet": "A sheet rises from the bottom with rounded top corners and a grab handle: links in the bottom half of the screen where the thumb already is; swipe down, the scrim or Esc closes it.",
  "tab-bar": "A bar fixed to the bottom with 4–5 destinations as icon + label (never icon alone); the fifth is 'More', which opens a bottom sheet with the rest.",
  "drill-in": "A full-height panel whose rows open the next level in place (Women → Dresses), with a Back row at the top and the level's name as a heading, like a settings screen.",
  accordion: "A full-height panel where each group is a 56px row that opens its links under it; only the groups fold, the action button and contact details never do.",
  inline: "No menu button: the 3–4 links stay visible in the bar (or wrap to a second line, or scroll sideways in one row), because there are too few to hide.",
  "search-sheet": "Search is the menu: tapping the field (or ⌘K on desktop) opens a full-screen sheet with the input focused at the top, recent or suggested items under it, and the page links below those.",
};

export interface NavMobile {
  /** the phone menu this header is paired with by default */
  menu: NavPhoneMenu;
  /** other phone menus that fit this header (the picker may swap for the brief) */
  also: NavPhoneMenu[];
  /** the closed bar at 375px, left to right */
  bar: string;
  /** the open menu, top to bottom */
  opened: string[];
  /** controls and tap sizes on phones */
  tap: string;
  /** 768–1023px */
  tablet: string;
  /** what breaks if the desktop header is only squeezed */
  watch: string;
}

/** Rules every header follows on phones, whatever its recipe. */
export const NAV_PHONE_RULES: string[] = [
  "The closed bar is 56–64px tall and holds at most four things: the logo, the primary action, one utility (bag, call, search) and the menu button. The logo never shrinks below legible to make room.",
  "The menu button is a real button at least 44×44px, labelled ('Menu' as a word, or aria-label=\"Menu\"); it says Close when open and sits in the same place, so the thumb that opened it can close it.",
  "The primary action (Book, Donate, Start free, the bag with its count) stays visible in the closed bar; it is not hidden inside the menu.",
  "Links in an open menu are rows at least 48px tall (56px for the main ones) with 16px+ type, spaced so a thumb can't hit two; the current page is marked by more than colour (a bar, a dot, the word 'current').",
  "An open menu covers the page and locks it from scrolling (overflow hidden on the root, or the inert attribute on the main content); the menu itself scrolls if it is taller than the screen, and the scroll never leaks to the page.",
  "Focus moves into the open menu, Tab stays inside it, Esc and the close button close it, and focus returns to the menu button. Opening never moves the page.",
  "Anything fixed to the top or bottom respects the safe areas (padding with env(safe-area-inset-*)) and leaves the page's own buttons uncovered: add the bar's height as scroll-padding-top and as padding at the bottom of the page.",
  "Phone numbers are tel: links, addresses open maps, and both sit in the open menu (or the closed bar for a clinic or a restaurant), at 16px or larger.",
  "Nothing in the header scrolls sideways except a deliberate category row with the next item peeking; at 320px the bar still fits on one line.",
];

/** The phone rules in one line, for the spec. */
export const NAV_PHONE_SUMMARY = "56–64px bar with at most logo + action + one utility + menu button; 44px menu button that becomes Close in place; the action never hides in the menu; 48–56px link rows, current page marked by more than colour; the open menu locks the page, traps focus, closes on Esc; safe-area padding; tel: and map links at 16px+.";

/** Rules every header keeps: structure, the menu button, focus, scroll lock, dropdowns, current page. */
export const NAV_A11Y_RULES: string[] = [
  "A 'Skip to content' link is the first focusable thing on the page, hidden until focused, and lands on <main id=\"main\">.",
  "The header is a <header> holding <nav aria-label=\"Main\"> with a list of links; a second nav (the utility strip, the footer) gets its own label. The logo links home with the brand name as its text or alt.",
  "The current page (or section, on a one-page site) carries aria-current=\"page\" (or \"true\") and looks different by more than colour: an underline, a dot, a weight change.",
  "The menu button is a <button aria-expanded=\"false\" aria-controls=\"menu\"> with a visible word or an aria-label; it toggles aria-expanded and its label (Menu / Close).",
  "An open overlay, drawer or sheet is a dialog in effect: focus moves into it, Tab is trapped inside it, Esc and the close button close it, focus returns to the button that opened it, and the page behind is locked from scrolling and made inert.",
  "Dropdowns and mega menus are disclosure buttons (aria-expanded) that open on click, Enter and Space and close on Esc and on a click outside; hover may open them after a 150–250ms intent delay, but never only on hover, and the link that names the group still goes somewhere.",
  "Every tap target is at least 44×44px (24px is the bare minimum for dense desktop utility links); focus rings are visible on the bar's own colours, including over a photo.",
  "A sticky or fixed header never covers what it links to: set scroll-padding-top to its height so anchors and focused fields land below it.",
  "Text on a transparent header over a photo gets a scrim (a 30–40% gradient behind the bar only) and reaches 4.5:1; the bar turns solid before it crosses busy content.",
  "Motion respects prefers-reduced-motion: menus and bars appear and disappear without slides, and a hide-on-scroll header stays put.",
];

export interface NavFamily {
  id: string;
  name: string;
  idea: string;
}

export interface NavRecipe {
  id: string;
  family: string;
  name: string;
  /** one sentence: what the visitor sees */
  summary: string;
  layout: NavLayout;
  scroll: NavScroll;
  stage: NavStage;
  /** what the client must supply (the picker penalises a recipe whose needs the brief can't meet) */
  needs: NavNeed[];
  /** how many top-level links it holds well: [min, max] */
  links: [number, number];
  /** whether it sits on the hero's photo: "needs" a photo hero, "ok" on one, "no" never on one */
  onPhoto: "needs" | "ok" | "no";
  /** z-order, back to front */
  layers: string[];
  /** the desktop bar: height, zones, what sits where */
  bar: string;
  /** link type, spacing, how the current page and hover/focus look */
  linkStyle: string;
  /** the action and the utilities (bag, call, search, language) */
  action: string;
  /** what opens from the bar on desktop */
  opens: string;
  type: string;
  colour: string;
  mobile: NavMobile;
  motion: string;
  /** what this recipe adds to the accessibility every header keeps */
  a11y: string;
  wireframe: string;
  bestFor: string[];
  personality: string[];
  avoidWhen: string;
  /** the checkable part of avoidWhen: rules the picker enforces from the brief (see lib/exclusions.ts) */
  excludeWhen?: ExcludeRule[];
  studiedFrom: string;
}

export const NAV_FAMILIES: NavFamily[] = [
  { id: "bar", name: "One bar, done right", idea: "A single horizontal bar, built with care: logo left and links right with the current page marked, a centred logo with the links split around it, links numbered like an index, a plain row of words, or a masthead that condenses." },
  { id: "float", name: "Floating and over the hero", idea: "The header sits on top of the first screen: a capsule that floats over the page, a transparent bar over a photo that turns solid as you scroll, or a slim bar that hides when you read and returns when you scroll up." },
  { id: "utility", name: "The facts in the bar", idea: "The header carries what people act on before they come or buy: a thin strip with the phone number and today's hours over a clinic's Book button, a store's announcement over its search and bag, or a restaurant's open-now status with Reserve and a call-and-directions bar on phones." },
  { id: "mega", name: "Big menus for big sites", idea: "When there are more pages than a bar can hold: a store's columns of categories with a photo, a software company's products with one-line descriptions, or a row of categories under the bar." },
  { id: "overlay", name: "The menu as a moment", idea: "The bar holds almost nothing (the name and one word) and the menu is a designed screen of its own: giant links over the whole page, links with a preview of each place, or a panel of numbered chapters." },
  { id: "side", name: "Vertical navigation", idea: "The links leave the top of the page: a fixed column beside the work for a portfolio, or a side index of the page's own sections that marks where you are on a long one-page site." },
  { id: "search", name: "Search first", idea: "The visitor arrives knowing what they want: a search field in the middle of the header for listings and stock, or a ⌘K command palette that searches docs and pages for a developer tool." },
  { id: "thumb", name: "Built for the thumb", idea: "Phone-first menus: a bottom tab bar of four or five destinations that mirrors the desktop bar, or a floating dock at the bottom of the screen that opens a sheet of links within thumb reach." },
];

export const NAV_RECIPES: NavRecipe[] = [
  // ---------------- bar ----------------
  {
    id: "ruled-classic",
    family: "bar",
    name: "Logo left, links right, one button",
    summary: "The classic bar with the slop taken out: the wordmark left, four or five links and one solid button right, a hairline under it, the current page underlined, and the button still there on phones next to the word Menu.",
    layout: "bar",
    scroll: "sticky",
    stage: "light",
    needs: ["pages", "cta"],
    links: [3, 6],
    onPhoto: "ok",
    layers: ["the page", "the bar's own background (the page colour, solid once scrolled)", "a 1px hairline under the bar", "wordmark left; links and the button right", "a 2px underline under the current link"],
    bar: "72–80px tall, content width (the page's container, not edge to edge on wide screens); wordmark in the first columns, links grouped at the right with the button last; sticky, gaining the hairline and a solid background after 8px of scroll.",
    linkStyle: "Body face 15–16px medium, 28–36px apart; the current page gets a 2px underline 6px below the text (aria-current), hover draws the same underline from left to right; no pill backgrounds behind links.",
    action: "One solid button in the accent at the control height (40–44px), saying the real action ('Book a visit', 'Start free'), never 'Get started'. A sign-in for an app is a text link before it, not a second button.",
    opens: "Nothing on desktop, or at most one small dropdown (a disclosure button that opens on click) for a group of 3–5 pages.",
    type: "Links in the body face, sentence case; the wordmark is the logo or the display face at 20–24px.",
    colour: "The page colour behind it, ink links, the button in the accent; the hairline at 10–15% ink appears once the page scrolls.",
    mobile: {
      menu: "drawer",
      also: ["top-sheet", "fullscreen", "bottom-sheet"],
      bar: "Wordmark left; the primary button (36–40px tall, short label like 'Book') and a 'Menu' button right.",
      opened: ["close button where Menu was", "links as 56px rows with the current one marked", "a secondary link (sign in, call)", "the primary button full width at the bottom"],
      tap: "Menu button 44×44px; link rows 56px; the bar's button keeps a 44px hit area even when drawn 36px tall.",
      tablet: "Links fit from about 900px; below that, the phone bar with the button kept.",
      watch: "Squeezing five links and the button into 375px; the button disappears into the menu and the bar is just a logo and a hamburger.",
    },
    motion: "The hairline and background fade in on scroll (200ms); the drawer slides in 280ms on the page's easing and out faster (180ms); reduced motion: both appear at once.",
    a11y: "Links in a <ul> inside <nav aria-label=\"Main\">; the drawer is a <dialog> or a div with role=\"dialog\" aria-modal=\"true\" and a heading 'Menu'.",
    wireframe: `Shifa Dental          Treatments  Our dentists  Prices  Visit   [ Book a visit ]
──────────────────────────────────────────────────────────────────────────────
                      (current page underlined)`,
    bestFor: ["saas", "health-clinic", "law-consulting", "fintech", "edtech", "nonprofit", "real-estate", "ai-product", "automotive", "fitness-gym"],
    personality: ["clear", "calm", "trustworthy", "modern", "minimal", "precise"],
    avoidWhen: "The brand wants the work to fill the first screen with no chrome, or there are more than six top-level pages.",
    studiedFrom: "Hundreds of header shots where the good ones keep one solid button and mark the current page with an underline, and the generic ones stack Sign in + Get started in gradient pills.",
  },
  {
    id: "centred-split",
    family: "bar",
    name: "Centred logo, links split around it",
    summary: "The logo sits in the middle of the bar with the links split left and right of it (shop links on one side, journal and bag on the other), in small spaced capitals over a hairline: the fashion house and hotel header.",
    layout: "split",
    scroll: "sticky",
    stage: "light",
    needs: ["pages"],
    links: [4, 6],
    onPhoto: "ok",
    layers: ["the page or the hero photo", "the bar (transparent over a photo, the page colour once scrolled)", "left links, centred logo, right links and utilities", "a 1px hairline under the bar"],
    bar: "72–88px tall, edge to edge with 40–64px gutters; three zones in a grid (1fr auto 1fr) so the logo is truly centred whatever the link widths; left zone starts left, right zone ends right.",
    linkStyle: "12–13px uppercase with .08–.12em tracking, or 15px sentence case for a softer brand; 28–40px apart; current page with a thin underline or a small dot under the word.",
    action: "On the right: the second group of links, then the utilities as words or quiet icons (Search, Account, Bag (2)); a booking brand puts 'Reserve' there as a text-button with a border, not a filled block.",
    opens: "A store's Shop link may open a panel (see the mega family) on click; otherwise nothing.",
    type: "Logo or wordmark at 24–32px in the display face; links in the body face, small capitals.",
    colour: "Ink on paper, or paper on a photo; one colour only; the bag count in the accent.",
    mobile: {
      menu: "fullscreen",
      also: ["drawer", "drill-in"],
      bar: "The word 'Menu' left, the logo centred, the bag (or Reserve) right; no hamburger icon needed.",
      opened: ["close button left where Menu was", "links large and left-aligned", "account, language and help as small links", "an image or the address at the bottom"],
      tap: "Menu and bag are 44×44px; links in the open menu 56px rows.",
      tablet: "The split bar fits from about 1000px; below that, the phone bar.",
      watch: "Centring the logo with flex and unequal sides; it drifts off centre and collides with the right links at 1024px.",
    },
    motion: "Transparent to solid on scroll when it starts over a photo (250ms); the menu fades in and its links rise 12px in a 40ms stagger; reduced motion: no stagger.",
    a11y: "Put the logo first in the HTML (it links home) and both link groups in the same <nav> list order a screen reader would read; the grid places them visually. The full-screen menu is a dialog: focus moves in, Esc closes it, focus returns to 'Menu'.",
    wireframe: `SHOP   COLLECTIONS   STORIES         M A H R A N G           SEARCH   ACCOUNT   BAG (2)
─────────────────────────────────────────────────────────────────────────────────────────`,
    bestFor: ["fashion-ecommerce", "beauty-skincare", "jewelry", "furniture-home", "wedding", "hotel-travel", "restaurant", "real-estate", "coffee-cafe"],
    personality: ["editorial", "luxurious", "warm", "elegant", "calm", "premium"],
    avoidWhen: "The logo is long and wide, or the brand has one link group; a centred logo with one link on each side looks empty.",
    studiedFrom: "Fashion, hotel and restaurant headers with the wordmark centred and spaced capitals either side; 'Menu' as a word on phones instead of a hamburger.",
  },
  {
    id: "index-numbered",
    family: "bar",
    name: "Links numbered like an index",
    summary: "The links carry tabular numbers (01 Work, 02 Studio, 03 Journal, 04 Contact) set in mono across the grid's columns, with the studio's location and local time in the bar: a header that reads like a table of contents.",
    layout: "bar",
    scroll: "static",
    stage: "light",
    needs: ["pages"],
    links: [3, 5],
    onPhoto: "ok",
    layers: ["the page", "a 12-column grid across the bar", "name in the first columns; each link in its own column; location and time last", "the current link's number in the accent"],
    bar: "56–64px, edge to edge with the page gutters; items placed on the 12-column grid (one link every 2–3 columns) so the bar lines up with the content below; scrolls away with the page or stays as a thin sticky line.",
    linkStyle: "Mono 12–13px; the number at 45% ink, the word at full ink; current page: number and word both in the accent, or a slash before it; hover swaps the number for an arrow.",
    action: "No button: the last column is 'Contact' or an email address as a link; a live local time or 'Available from March' as a quiet status.",
    opens: "Nothing.",
    type: "Mono for the whole bar, tabular numbers; the name may be in the display face.",
    colour: "Ink on paper, the accent only on the current item.",
    mobile: {
      menu: "fullscreen",
      also: ["inline", "drawer"],
      bar: "Name left, 'Menu (4)' right with the count of pages in mono.",
      opened: ["close", "the numbered links at 40px in the display face, one per row, numbers kept", "email and socials at the bottom", "location and time"],
      tap: "Menu 44×44px; links 64px rows.",
      tablet: "Two columns of links under the name if they don't fit in one row.",
      watch: "Keeping the 12-column placement at 768px; the numbers collide. Let the links flow as a row from 1024px down.",
    },
    motion: "Hover swaps the number for an arrow with a 150ms slide; the full-screen menu's numbers count in once; reduced motion: no slide.",
    a11y: "The numbers are part of the visible label but hidden from screen readers (aria-hidden on the number span), so the link reads 'Work', not 'zero one Work'. The phone menu is a dialog with focus trapped and Esc to close.",
    wireframe: `Noor Studio      01 Work      02 Studio      03 Journal      04 Contact      LHR 14:32
`,
    bestFor: ["creative-agency", "designer-portfolio", "architecture-studio", "photographer-portfolio", "developer-tool", "music-artist"],
    personality: ["editorial", "technical", "minimal", "precise", "structured", "brutal"],
    avoidWhen: "There are more than five pages, or the audience needs friendly words rather than an index (a clinic, a school).",
    studiedFrom: "Studio and portfolio headers with numbered mono links across the grid and a live local time; 'Menu (4)' counts on phones.",
  },
  {
    id: "plain-text-row",
    family: "bar",
    name: "A plain row of words",
    summary: "No bar, no logo block, no button: the name and three or four links as plain words in the body text size at the top of the page, the same on a phone, where they simply wrap. The personal-site header.",
    layout: "bar",
    scroll: "static",
    stage: "light",
    needs: ["pages"],
    links: [2, 4],
    onPhoto: "no",
    layers: ["the page", "the name and the links as one line of text"],
    bar: "No height of its own: one line of text in the page's first 48–64px of padding, aligned to the content column; scrolls away with the page.",
    linkStyle: "Body size (16–18px), underlined links as in the body text or ink with an underline on hover; the current page in bold or without the underline; separators are spaces or a middle dot.",
    action: "None, or the last link is the email address.",
    opens: "Nothing, ever.",
    type: "The body face for everything; the name may be the same size, in bold.",
    colour: "The body text colour; links in the link colour.",
    mobile: {
      menu: "inline",
      also: ["top-sheet"],
      bar: "The name on the first line, the links on the next (or the same line if they fit), wrapping as text does.",
      opened: ["nothing opens: every link is already on the screen"],
      tap: "Each link padded to a 44px tall hit area with 8px between; the row wraps rather than shrinks.",
      tablet: "Same as desktop.",
      watch: "Adding a hamburger for three links; the menu button costs more taps than it saves.",
    },
    motion: "None.",
    a11y: "Still a <nav aria-label=\"Main\"> with a list (styled inline) and aria-current on the current link; the skip link matters less but stays.",
    wireframe: `Hina Qureshi    Work · Writing · About · hina@studio.pk
`,
    bestFor: ["designer-portfolio", "photographer-portfolio", "developer-tool", "architecture-studio", "music-artist"],
    personality: ["minimal", "brutal", "honest", "technical", "quiet", "personal"],
    avoidWhen: "There are more than four pages, a store, or a business that needs a booking button in reach.",
    studiedFrom: "Personal sites and writers' portfolios with the links as words in the first line of the page, the same on phones.",
  },
  {
    id: "masthead-condense",
    family: "bar",
    name: "Masthead that condenses",
    summary: "A newspaper masthead: the name set large across the full width with a date or issue line, sections in a row under a double rule; on scroll it condenses to a slim bar with the small name and the sections.",
    layout: "bar",
    scroll: "condense",
    stage: "light",
    needs: ["pages"],
    links: [4, 8],
    onPhoto: "no",
    layers: ["the page", "the full-width name", "a line with the date, the issue or the location", "a double rule", "the sections row", "on scroll: the slim bar replaces all of it"],
    bar: "At the top: 140–220px with the name spanning the content width; once scrolled past it, a 52–56px sticky bar with the name at 18px left and the sections right. Only the slim bar sticks.",
    linkStyle: "Sections in small capitals or the body face 14–15px, evenly spaced across the row or centred; the current section with a rule above it.",
    action: "A quiet 'Subscribe', 'Donate' or 'Read the report' at the right end of the sections row, outlined.",
    opens: "Nothing; a long list of sections becomes the sections row scrolling sideways.",
    type: "The name in the display face, condensed or a serif, sized to the content width; sections in small capitals.",
    colour: "Ink on paper with the double rule in ink; one accent for the action.",
    mobile: {
      menu: "top-sheet",
      also: ["inline", "fullscreen"],
      bar: "The name sized to fit 335px on its own line, the date under it, the sections as a sideways-scrolling row under a rule; on scroll, a 56px bar with the small name and 'Sections'.",
      opened: ["sections as 52px rows", "Subscribe or Donate full width", "about and contact links"],
      tap: "Sections in the row are 44px tall with 16px padding; the row shows the next item peeking.",
      tablet: "The full masthead with the sections row centred.",
      watch: "Letting the big name stay sticky; it eats a third of a phone screen.",
    },
    motion: "The slim bar slides down as the masthead leaves (200ms); reduced motion: it simply appears.",
    a11y: "The big name is the logo link (home) and not the page's h1 unless this is the home page; the slim bar is the same <nav>, restyled, not a second copy, so screen readers hear it once.",
    wireframe: `                         THE KHAKA REPORT
             Vol. 4 · Lahore · Thursday 10 December 2026
═════════════════════════════════════════════════════════════════════
   Field notes      Water      Schools      Health      Data      [ Donate ]
`,
    bestFor: ["nonprofit", "event-conference", "architecture-studio", "restaurant", "music-artist", "creative-agency"],
    personality: ["editorial", "bold", "classic", "confident", "structured"],
    avoidWhen: "The page has one or two sections, or the hero is a full-bleed photo that should start at the top.",
    studiedFrom: "Editorial and annual-report headers with a full-width name and a sections row under a double rule, condensing to a slim bar on scroll.",
  },

  // ---------------- float ----------------
  {
    id: "floating-pill",
    family: "float",
    name: "Floating capsule",
    summary: "A capsule floats 16px below the top of the screen, centred, holding the logo, four links and a small solid button, with a blurred translucent fill and a hairline border; the page scrolls underneath it.",
    layout: "floating",
    scroll: "fixed",
    stage: "glass",
    needs: ["pages", "cta"],
    links: [3, 5],
    onPhoto: "ok",
    layers: ["the page scrolling underneath", "the capsule: translucent fill, backdrop blur, 1px border, the overlay shadow", "logo, links, button inside it"],
    bar: "56–60px tall capsule, fixed at top 16px, centred, as wide as its content (560–760px), radius 999px; 8px inner padding so the button sits inside the curve.",
    linkStyle: "Body face 14–15px medium, 20–24px apart; current page as a filled chip inside the capsule (the one place a pill behind a link is right) or a dot under it.",
    action: "A small solid button at the right end (36–40px tall) in the accent or ink.",
    opens: "A small dropdown panel under the capsule for one group, opened on click, styled as a card with the same blur.",
    type: "Body face; the logo as a mark or a short wordmark.",
    colour: "Fill at 70–80% of the page colour with backdrop-filter: blur(14px) saturate(1.4); a solid fallback where blur isn't supported; the border at 10% ink.",
    mobile: {
      menu: "top-sheet",
      also: ["bottom-sheet", "fullscreen"],
      bar: "The capsule spans the width minus 16px each side: logo left, the button and a round 44px menu button right.",
      opened: ["the capsule grows downward into a rounded card", "links as 52px rows", "the button full width at the bottom of the card"],
      tap: "Menu button 44px round; links 52px rows inside the card.",
      tablet: "The full capsule fits from about 760px.",
      watch: "A fixed capsule covers headings that scroll under it; give the page scroll-padding-top and start the hero 96px down.",
    },
    motion: "The capsule may narrow slightly (8–12%) after scrolling; the card grows from the capsule with a 240ms height ease; reduced motion: no growth, it appears.",
    a11y: "Check the text contrast against the busiest part of the page that will scroll under the blur, not against the page colour; raise the fill opacity until it holds 4.5:1.",
    wireframe: `             ( ◆ Kalam    Product   Pricing   Docs   Changelog   [ Try it free ] )
                       (the page scrolls under the capsule)`,
    bestFor: ["saas", "ai-product", "developer-tool", "fintech", "edtech", "creative-agency", "health-clinic"],
    personality: ["modern", "technical", "playful", "light", "friendly", "clean"],
    avoidWhen: "More than five links, a store, or a brand whose hero needs the full top edge (a full-bleed photo with its own title at the top).",
    studiedFrom: "SaaS and AI landing pages with a centred floating capsule, blurred fill and a dark button; the capsule growing into a card on phones.",
  },
  {
    id: "transparent-solidify",
    family: "float",
    name: "Transparent over the photo, solid on scroll",
    summary: "The header starts transparent with light type over the hero photo, held by a soft gradient at the top of the image; once the photo scrolls away, it turns solid with dark type and a hairline.",
    layout: "bar",
    scroll: "solidify",
    stage: "over-photo",
    needs: ["pages", "photos", "cta"],
    links: [3, 6],
    onPhoto: "needs",
    layers: ["the hero photo", "a top scrim (black 35% to 0 over the top 160px)", "the bar's transparent background, solid after scroll", "logo (light and dark versions), links, the action"],
    bar: "80–96px over the hero, fixed; 64–72px and solid once the hero is mostly scrolled past (an IntersectionObserver on the hero, not a scroll listener on every pixel).",
    linkStyle: "Body face 15–16px in white with the scrim behind; current page underlined; after the switch, ink on the page colour.",
    action: "An outlined light button over the photo ('Reserve', 'Book a viewing'), which becomes the solid accent button once the bar is solid.",
    opens: "Nothing, or one small dropdown on click.",
    type: "Body face; the logo needs a light and a dark version (or one that is currentColor in SVG).",
    colour: "Over the photo: white on the scrim; solid: the page colour, ink links, the accent button.",
    mobile: {
      menu: "fullscreen",
      also: ["drawer", "bottom-sheet"],
      bar: "Logo left in white, 'Book' as a small outlined button and Menu right, over the photo; solid once scrolled.",
      opened: ["close", "links at 32–36px over a dark fill or a darkened crop of the hero photo", "phone and address", "the action full width"],
      tap: "Menu 44×44px; open links 56px rows; the action 52px.",
      tablet: "Same as desktop with the links from about 960px.",
      watch: "A transparent bar over a bright part of the photo turns invisible; check the light type over the top of every crop (the phone crop too).",
    },
    motion: "Background, colour and height change together in 250ms when the hero leaves; reduced motion: an instant switch.",
    a11y: "The switch is purely visual; the bar is the same element. Contrast is checked over the photo at every width, and the focus ring is white with a dark outline over the photo.",
    wireframe: `[ hero photo .................................................................. ]
  Dera Hotel      Rooms   Dining   Spa   Weddings   Location        ( Reserve )
  (white type on a soft top scrim)
  ...on scroll: solid paper bar, ink links, [ Reserve ] in the accent`,
    bestFor: ["hotel-travel", "real-estate", "restaurant", "automotive", "wedding", "architecture-studio", "event-conference", "fitness-gym", "health-clinic", "beauty-skincare"],
    personality: ["cinematic", "luxurious", "bold", "warm", "premium", "calm"],
    avoidWhen: "The hero is not a photo (a light page, a product screen) or the photo is bright and busy at the top.",
    studiedFrom: "Hotel, property and car headers with white links over the hero photo that turn solid on scroll; menus that reuse a darkened hero crop.",
  },
  {
    id: "slim-autohide",
    family: "float",
    name: "Slim bar that steps aside",
    summary: "A slim bar (48–56px) that slides away when the reader scrolls down and returns the moment they scroll up, with a thin reading-progress line on long pages: the header for long reads and case studies.",
    layout: "bar",
    scroll: "autohide",
    stage: "light",
    needs: ["pages"],
    links: [3, 5],
    onPhoto: "ok",
    layers: ["the page", "the slim bar", "logo left, links and one quiet action right", "a 2px progress line along the bottom edge"],
    bar: "48–56px, edge to edge, sticky; translates up by its height after the reader scrolls down 80px+, comes back on any scroll up or when focus enters it.",
    linkStyle: "Body face 14–15px; current page with a dot before it; generous gaps.",
    action: "A text link with an arrow ('Start a project →') or a small outlined button.",
    opens: "Nothing.",
    type: "Body face, small; the name in the display face at 18–20px.",
    colour: "The page colour, a hairline under it, the progress line in the accent.",
    mobile: {
      menu: "drawer",
      also: ["top-sheet", "bottom-sheet"],
      bar: "Logo left, Menu right; hides on scroll down like the desktop bar.",
      opened: ["close", "links as 56px rows", "the action at the bottom"],
      tap: "Menu 44×44px; the bar comes back whenever the visitor scrolls up, so the menu is never more than a flick away.",
      tablet: "Same as desktop.",
      watch: "Hiding the bar while the menu is open or while focus is inside it; always show it when focused or open.",
    },
    motion: "transform: translateY(-100%) in 220ms out, 260ms back; reduced motion: the bar stays fixed and visible.",
    a11y: "When focus moves into the hidden bar (Tab from the skip link), it shows; never hide it with display:none or visibility:hidden while it can take focus.",
    wireframe: `Ringsix        Work   Approach   Journal   About              Start a project →
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ progress
   (hides as you scroll down, returns as you scroll up)`,
    bestFor: ["creative-agency", "architecture-studio", "nonprofit", "designer-portfolio", "developer-tool", "saas", "edtech", "law-consulting"],
    personality: ["calm", "editorial", "minimal", "quiet", "precise", "modern"],
    avoidWhen: "A store or a booking site where the bag or the Book button must always be on screen.",
    studiedFrom: "Long-read and case-study headers that slide away on scroll down and return on scroll up, with a hairline reading-progress bar.",
  },

  // ---------------- utility ----------------
  {
    id: "utility-strip",
    family: "utility",
    name: "Call and book: a utility strip over the bar",
    summary: "A thin strip above the main bar carries the phone number, today's hours and the address; the bar under it has the logo, the links and a solid Book button. On phones, Call and Book sit in the bar itself.",
    layout: "two-tier",
    scroll: "sticky",
    stage: "light",
    needs: ["pages", "phone", "hours", "booking"],
    links: [4, 6],
    onPhoto: "ok",
    layers: ["the page", "the strip (32–40px, a tint or the brand's dark colour)", "the main bar (72px)", "logo, links, the Book button", "only the main bar sticks"],
    bar: "Strip: 36px with the phone as a tel: link, 'Open today 9:00–19:00', the area or two branches, and a language switch at the right. Main bar: 72px, logo left, links right, the Book button last. The strip scrolls away; the main bar sticks.",
    linkStyle: "Strip in 13–14px with small line icons (phone, clock, pin) that have text beside them; main links 15–16px with the current page underlined.",
    action: "A solid 'Book an appointment' (or 'Free consultation') button in the accent; the phone number in the strip is the second action.",
    opens: "A Treatments or Practice areas link may open a short dropdown (click) listing the services.",
    type: "Body face throughout; the strip slightly smaller.",
    colour: "The strip in the brand's dark colour with light text, or a 6% tint; the bar on the page colour.",
    mobile: {
      menu: "drawer",
      also: ["accordion", "bottom-sheet"],
      bar: "Logo left; a round Call button (tel:), the Book button and Menu right; the strip's hours move into the menu.",
      opened: ["close", "links as 56px rows (services in an accordion)", "today's hours and the address with a map link", "Call and Book as two full-width buttons at the bottom"],
      tap: "Call is a 44px round button with a visible label for screen readers ('Call 042 3571 8800'); Book 40px tall with a 44px hit area.",
      tablet: "Strip and bar both shown; links collapse into Menu below 1024px.",
      watch: "Keeping the 36px strip on phones; it pushes the hero down and its tiny text fails the tap size.",
    },
    motion: "None beyond the drawer slide (280ms in, 180ms out); reduced motion: no slide.",
    a11y: "The strip is a second landmark (<nav aria-label=\"Contact\"> or a plain <div> before the header); the phone link's text is the number itself; hours say 'Open today until 7pm' in words. The drawer traps focus, closes on Esc and hands focus back to Menu.",
    wireframe: `☎ 042 3571 8800    ◷ Open today 9:00–19:00    ⌖ Gulberg III, Lahore            EN | اردو
──────────────────────────────────────────────────────────────────────────────
Shifa Dental        Treatments ▾   Our dentists   Prices   Insurance        [ Book an appointment ]`,
    bestFor: ["health-clinic", "law-consulting", "real-estate", "automotive", "fitness-gym", "edtech", "beauty-skincare", "hotel-travel"],
    personality: ["trustworthy", "clear", "calm", "practical", "friendly", "professional"],
    avoidWhen: "The business has no phone line people should call, or the strip would repeat what the hero already says.",
    excludeWhen: ["no-phone"],
    studiedFrom: "Clinic, law-firm and dealership headers with a contact strip (phone, hours, address) above the main bar; Call and Book buttons in the phone bar.",
  },
  {
    id: "announcement-shop",
    family: "utility",
    name: "Announcement bar over a shop header",
    summary: "A one-line announcement (free delivery over Rs 5,000, the sale's last day) above a shop header with the categories, a search field and the bag with its count; the announcement can be dismissed and never rotates on its own.",
    layout: "two-tier",
    scroll: "sticky",
    stage: "light",
    needs: ["cart", "announcement", "catalog"],
    links: [4, 7],
    onPhoto: "no",
    layers: ["the page", "the announcement strip (36px, brand colour)", "the shop bar: logo, categories, search, account, bag", "the bag's count badge"],
    bar: "Announcement 36px, centred text and a link, a 44px close button at the right. Shop bar 64–72px: logo left, 4–7 categories, then a search field (or icon), account and the bag with a count at the right. Only the shop bar sticks.",
    linkStyle: "Categories 14–15px medium; the current category underlined; Sale in the accent only if there is a sale.",
    action: "The bag: an icon with a visible count badge (and 'Bag (2)' as text for screen readers); opening it shows a cart drawer, not a new page.",
    opens: "A category may open a mega panel on click (see mega-columns); the bag opens a cart drawer from the right.",
    type: "Body face; announcement 13–14px medium.",
    colour: "Announcement in the brand's dark colour or the accent; the bar on the page colour; the count badge in the accent with 3:1 against the bar.",
    mobile: {
      menu: "drill-in",
      also: ["drawer", "accordion"],
      bar: "Announcement on one line (shortened, never a marquee); then Menu, logo, search and bag with its count.",
      opened: ["close and a search field at the top", "categories as 56px rows that drill into their sub-categories", "account, orders and help", "the currency or country at the bottom"],
      tap: "Bag, search and Menu 44×44px; the announcement's close 44px; category rows 56px.",
      tablet: "Categories collapse to Menu below 1024px; search stays an icon.",
      watch: "Auto-rotating announcements (three messages cycling) on a phone: nobody can read or tap them in time.",
    },
    motion: "The count badge pops once (scale 1 → 1.15 → 1, 300ms) when something is added; reduced motion: no pop.",
    a11y: "The announcement is a <div> with its link, outside the nav; dismissing it is remembered; the badge count is in the bag link's accessible name ('Bag, 2 items') and an aria-live polite region announces additions. In the drill-in menu, each level's Back row and heading take focus when it slides in, and Esc closes the whole menu.",
    wireframe: `           Free delivery across Pakistan over Rs 5,000 · Returns within 14 days    ✕
────────────────────────────────────────────────────────────────────────────────
MAHRANG      New in   Women   Men   Unstitched   Sale        [⌕ Search lawn, kurta…]   ♡  Bag (2)`,
    bestFor: ["fashion-ecommerce", "beauty-skincare", "jewelry", "kids-toys", "furniture-home", "coffee-cafe"],
    personality: ["commerce", "practical", "warm", "clear", "friendly", "modern"],
    avoidWhen: "The site doesn't sell online, or the announcement would be filler ('Welcome to our store').",
    studiedFrom: "Store headers with a one-line promo strip, categories, an inline search field and a bag with a count; drill-in category menus on phones.",
  },
  {
    id: "reserve-header",
    family: "utility",
    name: "Open-now status and a Reserve button",
    summary: "A hospitality header: the name, four links, a live status ('Open now · until 11pm') and a Reserve button; on phones a bottom action bar holds Call, Directions and Reserve within reach of the thumb.",
    layout: "bar",
    scroll: "sticky",
    stage: "light",
    needs: ["pages", "hours", "booking", "phone"],
    links: [3, 5],
    onPhoto: "ok",
    layers: ["the page or the hero photo", "the bar", "name, links, the status chip, the Reserve button", "on phones: the bottom action bar"],
    bar: "72–80px, edge to edge; name left, links in the middle or after the name, then the status chip (a small dot and 'Open now · until 11pm') and a solid Reserve button at the right.",
    linkStyle: "Body face 15–16px: Menu, Visit, Private dining, Gift cards; the current page underlined.",
    action: "Reserve (or 'Book a class', 'Order pickup') as the solid button; the status chip is a link to hours and the map.",
    opens: "Nothing; Reserve may open a booking sheet or go to the booking provider.",
    type: "The name in the display face; links and status in the body face.",
    colour: "The page colour or over the photo; the status dot green when open and grey when closed, always with the words.",
    mobile: {
      menu: "fullscreen",
      also: ["bottom-sheet", "drawer"],
      bar: "Name left, Menu right; a bottom action bar (64px plus the safe area) holds Call, Directions and Reserve, always visible.",
      opened: ["close", "links at 32px", "hours for each day and the address", "Instagram and the phone number"],
      tap: "Bottom bar buttons are a third of the width each, 56px tall, icon + word; Menu 44×44px.",
      tablet: "The status chip moves under the name; the bottom bar stays until 1024px.",
      watch: "The bottom bar covering the page's own last button and the cookie banner; pad the page's bottom by its height.",
    },
    motion: "None beyond the menu fade (200ms); the status updates without animation.",
    a11y: "The status is text ('Open now, until 11pm'), not only a coloured dot; the bottom bar is a <nav aria-label=\"Quick actions\"> with three labelled links. The full-screen menu traps focus and closes on Esc.",
    wireframe: `Bundu Khan        Menu   Visit   Private dining   Gift cards     ● Open now · until 11pm   [ Reserve ]
...phone, bottom of screen:  [ ☎ Call ]  [ ⌖ Directions ]  [ Reserve ]`,
    bestFor: ["restaurant", "coffee-cafe", "fitness-gym", "hotel-travel", "beauty-skincare", "event-conference"],
    personality: ["warm", "friendly", "practical", "inviting", "lively", "local"],
    avoidWhen: "The business keeps no regular hours or doesn't take bookings or calls.",
    studiedFrom: "Restaurant and café headers with an open-now status and a Reserve button; phone layouts with a bottom bar of Call, Directions and Book.",
  },

  // ---------------- mega ----------------
  {
    id: "mega-columns",
    family: "mega",
    name: "Store mega menu with a photo",
    summary: "Each top category opens a full-width panel under the bar: three or four columns of sub-categories under small headings and one photo card for the edit of the season; it opens on click (and on hover after a delay), and closes on Esc.",
    layout: "mega",
    scroll: "sticky",
    stage: "light",
    needs: ["catalog", "cart", "photos"],
    links: [4, 7],
    onPhoto: "no",
    layers: ["the page, dimmed 20% while a panel is open", "the bar", "the open panel: full width, the page colour, a hairline at top", "columns of links; the photo card at the right"],
    bar: "64–72px; logo left, top categories in the middle, search, account and bag right; a panel 360–440px tall drops under the bar for the open category.",
    linkStyle: "Top categories 14–15px medium with a small chevron that rotates when open; panel headings 12px uppercase; panel links 15px at 36px rows; the open category underlined.",
    action: "The bag with its count, as in any store; inside the panel, the photo card links to one curated edit.",
    opens: "A full-width panel per category: 3–4 columns of 5–8 links, 'Shop all Women' as the first link, one photo card (4:5) with a two-word caption.",
    type: "Body face; headings in small capitals.",
    colour: "The panel in the page colour with an overlay shadow; the page behind dimmed by a 20% scrim.",
    mobile: {
      menu: "drill-in",
      also: ["accordion"],
      bar: "Menu, logo, search and bag with its count.",
      opened: ["close and search at the top", "top categories as 56px rows with a chevron", "tapping one slides in its sub-categories with Back and the category name", "the photo card as a wide tile at the bottom of each level"],
      tap: "Every row 56px; Back is a full-width 48px row.",
      tablet: "Panels open on tap with two columns and no photo from 768px to 1024px.",
      watch: "Squeezing the desktop columns into an accordion of accordions; three levels of folding on a phone lose people.",
    },
    motion: "The panel fades and drops 8px in 180ms; switching between categories swaps the content without closing; reduced motion: instant.",
    a11y: "Each category is a <button aria-expanded aria-controls> next to (or containing) its link; the panel is a plain region, not a menu role; Esc closes and returns focus to the category button; Tab moves through the panel's links in order.",
    wireframe: `MAHRANG     New in   Women ▴   Men   Home   Sale              ⌕   ♡   Bag (2)
┌───────────────────────────────────────────────────────────────────────────────┐
│ CLOTHING          UNSTITCHED        ACCESSORIES       ┌───────────────┐        │
│ Shop all Women    Lawn 3-piece      Dupattas          │   [ photo ]   │        │
│ Kurtas            Khaddar           Bags              │ The winter    │        │
│ Co-ords           Chiffon           Jewellery         │ edit →        │        │
└───────────────────────────────────────────────────────────────────────────────┘`,
    bestFor: ["fashion-ecommerce", "furniture-home", "beauty-skincare", "jewelry", "kids-toys", "automotive"],
    personality: ["commerce", "organised", "editorial", "practical", "premium"],
    avoidWhen: "Fewer than about 15 pages under the top level; a panel of six links is a dropdown dressed up.",
    studiedFrom: "Fashion and furniture mega menus with columns of categories and one editorial photo card; drill-in category panels on phones.",
  },
  {
    id: "mega-products",
    family: "mega",
    name: "Products menu with descriptions",
    summary: "A software header whose Product and Solutions links open a panel of items, each an icon, a name and a one-line description, with a featured card (a new release, a customer story) on the right.",
    layout: "mega",
    scroll: "sticky",
    stage: "light",
    needs: ["products", "cta"],
    links: [4, 6],
    onPhoto: "no",
    layers: ["the page", "the bar", "the open panel (a card under the bar or full width)", "items in two columns: icon, name, one line", "a featured card on the right"],
    bar: "64px; logo left, Product ▾, Solutions ▾, Customers, Pricing, Docs; 'Sign in' as a text link and one solid button right.",
    linkStyle: "Top links 15px medium, the group links with a chevron; items in the panel: name 15px medium, description 13–14px at 60% ink, 64px tall rows with a 32px line icon.",
    action: "A solid 'Start free' (or 'Book a demo') button; 'Sign in' as text before it.",
    opens: "A panel 640–900px wide aligned under its link (or full width): 4–8 items in two columns, a short footer row ('See all integrations →'), and one featured card with a small image.",
    type: "Body face; descriptions one line each.",
    colour: "Panel in the surface colour with the overlay shadow and 1px border; icons in one colour, not a rainbow.",
    mobile: {
      menu: "accordion",
      also: ["drill-in", "drawer"],
      bar: "Logo left, the button ('Start free') and Menu right.",
      opened: ["close", "Product and Solutions as 56px rows that open their items (name and one line each)", "the plain links", "Sign in and the button full width at the bottom"],
      tap: "Group rows 56px; item rows 56px with the description under the name.",
      tablet: "Panels open on tap, one column.",
      watch: "Keeping the icons and the featured card on phones; they push the main links off the screen.",
    },
    motion: "The panel fades and moves 6px in 160ms; moving between Product and Solutions morphs the panel's size; reduced motion: instant swap.",
    a11y: "Group links are <button aria-expanded> disclosures, not role=\"menu\" (that's for application menus); items are links with the description inside the link text; Esc closes and returns focus.",
    wireframe: `◆ Ledgerly    Product ▾   Solutions ▾   Customers   Pricing   Docs      Sign in   [ Start free ]
            ┌──────────────────────────────────────────────────────────┐
            │ ▣ Invoicing        Send FBR-ready invoices │ ┌──────────┐ │
            │ ▣ Payroll          Pay staff on the 1st    │ │ New: bank│ │
            │ ▣ Expenses         Snap receipts, done     │ │ feeds →  │ │
            │ ▣ Reports          P&L your accountant likes└──────────┘ │
            └──────────────────────────────────────────────────────────┘`,
    bestFor: ["saas", "fintech", "developer-tool", "ai-product", "edtech", "nonprofit"],
    personality: ["clear", "organised", "technical", "modern", "trustworthy", "corporate"],
    avoidWhen: "One product with three features; a single Features link (or no menu at all) is clearer.",
    studiedFrom: "SaaS headers with Product and Solutions panels of icon + name + one-line items and a featured release card; accordion menus on phones.",
  },
  {
    id: "category-rail",
    family: "mega",
    name: "A row of categories under the bar",
    summary: "The main bar holds the logo, search and account; a second row under it lists the categories (or neighbourhoods, or departments) as plain words that scroll sideways on phones: everything one tap away, no hidden menu.",
    layout: "two-tier",
    scroll: "condense",
    stage: "light",
    needs: ["catalog", "search"],
    links: [6, 14],
    onPhoto: "no",
    layers: ["the page", "the main bar", "the category row (44–48px) with a hairline under it", "the current category marked with an underline"],
    bar: "Main bar 64px: logo, a search field, account/bag. Category row 44–48px under it with 8–14 categories evenly spaced or left-aligned. On scroll the main bar slides away and the category row sticks (or both stick, condensed to 56px).",
    linkStyle: "Categories 14–15px, the current one bold with a 2px underline; no icons unless the categories are things (cars, rooms) a small icon helps tell apart.",
    action: "Search first; then account and bag (or 'List your property', 'Sell your car' as a quiet outlined button).",
    opens: "Nothing: the categories are the menu.",
    type: "Body face.",
    colour: "The page colour, hairlines between rows, the accent on the current category.",
    mobile: {
      menu: "inline",
      also: ["drill-in", "drawer"],
      bar: "Logo, search icon (or field) and account; under it the category row scrolling sideways with the next one peeking.",
      opened: ["nothing opens for categories; a small Menu (account, help, about) may sit at the right of the main bar"],
      tap: "Category chips 44px tall with 16px side padding; the row scrolls on its own (overscroll-behavior-x: contain).",
      tablet: "The row fits or scrolls; same as phone from 768px.",
      watch: "Wrapping the categories into three lines on a phone; keep one row that scrolls, with a fade or the next item peeking so people know it does.",
    },
    motion: "On scroll the main bar slides up and the category row stays (200ms); reduced motion: both stay.",
    a11y: "The category row is the <nav aria-label=\"Categories\">; the main bar's links are another nav; the current category carries aria-current; the scrolling row is reachable by Tab in order, and the focused chip scrolls into view.",
    wireframe: `Ghar.pk        [⌕ Area, project or developer                 ]        Saved   Sign in   ( List a property )
────────────────────────────────────────────────────────────────────────────────────
 For sale   For rent   New projects   Plots   Commercial   DHA   Bahria Town   Gulberg   Agents
────────────────────────────────────────────────────────────────────────────────────`,
    bestFor: ["real-estate", "fashion-ecommerce", "automotive", "kids-toys", "furniture-home", "edtech", "event-conference"],
    personality: ["practical", "organised", "clear", "commerce", "friendly"],
    avoidWhen: "Fewer than six categories, or a brand site whose visitors don't browse by category.",
    studiedFrom: "Marketplace and property headers with a second row of categories under the search bar that scrolls sideways on phones.",
  },

  // ---------------- overlay ----------------
  {
    id: "fullscreen-type",
    family: "overlay",
    name: "The word Menu and a screen of giant links",
    summary: "The bar holds only the wordmark and the word Menu, on desktop as on phones; opening it covers the screen with the links set huge in the display face, an email and the socials in the corners.",
    layout: "overlay",
    scroll: "fixed",
    stage: "dark",
    needs: ["pages", "work"],
    links: [3, 6],
    onPhoto: "ok",
    layers: ["the page (the work fills it, edge to edge)", "the two-word bar, fixed, mix-blend-mode: difference or a colour that holds on the work", "the overlay: a solid fill", "giant links", "email, socials, location in the corners"],
    bar: "64–80px, no background: the wordmark left, 'Menu' (or 'Menu +') right, both in a colour that holds on every image (difference blend, or a small solid tag behind each).",
    linkStyle: "In the overlay: links at 6–9vw in the display face, tight leading, left-aligned; the current page struck through or prefixed with a dash; hover shifts the other links to 40% opacity.",
    action: "No button in the bar; the overlay's bottom row carries the email (a mailto: link) and 'Start a project'.",
    opens: "The full-screen overlay: solid ink or the brand colour, the links in the left two-thirds, contact in the bottom row.",
    type: "Display face for the links; body face for the corners.",
    colour: "The overlay in ink or the brand colour with paper type; one accent for hover.",
    mobile: {
      menu: "fullscreen",
      also: ["bottom-sheet"],
      bar: "Wordmark left, 'Menu' right, same as desktop.",
      opened: ["Close where Menu was", "links at 40–48px (about 11vw), one per row", "email and Instagram at the bottom", "the local time or location"],
      tap: "Menu 44×44px; links are full-width 64px rows.",
      tablet: "Links at 9vw.",
      watch: "Links at desktop size wrapping into two lines of half-words at 375px; size them so the longest word fits 335px.",
    },
    motion: "The overlay wipes in from the top (clip-path, 500ms on the page's easing) and the links rise in a 50ms stagger; it closes faster (250ms); reduced motion: a plain fade.",
    a11y: "The overlay is a dialog with the links inside a <nav>; the page behind gets inert; 'Menu' toggles to 'Close' with aria-expanded; a blended bar still has a focus ring that shows on every image.",
    wireframe: `Kaarkhana                                                              Menu +
...open:
  Work
  Studio
  Services                                         hello@kaarkhana.pk
  Journal                                          Instagram   Behance
  Contact                                          Lahore 14:32`,
    bestFor: ["creative-agency", "designer-portfolio", "photographer-portfolio", "architecture-studio", "music-artist", "fashion-ecommerce", "wedding"],
    personality: ["bold", "editorial", "minimal", "dramatic", "confident", "brutal"],
    avoidWhen: "A business whose visitors need the links in view (a clinic, a store, a SaaS with pricing) or a brand whose display face is quiet at large sizes.",
    studiedFrom: "Agency and portfolio sites with only the name and 'Menu' in the bar and an overlay of huge display-face links with contact in the corners.",
  },
  {
    id: "overlay-preview",
    family: "overlay",
    name: "Menu with a picture of each place",
    summary: "The menu opens over the page in two halves: the links on one side and, on the other, a photo that changes to show each link's place as you hover or focus it (the dining room, the rooms, the roastery), with the address under the links.",
    layout: "overlay",
    scroll: "fixed",
    stage: "dark",
    needs: ["pages", "photos"],
    links: [4, 6],
    onPhoto: "ok",
    layers: ["the page", "the bar: logo, Book, Menu", "the overlay fill", "links in the left half", "the preview photo in the right half, one per link", "address and hours under the links"],
    bar: "72–80px; logo left; Book (outlined) and Menu right; transparent over the hero, solid once scrolled.",
    linkStyle: "In the overlay: links at 48–64px in the display face; hovering or focusing one swaps the preview photo and dims the others; the current page has a small marker.",
    action: "Book or Reserve stays in the bar and is repeated as a button under the links.",
    opens: "The overlay: the left 6 columns hold links and the address; the right 5 columns hold a 4:5 photo that cross-fades per link.",
    type: "Display face for links; body face for the address.",
    colour: "The overlay in the brand's dark colour; photos in their real colours.",
    mobile: {
      menu: "fullscreen",
      also: ["drawer"],
      bar: "Logo left, Book and Menu right.",
      opened: ["Close", "links at 36px", "a small photo strip of the places (or none)", "address, hours and phone", "Book full width"],
      tap: "Menu 44×44px; link rows 60px.",
      tablet: "The preview shrinks to a third; below 900px it drops.",
      watch: "Relying on hover for the preview; on phones there is no hover, so the photo either goes or becomes a small strip.",
    },
    motion: "The overlay fades in (300ms) and the photos cross-fade (400ms) with a slight scale from 1.04; reduced motion: no scale, instant swap.",
    a11y: "The preview photos are decorative (alt=\"\") because the link says the place; the swap happens on focus as well as hover so keyboard users see it.",
    wireframe: `Delta Roasters                                              [ Book a tasting ]   Menu
...open:
  Coffee           ┌───────────────────────┐
  Roastery  ←      │   [ roastery photo ]  │
  Cafés            │                       │
  Wholesale        └───────────────────────┘
  12 MM Alam Rd, Lahore · Open 8–23`,
    bestFor: ["coffee-cafe", "restaurant", "hotel-travel", "architecture-studio", "wedding", "real-estate", "fitness-gym", "jewelry"],
    personality: ["warm", "cinematic", "editorial", "inviting", "luxurious", "calm"],
    avoidWhen: "The brand doesn't have a real photo for every link, or there are more than six links.",
    studiedFrom: "Café, hotel and studio menus that open into two halves, links on one side and a photo of each place swapping on hover.",
  },
  {
    id: "side-panel-chapters",
    family: "overlay",
    name: "A side panel of numbered chapters",
    summary: "Menu opens a panel from the right (about 40% of the screen) with the site's chapters numbered large, then the plain links, the language switch and the socials; the bar keeps the logo, a ticket or join button, the language and Menu.",
    layout: "overlay",
    scroll: "sticky",
    stage: "dark",
    needs: ["pages", "cta"],
    links: [4, 8],
    onPhoto: "ok",
    layers: ["the page, dimmed", "the bar: logo, the action, EN / UR, Menu", "the side panel from the right", "numbered chapters, then plain links, then socials"],
    bar: "72–80px; logo left; the action (Tickets, Join, Donate), a language switch (EN / اردو) and Menu right.",
    linkStyle: "Chapters at 36–48px in the display face with numbers 01–05 in mono; plain links under them at 16px; the current chapter in the accent.",
    action: "A solid Tickets / Join / Donate button in the bar, repeated in the panel.",
    opens: "A panel 40vw wide (min 420px) sliding from the right with the page dimmed 50% behind it.",
    type: "Display face for chapters; mono for numbers; body face for the rest.",
    colour: "Panel in the brand colour or ink; the page dimmed with a scrim.",
    mobile: {
      menu: "drawer",
      also: ["fullscreen", "bottom-sheet"],
      bar: "Logo left; the action and Menu right; the language switch moves into the panel.",
      opened: ["Close", "numbered chapters at 32px", "plain links", "language switch as two 44px buttons", "socials and the action full width"],
      tap: "Menu 44×44px; chapter rows 64px; language buttons 44px each.",
      tablet: "Panel 60vw.",
      watch: "The language switch as two tiny letters in the phone bar; move it into the panel as full words.",
    },
    motion: "The panel slides in (350ms) and the chapters rise in a 60ms stagger; it slides out in 200ms; reduced motion: it appears.",
    a11y: "The language switch uses lang and hreflang on each link and names each language in itself ('English', 'اردو'); the panel is a dialog with focus trapped.",
    wireframe: `SAFAR FEST 27        [ Tickets ]   EN | اردو   Menu
                                  ┌──────────────────────────┐
                                  │ 01  Line-up              │
                                  │ 02  Venue & travel       │
                                  │ 03  Tickets              │
                                  │ About · Press · Contact  │
                                  │ Instagram  YouTube       │
                                  └──────────────────────────┘`,
    bestFor: ["music-artist", "event-conference", "nonprofit", "hotel-travel", "fitness-gym", "creative-agency", "automotive"],
    personality: ["bold", "lively", "editorial", "dramatic", "confident", "playful"],
    avoidWhen: "A plain service business with four pages; the chapters become theatre.",
    studiedFrom: "Festival, artist and campaign sites with a right-hand panel of large numbered chapters, a ticket button and a language switch in the bar.",
  },

  // ---------------- side ----------------
  {
    id: "fixed-sidebar",
    family: "side",
    name: "A fixed column beside the work",
    summary: "The name, a short line and the links sit in a fixed column on the left (220–280px), with the contact at its foot; the work fills the rest of the screen and scrolls past it. The portfolio and studio layout.",
    layout: "sidebar",
    scroll: "fixed",
    stage: "light",
    needs: ["pages", "work"],
    links: [3, 8],
    onPhoto: "no",
    layers: ["the work, scrolling in the right part of the screen", "the fixed column: the page colour, a hairline at its right edge", "name and a one-line bio at the top", "links in the middle", "email and socials at the bottom"],
    bar: "No top bar on desktop: a column 240px wide, full height, fixed; the page content starts after it. Projects can be listed in it as a second group.",
    linkStyle: "Body face 15–16px; the current page with a dash before it or in bold; project names in a second group at 14px with years.",
    action: "The email address at the bottom of the column as a link, and 'Available for work from March' as a status line.",
    opens: "Nothing.",
    type: "Body face; the name in the display face or bold body face.",
    colour: "The page colour; ink text; the accent only on the current page.",
    mobile: {
      menu: "fullscreen",
      also: ["top-sheet", "inline"],
      bar: "The column becomes a 56px top bar: the name left, Menu right.",
      opened: ["Close", "the links", "the project list", "email and socials"],
      tap: "Menu 44×44px; rows 52px.",
      tablet: "The column narrows to 200px; below 900px it becomes the top bar.",
      watch: "Keeping a 240px column on a 375px screen, or stacking the whole column above the work so people scroll past the bio before seeing anything.",
    },
    motion: "None; the column holds still while the work moves.",
    a11y: "The column is the <header> with <nav aria-label=\"Main\">; the skip link jumps past it to the work. On phones the menu is a dialog: focus in, Esc out, focus back to Menu.",
    wireframe: `┌──────────────┬───────────────────────────────────────────────┐
│ Hina Qureshi │                                               │
│ Brand and    │        [ project image ]                      │
│ type design. │                                               │
│              │                                               │
│ — Work       │        [ project image ]                      │
│   Index      │                                               │
│   About      │                                               │
│ hina@…       │                                               │
└──────────────┴───────────────────────────────────────────────┘`,
    bestFor: ["designer-portfolio", "photographer-portfolio", "architecture-studio", "creative-agency", "developer-tool", "music-artist"],
    personality: ["minimal", "editorial", "calm", "quiet", "structured", "personal"],
    avoidWhen: "A business page with a booking flow, or wide work that needs the full width of the screen.",
    studiedFrom: "Portfolio sites with a fixed left column of name, bio, links and email beside a scrolling column of work; docs-like studio sites.",
  },
  {
    id: "scrollspy-index",
    family: "side",
    name: "A side index that marks where you are",
    summary: "On a long one-page site, a small index of the page's own sections sits fixed at the side (or under the bar) and marks the section on screen as you scroll; the top bar stays slim with the logo and the one action.",
    layout: "sidebar",
    scroll: "fixed",
    stage: "light",
    needs: ["sections", "cta"],
    links: [4, 8],
    onPhoto: "ok",
    layers: ["the page", "the slim top bar: logo and the action", "the section index fixed at the left (or right) edge, vertically centred", "the current section's marker"],
    bar: "Top bar 56–64px with the logo and one button; the index is a fixed list of 4–8 section names at 13px with a short line before each, the current one longer and in ink.",
    linkStyle: "Index items 13–14px; current section: the line grows from 12px to 32px and the label goes to full ink; others at 50% ink.",
    action: "One button in the top bar: Register, Donate, Get tickets.",
    opens: "Nothing; the index links scroll to the sections.",
    type: "Body face; index in small text or mono.",
    colour: "Index in ink at 50% on light pages; on dark sections it switches with them (or carries its own small backing).",
    mobile: {
      menu: "top-sheet",
      also: ["inline", "bottom-sheet"],
      bar: "Logo left, the button right; under the bar, a 'Jump to: Programme ▾' row showing the current section.",
      opened: ["the sections as 52px rows with the current one marked", "the button full width"],
      tap: "The jump row is 48px tall and full width; section rows 52px.",
      tablet: "The side index hides below 1100px and the jump row takes over.",
      watch: "A fixed side index overlapping the content on narrower laptops; hide it when the content column comes within 32px.",
    },
    motion: "The current marker grows (200ms) as sections change; smooth scroll for the jumps unless reduced motion is set.",
    a11y: "IntersectionObserver sets aria-current=\"true\" on the visible section's link; jumping moves focus to the section heading (tabindex=\"-1\") so screen readers follow; scroll-padding-top equals the bar.",
    wireframe: `TEDxLahore '27                                                       [ Get tickets ]
 ── Speakers
 ──────── Programme   ←  (current)
 ── Venue                   [ the Programme section ]
 ── Partners
 ── FAQ`,
    bestFor: ["event-conference", "nonprofit", "architecture-studio", "edtech", "real-estate", "ai-product", "law-consulting"],
    personality: ["structured", "clear", "editorial", "calm", "precise"],
    avoidWhen: "A multi-page site (the index is for one long page) or fewer than four sections.",
    studiedFrom: "Event and report pages with a fixed side index of the page's sections that tracks the scroll; 'jump to' rows under the bar on phones.",
  },

  // ---------------- search ----------------
  {
    id: "search-first",
    family: "search",
    name: "Search in the middle of the header",
    summary: "The header's centre is a wide search field with the fields people search by (area, type, budget); the links shrink to the edges. On phones the field becomes a full-width button that opens a search sheet.",
    layout: "search",
    scroll: "sticky",
    stage: "light",
    needs: ["search", "catalog"],
    links: [2, 5],
    onPhoto: "no",
    layers: ["the page", "the bar", "logo left", "the search field: 2–3 segments and a search button", "saved, account and the action right"],
    bar: "72–80px; logo left; a search field 480–640px wide in the middle, segmented (Where · Type · Budget) with a round search button; Saved, Sign in and an outlined 'List your car / property' right.",
    linkStyle: "Few links, 14–15px, at the edges; the search segments' labels in 12px above their values.",
    action: "Search is the action; the secondary action (sell, list, enquire) as an outlined button.",
    opens: "Each segment opens a small panel on click (area suggestions, a type list, a budget range); Enter searches.",
    type: "Body face.",
    colour: "The field in the surface colour with a 1px border and the overlay shadow on focus; the search button in the accent.",
    mobile: {
      menu: "search-sheet",
      also: ["drawer"],
      bar: "Logo left, Menu right; under them a full-width 52px 'Search area, type, budget' field-button.",
      opened: ["tapping the field opens a full-screen sheet: the input focused at the top", "recent searches and popular areas", "type and budget as chip rows", "a 52px Show results button at the bottom"],
      tap: "The field-button 52px; chips 44px; results button 52px full width.",
      tablet: "The segmented field fits from 900px; below, the phone field.",
      watch: "Shrinking the three-segment field into 375px; the segments become unreadable. Make it one button that opens the sheet.",
    },
    motion: "The sheet slides up (260ms); focusing the desktop field widens it slightly (200ms); reduced motion: no slide.",
    a11y: "A <form role=\"search\"> with a real label per segment; suggestions use the combobox pattern (aria-expanded, aria-activedescendant); the phone sheet is a dialog whose input gets focus.",
    wireframe: `Ghar.pk     ┌ Where ──────────┬ Type ─────┬ Budget ─────────┬───┐     Saved   Sign in   ( List a property )
            │ DHA Phase 6     │ House     │ Rs 3–5 crore    │ ⌕ │
            └─────────────────┴───────────┴─────────────────┴───┘`,
    bestFor: ["real-estate", "automotive", "hotel-travel", "edtech", "event-conference", "furniture-home"],
    personality: ["practical", "clear", "modern", "commerce", "organised"],
    avoidWhen: "There is nothing to search (a brand site with five pages), or the hero itself is the search.",
    studiedFrom: "Property, car and travel headers with a segmented search field in the middle and the links pushed to the edges; full-screen search sheets on phones.",
  },
  {
    id: "command-palette",
    family: "search",
    name: "⌘K search and the docs in reach",
    summary: "A developer-tool header: logo, Docs, Changelog, Pricing, a search button that shows ⌘K and opens a command palette over the page, the GitHub stars as a link, and a small solid button.",
    layout: "search",
    scroll: "sticky",
    stage: "dark",
    needs: ["docs", "search", "cta"],
    links: [3, 5],
    onPhoto: "no",
    layers: ["the page", "the bar with a hairline", "logo and version tag", "links", "the search button with its ⌘K chip", "GitHub link with the star count", "the button"],
    bar: "56–64px; logo with a small version tag (v2.4) left; Docs, Changelog, Pricing, Blog; a 240px search button reading 'Search docs… ⌘K'; GitHub with stars; a small solid 'Get started' or 'Install'.",
    linkStyle: "Body face 14px; current page in full ink, others at 70%; the ⌘K chip in mono in a 1px box.",
    action: "A small solid button ('Install', 'Start building') and the GitHub link as the social proof.",
    opens: "⌘K (Ctrl K) or the search button opens a palette centred near the top: a focused input, grouped results (Docs, API, Pages), arrow keys to move, Enter to go, Esc to close.",
    type: "Body face; mono for the shortcut and the version.",
    colour: "Dark bar on a dark page or light on light; the palette in the surface colour with the overlay shadow.",
    mobile: {
      menu: "search-sheet",
      also: ["drawer", "fullscreen"],
      bar: "Logo left; a search icon button and Menu right (no ⌘K chip on touch).",
      opened: ["search opens the palette full screen with the input focused", "Menu opens a drawer: Docs (with its sections), Changelog, Pricing, GitHub, the button"],
      tap: "Search and Menu 44×44px; palette results 52px rows.",
      tablet: "The search button shortens to an icon below 900px.",
      watch: "Showing '⌘K' to phone users and Windows users; show Ctrl K on Windows and nothing on touch.",
    },
    motion: "The palette scales from .98 and fades in 150ms; results update without animation; reduced motion: fade only.",
    a11y: "The palette is a modal dialog with a combobox input and a listbox of results (aria-activedescendant); the shortcut is announced in the button's label ('Search docs, Control K'); focus returns to the button.",
    wireframe: `▲ Kalam  v2.4     Docs   Changelog   Pricing   Blog      [ ⌕ Search docs…   ⌘K ]   ★ 12.4k   [ Install ]
...⌘K:     ┌──────────────────────────────────────┐
           │ ⌕ webhooks|                          │
           │ DOCS   Webhooks · Retries · Signing  │
           │ API    POST /webhooks                │
           └──────────────────────────────────────┘`,
    bestFor: ["developer-tool", "saas", "ai-product", "fintech", "edtech"],
    personality: ["technical", "precise", "minimal", "modern", "dark", "fast"],
    avoidWhen: "There are no docs or no content to search; a palette that only lists four pages is a gimmick.",
    studiedFrom: "Developer-tool headers with a ⌘K search button, version tag and GitHub stars; command palettes with grouped results.",
  },

  // ---------------- thumb ----------------
  {
    id: "bottom-tab-bar",
    family: "thumb",
    name: "A bottom tab bar on phones",
    summary: "On phones the main destinations (four, plus More) live in a tab bar fixed to the bottom of the screen, icon over a short word, like an app; on desktop the same destinations are a plain top bar, so both read as one site.",
    layout: "bottom",
    scroll: "fixed",
    stage: "light",
    needs: ["pages"],
    links: [3, 5],
    onPhoto: "ok",
    layers: ["the page", "desktop: a top bar with the same destinations", "phone: the bottom tab bar (64px plus the safe area) with a hairline on top", "each tab: icon over label", "the current tab marked"],
    bar: "Desktop: 64–72px top bar with logo, the same 4–5 destinations and the action. Phone: the top bar shrinks to the logo and one utility; a bottom bar holds the destinations.",
    linkStyle: "Tabs: a 24px line icon over an 11–12px label, both always shown; the current tab in ink or the accent with a filled icon and a small bar above; others at 60% ink.",
    action: "On phones the action is the middle tab or a small button in the top bar (Order, Book); never a floating button over the tab bar.",
    opens: "'More' opens a bottom sheet with the remaining pages.",
    type: "Body face; labels short (one word).",
    colour: "The tab bar in the page or surface colour with a hairline; the current tab in the accent.",
    mobile: {
      menu: "tab-bar",
      also: ["bottom-sheet"],
      bar: "Top: logo and one utility (bag, call). Bottom: Home, Menu/Shop, Book, Visit, More.",
      opened: ["More opens a bottom sheet: the other pages as 52px rows", "contact and hours", "a close handle"],
      tap: "Each tab is a fifth of the width and 56px tall plus the safe area; labels never drop.",
      tablet: "The tab bar stays to 768px; above that the desktop top bar.",
      watch: "Icons without labels, more than five tabs, and the tab bar covering the page's last button; add padding-bottom equal to its height.",
    },
    motion: "None for the tab bar (it never hides); the More sheet slides up (260ms); reduced motion: appears.",
    a11y: "The tab bar is a <nav aria-label=\"Main\"> of links (not role=tablist, these are pages) with aria-current on the current one; icons are aria-hidden and the label is the name.",
    wireframe: `desktop:  Chai Wala     Menu   Order   Locations   Rewards               [ Order now ]
phone, bottom:
 ┌──────────────────────────────────────────────┐
 │  ⌂ Home   ☕ Menu   [ Order ]   ⌖ Visit   ≡ More │
 └──────────────────────────────────────────────┘`,
    bestFor: ["restaurant", "coffee-cafe", "fitness-gym", "edtech", "ai-product", "kids-toys", "event-conference"],
    personality: ["friendly", "practical", "playful", "modern", "app-like"],
    avoidWhen: "An editorial or portfolio site, or more than five real destinations.",
    studiedFrom: "Mobile web and app-like sites with a bottom tab bar of icon + label and a More sheet; cafés and gyms with Order or Book as the middle tab.",
  },
  {
    id: "thumb-dock",
    family: "thumb",
    name: "A floating dock at the bottom",
    summary: "The navigation lives in a small dock floating at the bottom centre of the screen on every width: the logo mark, Menu and the one action. Menu opens a sheet of links rising from the dock, within thumb reach.",
    layout: "bottom",
    scroll: "fixed",
    stage: "glass",
    needs: ["pages"],
    links: [3, 7],
    onPhoto: "ok",
    layers: ["the page (the first screen has no top bar at all)", "the dock: a rounded bar 56px tall, 24px from the bottom, blurred fill", "logo mark, Menu, the action inside it", "the sheet that rises above it"],
    bar: "No top bar; the logo sits in the hero's corner as part of the page. The dock is fixed at bottom 24px, centred, 320–420px wide, radius 16px or a full pill.",
    linkStyle: "In the sheet: links 24–32px in the display face, left-aligned, the current one with a dot; the sheet is as wide as the dock or 480px.",
    action: "The action inside the dock at the right (Book, Contact, Let's talk) as a solid small button.",
    opens: "The sheet rises from the dock (the dock becomes its bottom edge), holding the links, the email and the socials.",
    type: "Display face in the sheet; body face in the dock.",
    colour: "Dock in ink at 85% with blur and paper text, or the reverse; the action in the accent.",
    mobile: {
      menu: "bottom-sheet",
      also: ["fullscreen"],
      bar: "The dock spans the width minus 16px each side at the bottom: logo mark, Menu, the action.",
      opened: ["the sheet rises from the dock: links as 56px rows", "email and socials", "Menu becomes Close in the same place"],
      tap: "Dock buttons 44px tall; sheet rows 56px; the dock clears the home indicator with env(safe-area-inset-bottom).",
      tablet: "Same as phone.",
      watch: "The dock covering the cookie banner, a chat button or the page's own bottom buttons; stack them, never overlap.",
    },
    motion: "The dock fades in after the first scroll (or is there from the start); the sheet grows upward (280ms) and closes faster; reduced motion: appears.",
    a11y: "The dock is the <nav aria-label=\"Main\">; the skip link still comes first in the HTML even though the dock is at the bottom; the sheet is a dialog with focus trapped and Esc to close.",
    wireframe: `[ the hero fills the screen, logo in its corner ]

                ┌──────────────────────────────────┐
                │ ◆    Menu ⌃          [ Let's talk ] │
                └──────────────────────────────────┘`,
    bestFor: ["designer-portfolio", "creative-agency", "photographer-portfolio", "music-artist", "ai-product", "architecture-studio"],
    personality: ["playful", "modern", "bold", "minimal", "app-like", "confident"],
    avoidWhen: "Visitors expect the menu at the top (a clinic, a law firm, an older audience) or the page has its own bottom bar.",
    studiedFrom: "Portfolio and studio sites with a floating bottom dock (mark, Menu, Contact) that opens a sheet of links upward.",
  },
];

export const getNav = (id: string) => NAV_RECIPES.find((p) => p.id === id);
export const navFamilyOf = (p: NavRecipe) => NAV_FAMILIES.find((f) => f.id === p.family)!;
export const navCount = NAV_RECIPES.length;
export const navFamilyCount = NAV_FAMILIES.length;
