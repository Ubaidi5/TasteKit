#!/usr/bin/env node
// TasteKit CLI — the same engine as the MCP server, for Claude skills,
// scripts and CI. No runtime dependencies.
//
//   tastekit niche [id|text]
//   tastekit typography --product "..." --vibe "..." [--brand "..."] [--variant N]
//   tastekit palette   [--product "..."] [--vibe "..."] [--brand "#hex #hex"] [--mood id] [--variant N]
//   tastekit layout    (--product "..." [--vibe "..."] | --section hero) [--variant N]
//   tastekit directions [--product ... --vibe ... (recommend)]
//   tastekit decide    "<the user's request>" [--niche id --brand … --content … --motion … any brief flag] [--variant N]
//   tastekit spec      --direction id --product "..." --vibe "..." [--audience --goal --pageType --theme --motion --brand --content --stack --variant]
//   tastekit recipes   [id id ...]
//   tastekit audit     <file...> [--direction id] [--fonts "A,B"]
import { CHECK_WIDTHS, PAGE_CHECK_JS, checkPage, formatCheck } from "./lib/page-check.js";
import { sectionCode } from "./lib/section-code.js";
import { designAnswer } from "./lib/answer.js";
import { createRequire } from "node:module";
import { footerCatalog } from "./lib/footer.js";
import { featuresCatalog } from "./lib/features.js";
import { testimonialsCatalog } from "./lib/testimonials.js";
import { processCatalog } from "./lib/process.js";
import { pricingCatalog } from "./lib/pricing.js";
import { statsCatalog } from "./lib/stats.js";
import { faqCatalog } from "./lib/faq.js";
import { teamCatalog } from "./lib/team.js";
import { workCatalog } from "./lib/work.js";
import { contactCatalog } from "./lib/contact.js";
import { storyCatalog } from "./lib/stories.js";
import { backgroundCatalog } from "./lib/backgrounds.js";
import { navCatalog } from "./lib/nav.js";
import { heroCatalog } from "./lib/hero.js";
import { readFileSync } from "node:fs";
import { DIRECTIONS, getDirection } from "./data/directions.js";
import { audit, formatAudit } from "./lib/audit.js";
import { buildPalette, MOODS } from "./lib/color.js";
import { brandHexes, composeDNA, diverseDNAs } from "./lib/compose.js";
import { detectNiche, getNiche, library, resolveNiche } from "./lib/library.js";
import { recommend } from "./lib/recommend.js";
import { decide, focusedDNA } from "./lib/decide.js";
import { layoutReport, nichePlaybook, paletteReport, typographyReport } from "./lib/reports.js";
import { buildSpec, motionCatalog, motionRecipesDoc } from "./lib/spec.js";
import { getStyle, styleCatalog, styleDoc, suggestStyles } from "./lib/styles.js";
import { imageryBlock } from "./lib/imagery.js";
import { copyBlock } from "./lib/copy.js";
function parse(argv) {
    const flags = {};
    const pos = [];
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a.startsWith("--")) {
            const k = a.slice(2);
            const v = i + 1 < argv.length && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
            flags[k] = v;
        }
        else
            pos.push(a);
    }
    return { flags, pos };
}
process.stdout.on("error", (e) => {
    if (e.code === "EPIPE")
        process.exit(0);
    throw e;
});
const [cmd, ...rest] = process.argv.slice(2);
const { flags, pos } = parse(rest);
const variant = Number(flags.variant ?? 0) || 0;
const out = (s) => process.stdout.write(s.endsWith("\n") ? s : s + "\n");
const fail = (s) => {
    process.stderr.write(s + "\n");
    process.exit(1);
};
const brief = () => ({
    product: flags.product ?? "",
    vibe: flags.vibe ?? "",
    audience: flags.audience,
    goal: flags.goal,
    pageType: flags.pageType ?? flags["page-type"],
    references: flags.references,
    style: flags.style,
    theme: flags.theme,
    motion: flags.motion,
    brand: flags.brand,
    content: flags.content,
    stack: flags.stack,
    hero: flags.hero,
    footer: flags.footer,
    features: flags.features,
    testimonials: flags.testimonials,
    process: flags.process,
    pricing: flags.pricing,
    stats: flags.stats,
    faq: flags.faq,
    nav: flags.nav,
    team: flags.team,
    work: flags.work,
    contact: flags.contact,
    story: flags.story,
    background: flags.background,
    niche: flags.niche,
});
if (cmd === "--version" || cmd === "-v" || cmd === "version") {
    // dist/cli.js reads the package's package.json; the skill's engine copy carries its own.
    const req = createRequire(import.meta.url);
    let v = "unknown";
    for (const f of ["../package.json", "./package.json"]) {
        try {
            const found = req(f).version;
            if (found) {
                v = found;
                break;
            }
        }
        catch { /* try the next */ }
    }
    console.log(v);
    process.exit(0);
}
switch (cmd) {
    case "niche": {
        const q = pos.join(" ");
        if (!q) {
            out(library().niches.map((n) => `${n.id}\t${n.name}`).join("\n"));
            break;
        }
        const n = getNiche(q) ?? detectNiche(q);
        if (!n)
            fail(`No niche matched "${q}"`);
        out(nichePlaybook(n));
        break;
    }
    case "typography": {
        const b = brief();
        if (!b.product)
            fail("--product is required");
        const dna = focusedDNA(b, flags.direction ? getDirection(flags.direction) : undefined, variant);
        if (!dna.typography)
            fail("Typography library is empty");
        out(typographyReport(dna.typography, dna.niche));
        break;
    }
    case "palette": {
        const b = brief();
        if (!b.product && !b.vibe && !b.brand && !flags.mood) {
            out(MOODS.map((m) => `${m.id}\t${m.name} (${m.strategy}): ${m.personality.join(", ")}`).join("\n"));
            break;
        }
        if (flags.mood) {
            const forced = MOODS.find((x) => x.id === flags.mood);
            if (!forced)
                fail(`Unknown mood "${flags.mood}". Valid: ${MOODS.map((x) => x.id).join(", ")}`);
            out(paletteReport(buildPalette(forced, brandHexes(b)), b.product ? detectNiche(b.product) : undefined));
            break;
        }
        const dna = b.product ? focusedDNA(b, flags.direction ? getDirection(flags.direction) : undefined, variant) : composeDNA(b, flags.direction ? getDirection(flags.direction) : undefined, variant);
        out(paletteReport(dna.color, dna.niche, dna.colorSystem));
        break;
    }
    case "layout": {
        const lay = library().layout;
        if (flags.section) {
            const ps = Object.hasOwn(lay.sections, flags.section) ? lay.sections[flags.section] : undefined;
            if (!ps)
                fail(`Unknown section. Valid: ${Object.keys(lay.sections).join(", ")}`);
            out(layoutReport({ sections: ps.map((p) => ({ slot: flags.section, pattern: p })) }, undefined, true));
            break;
        }
        const b = brief();
        if (!b.product) {
            out(Object.entries(lay.sections).map(([k, v]) => `${k}\t${v.length}`).join("\n"));
            break;
        }
        const dna = composeDNA(b, flags.direction ? getDirection(flags.direction) : undefined, variant);
        out(layoutReport(dna.layout, dna.niche));
        break;
    }
    case "directions": {
        const b = brief();
        if (!b.product) {
            out(DIRECTIONS.map((d) => `${d.id}\t${d.name} — ${d.tagline}`).join("\n"));
            break;
        }
        const { picks, wildcard } = recommend(b);
        const all = [...picks, wildcard];
        for (const { direction: d, dna, variant } of diverseDNAs(b, all.map((r) => getDirection(r.id)))) {
            const r = all.find((x) => x.id === d.id);
            out(`${r.id}${variant ? ` (variant ${variant})` : ""}\t${r.name} — ${r.tagline}\n\tfonts: ${dna.typography ? `${dna.typography.display.family} + ${dna.typography.body.family}` : "—"} · colour: ${dna.color.mood.name} · why: ${r.why.join("; ") || "contrast option"}`);
        }
        break;
    }
    case "decide": {
        const request = pos.join(" ") || flags.request || flags.product;
        if (!request)
            fail('usage: decide "<the user\'s request>" [--niche id --brand … --content … --variant N]');
        if (flags.niche && !resolveNiche(flags.niche))
            fail(`Unknown niche "${flags.niche}". Valid: ${library().niches.map((n) => n.id).join(", ")}`);
        const given = Object.fromEntries(Object.entries(brief()).filter(([, x]) => x));
        const d = decide(request, given, variant);
        out(designAnswer(d, variant, request));
        break;
    }
    case "spec": {
        const d = getDirection(flags.direction ?? "");
        if (!d)
            fail(`--direction is required. Valid: ${DIRECTIONS.map((x) => x.id).join(", ")}`);
        const b = brief();
        if (!b.product || !b.vibe)
            fail("--product and --vibe are required");
        out(buildSpec(d, b, composeDNA(b, d, variant)));
        break;
    }
    case "copy": {
        const b = brief();
        const dna = composeDNA(b, flags.direction ? getDirection(flags.direction) : undefined, variant);
        out(copyBlock(dna.copy, { niche: dna.niche, headlineRule: dna.typography?.system?.type.headlineCopy, content: b.content }));
        break;
    }
    case "imagery": {
        const dna = composeDNA(brief(), flags.direction ? getDirection(flags.direction) : undefined, variant);
        out(imageryBlock(dna.imagery));
        break;
    }
    case "features":
    case "feature": {
        out(featuresCatalog(pos.join(" ") || undefined));
        break;
    }
    case "testimonials":
    case "testimonial":
    case "reviews": {
        out(testimonialsCatalog(pos.join(" ") || undefined));
        break;
    }
    case "process":
    case "how-it-works":
    case "steps": {
        out(processCatalog(pos.join(" ") || undefined));
        break;
    }
    case "pricing":
    case "prices":
    case "plans": {
        out(pricingCatalog(pos.join(" ") || undefined));
        break;
    }
    case "stats":
    case "numbers":
    case "figures": {
        out(statsCatalog(pos.join(" ") || undefined));
        break;
    }
    case "faq":
    case "faqs":
    case "questions": {
        out(faqCatalog(pos.join(" ") || undefined));
        break;
    }
    case "contact":
    case "booking":
    case "book": {
        out(contactCatalog(pos.join(" ") || undefined));
        break;
    }
    case "background":
    case "backgrounds":
    case "bg": {
        out(backgroundCatalog(pos.join(" ") || undefined));
        break;
    }
    case "story":
    case "stories":
    case "motion-story": {
        out(storyCatalog(pos.join(" ") || undefined));
        break;
    }
    case "work":
    case "gallery":
    case "portfolio": {
        out(workCatalog(pos.join(" ") || undefined));
        break;
    }
    case "team":
    case "about":
    case "people": {
        out(teamCatalog(pos.join(" ") || undefined));
        break;
    }
    case "nav":
    case "navs":
    case "header":
    case "menu": {
        out(navCatalog(pos.join(" ") || undefined));
        break;
    }
    case "check": {
        if (flags.script !== undefined || pos[0] === "--script") {
            out(PAGE_CHECK_JS);
            break;
        }
        if (!pos.length)
            fail("usage: check <file.html|url> [--widths 320,768,1440]   (or check --script for the browser JS)");
        const widths = flags.widths ? flags.widths.split(",").map(Number).filter(Boolean) : CHECK_WIDTHS;
        let failed = false;
        for (const target of pos) {
            try {
                const r = await checkPage(target, widths);
                out(formatCheck(target, r, widths));
                if (r.length)
                    failed = true;
            }
            catch (e) {
                fail(e.message);
            }
        }
        if (failed)
            process.exitCode = 1;
        break;
    }
    case "code": {
        out(sectionCode(pos.join(",") || flags.ids || flags.id || undefined, Infinity));
        break;
    }
    case "footers":
    case "footer": {
        out(footerCatalog(pos.join(" ") || undefined));
        break;
    }
    case "heroes":
    case "hero": {
        out(heroCatalog(pos.join(" ") || undefined));
        break;
    }
    case "style": {
        if (pos.length) {
            const s = getStyle(pos.join(" "));
            if (!s)
                fail(`Unknown style "${pos.join(" ")}". Run: tastekit style`);
            out(styleDoc(s));
        }
        else if (flags.product || flags.vibe) {
            const b = brief();
            const sug = suggestStyles(b, detectNiche(b.product)?.id);
            out(`${sug.noneFirst || !sug.options.length ? "none (recommended)\n" : ""}${sug.options.map((o) => `${o.style.id} — ${o.why.join("; ")}`).join("\n")}`);
        }
        else
            out(styleCatalog());
        break;
    }
    case "recipes": {
        out(pos.length ? motionRecipesDoc(pos) : motionCatalog());
        break;
    }
    case "audit": {
        if (!pos.length)
            fail("Pass one or more files to audit");
        let code = "";
        for (const f of pos) {
            try {
                code += readFileSync(f, "utf8") + "\n";
            }
            catch (e) {
                fail(`Can't read ${f}: ${e.code ?? e.message}`);
            }
        }
        const fonts = flags.fonts ? flags.fonts.split(",").map((s) => s.trim()) : undefined;
        const r = audit(code, flags.direction, fonts, flags.brief);
        out(formatAudit(r));
        if (r.issues.some((i) => i.severity === "error"))
            process.exitCode = 2;
        break;
    }
    default:
        out(`TasteKit CLI
  --version                           print the installed TasteKit version
  niche [id|text]                     niche playbook (no arg: list)
  typography --product --vibe         pick fonts for a brand
  palette [--product --vibe --brand --mood]   light/dark palette + shades
  copy --product --vibe [--content]     voice, headline shape, patterns, AI-copy tells
  imagery --product --vibe [--motion]  image budget, shot list, treatment, motifs
  style [id] [--product --vibe]       visual styles (glass, bento…): list, one recipe, or suggestions
  layout (--product | --section X)    page composition / section patterns
  directions [--product --vibe]       list or recommend directions
  decide "<request>" [--niche id]     decide the brief + direction, then the full spec (--niche forces the niche)
  spec --direction --product --vibe   full design spec (design DNA)
  recipes [ids...]                    motion recipes
  check <file|url> [--widths …]      open the page at 320, 768, 1440px: sideways scroll, boxes off screen, [REPLACE] in display type, broken images (needs Playwright; --script prints the browser JS)
  audit <files> [--fonts "A,B"] [--brief "…"]  anti-slop audit; with --brief, flags figures the brief never gave
Section catalogs (no arg: the whole catalog; an id: one full recipe; a family or niche id: filter):
  nav [id|family|niche]               navigation + phone menu
  hero [id|family|niche]              heroes
  story [id|family|niche]             scroll-driven motion stories
  features [id|family|niche]          features
  process [id|family|niche]           how it works
  stats [id|family|niche]             stats and key figures
  work [id|family|niche]              work, gallery, listings
  team [id|family|niche]              team and about
  pricing [id|family|niche]           pricing
  testimonials [id|family|niche]      testimonials and reviews
  faq [id|family|niche]               FAQ
  contact [id|family|niche]           contact and booking
  footer [id|family|niche]            footers
  code <id[,id…]>                     the lab's HTML/CSS for every section recipe named (desktop + phone)
  backgrounds [id|family|niche|kind]  backgrounds catalog (paper grain … living shaders)
Common: --variant N re-rolls choices for the same brand.`);
}
