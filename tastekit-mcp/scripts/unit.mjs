// Regression tests for the engine (run after `tsc`). Each block maps to a
// bug found in review, so it can't come back.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { audit } from "../dist/lib/audit.js";
import { buildPalette, colorCss, contrast, hexToRgb, MOODS, rgbToOklch, STEPS } from "../dist/lib/color.js";
import { brandHexes, composeDNA, sectionSlot } from "../dist/lib/compose.js";
import { detectNiche, library } from "../dist/lib/library.js";
import { motionLevel, themeChoice } from "../dist/lib/brief-utils.js";
import { recommend } from "../dist/lib/recommend.js";
import { buildSpec, motionRecipeDoc, motionRecipesDoc } from "../dist/lib/spec.js";
import { MOTION } from "../dist/data/motion.js";
import { MOMENTS } from "../dist/data/moments.js";
import { decide } from "../dist/lib/decide.js";
import { designAnswer } from "../dist/lib/answer.js";
import { clientQuestions, namesTheBusiness, questionsBlock } from "../dist/lib/questions.js";
import { DIRECTIONS } from "../dist/data/directions.js";
import { pickMoments } from "../dist/lib/motion-pick.js";
import { copyBlock, detectCopyTells, notXCount, unansweredQuestions } from "../dist/lib/copy.js";
import { readFileSync } from "node:fs";
import { BUDGETS } from "../dist/lib/imagery.js";
import { MOTIFS } from "../dist/data/motifs.js";
import { TREATMENTS } from "../dist/data/imagery.js";
import { styleRequest, suggestStyles, getStyle, themeCss } from "../dist/lib/styles.js";
import { getDirection } from "../dist/data/directions.js";
import { clashCount, expandVibe, textTraits } from "../dist/lib/taste.js";
import { lineHeightFor, pickUiSystem, shapeFromText, trackingFor } from "../dist/lib/ui-system.js";
import { mobileHeadingCss, minPx } from "../dist/lib/systems.js";
import { rng } from "../dist/lib/seed.js";
import { HEROES, HERO_FAMILIES, HERO_PHONE_RULES, HERO_PHONE_SUMMARY, PHONE_LAYOUTS, getHero } from "../dist/data/heroes.js";
import { askedHero, heroBlock, heroCatalog, phoneBlock, pickHero } from "../dist/lib/hero.js";
import { FOOTERS, FOOTER_FAMILIES, FOOTER_PHONE_LAYOUTS, FOOTER_PHONE_RULES, FOOTER_PHONE_SUMMARY, getFooter } from "../dist/data/footers.js";
import { askedFooter, closesThePage, footerBlock, footerCatalog, pickFooter } from "../dist/lib/footer.js";
import { FEATURES, FEATURE_FAMILIES, FEATURE_PHONE_LAYOUTS, FEATURE_PHONE_RULES, FEATURE_PHONE_SUMMARY, getFeature } from "../dist/data/features.js";
import { askedFeatures, featuresBlock, featuresCatalog, pickFeatures } from "../dist/lib/features.js";
import { TESTIMONIALS, TESTIMONIAL_FAMILIES, TESTIMONIAL_PHONE_LAYOUTS, TESTIMONIAL_PHONE_RULES, TESTIMONIAL_PHONE_SUMMARY, getTestimonial } from "../dist/data/testimonials.js";
import { askedTestimonials, pickTestimonials, testimonialsBlock, testimonialsCatalog } from "../dist/lib/testimonials.js";
import { PROCESS_RECIPES, PROCESS_FAMILIES, PROCESS_PHONE_LAYOUTS, PROCESS_PHONE_RULES, PROCESS_PHONE_SUMMARY, getProcess } from "../dist/data/process.js";
import { askedProcess, pickProcess, processBlock, processCatalog } from "../dist/lib/process.js";
import { PRICING_RECIPES, PRICING_FAMILIES, PRICING_PHONE_LAYOUTS, PRICING_PHONE_RULES, getPricing } from "../dist/data/pricing.js";
import { askedPricing, pickPricing, pricingBlock, pricingCatalog } from "../dist/lib/pricing.js";
import { STATS_RECIPES, STATS_FAMILIES, STATS_PHONE_LAYOUTS, STATS_PHONE_RULES, STATS_HONESTY_RULES, getStats } from "../dist/data/stats.js";
import { askedStats, briefFigures, heroShowsNumbers, pickStats, statsBlock, statsCatalog } from "../dist/lib/stats.js";
import { FAQ_RECIPES, FAQ_FAMILIES, FAQ_PHONE_LAYOUTS, FAQ_PHONE_RULES, FAQ_WRITING_RULES, getFaq } from "../dist/data/faq.js";
import { FAQ_ASK, FAQ_SIGNAL, askedFaq, faqBlock, faqCatalog, pickFaq } from "../dist/lib/faq.js";
import { NAV_RECIPES, NAV_FAMILIES, NAV_PHONE_MENUS, NAV_PHONE_RULES, NAV_A11Y_RULES, getNav } from "../dist/data/nav.js";
import { askedNav, briefPageCount, heroIsPhoto, navBlock, navCatalog, pickNav } from "../dist/lib/nav.js";
import { TEAM_RECIPES, TEAM_FAMILIES, TEAM_PHONE_LAYOUTS, TEAM_PHONE_RULES, TEAM_HONESTY_RULES, getTeam } from "../dist/data/team.js";
import { TEAM_ASK, TEAM_NAMED, TEAM_SIGNAL, askedTeam, pickTeam, teamAsPattern, teamBlock, teamCatalog, teamContext, teamSize } from "../dist/lib/team.js";
import { WORK_RECIPES, WORK_FAMILIES, WORK_PHONE_LAYOUTS, WORK_PHONE_RULES, WORK_HONESTY_RULES, getWork } from "../dist/data/work.js";
import { CONTACT_RECIPES, CONTACT_FAMILIES, CONTACT_PHONE_LAYOUTS, CONTACT_PHONE_RULES, CONTACT_FORM_RULES, getContact } from "../dist/data/contact.js";
import { CONTACT_ASK, CONTACT_NO, askedContact, contactAction, contactAsPattern, contactBlock, contactCatalog, contactChannels, contactLocations, contactPromise, pickContact } from "../dist/lib/contact.js";
import { STORY_RECIPES, STORY_FAMILIES, STORY_PHONE_LAYOUTS, STORY_PHONE_RULES, STORY_ASSET_RULES, getStory } from "../dist/data/stories.js";
import { STORY_ASK, askedStory, pickStory, storyBlock, storyCatalog, storyObject } from "../dist/lib/stories.js";
import { BG_BASE, BG_FAMILIES, BG_PHONE_RULES, BG_PLACEMENTS, BG_RECIPES, BG_RULES, BG_RUNTIME, getBackground } from "../dist/data/backgrounds.js";
import { BG_NO, MOTIF_SURFACE, WEBGL_SURFACE, askedBackground, backgroundBlock, backgroundCatalog, checkContrast, paletteVars, pickBackground, resolveColor } from "../dist/lib/backgrounds.js";
import { WORK_ASK, WORK_NO, askedWork, pickWork, workAsPattern, workBlock, workCatalog, workContext, workCount, workKind } from "../dist/lib/work.js";
import { nicheScores, resolveNiche } from "../dist/lib/library.js";
import { focusedDNA } from "../dist/lib/decide.js";
import { moodFitsDirection } from "../dist/lib/compose.js";
import { statedPrices } from "../dist/lib/brief-utils.js";
import { EXCLUDE_WHY, PATTERN_EXCLUDE, briefFacts, excludedBy, patternExcluded, redrawn } from "../dist/lib/exclusions.js";
import { localFooter, localSeals, localTeam, localize, nicheCautions, pageAction, showsEmail } from "../dist/lib/wording.js";
import { HISTORY_IDS, ROUNDED, accentAskers, accentBudget, bannedHue, componentLines, decorativeGradient, directionBans, focusableSlots, frosted, heroProofLine, heroSurfaceLayer, opaqueSections, sharpUi, specConflicts } from "../dist/lib/consistency.js";
import { PER_ITEM, RECIPE_IMAGES, ownShotRows, planShots, standInLine } from "../dist/lib/imagery.js";
import { textOnShades } from "../dist/lib/color.js";
import { BriefSchema } from "../dist/lib/brief.js";
import { navContext, navExtras } from "../dist/lib/nav.js";
import { typographyReport } from "../dist/lib/reports.js";

let n = 0;
const t = (name, fn) => {
  fn();
  n++;
};
const rules = (code, fonts) => audit(code, undefined, fonts).issues.map((i) => i.rule);

t("audit: double-quoted / minified font-family is caught", () => {
  assert.ok(rules('<style>body{font-family: "Inter", sans-serif}</style>').includes("generic-font"));
  assert.ok(rules('body{font-family:"Inter",sans-serif}').includes("generic-font"));
  assert.ok(rules('<style>h1{font-family:"Manrope"}</style>').includes("overused-font"));
});
t("audit: no false generic-font for Inter Tight, fallbacks, or allowed brand fonts", () => {
  assert.ok(!rules("<style>p{font-family:'Inter Tight'}</style>").includes("generic-font"));
  assert.ok(!rules("<style>p{font-family:'Newsreader', Georgia, Arial, sans-serif}</style>").includes("generic-font"));
  assert.ok(!rules('<style>p{font-family:"Inter"}</style>', ["Inter"]).includes("generic-font"));
  assert.ok(!rules('<style>p{font-family:"Fraunces"}</style>', ["Fraunces"]).some((r) => r === "no-font-choice" || r === "spec-font-missing"));
});
t("audit: motion rule ignores prose, accepts motion-safe", () => {
  assert.ok(!rules("<p>A smooth transition to your home</p>").includes("no-reduced-motion"));
  assert.ok(!rules('<div class="motion-safe:animate-fade">x</div>').includes("no-reduced-motion"));
  assert.ok(rules("<style>a{transition: color .2s}</style><a>x</a>").includes("no-reduced-motion"));
});
t("audit: img alt with JSX arrow fn; emoji vs ™ ©; slop only in visible copy", () => {
  assert.ok(!rules('<img src={a} onLoad={() => f()} alt="" />').includes("img-alt"));
  assert.ok(rules('<img src="a.png">').includes("img-alt"));
  // img-size: width + height (or an aspect-ratio) reserve the box; img-lazy: 4+ images, none lazy.
  assert.ok(rules('<img src="a.png" alt="">').includes("img-size"));
  assert.ok(!rules('<img src="a.png" alt="" width="800" height="600">').includes("img-size"));
  assert.ok(!rules('<img src={a} alt="" width={800} height={600} />').includes("img-size"));
  assert.ok(!rules('<img src="a.png" alt="" class="aspect-[4/3] w-full">').includes("img-size"));
  const four = (lazy) => Array.from({ length: 4 }, (_, i) => `<img src="${i}.jpg" alt="" width="4" height="3"${lazy && i ? ' loading="lazy"' : ""}>`).join("");
  assert.ok(rules(four(false)).includes("img-lazy"));
  assert.ok(!rules(four(true)).includes("img-lazy"));
  assert.ok(!rules("<h3>Brand™</h3><h4>© 2025</h4><h2>See work ↗</h2>").includes("emoji-heading"));
  assert.ok(rules("<h1>Hi <span>😀</span></h1>").includes("emoji-heading"));
  assert.ok(!rules("<script>function unlockScroll(){}</script><p>Hello</p>").includes("slop-copy"));
  assert.ok(rules("<p>Unlock your potential seamlessly</p>").includes("slop-copy"));
});
t("audit: purple gradients in rgb()/radial; grid counted per element; hero detection", () => {
  assert.ok(rules('<div style="background:linear-gradient(135deg, rgb(139,92,246), #fff)">').includes("purple-gradient"));
  assert.ok(rules('<div style="background:radial-gradient(circle,#8b5cf6,#fff)">').includes("purple-gradient"));
  assert.ok(!rules('<div class="md:grid-cols-3 lg:grid-cols-3"></div>').includes("three-card-grid"));
  assert.ok(!rules('<section class="py-20"><div class="flex items-center"><h1>L</h1><p>x</p><a class="btn">a</a><a class="btn">b</a></div></section>').includes("generic-hero"));
  assert.ok(rules('<section class="text-center"><h1>Hi</h1><p>x</p><a class="btn px-4">a</a><button class="px-4">b</button></section>').includes("generic-hero"));
});
t("audit: emoji used as chip/label icons", () => {
  assert.ok(rules('<span class="chip">☕ Chai Rs 180 <b>+Rs 20</b></span>').includes("emoji-icons"));
  assert.ok(!rules("<p>Brand™ — see work ↗</p>").includes("emoji-icons"));
});
t("audit: visible placeholder in a headline", () => {
  assert.ok(rules("<h3>[REPLACE: Hira]</h3>").includes("placeholder-in-display"));
  assert.ok(!rules("<h3>Hira<!-- [REPLACE] name --></h3><p>[REPLACE: address]</p>").includes("placeholder-in-display"));
});
t("audit: no catastrophic backtracking on large input", () => {
  const big = "<section class='hero text-center'><h1>x</h1><p>y</p>".repeat(3000);
  const t0 = Date.now();
  audit(big);
  assert.ok(Date.now() - t0 < 1000, "audit of 150KB must finish < 1s");
});

t("colour: every text pair passes 4.5:1 across moods and awkward brand colours", () => {
  const brands = [[], ["#7B7B7B"], ["#C5547C"], ["#22C55E"], ["#F4D35E"], ["#1E3A8A", "#FFFFFF"], ["#FFFFFF"], ["#000000"], ["#F97316", "#FDE047"]];
  for (const m of MOODS)
    for (const b of brands) {
      const p = buildPalette(m, b);
      for (const [label, pal] of [["light", p.light], ["dark", p.dark]]) {
        const ctx = `${m.id} ${b.join(",")} ${label}`;
        assert.ok(contrast(pal.text, pal.bg) >= 4.5, `text ${ctx}`);
        assert.ok(contrast(pal.muted, pal.bg) >= 4.5, `muted ${ctx}`);
        assert.ok(contrast(pal.accentText, pal.accent) >= 4.5, `accent-text ${ctx} ${pal.accentText}/${pal.accent} ${contrast(pal.accentText, pal.accent).toFixed(2)}`);
        assert.ok(contrast(pal.highlight, pal.bg) >= 4.5, `highlight ${ctx}`);
        if (pal.accentInk) assert.ok(contrast(pal.accentInk, pal.bg) >= 4.5, `accent-ink ${ctx}`);
      }
    }
});
t("colour: 3-digit hex expands", () => {
  assert.deepEqual(brandHexes({ product: "x", vibe: "", brand: "#fa0 and #112233" }), ["#FFAA00", "#112233"]);
});

t("brand fonts: whole words only, both fonts honoured in order", () => {
  const ty = (brand, product = "Intersect Coffee — a café") => composeDNA({ product, vibe: "warm", brand }).typography;
  assert.equal(ty(undefined, "Intersect Coffee — a café").fromBrand, false, "brand name containing 'Inter' must not trigger Inter");
  assert.equal(ty("Lorange Hotels palette #123456").fromBrand, false);
  const both = ty("Fraunces for headings, Inter for body");
  assert.equal(both.display.family, "Fraunces");
  assert.equal(both.body.family, "Inter");
  const rev = ty("Newsreader for body text, Syne for headlines");
  assert.equal(rev.display.family, "Newsreader", "roles follow the order the user named them");
  const tight = ty("We use Inter Tight");
  assert.ok([tight.display.family, tight.body.family].includes("Inter Tight"));
});

t("focused tools agree with the spec for the same brand + direction", () => {
  const brief = { product: "Lumen — an AI notes app", vibe: "calm precise" };
  const d = getDirection("swiss-editorial");
  const a = composeDNA(brief, d);
  const b = composeDNA({ ...brief, product: "Lumen — the calm AI notebook for researchers" }, d);
  assert.equal(a.typography.display.family, b.typography.display.family, "tagline change keeps the brand's fonts");
  assert.equal(a.color.mood.id, b.color.mood.id);
});

t("sections: word-boundary mapping", () => {
  const cases = {
    "editorial/lookbook strip": "gallery",
    "locations/club finder": "contact-booking",
    "footer with mission/links": "footer",
    "feature blocks each with a product visual": "features",
    "best-sellers grid": "product-grid",
    "best sellers grid": "product-grid",
    "speakers/lineup": "team",
    "schedule/agenda": "process",
    sponsors: "proof",
    "email capture": "cta",
    "menu or coffee list with prices/notes": "menu-list",
    "project index (name, typology, location, year)": "work-index",
    "how it works": "process",
  };
  for (const [label, slot] of Object.entries(cases)) assert.equal(sectionSlot(label), slot, label);
  assert.notEqual(sectionSlot("security explanation"), "pricing");
  const mapped = library().niches.flatMap((x) => [...x.sections.typicalOrder, ...x.sections.mustHave]);
  const unmapped = mapped.filter((l) => !sectionSlot(l)).length;
  assert.ok(unmapped / mapped.length < 0.06, `too many unmapped section labels: ${unmapped}/${mapped.length}`);
});

t("niche detection: whole words, plurals, no prefix hits", () => {
  const expect = {
    "airline booking platform": (id) => id !== "ai-product",
    barbershop: (id) => id !== "restaurant",
    "spaceship game studio": (id) => id !== "beauty-skincare",
    "lawn care service": (id) => id !== "automotive" && id !== "law-consulting",
    "carpet shop": (id) => id !== "automotive",
    "organic coffee shops": (id) => id === "coffee-cafe",
    "wedding photographer portfolio": (id) => id === "photographer-portfolio",
    "luxury watch store": (id) => id === "jewelry",
  };
  for (const [text, ok] of Object.entries(expect)) assert.ok(ok(detectNiche(text)?.id), `${text} → ${detectNiche(text)?.id}`);
});
t("recommend: niche-appropriate directions, no substring credit", () => {
  const r = recommend({ product: "GoofyJin — organic coffee shop", vibe: "premium", motion: "cinematic" });
  for (const p of [...r.picks, r.wildcard]) assert.notEqual(p.id, "dev-noir");
  const lawn = recommend({ product: "Lawn care and landscaping", vibe: "friendly" });
  assert.ok(![...lawn.picks, lawn.wildcard].some((p) => p.why.some((w) => /\blaw\b/.test(w))));
});

t("motion + theme parsing respects negation", () => {
  assert.notEqual(motionLevel({ motion: "no scroll animations" }), "cinematic");
  assert.equal(motionLevel({ motion: "none, no wow effects" }), "none");
  assert.equal(motionLevel({ motion: "still subtle" }), "subtle");
  assert.equal(motionLevel({ motion: "Cinematic — scroll storytelling" }), "cinematic");
  for (const th of ["light and dark", "light & dark", "dark mode and light mode", "Both"]) assert.equal(themeChoice({ theme: th }, "light"), "both", th);
  assert.equal(themeChoice({ theme: "no dark mode" }, "dark"), "light");
});

t("CLI: empty values, prototype keys, missing files, unknown mood", () => {
  const cli = (...args) => spawnSync("node", ["dist/cli.js", ...args], { encoding: "utf8" });
  assert.equal(cli("spec", "--direction", "quiet-luxury", "--product", "", "--vibe", "x").status, 1, "empty product is rejected");
  const proto = cli("layout", "--section", "constructor");
  assert.equal(proto.status, 1);
  assert.match(proto.stderr, /Unknown section/);
  const nofile = cli("audit", "nope.html");
  assert.equal(nofile.status, 1);
  assert.match(nofile.stderr, /Can't read nope\.html/);
  assert.match(cli("palette", "--mood", "nope").stderr, /Unknown mood/);
});

t("spec: mono font is loaded when the direction uses one", () => {
  const out = spawnSync("node", ["dist/cli.js", "spec", "--direction", "dev-noir", "--product", "Kiln — GPU deploy CLI", "--vibe", "technical"], { encoding: "utf8" }).stdout;
  const mono = out.match(/--font-mono: "([^"]+)"/)?.[1];
  assert.ok(mono, "mono token set");
  assert.ok(out.includes(mono.replace(/ /g, "+")) || out.toLowerCase().includes(mono.toLowerCase().replace(/ /g, "-")), `mono ${mono} must be in the load links`);
});

t("typography: pairings fit the vibe, never clash, re-rolls are unique", () => {
  const traitsOf = (ty) => [...new Set([...ty.pairing.personality, ...ty.display.personality, ...ty.body.personality, ...textTraits(ty.pairing.contrast), ...textTraits(ty.display.notes)])];
  const cases = [
    ["Kaarvan — handwoven khaddar clothing brand", "earthy, modern, crafted", "warm-organic"],
    ["Noor — bridal jewelry", "elegant, romantic, luxurious", "quiet-luxury"],
    ["Kiln — GPU deploy CLI", "technical, precise, dark", "dev-noir"],
    ["Ring Six — boxing gym", "raw, energetic, confident", "kinetic-studio"],
    ["Tinytots — wooden toys", "playful, soft, friendly", "handmade-collage"],
  ];
  for (const [product, vibe, dir] of cases) {
    const seen = new Set();
    for (let v = 0; v < 4; v++) {
      const ty = composeDNA({ product, vibe }, getDirection(dir), v).typography;
      const ctx = `${product} v${v}: ${ty.display.family} + ${ty.body.family}`;
      assert.equal(clashCount(expandVibe(vibe), traitsOf(ty)), 0, `clash — ${ctx}`);
      assert.ok(!seen.has(ty.pairing.id), `re-roll repeated — ${ctx}`);
      seen.add(ty.pairing.id);
    }
  }
  const kaarvan = composeDNA({ product: "Kaarvan — handwoven khaddar clothing brand", vibe: "earthy, modern, crafted" }, getDirection("warm-organic")).typography;
  assert.notEqual(kaarvan.pairing.id, "fintech-serif-ledger");
  for (let v = 0; v < 4; v++) {
    const ty = composeDNA({ product: "Kiln — GPU deploy CLI", vibe: "technical, precise" }, getDirection("dev-noir"), v).typography;
    assert.ok(!/didone/i.test(ty.display.classification), `dev tool got a didone: ${ty.display.family}`);
  }
});
t("taste: vibe expansion + clash detection", () => {
  assert.ok(expandVibe("earthy").includes("handmade"));
  assert.ok(expandVibe("Gen-Z goofy").includes("playful"));
  assert.equal(clashCount(expandVibe("earthy crafted"), ["civic", "trustworthy"]), 1);
  assert.equal(clashCount(expandVibe("elegant luxurious"), ["loud", "poster"]), 1);
  assert.equal(clashCount(expandVibe("earthy"), ["warm", "literary"]), 0);
});

t("niche detection: everyday phrasings across niches", () => {
  const T = {
    "Bachat — a savings app for young Pakistanis": "fintech", "budgeting app": "fintech", "investment app for beginners": "fintech",
    "micro-savings app": "fintech", "expense tracker": "fintech", "biryani delivery": "restaurant", "glamping site": "hotel-travel",
    "lawn collection store": "fashion-ecommerce", "attar brand": "beauty-skincare", "HR software": "saas", "car rental": "automotive",
    "dermatologist": "health-clinic", "dance studio": "fitness-gym", "housing society": "real-estate", "recruitment agency": "law-consulting",
    "test prep academy": "edtech", "ceramics studio shop": "furniture-home", "qawwali group": "music-artist",
  };
  for (const [text, want] of Object.entries(T)) assert.equal(detectNiche(text)?.id, want, text);
});
t("layout: consumer brief avoids B2B patterns; single-niche patterns don't leak", () => {
  const consumer = composeDNA(
    { product: "Bachat — a savings app for young Pakistanis", vibe: "friendly, trustworthy, sharp", audience: "Pakistanis aged 20-30 starting to save" },
    getDirection("soft-product"),
  ).layout.sections;
  for (const s of consumer) {
    assert.ok(!/\b(?:teams|enterprise|offices|company logos?|logo quotes?)\b/i.test(s.pattern.description + " " + (s.pattern.wireframe ?? "")), `B2B pattern for consumers: ${s.slot}/${s.pattern.id}`);
    assert.ok(!s.pattern.personality.includes("corporate"), `corporate pattern for consumers: ${s.slot}/${s.pattern.id}`);
    const foreign = s.pattern.bestFor.length === 1 && s.pattern.bestFor[0] !== "fintech" && !s.pattern.id.startsWith("niche-component");
    assert.ok(!foreign, `single-niche pattern leaked: ${s.pattern.id} (${s.pattern.bestFor})`);
  }
});

t("audit: single styled word in a headline is flagged; whole-line emphasis is not", () => {
  assert.ok(rules("<h1>Coffee that <em>feels</em> like home</h1>").includes("accent-word-headline"));
  assert.ok(rules('<h2>Grown <span class="serif-italic">slow</span></h2>').includes("accent-word-headline"));
  assert.ok(rules('<h2>Fresh <span style="font-style:italic">today</span> only</h2>').includes("accent-word-headline"));
  assert.ok(!rules('<h1>Lumark<br><span class="muted">Studio®</span></h1>').includes("accent-word-headline"));
  assert.ok(!rules("<h2><em>A whole italic heading</em></h2>").includes("accent-word-headline"));
  assert.ok(!rules("<p>Some <em>body</em> emphasis is fine.</p>").includes("accent-word-headline"));
  const three = "<h2>A <em>b</em></h2><h2>C <em>d</em></h2><h2>E <em>f</em></h2>";
  assert.equal(audit(three).issues.find((i) => i.rule === "accent-word-headline").severity, "error");
});
t("webflow systems: loaded, banned italic-word treatment gone, rules no longer teach it", () => {
  const lib = library();
  assert.ok(lib.systems.typeSystems.length >= 8 && lib.systems.colorSystems.length >= 5 && lib.systems.labelSystems.length >= 5 && lib.systems.emphasisDevices.length >= 6);
  assert.ok(!lib.typeRules.treatments.some((t) => t.id === "serif-italic-word-in-grotesk"));
  assert.ok(!lib.typeRules.principles.some((p) => /emphasis on ONE word/i.test(p)));
  for (const d of ["quiet-luxury", "warm-organic", "editorial-serif"].map(getDirection).filter(Boolean))
    assert.ok(!/italic for one or two words|italic accents|One phrase per headline in .* italic/i.test(d.fonts.rules.join(" ")), d.id);
});
t("webflow systems: every brand gets a fitting type system with sane weights/tracking", () => {
  const briefs = [
    ["organic coffee shop", "GoofyJin", "premium, earthy, cinematic", "quiet-luxury"],
    ["boxing gym", "Ring Six", "raw, loud, energetic", "kinetic-studio"],
    ["handwoven khaddar clothing", "Kaarvan", "earthy, crafted, warm", "warm-organic"],
    ["savings app", "Bachat", "friendly, trustworthy, calm", "soft-product"],
    ["law firm", "Qanoon", "serious, trustworthy, classic", undefined],
    ["AI code review tool", "Lintly", "technical, precise, minimal", undefined],
    ["jewellery store", "Noor", "luxurious, elegant, quiet", "quiet-luxury"],
    ["architecture studio", "Khaka", "minimal, architectural, calm", undefined],
  ];
  const ids = new Set();
  for (const [product, brand, vibe, dir] of briefs) {
    const d = dir ? getDirection(dir) : undefined;
    const dna = composeDNA({ product, brand, vibe }, d);
    const sys = dna.typography.system;
    assert.ok(sys && dna.colorSystem, brand);
    ids.add(sys.type.id);
    assert.ok(dna.typography.display.weights.includes(sys.h1Weight) || !dna.typography.display.weights.length, `${brand}: h1 weight not real`);
    if (dna.typography.display.category === "serif") assert.ok(parseFloat(sys.h1Tracking) >= -0.01, `${brand}: serif tracked too tight`);
    if (d?.id === "quiet-luxury") assert.ok(sys.h1Weight <= 400, `${brand}: luxury headline too bold`);
    assert.equal(composeDNA({ product, brand, vibe }, d).typography.system.type.id, sys.type.id, "stable per brand");
  }
  assert.ok(ids.size >= 4, `only ${ids.size} distinct type systems across 8 brands`);
});
t("wide / caps-only display faces: smaller sizes, no negative tracking, forced uppercase", () => {
  const dna = composeDNA({ product: "architecture and interior design studio in Lahore", brand: "Khaka Studio", vibe: "calm, precise, warm" }, getDirection("swiss-editorial"));
  const ty = dna.typography;
  if (/wide/i.test(ty.display.classification)) {
    assert.equal(ty.system.h1Tracking, "0em");
    assert.ok(parseFloat(ty.system.h1Size.match(/([\d.]+)vw/)[1]) < parseFloat(ty.system.type.h1.size.match(/([\d.]+)vw/)[1]));
  }
  if (/caps/i.test(ty.display.classification)) assert.equal(ty.system.h2Case, "upper");
});
t("motion DNA: seeded system + level-safe patterns, varied across brands", () => {
  const lib = library();
  assert.ok(lib.motion.patterns.length >= 30 && lib.motion.systems.length >= 8);
  const RANK = { subtle: 1, expressive: 2, cinematic: 3 };
  const briefs = [
    ["organic coffee shop", "GoofyJin", "premium, earthy, cinematic", "cinematic"],
    ["boxing gym", "Ring Six", "raw, loud, energetic", "expressive"],
    ["savings app", "Bachat", "friendly, trustworthy, calm", "subtle"],
    ["architecture studio", "Khaka", "calm, precise, warm", "subtle"],
    ["law firm", "Qanoon", "serious, trustworthy, classic", "subtle"],
    ["jewellery store", "Noor", "luxurious, elegant, quiet", "expressive"],
  ];
  const systems = new Set();
  for (const [product, brand, vibe, motion] of briefs) {
    const m = composeDNA({ product, brand, vibe, motion }).motion;
    assert.ok(m && m.patterns.length >= 2, brand);
    systems.add(m.system.id);
    for (const p of m.patterns) assert.ok(RANK[p.level] <= RANK[motion], `${brand}: ${p.id} (${p.level}) above ${motion}`);
    if (motion !== "cinematic") assert.ok(!m.patterns.some((p) => p.id === "smooth-scroll-lenis"), `${brand}: lenis on a ${motion} page`);
    if (motion === "subtle") assert.equal(m.webgl, undefined);
    assert.ok(m.patterns.some((p) => p.group === "micro") || m.patterns.length, brand);
    assert.equal(composeDNA({ product, brand, vibe, motion }).motion.system.id, m.system.id, "stable");
  }
  assert.ok(systems.size >= 4, `only ${systems.size} motion systems across 6 brands`);
  assert.equal(composeDNA({ product: "cafe", brand: "X", vibe: "calm", motion: "none" }).motion, null);
});
t("audit: motion slop — AOS, reveal-everything, card lift", () => {
  assert.ok(rules('<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script><div data-aos="fade-up">x</div>').includes("aos-fade-everything"));
  const secs = Array.from({ length: 5 }, () => '<section><h2 data-reveal>a</h2><p data-reveal>b</p></section>').join("");
  assert.ok(rules(secs).includes("reveal-everything"));
  assert.ok(!rules('<section><h2 data-reveal>a</h2></section><section></section><section></section><section></section>').includes("reveal-everything"));
  const css = "<style>.card:hover{transform:translateY(-6px);box-shadow:0 10px 30px #0002}.tile:hover{box-shadow:0 4px 8px #0002;transform:translateY(-4px)}</style>";
  assert.ok(rules(css).includes("card-lift-hover"));
  assert.ok(!rules("<style>.card:hover img{transform:scale(1.05)}</style>").includes("card-lift-hover"));
});
t("motion: recipes' avoid-when notes are honoured (no globe for a local operator, no tech gradient for warm brands)", () => {
  for (let i = 0; i < 6; i++) {
    const m = composeDNA({ product: "guided trips to Hunza and Skardu", brand: `Safar${i}`, vibe: "adventurous, calm, cinematic", motion: "cinematic", audience: "people from Karachi and Lahore" }).motion;
    assert.notEqual(m.webgl?.id, "globe-points", `local operator got a globe (variant ${i})`);
  }
  let globe = false;
  for (let i = 0; i < 10 && !globe; i++) globe = composeDNA({ product: "international remittance app for families abroad", brand: `Send${i}`, vibe: "futuristic, trustworthy, cinematic", motion: "cinematic" }).motion.webgl?.id === "globe-points";
  assert.ok(globe, "global brief never got the globe");
  for (let i = 0; i < 6; i++) assert.ok(!["flowing-lines", "mesh-gradient-hero"].includes(composeDNA({ product: "organic bakery", brand: `Atta${i}`, vibe: "warm, organic, cinematic", motion: "cinematic" }).motion.webgl?.id), "tech WebGL on a warm brand");
});
t("spec: no foreign font names in the direction attitude; WebGL hero isn't stacked with a cinematic direction hero", () => {
  const brief = { product: "guided small-group trips to Hunza, Skardu and Fairy Meadows", brand: "Safar North", vibe: "adventurous, calm, cinematic", theme: "dark", motion: "cinematic" };
  const d = getDirection("cinematic-dark");
  const dna = composeDNA(brief, d);
  const spec = buildSpec(d, brief, dna);
  const attitude = spec.split("\n").find((l) => l.includes("Direction's type attitude")) ?? "";
  assert.ok(!/Instrument Serif/.test(attitude) || [dna.typography.display.family, dna.typography.body.family].includes("Instrument Serif"), attitude);
  if (dna.motion.webgl) assert.ok(!/Direction signature: .*\(`video-hero`/.test(spec), "video hero stacked on a WebGL hero");
});
t("colour system 'no hue' turns the accent into ink; brand colours never get it", () => {
  let found = false;
  for (let v = 0; v < 12 && !found; v++) {
    const dna = composeDNA({ product: "architecture studio", brand: "Khaka", vibe: "minimal, architectural, editorial" }, undefined, v);
    if (dna.colorSystem?.accentMode === "ink") {
      found = true;
      assert.equal(dna.color.light.accent, dna.color.light.text);
      assert.equal(dna.color.light.accentText, dna.color.light.bg);
    }
  }
  assert.ok(found, "no ink system found for a minimal architecture brand in 12 variants");
  for (let v = 0; v < 6; v++)
    assert.notEqual(composeDNA({ product: "cafe", brand: "#C2410C", vibe: "minimal, editorial" }, undefined, v).colorSystem?.accentMode, "ink");
});


t("shades: monotonic scales, brand hex on its anchor step, roles resolve to scale steps", () => {
  const L = (h) => rgbToOklch(hexToRgb(h)).l;
  for (const m of MOODS)
    for (const b of [[], ["#22C55E"], ["#1E3A8A", "#F97316"], ["#FFFFFF"], ["#000000"], ["#F4D35E"]]) {
      const p = buildPalette(m, b);
      for (const n of ["primary", "secondary", "neutral"]) {
        const sc = p.scales[n];
        for (let i = 1; i < STEPS.length; i++)
          assert.ok(L(sc.steps[STEPS[i]]) <= L(sc.steps[STEPS[i - 1]]) + 0.005, `${m.id} ${b} ${n} ${STEPS[i]} not darker than ${STEPS[i - 1]}`);
      }
      if (b[0]) assert.equal(p.scales.primary.steps[p.scales.primary.anchor], b[0].toUpperCase());
      if (b[1]) assert.equal(p.scales.secondary.steps[p.scales.secondary.anchor], b[1].toUpperCase());
      for (const mode of ["light", "dark"])
        for (const [k, v] of Object.entries(p.roles[mode])) assert.ok(/^(primary|secondary|neutral)-\d+$|^#[0-9A-F]{6}$/.test(v), `${k}=${v}`);
    }
});
t("shades: colour CSS has one source var per scale, live derivation and dark re-pointing", () => {
  const p = buildPalette(MOODS[0], ["#C2410C"]);
  const css = colorCss(p, "both");
  assert.match(css, /--primary: #C2410C;/);
  assert.match(css, /--neutral-tint: var\(--primary\);/, "brand-tinted greys follow --primary");
  assert.match(css, /@supports \(color: oklch\(from red l c h\)\)/);
  assert.match(css, new RegExp(`--primary-${p.scales.primary.anchor}: var\\(--primary\\);`));
  assert.match(css, /\[data-theme="dark"\] \{\n  --bg: var\(--neutral-950\);/);
  assert.ok(!/--bg: #/.test(css), "semantic tokens never hard-code hex");
});

t("styles: applied only when asked, never from generic vibe words or real-world words", () => {
  const req = (b) => styleRequest({ product: "x", vibe: "", ...b });
  assert.equal(req({ style: "glassmorphism" }).picked.style.id, "glassmorphism");
  assert.equal(req({ style: "glassmorphism" }).picked.intensity, "accent", "glass defaults to accent");
  assert.equal(req({ style: "glass everywhere" }).picked.intensity, "full");
  assert.equal(req({ style: "neo-brutalist" }).picked.style.id, "neubrutalism");
  assert.equal(req({ style: "Bento grid" }).picked.style.id, "bento-grid");
  assert.equal(req({ style: "none" }).none, true);
  assert.equal(req({ style: "you decide" }).picked, undefined);
  assert.equal(req({ vibe: "clean, bold, minimal, glossy, modern" }).picked, undefined, "vibe words never trigger");
  assert.equal(req({ product: "Japanese bento box restaurant in Karachi" }).picked, undefined);
  assert.equal(req({ product: "brutalist architecture studio" }).picked, undefined);
  assert.equal(req({ product: "Aurora — frosted cupcakes bakery" }).picked, undefined);
  assert.equal(req({ product: "AI notes app", vibe: "futuristic", references: "love Apple liquid glass" }).picked.style.id, "liquid-glass");
  assert.equal(req({ product: "AI notes app", references: "hate glassmorphism, love Linear" }).picked, undefined, "negated");
  assert.ok(getStyle("soft ui").id === "neumorphism" && getStyle("clay").id === "claymorphism");
});
t("styles: recipe dark blocks follow the page theme", () => {
  const css = ".a{color:red}\n@media (prefers-color-scheme: dark) {\n  .a { color: blue; }\n  @supports (x:y) { .b{c:d} }\n}\n.c{e:f}";
  assert.equal(themeCss(css, "light"), ".a{color:red}\n\n.c{e:f}");
  assert.match(themeCss(css, "dark"), /\.a \{ color: blue; \}[\s\S]*\.b\{c:d\}[\s\S]*\.c\{e:f\}/);
  assert.ok(!/prefers-color-scheme/.test(themeCss(css, "dark")));
  assert.equal(themeCss(css, "both"), css);
  for (const s of ["glassmorphism", "flat-design", "neumorphism"]) {
    const c = themeCss(getStyle(s).recipe.css, "light");
    assert.equal((c.match(/\{/g) ?? []).length, (c.match(/\}/g) ?? []).length, `${s} braces balanced`);
  }
});
t("styles: suggestions put None first for quiet brands and skip avoided niches", () => {
  const quiet = suggestStyles({ product: "coffee shop", vibe: "calm, minimal, warm" }, "coffee-cafe");
  assert.ok(quiet.noneFirst);
  assert.ok(!quiet.options.some((o) => getStyle(o.style.id).avoidNiches.includes("coffee-cafe")));
  const loud = suggestStyles({ product: "AI agent platform", vibe: "futuristic, techy, immersive" }, "ai-product");
  assert.ok(!loud.noneFirst && loud.options.length >= 1, JSON.stringify(loud.options.map((o) => o.style.id)));
});
t("styles: spec gets a Visual style section only when asked, with the hue-gap warning for glass", () => {
  const d = getDirection("dev-noir");
  const plain = { product: "Kiln — GPU deploy CLI", vibe: "technical, precise" };
  assert.ok(!/## Visual style/.test(buildSpec(d, plain, composeDNA(plain, d))));
  const asked = { ...plain, style: "glassmorphism", brand: "#2563EB #F97316" };
  const spec = buildSpec(d, asked, composeDNA(asked, d));
  assert.match(spec, /## Visual style — Glassmorphism/);
  assert.match(spec, /apart in hue/, "blue + orange gap warning");
});

t("moments: optional, level-budgeted, bound to a real section, asked ones always win", () => {
  const moments = (b, v = 0) => (composeDNA(b, undefined, v).motion?.moments ?? []);
  for (let v = 0; v < 4; v++) assert.equal(moments({ product: "GoofyJin — specialty coffee shop", vibe: "calm, minimal, warm", motion: "subtle" }, v).length, 0, "calm subtle brand gets none");
  assert.equal(moments({ product: "cafe", vibe: "warm", motion: "none" }).length, 0);
  for (let v = 0; v < 4; v++) {
    const m = moments({ product: "Daal Roti — desi restaurant with a big menu", vibe: "warm, bold, playful", motion: "expressive" }, v);
    assert.ok(m.length <= 2 && m.filter((x) => x.moment.pins).length <= 1, "expressive: ≤2, ≤1 pinning");
    const c = moments({ product: "Safar — guided trips to Hunza", vibe: "adventurous, calm, cinematic", motion: "cinematic" }, v);
    assert.ok(c.length <= 3 && new Set(c.map((x) => x.slot)).size === c.length, "cinematic: ≤3 on different sections");
    assert.ok(c.filter((x) => x.moment.pins).length <= 1, "never two pinning moments");
  }
  const dna = composeDNA({ product: "Daal Roti — desi restaurant", vibe: "warm", motion: "expressive", content: "" }, undefined, 0);
  for (const x of dna.motion.moments) assert.ok(dna.layout.sections.some((s) => s.slot === x.slot), "moment bound to a section on the page");
  const asked = moments({ product: "my travel blog", vibe: "calm", motion: "subtle", references: "featured images full-screen that change as I scroll" });
  assert.equal(asked[0]?.moment.id, "pinned-image-sequence");
  assert.ok(asked[0].asked);
  const rail = moments({ product: "Biryani house restaurant", vibe: "warm", motion: "subtle, but the menu should scroll horizontally" });
  assert.equal(rail[0]?.moment.id, "horizontal-rail");
  const pinned = composeDNA({ product: "Safar — guided trips to Hunza", vibe: "adventurous, cinematic", motion: "cinematic", references: "horizontal scroll" }).motion;
  if (pinned.moments.some((x) => x.moment.pins)) assert.ok(!pinned.patterns.some((p) => ["pinned-steps", "horizontal-scroll-section", "sticky-cards-stack"].includes(p.id)), "one pinning mechanism");
  assert.equal(pickMoments({ level: "cinematic", vibe: "cinematic", briefText: "", sections: [{ slot: "hero", pattern: {} }], rand: () => 0.5, heroTaken: true }).length, 0, "WebGL owns the hero");
});
t("moments: variety — the horizontal rail is not the default, and two pins never stack", () => {
  const briefs = [
    ["Kaarvan — handmade leather bags", "earthy, crafted, warm"], ["Dera 71 — rooftop restaurant in Lahore", "warm, bold, cinematic"],
    ["Ayesha Khan — product designer portfolio", "editorial, confident, creative"], ["Safar — guided trips to Hunza", "adventurous, cinematic, calm"],
    ["Jugaad Lab — creative studio", "playful, bold, experimental"], ["Studio Noor — architecture practice", "minimal, precise, calm"],
    ["Muskaan — dental clinic", "warm, calm, trustworthy"], ["GoofyJin — specialty coffee", "warm, playful, bold"],
  ];
  const ids = [];
  for (const [product, vibe] of briefs) for (const motion of ["expressive", "cinematic"]) {
    const ms = composeDNA({ product, vibe, motion }).motion?.moments ?? [];
    assert.ok(ms.filter((x) => x.moment.pins).length <= 1, `one pin max: ${product}`);
    ids.push(...ms.map((x) => x.moment.id));
  }
  const rail = ids.filter((x) => x === "horizontal-rail").length;
  assert.ok(rail <= ids.length * 0.2, `rail is ${rail}/${ids.length} of picks`);
  assert.ok(new Set(ids).size >= 4, `at least 4 different moments across briefs (got ${[...new Set(ids)].join(", ")})`);
  for (const [product, vibe] of briefs) assert.ok(!(composeDNA({ product, vibe, motion: "cinematic" }).motion?.patterns ?? []).some((p) => p.id === "horizontal-scroll-section"), `no unasked GSAP sideways scroll: ${product}`);
  const rise = composeDNA({ product: "my portfolio", vibe: "bold", motion: "subtle", references: "the image comes from below with boxes behind it" }).motion.moments;
  assert.equal(rise[0]?.moment.id, "layered-rise");
  assert.equal(pickMoments({ level: "cinematic", vibe: "", briefText: "full-screen photos that change as I scroll, and the menu should scroll horizontally", sections: [{ slot: "gallery", pattern: {} }, { slot: "menu-list", pattern: {} }], rand: () => 0.5 }).filter((x) => x.moment.pins).length, 1, "two asked pins → only the first");
});
t("decide: one line in, full brief out; the user's words always win; brands vary", () => {
  const d = decide("website for my bakery in Lahore");
  assert.equal(d.niche?.id, "restaurant");
  for (const k of ["vibe", "audience", "goal", "pageType", "motion"]) assert.ok(d.brief[k], `decided ${k}`);
  assert.ok(d.direction && d.decisions.some((x) => x.field === "direction"));
  const mine = decide("site for my café", { vibe: "moody, cinematic", motion: "subtle", brand: "#123456" });
  assert.equal(mine.brief.vibe, "moody, cinematic");
  assert.equal(mine.brief.motion, "subtle");
  assert.equal(mine.brief.brand, "#123456");
  assert.ok(mine.decisions.find((x) => x.field === "vibe").given);
  assert.equal(decide("a bold, playful website for my gym").brief.vibe, "bold, playful", "vibe words in the request are used");
  assert.equal(decide("portfolio, no animation please").brief.motion, "no animation");
  assert.equal(decide("site for my dental clinic").brief.motion, "subtle", "trust niches stay calm");
  const cafes = ["Chai Khana", "Brew Bros", "Kahwa House", "Bean There", "Roast Lab", "Daily Grind"].map((n) => decide(`website for ${n}, a coffee shop`));
  assert.ok(new Set(cafes.map((c) => c.brief.vibe)).size >= 2, "different cafés get different feels");
  assert.ok(new Set(cafes.map((c) => c.direction.id)).size >= 2, "different cafés get different directions");
  const v1 = decide("website for Chai Khana, a coffee shop", {}, 1), v0 = decide("website for Chai Khana, a coffee shop", {}, 0);
  assert.ok(v1.brief.vibe !== v0.brief.vibe || v1.direction.id !== v0.direction.id, "a variant is another take");
});
t("moments: spec names the section and the fetch line brings the code", () => {
  const d = getDirection("warm-organic");
  const b = { product: "Daal Roti — desi restaurant with a big menu", vibe: "warm, bold, playful", motion: "expressive — menu should scroll horizontally" };
  const spec = buildSpec(d, b, composeDNA(b, d));
  assert.match(spec, /### Signature moments \([12]\)/);
  assert.match(spec, /Horizontal rail \(`horizontal-rail`\) → the \*\*menu-list\*\* section/);
  // The code is fetched like every other recipe (inline code pushed specs toward the MCP output limit).
  assert.match(spec, /call `get_motion_recipes` with `ids: \[[^\]]*"horizontal-rail"/);
  assert.match(motionRecipeDoc("horizontal-rail"), /class="rail-track"/);
});

t("imagery: budgeted, image-free sections, niche-safe treatments, portfolio shows only the work", () => {
  const im = (b, v = 0) => composeDNA(b, undefined, v).imagery;
  const briefs = [
    { product: "GoofyJin — specialty coffee shop in Lahore", vibe: "calm, minimal, warm" },
    { product: "Safar — guided trips to Hunza", vibe: "adventurous, cinematic", motion: "cinematic" },
    { product: "Ledgerly — accounting SaaS", vibe: "confident, modern, precise" },
    { product: "Khaka — architecture studio", vibe: "minimal, architectural" },
    { product: "Toto — wooden toys shop", vibe: "playful, warm" },
    { product: "Daal Roti — desi restaurant", vibe: "warm, bold", motion: "expressive" },
  ];
  const tiles = new Set(["product-grid", "work-index"]);
  for (const b of briefs)
    for (let v = 0; v < 3; v++) {
      const x = im(b, v);
      const editorial = x.shots.filter((s) => !tiles.has(s.slot) && !(x.budget.max <= 3 && s.slot === "gallery")).reduce((n, s) => n + s.count, 0);
      const moments = composeDNA(b, undefined, v).motion?.moments ?? [];
      assert.ok(editorial <= x.budget.max + (moments.some((m) => m.moment.id === "pinned-image-sequence") ? 5 : 0), `${b.product} over budget: ${editorial} > ${x.budget.max}`);
      assert.ok(x.noImage.length >= 1, `${b.product}: some sections must stay photo-free`);
      assert.ok(!x.treatment.never.includes(composeDNA(b, undefined, v).niche?.id), `${b.product}: ${x.treatment.id} is wrong for this niche`);
      assert.notEqual(x.motifs.primary.id, x.motifs.accent?.id);
    }
  for (let v = 0; v < 8; v++) {
    const d = composeDNA({ product: "Ring Six — boxing gym", vibe: "bold, energetic, raw" }, undefined, v);
    if (d.colorSystem?.accentMode === "ink") assert.notEqual(d.imagery.treatment.id, "duotone", "no-hue system keeps photo colour");
  }
  for (let v = 0; v < 4; v++) {
    const r = im({ product: "Daal Roti — desi restaurant", vibe: "warm" }, v);
    assert.ok(!["mono-to-colour", "duotone"].includes(r.treatment.id), "food is never grayscale or duotone");
  }
  const khaka = im({ product: "Khaka — architecture studio", vibe: "minimal, architectural" });
  // A recipe built on photos (a story with a photo per subsection, a footer over a photo) is fed the studio's own work, never stock.
  assert.ok(khaka.shots.every((s) => ["hero", "work-index", "gallery"].includes(s.slot) || /the studio's own project photos/.test(s.subject)), "portfolio: no decorative photos " + khaka.shots.map((s) => `${s.slot}: ${s.subject}`));
  assert.ok(Object.values(BUDGETS).every((b) => b.min <= b.max));
  for (const m of MOTIFS) assert.ok(!/#[0-9a-f]{6}\b/i.test(m.css.replace(/%23[0-9a-f]{3,6}/gi, "")) && (m.id === "grain-overlay" || /var\(--/.test(m.css + m.placeholderFill)), `${m.id} uses shade vars, no raw hex`);
  for (const t of TREATMENTS) assert.ok(!/#[0-9a-f]{6}\b/i.test(t.css), `${t.id} no raw hex`);
});

t("copy: composite tells separate the generated example pages from plain real-style copy", () => {
  const page = (n, f = "index") => readFileSync(new URL(`../../${n}/${f}.html`, import.meta.url), "utf8");
  assert.ok(detectCopyTells(page("bachat", "index-v1-old")).score >= 3, "old bachat reads as AI");
  assert.ok(detectCopyTells(page("ringsix", "index-v1-old")).score >= 3, "old ringsix reads as AI");
  assert.ok(detectCopyTells(page("ringsix")).score < 3, "rebuilt ringsix (phase-3 spec) passes");
  assert.ok(detectCopyTells(page("khaka")).score < 3);
  const real = `<h1>Email for developers</h1><h2>Dishoom serves Bombay comfort food in eight cafés across the UK.</h2><h2>Menu</h2><h2>Visit us</h2>
    <p>Since 2013 we have roasted coffee in small batches on a 15-kilo Probat in Lahore, and we ship on Tuesdays.</p><p>Open 8am to 11pm.</p><a>Book a table for tonight</a>`;
  assert.equal(detectCopyTells(real).score, 0, JSON.stringify(detectCopyTells(real).findings));
  const ids = (h) => detectCopyTells(h).findings.map((f) => f.id);
  assert.ok(ids("<h2>Name it. Watch it fill.</h2>").includes("fragment-stack-headline"));
  assert.ok(ids("<h2>Serious beans, goofy people.</h2>").includes("mirrored-pair-headline"));
  assert.ok(ids("<h2>Before you order</h2>").includes("before-you-heading"));
  assert.ok(ids("<p>A coach sets your weight, not your ego.</p>").includes("not-x-antithesis"));
  assert.ok(!ids("<h2>Questions about delivery</h2>").length);
});
t("copy: spec carries the copy plan with patterns for the niche", () => {
  const d = getDirection("warm-organic");
  const b = { product: "Daal Roti — desi restaurant in Karachi", vibe: "warm, playful" };
  const spec = buildSpec(d, b, composeDNA(b, d));
  assert.match(spec, /## Copy\nMeasured on 43 real homepages/);
  assert.match(spec, /### Patterns to use/);
  assert.match(spec, /One joke per page/);
  const quiet = buildSpec(d, { ...b, vibe: "calm, minimal" }, composeDNA({ ...b, vibe: "calm, minimal" }, d));
  assert.match(quiet, /No jokes or cute asides/);
});

// --- Found while rebuilding GoofyJin from the phase-3 spec (2026-12-04) ---
t("reveal: recipes that start fully clipped watch the parent, not the clipped element", () => {
  // A fully clipped element (clip-path: inset(100%…)) never reports as intersecting, so the curtain never opened.
  const fullClip = /inset\(\s*(?:100%\s+0|0%?\s+0%?\s+100%)/;
  const recipes = [...MOTION.map((r) => ({ id: r.id, css: r.css, js: r.js })), ...library().motion.patterns.map((p) => ({ id: p.id, css: p.css, js: p.js }))];
  const clipped = recipes.filter((r) => r.css && fullClip.test(r.css) && /IntersectionObserver/.test(r.js ?? ""));
  assert.ok(clipped.length >= 2, "curtain + clip-wipe are covered");
  for (const r of clipped) assert.match(r.js, /parentElement/, `${r.id} observes the clipped element itself`);
});
t("rail: snap scrollers pad the snap point to the gutter", () => {
  const rail = MOMENTS.find((m) => m.id === "horizontal-rail");
  assert.match(rail.css, /scroll-snap-type: x mandatory;[^}]*scroll-padding-inline/);
  for (const p of library().motion.patterns.filter((x) => /scroll-snap-type:\s*x mandatory/.test(x.css ?? "") && /padding:\s*0 6vw/.test(x.css)))
    assert.match(p.css, /scroll-padding-inline/, `${p.id} snaps items to the screen edge`);
});
t("imagery: index tiles are counted apart from the editorial budget", () => {
  const d = getDirection("quiet-luxury");
  const b = { product: "Beanery — coffee roastery selling beans online", vibe: "premium, earthy, cinematic", motion: "cinematic" };
  const spec = buildSpec(d, b, composeDNA(b, d));
  const m = spec.match(/## Imagery — (\d+) images \(budget (\d+)–(\d+)\)( \+ (\d+) index tiles?)?/);
  assert.ok(m, "imagery heading");
  assert.ok(+m[1] <= +m[3], `editorial count ${m[1]} is over its own budget ${m[3]}`);
  if (/\| product-grid \|/.test(spec)) assert.ok(m[5], "tiles are named in the heading");
});
t("layout: a café gets shop and subscription sections only when the brief sells them", () => {
  const d = getDirection("quiet-luxury");
  const cafe = { product: "GoofyJin — organic coffee shop in Pakistan (small-batch beans, slow pours, playful menu)", vibe: "premium, earthy, cinematic", content: "Menu: Espresso Rs 450, Flat White Rs 650" };
  const slots = (b) => composeDNA(b, d).layout.sections.map((s) => s.slot);
  assert.ok(!slots(cafe).includes("product-grid") && !slots(cafe).includes("pricing"), slots(cafe).join(","));
  assert.match(buildSpec(d, cafe, composeDNA(cafe, d)), /Left out: \*\*product-grid\*\*/);
  const shop = { ...cafe, goal: "sell beans online and grow the monthly subscription" };
  assert.ok(slots(shop).includes("product-grid") && slots(shop).includes("pricing"), slots(shop).join(","));
  // Other niches keep their sections untouched.
  const saas = { product: "Ledgerly — accounting SaaS for small businesses", vibe: "precise, calm" };
  assert.deepEqual(composeDNA(saas, getDirection("swiss-editorial")).layout.leftOut ?? [], []);
});
t("spec: recipe code is fetched on demand so the spec fits the MCP output limit", () => {
  // One café spec was 65.8k chars and broke the 25k-token tool limit (~2.6 chars/token for this mix).
  let max = 0, at = "";
  for (const d of DIRECTIONS) for (const product of ["GoofyJin — organic coffee shop", "Noor Studio — architecture studio", "Ledgerly — B2B accounting SaaS", "Kaarkhana — branding agency with fixed project prices", "Shifa Dental — dental clinic in Lahore, 12,000 patients since 2009"]) {
    const b = { product, vibe: "premium, bold, cinematic", motion: "cinematic", theme: "both" };
    const s = buildSpec(d, b, composeDNA(b, d));
    if (s.length > max) { max = s.length; at = `${d.id} / ${product}`; }
    const fetch = s.match(/call `get_motion_recipes` with `ids: \[([^\]]*)\]`/);
    if (/Use exactly these patterns \([1-9]/.test(s)) {
      assert.ok(fetch, `${d.id}: no fetch line`);
      for (const id of [...fetch[1].matchAll(/"([^"]+)"/g)].map((x) => x[1])) assert.doesNotMatch(motionRecipeDoc(id), /Unknown recipe/, `${id} can't be fetched`);
    }
  }
  // 60k chars ≈ 23k tokens: room for the Hero, Features, How it works, Testimonials, Pricing and Footer blocks,
  // still ~2k tokens under the 25k cap. Section blocks stay compact (the full recipe is one catalog call away), and
  // moment and signature code is fetched with get_motion_recipes like every other recipe.
  assert.ok(max < 60000, `largest spec ${max} chars (${at})`);
});

// ---------- calibration (research/design-md study set) ----------
t("calibration: loads with size curves and numeric shares", () => {
  const C = library().calibration;
  assert.ok(C.sizeCurves.length >= 5, "size curves");
  assert.ok(C.findings.length >= 5, "findings");
  for (const v of Object.values(C.shape.buttonShape)) assert.equal(typeof v, "number");
  const sum = Object.values(C.elevation).reduce((a, b) => a + b, 0);
  assert.ok(sum > 0.95 && sum < 1.05, `elevation shares sum ${sum}`);
});
t("calibration: size curve loosens as size drops; tracking never positive", () => {
  const sizes = [24, 32, 40, 56, 72, 96, 128];
  for (let i = 1; i < sizes.length; i++) assert.ok(lineHeightFor(sizes[i]) <= lineHeightFor(sizes[i - 1]), `lh at ${sizes[i]}`);
  assert.ok(lineHeightFor(40) >= 1.15 && lineHeightFor(96) <= 1.05);
  for (const px of sizes) assert.ok(trackingFor(px) <= 0 && trackingFor(px) >= -0.03, `tracking at ${px}`);
});
t("ui: shape read from direction text (pill, square, near-square, ranges)", () => {
  assert.equal(shapeFromText("16–24px cards, 999px buttons").shape, "pill");
  assert.equal(shapeFromText("16–24px cards, 999px buttons").radius.card, 20);
  assert.equal(shapeFromText("20–28px on images, 999px pills for buttons").shape, "pill");
  assert.equal(shapeFromText("0px (sharp). Pills only for tags.").shape, "square");
  assert.equal(shapeFromText("0 or full circles, nothing in between").shape, "square");
  assert.equal(shapeFromText("4px").shape, "near-square");
  const r = shapeFromText("6–10px");
  assert.equal(r.radius.button, 6);
  assert.equal(r.radius.card, 10);
  assert.equal(shapeFromText(""), null);
});
t("ui: every direction gets usable controls; same seed, same system", () => {
  for (const d of DIRECTIONS) {
    const u = pickUiSystem({ direction: d, rand: rng(7) });
    assert.ok(u.controls.md >= 40 && u.controls.touch >= 44, d.id);
    assert.ok(u.radius.card >= 0 && u.spacing.section >= 64 && u.spacing.sectionSm >= 40, d.id);
    assert.ok(u.responsive.some((x) => /768/.test(x)), d.id);
    assert.deepEqual(u, pickUiSystem({ direction: d, rand: rng(7) }), `${d.id} deterministic`);
  }
  assert.equal(pickUiSystem({ direction: getDirection("swiss-editorial") ?? DIRECTIONS[0], rand: rng(1) }).shapeFrom, "direction");
  // No direction: calibrated pick; tech niches get denser controls than consumer niches.
  assert.equal(pickUiSystem({ nicheId: "saas", rand: rng(1) }).controls.md, 40);
  assert.equal(pickUiSystem({ nicheId: "coffee-cafe", rand: rng(1) }).controls.md, 44);
  assert.equal(pickUiSystem({ nicheId: "saas", rand: rng(1) }).shapeFrom, "calibrated");
});
t("ui: DNA carries the UI system; a visual style takes over the shape", () => {
  const b = { product: "Ledgerly — B2B accounting SaaS", vibe: "calm precise" };
  const dna = composeDNA(b, DIRECTIONS[0]);
  assert.ok(dna.ui && dna.ui.controls.md === 40);
  const styled = composeDNA({ ...b, style: "neubrutalism" }, DIRECTIONS[0]);
  if (styled.style) assert.equal(styled.ui.shapeFrom, "style");
});
t("spec: shape & components, responsive, tokens and Tailwind v4 @theme", () => {
  const d = DIRECTIONS[0];
  const b = { product: "Ledgerly — B2B accounting SaaS", vibe: "calm precise", stack: "Next.js + Tailwind" };
  const s = buildSpec(d, b, composeDNA(b, d));
  assert.match(s, /## Shape & components/);
  assert.match(s, /## Responsive/);
  assert.match(s, /--radius-button: /);
  assert.match(s, /--control-md: \d+px/);
  assert.match(s, /@theme \{[\s\S]*--spacing-section: \d+px/);
  assert.match(s, /Size curve/);
  assert.match(s, /768px, 1024px and 1440px/);
  assert.doesNotMatch(s, /^## Shape$/m);
  // No DNA (direction only) still gets the blocks.
  const plain = buildSpec(d, { product: "x", vibe: "calm" });
  assert.match(plain, /## Shape & components/);
  assert.match(plain, /--radius-card: /);
});
t("type: mobile headline line-height loosens from the size curve; caps skipped", () => {
  assert.equal(minPx("clamp(2.5rem, 6vw, 6rem)"), 40);
  assert.equal(minPx("8vw"), 30);
  assert.equal(minPx("72px"), 72);
  const base = { type: { h1: { lineHeight: "0.9" }, h2: { lineHeight: "1.1" } }, h1Size: "clamp(2.5rem, 7vw, 7rem)", h2Size: "clamp(1.75rem, 3vw, 2.5rem)", h1Tracking: "-0.04em", h2Tracking: "-0.02em", h1Case: "none", h2Case: "none" };
  const css = mobileHeadingCss(base);
  assert.match(css, /@media \(max-width: 767px\)/);
  assert.match(css, /h1, \.display \{ line-height: 1\.\d+; letter-spacing: -?0?\.?\d*(?:em)?; \}/);
  assert.ok(!/-0\.04em/.test(css), "tracking relaxed on mobile");
  assert.equal(mobileHeadingCss({ ...base, h1Case: "upper", h2Case: "upper" }), "");
  assert.equal(mobileHeadingCss({ ...base, h1Size: "6rem", h2Size: "4rem" }), "");
});
t("audit: calibrated component rules fire on real problems only", () => {
  assert.ok(rules('<button class="h-8 px-3">Go</button>').includes("small-touch-target"));
  assert.ok(rules("<style>.btn{height:32px}</style><a class='btn'>x</a>").includes("small-touch-target"));
  assert.ok(!rules('<button class="h-11 px-5">Go</button><button class="size-9 min-h-11">x</button>').includes("small-touch-target"));
  assert.ok(!rules('<img class="h-8" src="a.png" alt="">').includes("small-touch-target"));
  assert.ok(rules('<h1 class="font-light">a</h1><h2 class="font-semibold">b</h2><h3 class="font-bold">c</h3>').includes("heading-weight-sprawl"));
  assert.ok(!rules('<h1 class="font-medium">a</h1><h2 class="font-medium">b</h2><h3 class="font-semibold">c</h3>').includes("heading-weight-sprawl"));
  assert.ok(rules("<style>h1{font-weight:300}h2{font-weight:600}h3{font-weight:800}</style><h1>a</h1>").includes("heading-weight-sprawl"));
  assert.ok(rules('<div class="rounded-sm"></div><div class="rounded-md"></div><div class="rounded-lg"></div><div class="rounded-xl"></div><div class="rounded-2xl"></div><div class="rounded-3xl"></div>').includes("radius-sprawl"));
  assert.ok(!rules('<div class="rounded-md"></div><div class="rounded-xl"></div><a class="rounded-full"></a><div class="rounded-none"></div>').includes("radius-sprawl"));
  assert.ok(rules("<style>h1{font-size:64px;line-height:1.5}</style><h1>a</h1>").includes("loose-display-leading"));
  assert.ok(rules('<h1 class="text-6xl leading-relaxed">a</h1>').includes("loose-display-leading"));
  assert.ok(!rules("<style>h1{font-size:64px;line-height:1.05}</style><h1>a</h1>").includes("loose-display-leading"));
  assert.ok(!rules("<style>h1{font-size:28px;line-height:1.4}</style><h1>a</h1>").includes("loose-display-leading"));
});

t("decide: the decided niche sticks (audience text never re-detects another niche)", () => {
  const d = decide("Website for a wedding and portrait photographer in Lahore");
  assert.equal(d.niche?.id, "photographer-portfolio");
  assert.equal(d.brief.niche, "photographer-portfolio");
  assert.equal(composeDNA(d.brief, d.direction).niche?.id, "photographer-portfolio");
  // Without the pinned id, product text still beats the audience sentence ("brides/clients").
  const { niche: _, ...loose } = d.brief;
  assert.equal(composeDNA(loose, d.direction).niche?.id, "photographer-portfolio");
});
t("layout: platform-only patterns stay out of other businesses in a broad niche", () => {
  const toolset = library().layout.sections.features.find((p) => p.id === "feat-planning-toolset-thumb-strip");
  assert.ok(toolset?.onlyFor, "toolset strip is scoped");
  for (let v = 0; v < 8; v++) {
    const d = decide("Wedding photographer in Lahore", {}, v);
    assert.ok(!composeDNA(d.brief, d.direction, v).layout.sections.some((s) => s.pattern.id === toolset.id), `variant ${v}`);
  }
  assert.ok(new RegExp(toolset.onlyFor, "i").test("wedding planning app with registry and RSVP"));
});
t("moments: every photo moment gets a section that carries its photos", () => {
  for (const m of MOMENTS) assert.equal(typeof m.minImages, "number", m.id);
  for (const r of ["Website for a wedding and portrait photographer in Lahore", "Wedding photographer in Lahore", "wedding planning app with registry and RSVP", "fashion store in Karachi", "architecture studio"]) {
    for (let v = 0; v < 4; v++) {
      const d = decide(r, {}, v);
      const dna = composeDNA(d.brief, d.direction, v);
      for (const x of dna.motion?.moments ?? []) {
        if (!x.moment.minImages) continue;
        const shot = dna.imagery.shots.find((s) => s.slot === x.slot);
        assert.ok(shot && shot.count >= x.moment.minImages, `${r} v${v}: ${x.moment.id} on ${x.slot} has ${shot?.count ?? 0} photos`);
      }
      assert.ok(!/sideways|horizontal/i.test(dna.layout.rhythm?.description ?? ""), `${r} v${v}: sideways rhythm without an ask`);
    }
  }
  // A type-only section (credits roll) never hosts a photo moment.
  const credits = library().layout.sections.team.find((p) => p.id === "team-credits-roll-roster");
  const got = pickMoments({ level: "cinematic", vibe: "editorial, cinematic", nicheId: "wedding", briefText: "counter-scrolling columns", sections: [{ slot: "team", pattern: credits }], rand: rng(1) });
  assert.ok(!got.some((x) => x.moment.minImages && x.slot === "team"));
});
t("audit: three equal columns are only flagged when they are feature cards", () => {
  assert.ok(!rules("<style>.drift{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.collections{display:grid;grid-template-columns:repeat(3,1fr)}</style><h1>a</h1>").includes("three-card-grid"));
  assert.ok(rules("<style>.features{display:grid;grid-template-columns:repeat(3,1fr)}.services{display:grid;grid-template-columns:repeat(3,1fr)}</style><h1>a</h1>").includes("three-card-grid"));
  assert.ok(!rules('<div class="grid grid-cols-3 gallery"></div><div class="grid md:grid-cols-3 pricing"></div>').includes("three-card-grid"));
});

t("heroes: catalog is complete and every recipe is well formed", () => {
  const ids = new Set();
  for (const h of HEROES) {
    assert.ok(!ids.has(h.id), `duplicate hero ${h.id}`); ids.add(h.id);
    assert.ok(HERO_FAMILIES.some((f) => f.id === h.family), `${h.id}: unknown family`);
    assert.ok(h.layers.length >= 2 && h.bestFor.length && h.wireframe && h.type.size && h.mobile && h.a11y, `${h.id}: missing fields`);
    for (const nid of h.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${h.id}: unknown niche ${nid}`);
  }
  assert.ok(HERO_FAMILIES.every((f) => HEROES.some((h) => h.family === f.id)), "every family has a recipe");
});
t("heroes: asked by id or family, picked with variety, and written into the spec", () => {
  assert.equal(askedHero("use hero photo-annotation-pin please")?.id, "photo-annotation-pin");
  assert.equal(askedHero("cutout-stage")?.family, "cutout-stage");
  assert.equal(pickHero({ brief: { product: "dental clinic", hero: "diagram-hub-nodes" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "diagram-hub-nodes");
  const picked = new Set();
  for (let i = 0; i < 12; i++) {
    const hd = pickHero({ brief: { product: "a café in Lahore", vibe: "warm" }, nicheId: "coffee-cafe", rand: rng(i + 1) });
    picked.add(hd.recipe.id);
    assert.equal(hd.alternatives.length, 2);
    assert.ok(hd.alternatives.every((a) => a.family !== hd.recipe.family), "alternatives come from other families");
  }
  assert.ok(picked.size >= 3, `only ${picked.size} heroes over 12 seeds`);
  const d = decide("website for a dental clinic in Karachi");
  const dna = composeDNA(d.brief, d.direction);
  const spec = buildSpec(d.direction, d.brief, dna);
  assert.match(spec, /## Hero — /);
  assert.ok(spec.includes(`\`${dna.hero.recipe.id}\``));
  assert.match(heroBlock(dna.hero), /hero: "/);
  assert.match(heroCatalog("health-clinic"), /photo-annotation-pin|object-three-zone/);
});
t("audit: line-level emphasis and two-tone names pass, one styled word still fails", () => {
  assert.ok(!rules("<h1>Quiet<br><em>precision.</em></h1>").includes("accent-word-headline"));
  assert.ok(!rules('<h1>NOOR <b class="gold">HEIGHTS</b></h1>').includes("accent-word-headline"));
  assert.ok(!rules('<h1>Every face <span style="display:block">holds a story</span></h1>').includes("accent-word-headline"));
  assert.ok(rules('<h2>Grown <span class="serif-italic">slow</span></h2>').includes("accent-word-headline"));
});

t("heroes: every recipe has a full phone plan, written into the spec", () => {
  const layouts = Object.keys(PHONE_LAYOUTS);
  for (const h of HEROES) {
    const m = h.mobile;
    assert.ok(m && typeof m === "object", `${h.id}: mobile is a plan, not a line`);
    assert.ok(layouts.includes(m.layout), `${h.id}: unknown phone layout ${m.layout}`);
    assert.ok(["content", "100svh"].includes(m.height), `${h.id}: height`);
    assert.ok(m.order.length >= 3, `${h.id}: phone order too short`);
    assert.ok(/clamp\(|vw/.test(m.headline.size), `${h.id}: phone headline size must be fluid`);
    assert.ok(m.headline.maxLines >= 1 && m.headline.maxLines <= 5, `${h.id}: maxLines`);
    for (const k of ["visual", "cta", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 20, `${h.id}: phone ${k}`);
    assert.ok(Array.isArray(m.keep) && Array.isArray(m.drop), `${h.id}: keep/drop`);
    if (m.height === "100svh") assert.equal(m.layout, "text-on-photo", `${h.id}: only photo heroes fill the screen`);
  }
  assert.ok(new Set(HEROES.map((h) => h.mobile.layout)).size >= 4, "phone layouts vary");
  const block = phoneBlock(getHero("photo-annotation-pin"));
  assert.match(block, /Hero on phones \(375px\) — text-on-photo/);
  assert.match(block, /100svh/);
  assert.match(block, /375×667/);
  assert.match(block, /at most 2 lines/);
  assert.ok(block.includes(HERO_PHONE_SUMMARY), "phone rules travel with the hero");
  assert.ok(HERO_PHONE_RULES.length >= 8);
  assert.match(heroCatalog("photo-annotation-pin"), /### Hero on phones/);
});
t("audit: phone breakers — no viewport meta, 100vh heroes, fixed display sizes", () => {
  assert.ok(rules("<html><head><title>x</title></head><body><main><h1>a</h1></main></body></html>").includes("no-viewport-meta"));
  assert.ok(!rules('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main></main></body></html>').includes("no-viewport-meta"));
  assert.ok(rules("<style>.hero{height:100vh}</style><h1>a</h1>").includes("full-height-vh"));
  assert.ok(rules('<section class="h-screen"><h1>a</h1></section>').includes("full-height-vh"));
  assert.ok(!rules("<style>.hero{height:100vh;height:100svh}</style><h1>a</h1>").includes("full-height-vh"));
  assert.ok(!rules('<section class="min-h-svh"><h1>a</h1></section>').includes("full-height-vh"));
  assert.ok(rules("<style>h1{font-size:120px;line-height:1}</style><h1>a</h1>").includes("fixed-display-size"));
  assert.ok(!rules("<style>h1{font-size:clamp(3rem,12vw,7.5rem)}</style><h1>a</h1>").includes("fixed-display-size"));
  assert.ok(!rules("<style>h1{font-size:120px}@media (max-width:767px){h1{font-size:48px}}</style><h1>a</h1>").includes("fixed-display-size"));
  assert.ok(rules('<h1 class="text-8xl">a</h1>').includes("fixed-display-size"));
  assert.ok(!rules('<h1 class="text-5xl md:text-8xl">a</h1>').includes("fixed-display-size"));
});
t("audit: search basics — lang, title, meta description, one h1 (whole pages only)", () => {
  const good = '<html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Noor Bakery: cakes in Lahore</title><meta name="description" content="Custom cakes baked fresh in Lahore."></head><body><main><h1>Cakes</h1><svg><title>logo</title></svg></main></body></html>';
  const seo = ["no-html-lang", "no-title", "duplicate-title", "no-meta-description", "no-h1", "multiple-h1"];
  assert.deepEqual(rules(good).filter((r) => seo.includes(r)), [], "a complete page passes; an svg <title> is not a second page title");
  const bare = rules("<html><head></head><body><main><p>x</p></main></body></html>");
  for (const r of ["no-html-lang", "no-title", "no-meta-description", "no-h1"]) assert.ok(bare.includes(r), r);
  assert.equal(audit("<html><head></head><body></body></html>").issues.find((i) => i.rule === "no-title").severity, "error");
  assert.ok(rules('<html lang="en"><head><title> </title></head><body></body></html>').includes("no-title"), "empty title");
  assert.ok(rules("<html><head><title>a</title><title>b</title></head><body></body></html>").includes("duplicate-title"));
  assert.ok(rules('<html><head><meta name="description" content=""></head><body></body></html>').includes("no-meta-description"), "empty description");
  assert.ok(rules("<html><body><h1>a</h1><h1>b</h1></body></html>").includes("multiple-h1"));
  // a whole site linted as one string: each page is judged on its own
  const page = (t, h) => `<!doctype html><html lang="en"><head><title>${t}</title><meta name="description" content="d"></head><body><main>${h}</main></body></html>`;
  const site = audit(page("Home", "<h1>Home</h1>") + "\n/* about.html */\n" + page("About", "<h1>About</h1>")).issues.map((i) => i.rule);
  assert.deepEqual(site.filter((r) => seo.includes(r)), [], "two good pages are not a duplicate title or two h1s");
  const half = audit(page("Home", "<h1>Home</h1>") + page("", "<p>x</p>")).issues;
  assert.match(half.find((i) => i.rule === "no-title").message, /^1 of 2 pages/);
  assert.ok(half.some((i) => i.rule === "no-h1"));
  // fragments (a section, a component) are not judged on page-level tags
  const frag = rules('<section><h2>Menu</h2><img src="a.jpg" alt="cake"></section>');
  assert.deepEqual(frag.filter((r) => seo.includes(r)), []);
});

t("footers: catalog is complete and every recipe has a full phone plan", () => {
  const ids = new Set();
  const layouts = Object.keys(FOOTER_PHONE_LAYOUTS);
  for (const f of FOOTERS) {
    assert.ok(!ids.has(f.id), `duplicate footer ${f.id}`); ids.add(f.id);
    assert.ok(FOOTER_FAMILIES.some((x) => x.id === f.family), `${f.id}: unknown family`);
    assert.ok(f.layers.length >= 2 && f.bestFor.length && f.wireframe && f.closingBand && f.links && f.legal && f.a11y, `${f.id}: missing fields`);
    for (const nid of f.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${f.id}: unknown niche ${nid}`);
    const m = f.mobile;
    assert.ok(layouts.includes(m.layout), `${f.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 3, `${f.id}: phone order too short`);
    for (const k of ["links", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 20, `${f.id}: phone ${k}`);
    assert.ok(Array.isArray(m.keep) && Array.isArray(m.drop), `${f.id}: keep/drop`);
  }
  assert.ok(FOOTER_FAMILIES.every((x) => FOOTERS.some((f) => f.family === x.id)), "every family has a recipe");
  assert.ok(new Set(FOOTERS.map((f) => f.mobile.layout)).size >= 4, "phone layouts vary");
  assert.ok(FOOTER_PHONE_RULES.length >= 8);
});
t("footers: asked by id or family, picked with variety, written into the spec, and replace the CTA band", () => {
  assert.equal(askedFooter("use footer visit-map-hours")?.id, "visit-map-hours");
  assert.equal(askedFooter("quiet-line")?.family, "quiet-line");
  assert.equal(pickFooter({ brief: { product: "a café", footer: "app-fan-screens" }, nicheId: "coffee-cafe", rand: rng(1) }).recipe.id, "app-fan-screens");
  const picked = new Set();
  for (let i = 0; i < 12; i++) {
    const fd = pickFooter({ brief: { product: "a café in Lahore", vibe: "warm" }, nicheId: "coffee-cafe", rand: rng(i + 1) });
    picked.add(fd.recipe.id);
    assert.equal(fd.alternatives.length, 2);
    assert.ok(fd.alternatives.every((a) => a.family !== fd.recipe.family), "alternatives come from other families");
    assert.notEqual(fd.recipe.closing, "app", "no app footer without an app");
  }
  assert.ok(picked.size >= 3, `only ${picked.size} footers over 12 seeds`);
  const appPicks = [1, 2, 3, 4, 5, 6].map((i) => pickFooter({ brief: { product: "travel agency with a booking app on iOS and Android" }, nicheId: "hotel-travel", rand: rng(i) }).recipe.closing);
  assert.ok(appPicks.filter((c) => c === "app").length >= 3, `an app brief mostly gets the app footer: ${appPicks}`);
  for (let i = 0; i < 6; i++) {
    const d = decide(`website for a SaaS invoicing tool, take ${i}`);
    const dna = composeDNA({ ...d.brief, variant: i }, d.direction);
    const spec = buildSpec(d.direction, d.brief, dna);
    assert.match(spec, /## Footer — /);
    assert.ok(spec.includes(`\`${dna.footer.recipe.id}\``));
    assert.ok(dna.layout.sections.some((x) => x.slot === "footer"), "footer section kept");
    if (dna.footer.replacesCta) assert.ok(!dna.layout.sections.some((x) => x.slot === "cta"), "CTA band removed when the footer closes the page");
    if (closesThePage(dna.footer.recipe) && dna.footer.replacesCta) assert.match(footerBlock(dna.footer), /CTA/);
  }
  const doc = footerCatalog("visit-map-hours");
  assert.match(doc, /Every footer on phones:/);
  assert.ok(doc.includes(getFooter("visit-map-hours").wireframe.split("\n")[0]), "full recipe carries the wireframe");
  assert.match(footerCatalog("restaurant"), /visit-/);
  assert.ok(footerBlock(pickFooter({ brief: { product: "bakery" }, nicheId: "bakery", rand: rng(2) })).includes(FOOTER_PHONE_SUMMARY), "phone summary travels with the footer");
});

t("features: catalog is complete, every recipe has a full phone plan, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(FEATURE_PHONE_LAYOUTS);
  for (const f of FEATURES) {
    assert.ok(!ids.has(f.id), `duplicate features recipe ${f.id}`); ids.add(f.id);
    assert.ok(FEATURE_FAMILIES.some((x) => x.id === f.family), `${f.id}: unknown family`);
    assert.ok(f.layers.length >= 2 && f.bestFor.length && f.wireframe && f.head && f.item && f.grid && f.a11y && f.studiedFrom, `${f.id}: missing fields`);
    assert.ok(f.items[0] >= 2 && f.items[1] >= f.items[0], `${f.id}: item range`);
    assert.equal(f.pins, f.interaction === "scroll", `${f.id}: only scroll stories pin`);
    for (const nid of f.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${f.id}: unknown niche ${nid}`);
    const m = f.mobile;
    assert.ok(layouts.includes(m.layout), `${f.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${f.id}: phone order too short`);
    for (const k of ["items", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${f.id}: phone ${k}`);
    if (f.pins) assert.equal(m.layout === "unpinned" || m.layout === "swipe-row", true, `${f.id}: a pinned recipe is unpinned on phones`);
    if (f.interaction === "hover") assert.ok(m.layout !== "stack" || /hover|photo/i.test(m.items + m.drop.join(" ")), `${f.id}: hover has a phone answer`);
  }
  assert.ok(FEATURE_FAMILIES.every((x) => FEATURES.some((f) => f.family === x.id)), "every family has a recipe");
  assert.ok(new Set(FEATURES.map((f) => f.mobile.layout)).size >= 5, "phone layouts vary");
  assert.ok(FEATURE_PHONE_RULES.length >= 8);
  for (const nid of library().niches.map((x) => x.id)) assert.ok(FEATURES.filter((f) => f.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 features recipes`);
});
t("features: asked by id or family, carriers that exist, one pinned section, in the spec", () => {
  assert.equal(askedFeatures("features: index-preview please")?.id, "index-preview");
  assert.equal(askedFeatures("use the numbered family")?.family, "numbered");
  assert.equal(askedFeatures("proof bars")?.id, "proof-bars");
  assert.equal(pickFeatures({ brief: { product: "a clinic", features: "bento-photo-mosaic" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "bento-photo-mosaic");
  // noPin keeps sticky recipes out even when asked
  const np = pickFeatures({ brief: { product: "a studio", features: "card-shuffle" }, nicheId: "creative-agency", noPin: true, rand: rng(1) });
  assert.ok(!np.recipe.pins && /pins a section/.test(np.why[0]));
  const picked = new Set();
  for (let i = 0; i < 12; i++) {
    const fd = pickFeatures({ brief: { product: "a dental clinic in Karachi", vibe: "calm" }, nicheId: "health-clinic", rand: rng(i + 1) });
    picked.add(fd.recipe.id);
    assert.equal(fd.alternatives.length, 2);
    assert.ok(fd.alternatives.every((a) => a.family !== fd.recipe.family), "alternatives come from other families");
    assert.notEqual(fd.recipe.assets, "ui", "no UI crops for a clinic with no product screen");
  }
  assert.ok(picked.size >= 3, `only ${picked.size} features recipes over 12 seeds`);
  const objects = [1, 2, 3, 4, 5, 6].map((i) => pickFeatures({ brief: { product: "an automatic watch brand" }, nicheId: "jewelry", rand: rng(i) }).recipe.id);
  assert.ok(objects.filter((x) => x === "product-spec-sheet").length >= 2, `a watch brand often gets the spec sheet: ${objects}`);
  const noApp = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickFeatures({ brief: { product: "an invoicing SaaS for freelancers" }, nicheId: "saas", rand: rng(i) }).recipe.id);
  assert.ok(!noApp.includes("sticky-device-steps"), "no sticky phone without a phone app");
  let withFeatures = 0;
  for (let i = 0; i < 6; i++) {
    const d = decide(`website for a SaaS invoicing tool, take ${i}`);
    const dna = composeDNA({ ...d.brief, variant: i }, d.direction);
    const spec = buildSpec(d.direction, d.brief, dna);
    const sec = dna.layout.sections.find((x) => x.slot === "features");
    if (!sec) continue;
    withFeatures++;
    assert.match(spec, /## Features — /);
    assert.equal(sec.pattern.id, dna.features.recipe.id, "the features slot uses the catalog recipe");
    const pinned = (dna.motion?.moments ?? []).filter((m) => m.moment.pins).length + (dna.features.recipe.pins ? 1 : 0);
    assert.ok(pinned <= 1, `at most one pinned section (${pinned})`);
  }
  assert.ok(withFeatures >= 3, "SaaS pages carry a features section");
  const doc = featuresCatalog("index-preview");
  assert.match(doc, /Every features section on phones:/);
  assert.ok(doc.includes(getFeature("index-preview").wireframe.split("\n")[1]), "full recipe carries the wireframe");
  assert.match(featuresCatalog("hotel-travel"), /amenity-ledger/);
  assert.ok(featuresBlock(pickFeatures({ brief: { product: "gym" }, nicheId: "fitness-gym", rand: rng(2) })).includes(FEATURE_PHONE_SUMMARY), "phone summary travels with the block");
});

t("testimonials: catalog is complete, every recipe has a full phone plan, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(TESTIMONIAL_PHONE_LAYOUTS);
  for (const r of TESTIMONIALS) {
    assert.ok(!ids.has(r.id), `duplicate testimonials recipe ${r.id}`); ids.add(r.id);
    assert.ok(TESTIMONIAL_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.wireframe && r.head && r.quote && r.grid && r.a11y && r.studiedFrom && r.needs.length, `${r.id}: missing fields`);
    assert.ok(r.quotes[0] >= 1 && r.quotes[1] >= r.quotes[0], `${r.id}: quote range`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["items", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    if (r.interaction === "drift") assert.ok(m.drop.some((d) => /drift/.test(d)), `${r.id}: drifting rows stop on phones`);
    if (r.interaction === "hover") assert.notEqual(m.layout, "stack", `${r.id}: hover has a phone answer`);
    if (r.interaction === "switch") assert.ok(["one-at-a-time", "swipe-row"].includes(m.layout), `${r.id}: a picker becomes one-at-a-time or a swipe row`);
    // The example copy is copied by builders: no stock lines in the wireframes.
    assert.ok(!/what our clients say|don't just take|amazing|highly recommend|lorem/i.test(r.wireframe), `${r.id}: slop in the wireframe`);
  }
  assert.ok(TESTIMONIAL_FAMILIES.every((x) => TESTIMONIALS.some((r) => r.family === x.id)), "every family has a recipe");
  assert.ok(new Set(TESTIMONIALS.map((r) => r.mobile.layout)).size >= 5, "phone layouts vary");
  assert.ok(new Set(TESTIMONIALS.map((r) => r.voice)).size >= 6, "voices vary");
  assert.ok(TESTIMONIAL_PHONE_RULES.length >= 8);
  for (const nid of library().niches.map((x) => x.id)) assert.ok(TESTIMONIALS.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 testimonials recipes`);
});
t("testimonials: asked by id or family, needs the brand can meet, varied, in the spec", () => {
  assert.equal(askedTestimonials("testimonials: card-deck please")?.id, "card-deck");
  assert.equal(askedTestimonials("use the ratings family")?.family, "ratings");
  assert.equal(askedTestimonials("the giant quote")?.id, "giant-quote");
  assert.equal(pickTestimonials({ brief: { product: "a clinic", testimonials: "video-wall" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "video-wall");
  const picked = new Set();
  for (let i = 0; i < 12; i++) {
    const td = pickTestimonials({ brief: { product: "a wedding photographer in Lahore", vibe: "warm" }, nicheId: "wedding", rand: rng(i + 1) });
    picked.add(td.recipe.id);
    assert.equal(td.alternatives.length, 2);
    assert.ok(td.alternatives.every((a) => a.family !== td.recipe.family), "alternatives come from other families");
    assert.ok(!td.recipe.needs.includes("video") && !td.recipe.needs.includes("logos"), `no video or logo recipe for a wedding photographer without them (${td.recipe.id})`);
  }
  assert.ok(picked.size >= 3, `only ${picked.size} testimonials recipes over 12 seeds`);
  const shops = [1, 2, 3, 4, 5, 6].map((i) => pickTestimonials({ brief: { product: "an online store for handmade chairs, 4.8 from 900 reviews" }, nicheId: "furniture-home", rand: rng(i) }).recipe.id);
  assert.ok(shops.filter((x) => x === "rating-summary").length >= 2, `a furniture shop with reviews often gets the rating summary: ${shops}`);
  const noScore = [1, 2, 3, 4, 5, 6].map((i) => pickTestimonials({ brief: { product: "an online store for handmade chairs" }, nicheId: "furniture-home", rand: rng(i) }).recipe.family);
  assert.ok(!noScore.includes("ratings"), `no score in the brief: no section built around one (${noScore})`);
  const vids = [1, 2, 3, 4, 5, 6].map((i) => pickTestimonials({ brief: { product: "a SaaS for teachers", content: "we have 12 video testimonials from schools" }, nicheId: "saas", rand: rng(i) }).recipe.id);
  assert.ok(vids.includes("video-wall"), `video testimonials can win when there are videos: ${vids}`);
  const noVid = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickTestimonials({ brief: { product: "an edtech app with video lessons" }, nicheId: "edtech", rand: rng(i) }).recipe.id);
  assert.ok(!noVid.includes("video-wall"), "video lessons are not video testimonials");
  // a footer that already closes on a quote pushes the one-big-voice recipes back
  let withTesti = 0;
  for (const q of ["wedding photographer in Lahore", "boutique hotel in Hunza", "invoicing SaaS for freelancers", "skincare brand selling serums"]) {
    const d = decide(q);
    const dna = composeDNA(d.brief, d.direction);
    const spec = buildSpec(d.direction, d.brief, dna);
    const sec = dna.layout.sections.find((x) => x.slot === "testimonials");
    if (!sec) continue;
    withTesti++;
    assert.match(spec, /## Testimonials — /);
    assert.equal(sec.pattern.id, dna.testimonials.recipe.id, "the testimonials slot uses the catalog recipe");
  }
  assert.equal(withTesti, 4, "these four briefs all carry a testimonials section");
  const doc = testimonialsCatalog("card-deck");
  assert.match(doc, /Every testimonials section on phones:/);
  assert.ok(doc.includes(getTestimonial("card-deck").wireframe.split("\n")[1]), "full recipe carries the wireframe");
  assert.match(testimonialsCatalog("hotel-travel"), /stay-reviews/);
  assert.ok(testimonialsBlock(pickTestimonials({ brief: { product: "gym" }, nicheId: "fitness-gym", rand: rng(2) })).includes(TESTIMONIAL_PHONE_SUMMARY), "phone summary travels with the block");
});

t("process: catalog is complete, every recipe has a full phone plan, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(PROCESS_PHONE_LAYOUTS);
  for (const r of PROCESS_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate process recipe ${r.id}`); ids.add(r.id);
    assert.ok(PROCESS_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.wireframe && r.head && r.step && r.grid && r.a11y && r.studiedFrom && r.needs.length, `${r.id}: missing fields`);
    assert.ok(r.steps[0] >= 3 && r.steps[1] >= r.steps[0], `${r.id}: step range`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["items", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    if (r.pins) assert.ok(m.drop.some((d) => /sticky|pin/.test(d)), `${r.id}: nothing pins on phones`);
    if (r.interaction === "switch") assert.ok(["one-at-a-time", "swipe-row", "accordion", "stack"].includes(m.layout), `${r.id}: a switcher has a phone answer`);
    // Builders copy the example copy: no generic steps in the wireframes.
    assert.ok(!/sign up\s*[\/·→-]+\s*customi[sz]e|discover\s*\/\s*design\s*\/\s*deliver|lorem|seamless/i.test(r.wireframe), `${r.id}: slop in the wireframe`);
  }
  assert.ok(PROCESS_FAMILIES.every((x) => PROCESS_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  assert.ok(new Set(PROCESS_RECIPES.map((r) => r.mobile.layout)).size >= 5, "phone layouts vary");
  assert.ok(new Set(PROCESS_RECIPES.map((r) => r.visual)).size >= 6, "carriers vary");
  assert.ok(PROCESS_RECIPES.filter((r) => r.pins).length <= 2, "few recipes pin");
  assert.ok(PROCESS_PHONE_RULES.length >= 8);
  for (const nid of library().niches.map((x) => x.id)) assert.ok(PROCESS_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 process recipes`);
});
t("process: asked by id or family, needs the brand can meet, one pin per page, in the spec", () => {
  assert.equal(askedProcess("process: day-schedule please")?.id, "day-schedule");
  assert.equal(askedProcess("use the status family")?.family, "status");
  assert.equal(askedProcess("the step table")?.id, "step-table");
  assert.equal(pickProcess({ brief: { product: "a clinic", process: "week-gantt" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "week-gantt");
  const picked = new Set();
  for (let i = 0; i < 12; i++) {
    const pd = pickProcess({ brief: { product: "a dental clinic in Lahore", vibe: "calm" }, nicheId: "health-clinic", rand: rng(i + 1) });
    picked.add(pd.recipe.id);
    assert.equal(pd.alternatives.length, 2);
    assert.ok(pd.alternatives.every((a) => a.family !== pd.recipe.family), "alternatives come from other families");
    assert.ok(!pd.recipe.needs.includes("code") && !pd.recipe.needs.includes("ui"), `no terminal or screen recipe for a dental clinic (${pd.recipe.id})`);
  }
  assert.ok(picked.size >= 3, `only ${picked.size} process recipes over 12 seeds`);
  const devs = [1, 2, 3, 4, 5, 6].map((i) => pickProcess({ brief: { product: "a CLI for deploying Docker apps" }, nicheId: "developer-tool", rand: rng(i) }).recipe.id);
  assert.ok(devs.filter((x) => x === "terminal-run").length >= 2, `a CLI often gets the terminal: ${devs}`);
  const days = [1, 2, 3, 4, 5, 6].map((i) => pickProcess({ brief: { product: "garage floor coating", content: "we finish in one day" }, nicheId: "furniture-home", rand: rng(i) }).recipe.id);
  assert.ok(days.includes("day-schedule"), `a one-day job can get the day schedule: ${days}`);
  const cafes = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickProcess({ brief: { product: "a coffee shop" }, nicheId: "coffee-cafe", rand: rng(i) }).recipe.id);
  assert.ok(!cafes.includes("terminal-run") && !cafes.includes("day-schedule"), `no terminal or day schedule for a café: ${cafes}`);
  for (let i = 0; i < 8; i++) assert.ok(!pickProcess({ brief: { product: "an invoicing SaaS" }, nicheId: "saas", noPin: true, rand: rng(i) }).recipe.pins, "noPin keeps pinned recipes out");
  let withProc = 0;
  for (const q of ["a dental clinic in Lahore", "a CLI tool for deploying Docker apps", "a law firm in Karachi", "a skincare brand, show how it works in 3 steps"]) {
    const d = decide(q);
    const dna = composeDNA(d.brief, d.direction);
    const spec = buildSpec(d.direction, d.brief, dna);
    const sec = dna.layout.sections.find((x) => x.slot === "process");
    if (!sec) continue;
    withProc++;
    assert.match(spec, /## How it works — /);
    assert.equal(sec.pattern.id, dna.process.recipe.id, "the process slot uses the catalog recipe");
    const pins = [dna.features?.recipe.pins, dna.process.recipe.pins, ...(dna.motion?.moments ?? []).map((m) => m.moment.pins)].filter(Boolean).length;
    assert.ok(pins <= 1, `${q}: only one section pins (${pins})`);
  }
  assert.equal(withProc, 4, "these four briefs all carry a how-it-works section");
  const cafe = decide("a coffee shop in Lahore");
  assert.ok(!composeDNA(cafe.brief, cafe.direction).layout.sections.some((x) => x.slot === "process"), "a café doesn't get a process section unasked");
  const doc = processCatalog("day-schedule");
  assert.match(doc, /Every how-it-works section on phones:/);
  assert.ok(doc.includes(getProcess("day-schedule").wireframe.split("\n")[1]), "full recipe carries the wireframe");
  assert.match(processCatalog("developer-tool"), /terminal-run/);
  const blk = processBlock(pickProcess({ brief: { product: "gym" }, nicheId: "fitness-gym", rand: rng(2) }));
  assert.match(blk, /\*\*Phone \(/, "the phone plan travels with the block");
  assert.ok(blk.length < 1300, `the spec block stays compact (${blk.length})`);
});

t("pricing: catalog is complete, every recipe has a full phone plan, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(PRICING_PHONE_LAYOUTS);
  for (const r of PRICING_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate pricing recipe ${r.id}`); ids.add(r.id);
    assert.ok(PRICING_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.wireframe && r.head && r.plan && r.grid && r.a11y && r.studiedFrom && r.needs.length, `${r.id}: missing fields`);
    assert.ok(r.holds[0] >= 1 && r.holds[1] >= r.holds[0], `${r.id}: holds range`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["items", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    if (r.interaction === "slider") assert.ok(/−\/\+|buttons|segmented|chips/i.test(m.tap), `${r.id}: a slider has a thumb-friendly answer on phones`);
    // Builders copy the example copy: no placeholder prices or slop in the wireframes.
    assert.ok(!/\$XX|\$99\b|lorem|seamless|unlock|most popular/i.test(r.wireframe), `${r.id}: slop in the wireframe`);
    assert.ok(/\d/.test(r.wireframe), `${r.id}: the wireframe shows real numbers`);
  }
  assert.ok(PRICING_FAMILIES.every((x) => PRICING_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  assert.ok(new Set(PRICING_RECIPES.map((r) => r.mobile.layout)).size >= 5, "phone layouts vary");
  assert.ok(new Set(PRICING_RECIPES.map((r) => r.show)).size >= 6, "carriers vary");
  assert.ok(PRICING_PHONE_RULES.length >= 8);
  for (const nid of library().niches.map((x) => x.id)) assert.ok(PRICING_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 pricing recipes`);
});
t("pricing: asked by id or family, shaped by how the brief charges, in the spec", () => {
  assert.equal(askedPricing("pricing: price-matrix please")?.id, "price-matrix");
  assert.equal(askedPricing("use the calculator family")?.family, "calculator");
  assert.equal(askedPricing("the size grid")?.id, "price-matrix");
  assert.equal(pickPricing({ brief: { product: "a gym", pricing: "pass-ladder" }, nicheId: "fitness-gym", rand: rng(1) }).recipe.id, "pass-ladder");
  const many = (brief, nicheId) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickPricing({ brief, nicheId, rand: rng(i) }));
  for (const pd of many({ product: "a dental clinic in Lahore", vibe: "calm" }, "health-clinic")) {
    assert.equal(pd.alternatives.length, 2);
    assert.ok(pd.alternatives.every((a) => a.family !== pd.recipe.family), "alternatives come from other families");
    assert.ok(!["donation-amounts", "ticket-windows", "fee-versus-bars", "bill-preview"].includes(pd.recipe.id), `nothing off-model for a clinic (${pd.recipe.id})`);
  }
  assert.ok(new Set(many({ product: "an invoicing SaaS for freelancers", vibe: "clear, modern" }, "saas").map((x) => x.recipe.id)).size >= 3, "a SaaS gets variety");
  const gym = many({ product: "a gym in Lahore with three membership plans" }, "fitness-gym").map((x) => x.recipe);
  assert.ok(gym.every((r) => r.holds[0] <= 3 && r.holds[1] >= 3), `three plans means a recipe that holds three: ${gym.map((r) => r.id)}`);
  const one = many({ product: "an AI writing app with one plan" }, "ai-product").map((x) => x.recipe.id);
  assert.ok(one.filter((x) => ["billing-cards", "one-price"].includes(x)).length >= 4, `one plan mostly gets a one-plan recipe: ${one}`);
  const cars = many({ product: "a car detailing studio in Karachi" }, "automotive").map((x) => x.recipe.id);
  assert.ok(cars.filter((x) => x === "price-matrix" || x === "service-menu").length >= 5, `detailing gets a size grid or a list: ${cars}`);
  const tix = many({ product: "a design conference in Lahore, early bird tickets" }, "event-conference").map((x) => x.recipe.id);
  assert.ok(tix.filter((x) => x === "ticket-windows").length >= 5, `early-bird tickets get ticket windows: ${tix}`);
  assert.ok(many({ product: "a girls' school charity, donate monthly" }, "nonprofit").every((x) => x.recipe.id === "donation-amounts" || x.recipe.family !== "passes" || x.recipe.id !== "ticket-windows"));
  assert.ok(!many({ product: "a beauty salon" }, "beauty-skincare").some((x) => x.recipe.id === "donation-amounts"), "no donation picker for a salon");
  for (const q of ["a gym in Lahore with membership plans", "an accounting SaaS for small shops", "a branding agency with fixed project prices", "a wedding photographer in Lahore"]) {
    const d = decide(q);
    const dna = composeDNA(d.brief, d.direction);
    const sec = dna.layout.sections.find((x) => x.slot === "pricing");
    assert.ok(sec, `${q}: has a pricing section`);
    assert.equal(sec.pattern.id, dna.pricing.recipe.id, "the pricing slot uses the catalog recipe");
    assert.match(buildSpec(d.direction, d.brief, dna), /## Pricing — /);
  }
  const cafe = { product: "GoofyJin — coffee shop in Lahore", vibe: "warm, playful" };
  assert.ok(!composeDNA(cafe, getDirection("warm-organic")).layout.sections.some((x) => x.slot === "pricing"), "a café without a club or subscription gets no pricing section");
  const firm = { product: "Haider & Co — law firm in Karachi with fixed fees", vibe: "serious, calm" };
  assert.ok(composeDNA(firm, getDirection("swiss-editorial")).layout.sections.some((x) => x.slot === "pricing"), "a brief that names its fees gets a pricing section");
  const doc = pricingCatalog("price-matrix");
  assert.match(doc, /Every pricing section on phones:/);
  assert.ok(doc.includes(getPricing("price-matrix").wireframe.split("\n")[1]), "full recipe carries the wireframe");
  assert.match(pricingCatalog("nonprofit"), /donation-amounts/);
  const blk = pricingBlock(pickPricing({ brief: { product: "gym" }, nicheId: "fitness-gym", rand: rng(2) }));
  assert.match(blk, /\*\*Phone \(/, "the phone plan travels with the block");
  assert.ok(blk.length < 1300, `the spec block stays compact (${blk.length})`);
});

t("stats: catalog is complete, every recipe has a full phone plan and an honesty note, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(STATS_PHONE_LAYOUTS);
  assert.ok(STATS_RECIPES.length >= 20 && STATS_RECIPES.length <= 24, `20–24 recipes (${STATS_RECIPES.length})`);
  assert.ok(STATS_FAMILIES.length >= 7 && STATS_FAMILIES.length <= 8, `7–8 families (${STATS_FAMILIES.length})`);
  for (const r of STATS_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate stats recipe ${r.id}`); ids.add(r.id);
    assert.ok(STATS_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.wireframe && r.head && r.figure && r.grid && r.a11y && r.studiedFrom && r.needs.includes("numbers"), `${r.id}: missing fields`);
    assert.ok(r.honesty && r.honesty.length > 30, `${r.id}: says what it owes to stay honest`);
    assert.ok(r.holds[0] >= 1 && r.holds[1] >= r.holds[0], `${r.id}: holds range`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["items", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    if (r.interaction === "hover") assert.ok(/always|tap|link/i.test(m.tap + m.drop.join(" ")), `${r.id}: hover has a touch answer on phones`);
    // Builders copy the example copy: no filler stats or slop in the wireframes.
    assert.ok(!/10K\+|happy (?:customers|clients)|24\/7|lorem|seamless|unlock|\$XX/i.test(r.wireframe), `${r.id}: slop in the wireframe`);
    assert.ok(/\d/.test(r.wireframe), `${r.id}: the wireframe shows real numbers`);
  }
  assert.ok(STATS_FAMILIES.every((x) => STATS_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  assert.ok(new Set(STATS_RECIPES.map((r) => r.mobile.layout)).size >= 5, "phone layouts vary");
  assert.ok(new Set(STATS_RECIPES.map((r) => r.show)).size >= 6, "carriers vary");
  assert.ok(STATS_PHONE_RULES.length >= 8 && STATS_HONESTY_RULES.length >= 5);
  for (const nid of library().niches.map((x) => x.id)) assert.ok(STATS_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 stats recipes`);
});
t("stats: only when there are numbers; picked by what the number is; asked by id or family; in the spec", () => {
  assert.equal(askedStats("stats: ruled-row please")?.id, "ruled-row");
  assert.equal(askedStats("use the charts family")?.family, "charts");
  assert.equal(askedStats("the status board")?.id, "live-status");
  assert.deepEqual(briefFigures("12,000 patients since 2009, 99.9% uptime").length, 3);
  assert.equal(pickStats({ brief: { product: "a clinic", stats: "map-counts" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "map-counts");
  const many = (brief, nicheId) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickStats({ brief, nicheId, rand: rng(i) }));
  for (const sd of many({ product: "a dental clinic in Lahore, 12,000 patients since 2009", vibe: "calm" }, "health-clinic")) {
    assert.equal(sd.alternatives.length, 2);
    assert.ok(sd.alternatives.every((a) => a.family !== sd.recipe.family), "alternatives come from other families");
    assert.ok(!["goal-progress", "benchmark-bars", "live-status", "ticking-total", "where-it-goes", "spec-strip"].includes(sd.recipe.id), `nothing off-model for a clinic (${sd.recipe.id})`);
  }
  const ids = (brief, nicheId) => many(brief, nicheId).map((x) => x.recipe.id);
  const goal = ids({ product: "a girls' school charity raising Rs 3 million for a library" }, "nonprofit");
  assert.ok(goal.filter((x) => x === "goal-progress").length >= 5, `a fundraising goal gets a progress bar: ${goal}`);
  const dev = ids({ product: "a hosted database with 99.99% uptime and 4 ms p99 latency" }, "developer-tool");
  assert.ok(dev.every((x) => ["live-status", "benchmark-bars", "head-beside-grid", "before-after-pairs", "logo-results"].includes(x)), `a dev tool gets live or benchmark numbers: ${dev}`);
  const ev = ids({ product: "an EV dealer, the MG4 with 435 km range" }, "automotive");
  assert.ok(ev.filter((x) => x === "spec-strip").length >= 5, `specs get a spec strip: ${ev}`);
  const fund = ids({ product: "an investing app, Rs 14 bn assets under management, audited returns" }, "fintech");
  assert.ok(fund.every((x) => ["statement-rows", "annotated-growth", "head-beside-grid", "switch-sets", "one-giant-figure"].includes(x)), `AUM gets a statement or a growth line: ${fund}`);
  assert.ok(!many({ product: "a beauty salon with 3 branches" }, "beauty-skincare").some((x) => ["goal-progress", "live-status", "benchmark-bars"].includes(x.recipe.id)), "no fundraising bar or status board for a salon");
  // A hero that already shows numbers doesn't get a stats bar docked under it.
  const hero = { id: "product-turntable-numbers", family: "x", summary: "three huge numbers" };
  assert.ok(![1, 2, 3, 4, 5, 6, 7, 8].some((i) => pickStats({ brief: { product: "a car dealer in DHA, 27 years, 1,140 cars sold" }, nicheId: "automotive", hero, rand: rng(i) }).recipe.id === "hero-docked-bar"), "no docked bar under a hero with numbers");
  // The section comes with numbers, not by default.
  const slots = (q) => { const d = decide(q); const dna = composeDNA(d.brief, d.direction); return { dna, d, sec: dna.layout.sections.find((x) => x.slot === "stats") }; };
  for (const q of ["a dental clinic in Lahore, 12,000 patients since 2009", "a law firm in Karachi since 1994 with 2,300 cases", "a gym in Lahore with 1,900 members and 64 classes a week", "an EV dealer, the MG4 with 435 km range", "a girls' school charity in Lahore, 1.2 million meals served since 2011"]) {
    const { dna, d, sec } = slots(q);
    // ... unless the hero's own number row already shows them (then the section is left out, saying why)
    if (!sec && heroShowsNumbers(dna.hero.recipe)) { assert.match(dna.layout.leftOut.find((l) => l.slot === "stats")?.why ?? "", /number row/, q); continue; }
    assert.ok(sec, `${q}: has a stats section`);
    assert.equal(sec.pattern.id, dna.stats.recipe.id, "the stats slot uses the catalog recipe");
    assert.match(buildSpec(d.direction, d.brief, dna), /## Stats — /);
  }
  for (const q of ["a coffee shop in Lahore", "a wedding photographer in Lahore", "an accounting SaaS for small shops", "a gym in Lahore with membership plans"]) {
    const { dna, d, sec } = slots(q);
    assert.ok(!sec && !dna.stats, `${q}: no numbers, no stats section`);
    assert.doesNotMatch(buildSpec(d.direction, d.brief, dna), /## Stats — /);
  }
  const fresh = slots("a new dental clinic opening soon in Karachi");
  assert.ok(!fresh.sec && fresh.dna.layout.leftOut.some((x) => x.slot === "stats"), "a new clinic loses the niche's stats bar, and says why");
  assert.ok(slots("a beauty salon, show our stats").sec, "a brief that asks for numbers gets the section");
  const doc = statsCatalog("ruled-row");
  assert.match(doc, /Every stats section on phones:/);
  assert.match(doc, /Every stats section stays honest:/);
  assert.ok(doc.includes(getStats("ruled-row").wireframe.split("\n")[2]), "full recipe carries the wireframe");
  assert.match(statsCatalog("nonprofit"), /goal-progress/);
  assert.match(statsCatalog(), /## Honest numbers, every recipe/);
  const blk = statsBlock(pickStats({ brief: { product: "clinic, 12,000 patients" }, nicheId: "health-clinic", rand: rng(2) }));
  assert.match(blk, /\*\*Phone \(/, "the phone plan travels with the block");
  assert.match(blk, /\*\*Honest:\*\*/, "the honesty note travels with the block");
  assert.ok(blk.length < 1400, `the spec block stays compact (${blk.length})`);
});

t("faq: catalog is complete, every recipe has a full phone plan and an accessible disclosure, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(FAQ_PHONE_LAYOUTS);
  assert.ok(FAQ_RECIPES.length >= 20 && FAQ_RECIPES.length <= 24, `20–24 recipes (${FAQ_RECIPES.length})`);
  assert.ok(FAQ_FAMILIES.length >= 7 && FAQ_FAMILIES.length <= 8, `7–8 families (${FAQ_FAMILIES.length})`);
  for (const r of FAQ_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate FAQ recipe ${r.id}`); ids.add(r.id);
    assert.ok(FAQ_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.wireframe && r.head && r.item && r.grid && r.a11y && r.answers && r.studiedFrom && r.needs.includes("questions"), `${r.id}: missing fields`);
    assert.ok(r.holds[0] >= 1 && r.holds[1] >= r.holds[0], `${r.id}: holds range`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["items", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    // Tap targets on phones are named in pixels, and at least 44.
    const px = [...m.tap.matchAll(/(\d+)px(?! gaps?)/g)].map((x) => +x[1]);
    assert.ok(px.length && px.every((v) => v >= 44), `${r.id}: phone taps name 44px+ targets (${m.tap})`);
    // Disclosure widgets are buttons the keyboard can reach, never hover-only.
    if (["toggle", "switch"].includes(r.interaction)) assert.match(r.a11y, /button|details|tablist|radio/i, `${r.id}: the disclosure is a real control`);
    assert.doesNotMatch(`${r.a11y} ${r.motion}`, /opens? on hover|hover to (?:open|reveal)/i, `${r.id}: never hover-only`);
    // Builders copy the example copy: no filler questions or slop in the wireframes.
    assert.ok(!/lorem|what makes (?:us|you) different|why choose us|great question|seamless|unlock|\$XX/i.test(r.wireframe), `${r.id}: slop in the wireframe`);
    assert.match(r.wireframe, /\?|"[A-Z]/, `${r.id}: the wireframe shows real questions (or the beliefs behind them)`);
  }
  assert.ok(FAQ_FAMILIES.every((x) => FAQ_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  for (const fam of FAQ_FAMILIES) assert.ok(FAQ_RECIPES.filter((r) => r.family === fam.id).every((r) => r.mobile.order.length && FAQ_PHONE_LAYOUTS[r.mobile.layout]), `${fam.id}: every recipe carries a phone plan`);
  assert.ok(new Set(FAQ_RECIPES.map((r) => r.mobile.layout)).size >= 6, "phone layouts vary");
  assert.ok(new Set(FAQ_RECIPES.map((r) => r.show)).size >= 6, "carriers vary");
  assert.ok(FAQ_PHONE_RULES.length >= 8 && FAQ_WRITING_RULES.length >= 5);
  assert.ok(FAQ_PHONE_RULES.some((x) => /56px/.test(x)) && FAQ_PHONE_RULES.some((x) => /sideways/.test(x)), "phone rules: big rows, no sideways scroll");
  assert.ok(FAQ_WRITING_RULES.some((x) => /aria-expanded/.test(x)) && FAQ_WRITING_RULES.some((x) => /FAQPage/.test(x)) && FAQ_WRITING_RULES.some((x) => /earns its place/.test(x)), "writing rules: widget, structured data, when it earns its place");
  for (const nid of library().niches.map((x) => x.id)) assert.ok(FAQ_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 FAQ recipes`);
});
t("faq: only when there are real questions; picked by what the questions are; asked by id or family; in the spec", () => {
  assert.equal(askedFaq("faq: policy-table please")?.id, "policy-table");
  assert.equal(askedFaq("use the topics family")?.family, "topics");
  assert.equal(askedFaq("questions as a chat")?.id, "chat-bubbles");
  assert.ok(FAQ_ASK.test("add an FAQ") && FAQ_SIGNAL.test("we take Jubilee insurance") && FAQ_SIGNAL.test("free trial, cancel any time") && !FAQ_SIGNAL.test("a coffee shop in Lahore"));
  assert.equal(pickFaq({ brief: { product: "a clinic", faq: "eligibility-check" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "eligibility-check");
  const many = (brief, nicheId, pricing) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickFaq({ brief, nicheId, pricing, rand: rng(i) }));
  for (const fd of many({ product: "a dental clinic in Lahore", vibe: "calm" }, "health-clinic")) {
    assert.equal(fd.alternatives.length, 2);
    assert.ok(fd.alternatives.every((a) => a.family !== fd.recipe.family), "alternatives come from other families");
    assert.ok(!["ask-assistant", "buyer-questions", "sidebar-topics", "search-hero", "topic-cards"].includes(fd.recipe.id), `nothing off-model for a clinic (${fd.recipe.id})`);
  }
  const ids = (brief, nicheId, pricing) => many(brief, nicheId, pricing).map((x) => x.recipe.id);
  const saas = ids({ product: "an accounting SaaS for small shops, free trial, cancel any time" }, "saas", true);
  assert.ok(saas.filter((x) => x === "pricing-objections").length >= 3, `doubts about a trial sit under the prices: ${saas}`);
  const loan = ids({ product: "a personal loan app, check if you qualify" }, "fintech");
  assert.ok(loan.filter((x) => x === "eligibility-check").length >= 5, `eligibility gets a check: ${loan}`);
  const ins = ids({ product: "a dental clinic, we take Jubilee and State Life insurance, cancellation fee" }, "health-clinic");
  assert.ok(ins.some((x) => x === "policy-table"), `insurance and fees get a policy table: ${ins}`);
  const store = ids({ product: "an online clothing store, shipping, returns, sizes, payment" }, "fashion-ecommerce");
  assert.ok(store.every((x) => ["topic-tabs", "sidebar-topics", "topic-cards", "search-hero"].includes(x)), `a store's many questions get topics or search: ${store}`);
  const gym = ids({ product: "a gym in Lahore for first-timers, what to bring, parking" }, "fitness-gym");
  assert.ok(gym.filter((x) => x === "before-you-visit").length >= 4, `visit logistics get a before-you-come list: ${gym}`);
  const ai = ids({ product: "an AI writing assistant that answers support questions" }, "ai-product");
  assert.ok(ai.includes("ask-assistant"), `an AI product can ask its own FAQ: ${ai}`);
  assert.ok(!ids({ product: "a dental clinic in Lahore" }, "health-clinic").includes("ask-assistant"), "no generated answers for health advice");
  assert.ok(!ids({ product: "a wedding photographer" }, "wedding").some((x) => ["sidebar-topics", "search-hero", "topic-cards"].includes(x)), "no help-centre shapes for six questions");
  // The section comes with real questions, not by default.
  const slots = (q) => { const d = decide(q); const dna = composeDNA(d.brief, d.direction); return { dna, d, order: dna.layout.sections.map((x) => x.slot), sec: dna.layout.sections.find((x) => x.slot === "faq") }; };
  for (const q of ["a dental clinic in Lahore", "a law firm in Karachi", "a tech conference in Lahore with tickets", "an accounting SaaS with a free trial, cancel any time", "an online clothing store with returns and shipping", "a coffee shop in Lahore, add an FAQ"]) {
    const { dna, d, sec } = slots(q);
    assert.ok(sec, `${q}: has an FAQ`);
    assert.equal(sec.pattern.id, dna.faq.recipe.id, "the FAQ slot uses the catalog recipe");
    assert.match(buildSpec(d.direction, d.brief, dna), /## FAQ — /);
  }
  for (const q of ["a coffee shop in Lahore", "a wedding photographer in Lahore", "a portfolio for a product designer", "an architecture studio in Lahore"]) {
    const { dna, d, sec } = slots(q);
    assert.ok(!sec && !dna.faq, `${q}: no real questions, no FAQ`);
    assert.doesNotMatch(buildSpec(d.direction, d.brief, dna), /## FAQ — /);
  }
  const no = slots("a dental clinic in Lahore, no FAQ please");
  assert.ok(!no.sec && no.dna.layout.leftOut.some((x) => x.slot === "faq"), "a brief that says no FAQ loses the niche's one, and says why");
  const trial = slots("an accounting SaaS with plans and a free trial, cancel any time");
  assert.equal(trial.order[trial.order.indexOf("pricing") + 1], "faq", "doubts about the price sit right under it");
});
t("faq: the full recipe and the spec block carry the disclosure rules and the phone plan, compactly", () => {
  const doc = faqCatalog("ruled-accordion");
  assert.match(doc, /Every FAQ on phones:/);
  assert.match(doc, /Every FAQ earns its place and works for everyone:/);
  assert.match(doc, /aria-expanded/);
  assert.ok(doc.includes(getFaq("ruled-accordion").wireframe.split("\n")[2]), "full recipe carries the wireframe");
  assert.match(faqCatalog("health-clinic"), /policy-table/);
  assert.match(faqCatalog("topics"), /topic-tabs/);
  assert.match(faqCatalog(), /## When an FAQ earns its place, and how it works/);
  for (const r of FAQ_RECIPES) {
    const blk = faqBlock({ recipe: r, asked: false, why: ["made for this kind of business", "matches the feel (calm, clear, editorial)"], alternatives: FAQ_RECIPES.filter((x) => x.family !== r.family).slice(0, 2) });
    assert.match(blk, /\*\*Phone \(/, `${r.id}: the phone plan travels with the block`);
    assert.match(blk, /aria-expanded/, `${r.id}: the widget rule travels with the block`);
    assert.match(blk, /FAQPage/, `${r.id}: the structured-data rule travels with the block`);
    assert.ok(blk.length < 1300, `${r.id}: the spec block stays compact (${blk.length})`);
  }
});

t("nav: catalog is complete, every recipe pairs with a phone menu and keeps the accessibility rules, and every niche has a choice", () => {
  const ids = new Set();
  const menus = Object.keys(NAV_PHONE_MENUS);
  assert.ok(NAV_RECIPES.length >= 20 && NAV_RECIPES.length <= 24, `20–24 recipes (${NAV_RECIPES.length})`);
  assert.ok(NAV_FAMILIES.length >= 7 && NAV_FAMILIES.length <= 8, `7–8 families (${NAV_FAMILIES.length})`);
  for (const r of NAV_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate nav recipe ${r.id}`); ids.add(r.id);
    assert.ok(NAV_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.wireframe && r.bar && r.linkStyle && r.action && r.opens && r.a11y && r.studiedFrom && r.needs.length, `${r.id}: missing fields`);
    assert.ok(r.links[0] >= 1 && r.links[1] >= r.links[0], `${r.id}: links range`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(menus.includes(m.menu) && m.also.every((x) => menus.includes(x) && x !== m.menu), `${r.id}: unknown or repeated phone menu`);
    assert.ok(m.opened.length >= 1 && m.bar.length > 20, `${r.id}: the closed bar and the open menu are both planned`);
    for (const k of ["tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    // Tap targets on phones are named in pixels, and at least 44.
    const px = [...m.tap.matchAll(/(\d+)(?:×\d+)?px(?! (?:between|gaps?|apart|side|padding))/g)].map((x) => +x[1]);
    assert.ok(px.length && px.every((v) => v >= 36), `${r.id}: phone taps name real targets (${m.tap})`);
    if (px.some((v) => v < 44)) assert.match(m.tap, /44px hit area/, `${r.id}: a control drawn under 44px keeps a 44px hit area`);
    assert.ok([...m.tap.matchAll(/(\d+)(?:×\d+)?px/g)].some((x) => +x[1] >= 44), `${r.id}: at least one 44px+ target named (${m.tap})`);
    // Dropdowns and panels never open on hover alone.
    assert.doesNotMatch(`${r.opens} ${r.a11y} ${r.motion}`, /opens? on hover(?! after)|hover to (?:open|reveal)|hover-only/i, `${r.id}: never hover-only`);
    if (["overlay", "mega"].includes(r.family) || ["fullscreen", "drawer", "bottom-sheet", "drill-in"].includes(m.menu)) assert.ok(/dialog|focus|Esc|inert|disclosure|aria-expanded/i.test(r.a11y), `${r.id}: an overlay or panel names its focus handling`);
    // Builders copy the example copy: no slop in the wireframes.
    assert.ok(!/lorem|get started|acme|john doe|seamless|unlock|elevate/i.test(r.wireframe), `${r.id}: slop in the wireframe`);
  }
  assert.ok(NAV_FAMILIES.every((x) => NAV_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  for (const fam of NAV_FAMILIES) assert.ok(NAV_RECIPES.filter((r) => r.family === fam.id).every((r) => NAV_PHONE_MENUS[r.mobile.menu] && r.mobile.opened.length), `${fam.id}: every recipe carries a phone menu`);
  assert.ok(new Set(NAV_RECIPES.map((r) => r.mobile.menu)).size >= 7, "phone menus vary");
  assert.ok(new Set(NAV_RECIPES.map((r) => r.scroll)).size >= 5, "scroll behaviours vary");
  assert.ok(new Set(NAV_RECIPES.map((r) => r.layout)).size >= 7, "layouts vary");
  for (const want of ["solidify", "autohide"]) assert.ok(NAV_RECIPES.some((r) => r.scroll === want), `a ${want} header exists`);
  assert.ok(NAV_PHONE_RULES.length >= 8 && NAV_A11Y_RULES.length >= 8);
  for (const re of [/skip/i, /aria-label="Main"/, /aria-current/, /aria-expanded/, /Esc/, /scroll/i, /44/, /hover/]) assert.ok(NAV_A11Y_RULES.some((x) => re.test(x)), `accessibility rules cover ${re}`);
  assert.ok(NAV_PHONE_RULES.some((x) => /safe-area/.test(x)) && NAV_PHONE_RULES.some((x) => /sideways/.test(x)) && NAV_PHONE_RULES.some((x) => /primary action/i.test(x)), "phone rules: safe areas, no sideways scroll, the action stays");
  for (const nid of library().niches.map((x) => x.id)) assert.ok(NAV_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 3, `niche ${nid} has fewer than 3 nav recipes`);
});
t("nav: every page gets one, picked from the niche, the brief and the hero, with a phone menu and the extras the brief needs", () => {
  assert.equal(askedNav("nav: mega-columns please")?.id, "mega-columns");
  assert.equal(askedNav("use the thumb family")?.family, "thumb");
  assert.equal(askedNav("a floating capsule")?.id, "floating-pill");
  assert.equal(briefPageCount("pages: Home, Menu, Visit"), 3);
  assert.equal(briefPageCount("a one-page site"), 1);
  assert.equal(briefPageCount("a coffee shop"), undefined);
  assert.equal(pickNav({ brief: { product: "a clinic", nav: "thumb-dock" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "thumb-dock");
  const many = (brief, nicheId, hero) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickNav({ brief, nicheId, hero, rand: rng(i) }));
  const ids = (brief, nicheId, hero) => many(brief, nicheId, hero).map((x) => x.recipe.id);
  for (const nd of many({ product: "a dental clinic in Lahore", vibe: "calm" }, "health-clinic")) {
    assert.equal(nd.alternatives.length, 2);
    assert.ok(nd.alternatives.every((a) => a.family !== nd.recipe.family), "alternatives come from other families");
    assert.ok(!["fullscreen-type", "thumb-dock", "plain-text-row", "command-palette", "mega-columns", "transparent-solidify"].includes(nd.recipe.id), `nothing off-model for a clinic without a photo hero (${nd.recipe.id})`);
    assert.ok(nd.extras.some((x) => /tel:/.test(x)), "a clinic's bar carries the phone number");
  }
  const store = many({ product: "an online clothing store selling lawn, free delivery over Rs 5,000" }, "fashion-ecommerce");
  assert.ok(store.every((x) => ["announcement-shop", "mega-columns", "category-rail", "centred-split", "search-first"].includes(x.recipe.id)), `a store gets a shop header: ${store.map((x) => x.recipe.id)}`);
  assert.ok(store.every((x) => x.extras.some((e) => /bag/.test(e)) && x.extras.some((e) => /announcement/.test(e))), "bag and announcement in the extras");
  const dev = ids({ product: "an open-source CLI with docs, API reference and a changelog" }, "developer-tool");
  assert.ok(dev.filter((x) => x === "command-palette").length >= 5, `docs get ⌘K search: ${dev}`);
  const prop = ids({ product: "a property portal: search homes for sale and rent in Lahore" }, "real-estate");
  assert.ok(prop.every((x) => ["search-first", "category-rail", "utility-strip", "ruled-classic", "centred-split", "scrollspy-index"].includes(x)), `listings get search or categories: ${prop}`);
  const port = ids({ product: "a portfolio for a product designer, selected work" }, "designer-portfolio");
  assert.ok(port.every((x) => !["announcement-shop", "mega-columns", "mega-products", "utility-strip", "search-first"].includes(x)), `a portfolio never gets a shop or clinic header: ${port}`);
  const onePage = ids({ product: "a one-page conference site with programme, speakers and venue, tickets" }, "event-conference");
  assert.ok(onePage.filter((x) => x === "scrollspy-index").length >= 4, `a one-page event gets a section index: ${onePage}`);
  // The hero decides whether a transparent bar is possible.
  const photoHero = { subject: "full-bleed-photo", depth: "text-over-image", mobile: { layout: "text-on-photo" } };
  const flat = { subject: "ui-fragments", depth: "side-by-side", mobile: { layout: "text-first" } };
  assert.ok(heroIsPhoto(photoHero) && !heroIsPhoto(flat));
  assert.ok(!ids({ product: "a boutique hotel in Hunza" }, "hotel-travel", flat).includes("transparent-solidify"), "no transparent bar without a photo behind it");
  assert.ok(ids({ product: "a boutique hotel in Hunza" }, "hotel-travel", photoHero).includes("transparent-solidify"), "a photo hero makes the transparent bar possible");
  assert.ok(many({ product: "a boutique hotel" }, "hotel-travel", photoHero).filter((x) => x.recipe.id === "transparent-solidify").every((x) => x.overPhoto));
  // The phone menu is paired per brief: a few pages stay inline, an app-like brief goes to the thumb.
  const few = pickNav({ brief: { product: "a designer's site, pages: Work, About, Contact", nav: "plain-text-row" }, nicheId: "designer-portfolio", rand: rng(2) });
  assert.equal(few.menu, "inline");
  const app = pickNav({ brief: { product: "a café ordering site, most customers are on phones", nav: "bottom-tab-bar" }, nicheId: "coffee-cafe", rand: rng(3) });
  assert.equal(app.menu, "tab-bar");
  // Language and donate extras.
  assert.ok(pickNav({ brief: { product: "a clinic in Lahore, site in English and Urdu" }, nicheId: "health-clinic", rand: rng(1) }).extras.some((x) => /language switch/.test(x)));
  assert.ok(pickNav({ brief: { product: "a water charity" }, nicheId: "nonprofit", rand: rng(1) }).extras.some((x) => /Donate/.test(x)));
  // Every composed page has it, in the composition and in the spec, and the Responsive block no longer repeats the nav line.
  for (const q of ["a dental clinic in Lahore", "a coffee shop in Lahore", "an online clothing store", "a portfolio for a product designer", "an accounting SaaS"]) {
    const d = decide(q); const dna = composeDNA(d.brief, d.direction);
    const sec = dna.layout.sections[0];
    assert.equal(sec.slot, "nav", `${q}: the nav comes first`);
    assert.equal(sec.pattern.id, dna.nav.recipe.id, "the nav slot uses the catalog recipe");
    const spec = buildSpec(d.direction, d.brief, dna);
    assert.match(spec, /## Nav — /);
    assert.ok(spec.indexOf("## Nav — ") < spec.indexOf("## Hero — "), "the header comes before the hero");
    assert.doesNotMatch(spec, /Nav collapses to a menu button below lg/);
  }
});
t("nav: the full recipe and the spec block carry the accessibility rules and the phone menu, compactly", () => {
  const doc = navCatalog("utility-strip");
  assert.match(doc, /Every header on phones:/);
  assert.match(doc, /Every header works for everyone:/);
  assert.match(doc, /aria-expanded/);
  assert.ok(doc.includes(getNav("utility-strip").wireframe.split("\n")[2]), "full recipe carries the wireframe");
  assert.match(navCatalog("restaurant"), /reserve-header/);
  assert.match(navCatalog("thumb"), /bottom-tab-bar/);
  assert.match(navCatalog(), /## Every header works for everyone/);
  for (const r of NAV_RECIPES) {
    const blk = navBlock({ recipe: r, asked: false, why: ["made for this kind of business", "matches the feel (calm, clear, editorial)"], menu: r.mobile.menu, extras: ["the phone number as a tel: link and a Book button", "a language switch with each language named in itself (English / اردو), lang + hreflang"], overPhoto: r.onPhoto === "needs", alternatives: NAV_RECIPES.filter((x) => x.family !== r.family).slice(0, 2) });
    assert.match(blk, /\*\*Phone \(/, `${r.id}: the phone menu travels with the block`);
    for (const re of [/skip link/, /aria-expanded/, /aria-current/, /Esc/, /never hover-only/, /44px/]) assert.match(blk, re, `${r.id}: ${re} travels with the block`);
    assert.ok(blk.length < 1900, `${r.id}: the spec block stays compact (${blk.length})`);
  }
});

t("team: catalog is complete, every recipe has a full phone plan and says whether it needs faces, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(TEAM_PHONE_LAYOUTS);
  assert.ok(TEAM_RECIPES.length >= 20 && TEAM_RECIPES.length <= 24, `20–24 recipes (${TEAM_RECIPES.length})`);
  assert.ok(TEAM_FAMILIES.length >= 7 && TEAM_FAMILIES.length <= 8, `7–8 families (${TEAM_FAMILIES.length})`);
  for (const r of TEAM_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate team recipe ${r.id}`); ids.add(r.id);
    assert.ok(TEAM_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.wireframe && r.head && r.item && r.grid && r.a11y && r.people && r.studiedFrom && r.needs.includes("people"), `${r.id}: missing fields`);
    assert.ok(["needs", "optional", "none"].includes(r.photo), `${r.id}: photo rule`);
    assert.equal(r.photo === "needs", r.needs.some((n) => ["photos", "groupPhoto", "candids"].includes(n)), `${r.id}: needs real photos exactly when it says so`);
    if (r.photo === "none") assert.equal(r.images, 0, `${r.id}: no faces, no images`);
    assert.ok(r.holds[0] >= 1 && r.holds[1] >= r.holds[0], `${r.id}: holds range`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["people", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    const px = [...m.tap.matchAll(/(\d+)px/g)].map((x) => +x[1]);
    assert.ok(px.every((v) => v >= 44), `${r.id}: phone taps name 44px+ targets (${m.tap})`);
    assert.ok(px.length || /nothing to tap/i.test(m.tap), `${r.id}: phone taps are sized or there is nothing to tap`);
    // Bios never hide behind hover.
    assert.doesNotMatch(`${r.a11y} ${r.motion}`, /only on hover|hover to (?:open|reveal)|flip on hover/i, `${r.id}: never hover-only`);
    if (["open", "switch", "reveal"].includes(r.interaction)) assert.match(r.a11y, /button|dialog|tablist|focus|link/i, `${r.id}: what opens a person is a real control`);
    // Builders copy the example copy: no placeholder people or slop in the wireframes.
    assert.ok(!/lorem|john doe|jane (?:doe|smith)|ninja|rockstar|guru|passionate team|seamless|\$XX/i.test(`${r.wireframe} ${r.item}`), `${r.id}: slop in the wireframe`);
  }
  assert.ok(TEAM_FAMILIES.every((x) => TEAM_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  for (const fam of TEAM_FAMILIES) assert.ok(TEAM_RECIPES.filter((r) => r.family === fam.id).every((r) => r.mobile.order.length && TEAM_PHONE_LAYOUTS[r.mobile.layout]), `${fam.id}: every recipe carries a phone plan`);
  assert.ok(new Set(TEAM_RECIPES.map((r) => r.mobile.layout)).size >= 6, "phone layouts vary");
  assert.ok(new Set(TEAM_RECIPES.map((r) => r.show)).size >= 6, "carriers vary");
  assert.ok(TEAM_RECIPES.filter((r) => r.photo !== "needs").length >= 10, "plenty of recipes work without photos");
  assert.ok(TEAM_PHONE_RULES.length >= 8 && TEAM_HONESTY_RULES.length >= 5);
  assert.ok(TEAM_PHONE_RULES.some((x) => /two portraits/i.test(x)) && TEAM_PHONE_RULES.some((x) => /bottom sheet/.test(x)) && TEAM_PHONE_RULES.some((x) => /sideways/.test(x)), "phone rules: two across, bios in a sheet, no sideways scroll");
  assert.ok(TEAM_HONESTY_RULES.some((x) => /stock photos/.test(x)) && TEAM_HONESTY_RULES.some((x) => /Credentials/.test(x)) && TEAM_HONESTY_RULES.some((x) => /hover/.test(x)), "honesty rules: real faces, real credentials, no hover-only bios");
  for (const nid of library().niches.map((x) => x.id)) assert.ok(TEAM_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 team recipes`);
});
t("team: picked by who is behind it and what photos exist; never faces without photos; asked by id or family; in the spec", () => {
  assert.equal(askedTeam("team: credits-roster please")?.id, "credits-roster");
  assert.equal(askedTeam("use the founder family")?.family, "founder");
  assert.equal(askedTeam("a roster set like credits")?.id, "credits-roster");
  assert.equal(teamSize("a team of 14 in Lahore"), 14);
  assert.equal(teamSize("6 doctors and 3 hygienists"), 6);
  assert.ok(TEAM_ASK.test("add a meet the team section") && TEAM_SIGNAL.test("a family-run jeweller, third generation") && TEAM_NAMED.test("Dr Ayesha Malik runs it") && !TEAM_ASK.test("a coffee shop in Lahore"));
  assert.equal(pickTeam({ brief: { product: "a clinic", team: "board-directory" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "board-directory");
  const many = (brief, nicheId) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickTeam({ brief, nicheId, rand: rng(i) }));
  const ids = (brief, nicheId) => many(brief, nicheId).map((x) => x.recipe.id);
  // No photos in the brief: never a recipe built on faces, and the block says so.
  for (const [brief, nid] of [[{ product: "a dental clinic in Lahore" }, "health-clinic"], [{ product: "a branding agency in Karachi" }, "creative-agency"], [{ product: "an accounting SaaS" }, "saas"], [{ product: "a gym in Lahore" }, "fitness-gym"], [{ product: "a restaurant in Lahore" }, "restaurant"]]) {
    for (const td of many(brief, nid)) {
      assert.equal(td.photos, false);
      assert.notEqual(td.recipe.photo, "needs", `${brief.product}: no photos, no faces (${td.recipe.id})`);
      assert.equal(td.alternatives.length, 2);
      assert.ok(td.alternatives.every((a) => a.family !== td.recipe.family), "alternatives come from other families");
      assert.equal(teamAsPattern(td).images, 0, "no stock faces sourced for the team");
      assert.match(teamBlock(td), /No photos given/);
    }
  }
  assert.ok(teamContext({ product: "a clinic, we have headshots of all doctors" }, {}).photos && !teamContext({ product: "a clinic, no photos of the doctors yet, we have headshots later" }, {}).photos, "photos read from the brief, a 'no photos' wins");
  // Licensed professionals get their credentials carried.
  const clinic = ids({ product: "a dental clinic in Lahore, 4 dentists, all PMDC registered, book with your dentist" }, "health-clinic");
  assert.ok(clinic.filter((x) => x === "clinician-cards").length >= 4, `doctors with registration and booking get doctor cards: ${clinic}`);
  const law = ids({ product: "a law firm in Karachi, three partners, advocates of the High Court" }, "law-consulting");
  assert.ok(law.filter((x) => x === "partner-profiles").length >= 4, `law partners get partner profiles: ${law}`);
  const hosp = ids({ product: "a hospital in Lahore with 46 specialists, find a doctor" }, "health-clinic");
  assert.ok(hosp.filter((x) => x === "specialist-directory").length >= 5, `a big staff gets a directory: ${hosp}`);
  // Who is behind it.
  const solo = ids({ product: "a candle shop, I started it in my kitchen in 2019, founder's note" }, "furniture-home");
  assert.ok(solo.filter((x) => x === "founder-letter").length >= 5, `one founder writes a letter: ${solo}`);
  const fam = ids({ product: "a family-run jeweller in Anarkali since 1962, three generations" }, "jewelry");
  assert.ok(fam.filter((x) => x === "company-timeline").length >= 5, `a family business tells its years: ${fam}`);
  const chef = ids({ product: "a nihari restaurant, Chef Usman, photos of the kitchen at work" }, "restaurant");
  assert.ok(chef.filter((x) => x === "kitchen-story").length >= 4, `a chef with kitchen photos gets the kitchen story: ${chef}`);
  const gym = ids({ product: "a gym in Lahore, 6 certified trainers, photos of trainers in action, book a class" }, "fitness-gym");
  assert.ok(gym.filter((x) => x === "trainer-cards").length >= 4, `trainers with action photos get trainer cards: ${gym}`);
  const duo = ids({ product: "Ali & Sana Photography, a husband-and-wife wedding duo, a portrait of us together" }, "wedding");
  assert.ok(duo.filter((x) => x === "duo-portrait-note").length >= 4, `two partners get the duo portrait: ${duo}`);
  const fund = ids({ product: "a payments startup, backed by two funds and four angel investors, advisors" }, "fintech");
  assert.ok(fund.includes("backers-row"), `real backers get their row: ${fund}`);
  assert.ok(!ids({ product: "an accounting SaaS" }, "saas").some((x) => ["backers-row", "careers-teaser"].includes(x)), "no invented backers or open roles");
  // The section comes with real people, not by default; and replaces the library pattern.
  const slots = (q) => { const d = decide(q); const dna = composeDNA(d.brief, d.direction); return { dna, d, sec: dna.layout.sections.find((x) => x.slot === "team") }; };
  for (const q of ["a dental clinic in Lahore", "a gym in Lahore", "a law firm in Karachi", "a coffee shop in Lahore, meet the team", "a jeweller in Lahore, family-run since 1962", "an accounting SaaS, about us with the founders"]) {
    const { dna, d, sec } = slots(q);
    assert.ok(sec, `${q}: has a team section`);
    assert.equal(sec.pattern.id, dna.team.recipe.id, "the team slot uses the catalog recipe");
    assert.match(buildSpec(d.direction, d.brief, dna), /## Team — /);
  }
  for (const q of ["a coffee shop in Lahore", "an online clothing store", "an accounting SaaS"]) {
    const { dna, d, sec } = slots(q);
    assert.ok(!sec && !dna.team, `${q}: no people named, no team section`);
    assert.doesNotMatch(buildSpec(d.direction, d.brief, dna), /## Team — /);
  }
  const no = slots("a dental clinic in Lahore, no team section");
  assert.ok(!no.sec && no.dna.layout.leftOut.some((x) => x.slot === "team"), "a brief that says no team section loses the niche's one, and says why");
});
t("team: the full recipe and the spec block carry the honesty rules and the phone plan, compactly", () => {
  const doc = teamCatalog("clinician-cards");
  assert.match(doc, /Every team section on phones:/);
  assert.match(doc, /Every team section stays honest and works for everyone:/);
  assert.match(doc, /PMDC/);
  assert.ok(doc.includes(getTeam("clinician-cards").wireframe.split("\n")[2]), "full recipe carries the wireframe");
  assert.match(teamCatalog("law-consulting"), /partner-profiles/);
  assert.match(teamCatalog("words"), /initials-monograms/);
  assert.match(teamCatalog(), /## Real people, honestly shown/);
  for (const r of TEAM_RECIPES) for (const photos of [true, false]) {
    const blk = teamBlock({ recipe: r, asked: false, why: ["made for this kind of business", "the credentials are the reason to trust them"], alternatives: TEAM_RECIPES.filter((x) => x.family !== r.family).slice(0, 2), photos, who: "unknown" });
    assert.match(blk, /\*\*Phone \(/, `${r.id}: the phone plan travels with the block`);
    assert.match(blk, /never stock or AI faces/, `${r.id}: the honesty rule travels with the block`);
    assert.match(blk, /get_team_catalog/);
    assert.ok(blk.length < 900, `${r.id}: the spec block stays compact (${blk.length})`);
  }
});

t("work: catalog is complete, every recipe has a full phone plan with no hover-only items and no sideways page, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(WORK_PHONE_LAYOUTS);
  assert.ok(WORK_RECIPES.length >= 20 && WORK_RECIPES.length <= 24, `20–24 recipes (${WORK_RECIPES.length})`);
  assert.ok(WORK_FAMILIES.length >= 7 && WORK_FAMILIES.length <= 8, `7–8 families (${WORK_FAMILIES.length})`);
  for (const r of WORK_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate work recipe ${r.id}`); ids.add(r.id);
    assert.ok(WORK_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.kinds.length && r.wireframe && r.head && r.item && r.grid && r.a11y && r.honesty && r.studiedFrom && r.needs.includes("items"), `${r.id}: missing fields`);
    if (r.needs.includes("photos") || r.needs.includes("video")) assert.ok(r.images > 0, `${r.id}: needs real photos, so the imagery plan sources them`);
    if (!r.images) assert.ok(!r.needs.includes("photos"), `${r.id}: no pictures, needs none`);
    assert.ok(r.holds[0] >= 1 && r.holds[1] >= r.holds[0], `${r.id}: holds range`);
    if (r.kinds.includes("beforeAfter")) assert.ok(r.kinds.length > 1 ? /permission|consent/i.test(r.honesty) : r.needs.includes("consent") && /consent/i.test(r.honesty), `${r.id}: before and after carries consent`);
    if (r.kinds.every((k) => k === "products" || k === "listings")) assert.ok(r.needs.includes("prices"), `${r.id}: things to buy carry real prices`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["items", "visual", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    const px = [...m.tap.matchAll(/(\d+)px/g)].map((x) => +x[1]);
    assert.ok(px.length && px.every((v) => v >= 44), `${r.id}: phone taps name 44px+ targets (${m.tap})`);
    // Nothing is only reachable by hover, and nothing scrolls the page sideways.
    assert.doesNotMatch(`${r.a11y} ${r.motion} ${m.items} ${m.tap}`, /only on hover|hover to (?:open|reveal|see)/i, `${r.id}: never hover-only`);
    if (r.interaction === "preview") assert.match(`${m.items} ${m.visual}`, /thumbnail/i, `${r.id}: the hover preview becomes a thumbnail on phones`);
    if (r.show === "strip") assert.ok(["snap-row", "one-col"].includes(m.layout), `${r.id}: a strip becomes a contained row or turns vertical on phones`);
    if (m.layout === "snap-row") assert.match(`${m.items} ${m.watch} ${m.tap} ${WORK_PHONE_LAYOUTS[m.layout]}`, /contained|inside itself|never the page/i, `${r.id}: a swipe row is contained on phones`);
    if (["filter", "open", "drag", "play", "shop"].includes(r.interaction)) assert.match(r.a11y, /button|dialog|link|range|tab|input|focus/i, `${r.id}: what it opens is a real control`);
    // Builders copy the example copy: no placeholder work or slop in the wireframes.
    assert.ok(!/lorem|acme|john doe|jane (?:doe|smith)|seamless|cutting[- ]edge|\$XX|project (?:one|two|1|2)\b/i.test(`${r.wireframe} ${r.item}`), `${r.id}: slop in the wireframe`);
  }
  assert.ok(WORK_FAMILIES.every((x) => WORK_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  for (const fam of WORK_FAMILIES) assert.ok(WORK_RECIPES.filter((r) => r.family === fam.id).every((r) => r.mobile.order.length && WORK_PHONE_LAYOUTS[r.mobile.layout]), `${fam.id}: every recipe carries a phone plan`);
  assert.ok(new Set(WORK_RECIPES.map((r) => r.mobile.layout)).size >= 7, "phone layouts vary");
  assert.ok(new Set(WORK_RECIPES.map((r) => r.show)).size >= 7, "carriers vary");
  for (const k of ["cases", "photos", "products", "listings", "dishes", "beforeAfter", "videos"]) assert.ok(WORK_RECIPES.filter((r) => r.kinds.includes(k)).length >= 2, `kind ${k} has a choice`);
  assert.ok(WORK_PHONE_RULES.length >= 8 && WORK_HONESTY_RULES.length >= 6);
  assert.ok(WORK_PHONE_RULES.some((x) => /Hover previews/.test(x)) && WORK_PHONE_RULES.some((x) => /chips/.test(x)) && WORK_PHONE_RULES.some((x) => /two columns/.test(x)) && WORK_PHONE_RULES.some((x) => /No sideways page scroll/.test(x)) && WORK_PHONE_RULES.some((x) => /lazy/.test(x)), "phone rules: thumbnails, chips, two columns, contained strips, lazy images");
  assert.ok(WORK_HONESTY_RULES.some((x) => /stock photos/.test(x)) && WORK_HONESTY_RULES.some((x) => /written consent/.test(x)) && WORK_HONESTY_RULES.some((x) => /permission/.test(x)) && WORK_HONESTY_RULES.some((x) => /alt text/.test(x)), "honesty rules: real work, consent, permission, alt text");
  for (const nid of library().niches.map((x) => x.id)) assert.ok(WORK_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 work recipes`);
});
t("work: picked by what the business has to show; before and after only when asked; asked by id or family; in the spec", () => {
  assert.equal(askedWork("work: archive-table please")?.id, "archive-table");
  assert.equal(askedWork("use the listings family")?.family, "listings");
  assert.equal(askedWork("a masonry wall of photographs of the venue")?.id, "masonry-gallery");
  assert.equal(workCount("an architecture studio, 40 projects since 2004"), 40);
  assert.equal(workKind("a real estate agency, homes for sale", "real-estate"), "listings");
  assert.equal(workKind("a skin clinic with before and after results", "health-clinic"), "beforeAfter");
  assert.equal(workKind("a nihari restaurant, signature dishes", "restaurant"), "dishes");
  assert.equal(workKind("a coffee shop in Lahore", "coffee-cafe", "gallery"), "photos", "a café's gallery is photos, not a shop");
  assert.ok(WORK_ASK.test("add a portfolio") && WORK_ASK.test("before and after photos") && WORK_ASK.test("homes for sale") && !WORK_ASK.test("a coffee shop in Lahore"));
  assert.ok(WORK_NO.test("no portfolio yet") && WORK_NO.test("skip the gallery") && !WORK_NO.test("our portfolio"));
  assert.equal(pickWork({ brief: { product: "a studio", work: "drawing-sheet" }, nicheId: "architecture-studio", rand: rng(1) }).recipe.id, "drawing-sheet");
  const many = (brief, nicheId, slot) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickWork({ brief, nicheId, slot, rand: rng(i) }));
  const ids = (brief, nicheId, slot) => many(brief, nicheId, slot).map((x) => x.recipe.id);
  const kindsOk = (brief, nicheId, slot) => many(brief, nicheId, slot).every((w) => w.recipe.kinds.includes(w.kind) && w.alternatives.length === 2 && w.alternatives.every((a) => a.family !== w.recipe.family));
  for (const [brief, nid, slot] of [[{ product: "an architecture studio in Lahore" }, "architecture-studio", "work-index"], [{ product: "a real estate agency, homes for sale" }, "real-estate", "product-grid"], [{ product: "an online clothing store, lawn collection" }, "fashion-ecommerce", "product-grid"], [{ product: "a wedding photographer" }, "wedding", "work-index"], [{ product: "a restaurant, menu photos by course" }, "restaurant", "gallery"]]) assert.ok(kindsOk(brief, nid, slot), `${brief.product}: the recipe shows what the business has, alternatives from other families`);
  // Before and after never comes uninvited, and always with the consent rule.
  for (const [brief, nid] of [[{ product: "a dental clinic in Lahore, gallery of the clinic" }, "health-clinic"], [{ product: "a salon in Lahore, gallery" }, "beauty-salon"], [{ product: "a home decor store" }, "furniture-home"]]) assert.ok(!ids(brief, nid).some((x) => getWork(x).kinds.includes("beforeAfter")), `${brief.product}: no before and after unless asked`);
  const ba = many({ product: "a dental clinic, before and after smile makeovers" }, "health-clinic", "gallery");
  assert.ok(ba.every((w) => w.recipe.family === "proof"), `before and after gets the proof family: ${ba.map((w) => w.recipe.id)}`);
  assert.match(workBlock(ba[0]), /consent/);
  for (const kind of ["products", "listings", "dishes"]) assert.match(workBlock({ ...ba[0], recipe: WORK_RECIPES.find((r) => r.kinds.includes(kind)), kind }), /real,? (?:price|products, prices)|real prices/, `${kind}: the block asks for real prices`);
  // What it is, how much, and the niche.
  assert.ok(ids({ product: "a real estate agency, homes for sale" }, "real-estate", "product-grid").filter((x) => x === "property-listings").length >= 6, "homes for sale get listings");
  assert.ok(ids({ product: "a wedding photographer in Lahore" }, "wedding", "work-index").every((x) => ["grids", "sideways"].includes(getWork(x).family)), "a wedding photographer shows photographs to browse");
  assert.ok(ids({ product: "a film production studio, showreel and films" }, "creative-agency", "work-index").filter((x) => x === "reel-grid").length >= 5, "films get the reel grid");
  assert.ok(ids({ product: "a charity building schools, map of projects across 12 districts" }, "edtech", "work-index").filter((x) => x === "project-map").length >= 5, "a map of projects gets the map");
  assert.ok(ids({ product: "a nihari restaurant, signature dishes" }, "restaurant", "gallery").every((x) => getWork(x).family === "table"), "a restaurant shows its dishes");
  const saas = many({ product: "an accounting SaaS with customer stories" }, "saas", "work-index");
  assert.ok(saas.every((w) => !w.photos) && saas.every((w) => workAsPattern(w).images === 0), "no stock photos sourced for a SaaS's cases");
  // The section comes with work to show, not by default; and replaces the library pattern.
  const slots = (q) => { const d = decide(q); const dna = composeDNA(d.brief, d.direction); return { dna, d, sec: dna.layout.sections.find((x) => dna.work && x.pattern.id === dna.work.recipe.id) }; };
  for (const q of ["an architecture studio in Lahore, 40 projects since 2004", "a real estate agency in DHA Lahore, homes for sale", "a wedding photographer in Lahore", "a skin clinic with before and after results", "an accounting SaaS with customer stories", "a nihari restaurant in Lahore, signature dishes"]) {
    const { dna, d, sec } = slots(q);
    assert.ok(sec && dna.work, `${q}: has a work section`);
    assert.match(sec.pattern.description, /\*\*Work\*\* block/, "the work slot uses the catalog recipe");
    assert.match(buildSpec(d.direction, d.brief, dna), /## Work — /);
  }
  for (const q of ["a dental clinic in Lahore", "an accounting SaaS"]) {
    const { dna, d } = slots(q);
    assert.ok(!dna.work && !dna.layout.sections.some((x) => ["work-index", "gallery", "product-grid"].includes(x.slot)), `${q}: nothing to show, no work section`);
    assert.doesNotMatch(buildSpec(d.direction, d.brief, dna), /## Work — /);
  }
  const no = slots("an architecture studio in Lahore, no portfolio yet");
  assert.ok(!no.dna.work && no.dna.layout.leftOut.some((x) => x.slot === "work-index"), "a brief that says no portfolio loses the niche's one, and says why");
  assert.ok(workContext({ product: "a law firm, notable matters" }, { nicheId: "law-consulting" }).photos === false, "no stock photos for a law firm's matters");
});
t("work: the full recipe and the spec block carry the honesty rules and the phone plan, compactly", () => {
  const doc = workCatalog("before-after-slider");
  assert.match(doc, /Every work section on phones:/);
  assert.match(doc, /Every work section stays honest and works for everyone:/);
  assert.match(doc, /written consent/);
  assert.ok(doc.includes(getWork("before-after-slider").wireframe.split("\n")[2]), "full recipe carries the wireframe");
  assert.match(workCatalog("listings"), /property-listings/);
  assert.match(workCatalog("restaurant"), /dish-gallery/);
  assert.match(workCatalog("beforeAfter"), /results-pairs/);
  assert.match(workCatalog(), /## The real work, honestly shown/);
  for (const r of WORK_RECIPES) for (const photos of [true, false]) {
    const blk = workBlock({ recipe: r, asked: false, why: ["made for this kind of business"], alternatives: WORK_RECIPES.filter((x) => x.family !== r.family).slice(0, 2), kind: r.kinds[0], photos });
    assert.match(blk, /\*\*Phone \(/, `${r.id}: the phone plan travels with the block`);
    assert.match(blk, /\*\*Honest:\*\*/, `${r.id}: the honesty rule travels with the block`);
    assert.match(blk, /never sideways page scroll/);
    assert.match(blk, /get_work_catalog/);
    assert.ok(blk.length < 900, `${r.id}: the spec block stays compact (${blk.length})`);
  }
});

t("contact: catalog is complete, every recipe has a full phone plan with 44px taps, real links and no embedded maps, and every niche has a choice", () => {
  const ids = new Set();
  const layouts = Object.keys(CONTACT_PHONE_LAYOUTS);
  assert.ok(CONTACT_RECIPES.length >= 20 && CONTACT_RECIPES.length <= 24, `20–24 recipes (${CONTACT_RECIPES.length})`);
  assert.ok(CONTACT_FAMILIES.length >= 7 && CONTACT_FAMILIES.length <= 8, `7–8 families (${CONTACT_FAMILIES.length})`);
  for (const r of CONTACT_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate contact recipe ${r.id}`); ids.add(r.id);
    assert.ok(CONTACT_FAMILIES.some((x) => x.id === r.family), `${r.id}: unknown family`);
    assert.ok(r.layers.length >= 2 && r.bestFor.length && r.actions.length && r.needs.length && r.wireframe && r.head && r.body && r.grid && r.fields && r.states && r.a11y && r.honesty && r.studiedFrom, `${r.id}: missing fields`);
    for (const nid of r.bestFor) assert.ok(library().niches.some((x) => x.id === nid), `${r.id}: unknown niche ${nid}`);
    const m = r.mobile;
    assert.ok(layouts.includes(m.layout), `${r.id}: unknown phone layout ${m.layout}`);
    assert.ok(m.order.length >= 2, `${r.id}: phone order too short`);
    for (const k of ["controls", "sticky", "tap", "tablet", "watch"]) assert.ok(m[k] && m[k].length > 10, `${r.id}: phone ${k}`);
    const px = [...m.tap.matchAll(/(\d+)px/g)].map((x) => +x[1]);
    assert.ok(px.length && px.every((v) => v >= 44), `${r.id}: phone taps name 44px+ targets (${m.tap})`);
    // A form is labelled for real; a WhatsApp recipe prefills its message; a map is a static image that opens the maps app.
    if (["form", "steps", "slots"].includes(r.carrier)) assert.match(r.a11y, /label|legend|fieldset|radio/i, `${r.id}: fields are labelled`);
    if (r.needs.includes("whatsapp")) assert.match(`${r.fields} ${r.a11y}`, /wa\.me/, `${r.id}: WhatsApp is a wa.me link with a prefilled message`);
    if (r.carrier === "map") assert.match(`${r.mobile.drop.join(" ")} ${r.mobile.controls} ${r.mobile.watch} ${CONTACT_PHONE_LAYOUTS[m.layout]}`, /static|Open in Maps/i, `${r.id}: a static map on phones, not an embed`);
    if (r.carrier === "slots") assert.ok(["date-strip"].includes(m.layout) && /sticky|bar/i.test(m.sticky), `${r.id}: slots become a day strip with a sticky book bar`);
    if (r.actions[0] === "donate") assert.ok(m.layout === "amount-chips", `${r.id}: amounts as chips on phones`);
    assert.doesNotMatch(`${r.a11y} ${r.motion} ${m.controls} ${m.tap}`, /only on hover|hover to (?:open|reveal|see)/i, `${r.id}: never hover-only`);
    // Builders copy the example copy: no fake US numbers, placeholder streets or slop in the wireframes.
    assert.ok(!/lorem|acme|john doe|jane (?:doe|smith)|seamless|cutting[- ]edge|555[- ]?0{3}|\(555\)|123 main street|example\.com/i.test(`${r.wireframe} ${r.body}`), `${r.id}: slop in the wireframe`);
  }
  assert.ok(CONTACT_FAMILIES.every((x) => CONTACT_RECIPES.some((r) => r.family === x.id)), "every family has a recipe");
  assert.ok(new Set(CONTACT_RECIPES.map((r) => r.mobile.layout)).size >= 7, "phone layouts vary");
  assert.ok(new Set(CONTACT_RECIPES.map((r) => r.carrier)).size >= 6, "carriers vary");
  for (const a of ["message", "call", "chat", "book", "reserve", "enquire", "brief", "visit", "rsvp", "donate"]) assert.ok(CONTACT_RECIPES.filter((r) => r.actions.includes(a)).length >= 1, `action ${a} has a recipe`);
  assert.ok(CONTACT_PHONE_RULES.length >= 8 && CONTACT_FORM_RULES.length >= 8);
  assert.ok(CONTACT_PHONE_RULES.some((x) => /tel:/.test(x) && /wa\.me/.test(x)) && CONTACT_PHONE_RULES.some((x) => /16px/.test(x) && /inputmode/.test(x)) && CONTACT_PHONE_RULES.some((x) => /swipe row/.test(x)) && CONTACT_PHONE_RULES.some((x) => /sticky/.test(x)) && CONTACT_PHONE_RULES.some((x) => /static image/.test(x) && /Open in Maps/.test(x)), "phone rules: tap links, keyboards, slots, sticky button, static map");
  assert.ok(CONTACT_FORM_RULES.some((x) => /<label>/.test(x) && /placeholder/i.test(x)) && CONTACT_FORM_RULES.some((x) => /autocomplete/.test(x)) && CONTACT_FORM_RULES.some((x) => /aria-describedby/.test(x)) && CONTACT_FORM_RULES.some((x) => /privacy/i.test(x)) && CONTACT_FORM_RULES.some((x) => /success/i.test(x)) && CONTACT_FORM_RULES.some((x) => /honeypot/.test(x) && /CAPTCHA/.test(x)) && CONTACT_FORM_RULES.some((x) => /Never invent/.test(x)), "form rules: labels, autocomplete, inline errors, privacy, states, quiet spam checks, no invented channels");
  for (const nid of library().niches.map((x) => x.id)) assert.ok(CONTACT_RECIPES.filter((r) => r.bestFor.includes(nid)).length >= 2, `niche ${nid} has fewer than 2 contact recipes`);
});
t("contact: picked by what the visitor does and the channels the brief really has; never an invented channel; asked by id or family; in the spec", () => {
  assert.equal(askedContact("contact: slot-picker please")?.id, "slot-picker");
  assert.equal(askedContact("use the reserve family")?.family, "reserve");
  assert.equal(askedContact("WhatsApp first, like most shops here")?.id, "whatsapp-first");
  assert.deepEqual(contactChannels("a dental clinic in Lahore"), ["form"], "no channel in the brief, none found");
  assert.deepEqual(contactChannels("Shifa Dental — dental clinic in Lahore, 12,000 patients since 2009"), ["form"], "figures are not phone numbers");
  const ch = contactChannels("Kapra Café, 14 Main Boulevard Gulberg, open daily 8 am to 11 pm, WhatsApp 0300 5550142, hello@kapra.pk");
  for (const c of ["address", "hours", "whatsapp", "phone", "email", "channels"]) assert.ok(ch.includes(c), `finds ${c}: ${ch}`);
  assert.equal(contactLocations("a gym with 6 branches"), 6);
  assert.equal(contactLocations("clubs in Lahore, Karachi and Islamabad"), 3);
  assert.equal(contactPromise("we reply within 2 hours on WhatsApp"), "within 2 hours");
  assert.equal(contactAction("Nihari House, book a table", "restaurant"), "reserve");
  assert.equal(contactAction("a dental clinic", "health-clinic"), "book");
  assert.equal(contactAction("a charity, donate online, zakat accepted", "nonprofit"), "donate");
  assert.equal(contactAction("homes for sale in DHA", "real-estate"), "enquire");
  assert.ok(CONTACT_ASK.test("add a contact form") && CONTACT_ASK.test("book an appointment online") && CONTACT_ASK.test("WhatsApp us") && CONTACT_ASK.test("reserve a table") && !CONTACT_ASK.test("an accounting SaaS"));
  assert.ok(CONTACT_NO.test("no contact form") && CONTACT_NO.test("skip the contact section") && !CONTACT_NO.test("a contact form"));
  assert.equal(pickContact({ brief: { product: "a clinic", contact: "donation-form" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "donation-form");
  const many = (brief, nicheId) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickContact({ brief, nicheId, rand: rng(i) }));
  const ids = (brief, nicheId) => many(brief, nicheId).map((x) => x.recipe.id);
  // Never a recipe whose channels the brief doesn't have.
  for (const [brief, nid] of [[{ product: "a dental clinic in Lahore" }, "health-clinic"], [{ product: "Kaarkhana — branding agency" }, "creative-agency"], [{ product: "a restaurant in Lahore" }, "restaurant"], [{ product: "a coffee shop" }, "coffee-cafe"], [{ product: "an accounting SaaS" }, "saas"]]) {
    for (const c of many(brief, nid)) {
      assert.ok(!["whatsapp", "address", "locations", "event", "payment", "listing"].some((n) => c.recipe.needs.includes(n) && !c.channels.includes(n)), `${brief.product}: ${c.recipe.id} needs a channel the brief doesn't have`);
      assert.ok(c.alternatives.length === 2 && c.alternatives.every((a) => a.family !== c.recipe.family), `${brief.product}: two alternatives from other families`);
    }
  }
  assert.ok(ids({ product: "a dental clinic in Lahore" }, "health-clinic").every((x) => x === "split-form-details"), "no channel at all: a form with a reply promise");
  assert.ok(ids({ product: "Smile Studio dental clinic, WhatsApp 0300 5550142" }, "health-clinic").every((x) => getContact(x).family === "chat"), "a WhatsApp number makes it WhatsApp first");
  assert.ok(ids({ product: "a dental clinic, book appointments online, Mon–Sat 10 am to 8 pm" }, "health-clinic").every((x) => getContact(x).family === "book"), "online booking gets a slot picker");
  assert.ok(ids({ product: "Nihari House restaurant, book a table" }, "restaurant").every((x) => getContact(x).family === "reserve"), "a restaurant that takes bookings reserves");
  assert.ok(ids({ product: "a real estate agency in DHA Lahore, homes for sale" }, "real-estate").every((x) => x === "listing-enquiry"), "listings get the enquiry with the listing attached");
  assert.ok(ids({ product: "Kapra Café, 14 Main Boulevard Gulberg, open daily 8 am to 11 pm" }, "coffee-cafe").every((x) => x === "visit-block"), "a café with an address and hours gets the visit block");
  assert.ok(ids({ product: "a gym with 6 branches in Lahore and Karachi" }, "fitness-gym").every((x) => x === "branch-list"), "several branches get the list");
  assert.ok(ids({ product: "Kaarkhana — branding agency" }, "creative-agency").every((x) => ["project-brief-steps", "sentence-form"].includes(x)), "an agency gets a brief");
  assert.ok(ids({ product: "Ledgerly — accounting SaaS, book a demo" }, "saas").every((x) => x === "book-a-call"), "a SaaS demo gets the call calendar");
  assert.ok(ids({ product: "Hira & Zain wedding, RSVP for the walima" }, "wedding").every((x) => x === "rsvp-card"));
  assert.ok(ids({ product: "a charity feeding schoolchildren, donate online, zakat accepted, JazzCash" }, "nonprofit").every((x) => x === "donation-form"));
  // The section comes with the niche's contact slot or when the brief asks; it replaces the library pattern.
  const slots = (q) => { const d = decide(q); const dna = composeDNA(d.brief, d.direction); return { dna, d, sec: dna.layout.sections.find((x) => x.slot === "contact-booking") }; };
  for (const q of ["a dental clinic in Lahore", "a restaurant in Lahore, book a table", "a real estate agency in DHA Lahore, homes for sale", "Kaarkhana — branding agency", "an accounting SaaS, book a demo call"]) {
    const { dna, d, sec } = slots(q);
    assert.ok(sec && dna.contact, `${q}: has a contact section`);
    assert.match(sec.pattern.description, /\*\*Contact\*\* block/, "the contact slot uses the catalog recipe");
    const spec = buildSpec(d.direction, d.brief, dna);
    assert.match(spec, /## Contact — /);
    assert.ok(spec.indexOf("## Contact — ") < spec.indexOf("## Footer — "), "contact sits before the footer");
    const secs = dna.layout.sections.map((x) => x.slot).filter((x) => x !== "footer");
    assert.equal(secs[secs.length - 1], "contact-booking", `${q}: contact is the last section before the footer (${secs.join(", ")})`);
  }
  const none = slots("an accounting SaaS");
  assert.ok(!none.dna.contact, "a SaaS page with no booking or contact ask gets no contact section");
  const no = slots("a dental clinic in Lahore, no contact form");
  assert.ok(!no.dna.contact && no.dna.layout.leftOut.some((x) => x.slot === "contact-booking"), "a brief that says no contact section loses the niche's one, and says why");
  const pr = slots("a law firm with a named partner, Advocate Ayesha Malik, no photos");
  if (pr.dna.contact?.recipe.needs.includes("person")) assert.equal(contactAsPattern(pr.dna.contact).images, 0, "no photos given, no face sourced");
});
t("contact: the full recipe and the spec block carry the form rules, the channels and the phone plan, compactly", () => {
  const doc = contactCatalog("slot-picker");
  assert.match(doc, /Every contact section on phones:/);
  assert.match(doc, /Every contact form is accessible and honest:/);
  assert.match(doc, /aria-describedby/);
  assert.ok(doc.includes(getContact("slot-picker").wireframe.split("\n")[2]), "full recipe carries the wireframe");
  assert.match(contactCatalog("reserve"), /table-reservation/);
  assert.match(contactCatalog("restaurant"), /table-reservation/);
  assert.match(contactCatalog("whatsapp"), /whatsapp-first/);
  assert.match(contactCatalog("donate"), /donation-form/);
  assert.match(contactCatalog(), /## Accessible, honest forms/);
  for (const r of CONTACT_RECIPES) for (const channels of [["form"], ["form", "phone", "whatsapp", "email", "address", "hours", "channels"]]) {
    const blk = contactBlock({ recipe: r, asked: false, why: ["made for this kind of business"], alternatives: CONTACT_RECIPES.filter((x) => x.family !== r.family).slice(0, 2), action: r.actions[0], channels, promise: channels.length > 1 ? "within one working day" : undefined });
    assert.match(blk, /\*\*Phone \(/, `${r.id}: the phone plan travels with the block`);
    assert.match(blk, /\*\*Channels:\*\*/, `${r.id}: the channels rule travels with the block`);
    assert.match(blk, /invent none/);
    assert.match(blk, /44px/);
    assert.match(blk, /get_contact_catalog/);
    if (channels.length === 1) assert.match(blk, /We reply within \[fill in\]/, `${r.id}: no promise in the brief, a placeholder to fill`);
    if (["form", "slots", "steps"].includes(r.carrier)) assert.match(blk, /\*\*Form:\*\*.*labels.*honeypot/, `${r.id}: the form rules travel with the block`);
    for (const n of r.needs.filter((x) => x !== "form" && !channels.includes(x))) assert.match(blk, /Ask for:/, `${r.id}: a missing ${n} is asked for, not invented`);
    assert.ok(blk.length < 900, `${r.id}: the spec block stays compact (${blk.length})`);
  }
});

t("stories: catalog is complete; every recipe has prompts, a no-AI version, a short phone plan, a reduced-motion still and its don'ts", () => {
  assert.ok(STORY_RECIPES.length >= 18 && STORY_RECIPES.length <= 22, `${STORY_RECIPES.length} recipes`);
  assert.ok(STORY_FAMILIES.length >= 6 && STORY_FAMILIES.length <= 8);
  const ids = new Set();
  for (const r of STORY_RECIPES) {
    assert.ok(!ids.has(r.id), `duplicate story ${r.id}`); ids.add(r.id);
    assert.ok(STORY_FAMILIES.some((f) => f.id === r.family), `${r.id}: family`);
    assert.ok(r.objects.length && r.bestFor.length && r.personality.length, `${r.id}: objects, niches, personality`);
    assert.ok(r.prompts.length >= 1 && r.prompts.every((p) => p.asset && p.tool && p.size && p.prompt.length > 80), `${r.id}: prompts with asset, tool, size`);
    assert.ok(r.assets.length && r.noAi.length > 40 && r.reduced.length > 30 && r.a11y.length > 30 && r.gentle.length > 30 && r.perf.length > 30, `${r.id}: assets, no-AI, reduced, access, gentle, budget`);
    assert.ok(r.donts.length >= 2 && r.avoidWhen && r.wireframe.includes("\n"), `${r.id}: don'ts, avoid-when, sketch`);
    assert.ok(STORY_PHONE_LAYOUTS[r.mobile.layout] && r.mobile.order.length >= 3 && r.mobile.pin && r.mobile.load && r.mobile.controls, `${r.id}: phone plan`);
    const phonePin = r.mobile.pin.match(/(\d+(?:\.\d+)?) screens?/);
    if (phonePin) assert.ok(+phonePin[1] <= 2, `${r.id}: a phone pins for 2 screens at most (${r.mobile.pin})`);
    if (r.pins) assert.ok(r.screens >= 2 && r.screens <= 4, `${r.id}: a desktop pin is 2–4 screens`); else assert.equal(r.screens, 0);
    if (r.engine === "canvas-frames") assert.match(r.slice ?? "", /ffmpeg/, `${r.id}: a frame sequence says how to slice it`);
  }
  assert.ok(STORY_ASSET_RULES.some((x) => /doesn't make them|never/.test(x)) && STORY_ASSET_RULES.some((x) => /ffmpeg/.test(x)));
  assert.ok(STORY_PHONE_RULES.length >= 5);
});
t("stories: offered only with a product to stage and a niche that fits; asked by id or words; never for a clinic or a SaaS; motion level respected", () => {
  assert.equal(askedStory("story: layer-stack")?.id, "layer-stack");
  assert.equal(askedStory("use the Put it together family")?.family, "assemble");
  assert.ok(STORY_ASK.test("a scroll animation of the burger") && STORY_ASK.test("like a product story") && !STORY_ASK.test("a dental clinic in Lahore"));
  assert.equal(storyObject("cold brew cans").object, "drink");
  assert.equal(storyObject("a villa in DHA").object, "space");
  assert.equal(storyObject("an invoicing SaaS").object, undefined);
  const dna = (q, v = 0) => { const d = decide(q, {}, v); return composeDNA(d.brief, d.direction, v); };
  const all = (q) => [0, 1, 2].map((v) => dna(q, v));
  for (const x of all("a bakery in Gulberg Lahore, croissants with desi butter, scroll animation")) assert.ok(x.story, "a bakery that asks gets a story");
  assert.ok(all("Smash burger joint in Karachi, scroll animation of the burger layers").some((x) => x.story?.recipe.id === "layer-stack"), "a burger that asks for layers gets them");
  assert.ok(all("Thandi sparkling cans, three flavours, kinnow, falsa, lemon mint").every((x) => x.story && x.story.recipe.objects.includes("drink")), "cans get a drink story");
  for (const q of ["Shifa Dental — dental clinic in Lahore", "a law firm in Karachi", "an invoicing SaaS for freelancers", "a juice bar in Lahore, no scroll animation"]) for (const x of all(q)) assert.ok(!x.story, `${q}: no story`);
  for (const q of ["Shifa Dental clinic in Lahore with a 3D scroll animation", "an invoicing SaaS with a product story scroll animation"]) assert.ok(all(q).every((x) => !x.story && x.layout.leftOut.some((l) => l.slot === "motion-story" && /product, dish or place/.test(l.why))), `${q}: asked but nothing to stage, says why`);
  const sub = pickStory({ brief: { product: "an attar brand in Lahore, scroll animation of the bottle", motion: "subtle" }, nicheId: "beauty-skincare", rand: rng(3) });
  assert.ok(sub && sub.gentle && !sub.pins, "a subtle brief gets the gentle, unpinned version");
  assert.equal(pickStory({ brief: { product: "a bakery, croissants, scroll animation", motion: "none" }, nicheId: "restaurant", rand: rng(1) }), undefined, "motion none, no story");
  assert.equal(pickStory({ brief: { product: "a bakery, croissants", story: "none" }, nicheId: "restaurant", rand: rng(1) }), undefined, "story: none drops it");
  assert.equal(pickStory({ brief: { product: "a burger joint", story: "turntable-scrub" }, nicheId: "restaurant", rand: rng(1) })?.recipe.id, "turntable-scrub", "asked by id wins");
  assert.equal(pickStory({ brief: { product: "a burger joint", story: "tour" }, nicheId: "restaurant", rand: rng(1) })?.recipe.family, "tour", "asked by family");
});
t("stories: right after the hero, the page's only pin (no pinned moment, no pinned features), and a compact spec block", () => {
  const briefs = ["a bakery in Gulberg Lahore, croissants with desi butter, scroll animation", "GoofyJin café in Lahore, specialty coffee", "Smash burger joint in Karachi, scroll animation of the burger layers", "a car dealership in Lahore with a configurator", "Boutique hotel in Hunza, book your stay", "a villa for sale in DHA Lahore, walk through the rooms"];
  let seen = 0, pinned = 0;
  for (const q of briefs) for (const v of [0, 1, 2, 3]) {
    const d = decide(q, {}, v), x = composeDNA(d.brief, d.direction, v);
    if (!x.story) continue;
    seen++;
    const secs = x.layout.sections.map((s) => s.slot), at = secs.indexOf("motion-story");
    assert.ok(at > 0 && secs[at - 1] === "hero", `${q} v${v}: the story sits right after the hero (${secs.join(", ")})`);
    assert.equal(secs.filter((s) => s === "motion-story").length, 1);
    if (x.story.pins) {
      pinned++;
      assert.ok(!x.motion.moments.some((m) => m.moment.pins), `${q} v${v}: no pinned moment beside a pinned story`);
      assert.ok(!x.motion.patterns.some((p) => ["pinned-steps", "horizontal-scroll-section", "sticky-cards-stack"].includes(p.id)), `${q} v${v}: no pinned GSAP pattern beside a pinned story`);
    }
    const spec = buildSpec(d.direction, d.brief, x);
    assert.match(spec, /## Motion story — /);
    assert.match(spec, /get_story_catalog/);
  }
  assert.ok(seen >= 12 && pinned >= 3, `stories seen ${seen}, pinned ${pinned}`);
  for (const r of STORY_RECIPES) for (const gentle of [false, true]) {
    const blk = storyBlock({ recipe: r, asked: false, wanted: false, why: ["there is a drink worth staging"], alternatives: STORY_RECIPES.filter((y) => y.family !== r.family).slice(0, 2), object: r.objects[0], gentle, pins: r.pins && !gentle });
    assert.ok(blk.length <= 600, `${r.id}${gentle ? " gentle" : ""}: the spec block stays compact (${blk.length})`);
    assert.match(blk, new RegExp(`get_story_catalog\\(\\{ id: "${r.id}" \\}\\)`));
    assert.match(blk, /\*\*Phone:\*\*/);
  }
  const doc = storyCatalog("video-scrub");
  assert.match(doc, /ffmpeg/); assert.match(doc, /Reduced motion|reduced/i); assert.ok(doc.includes(getStory("video-scrub").prompts[0].prompt.slice(0, 60)), "the full recipe carries the prompts");
  assert.match(storyCatalog("drink"), /flavour-spin/); assert.match(storyCatalog("real-estate"), /room-walkthrough/); assert.match(storyCatalog("canvas-frames"), /turntable-scrub/);
});


// ---------- Backgrounds: the surface the sections sit on ----------
t("backgrounds: catalog is complete; every recipe has its fit, tokens, code, contrast rule, budget, reduced-motion still, phone plan and don'ts", () => {
  assert.ok(BG_RECIPES.length >= 20 && BG_RECIPES.length <= 24, `${BG_RECIPES.length} recipes`);
  assert.ok(BG_FAMILIES.length >= 6 && BG_FAMILIES.length <= 8);
  assert.equal(new Set(BG_RECIPES.map((r) => r.id)).size, BG_RECIPES.length, "ids are unique");
  for (const f of BG_FAMILIES) assert.ok(BG_RECIPES.filter((r) => r.family === f.id).length >= 2, `${f.id} has at least two recipes`);
  assert.ok(BG_RULES.length >= 5 && BG_PHONE_RULES.length >= 4);
  for (const r of BG_RECIPES) {
    for (const k of ["name", "summary", "fits", "wrong", "html", "css", "contrast", "perf", "reduced", "phone", "seenOn"]) assert.ok(r[k] && r[k].length > (k === "name" ? 3 : 12), `${r.id}.${k}`);
    assert.ok(BG_FAMILIES.some((f) => f.id === r.family), `${r.id} family`);
    assert.ok(r.where.length && r.where.every((w) => w in BG_PLACEMENTS), `${r.id} where`);
    assert.ok(r.tokens.length >= 2 && r.checks.length >= 1 && r.donts.length >= 2, `${r.id} tokens, checks, don'ts`);
    assert.ok(r.html.includes(`bg-${r.id}`) && r.css.includes(`.bg-${r.id}`), `${r.id}: html and css use its own class`);
    assert.ok(r.phone.length <= 240, `${r.id}: the phone plan is short (${r.phone.length})`);
    assert.match(r.perf, /\S/);
    if (r.kind === "living") {
      assert.ok(r.js, `${r.id}: a living background ships its JS`);
      assert.ok(/BG\.(webgl|canvas|css)\(/.test(r.js) || (/IntersectionObserver/.test(r.js) && /visibilitychange/.test(r.js) && /prefers-reduced-motion/.test(r.js)), `${r.id}: runs on the shared runtime, or pauses off screen, in a hidden tab and under reduced motion itself`);
      assert.match(r.reduced, /still|frame|poster|holds?/i, `${r.id}: a still for reduced motion`);
      assert.ok(r.where.every((w) => w !== "page"), `${r.id}: a living surface never covers the whole page`);
    }
    if (r.engine === "webgl") assert.doesNotMatch(r.js, /three|import\s/, `${r.id}: plain WebGL, no library`);
  }
  const counts = BG_RECIPES.reduce((m, r) => ({ ...m, [r.kind]: (m[r.kind] ?? 0) + 1 }), {});
  assert.ok(counts.static >= 12, "most surfaces are still");
});

t("backgrounds: colours come only from the palette's tokens (no hex, rgb or hsl outside masks and data URIs), so every surface recolours", () => {
  for (const r of BG_RECIPES) {
    const css = r.css.replace(/(?:-webkit-)?mask(?:-image)?\s*:[^;}]*[;}]/g, "").replace(/url\((?:[^()]|\([^()]*\))*\)/g, "");
    assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(\s*[\d.]/, `${r.id}: hard-coded colour`);
    assert.match(r.css, /var\(--/, `${r.id} reads tokens`);
    for (const t of r.tokens) assert.ok(t.startsWith("--"), `${r.id}: token ${t}`);
  }
  assert.doesNotMatch(BG_BASE.css, /#[0-9a-fA-F]{3,8}\b|rgba?\(/);
});

t("backgrounds: text on every surface holds WCAG AA (4.5:1) in every direction's palette, light and dark, with its scrim", () => {
  let n = 0;
  for (const d of DIRECTIONS) for (const [i, product] of ["organic coffee shop", "B2B accounting SaaS", "jewellery brand"].entries()) {
    const dna = composeDNA({ product, vibe: "bold, warm" }, d, i);
    for (const theme of ["light", "dark"]) {
      const vars = paletteVars(dna.color, theme);
      for (const r of BG_RECIPES) for (const c of r.checks) {
        const w = checkContrast(c, vars); n++;
        assert.ok(w.ratio >= 4.5, `${r.id} / ${c.label} in ${d.id} ${theme}: ${w.ratio.toFixed(2)} at ${w.stop}`);
      }
    }
  }
  assert.ok(n > 1500, `${n} checks`);
  assert.equal(resolveColor("color-mix(in srgb, #000000 50%, #ffffff)", {}).toLowerCase(), "#808080", "the checker mixes like the browser (srgb)");
});

const bgPick = (q, v = 0, extra = {}) => { const d = decide(q, extra, v); return composeDNA({ ...d.brief, ...extra }, d.direction, v); };
t("backgrounds: quiet by default; calm and trust niches never get a living surface; asked by words, id or family; 'none' is none", () => {
  for (const q of ["a law firm in Karachi", "Shifa Dental clinic in Lahore, book on WhatsApp", "a fintech app for savings", "a nonprofit building schools in Sindh"]) for (const v of [0, 1, 2, 3]) {
    const b = bgPick(q, v).background;
    assert.ok(b, `${q} v${v} has a surface`);
    assert.notEqual(b.recipe.kind, "living", `${q} v${v}: ${b.recipe.id}`);
    assert.ok(b.recipe.loud <= 2, `${q} v${v}: ${b.recipe.id} is quiet`);
  }
  for (const v of [0, 1, 2, 3]) assert.notEqual(bgPick("a bakery in Gulberg Lahore", v).background.recipe.id, "starfield", "never an unasked starfield on a bakery");
  assert.equal(bgPick("a bakery in Lahore, starfield background").background.recipe.id, "starfield", "asked in words");
  assert.ok(bgPick("a bakery in Lahore, starfield background").background.asked);
  assert.equal(bgPick("an AI note-taking app", 0, { background: "silk-folds" }).background.recipe.id, "silk-folds", "asked by id");
  assert.equal(bgPick("an AI note-taking app", 0, { background: "particles" }).background.recipe.family, "particles", "asked by family");
  assert.equal(bgPick("an AI app with a gradient mesh background").background.recipe.id, "mesh-gradient");
  assert.equal(bgPick("a law firm in Karachi", 0, { background: "none" }).background, undefined);
  assert.equal(bgPick("a law firm in Karachi, plain background").background, undefined);
  assert.match("no background effects", BG_NO);
  assert.equal(askedBackground("aurora")?.id, "aurora-blobs");
});

t("backgrounds: living only at expressive or cinematic motion (or asked); motion none gives the still frame; style and motif set the surface", () => {
  const still = bgPick("an AI app, shader background, no motion").background;
  assert.equal(still.recipe.id, "liquid-gradient"); assert.equal(still.live, false); assert.match(still.still, /none/);
  const aurora = bgPick("an AI app, aurora background, cinematic").background;
  assert.equal(aurora.recipe.id, "aurora-blobs"); assert.ok(aurora.live);
  const glass = bgPick("glassmorphism landing page for an AI note-taking app, dark mode").background;
  assert.equal(glass.recipe.id, "frosted-panel");
  // living is never offered unasked below expressive
  for (const q of ["a law firm in Karachi", "an AI note-taking app", "a creative agency in Karachi", "a music artist releasing an album", "Invoicing SaaS for freelancers", "Boutique hotel in Hunza", "an AI research lab, cinematic motion"]) for (const v of [0, 1, 2, 3]) {
    const d = decide(q, {}, v), b = composeDNA(d.brief, d.direction, v).background;
    if (b && b.recipe.kind === "living" && !b.asked && b.from !== "style") assert.ok(["expressive", "cinematic"].includes(motionLevel(d.brief)), `${q} v${v}: ${b.recipe.id} at ${motionLevel(d.brief)}`);
  }
  let living = 0;
  for (const q of ["an AI research lab, cinematic motion", "an AI image generator, cinematic and futuristic", "a music artist releasing an album, cinematic"]) for (const v of [0, 1, 2, 3]) {
    const b = bgPick(q, v).background; if (b?.recipe.kind === "living") living++;
  }
  assert.ok(living >= 3, `cinematic AI and music briefs get a living surface sometimes (${living}/12)`);
  // motif → surface mapping is written once
  for (const [motif, bg] of Object.entries(MOTIF_SURFACE)) assert.ok(getBackground(bg), `${motif} → ${bg}`);
  for (const [sig, bg] of Object.entries(WEBGL_SURFACE)) assert.equal(getBackground(bg).kind, "living", `${sig} → ${bg}`);
});

t("backgrounds: never two living surfaces; the motion layer's WebGL surface gives way to it; never live on a story's or a moment's section", () => {
  const BRIEFS = ["an AI research lab, cinematic motion", "Boutique hotel in Hunza", "Invoicing SaaS for freelancers", "a music artist releasing an album, cinematic", "an AI app, aurora background, cinematic",
    "a bakery in Gulberg, croissants with desi butter, scroll animation", "a burger joint in Lahore, cinematic scroll story", "a perfume brand, cinematic", "an AI image generator, cinematic and futuristic"];
  for (const q of BRIEFS) for (const v of [0, 1, 2, 3, 4, 5]) {
    const dna = bgPick(q, v), b = dna.background;
    if (!b || b.recipe.kind !== "living") continue;
    if (b.live) {
      assert.ok(!dna.motion?.webgl || !WEBGL_SURFACE[dna.motion.webgl.id], `${q} v${v}: the WebGL surface shader was replaced, not doubled`);
      assert.ok(!(dna.motion?.moments ?? []).some((m) => m.slot === b.slot), `${q} v${v}: no moment on ${b.slot}`);
      assert.notEqual(b.slot, "motion-story");
      assert.notEqual(b.where, "page");
    }
    if (b.from === "motion") assert.equal(dna.motion?.webgl, undefined, `${q} v${v}: one living surface`);
  }
  // the picker itself: a moment on the band holds the surface still
  const ctx = { brief: { product: "an AI app", background: "starfield" }, level: "cinematic", theme: "dark", slots: ["hero", "features", "cta", "footer"], momentSlots: ["cta", "footer"], rand: rng(1) };
  const held = pickBackground({ ...ctx, heroBusy: true });
  assert.equal(held.live, false, `${held.slot}: held still`);
  const none = pickBackground({ ...ctx, level: "none" });
  assert.equal(none.live, false); assert.match(none.still, /none/);
});

t("backgrounds: the spec carries one compact Background block (≤ 500 chars) and writes a motif that became the surface once", () => {
  let max = 0;
  for (const [i, q] of ["a law firm in Karachi", "an AI research lab, cinematic motion", "a bakery in Gulberg Lahore", "glassmorphism landing page for an AI note-taking app", "a music artist releasing an album", "a developer tool CLI for deploying"].entries()) for (const v of [0, 2, 3]) {
    const d = decide(q, {}, v), dna = composeDNA(d.brief, d.direction, v), spec = buildSpec(d.direction, d.brief, dna);
    const b = dna.background;
    assert.ok(b, q);
    const block = backgroundBlock(b);
    max = Math.max(max, block.length);
    assert.ok(block.length <= 500, `${q} v${v}: ${block.length} chars`);
    assert.ok(spec.includes(backgroundBlock(b, b.slot === "page" ? opaqueSections(d.direction, dna) : "")), `${q} v${v}: the spec carries the block`);
    assert.match(block, /4\.5:1/); assert.match(block, /get_background_catalog/);
    if (b.from === "motif") assert.ok(spec.includes(`build it from the **Background** block below (\`${b.recipe.id}\`)`), `${q} v${v}: motif CSS not written twice`);
    assert.equal((spec.match(/## Background — /g) ?? []).length, 1);
  }
  assert.ok(max > 200, "the block says something");
  assert.match(backgroundCatalog("liquid-gradient"), /BG\.webgl/);
  assert.match(backgroundCatalog("living"), /aurora-blobs/);
  assert.doesNotMatch(backgroundCatalog("law-consulting"), /liquid-gradient/);
});

t("backgrounds: the runtime pauses off screen and in a hidden tab, caps the pixel ratio and fps, draws one still frame for reduced motion and survives a lost context", () => {
  for (const [what, re] of [["off screen", /IntersectionObserver/], ["hidden tab", /visibilitychange/], ["pixel ratio", /devicePixelRatio[^;]*dpr/], ["reduced motion", /prefers-reduced-motion/],
    ["data-motion", /dataset\.motion === 'reduce'/], ["frame cap", /1000 \/ fps/], ["context loss", /webglcontextlost/], ["context cap", /live >= api\.max/], ["save-data", /saveData/], ["release", /WEBGL_lose_context/]])
    assert.match(BG_RUNTIME, re, what);
  assert.ok(BG_RUNTIME.length < 9000, `${BG_RUNTIME.length} chars`);
});

// ---------- labs: "Copy for your AI" hands over a prompt whose call returns that recipe's code ----------
{
  const { hasSectionCode } = await import("../dist/lib/section-code.js");
  const { askPrompt } = await import("./lab-shared.mjs");
  const dirs = ["nav-lab", "hero-lab", "motion-stories-lab", "backgrounds-lab", "moments-lab", "stats-lab", "gallery-lab", "features-lab", "how-it-works-lab", "team-lab", "pricing-lab", "testimonials-lab", "faq-lab", "contact-lab", "footer-lab"];
  const unq = (v) => v.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  t("labs: every recipe card has a labelled Copy for your AI button, the old id button is gone, and the intro says what to do with it", () => {
    let n = 0;
    for (const d of dirs) {
      const html = readFileSync(new URL(`../../${d}/index.html`, import.meta.url), "utf8");
      const asks = [...html.matchAll(/data-ask="([^"]+)"/g)].map((m) => unq(m[1]));
      assert.ok(asks.length >= 8, `${d}: ${asks.length} buttons`);
      assert.doesNotMatch(html, /class="hl-copy"|data-copy='/, `${d}: no bare id buttons left`);
      assert.match(html, /id="lab-ask-help"/, `${d}: the intro explains the button`);
      assert.match(html, /href="\.\.\/index\.html#install"/, `${d}: and links to the install steps`);
      assert.equal((html.match(/<span>Copy for your AI<\/span><\/button>/g) || []).length, asks.length, `${d}: every button says what it does`);
      for (const p of asks) {
        n++;
        const id = p.match(/^Use TasteKit to add the "([^"]+)"/)?.[1];
        assert.ok(id, `${d}: ${p.slice(0, 60)}`);
        const call = p.match(/call (get_[a-z_]+) with/)?.[1];
        if (call === "get_section_code") assert.ok(hasSectionCode(id), `${d}: get_section_code has ${id}`);
        else if (call === "get_story_catalog") assert.match(storyCatalog(id), new RegExp(`\\(\`${id}\`\\)`), `${d}: story ${id}`);
        else if (call === "get_background_catalog") assert.ok(getBackground(id) && backgroundCatalog(id).includes(id), `${d}: background ${id}`);
        else if (call === "get_motion_recipes") assert.doesNotMatch(motionRecipesDoc([id]), /Unknown recipe/, `${d}: moment ${id}`);
        else assert.fail(`${d}: ${id} names no known call`);
      }
    }
    assert.ok(n > 300, `${n} prompts`);
    assert.equal(askPrompt("hero section", "x"), 'Use TasteKit to add the "x" hero section to my site: call get_section_code with ids "x", build it the way the recipe says, phone version included, and use my brand, fonts and content.');
  });
  t("labs: the long intro and the Using a recipe band wait in accordions; the intro's first sentence stays", () => {
    for (const d of dirs.filter((x) => x !== "moments-lab")) {
      const html = readFileSync(new URL(`../../${d}/index.html`, import.meta.url), "utf8");
      const side = html.match(/<div class="hl-side[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
      const first = side.match(/^<p>([^<]+)<\/p>/)?.[1] ?? "";
      assert.ok(first && first.split(/\s+/).length <= 45, `${d}: first sentence shown (${first.split(/\s+/).length} words)`);
      assert.match(side, /<details class="lab-more"><summary>/, `${d}: the rest is in an accordion`);
      const use = html.match(/<div class="hl-use-body">([\s\S]*?)<\/section>/)?.[1] ?? "";
      assert.deepEqual([...use.matchAll(/<details class="hl-use-item"><summary>([^<]+)<\/summary>/g)].map((m) => m[1]), ["It picks one from your brief", "Ask for one by name", "Read the full recipe"], `${d}: "Using a recipe" is three accordions`);
      assert.doesNotMatch(use, /<details(?![^>]*class="hl-use-item")[^>]*>|^\s*<div><p>/m, `${d}: nothing left outside them`);
    }
  });
}

// ---------- lab anchors: every recipe a plan names has its anchor in its lab ----------
{
  const { run: nodeRun } = await import("../dist/browser/plan.js");
  const BRIEFS = ["A new dental clinic in Lahore, patients book on WhatsApp", "Karachi restaurant, book a table online", "DHA Lahore real estate agency, plots and houses for sale",
    "Invoicing SaaS for freelancers, start a free trial", "Nonprofit building girls' schools in rural Sindh, donate", "Portfolio for a freelance product designer",
    "A gym in Islamabad with monthly membership plans", "Boutique hotel in Hunza, book your stay", "an architecture studio in Lahore, 40 projects since 2004",
    "glassmorphism landing page for an AI note-taking app, dark mode", "a law firm in Karachi, no FAQ, three partners", "something with no niche at all"];
  t("labs: every recipe a plan links to has its anchor in its lab", () => {
    const LABS = [["nav-lab", NAV_RECIPES], ["hero-lab", HEROES], ["stats-lab", STATS_RECIPES], ["gallery-lab", WORK_RECIPES], ["features-lab", FEATURES], ["how-it-works-lab", PROCESS_RECIPES],
      ["team-lab", TEAM_RECIPES], ["pricing-lab", PRICING_RECIPES], ["testimonials-lab", TESTIMONIALS], ["faq-lab", FAQ_RECIPES], ["contact-lab", CONTACT_RECIPES], ["footer-lab", FOOTERS], ["moments-lab", MOMENTS], ["motion-stories-lab", STORY_RECIPES], ["backgrounds-lab", BG_RECIPES]];
    const html = Object.fromEntries(LABS.map(([dir]) => [dir, readFileSync(new URL(`../../${dir}/index.html`, import.meta.url), "utf8")]));
    for (const [dir, recipes] of LABS) for (const r of recipes) assert.ok(html[dir].includes(`id="${r.id}"`), `${dir} has #${r.id}`);
    for (const b of BRIEFS) {
      const p = nodeRun(b, 0);
      for (const s of p.sections.filter((x) => x.lab)) assert.ok(html[s.lab.dir].includes(`id="${s.lab.anchor}"`), `${b}: ${s.lab.dir}#${s.lab.anchor}`);
      assert.ok(p.sections.filter((x) => ["nav", "hero", "footer"].includes(x.slot)).every((x) => x.lab && x.family && x.why.length && x.phone), `${b}: nav, hero and footer carry family, reasons, phone plan and lab`);
      assert.ok(p.background && p.background.why.length && p.background.phone && html[p.background.lab.dir].includes(`id="${p.background.lab.anchor}"`), `${b}: the background links to its tile`);
      assert.ok(p.color.vars["--bg"] && p.color.vars["--primary-950"], `${b}: the plan carries every token a background reads`);
    }
  });
}


// ---------- fixes from the six showcase builds (attarhouse, smashbros, zameen-dha, qanoon, hisaab-ai, parhai) ----------
const SHOWCASE = {
  attarhouse: "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation",
  smashbros: "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation",
  "zameen-dha": "Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing",
  qanoon: "Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call",
  "hisaab-ai": "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic",
  parhai: "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat",
};
const showcaseRun = (k, v = 0, given = {}) => {
  const d = decide(SHOWCASE[k], given, v);
  const dna = composeDNA(d.brief, d.direction, v);
  return { d, dna, spec: buildSpec(d.direction, d.brief, dna) };
};
const SHOW = Object.fromEntries(Object.keys(SHOWCASE).map((k) => [k, showcaseRun(k)]));

t("niche: product signals outweigh the topic words service firms share (43-brief table)", () => {
  const T = [
    [SHOWCASE["hisaab-ai"], ["saas", "ai-product", "fintech"]], [SHOWCASE.attarhouse, "beauty-skincare"], [SHOWCASE.smashbros, "restaurant"],
    [SHOWCASE["zameen-dha"], "real-estate"], [SHOWCASE.qanoon, "law-consulting"], [SHOWCASE.parhai, "nonprofit"],
    ["Chartered accountants in Lahore", "law-consulting"], ["Malik & Co, chartered accountants in Lahore, tax returns and audit for SMEs", "law-consulting"],
    ["Bookkeeping services for small businesses in Karachi", "law-consulting"], ["Tax consultant for freelancers, download our free filing checklist", "law-consulting"],
    ["Family lawyer in Rawalpindi, book a consultation", "law-consulting"], ["Legal advice for overseas Pakistanis, sign up for our newsletter", "law-consulting"],
    ["A bookkeeping app for freelancers", ["saas", "fintech"]], ["Invoicing software for agencies, 14-day free trial", "saas"],
    ["Accounting SaaS for small shops, Rs 999 a month", "saas"], ["Tax filing app for salaried Pakistanis", ["saas", "fintech"]],
    ["AI legal assistant that drafts contracts, free trial", ["ai-product", "saas"]], ["An AI-powered tax return tool, sign up free", ["ai-product", "saas"]],
    ["Contract review platform for in-house legal teams, per month pricing", "saas"], ["Bachat — a savings app for young Pakistanis", "fintech"],
    ["Budgeting app with a free trial", "fintech"], ["Workout app with personal training plans", "fitness-gym"], ["Language learning app for kids", "edtech"],
    ["Design agency in Lahore for brands", "creative-agency"], ["Branding studio, download our portfolio", "creative-agency"],
    ["Project management app for design agencies, free trial", "saas"], ["Architecture firm in Islamabad", "architecture-studio"],
    ["Floor plan app for architects, Rs 2,000 a month", "saas"], ["Dental clinic in DHA Karachi, book an appointment", "health-clinic"],
    ["Telehealth app for therapy sessions", "health-clinic"], ["Biryani delivery in Karachi", "restaurant"], ["Boutique hotel in Hunza", "hotel-travel"],
    ["A chatbot for customer support, sign up free", "ai-product"], ["Open source database for developers", "developer-tool"],
    ["Wedding planner in Lahore", "wedding"], ["Streetwear brand online store", "fashion-ecommerce"], ["Hand-thrown ceramics shop", "furniture-home"],
    ["Charity running free clinics, donate monthly", "nonprofit"], ["Gold jewellery store in Anarkali", "jewelry"],
    ["Personal trainer in Islamabad, free trial class", "fitness-gym"], ["HR software for startups", "saas"],
    ["Recruitment agency for tech talent", "law-consulting"], ["Management consulting firm for family businesses", "law-consulting"],
  ];
  assert.ok(T.length >= 30);
  for (const [b, want] of T) {
    const got = detectNiche(b)?.id;
    assert.ok(Array.isArray(want) ? want.includes(got) : got === want, `${b} → ${got} (want ${want}; ${JSON.stringify(nicheScores(b).slice(0, 3))})`);
  }
  assert.notEqual(SHOW["hisaab-ai"].d.niche?.id, "law-consulting", "the showcase bug: an AI bookkeeping app read as a law/accounting firm");
});

t("niche: who and where words (home, kids, classes) never outweigh what is sold (site QA 2026-12)", () => {
  const T = [
    // "home delivery" is where the food goes, not furniture
    ["Karachi home delivery restaurant", "restaurant"], ["biryani home delivery in Karachi", "restaurant"],
    ["ghar ka khana home delivery, tiffin service Islamabad", "restaurant"], ["home bakery in Lahore, custom cakes, home delivery", "restaurant"],
    ["pharmacy home delivery Karachi, medicines at your door", "health-clinic"], ["home tuition for O levels in Lahore", "edtech"],
    ["home nursing and elderly care in Islamabad", "health-clinic"], ["home gym equipment store", "fitness-gym"],
    ["home stay in Swat valley, book a room", "hotel-travel"],
    // kids with a course word are students, not a toy shop
    ["kids coding bootcamp Islamabad", "edtech"], ["coding classes for kids in Lahore", "edtech"], ["Quran academy for kids, online classes", "edtech"],
    ["kids tuition centre in Karachi, O level maths", "edtech"], ["Montessori school for kids in DHA", "edtech"], ["robotics course for kids, summer camp", "edtech"],
    ["online Quran classes for kids in UK from Pakistan", "edtech"],
    // kids with another niche's word go to that niche
    ["kids dentist in Clifton", "health-clinic"], ["kids swimming classes in DHA", "fitness-gym"], ["kids birthday party planner in Karachi", "event-conference"],
    // what still belongs to furniture and kids
    ["home decor store in Lahore, cushions and rugs", "furniture-home"], ["handmade furniture in Chiniot, solid sheesham", "furniture-home"],
    ["kids toys shop in Karachi, wooden toys", "kids-toys"], ["kids clothing brand, eid collection", "kids-toys"], ["school supplies store for kids", "kids-toys"],
    ["kids' toy shop, playful and colourful", "kids-toys"], ["yoga classes in Karachi", "fitness-gym"],
  ];
  for (const [b, want] of T) assert.equal(detectNiche(b)?.id, want, `${b} → ${detectNiche(b)?.id} (${JSON.stringify(nicheScores(b).slice(0, 3))})`);
  // A lone "home" with nothing it sells is not a furniture shop.
  assert.equal(detectNiche("home cleaning service, book online"), undefined);
  // The two QA briefs end-to-end: no "Shop by age" or "Shop the pieces" goal.
  assert.equal(decide("kids coding bootcamp Islamabad").niche?.id, "edtech");
  assert.notEqual(decide("kids coding bootcamp Islamabad").brief.goal, "Shop by age");
  assert.equal(decide("Karachi home delivery restaurant").niche?.id, "restaurant");
});

t("niche: a forced niche (brief field / --niche) wins, and an unknown one fails loudly", () => {
  const d = decide(SHOWCASE["hisaab-ai"], { niche: "fintech" });
  assert.equal(d.niche?.id, "fintech");
  assert.equal(d.brief.niche, "fintech", "the forced niche is pinned in the brief");
  assert.equal(decide("Chartered accountants in Lahore", { niche: "SaaS" }).niche?.id, "saas", "names resolve too");
  assert.equal(resolveNiche("law-consulting")?.id, "law-consulting");
  assert.equal(resolveNiche("you decide"), undefined);
  const cli = (...args) => spawnSync("node", ["dist/cli.js", ...args], { encoding: "utf8" });
  const ok = cli("decide", "Chartered accountants in Lahore", "--niche", "fintech");
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /Niche: \*\*[^*]+\*\* \(yours;/);
  const bad = cli("decide", "a site", "--niche", "zzqx-not-a-niche");
  assert.notEqual(bad.status, 0);
  assert.match(bad.stderr + bad.stdout, /Unknown niche[\s\S]*law-consulting/);
  assert.match(decide("Chartered accountants in Lahore").niche && formatDecisionsText("Chartered accountants in Lahore"), /wrong\? pass `niche`/);
});
function formatDecisionsText(b) { return spawnSync("node", ["dist/cli.js", "decide", b], { encoding: "utf8" }).stdout.split("## What TasteKit decided")[1].split("---")[0]; }

t("palette: the six showcase briefs get six palettes that fit their directions, and the palette tool agrees with decide", () => {
  for (const v of [0, 1, 2]) {
    const runs = v ? Object.keys(SHOWCASE).map((k) => showcaseRun(k, v)) : Object.values(SHOW);
    const ids = runs.map((r) => r.dna.color.mood.id);
    const primaries = runs.map((r) => r.dna.color.light.primary ?? r.dna.color.scales.primary.source);
    assert.equal(new Set(primaries).size, 6, `variant ${v}: six distinct primaries (${primaries})`);
    // The default (variant 0) gives six different moods; a re-roll can land two briefs on one direction, and then on
    // one mood family, still tinted per brand (the primaries above stay distinct).
    assert.ok(new Set(ids).size >= (v ? 4 : 6), `variant ${v}: moods vary (${ids})`);
    for (const r of runs) assert.ok(moodFitsDirection(r.dna.color.mood, r.d.direction.id), `${r.d.direction.id} can't wear ${r.dna.color.mood.id}`);
  }
  // direction constraints, over every mood
  for (const m of MOODS) {
    if (m.accent.c < 0.12) assert.ok(!moodFitsDirection(m, "neo-brutalist"), `neo-brutalist is loud, not ${m.id}`);
    if (m.strategy !== "ink-only" && m.accent.c < 0.12) assert.ok(!moodFitsDirection(m, "monochrome-ink"), `monochrome-ink: ink or one hard accent, not ${m.id}`);
  }
  for (const k of ["hisaab-ai", "qanoon"]) {
    const { d, dna } = SHOW[k];
    assert.equal(focusedDNA({ ...d.brief, product: SHOWCASE[k] }).color.mood.id, dna.color.mood.id, `${k}: palette tool = decide`);
    const cli = spawnSync("node", ["dist/cli.js", "palette", "--product", SHOWCASE[k]], { encoding: "utf8" }).stdout;
    assert.match(cli, new RegExp("`" + dna.color.mood.id + "`"), `${k}: palette CLI names decide's mood`);
  }
  assert.ok(contrast(SHOW.parhai.dna.color.light.border, SHOW.parhai.dna.color.light.bg) >= 3, "an ink-outline direction keeps an ink --border");
});

t("motion intent: scroll animation / 3D / animated raise motion to expressive; negations and 3D printing don't", () => {
  for (const b of ["perfume shop, scroll animation", "a site for my gym with 3D", "animated website for my bakery", "parallax portfolio", "law firm site with scroll effects"])
    assert.match(decide(b).brief.motion, /^(?:expressive|cinematic)/, b);
  assert.match(decide("perfume shop, scroll animation").brief.motion, /you asked for/);
  for (const b of ["site for my dental clinic", "dental clinic, no animation please", "3D printing service in Lahore", "law firm, no scroll animation"])
    assert.doesNotMatch(decide(b).brief.motion, /you asked for/, b);
  assert.equal(decide("site for my dental clinic").brief.motion, "subtle");
  assert.match(SHOW.attarhouse.d.brief.motion, /^expressive/, "attarhouse asked for scroll animation (was subtle)");
  assert.equal(motionLevel({ product: "x", motion: "scroll animation" }), "expressive");
  // a gentle story never comes with a pinned phone plan
  for (const k of Object.keys(SHOWCASE)) for (const v of [0, 1, 2]) {
    const { dna, spec } = v ? showcaseRun(k, v) : SHOW[k];
    if (!dna.story?.gentle) continue;
    const phone = spec.slice(spec.indexOf("## Motion story")).match(/\*\*Phone:\*\*[^\n]*/)?.[0] ?? "";
    assert.doesNotMatch(phone.replace(/no pin[^.;]*/gi, ""), /\bpin(?:s|ned)?\b/i, `${k} v${v}: gentle story, pinned phone plan`);
  }
});

t("stated price: parsed, placed, and given a pricing section (hisaab: one price)", () => {
  assert.deepEqual(statedPrices("free trial then Rs 1,500 a month"), ["Rs 1,500 a month", "free trial"]);
  assert.ok(statedPrices("$12 per month, 14-day trial").length === 2);
  assert.deepEqual(statedPrices("38 schools since 2011, 6,400 students"), [], "counts and years are not prices");
  const h = SHOW["hisaab-ai"];
  assert.ok(h.dna.pricing, "a stated price gets a pricing section (was none)");
  assert.equal(h.dna.pricing.recipe.id, "one-price", "one stated price → one-price");
  assert.match(h.spec, /\*\*Stated price:\*\* [^\n]*show it in the Pricing section/);
  assert.match(h.spec, /\*\*Stated price:\*\* [^\n]*Rs 1,500 a month/);
  assert.doesNotMatch(SHOW.parhai.spec, /\*\*Stated price:\*\*/);
  const food = decide("Smash Bros, smash burger joint, the double smash is Rs 1,450");
  const fs = buildSpec(food.direction, food.brief, composeDNA(food.brief, food.direction, 0));
  assert.match(fs, /\*\*Stated price:\*\* Rs 1,450/);
});

t("exclusions: a recipe is never picked against its own structured 'don't use when' rules", () => {
  const f = (b, n) => briefFacts({ product: b }, n);
  assert.equal(excludedBy(["no-live-availability"], f("burger joint, book a table", "restaurant")), "no-live-availability");
  assert.equal(excludedBy(["no-live-availability"], f("burger joint, book online via our booking system", "restaurant")), undefined);
  assert.equal(excludedBy(["few-dated-points"], f("since 2011", "nonprofit")), "few-dated-points");
  assert.equal(excludedBy(["few-dated-points"], f("2019 2020 2021 2022 growth", "nonprofit")), undefined);
  assert.equal(excludedBy(["online-only"], f(SHOWCASE["hisaab-ai"], "saas")), "online-only");
  assert.equal(excludedBy(["not-sold-by-class"], f("real estate agency", "real-estate")), "not-sold-by-class");
  assert.equal(excludedBy(["not-sold-by-class"], f("yoga studio, class passes", "fitness-gym")), undefined);
  assert.equal(excludedBy(["no-photos"], f("law firm", "law-consulting")), "no-photos");
  assert.equal(excludedBy(["no-photos"], f("law firm with our own photos of the team", "law-consulting")), undefined);
  assert.equal(excludedBy(["single-location"], f("law firm in Islamabad", "law-consulting")), "single-location");
  assert.equal(excludedBy(["single-location"], f("offices in Lahore and Karachi", "law-consulting")), undefined);
  assert.equal(excludedBy(["no-phone"], f("book a call", "law-consulting")), "no-phone", "'book a call' is not a phone number");
  assert.equal(excludedBy(["no-phone"], f("WhatsApp 0300 5550188", "real-estate")), undefined);
  assert.equal(Object.keys(EXCLUDE_WHY).length, 24);
  // the showcase picks the notes flagged
  assert.notEqual(SHOW.smashbros.dna.contact?.recipe.id, "availability-bar");
  assert.notEqual(SHOW.parhai.dna.stats?.recipe.id, "annotated-growth");
  assert.notEqual(SHOW["hisaab-ai"].dna.footer.recipe.id, "visit-quote-band");
  assert.notEqual(SHOW["zameen-dha"].dna.pricing?.recipe.id, "pass-ladder");
  assert.notEqual(SHOW.qanoon.dna.footer.recipe.id, "quiet-clock-locations");
  // the data: every recipe whose prose says it needs photos carries the structured rule (the bundle strips prose)
  for (const r of FEATURES.filter((x) => /photo/i.test(x.carrier ?? ""))) assert.ok(r.excludeWhen?.includes("no-photos"), `features ${r.id}`);
  for (const [id, rule, list] of [["availability-bar", "no-live-availability", CONTACT_RECIPES], ["annotated-growth", "few-dated-points", STATS_RECIPES], ["visit-quote-band", "online-only", FOOTERS],
    ["quiet-clock-locations", "single-location", FOOTERS], ["pass-ladder", "not-sold-by-class", PRICING_RECIPES], ["utility-strip", "no-phone", NAV_RECIPES]])
    assert.ok(list.find((x) => x.id === id)?.excludeWhen?.includes(rule), `${id} carries ${rule}`);
  // and over many briefs no picker breaks its rules (an asked recipe excepted)
  for (const b of [...Object.values(SHOWCASE), "SaaS for restaurant inventory", "yoga studio in Karachi", "architecture studio in Islamabad", "skincare brand, Rs 2,500 serum"]) for (const v of [0, 1, 2]) {
    const d = decide(b, {}, v); const dna = composeDNA(d.brief, d.direction, v); const facts = briefFacts(d.brief, dna.niche?.id);
    for (const x of [dna.features, dna.footer, dna.stats, dna.pricing, dna.faq, dna.process, dna.contact, dna.nav]) if (x && !x.asked) assert.equal(excludedBy(x.recipe.excludeWhen, facts), undefined, `${b} v${v}: ${x.recipe.id}`);
  }
});

t("niche leakage: the page's own action, no US charity seals, law/phone cautions", () => {
  const a = SHOW.attarhouse;
  assert.equal(pageAction("beauty-skincare", a.d.brief), "Order on WhatsApp");
  const navHero = a.spec.slice(a.spec.indexOf("## Navigation"), a.spec.indexOf("## Page composition"));
  assert.doesNotMatch(navHero, /\bReserve\b|Reserve a table/, "attar house is not a restaurant");
  assert.equal(localize("[date][guests][Check ->] booking bar", "real-estate", SHOW["zameen-dha"].d.brief), "[buy/rent][area][budget][Search ->] search bar");
  assert.equal(localize("[date][guests][Check ->]", "hotel-travel", { product: "hotel" }), "[date][guests][Check ->]", "hotels keep their booking bar");
  assert.equal(localize("a Reserve button", "beauty-skincare", { product: "order on WhatsApp" }), "an Order on WhatsApp button");
  assert.match(localize("[Main action] after each section", "law-consulting", SHOW.qanoon.d.brief), /\[ Book a call \]/);
  for (const k of Object.keys(SHOWCASE)) assert.doesNotMatch(SHOW[k].spec, /Charity Navigator|GuideStar|GIVE NOW|\[Main action\]/, k);
  const law = nicheCautions("law-consulting", SHOW.qanoon.d.brief).join(" ");
  assert.match(law, /bar councils/);
  assert.match(law, /No phone number in the brief/, "qanoon gave no phone: never assume one");
  assert.match(SHOW.qanoon.spec, /Past results do not guarantee future outcomes/);
  assert.equal(nicheCautions("real-estate", SHOW["zameen-dha"].d.brief).some((c) => /No phone/.test(c)), false, "WhatsApp is a phone");
  assert.match(nicheCautions("nonprofit", SHOW.parhai.d.brief).join(" "), /no US charity ratings/);
  const us = decide("a US food bank nonprofit in Ohio, $25 feeds a family, donate");
  assert.match(buildSpec(us.direction, us.brief, composeDNA(us.brief, us.direction, 0)), /Charity Navigator/, "a US charity keeps its US seals");
});

t("consistency: no generated spec contradicts itself (italic, gradients, count-ups, inversion, borders, history, images, story, price)", () => {
  assert.ok(decorativeGradient("a soft aurora gradient behind the headline"));
  assert.ok(frosted("frosted glass bar"));
  assert.ok(directionBans(getDirection("neo-brutalist")).gradients);
  const briefs = [...Object.values(SHOWCASE), "website for my bakery in Lahore", "site for my dental clinic in Karachi", "a bold, playful website for my gym",
    "portfolio for a wedding photographer, moody and cinematic", "landing page for a developer tool that lints SQL, free tier then $12 a month", "AI note-taking app for students, 3D hero",
    "boutique hotel in Hunza, book a room", "specialty coffee roaster, subscription $18 a month", "architecture studio in Islamabad, minimal", "yoga studio in Karachi, class passes",
    "fashion label, new collection, shop the look", "a nonprofit animal shelter, adopt or donate", "SaaS for restaurant inventory, scroll animation, animated", "creative agency in Dubai, award-winning, parallax",
    "luxury watch brand, quiet luxury", "kids' toy shop, playful and colourful", "real estate agency in Bahria Town, plots for sale", "crypto wallet, futuristic, webgl",
    "skincare brand with vitamin C serum, Rs 2,500", "barbershop in Islamabad, book a cut", "music festival in Karachi, tickets from Rs 3,000", "craft brewery taproom, events every Friday",
    "home cleaning service, book online, from Rs 2,000", "Chartered accountants in Lahore, tax returns and audit"];
  assert.ok(briefs.length >= 30);
  let max = 0;
  for (const b of briefs) for (const v of [0, 1, 2]) {
    const d = decide(b, {}, v); const dna = composeDNA(d.brief, d.direction, v); const spec = buildSpec(d.direction, d.brief, dna);
    max = Math.max(max, spec.length);
    assert.deepEqual(specConflicts(d.direction, d.brief, dna, spec), [], `${b} v${v} (${d.direction.id})`);
    assert.ok(dna.layout.sections.filter((s) => HISTORY_IDS.has(s.pattern.id)).length <= 1, `${b} v${v}: one history section`);
  }
  assert.ok(max < 60000, `largest spec ${max} chars`);
  // the checker itself catches what it should
  const { d, dna, spec } = SHOW.parhai;
  assert.ok(specConflicts(d.direction, d.brief, dna, spec + "\n- Numbers count up from 0 on scroll.").some((c) => c.rule === "count-up"));
  assert.ok(specConflicts(d.direction, d.brief, { ...dna, color: { ...dna.color, light: { ...dna.color.light, border: "#EEEEEE" } } }, spec).some((c) => c.rule === "border"));
});

t("consistency: italic only on faces that have one; photo-carried recipes get photos, also on portfolios", () => {
  const a = SHOW.attarhouse;
  if (!a.dna.typography.display.italics) assert.match(a.spec, /\*\*Emphasis:\*\*[^\n]*upright \(no italic:/);
  const shots = planShots({ sections: [{ slot: "hero", pattern: { id: "x", name: "x", description: "" } }, { slot: "features", pattern: { id: "index-preview", name: "i", description: "", photoCarried: true, images: 5 } }],
    niche: library().niches.find((n) => n.id === "creative-agency"), budget: { min: 0, max: 2, why: "" } });
  assert.ok(shots.shots.some((s) => s.slot === "features" && s.count >= 3 && /own project photos/.test(s.subject)), "a portfolio's photo-carried recipe is fed its own work");
  const z = SHOW["zameen-dha"];
  for (const s of z.dna.layout.sections.filter((x) => x.pattern.photoCarried)) assert.ok(z.dna.imagery.shots.some((x) => x.slot === s.slot), `zameen ${s.slot} has photos`);
});

t("audit false positives from the showcase sites", () => {
  for (const css of [".times{display:grid;grid-template-columns:repeat(3,1fr)}", "dl.psr{display:grid;grid-template-columns:repeat(3,1fr)}", ".quick{display:grid;grid-template-columns:repeat(3,1fr)}"])
    assert.ok(!rules(`<style>${css}${css.replace(/^[^{]+/, ".slots")}</style><h1>a</h1>`).includes("three-card-grid"), css);
  const tells = (h) => detectCopyTells(`<h1>${h}</h1><p>x</p>`).findings.map((f) => f.id);
  assert.ok(!tells("10 marla plot, sold in November").includes("mirrored-pair-headline"), "a captioned fact is not a slogan");
  assert.ok(tells("Serious beans, goofy people.").includes("mirrored-pair-headline"), "the real tell still fires");
  assert.ok(!detectCopyTells("<footer><p>General information, not legal advice.</p></footer>").findings.some((f) => f.id === "not-x-antithesis"), "the legal disclaimer is not a tell");
  assert.ok(detectCopyTells("<p>Built for builders, not tourists.</p>").findings.some((f) => f.id === "not-x-antithesis"));
  const heads = ["Plans", "Team", "Process", "Results", "Contact"].map((h) => `<h2>${h}</h2><p>Every month we file your return, reconcile the bank feed and send a summary.</p>`).join("");
  assert.ok(!rules(`<h1>Hisaab</h1>${heads}`).includes("short-heads"), "short labels with full subheads are a type system, not a tell");
  assert.ok(rules(`<h1>Hisaab</h1>${["Plans", "Team", "Process", "Results", "Contact"].map((h) => `<h2>${h}</h2><p>Hi.</p>`).join("")}`).includes("short-heads"));
});

t("hand-drawn-marks: no vector-effect (it breaks the stroke-dash draw in a scaled SVG)", () => {
  const m = MOTIFS.find((x) => x.id === "hand-drawn-marks");
  assert.ok(m);
  assert.doesNotMatch(m.css.replace(/\/\*[\s\S]*?\*\//g, ""), /vector-effect/);
  assert.doesNotMatch(m.html, /vector-effect/);
  assert.match(m.html, /pathLength="1"/, "the draw relies on pathLength, which non-scaling-stroke breaks");
});

t("photo data: the classroom stand-in is captioned for what it shows; Basteleur warns names with 'AI'", () => {
  for (const f of ["pricing-renders", "pricing-phone-renders", "contact-renders", "contact-phone-renders"]) {
    const src = readFileSync(new URL(`./${f}.mjs`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /Girls in a classroom|hands raised|at one of the partner schools/, f);
  }
  const bast = library().fonts.find((x) => x.family === "Basteleur");
  assert.ok(bast?.capsCaution && /AI/.test(bast.capsCaution));
  for (const v of [0, 1, 2, 3, 4, 5]) {
    const d = decide(SHOWCASE["hisaab-ai"], {}, v);
    assert.notEqual(composeDNA(d.brief, d.direction, v).typography.display.family, "Basteleur", `v${v}`);
  }
});

t("count-ups: every count-up line eases from ~80%, never from 0", () => {
  for (const k of Object.keys(SHOWCASE)) for (const line of SHOW[k].spec.split("\n"))
    if (!/^#/.test(line) && /count(?:s|-)? ?ups?\b|counts? up\b/i.test(line)) assert.match(line, /80%|never from 0/, `${k}: ${line.slice(0, 80)}`);
  const doc = motionRecipeDoc("counter-up");
  assert.match(doc, /end \* 0\.8/, "eases from 80% of the value");
  assert.match(doc, /<span data-count="12480">12,480<\/span>/, "the real number is in the HTML (no JS, no motion: still true)");
  assert.match(doc, /prefers-reduced-motion/);
  assert.match(doc, /querySelectorAll\('\[data-count\]'\)/, "every stat, not just the first");
});


// ---------- round two: the six rebuilt showcase sites' notes ----------
const ROUND2 = [...Object.values(SHOWCASE), "website for my bakery in Lahore", "site for my dental clinic in Karachi", "a bold, playful website for my gym",
  "portfolio for a wedding photographer, moody and cinematic", "landing page for a developer tool that lints SQL, free tier then $12 a month", "AI note-taking app for students, 3D hero",
  "boutique hotel in Hunza, book a room", "specialty coffee roaster, subscription $18 a month", "architecture studio in Islamabad, minimal", "yoga studio in Karachi, class passes",
  "fashion label, new collection, shop the look", "a nonprofit animal shelter, adopt or donate", "SaaS for restaurant inventory, scroll animation, animated", "creative agency in Dubai, award-winning, parallax",
  "luxury watch brand, quiet luxury", "kids' toy shop, playful and colourful", "real estate agency in Bahria Town, plots for sale", "crypto wallet, futuristic, webgl",
  "skincare brand with vitamin C serum, Rs 2,500", "barbershop in Islamabad, book a cut", "music festival in Karachi, tickets from Rs 3,000", "craft brewery taproom, events every Friday",
  "home cleaning service, book online, from Rs 2,000", "Chartered accountants in Lahore, tax returns and audit", "a family-run law practice in Lahore, two lawyers, book a consultation",
  "a hospital in Lahore with 46 specialists", "pizza place in Karachi, order on WhatsApp, reservations on WhatsApp too", "fintech app for saving in gold, B2C, Rs 500 to start"];
const R2 = ROUND2.flatMap((b) => [0, 1, 2].map((v) => { const d = decide(b, {}, v); const dna = composeDNA(d.brief, d.direction, v); return { b, v, d, dna, spec: buildSpec(d.direction, d.brief, dna) }; }));

t("round two, picks: recipes are never picked against their own rules (one shared fact extractor)", () => {
  const f = (b, n) => briefFacts({ product: b }, n);
  // the facts
  assert.equal(f(SHOWCASE.smashbros, "restaurant").whatsapp, true);
  assert.equal(excludedBy(["booked-on-whatsapp"], f(SHOWCASE.smashbros, "restaurant")), "booked-on-whatsapp", "book a table + order on WhatsApp is not a live booking system");
  assert.equal(excludedBy(["booked-on-whatsapp"], f("burger joint, book online via our booking system, WhatsApp for orders", "restaurant")), undefined);
  assert.equal(excludedBy(["no-figures"], f(SHOWCASE["hisaab-ai"], "saas")), "no-figures", "a price is not a track record");
  assert.equal(excludedBy(["no-figures"], f(SHOWCASE.parhai, "nonprofit")), undefined);
  assert.equal(excludedBy(["no-spending-split"], f(SHOWCASE.parhai, "nonprofit")), "no-spending-split");
  assert.equal(excludedBy(["no-spending-split"], f("charity, 82% goes to programmes, 18% to running costs", "nonprofit")), undefined);
  assert.equal(excludedBy(["no-percentages"], f(SHOWCASE.parhai, "nonprofit")), "no-percentages");
  assert.equal(excludedBy(["no-faces"], f(SHOWCASE.parhai, "nonprofit")), "no-faces");
  assert.equal(excludedBy(["small-team"], f(SHOWCASE["zameen-dha"], "real-estate")), "small-team", "family-run is not a specialist directory");
  assert.equal(excludedBy(["small-team"], f("a hospital in Lahore with 46 specialists", "health-clinic")), undefined);
  assert.equal(teamSize("four partners"), 4);
  assert.equal(excludedBy(["consumer-audience"], f(SHOWCASE["hisaab-ai"], "saas")), "consumer-audience", "freelancers buy for themselves");
  assert.equal(excludedBy(["consumer-audience"], f("B2B accounting SaaS for finance teams at mid-size companies", "saas")), undefined);
  assert.equal(excludedBy(["serious-reading"], f(SHOWCASE.qanoon, "law-consulting")), "serious-reading");
  assert.equal(excludedBy(["serious-reading"], f(SHOWCASE.smashbros, "restaurant")), undefined);
  assert.equal(excludedBy(["one-page"], f("a one-page site for my band", "music-artist")), "one-page");
  // the data carries the rules the notes found broken
  for (const [id, rule, list] of [["table-reservation", "booked-on-whatsapp", CONTACT_RECIPES], ["specialist-directory", "small-team", TEAM_RECIPES], ["avatar-orbit", "no-faces", TESTIMONIALS],
    ["logo-tabs-panel", "consumer-audience", TESTIMONIALS], ["claim-stat-shelf", "no-figures", HEROES], ["where-it-goes", "no-spending-split", STATS_RECIPES], ["proof-bars", "no-percentages", FEATURES]])
    assert.ok(list.find((x) => x.id === id)?.excludeWhen?.includes(rule), `${id} carries ${rule}`);
  for (const [id, rule] of [["proof-customer-story-links", "consumer-audience"], ["proof-stat-row-four", "no-figures"], ["proof-partner-count-logo-grid", "no-figures"], ["film-grain-static", "serious-reading"], ["inline-image", "serious-reading"]])
    assert.ok(PATTERN_EXCLUDE[id]?.includes(rule), `${id} carries ${rule}`);
  for (const r of Object.values(PATTERN_EXCLUDE).flat()) assert.ok(EXCLUDE_WHY[r], `${r} explained`);
  // the showcase picks the notes flagged
  for (const v of [0, 1, 2]) {
    const pick = (k) => { const d = decide(SHOWCASE[k], {}, v); return composeDNA(d.brief, d.direction, v); };
    const smash = pick("smashbros"), zameen = pick("zameen-dha"), qanoon = pick("qanoon"), hisaab = pick("hisaab-ai"), parhai = pick("parhai");
    assert.notEqual(smash.contact?.recipe.id, "table-reservation", `v${v}`);
    assert.notEqual(zameen.team?.recipe.id, "specialist-directory", `v${v}`);
    assert.ok(!qanoon.motion?.patterns.some((p) => p.id === "film-grain-static"), `v${v}: no film grain on a law firm`);
    assert.notEqual(qanoon.typography.system?.emphasis.id, "inline-image", `v${v}`);
    assert.ok(!["claim-stat-shelf", "claim-big-numbers-rule"].includes(hisaab.hero.recipe.id), `v${v}: a new app has no figures for a stat hero`);
    assert.ok(!hisaab.layout.sections.some((s) => ["proof-customer-story-links", "proof-partner-count-logo-grid", "proof-stat-row-four"].includes(s.pattern.id)), `v${v}`);
    assert.notEqual(hisaab.testimonials?.recipe.id, "logo-tabs-panel", `v${v}`);
    assert.ok(!["avatar-orbit", "avatar-picker", "portrait-row"].includes(parhai.testimonials?.recipe.id), `v${v}: no faces in the brief`);
    assert.notEqual(parhai.stats?.recipe.id, "where-it-goes", `v${v}`);
    assert.notEqual(parhai.features?.recipe.id, "proof-bars", `v${v}`);
    // one section holds the screen: a scrubbed statement never shares the page with a sticky stack
    const holders = (dna) => dna.motion?.moments.filter((m) => m.moment.pins || m.moment.sticks).length ?? 0;
    for (const dna of [smash, zameen, qanoon, hisaab, parhai]) assert.ok(holders(dna) + (dna.features?.recipe.pins ? 1 : 0) + (dna.story?.pins ? 1 : 0) + (dna.process?.recipe.pins ? 1 : 0) <= 1, `v${v}: one pin or sticky stack per page`);
  }
  // tonal-wash is a soft watercolour wash: never on a print direction
  assert.ok(getBackground("tonal-wash").wrongDirections?.includes("monochrome-ink"));
  for (const v of [0, 1, 2]) { const d = decide(SHOWCASE.parhai, {}, v); const dna = composeDNA(d.brief, d.direction, v); if (d.direction.id === "monochrome-ink") assert.notEqual(dna.background?.recipe.id, "tonal-wash", `v${v}`); }
});

t("round two, contrast & palette: body text passes AA on every surface and filled shade; secondary hues obey the direction; food stays warm", () => {
  let checked = 0;
  for (const { b, v, d, dna } of R2) {
    for (const mode of ["light", "dark"]) {
      const P = dna.color[mode];
      for (const [fg, bg] of [["text", "bg"], ["text", "surface"], ["accentText", "accent"]]) assert.ok(contrast(P[fg], P[bg]) >= 4.5, `${b} v${v} ${mode}: ${fg} on ${bg} ${contrast(P[fg], P[bg]).toFixed(2)}`);
    }
    for (const scale of ["primary", "secondary"]) for (const g of textOnShades(dna.color, scale)) {
      if (g.text !== "large only") assert.ok(g.ratio >= 4.5, `${b} v${v} ${scale} ${g.steps.join("/")}: ${g.ratio}`);
      checked++;
    }
    const bans = directionBans(d.direction);
    for (const role of ["primary", "secondary"]) assert.ok(!bannedHue(dna.color.scales[role].source, bans), `${b} v${v}: ${role} ${dna.color.scales[role].source} is a hue ${d.direction.id} bans`);
  }
  assert.ok(checked > 100);
  // the spec tells the builder which text goes on which filled shade
  assert.match(SHOW.smashbros.spec, /\*\*Text on a filled shade\*\*[^\n]*primary [^\n]*→ white/);
  // a red at 500 that takes neither dark text nor white at 4.5:1 is said to be large-type only, never "body text"
  const red = buildPalette(MOODS[0], ["#E64E3C"]);
  for (const g of textOnShades(red, "primary")) if (g.text === "large only") assert.ok(g.ratio < 4.5);
  // corporate blue: banned by name; a grey is never "a blue"
  const brut = directionBans(getDirection("neo-brutalist"));
  assert.ok(brut.hues.length, "neo-brutalist bans corporate blue");
  assert.ok(bannedHue("#1D4ED8", brut)); assert.ok(!bannedHue("#6B7280", brut)); assert.ok(!bannedHue("#E64E3C", brut));
  // food palettes keep a natural food hue for the secondary (no cyan next to a burger)
  for (const v of [0, 1, 2]) {
    const d = decide(SHOWCASE.smashbros, {}, v); const dna = composeDNA(d.brief, d.direction, v);
    const h = rgbToOklch(hexToRgb(dna.color.scales.secondary.source)).h;
    assert.ok(!(h > 180 && h < 280), `v${v}: smash secondary ${dna.color.scales.secondary.source} (hue ${h.toFixed(0)}) is a cold blue`);
  }
});

t("round two, imagery: the budget is the sum of what the chosen recipes need, counted honestly; the hero plan matches the hero", () => {
  for (const { b, v, dna, spec } of R2) {
    const shots = (slot) => dna.imagery.shots.filter((s) => s.slot === slot).reduce((n, s) => n + s.count, 0);
    const owned = (slot) => dna.motion?.moments.some((m) => m.slot === slot);
    for (const s of dna.layout.sections) {
      const need = RECIPE_IMAGES[s.pattern.id];
      if (need && !owned(s.slot)) assert.ok(shots(s.slot) >= need.count, `${b} v${v}: ${s.pattern.id} needs ${need.count}, plan ${shots(s.slot)}`);
    }
    for (const p of dna.motion?.patterns ?? []) {
      const need = PER_ITEM[p.id]; const slot = need?.slots.find((x) => dna.layout.sections.some((s) => s.slot === x));
      if (need && slot && !owned(slot)) assert.ok(shots(slot) >= need.count, `${b} v${v}: ${p.id} needs ${need.count} in ${slot}`);
    }
    if (dna.footer.recipe.images > 0) assert.ok(shots("footer") >= 1 || dna.imagery.noImage.includes("footer") === false, `${b} v${v}: the footer's photo band is in the plan`);
    const head = spec.match(/## Imagery — (\d+) images? \(budget (\d+)–(\d+)/);
    if (head) assert.ok(+head[1] <= +head[3], `${b} v${v}: ${head[0]}`);
    const hero = dna.layout.sections.find((s) => s.slot === "hero")?.pattern;
    if (hero?.shot && hero.images && !owned("hero")) assert.ok(shots("hero") >= hero.images, `${b} v${v}: hero ${hero.id} is built on ${hero.images} images`);
  }
  // the showcase numbers the notes counted by hand
  const q = SHOW.qanoon.dna;
  if (q.motion?.patterns.some((p) => p.id === "sticky-media-swap") && q.layout.sections.some((s) => s.slot === "case-study")) assert.ok(q.imagery.shots.find((s) => s.slot === "case-study").count >= 3, "one photo per case");
  for (const k of Object.keys(SHOWCASE)) assert.doesNotMatch(SHOW[k].spec, /over the budget/, `${k}: the plan never breaks its own budget`);
  assert.match(SHOW.attarhouse.spec, /The chosen recipes are built on \d+ of these/);
});

t("round two, layout & type: one wide grid, one owner per heading size, every used weight loaded, the accent budget and sticky stacks", () => {
  for (const { b, v, d, dna, spec } of R2) {
    if (dna.layout.sections.length >= 7) assert.doesNotMatch(`${dna.layout.grid?.id} ${dna.layout.grid?.description}`, /single[- ]column|one centred column/i, `${b} v${v}: ${dna.layout.sections.length} sections in one narrow column`);
    const ty = dna.typography;
    // the font link loads every weight the system and the label style use
    for (const [fam, w] of [[ty.display.family, ty.system?.h1Weight], [ty.display.family, ty.system?.h2Weight], [ty.body.family, ty.system?.bodyWeight]]) if (w && ty.loaded[fam]?.length) assert.ok(ty.loaded[fam].includes(w), `${b} v${v}: ${fam} ${w} not loaded (${ty.loaded[fam]})`);
    for (const [fam, ws] of Object.entries(ty.loaded)) for (const w of ws) assert.match(ty.cssLinks.join(" "), new RegExp(`${fam.replace(/ /g, "\\+")}[^&]*\\b${w}\\b|${fam}`), `${b} v${v}: ${fam} ${w} in the link`);
    assert.match(spec, /\*\*Weights loaded:\*\*/);
    if (d.direction.layout.some((l) => /accent[^.]*max \d+ places/i.test(l))) assert.match(spec, /\*\*Accent budget \(\d+ places\) beats the recipes:\*\*/, `${b} v${v}`);
    if (dna.layout.rhythm?.id === "rhythm-sticky-stack") assert.match(spec, /Stick only sections that fit one screen|apply it nowhere/, `${b} v${v}`);
  }
  // Gabarito 700: the label style asks for it, so the link loads it
  const smash = SHOW.smashbros.dna.typography;
  if (/Gabarito[^;]*700/.test(smash.pairing.setting?.labelStyle ?? "")) assert.match(smash.cssLinks.join(" "), /Gabarito:wght@[^&"]*700/);
  // qanoon: the direction's own grid is the page's one grid rule
  const qd = SHOW.qanoon;
  if (qd.d.direction.layout.some((l) => /columns? \d+\s*[-–]\s*\d+|\d+-column grid/i.test(l))) assert.equal(qd.dna.layout.grid?.id, "grid-direction");
  // a footer that keeps its logo small owns its size: no "repeat the giant size as a footer wordmark" beside it
  for (const { b, v, dna, spec } of R2) {
    const typeSys = spec.slice(spec.indexOf("### Type system"), spec.indexOf("### Section labels"));
    if (/footer wordmark/i.test(typeSys) && !/no giant footer repeat/.test(typeSys)) assert.match(`${dna.footer.recipe.summary} ${dna.footer.recipe.brand}`, /wordmark|cropped name|brand name|name/i, `${b} v${v}: ${dna.footer.recipe.id}`);
    if (dna.hero && /### Type system/.test(spec)) assert.match(typeSys, /\*\*Size owners:\*\* hero h1 → the Hero block's size/, `${b} v${v}`);
  }
});

t("round two, niche copy: footers, pricing, nav and hero wording fit this brief", () => {
  // the nav adds a Book button only when the brief books
  const nav = (b, n) => { const d = decide(b, {}, 0); return navExtras(d.brief, navContext(d.brief, { nicheId: n })).join("; "); };
  assert.doesNotMatch(nav(SHOWCASE.attarhouse, "beauty-skincare"), /\bBook\b/, "an attar shop orders, it never books");
  assert.doesNotMatch(nav(SHOWCASE["hisaab-ai"], "saas"), /\bBook\b/, "the niche playbook's 'book a demo' is not this brief");
  assert.match(nav(SHOWCASE.qanoon, "law-consulting"), /'Book a call' button/);
  assert.doesNotMatch(nav(SHOWCASE.qanoon, "law-consulting"), /the phone number as a tel: link/, "no number in the brief");
  assert.match(nav(SHOWCASE.smashbros, "restaurant"), /'Reserve a table' button/);
  assert.match(nav("a beauty salon in Lahore, book an appointment", "beauty-skincare"), /Book/);
  // the travel-shaped scene footer, rewritten for an estate agency with no reviews
  const z = SHOW["zameen-dha"].d.brief;
  const scene = footerBlock({ recipe: getFooter("scene-photo-glass-bar"), why: [], asked: true, alternatives: [] });
  const zf = localFooter(scene, "real-estate", z);
  assert.doesNotMatch(zf, /Experiences|Destinations|traveller|star rating with/);
  assert.match(zf, /About, Buy, Rent, Contact/);
  assert.match(zf, /no star rating/);
  assert.match(localFooter(scene, "hotel-travel", { product: "boutique hotel, 4.9 from 1,020 reviews" }), /Experiences, Destinations/, "a hotel keeps its groups");
  // the law footer honours no phone
  const quote = footerBlock({ recipe: getFooter("visit-quote-band"), why: [], asked: true, alternatives: [] });
  const qf = localFooter(quote, "law-consulting", SHOW.qanoon.d.brief);
  assert.doesNotMatch(qf, /[Pp]hone and email (?:in large type|at \d)/);
  assert.match(qf, /the main action \('Book a call'\)/);
  assert.match(qf, /never invent a number/);
  assert.match(qf, /No social accounts in the brief: 'own channels'/);
  assert.doesNotMatch(qf, /Follow us\b|social links as words/, "the recipe's social row is rewritten, not just overruled");
  assert.match(localFooter(quote, "health-clinic", { product: "dental clinic, call 042 111 222 333" }), /phone and email in large type/, "a brief with a phone keeps it");
  // object-tiers is no longer subscription-only
  const tiers = getPricing("object-tiers");
  assert.match(tiers.plan, /fee or commission/);
  // the estate hero phone plan never makes one button both book and search
  assert.match(localize("(date, guests, time open in a sheet from the button)", "real-estate", z), /separate round search button/);
  // the arch hero is about a subject, not always a person
  assert.doesNotMatch(getHero("cutout-arch-window").a11y, /the person once/);
  assert.match(getHero("cutout-arch-window").summary, /product/);
  // the niche's "featured listings" must-have belongs to the listings, not pricing
  const zl = SHOW["zameen-dha"].dna.layout.sections;
  for (const s of zl) if (s.mustHave?.some((m) => /featured listings/i.test(m))) assert.equal(s.slot, "product-grid");
  for (const { b, v, dna, spec } of R2) {
    const foot = spec.slice(spec.indexOf("\n## Footer — "), spec.indexOf("\n## ", spec.indexOf("\n## Footer — ") + 4));
    if (dna.niche?.id !== "hotel-travel") assert.doesNotMatch(foot, /Experiences|Destinations|traveller/, `${b} v${v}`);
  }
});

t("round two, recipe code: ratio knobs, full-bleed parallax bands, a page-level tonal wash", () => {
  const rise = MOMENTS.find((m) => m.id === "layered-rise");
  assert.match(rise.css, /aspect-ratio:\s*var\(--rise-ratio,\s*4 \/ 5\)/);
  assert.ok(MOMENTS.find((m) => m.id === "stacked-sticky-sections").sticks);
  const px = library().motion.patterns.find((p) => p.id === "image-parallax-frame");
  assert.match(px.css, /aspect-ratio:var\(--px-ratio,4\/5\)/);
  assert.match(px.css, /\.px--fill\{position:absolute;inset:0;aspect-ratio:auto\}/, "a band that fills its parent drops the 4:5");
  const wash = getBackground("tonal-wash");
  assert.match(wash.html, /class="bg bg--page bg-tonal-wash"/);
  assert.match(wash.css, /\.bg-tonal-wash > \.bg-art/);
});

t("round two, lint: no false positives for mandated short heads, answered questions, icons, honeypots, glass fallbacks, stats/doc grids or one ', not X'", () => {
  const r = (code) => audit(code).issues.map((i) => i.rule);
  // short labels each with a sentence subhead (what the type system asks for)
  const heads = ["Menu", "Story", "Visit", "Prices", "Questions", "Team"].map((h) => `<section><h2>${h}</h2><p class="sub">A plain sentence under the label that says what this section argues, with one specific number like 38 schools.</p></section>`).join("");
  assert.ok(!r(`<main>${heads}</main>`).includes("short-heads"));
  assert.ok(r(`<main>${["Menu", "Story", "Visit", "Prices", "Questions", "Team"].map((h) => `<section><h2>${h}</h2><div></div></section>`).join("")}</main>`).includes("short-heads"), "bare labels still flagged");
  // a FAQ question answered right below is not a rhetorical question
  const faq = `<h3>Is the first consultation free?</h3><p>Yes, the first thirty minutes with a partner cost nothing.</p><h3>Do you take property cases?</h3><p>Yes, we handle sales, inheritance and disputes.</p>`;
  assert.deepEqual(unansweredQuestions(`<h1>Qanoon &amp; Co</h1>${faq}`), []);
  assert.ok(unansweredQuestions(`<h1>Hisaab AI</h1><h2>Tired of paperwork?</h2><p>Our app reads your SMS.</p>`).length >= 1, "a rhetorical head is still caught");
  // icons inside a button and a hidden honeypot are not small targets
  const css = `<style>.btn{min-height:48px;height:48px}.btn svg{height:18px;width:18px}button .icon{height:20px}.hp{position:absolute;left:-9999px;height:1px}.btn::before{height:12px}</style><button class="btn">Go <svg class="icon"></svg></button><input class="hp" tabindex="-1">`;
  assert.ok(!r(css).includes("small-touch-target"));
  assert.ok(r(`<style>.btn{height:28px}</style><button class="btn">Go</button>`).includes("small-touch-target"), "a real 28px button still flagged");
  // glass: a -webkit- prefix, a reduced-transparency fallback and the same rule in a media query are one place
  const glass = `<style>.nav{backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}@media (max-width:600px){.nav{backdrop-filter:blur(8px)}}@media (prefers-reduced-transparency:reduce){.nav{backdrop-filter:none;-webkit-backdrop-filter:none}}.bar{backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}</style>`;
  assert.ok(!r(glass).includes("glass-overuse"));
  assert.ok(r(`<style>.a{backdrop-filter:blur(4px)}.b{backdrop-filter:blur(4px)}.c{backdrop-filter:blur(4px)}.d{backdrop-filter:blur(4px)}</style>`).includes("glass-overuse"));
  // three columns: a stats row, a document grid and the same grid again in a media query are not feature cards
  const three = `<style>.nums{display:grid;grid-template-columns:repeat(3,1fr)}.docs{display:grid;grid-template-columns:repeat(3,1fr)}@media (min-width:700px){.services{grid-template-columns:repeat(3,1fr)}}.services{grid-template-columns:repeat(3,1fr)}</style>`;
  assert.ok(!r(three).includes("three-card-grid"));
  assert.ok(r(`<style>.features{grid-template-columns:repeat(3,1fr)}.benefits{grid-template-columns:repeat(3,1fr)}</style>`).includes("three-card-grid"));
  // one ", not X" is the allowance; two different ones are a note
  assert.equal(notXCount(`<p>Smashed, not pressed.</p><p>Smashed, not pressed.</p>`), 1, "a marquee repeat is one clause");
  assert.ok(!r(`<main><p>Smashed, not pressed. Two patties on a hot plate, salt and pepper, a soft bun.</p></main>`).includes("copy-shape"));
  // the six rebuilt sites audit clean but for the one real tell
  for (const k of Object.keys(SHOWCASE)) {
    const issues = audit(readFileSync(new URL(`../../${k}/index.html`, import.meta.url), "utf8")).issues.filter((i) => ["short-heads", "glass-overuse", "small-touch-target", "three-card-grid", "heading-weight-sprawl"].includes(i.rule));
    assert.deepEqual(issues.map((i) => i.rule), [], k);
  }
});

t("round two, self-check: specConflicts finds nothing over 30+ briefs × 3 variants, and catches each new class", () => {
  assert.ok(ROUND2.length >= 30);
  let max = 0;
  for (const { b, v, d, dna, spec } of R2) {
    max = Math.max(max, spec.length);
    assert.deepEqual(specConflicts(d.direction, d.brief, dna, spec), [], `${b} v${v} (${d.direction.id})`);
  }
  assert.ok(max < 60000, `largest spec ${max}`);
  const { d, dna, spec } = SHOW.smashbros;
  const has = (rule, x) => specConflicts(d.direction, d.brief, x.dna ?? dna, x.spec ?? spec).some((c) => c.rule === rule);
  assert.ok(has("contrast", { dna: { ...dna, color: { ...dna.color, light: { ...dna.color.light, accentText: "#1F1509", accent: "#B23A2C" } } } }), "dark text on a deep red");
  assert.ok(has("exclusion", { dna: { ...dna, contact: { ...dna.contact, asked: false, recipe: getContact("table-reservation") } } }), "table-reservation for a WhatsApp booking");
  assert.ok(has("grid", { dna: { ...dna, layout: { ...dna.layout, sections: [...dna.layout.sections, ...dna.layout.sections].slice(0, 9), grid: { id: "grid-narrow-single-column", name: "Narrow", description: "Single 640px column", personality: [] } } } }));
  assert.ok(has("imagery", { dna: { ...dna, imagery: { ...dna.imagery, shots: dna.imagery.shots.filter((s) => s.slot !== "menu-list" && s.slot !== "story") } } }));
  assert.ok(has("font-weight", { dna: { ...dna, typography: { ...dna.typography, loaded: Object.fromEntries(Object.entries(dna.typography.loaded).map(([f, w]) => [f, w.filter((x) => x !== 700 && x !== dna.typography.system?.h1Weight)])) } } }));
  assert.ok(has("footer", { spec: spec.replace(/\n## Footer — [^\n]*/, (m) => `${m}\nFour groups (About, Experiences, Destinations, Support)`) }));
  const a = SHOW.attarhouse;
  assert.ok(specConflicts(a.d.direction, a.d.brief, a.dna, a.spec.replace(/\*\*This brief adds:\*\*[^\n]*/, "**This brief adds:** a Book button")).some((c) => c.rule === "nav"), "a Book button for a shop");
  const p = SHOW["zameen-dha"];
  assert.equal(p.d.direction.id, "warm-organic");
  assert.ok(specConflicts(p.d.direction, p.d.brief, { ...p.dna, color: { ...p.dna.color, scales: { ...p.dna.color.scales, secondary: { ...p.dna.color.scales.secondary, source: "#1D4ED8" } } } }, p.spec).some((c) => c.rule === "palette"), "a cold blue under a direction that bans it");
  const h = SHOW["hisaab-ai"];
  const pinned = { ...h.dna, motion: { ...h.dna.motion, moments: [...(h.dna.motion?.moments ?? []), { slot: "proof", moment: MOMENTS.find((m) => m.id === "stacked-sticky-sections") }, { slot: "story", moment: MOMENTS.find((m) => m.pins) }] } };
  assert.ok(specConflicts(h.d.direction, h.d.brief, pinned, h.spec).some((c) => c.rule === "pins"));
});

// ---------- round three: the showcase notes the round-two rebuilds left open ----------
t("round three, picks: no staff photos → no portrait recipe; no places → no map; the new facts", () => {
  const f = (b, n) => briefFacts({ product: b }, n);
  // the facts
  assert.equal(excludedBy(["no-places"], f(SHOWCASE.parhai, "nonprofit")), "no-places", "38 schools in rural Sindh is a total, not a map");
  for (const b of ["a chain of 14 clinics in 6 cities", "branches in Lahore, Karachi and Multan", "schools in Thatta, Badin and Tharparkar", "offices in Lahore and Karachi"])
    assert.equal(excludedBy(["no-places"], f(b, "health-clinic")), undefined, b);
  assert.equal(excludedBy(["no-faces"], f(SHOWCASE["zameen-dha"], "real-estate")), "no-faces");
  assert.equal(excludedBy(["no-faces"], f("an estate agency, we have real photos of the team", "real-estate")), undefined);
  assert.equal(f(SHOWCASE.attarhouse, "beauty-skincare").reviews, false);
  assert.equal(f("attar shop, 4.9 on Google from 320 reviews", "beauty-skincare").reviews, true);
  assert.equal(f(SHOWCASE.parhai, "nonprofit").cases, false);
  assert.equal(f("agency, case studies for Daraz and Jazz", "creative-agency").cases, true);
  assert.equal(f(SHOWCASE.qanoon, "law-consulting").email, false);
  assert.equal(f("law firm, write to hello@qanoon.pk", "law-consulting").email, true);
  assert.equal(f(SHOWCASE["zameen-dha"], "real-estate").ownPhotos, false);
  for (const r of ["no-reviews", "no-case-studies", "no-places"]) assert.ok(EXCLUDE_WHY[r], `${r} explained`);
  // the data carries the rules
  assert.ok(STATS_RECIPES.find((x) => x.id === "map-counts").excludeWhen?.includes("no-places"));
  for (const p of TEAM_RECIPES.filter((x) => x.photo === "needs" && x.needs.includes("photos"))) assert.ok(p.excludeWhen?.includes("no-faces"), `${p.id} is built on portraits`);
  // the showcase picks the notes flagged, every variant
  for (const v of [0, 1, 2]) {
    const pick = (b) => { const d = decide(b, {}, v); return composeDNA(d.brief, d.direction, v); };
    const zameen = pick(SHOWCASE["zameen-dha"]), parhai = pick(SHOWCASE.parhai), gold = pick("fintech app for saving in gold, B2C, Rs 500 to start");
    assert.ok(zameen.team?.recipe.photo !== "needs", `v${v}: ${zameen.team?.recipe.id} needs portraits the brief doesn't have`);
    assert.notEqual(parhai.stats?.recipe.id, "map-counts", `v${v}`);
    assert.notEqual(gold.stats?.recipe.id, "map-counts", `v${v}: an app with no places gets no map`);
    for (const dna of [zameen, pick("a bold, playful website for my gym"), pick("yoga studio in Karachi, class passes")])
      assert.ok(!dna.team || dna.team.recipe.photo !== "needs" || dna.team.photos, `v${v}: ${dna.team?.recipe.id} without staff photos`);
  }
  // asked by name still wins, and a brief with places can have the map
  assert.equal(pickStats({ brief: { product: "a clinic", stats: "map-counts" }, nicheId: "health-clinic", rand: rng(1) }).recipe.id, "map-counts");
  assert.equal(pickTeam({ brief: { product: "an estate agency", team: "portrait-grid-sheet" }, nicheId: "real-estate", rand: rng(1) }).recipe.id, "portrait-grid-sheet");
  const maps = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickStats({ brief: { product: "a chain of 14 dental clinics in 6 cities across Pakistan" }, nicheId: "health-clinic", rand: rng(i) }).recipe.id);
  assert.ok(maps.includes("map-counts"), `a brief that names its places can get the map: ${maps}`);
});

t("round three, honest content: samples are labelled, the email headline is a placeholder, stand-in photos, all-or-none menus", () => {
  const has = (k, rule, x = {}) => specConflicts(SHOW[k].d.direction, SHOW[k].d.brief, x.dna ?? SHOW[k].dna, x.spec ?? SHOW[k].spec).some((c) => c.rule === rule);
  // 1. reviews and case studies the brief doesn't give are labelled samples (rating-summary for Attar House, case stories for Parhai, a wall for Hisaab AI)
  const block = (k, head) => { const s = SHOW[k].spec; const i = s.indexOf(`\n## ${head}`); return i < 0 ? "" : s.slice(i, s.indexOf("\n## ", i + 4)); };
  for (const k of ["attarhouse", "parhai", "hisaab-ai", "qanoon"]) if (SHOW[k].dna.testimonials) {
    assert.match(block(k, "Testimonials — "), /\*\*Sample content:\*\*[^\n]*"Sample" label/, k);
    assert.ok(has(k, "sample", { spec: SHOW[k].spec.replace(/\n- \*\*Sample content:\*\*[^\n]*/, "") }), `${k}: no sample line is a conflict`);
  }
  if (SHOW.attarhouse.dna.testimonials?.recipe.id === "rating-summary") assert.match(block("attarhouse", "Testimonials — "), /no review score: the score, count and source are a labelled placeholder/);
  if (SHOW.parhai.dna.testimonials?.recipe.needs.includes("results")) assert.match(block("parhai", "Testimonials — "), /no case studies: each result and fact is a labelled sample/);
  if (SHOW["hisaab-ai"].dna.testimonials?.recipe.id === "drifting-rows") assert.match(block("hisaab-ai", "Testimonials — "), /no count in the head until real ones exist/);
  const real = testimonialsBlock(SHOW.attarhouse.dna.testimonials, briefFacts({ product: "attar shop, 4.9 on Google from 320 reviews, testimonials from customers" }, "beauty-skincare"));
  assert.doesNotMatch(real, /Sample content/, "real reviews in the brief: no sample line");
  if (SHOW.smashbros.dna.layout.sections.some((s) => s.pattern.id === "proof-guest-rating-breakdown")) assert.match(SHOW.smashbros.spec, /\*\*No reviews in the brief:\*\* the score, count and sources are a labelled placeholder \('Rating to come', with `data-replace`\), never a number/);
  // 4. a footer whose headline is the email, for a brief with no email: a placeholder at the same size, and the phone button is the main action
  for (const k of ["qanoon", "parhai"]) if (SHOW[k].dna.footer.recipe.id === "quiet-email-headline") {
    assert.match(block(k, "Footer — "), /\[REPLACE\] hello@your-domain/, k);
    assert.ok(has(k, "footer", { spec: SHOW[k].spec.replace(/\[REPLACE\] hello@your-domain/g, "hello@") }), `${k}: an email headline with no address is a conflict`);
  }
  assert.match(block("qanoon", "Footer — "), /full-width button is 'Book a call'/);
  // 5. photos of the business's own place, work or people when the brief has none: honest stand-ins
  for (const k of ["zameen-dha", "qanoon", "attarhouse"]) {
    assert.match(SHOW[k].spec, /\*\*No photos from the client \(none in the brief\):\*\*[^\n]*never a stock interior/, k);
    assert.ok(has(k, "imagery", { spec: SHOW[k].spec.replace(/\n- \*\*No photos from the client[^\n]*/, "") }), `${k}: no stand-in line is a conflict`);
  }
  assert.equal(standInLine({ ...SHOW["zameen-dha"].dna.imagery, shots: [] }), "");
  // 6. menu photos: all or none, and the count is one per row
  const sm = SHOW.smashbros;
  const menu = sm.dna.imagery.shots.find((s) => s.slot === "menu-list");
  if (menu) {
    assert.match(menu.subject, /all photos or all drawn, never a mix/);
    assert.doesNotMatch(menu.subject, /a row without one/);
    const old = { ...sm.dna, imagery: { ...sm.dna.imagery, shots: sm.dna.imagery.shots.map((s) => (s === menu ? { ...s, subject: "one round photo per menu row (a row without one gets a drawn thumb in the palette: all photos or all drawn, never three photos among twelve rows)" } : s)) } };
    assert.ok(has("smashbros", "imagery", { dna: old }), "the old budget-vs-rule text is a conflict");
  }
});

t("round three, page rules beat recipes: the accent budget, opaque sections under a page surface, 0px radius, one surface under the hero", () => {
  const has = (k, rule, x = {}) => specConflicts(SHOW[k].d.direction, SHOW[k].d.brief, x.dna ?? SHOW[k].dna, x.spec ?? SHOW[k].spec).some((c) => c.rule === rule);
  // 7. a colour system that gives the accent one job, with two recipes asking for it (Hisaab AI: hero and footer)
  const h = SHOW["hisaab-ai"];
  const budget = accentBudget(h.d.direction, h.dna), asks = accentAskers(h.spec);
  if (budget && asks.length > budget.n) {
    assert.match(h.spec, /\*\*Accent budget \(one job\) beats the recipes:\*\*/);
    assert.ok(has("hisaab-ai", "accent", { spec: h.spec.replace(/\n- \*\*Accent budget \(one job\)[^\n]*/, "") }));
  }
  assert.deepEqual(accentAskers("\n## Hero — x\n- the accent pill\n## Imagery — y\nthe accent\n## Footer — z\nink only"), ["Hero"]);
  assert.equal(accentBudget(getDirection("monochrome-ink"))?.n, 3);
  // 8. a fixed page surface behind opaque sections (Parhai: paper grain + a sticky stack)
  const p = SHOW.parhai;
  if (p.dna.background?.slot === "page" && opaqueSections(p.d.direction, p.dna)) {
    assert.match(p.spec, /\*\*Opaque sections\*\* \([^)]+\): a fixed layer behind them never shows; paint it on each light section instead/);
    assert.ok(has("parhai", "background", { spec: p.spec.replace(/\n- \*\*Opaque sections\*\*[^\n]*/, "") }));
  }
  assert.equal(opaqueSections(p.d.direction, { ...p.dna, layout: { ...p.dna.layout, rhythm: { id: "rhythm-sticky-stack" } } }), "the sticky stack needs opaque sections");
  // 9. a 0px direction: recipe radii give way (Parhai: the bento's rounded panel and the outlined-cards motif)
  assert.ok(sharpUi(p.dna), "monochrome ink is square");
  assert.match(p.spec, /\*\*0px wins over the recipes:\*\*/);
  assert.doesNotMatch(p.spec.slice(p.spec.indexOf("## Graphic language")), /border-radius:\s*[1-9]\d?px/, "the motif CSS is square too");
  assert.ok(has("parhai", "radius", { spec: p.spec.replace(/\n- \*\*0px wins over the recipes:\*\*[^\n]*/, "") }));
  assert.ok(ROUNDED.test("set inside one rounded panel") && !ROUNDED.test("--radius-pill: 999px; border-radius: 0;"));
  // 10. the hero draws its own grid under the page's WebGL background (Hisaab AI: theatre-isometric-object + silk-folds)
  if (h.dna.background && heroSurfaceLayer(h.dna.hero.recipe.layers)) {
    assert.match(h.spec, /\*\*One surface:\*\* layer 1 \(paper with a faint square grid\) gives way to the page's `silk-folds` background/);
    assert.ok(has("hisaab-ai", "background", { spec: h.spec.replace(/\n- \*\*One surface:\*\*[^\n]*/, "") }));
  }
  assert.equal(heroSurfaceLayer(["paper"]), undefined);
  // every generated spec obeys the new rules (34 briefs × 3 variants)
  for (const { b, v, d, dna, spec } of R2) for (const c of specConflicts(d.direction, d.brief, dna, spec)) assert.fail(`${b} v${v}: ${c.rule} — ${c.detail}`);
});

t("round three, catalog and CLI: changelog-on-homepage has a full recipe, the help lists every catalog, the niche field names a real tool", () => {
  // 11. the changelog pattern has a full layout recipe (wireframe, phone plan, when to leave it out) and the spec prints it
  const full = library().layout.sections.proof.find((p) => p.id === "changelog-on-homepage");
  assert.ok(full && full.wireframe && /375px/.test(full.description) && /leave it out/.test(full.description) && full.personality.length, "a recipe like its neighbours");
  for (const k of ["id", "name", "wireframe", "description", "personality", "bestFor", "generic", "seenOn"]) assert.ok(k in full, k);
  const h = SHOW["hisaab-ai"];
  if (h.dna.layout.sections.some((s) => s.pattern.id === "changelog-on-homepage")) assert.match(h.spec, /\(`changelog-on-homepage`\)\n {3}A short dated list[^\n]*375px[\s\S]{0,800}View all releases ->/);
  // it competes once: the niche's own pattern, never twice
  for (const v of [0, 1, 2]) { const d = decide("Invoicing SaaS with release notes every week, free trial", {}, v); const dna = composeDNA(d.brief, d.direction, v); assert.ok(dna.layout.sections.filter((s) => s.pattern.id === "changelog-on-homepage").length <= 1); }
  // 12. the CLI help lists every catalog command cli.ts accepts
  const help = spawnSync("node", ["dist/cli.js", "--help"], { encoding: "utf8" }).stdout;
  for (const c of ["nav", "hero", "story", "features", "process", "stats", "work", "team", "pricing", "testimonials", "faq", "contact", "footer", "backgrounds"]) {
    assert.match(help, new RegExp(`\\n  ${c} \\[`), `help lists ${c}`);
    assert.equal(spawnSync("node", ["dist/cli.js", c], { encoding: "utf8" }).status, 0, `${c} runs`);
  }
  // 13. the niche field points at the tool that lists niches (there is no list_niches)
  const niche = BriefSchema.shape.niche.description;
  assert.doesNotMatch(niche, /list_niches/);
  assert.match(niche, /get_niche_playbook with no arguments/);
  assert.doesNotMatch(readFileSync(new URL("../skills/tastekit-design/engine/lib/brief.js", import.meta.url), "utf8"), /list_niches/, "the skill's engine copy is rebuilt");
});

// ---------- round five: the showcase refresh's open notes (picks without content, rules that disagree, niche words) ----------
const r5has = (k, rule, x = {}) => specConflicts(SHOW[k].d.direction, SHOW[k].d.brief, x.dna ?? SHOW[k].dna, x.spec ?? SHOW[k].spec).some((c) => c.rule === rule);
const r5block = (spec, head) => { const i = spec.indexOf(`\n## ${head}`); return i < 0 ? "" : spec.slice(i, spec.indexOf("\n## ", i + 4)); };

t("round five, picks: no score → no score section, no case study → no case story, no repeat of the hero's numbers, no nudge into a banned hue", () => {
  const pick = (b, v, given = {}) => { const d = decide(b, given, v); return { d, dna: composeDNA(d.brief, d.direction, v) }; };
  for (const v of [0, 1, 2]) {
    // 2. Attar House names no reviews: never a section built around a score, and the Why never claims one
    const attar = pick(SHOWCASE.attarhouse, v).dna;
    assert.notEqual(attar.testimonials?.recipe.family, "ratings", `v${v}: ${attar.testimonials?.recipe.id}`);
    assert.ok(!attar.testimonials?.why.some((w) => /review score/.test(w)), `v${v}: the Why claims a score`);
    // 3. Parhai has no written case studies: no case story panel
    assert.notEqual(pick(SHOWCASE.parhai, v).dna.testimonials?.recipe.id, "case-story-panel", `v${v}`);
    // 11. the hero's number row already shows the brief's three figures: no stats section saying them again
    const parhai = pick(SHOWCASE.parhai, v).dna;
    if (heroShowsNumbers(parhai.hero.recipe)) {
      assert.ok(!parhai.stats && !parhai.layout.sections.some((s) => s.slot === "stats"), `v${v}: ${parhai.stats?.recipe.id} repeats the number row`);
      assert.match(parhai.layout.leftOut.find((l) => l.slot === "stats").why, /already shows the brief's figures/);
    }
  }
  // the recipes carry the rule as data; a brief that has the content (or asks by name) still gets them
  for (const [id, rule] of [["rating-summary", "no-reviews"], ["stay-reviews", "no-reviews"], ["case-story-panel", "no-case-studies"]]) assert.deepEqual(getTestimonial(id).redrawWhen, [rule], id);
  const withScore = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickTestimonials({ brief: { product: "attar shop in Lahore, order online, 4.9 on Google from 320 reviews" }, nicheId: "beauty-skincare", rand: rng(i) }));
  assert.ok(withScore.some((x) => x.recipe.family === "ratings"), "a brief with a score can still get the score section");
  assert.ok(withScore.filter((x) => x.recipe.family === "ratings").every((x) => x.why.some((w) => /review score/.test(w))), "and its Why may say so");
  assert.equal(pickTestimonials({ brief: { product: "an NGO", testimonials: "case-story-panel" }, nicheId: "nonprofit", rand: rng(1) }).recipe.id, "case-story-panel", "asked by name still wins");
  const cases = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => pickTestimonials({ brief: { product: "a consultancy for NGOs, with case studies for Akhuwat and TCF" }, nicheId: "nonprofit", rand: rng(i) }).recipe.id);
  assert.ok(cases.includes("case-story-panel"), `case studies in the brief: the panel can win (${cases})`);
  // a re-draw touches only the briefs that landed on the recipe: a brief that never did picks as before
  assert.equal(redrawn("a", [{ item: "a", score: 1 }], () => undefined, briefFacts({ product: "x" }), () => "b"), "a");
  // 11. a hero with a number row and no stats asked: the section goes; asked by name, it stays
  assert.ok(pick(SHOWCASE.parhai, 0, { stats: "sentence-figures" }).dna.stats, "asked stats stay");
  const p = SHOW.parhai;
  assert.ok(specConflicts(p.d.direction, p.d.brief, { ...p.dna, stats: { asked: false, recipe: getStats("sentence-figures"), why: [], alternatives: [] } }, p.spec).some((c) => c.rule === "stats"), "a stats section under a number-row hero is a conflict");
  // a testimonials recipe picked against its redraw rule is a conflict
  const a = SHOW.attarhouse;
  assert.ok(r5has("attarhouse", "exclusion", { dna: { ...a.dna, testimonials: { ...a.dna.testimonials, asked: false, recipe: getTestimonial("rating-summary") } } }), "rating-summary with no score");
  // the hue nudge never lands in a hue the direction bans (GoofyJin on neo-brutalist was nudged into corporate blue)
  const nb = getDirection("neo-brutalist");
  const gj = composeDNA({ product: "GoofyJin — organic coffee shop", vibe: "premium, bold, cinematic", motion: "cinematic", theme: "both" }, nb);
  assert.ok(!bannedHue(gj.color.scales.primary.source, directionBans(nb)), gj.color.scales.primary.source);
});

t("round five, one rule per thing: email and social footers, samples, scores, photo counts, stand-ins, years, buttons, niche words", () => {
  // 1. the email-headline footer with no email: the headline is the main action, the email a plain-text placeholder
  const q = SHOW.qanoon, qf = r5block(q.spec, "Footer — ");
  if (q.dna.footer.recipe.id === "quiet-email-headline") {
    assert.match(qf, /\*\*Closing band:\*\* The main action \('Book a call'\) in the email's place and size/);
    assert.match(qf, /\[REPLACE\] hello@your-domain` \(plain text with `data-replace`, not a mailto: link until the client gives the real address\)/);
    assert.doesNotMatch(qf.replace(/\n- \*\*For this brief:\*\*[^\n]*/, ""), /The email address itself|broken at the @/);
    assert.ok(r5has("qanoon", "footer", { spec: q.spec.replace(/The main action \('Book a call'\) in the email's place and size/, "The email address itself") }), "an email placeholder as the biggest line is a conflict");
  }
  // 5. every footer that shows an email gets the same placeholder (Attar House: phone and email in large type)
  const af = r5block(SHOW.attarhouse.spec, "Footer — ");
  if (/email/.test(af)) {
    assert.match(af, /No email in the brief: wherever this footer shows the email, set `\[REPLACE\] hello@your-domain`/);
    assert.ok(r5has("attarhouse", "footer", { spec: SHOW.attarhouse.spec.replace(/No email in the brief: wherever this footer shows the email[^\n]*?never invent one\. ?/, "") }), "an email with no placeholder is a conflict");
  }
  assert.ok(showsEmail("Phone and email at 20px") && !showsEmail("an email field with a coloured button"));
  // 12. social icons the brief never names are rewritten to its own channels
  const zf = r5block(SHOW["zameen-dha"].spec, "Footer — ");
  assert.doesNotMatch(zf, /social icons|Follow us/);
  if (SHOW["zameen-dha"].dna.footer.recipe.id === "scene-photo-glass-bar") {
    assert.match(zf, /copyright left, own channels right/);
    assert.ok(r5has("zameen-dha", "footer", { spec: SHOW["zameen-dha"].spec.replace("copyright left, own channels right", "copyright left, social icons right") }), "social icons for no accounts is a conflict");
  }
  // 6. samples vs the phone plan's 'Show more' (rating-summary asked by name, no quotes)
  const rs = showcaseRun("attarhouse", 0, { testimonials: "rating-summary" });
  const rt = r5block(rs.spec, "Testimonials — ");
  assert.match(rt, /write 4 believable samples; on phones all 4 show and 'Show more' waits for real ones/);
  assert.match(rt, /no review score: the score, count and source are a labelled placeholder \('Rating to come', with `data-replace`\), never a number/);
  assert.ok(specConflicts(rs.d.direction, rs.d.brief, rs.dna, rs.spec.replace("; on phones all 4 show and 'Show more' waits for real ones", "")).some((c) => c.rule === "sample"), "4 samples then 'Show more' is a conflict");
  // 7. one score rule everywhere: the layout's proof line and the hero's band say what the testimonials say
  const sm = SHOW.smashbros;
  if (sm.dna.layout.sections.some((s) => s.pattern.id === "proof-guest-rating-breakdown")) {
    assert.match(sm.spec, /\*\*No reviews in the brief:\*\* the score, count and sources are a labelled placeholder \('Rating to come', with `data-replace`\), never a number/);
    assert.ok(r5has("smashbros", "sample", { spec: sm.spec.replace(/are a labelled placeholder \('Rating to come', with `data-replace`\), never a number, until the real ones are given\./, "are a labelled sample (`data-replace`) until the real ones are given.") }), "a sample score that may be a number is a conflict");
  }
  if (sm.dna.hero.recipe.id === "peek-over-stat-band") {
    assert.match(r5block(sm.spec, "Hero — "), /\*\*Proof numbers:\*\* the brief gives no reviews or figures: the rating and any count the hero prints is a labelled placeholder/);
    assert.ok(r5has("smashbros", "sample", { spec: sm.spec.replace(/\n- \*\*Proof numbers:\*\*[^\n]*/, "") }), "a hero rating with no rule is a conflict");
  }
  assert.equal(heroProofLine(getHero("peek-over-stat-band"), briefFacts({ product: "burgers, 4.7 on Google from 900 reviews, 38,412 doubles sold" }, "restaurant")), "", "a brief with both needs no line");
  // 4. a changelog with no releases in the brief: labelled sample rows
  const h = SHOW["hisaab-ai"];
  if (h.dna.layout.sections.some((s) => s.pattern.id === "changelog-on-homepage")) {
    assert.match(h.spec, /\*\*Sample content:\*\* the brief names no releases: write four dated sample rows/);
    assert.ok(r5has("hisaab-ai", "sample", { spec: h.spec.replace(/\n {3}\*\*Sample content:\*\* the brief names no releases[^\n]*/, "") }), "a changelog with no rule is a conflict");
  }
  assert.equal(briefFacts({ product: "invoicing app, release notes every Friday" }, "saas").releases, true);
  // 8. the photo table never says "never trim" next to a row with its own fallback
  assert.doesNotMatch(sm.spec, /never trim them/);
  assert.match(sm.spec, /The chosen recipes are built on \d+ of these \([^)]*\): plan for all of them, or give a whole row its own fallback/);
  assert.ok(r5has("smashbros", "imagery", { spec: sm.spec.replace(/: plan for all of them, or give a whole row its own fallback[^\n]*/, ": count them in, never trim them.") }), "never trim beside drawn thumbs is a conflict");
  // 15–16. the stand-in line names every row of the client's own place, work, people or stock, and Commons for named places
  const z = SHOW["zameen-dha"];
  const zl = z.spec.match(/\*\*No photos from the client[^\n]*/)[0];
  for (const r of ownShotRows(z.dna.imagery)) assert.ok(zl.includes(r), `stand-ins name ${r}`);
  for (const r of ["product-grid", "features"]) if (z.dna.imagery.shots.some((s) => s.slot === r)) assert.ok(zl.includes(r), `listings and developments are the agency's own: ${r}`);
  if (q.dna.imagery.shots.some((s) => s.slot === "case-study")) assert.match(q.spec, /\*\*No photos from the client[^\n]*\bcase-study\b/);
  assert.match(zl, /Wikimedia Commons, with author and licence credited/);
  assert.ok(r5has("zameen-dha", "imagery", { spec: z.spec.replace(zl, zl.replace(/\bproduct-grid, /, "")) }), "a stand-in line that skips the listings is a conflict");
  assert.ok(r5has("zameen-dha", "imagery", { spec: z.spec.replace(zl, zl.replace(/Wikimedia Commons/, "a stock site")) }), "no Commons is a conflict");
  // 10. no sepia in the wireframe, the brief's own year (or a placeholder), and the stamp says this brand
  if (z.dna.layout.sections.some((s) => s.pattern.id === "story-heritage-block-thumb-row")) {
    assert.match(z.spec, /'Since 2006' \(the brief's year\)/);
    assert.doesNotMatch(z.spec, /sepia photo|Since 19xx|Since 1961/);
    assert.ok(r5has("zameen-dha", "imagery", { spec: z.spec.replace("[ large photo ]", "[ large sepia photo ]") }), "a sepia wireframe is a conflict");
    assert.ok(r5has("zameen-dha", "copy", { spec: z.spec.replace(/'Since 2006' \(the brief's year\)/, "'Since 19xx'") }), "Since 19xx is a conflict");
  }
  assert.doesNotMatch(SHOW.attarhouse.spec, />Roasted in Lahore|Since 2013/, "the stamp's sample text is the brand's own");
  if (SHOW.attarhouse.dna.imagery.motifs.primary.id === "stamp-seal") assert.match(SHOW.attarhouse.spec, />Attar House • \[REPLACE\] one real fact •</);
  assert.ok(r5has("attarhouse", "copy", { spec: SHOW.attarhouse.spec.replace(/\n## Imagery/, "\nRoasted in Lahore • Since 2013 •\n## Imagery") }), "a year the brief never gave is a conflict");
  // 9. under an accent budget the main button is the accent, and the stand-in shade is far from it
  const comp = r5block(h.spec, "Components");
  if (/\*\*Accent budget/.test(h.spec)) {
    assert.match(comp, /Primary button \(the main action\) is the accent, its one job under the Accent budget; secondary is ghost/);
    assert.ok(r5has("hisaab-ai", "accent", { spec: h.spec.replace(/Primary button \(the main action\) is the accent, its one job under the Accent budget;/, "Primary button is the inverse of the background (white on black),") }), "an inverse primary under the budget is a conflict");
    assert.match(h.spec, /uses ink or a primary step far from the accent \(100–200 or 800–900\)/);
    assert.ok(r5has("hisaab-ai", "accent", { spec: h.spec.replace(/ink or a primary step far from the accent \(100–200 or 800–900\), never a near step that reads as the accent\./, "ink or a primary shade.") }), "any primary shade is a conflict");
  }
  assert.deepEqual(componentLines(getDirection("dev-noir"), undefined, []), getDirection("dev-noir").components, "no budget, no rewrite");
  // 11. the sticky stack never sticks a section that holds links or a button
  const p = SHOW.parhai, stuck = p.spec.match(/Stick only sections[^:]*: here ([^;]+);/)?.[1];
  if (stuck) {
    for (const x of focusableSlots(p.dna)) assert.doesNotMatch(stuck, new RegExp(`\\*\\*${x}\\*\\*`), x);
    const f = [...focusableSlots(p.dna)].find((x) => p.dna.layout.sections.some((s) => s.slot === x && !/^(?:nav|hero|footer|pricing|team|features|testimonials)$/.test(x)));
    if (f) assert.ok(r5has("parhai", "rhythm", { spec: p.spec.replace(`here ${stuck};`, `here ${stuck}, **${f}**;`) }), `sticking ${f} is a conflict`);
  }
  assert.ok(focusableSlots({ ...p.dna, stats: { recipe: getStats("sentence-figures") } }).has("stats"), "footnote links are focusable");
  // 13. a team recipe studied on clinics speaks the agency's language
  const zt = r5block(z.spec, "Team — ");
  if (z.dna.team?.recipe.id === "care-team-by-role") {
    assert.match(zt, /\(Sales by area, Rentals, Files and transfers\)/);
    assert.match(zt, /a 48px 'Book a viewing' button after the last group/);
    assert.doesNotMatch(zt, /Dentists|Hygienists|registration numbers|appointment/);
    assert.ok(r5has("zameen-dha", "team", { spec: z.spec.replace("(Sales by area, Rentals, Files and transfers)", "(Dentists, Hygienists, Front desk)") }), "clinic roles in an agency is a conflict");
  }
  assert.match(localTeam("(Dentists, Hygienists, Front desk)", "health-clinic", {}), /Dentists/, "a clinic keeps its own");
  // 14. the image notes fit the niche and the brief
  assert.doesNotMatch(r5block(q.spec, "Imagery — "), /software: mostly product UI/);
  assert.match(r5block(q.spec, "Imagery — "), /law and advisory firms: mostly type/);
  assert.ok(r5has("qanoon", "imagery", { spec: q.spec.replace(/law and advisory firms: mostly type, at most 3 real photos \(the people, the office, the city\)/, "software: mostly product UI, at most 3 real photos (usually one customer story)") }), "the software note on a law firm is a conflict");
  assert.deepEqual(BUDGETS.professional && [BUDGETS.professional.min, BUDGETS.professional.max], [BUDGETS.software.min, BUDGETS.software.max], "the same numbers: no decision moves");
  const hi = r5block(h.spec, "Imagery — ");
  if (h.dna.hero.recipe.assets === "render") {
    assert.doesNotMatch(hi, /studio shot/);
    assert.match(r5block(h.spec, "Hero — "), /The product's own object, drawn/);
    assert.doesNotMatch(r5block(h.spec, "Hero — "), /mix-blend-mode: multiply/);
    assert.ok(r5has("hisaab-ai", "imagery", { spec: h.spec.replace(/\| hero \| (\d+) \| [^|]*\|/, "| hero | $1 | one product render or studio shot on a plain background |") }), "a studio photo for an app hero is a conflict");
  }
  if (/trimmed because/.test(hi)) {
    assert.match(hi, /trimmed because the direction's look is quiet/, "bold and futuristic is not a quiet brand");
    assert.ok(r5has("hisaab-ai", "imagery", { spec: h.spec.replace("trimmed because the direction's look is quiet", "trimmed because the brand reads quiet") }), "'the brand reads quiet' for a bold brief is a conflict");
  }
});

t("round five, lint: honest stand-in captions are not ', not X'; a footnote list is not three cards", () => {
  for (const c of ["Stand-in photo, not one of our listings.", "Sample review, not a real customer yet.", "Stock photo, not our office in DHA."]) {
    assert.equal(notXCount(`<figure><img src="a.jpg" alt="x"><figcaption>${c}</figcaption></figure>`), 0, c);
    assert.ok(!detectCopyTells(`<main><p>${c}</p></main>`).findings.some((f) => f.id === "not-x-antithesis"), c);
  }
  assert.equal(notXCount(`<p>Smashed, not pressed.</p>`), 1, "a real antithesis still counts");
  const r = (code) => audit(code).issues.map((i) => i.rule);
  assert.ok(!r(`<style>.fnotes{display:grid;grid-template-columns:repeat(3,1fr)}.footnotes{grid-template-columns:repeat(3,1fr)}.sources{grid-template-columns:repeat(3,1fr)}</style>`).includes("three-card-grid"));
  assert.ok(r(`<style>.features{grid-template-columns:repeat(3,1fr)}.benefits{grid-template-columns:repeat(3,1fr)}</style>`).includes("three-card-grid"), "feature cards still flagged");
});

// ---------- headroom: moving spec text behind fetch calls changes no decision ----------
{
  const { snapshot, savedSnapshot, SNAPSHOT_BRIEFS } = await import("./decision-snapshot.mjs");
  t("headroom: decision table, plan and every recipe pick are byte-identical to the snapshot (34 briefs × 3 variants + 14 directions × 5 products)", () => {
    const now = snapshot(), was = savedSnapshot();
    assert.ok(SNAPSHOT_BRIEFS.length >= 30 && now.filter((x) => x.table).length >= 90);
    assert.equal(now.length, was.length, "snapshot entries");
    for (let i = 0; i < now.length; i++) assert.deepEqual(now[i], was[i], `${was[i].brief}${was[i].variant != null ? ` v${was[i].variant}` : ` (${was[i].direction})`}`);
  });
  t("headroom: what the spec names instead of printing is one call away (motion never-do, copy tells, type rules, moment and pattern detail)", () => {
    const { d, dna, spec } = SHOW["hisaab-ai"];
    const ids = JSON.parse(spec.match(/call `get_motion_recipes` with `ids: (\[[^\]]*\])`/)[1]);
    const doc = motionRecipesDoc(ids);
    for (const x of library().motion.aiSlop.slice(0, 8)) assert.ok(doc.includes(x), `get_motion_recipes carries: ${x.slice(0, 40)}`);
    for (const m of dna.motion.moments) for (const k of ["mobile", "reducedMotion", "avoidWhen"]) assert.ok(doc.includes(m.moment[k]), `${m.moment.id}.${k} comes with its code`);
    for (const p of dna.motion.patterns) if (p.reducedMotion) assert.ok(doc.includes(p.reducedMotion), `${p.id}: reduced motion comes with its code`);
    assert.match(spec, /get_copy_guide` with this brief's `product` and `vibe`/);
    const guide = copyBlock(dna.copy, { niche: dna.niche, headlineRule: dna.typography?.system?.type.headlineCopy });
    const L = library().copy;
    for (const tell of L.tells.filter((x) => L.composite.tells.includes(x.id))) {
      assert.ok(spec.includes(tell.name), `the spec names ${tell.id}`);
      assert.ok(guide.includes(tell.fix), `get_copy_guide gives ${tell.id}'s fix`);
    }
    assert.match(spec, /`get_typography` with this brief's `product`, `vibe` and `directionId: "[a-z-]+"` lists them/);
    for (const p of library().typeRules.principles.slice(0, 6)) assert.ok(typographyReport(dna.typography, dna.niche).includes(p), `get_typography gives: ${p.slice(0, 40)}`);
    assert.ok(spec.includes(`**Headline copy:** ${dna.typography.system.type.headlineCopy}`), "the headline rule is printed once, in the Type system");
    assert.equal(spec.split(dna.typography.system.type.headlineCopy).length - 1, 1, "and not again in Copy");
  });
}

{
  const { VERSION } = await import("../dist/server.js");
  t("version: the server, both CLIs and the npm package agree", () => {
    const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
    assert.equal(VERSION, pkg, "the MCP server reports package.json's version");
    for (const cli of ["../dist/cli.js", "../skills/tastekit-design/engine/cli.js"]) {
      const r = spawnSync(process.execPath, [new URL(cli, import.meta.url).pathname, "--version"], { encoding: "utf8" });
      assert.equal(r.stdout.trim(), pkg, `${cli} --version`);
    }
  });
}

{
  const uc = await import("../dist/lib/update-check.js");
  assert.equal(uc.isNewer("0.4.0", "0.3.0"), true);
  assert.equal(uc.isNewer("0.3.10", "0.3.9"), true, "numeric, not string, compare");
  assert.equal(uc.isNewer("1.0.0", "0.9.9"), true);
  assert.equal(uc.isNewer("0.3.0", "0.3.0"), false);
  assert.equal(uc.isNewer("0.2.0", "0.3.0"), false);
  assert.equal(uc.isNewer("0.4.0-beta.1", "0.3.0"), false, "pre-releases never nag");
  for (const k of ["TASTEKIT_NO_UPDATE_CHECK", "VERCEL", "CI"]) assert.equal(uc.updateCheckDisabled({ [k]: "1" }), true, `${k} turns it off`);
  assert.equal(uc.updateCheckDisabled({}), false);
  assert.match(uc.updateMessage("0.4.0", "0.3.0"), /TasteKit 0\.4\.0 is available.*this is 0\.3\.0.*npx -y tastekit-mcp@latest/);
  // the check itself, with the registry stubbed (env may disable it, e.g. in CI)
  const saved = { ...process.env };
  delete process.env.CI; delete process.env.VERCEL; delete process.env.TASTEKIT_NO_UPDATE_CHECK;
  try {
    await uc.startUpdateCheck("0.3.0", async () => "0.4.0");
    assert.match(uc.takeUpdateNotice() ?? "", /0\.4\.0/, "the notice is ready after the check");
    assert.equal(uc.takeUpdateNotice(), null, "and given once");
    await uc.startUpdateCheck("0.3.0", async () => "9.9.9");
    assert.equal(uc.takeUpdateNotice(), null, "one check per process");
  } finally {
    Object.assign(process.env, saved);
  }
  t("update notice: a newer release is said once, never blocks, off when hosted or opted out", () => {});
}

{
  const { briefActions } = await import("../dist/lib/decide.js");
  const { pageAction } = await import("../dist/lib/wording.js");
  const { GOOGLE_ALTERNATIVE, GOOGLE_ONLY } = await import("../dist/data/font-alternatives.js");
  const { getFont } = await import("../dist/lib/library-core.js");
  t("round 6: the goal is the action the brief names; no offer the brief doesn't make", () => {
    assert.deepEqual(briefActions("home bakery in Karachi, custom cake orders on WhatsApp"), ["Order a custom cake on WhatsApp"]);
    assert.deepEqual(briefActions("Smash Bros burgers: order on WhatsApp or book a table"), ["Order on WhatsApp", "book a table"]);
    assert.deepEqual(briefActions("website for my bakery in Lahore"), []);
    const gym = decide("website for my gym in Lahore").brief.goal, law = decide("website for a law firm in Karachi").brief.goal;
    assert.ok(!/free/i.test(gym) && !/free/i.test(law), `invented offer: ${gym} / ${law}`);
    assert.match(decide("website for my gym, first class free").brief.goal, /free/i, "an offer the brief makes is kept");
    assert.equal(decide("simple invoicing app for freelancers").brief.goal, "Sign up");
    const inv = decide("simple invoicing app for freelancers");
    assert.ok(!/\*\*Stated price:\*\*/.test(buildSpec(inv.direction, inv.brief, composeDNA(inv.brief, inv.direction))), "a stated price from an invented goal");
  });
  t("round 6: a bakery is a counter shop, not a dining room", () => {
    const b = decide("website for my bakery in Lahore");
    assert.equal(b.brief.goal, "Order ahead or visit the shop");
    assert.equal(pageAction("restaurant", b.brief), "Order ahead");
    assert.equal(pageAction("restaurant", decide("home bakery in Karachi, custom cake orders on WhatsApp").brief), "Order on WhatsApp");
    assert.equal(pageAction("restaurant", decide("Smash Bros burgers: order on WhatsApp or book a table").brief), "Reserve a table", "a real restaurant keeps its table");
    for (let v = 0; v < 3; v++) {
      const x = decide("website for my bakery in Lahore", {}, v);
      const spec = buildSpec(x.direction, x.brief, composeDNA(x.brief, x.direction));
      assert.ok(!/\(`private-hire-enquiry`|\(`table-reservation`|Reserve a table/.test(spec), `bakery got a dining room (variant ${v})`);
    }
  });
  t("round 6: every Fontshare family has a Google alternative in the library; 'Google Fonts only' means none", () => {
    const fontshare = library().fonts.filter((f) => f.source === "fontshare").map((f) => f.family);
    for (const f of fontshare) {
      assert.ok(GOOGLE_ALTERNATIVE[f], `no Google alternative for ${f}`);
      assert.equal(getFont(GOOGLE_ALTERNATIVE[f])?.source, "google", `${f} → ${GOOGLE_ALTERNATIVE[f]} is not a Google font in the library`);
    }
    assert.ok(GOOGLE_ONLY.test("Next.js with next/font/google") && GOOGLE_ONLY.test("Google Fonts only") && !GOOGLE_ONLY.test("a google-style search page"));
    for (let v = 0; v < 6; v++) {
      const ty = composeDNA({ product: `invoicing app for freelancers, Google Fonts only`, brand: `Ledger${v}`, vibe: "clean, modern, friendly" }).typography;
      for (const f of [ty.display, ty.body, ty.accent].filter(Boolean)) assert.equal(getFont(f.family)?.source, "google", `${f.family} is not on Google Fonts`);
      assert.equal(ty.googleSwap, undefined);
    }
    let swap = false;
    for (const q of ["simple invoicing app for freelancers", "physiotherapy clinic in Lahore", "a design studio in Karachi"]) for (let v = 0; v < 8 && !swap; v++) {
      const x = decide(q, {}, v);
      const dna = composeDNA(x.brief, x.direction);
      if (!dna.typography.googleSwap) continue;
      swap = true;
      assert.match(dna.typography.googleSwap.link, /fonts\.googleapis\.com/);
      assert.match(buildSpec(x.direction, x.brief, dna), /\*\*Google Fonts only\?\*\* .*→ \*\*/);
    }
    assert.ok(swap, "no Fontshare pick in 24 tries to test the swap line on");
  });
}

t("0.4.1 the client's answers count: photo links, attributed quotes, a real phone, email and handle; no page-sized gaps", () => {
  // the round-2 fact sheets: photos as links under a "Photos." line, quotes with a dash and a name
  const facts = (content) => briefFacts({ product: "Physiotherapy clinic in Karachi", content }, "health-clinic");
  const sheet = 'What patients said: "After my knee replacement I couldn\'t climb stairs. Six weeks and I\'m back." — Mrs. Rizvi, Clifton. Photos. Ours, use as they are: A session: https://images.unsplash.com/photo-1519823551278-64ac92734fb1 Book: WhatsApp +92 333 7120 445, or call 021 3584 1190. Email: hello@harkat.example. Instagram: @harkatphysio';
  const f = facts(sheet);
  assert.ok(f.ownPhotos && f.photos && f.quotes, JSON.stringify(f));
  assert.ok(facts("Photos: https://drive.google.com/drive/folders/abc").ownPhotos, "a shared folder");
  assert.ok(facts("hero shot https://example.com/img/front.jpg").ownPhotos, "an image file");
  assert.ok(!facts("Expenses come from photos of receipts. Photos and screenshots: none yet.").ownPhotos, "photos as a feature, and 'none yet'");
  assert.ok(!facts("No photos yet, see https://images.unsplash.com/photo-1 for the mood").ownPhotos, "a mood link is not the client's photos when they say none");
  assert.ok(facts('"Best cake in Gulberg, every single birthday." — Hira').quotes);
  const qs = clientQuestions({ product: "Physiotherapy clinic in Karachi", content: sheet, brand: "Harkat" }, ["hero", "testimonials", "team", "contact-booking", "footer"], "health-clinic");
  assert.ok(!qs.some((q) => q.key === "photos" || q.key === "reviews"), JSON.stringify(qs.map((q) => q.key)));
  // the footer reads real contacts from the answers, and only real ones: "reminders go by email" is not an address
  const foot = "Phone and email in large type, with 3 social icons.";
  const out = (content) => localFooter(foot, "health-clinic", { product: "physio clinic", content });
  assert.doesNotMatch(out(sheet), /No phone|No email|No social/);
  assert.match(out("Payment reminders go by email and WhatsApp."), /No phone[\s\S]*No social/);
  assert.match(localFooter("Email in large type.", "saas", { product: "invoicing app", content: "Payment reminders go by email." }), /No email/);
  assert.match(out("Email: consult@rsadvocates.example"), /No social/, "the @ of an email address is not a handle");
  // recipes built on content the client hasn't given are left out: a founder's letter, press covers, awards, a score
  const none = briefFacts({ product: "bakery in Lahore" }, "bakery");
  for (const id of ["proof-tearsheet-cover-row", "proof-press-pull-quotes-logos", "proof-awards-ledger-year-issuer", "proof-guest-rating-breakdown"]) assert.ok(patternExcluded(id, none), id);
  assert.equal(patternExcluded("proof-tearsheet-cover-row", briefFacts({ product: "bakery in Lahore, featured in Dawn and Vogue" }, "bakery")), undefined);
  assert.equal(excludedBy(getTeam("founder-letter").excludeWhen, none), "no-founder-words");
  assert.equal(excludedBy(getTeam("founder-letter").excludeWhen, briefFacts({ product: "bakery", content: "A note from the founder, in her own words: I started baking in 2011." }, "bakery")), undefined);
  // what the client says it doesn't have is left out, not sampled, and not asked for again
  const law = { product: "Family and property law firm in Islamabad", content: "Testimonials: none, the Bar Council's rules discourage them, and the clients' matters are private. Partners: Barrister Ayesha Rehman (family law)." };
  const lawDna = composeDNA(law, getDirection("monochrome-ink"), 0);
  assert.ok(!lawDna.layout.sections.some((x) => x.slot === "testimonials" || x.slot === "case-study"), lawDna.layout.sections.map((x) => x.slot).join(" "));
  assert.deepEqual(lawDna.layout.leftOut?.filter((l) => ["testimonials", "case-study"].includes(l.slot)).map((l) => l.slot), ["testimonials", "case-study"]);
  assert.ok(!clientQuestions(law, ["testimonials", "team"], "law-consulting").some((q) => q.key === "reviews" || q.key === "team"));
  assert.equal(teamSize('"The walima cake fed 200 people and nobody left a slice." — Usman'), undefined, "a quote is not the team");
  assert.equal(teamSize("3 coached sessions a week (6 people max)"), undefined, "a class size is not the team");
  assert.equal(teamSize("a team of 14"), 14);
  const app = briefFacts({ product: "invoicing app", content: "In public beta. No customer logos or reviews yet." }, "saas");
  assert.ok(app.noLogos && !app.reviews && !app.quotes);
  assert.equal(patternExcluded("proof-partner-count-logo-grid", app), "no-logos");
  assert.equal(patternExcluded("proof-logo-strip", briefFacts({ product: "invoicing app" }, "saas")), undefined, "logos are ruled out only when the client says none");
  // the spec splits the section code into calls the tool answers; the CLI takes them all at once
  const d = decide("Strength and conditioning gym in Karachi with monthly memberships");
  const spec = designAnswer(d, 0, "Strength and conditioning gym in Karachi with monthly memberships");
  const line = spec.match(/\*\*Section code[^\n]*/)?.[0] ?? "";
  for (const call of line.match(/ids: "([^"]+)"/g) ?? []) assert.ok(call.split(",").length <= 4, call);
  assert.match(line, /engine, all at once: `code [a-z0-9-]+(?:,[a-z0-9-]+)*`/);
});

t("0.4 ask first: the answer opens with the facts the page needs and the brief lacks, at most six, and drops each once given", () => {
  const ask = (q, given = {}, v = 0) => { const d = decide(q, given, v); return clientQuestions(d.brief, composeDNA(d.brief, d.direction, v).layout.sections.map((s) => s.slot), d.niche?.id, q).map((x) => x.key); };
  const bare = ask("website for my bakery in Lahore");
  for (const k of ["name", "photos", "prices", "contact", "place"]) assert.ok(bare.includes(k), `bakery: no ${k} question (${bare})`);
  assert.ok(bare.length <= 6);
  assert.ok(!ask("Neighbourhood bakery in Lahore that takes custom cake orders on WhatsApp").includes("contact"), "WhatsApp is a channel already");
  const full = ask("website for my bakery in Lahore", { brand: "Atta & Co", content: "We have our own photos on Instagram. Menu: chocolate cake Rs 1,800 per kg, brownies Rs 250. WhatsApp +92 300 1234567. Address: 12 Main Boulevard, Gulberg, open daily 9am to 10pm. Reviews: 4.8 on Google from 300 reviews." });
  assert.deepEqual(full, [], `answered brief still asks ${full}`);
  const app = decide("Invoicing and expense app for small creative agencies");
  const appQs = clientQuestions(app.brief, composeDNA(app.brief, app.direction).layout.sections.map((s) => s.slot), app.niche?.id, app.brief.product);
  assert.match(appQs.find((q) => q.key === "photos")?.ask ?? "", /screenshots/, "software is asked for screenshots, not photos");
  assert.match(appQs.find((q) => q.key === "contact")?.ask ?? "", /sign-up link/);
  assert.ok(!ask("Family and property law firm in Islamabad, book a consultation online").includes("work"), "a law firm's cases are confidential");
  // the name: asked unless the brief already says it
  for (const q of ["Attar House, hand-blended attar from Lahore", "website for Chai Khana, a coffee shop", "a salon called Noor in DHA"]) assert.ok(namesTheBusiness(q), q);
  for (const q of ["website for my bakery in Lahore", "Neighbourhood bakery in Lahore", "Lahore, a bakery", "gym for Karachi"]) assert.ok(!namesTheBusiness(q), q);
  // the block, and the whole answer: questions first, then the table and spec as before
  assert.equal(questionsBlock([]), "");
  const answer = designAnswer(decide("website for my bakery in Lahore"), 0, "website for my bakery in Lahore");
  assert.match(answer, /^## Ask the client first\n[\s\S]*ONE message[\s\S]*\n1\. [\s\S]*## What TasteKit decided/);
});

{
  const { sectionCode, sectionCodeIds } = await import("../dist/lib/section-code.js");
  const { CODE_CATALOGS, hasLabCode, sectionCodeLine } = await import("../dist/lib/section-code-ids.js");
  t("0.4 section code: every section recipe has the lab's desktop and phone code, and the spec names the calls", () => {
    const have = sectionCodeIds();
    for (const [catalog, list] of Object.entries(CODE_CATALOGS)) {
      assert.deepEqual([...(have[catalog] ?? [])].sort(), list.map((r) => r.id).sort(), `${catalog}: library/renders.json is stale (npm run build)`);
    }
    const one = sectionCode("wordmark-subject-front");
    assert.match(one, /\*\*How to use this code\.\*\*[\s\S]*Keep[\s\S]*Swap[\s\S]*Rebuild/);
    assert.match(one, /## Shared lab CSS \(hero\)[\s\S]*\.stage \{[\s\S]*## `wordmark-subject-front` \(hero\): desktop[\s\S]*<style>[\s\S]*class="stage s1"[\s\S]*### `wordmark-subject-front`: phone, 375px/);
    const many = sectionCode("a-b-c, wordmark-subject-front,visit-block,bottom-tab-bar,visit-quote-band,strip-filmstrip-captions");
    assert.match(many, /No code for: `a-b-c`/);
    assert.match(many, /answers 4 ids at a time\. Still to fetch: `get_section_code\(\{ ids: "strip-filmstrip-captions" \}\)`/);
    assert.equal((many.match(/: desktop, 1440×900 stage/g) ?? []).length, 4);
    // the CLI answers every id in one go
    const all = sectionCode("wordmark-subject-front,visit-block,bottom-tab-bar,visit-quote-band,strip-filmstrip-captions", Infinity);
    assert.equal((all.match(/: desktop, 1440×900 stage/g) ?? []).length, 5);
    assert.doesNotMatch(all, /Still to fetch/);
    assert.match(sectionCode(), /# Section code \(274 recipes\)[\s\S]*\*\*hero\*\* \(29\)/);
    assert.ok(hasLabCode("visit-block") && !hasLabCode("menu-dotted-leader") && !hasLabCode(undefined));
    assert.match(sectionCodeLine(["bottom-tab-bar", "menu-dotted-leader", "a", "visit-block", "x", "wordmark-subject-front", "visit-quote-band", "strip-filmstrip-captions"]), /2 calls of up to four ids: `get_section_code\(\{ ids: "bottom-tab-bar,visit-block,wordmark-subject-front,visit-quote-band" \}\)`, `get_section_code\(\{ ids: "strip-filmstrip-captions" \}\)` \(engine, all at once: `code bottom-tab-bar,visit-block,wordmark-subject-front,visit-quote-band,strip-filmstrip-captions`\)/);
    assert.equal(sectionCodeLine(["menu-dotted-leader"]), "");
    const x = decide("website for my bakery in Lahore");
    assert.match(buildSpec(x.direction, x.brief, composeDNA(x.brief, x.direction)), /\*\*Section code \(build from it\)\.\*\*[\s\S]*get_section_code\(\{ ids: "bottom-tab-bar,/);
  });
}

{
  const { inventedFacts } = await import("../dist/lib/facts-check.js");
  const { PAGE_CHECK_JS, checkPage, formatCheck } = await import("../dist/lib/page-check.js");
  t("0.4 facts check: numbers the brief never gave are flagged; honest placeholders and given facts are not", () => {
    const page = `<html><head><title>x 2026</title><style>.a{width:100%}</style></head><body>
<h1>Lahore's favourite bakery since 1998</h1><p>Trusted by 12,000+ happy customers · 4.9 ★ on Google · ★★★★★</p>
<p>Chocolate cake Rs 1,800 per kg. Call +92 300 1234567. 30% off this Eid.</p>
<p data-replace>Rated 4.8 by 300 reviews</p><!-- [REPLACE] real count --><span>500+ orders</span>
<p>Rs 2,500 tiered cake, 4 steps, open 9am to 10pm, 2,500 m above sea level, © 2026. Call 042 0000 0000.</p></body></html>`;
    const made = inventedFacts(page, "Bakery in Lahore. Tiered cake Rs 2,500. Open 9am to 10pm.").map((m) => `${m.kind}:${m.text}`);
    assert.deepEqual(made, ["since:since 1998", "rating:4.9 ★", "rating:★★★★★", "count:12,000+", "percent:30%", "price:Rs 1,800 per kg", "phone:+92 300 1234567"]);
    assert.deepEqual(inventedFacts(page, "since 1998, 12,000 customers, 4.9 on Google, rated 5 stars, Rs 1,800 per kg, +92 300 1234567, 30% Eid offer, Rs 2,500"), []);
    const a = audit(page, undefined, undefined, "Bakery in Lahore");
    assert.ok(a.issues.some((i) => i.rule === "invented-figure" && i.severity === "error"));
    assert.ok(!audit(page).issues.some((i) => i.rule === "invented-figure"), "no brief, no facts check");
  });
  let chromium;
  try { chromium = (await import("node:module")).createRequire(import.meta.url)("playwright").chromium; } catch { /* no browser here */ }
  if (chromium) {
    const dir = (await import("node:fs")).mkdtempSync((await import("node:path")).join((await import("node:os")).tmpdir(), "tk-check-"));
    const file = (await import("node:path")).join(dir, "page.html");
    (await import("node:fs")).writeFileSync(file, `<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>body{margin:0;font:16px sans-serif} .wide{width:700px;height:40px;background:#ddd} .clip{overflow:clip;width:300px} .clip div{width:600px;height:30px;background:#eee} h1{font-size:48px}</style></head><body>
<h1>[REPLACE: bakery name]</h1><div class="wide">too wide for a phone</div><div class="clip"><div>cut by its parent</div></div><p>Small label [REPLACE: hours]</p><img src="missing.png" alt=""></body></html>`);
    const results = await checkPage(file, [320, 1440]);
    const at = (w, k) => results.filter((r) => r.width === w && r.kind === k).length;
    t("0.4 page check: sideways scroll, boxes off screen, [REPLACE] in display type and broken images, at each width", () => {
      assert.ok(at(320, "sideways-scroll") === 1 && at(1440, "sideways-scroll") === 0, JSON.stringify(results));
      assert.ok(at(320, "off-screen") >= 1);
      assert.equal(at(320, "replace-in-display"), 1, "the small label is fine, the headline is not");
      assert.equal(at(320, "broken-image"), 1);
      assert.match(formatCheck(file, results, [320, 1440]), /finding\(s\) at 320, 1440px[\s\S]*\*\*sideways-scroll\*\*/);
      assert.match(formatCheck(file, [], [320]), /Nothing found at 320px/);
      assert.match(PAGE_CHECK_JS, /^\(\(\) => \{[\s\S]*\}\)\(\)$/);
    });
  } else console.log("  (page check skipped: Playwright isn't installed here)");
}

console.log(`✔ unit: ${n} regression groups passed`);
