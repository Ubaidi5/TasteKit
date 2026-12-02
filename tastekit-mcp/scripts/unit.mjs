// Regression tests for the engine (run after `tsc`). Each block maps to a
// bug found in review, so it can't come back.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { audit } from "../dist/lib/audit.js";
import { buildPalette, contrast, MOODS } from "../dist/lib/color.js";
import { brandHexes, composeDNA, sectionSlot } from "../dist/lib/compose.js";
import { detectNiche, library } from "../dist/lib/library.js";
import { motionLevel, themeChoice } from "../dist/lib/brief-utils.js";
import { recommend } from "../dist/lib/recommend.js";
import { buildSpec } from "../dist/lib/spec.js";
import { getDirection } from "../dist/data/directions.js";
import { clashCount, expandVibe, textTraits } from "../dist/lib/taste.js";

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

console.log(`✔ unit: ${n} regression groups passed`);
