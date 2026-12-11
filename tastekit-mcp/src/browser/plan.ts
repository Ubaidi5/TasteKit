// The Brief Playground's view of one decision: the engine's real output for a one-line brief, flattened into
// plain data the page can draw (niche, direction and its reasons, every section in order with the recipe picked
// for it, what was left out, type, colour, motion). It only reads what decide() and composeDNA() return; nothing
// here decides anything. The same module runs in node (scripts/unit.mjs compares it with the browser bundle) and
// in the bundle (scripts/build-playground.mjs), so the two can't drift. The full text decide_design answers is in
// spec.ts, a separate bundle the page loads only when asked.

import { CONTACT_FAMILIES } from "../data/contact.js";
import { FAQ_FAMILIES } from "../data/faq.js";
import { FEATURE_FAMILIES } from "../data/features.js";
import { FOOTER_FAMILIES } from "../data/footers.js";
import { HERO_FAMILIES } from "../data/heroes.js";
import { NAV_FAMILIES } from "../data/nav.js";
import { PRICING_FAMILIES } from "../data/pricing.js";
import { PROCESS_FAMILIES } from "../data/process.js";
import { STATS_FAMILIES } from "../data/stats.js";
import { STORY_FAMILIES } from "../data/stories.js";
import { TEAM_FAMILIES } from "../data/team.js";
import { TESTIMONIAL_FAMILIES } from "../data/testimonials.js";
import { WORK_FAMILIES } from "../data/work.js";
import { BG_FAMILIES } from "../data/backgrounds.js";
import { backgroundWhere, paletteVars } from "../lib/backgrounds.js";
import { themeChoice } from "../lib/brief-utils.js";
import { composeDNA, type DesignDNA } from "../lib/compose.js";
import { decide, type Decided } from "../lib/decide.js";

export interface PlanSection {
  slot: string;
  label: string;
  id: string;
  name: string;
  /** the recipe's family in its catalog, when the section comes from a catalog */
  family?: string;
  /** the engine's reasons for this recipe (catalog sections only) */
  why: string[];
  /** the phone plan, one line */
  phone?: string;
  /** the recipe in its lab: folder and anchor */
  lab?: { dir: string; name: string; anchor: string };
  /** what the section must carry for this niche (layout-library sections) */
  note?: string;
  /** the runner-up recipe the engine passed over */
  runnerUp?: string;
  /** a signature scroll moment runs on this section */
  moment?: { id: string; name: string };
  images?: number;
}

export interface PlanFont { family: string; category: string; classification: string; source: string; weights: number[] }

export interface Plan {
  request: string;
  variant: number;
  seed: string;
  niche: { id: string; name: string } | null;
  direction: { id: string; name: string; tagline: string; reference: string };
  alternative: { id: string; name: string } | null;
  decisions: Array<{ field: string; value: string; why: string; given: boolean }>;
  sections: PlanSection[];
  leftOut: Array<{ slot: string; label: string; why: string }>;
  moments: Array<{ id: string; name: string; what: string; slot: string; label: string }>;
  type: {
    display: PlanFont; body: PlanFont; mono?: PlanFont;
    contrast: string; pairingId: string;
    setting: { displayWeight?: number; displayTracking?: string; displayCase?: string; bodySize?: string; bodyLineHeight?: number };
    scale: { id: string; ratio: number };
    /** stylesheet URLs that load exactly the faces the spec asks for */
    css: string[];
    alternatives: string[];
  } | null;
  color: {
    mood: { id: string; name: string };
    system: string | null;
    light: Record<string, string>;
    dark: Record<string, string>;
    theme: string;
    /** every token (semantic roles, sources and shades) as hex, in the page's theme: what a background recipe reads */
    vars: Record<string, string>;
  };
  motion: { level: string; system: string | null; easing: string | null };
  /** the surface the sections sit on (none when the brief asks for a plain page) */
  background: {
    id: string; name: string; family: string; kind: string; engine: string;
    where: string; slot: string; live: boolean; still?: string; asked: boolean; from?: string;
    why: string[]; phone: string; alternatives: string[];
    lab: { dir: string; name: string; anchor: string };
  } | null;
  ui: { buttonShape: string; radius: { button: number; input: number; card: number; image: number } };
}

const LABEL: Record<string, string> = {
  nav: "Navigation", hero: "Hero", stats: "Stats", features: "Features", process: "How it works", team: "Team", pricing: "Pricing",
  testimonials: "Testimonials", faq: "FAQ", "contact-booking": "Contact and booking", footer: "Footer", proof: "Proof", story: "Story",
  cta: "Closing call", gallery: "Gallery", "product-grid": "Products", "menu-list": "Menu", "work-index": "Work", "case-study": "Case study",
  "product-detail": "Product detail", "motion-story": "Motion story",
};
export const slotLabel = (slot: string) => LABEL[slot] ?? slot.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

type Fam = { id: string; name: string };
type Mobile = { layout?: string; order?: unknown; menu?: string; bar?: string; height?: string };
interface Catalogued { recipe: { id: string; family: string; name: string; mobile?: Mobile }; why: string[]; alternatives?: Array<{ name: string }> }

/** The catalog-driven parts of the DNA: where each lives, its families and its lab. */
function catalogued(dna: DesignDNA): Array<{ dna: Catalogued; families: Fam[]; lab: [string, string]; menu?: string }> {
  const out: Array<{ dna: Catalogued; families: Fam[]; lab: [string, string]; menu?: string }> = [];
  const add = (x: unknown, families: Fam[], lab: [string, string], menu?: string) => { if (x) out.push({ dna: x as Catalogued, families, lab, menu }); };
  add(dna.nav, NAV_FAMILIES, ["nav-lab", "Nav Lab"], dna.nav.menu);
  add(dna.hero, HERO_FAMILIES, ["hero-lab", "Hero Lab"]);
  add(dna.story, STORY_FAMILIES, ["motion-stories-lab", "Motion Stories Lab"]);
  add(dna.stats, STATS_FAMILIES, ["stats-lab", "Stats Lab"]);
  add(dna.work, WORK_FAMILIES, ["gallery-lab", "Gallery Lab"]);
  add(dna.features, FEATURE_FAMILIES, ["features-lab", "Features Lab"]);
  add(dna.process, PROCESS_FAMILIES, ["how-it-works-lab", "How It Works Lab"]);
  add(dna.team, TEAM_FAMILIES, ["team-lab", "Team Lab"]);
  add(dna.pricing, PRICING_FAMILIES, ["pricing-lab", "Pricing Lab"]);
  add(dna.testimonials, TESTIMONIAL_FAMILIES, ["testimonials-lab", "Testimonials Lab"]);
  add(dna.faq, FAQ_FAMILIES, ["faq-lab", "FAQ Lab"]);
  add(dna.contact, CONTACT_FAMILIES, ["contact-lab", "Contact Lab"]);
  add(dna.footer, FOOTER_FAMILIES, ["footer-lab", "Footer Lab"]);
  return out;
}

function phoneLine(m: Mobile | undefined, menu?: string): string | undefined {
  if (!m) return undefined;
  if (menu) return `${menu.replace(/-/g, " ")} menu. ${m.bar ?? ""}`.trim();
  const order = Array.isArray(m.order) ? (m.order as string[]) : [];
  const head = [m.layout?.replace(/-/g, " "), m.height === "100svh" ? "fills the screen" : ""].filter(Boolean).join(", ");
  return [head, order.slice(0, 4).join(" → ")].filter(Boolean).join(": ") || undefined;
}

const hrefs = (links: string[]) =>
  links.flatMap((l) => [...l.matchAll(/href="(https:\/\/(?:fonts\.googleapis\.com\/css2|api\.fontshare\.com\/v2\/css)[^"]+)"/g)].map((m) => m[1]));

const font = (f: { family: string; category: string; classification: string; source: string; weights: number[] }): PlanFont =>
  ({ family: f.family, category: f.category, classification: f.classification, source: f.source, weights: f.weights });

export function toPlan(request: string, variant: number, d: Decided, dna: DesignDNA): Plan {
  const cats = catalogued(dna);
  const momentBySlot = new Map((dna.motion?.moments ?? []).map((m) => [m.slot, m.moment]));
  const sections: PlanSection[] = dna.layout.sections.map((s) => {
    const c = cats.find((x) => x.dna.recipe.id === s.pattern.id);
    const mo = momentBySlot.get(s.slot);
    const base = { slot: s.slot, label: slotLabel(s.slot), id: s.pattern.id, images: s.pattern.images, ...(mo ? { moment: { id: mo.id, name: mo.name } } : {}) };
    if (!c) {
      return { ...base, name: s.pattern.name, why: [], note: (s.mustHave ?? []).join("; ") || undefined, phone: undefined };
    }
    const r = c.dna.recipe;
    return {
      ...base,
      name: r.name,
      family: c.families.find((f) => f.id === r.family)?.name,
      why: c.dna.why ?? [],
      phone: phoneLine(r.mobile, c.menu),
      lab: { dir: c.lab[0], name: c.lab[1], anchor: r.id },
      runnerUp: c.dna.alternatives?.[0]?.name,
    };
  });
  const ty = dna.typography;
  return {
    request,
    variant,
    seed: dna.seed.toString(36),
    niche: d.niche ? { id: d.niche.id, name: d.niche.name } : null,
    direction: { id: d.direction.id, name: d.direction.name, tagline: d.direction.tagline, reference: d.direction.reference },
    alternative: d.alternative ? { id: d.alternative.id, name: d.alternative.name } : null,
    decisions: d.decisions.map((x) => ({ field: String(x.field), value: x.value, why: x.why, given: x.given })),
    sections,
    leftOut: (dna.layout.leftOut ?? []).map((l) => ({ slot: l.slot, label: slotLabel(l.slot), why: l.why })),
    moments: (dna.motion?.moments ?? []).map((m) => ({ id: m.moment.id, name: m.moment.name, what: m.moment.what, slot: m.slot, label: slotLabel(m.slot) })),
    type: ty
      ? {
          display: font(ty.display), body: font(ty.body), ...(ty.mono ? { mono: font(ty.mono) } : {}),
          contrast: ty.pairing.contrast, pairingId: ty.pairing.id,
          setting: { displayWeight: ty.pairing.setting.displayWeight, displayTracking: ty.pairing.setting.displayTracking, displayCase: ty.pairing.setting.displayCase, bodySize: ty.pairing.setting.bodySize, bodyLineHeight: ty.pairing.setting.bodyLineHeight },
          scale: { id: ty.scale.id, ratio: ty.scale.ratio },
          css: hrefs(ty.cssLinks),
          alternatives: ty.alternatives.map((p) => `${p.display} + ${p.body}`),
        }
      : null,
    color: {
      mood: { id: dna.color.mood.id, name: dna.color.mood.name },
      system: dna.colorSystem?.name ?? null,
      light: { ...dna.color.light } as unknown as Record<string, string>,
      dark: { ...dna.color.dark } as unknown as Record<string, string>,
      theme: themeChoice(d.brief, d.direction.defaultTheme),
      vars: paletteVars(dna.color, themeChoice(d.brief, d.direction.defaultTheme) === "dark" ? "dark" : "light"),
    },
    motion: { level: d.brief.motion ?? "", system: dna.motion?.system.name ?? null, easing: dna.motion?.easing ?? null },
    ui: { buttonShape: String(dna.ui.buttonShape), radius: { ...dna.ui.radius } },
    background: dna.background
      ? {
          id: dna.background.recipe.id, name: dna.background.recipe.name,
          family: BG_FAMILIES.find((f) => f.id === dna.background!.recipe.family)?.name ?? dna.background.recipe.family,
          kind: dna.background.recipe.kind, engine: dna.background.recipe.engine,
          where: backgroundWhere(dna.background), slot: dna.background.slot, live: dna.background.live,
          ...(dna.background.still ? { still: dna.background.still } : {}), asked: dna.background.asked,
          ...(dna.background.from ? { from: dna.background.from } : {}),
          why: dna.background.why, phone: dna.background.recipe.phone, alternatives: dna.background.alternatives.map((a) => a.name),
          lab: { dir: "backgrounds-lab", name: "Backgrounds Lab", anchor: dna.background.recipe.id },
        }
      : null,
  };
}

/** One brief through the engine: the same calls, in the same order, as decide_design. */
export function run(request: string, variant = 0): Plan {
  const d = decide(request, {}, variant);
  return toPlan(request, variant, d, composeDNA(d.brief, d.direction, variant));
}
