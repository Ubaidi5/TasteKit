import { z } from "zod";

export const briefShape = {
  product: z.string().describe("What it is and what the page is for"),
  audience: z.string().optional().describe("Who will use it"),
  goal: z.string().optional().describe("The one action or feeling the visitor should leave with"),
  pageType: z.string().optional().describe("Landing page, portfolio, dashboard, etc."),
  vibe: z.string().describe("Three words for how it should feel"),
  references: z.string().optional().describe("Sites/brands they love or hate"),
  theme: z.string().optional().describe("light | dark | both | you decide"),
  motion: z.string().optional().describe("none | subtle | expressive | cinematic"),
  brand: z.string().optional().describe("Existing brand colours (hex), logo, fonts"),
  content: z.string().optional().describe("Facts the page needs that the user gave: business name, prices, hours, contact links, photo URLs. Only what goes on the page."),
  stack: z.string().optional().describe("Single HTML file, React + Tailwind, Next.js, ..."),
  hero: z.string().optional().describe("Optional hero from the hero catalog: a recipe id (e.g. photo-annotation-pin), a family id (e.g. peek-band) or its name. Leave empty to let TasteKit pick."),
  footer: z.string().optional().describe("Optional footer from the footer catalog: a recipe id (e.g. scene-photo-sky), a family id (e.g. quiet-line) or its name. Leave empty to let TasteKit pick."),
  features: z.string().optional().describe("Optional features section from the features catalog: a recipe id (e.g. index-preview), a family id (e.g. bento) or its name. Leave empty to let TasteKit pick."),
  testimonials: z.string().optional().describe("Optional testimonials section from the testimonials catalog: a recipe id (e.g. card-deck), a family id (e.g. wall) or its name. Leave empty to let TasteKit pick."),
  process: z.string().optional().describe("Optional how-it-works (process, steps) section from the process catalog: a recipe id (e.g. day-schedule), a family id (e.g. time) or its name. Leave empty to let TasteKit pick."),
  pricing: z.string().optional().describe("Optional pricing section (plans, packages, price list, membership, tickets, fees) from the pricing catalog: a recipe id (e.g. price-matrix), a family id (e.g. calculator) or its name. Leave empty to let TasteKit pick."),
  stats: z.string().optional().describe("Optional stats section (numbers, key figures, impact, metrics, track record) from the stats catalog: a recipe id (e.g. ruled-row), a family id (e.g. charts) or its name. Leave empty to let TasteKit pick; the page only gets one when the brief has real numbers or the niche calls for them."),
  faq: z.string().optional().describe("Optional FAQ section (frequently asked questions, Q&A, help, before you book) from the FAQ catalog: a recipe id (e.g. policy-table), a family id (e.g. topics) or its name. Leave empty to let TasteKit pick; the page only gets one when the niche or the brief has real questions to answer (policies, coverage, eligibility, refunds, visit logistics, doubts about the price)."),
  nav: z.string().optional().describe("Optional header / navigation (top bar, menu, mega menu, phone menu) from the nav catalog: a recipe id (e.g. utility-strip), a family id (e.g. thumb) or its name. Leave empty to let TasteKit pick; every page gets one, with a phone menu paired to it."),
  team: z.string().optional().describe("Optional team section (about, meet the team, our doctors, partners, the chef, founder, our story, advisors, careers) from the team catalog: a recipe id (e.g. clinician-cards), a family id (e.g. founder) or its name. Leave empty to let TasteKit pick; the page gets one when the niche or the brief names the people behind the business, and it only uses faces when the brief says real photos of them exist."),
  work: z.string().optional().describe("Optional work section (portfolio, selected work, case studies, gallery, listings, collection, dishes, before and after, films) from the work catalog: a recipe id (e.g. index-hover-preview), a family id (e.g. grids) or its name. Leave empty to let TasteKit pick; the page gets one when the niche shows its work (studios, portfolios, shops, listings) or the brief asks for one, and it only shows the kind of work the brief has (before and after only with consent)."),
  contact: z.string().optional().describe("Optional contact section (contact us, get in touch, book an appointment, reserve a table, enquire about a listing, project brief, WhatsApp, visit us, branches, RSVP, donate) from the contact catalog: a recipe id (e.g. whatsapp-first), a family id (e.g. book) or its name. Leave empty to let TasteKit pick; the page gets one when the niche has a contact or booking section or the brief asks for one, and it only shows the channels the brief gives (never an invented phone, WhatsApp, address, hours or booking system)."),
  story: z.string().optional().describe("Optional motion story (a scroll-driven product story section: ingredients falling into a bowl, layers building a burger, a can turning through its flavours, a colourway or car configurator, a 360° turn, a product film scrubbed by scroll, a villa walked room by room) from the stories catalog: a recipe id (e.g. flavour-spin), a family id (e.g. tour) or its name, or 'none'. Leave empty to let TasteKit decide; it is only offered when there is a real product, dish or place to stage."),
  background: z.string().optional().describe("Optional background (the surface sections sit on: paper grain, a tonal wash, a soft gradient mesh, a sky by the clock, a dot grid, a blueprint, contour lines, a spotlight on the pointer, a glow behind the product, light rays, window light, drifting colour fields (aurora), a liquid shader gradient, silk or metal folds, a starfield, a dithered or ASCII field, a duotone photo, a photo or video under a wash, frosted glass, terrazzo, marble) from the backgrounds catalog: a recipe id (e.g. mesh-gradient), a family id (e.g. living) or its name, or 'none' for a plain page. Leave empty to let TasteKit pick: a quiet surface for most pages, a living one only at expressive or cinematic motion or when asked."),
  niche: z.string().optional().describe("Optional niche to force when TasteKit's guess is wrong: a niche id (saas, ai-product, fintech, law-consulting, restaurant…; get_niche_playbook with no arguments lists them all) or its name. Leave empty to let TasteKit detect it from the request."),
  style: z.string().optional().describe("Optional visual style (glassmorphism, liquid glass, aurora, bento grid, neubrutalism, claymorphism, neumorphism, skeuomorphism, flat, material, minimal) or 'none' / 'you decide'"),
};

export const BriefSchema = z.object(briefShape);
export type { Brief } from "./brief-utils.js";

export { motionLevel, themeChoice, tokenize, type MotionLevel } from "./brief-utils.js";
