// The engine's decisions for 34 briefs × 3 variants (and every direction × 5 products), reduced to what it picked:
// the decision table decide_design prints, the whole plan (src/browser/plan.ts), and every recipe, font, colour and
// motion id in the DNA. scripts/unit.mjs compares a fresh run with decision-snapshot.json, so a change that only
// moves spec text (or trims the browser bundle) provably changes no decision. When a change is MEANT to change
// picks, regenerate it on purpose: `node scripts/decision-snapshot.mjs --write` (after `tsc`), and say why.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { composeDNA } from "../dist/lib/compose.js";
import { decide, formatDecisions } from "../dist/lib/decide.js";
import { DIRECTIONS } from "../dist/data/directions.js";
import { run } from "../dist/browser/plan.js";

export const SNAPSHOT_BRIEFS = [
  "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation",
  "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation",
  "Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing",
  "Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call",
  "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic",
  "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat",
  "website for my bakery in Lahore", "site for my dental clinic in Karachi", "a bold, playful website for my gym",
  "portfolio for a wedding photographer, moody and cinematic", "landing page for a developer tool that lints SQL, free tier then $12 a month", "AI note-taking app for students, 3D hero",
  "boutique hotel in Hunza, book a room", "specialty coffee roaster, subscription $18 a month", "architecture studio in Islamabad, minimal", "yoga studio in Karachi, class passes",
  "fashion label, new collection, shop the look", "a nonprofit animal shelter, adopt or donate", "SaaS for restaurant inventory, scroll animation, animated", "creative agency in Dubai, award-winning, parallax",
  "luxury watch brand, quiet luxury", "kids' toy shop, playful and colourful", "real estate agency in Bahria Town, plots for sale", "crypto wallet, futuristic, webgl",
  "skincare brand with vitamin C serum, Rs 2,500", "barbershop in Islamabad, book a cut", "music festival in Karachi, tickets from Rs 3,000", "craft brewery taproom, events every Friday",
  "home cleaning service, book online, from Rs 2,000", "Chartered accountants in Lahore, tax returns and audit", "a family-run law practice in Lahore, two lawyers, book a consultation",
  "a hospital in Lahore with 46 specialists", "pizza place in Karachi, order on WhatsApp, reservations on WhatsApp too", "fintech app for saving in gold, B2C, Rs 500 to start",
];
export const SNAPSHOT_PRODUCTS = ["GoofyJin — organic coffee shop", "Noor Studio — architecture studio", "Ledgerly — B2B accounting SaaS",
  "Kaarkhana — branding agency with fixed project prices", "Shifa Dental — dental clinic in Lahore, 12,000 patients since 2009"];

const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const SECTIONS = ["nav", "hero", "story", "stats", "work", "features", "process", "testimonials", "team", "pricing", "faq", "contact", "footer"];

/** Every pick in a DNA, as one line per layer (readable in a diff). */
export function picks(dna) {
  const ty = dna.typography;
  const m = dna.motion;
  const im = dna.imagery;
  return [
    `niche ${dna.niche?.id ?? "-"} · seed ${dna.seed.toString(36)}`,
    `sections ${dna.layout.sections.map((s) => `${s.slot}:${s.pattern.id}`).join(" ")}`,
    `left out ${(dna.layout.leftOut ?? []).map((l) => l.slot).join(" ")} · grid ${dna.layout.grid?.id ?? "-"} · rhythm ${dna.layout.rhythm?.id ?? "-"}`,
    `recipes ${SECTIONS.map((k) => `${k}=${dna[k]?.recipe?.id ?? "-"}`).join(" ")} · nav menu ${dna.nav.menu ?? "-"}`,
    `background ${dna.background ? `${dna.background.recipe.id}@${dna.background.slot}${dna.background.live ? " live" : ""}` : "-"}`,
    `type ${ty ? `${ty.pairing.id} ${ty.display.family} / ${ty.body.family} / ${ty.accent?.family ?? "-"} / ${ty.mono?.family ?? "-"} · scale ${ty.scale.id} · system ${ty.system ? `${ty.system.type.name}|${ty.system.label.name}|${ty.system.emphasis.name}` : "-"}` : "-"}`,
    `colour ${dna.color.mood.id} · ${dna.colorSystem?.name ?? "-"} · ${sha(JSON.stringify([dna.color.light, dna.color.dark]))}`,
    `motion ${m ? `${m.system.name} · ${m.easing} · ${m.patterns.map((p) => p.id).join(" ")} · webgl ${m.webgl?.id ?? "-"} · moments ${m.moments.map((x) => `${x.moment.id}@${x.slot}`).join(" ")}` : "-"}`,
    `imagery ${im.budget.min}-${im.budget.max} · ${im.shots.map((s) => `${s.slot}×${s.count}`).join(" ")} · ${im.treatment.id}/${im.frame.id} · motifs ${im.motifs.primary.id} ${im.motifs.accent?.id ?? "-"}`,
    `copy ${dna.copy.patterns.map((p) => p.id).join(" ")} · joke ${dna.copy.joke} · style ${dna.style?.style.id ?? "-"} · ui ${dna.ui.buttonShape} ${JSON.stringify(dna.ui.radius)}`,
  ];
}

export function snapshot() {
  const out = [];
  for (const b of SNAPSHOT_BRIEFS) for (const v of [0, 1, 2]) {
    const d = decide(b, {}, v);
    const dna = composeDNA(d.brief, d.direction, v);
    out.push({ brief: b, variant: v, direction: d.direction.id, table: sha(formatDecisions(d)), plan: sha(JSON.stringify(run(b, v))), picks: picks(dna) });
  }
  for (const d of DIRECTIONS) for (const product of SNAPSHOT_PRODUCTS) {
    const b = { product, vibe: "premium, bold, cinematic", motion: "cinematic", theme: "both" };
    out.push({ brief: product, direction: d.id, picks: picks(composeDNA(b, d)) });
  }
  return out;
}

export const SNAPSHOT_FILE = new URL("decision-snapshot.json", import.meta.url);
export const savedSnapshot = () => JSON.parse(readFileSync(SNAPSHOT_FILE, "utf8"));

if (process.argv.includes("--write")) {
  const s = snapshot();
  writeFileSync(SNAPSHOT_FILE, JSON.stringify(s, null, 1) + "\n");
  console.error(`decision snapshot: ${s.length} entries → ${SNAPSHOT_FILE.pathname}`);
}
