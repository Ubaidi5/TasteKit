// Builds ../playground/: the Brief Playground, where anyone types a one-line brief and sees what the engine decides,
// live in the browser. Only src/lib/library.ts touches the filesystem; the bundles swap it for src/browser/library.ts,
// which re-exports the same core and is seeded with fetched JSON. Everything else is the engine's own code.
//   engine.js          decide → composeDNA → every section picker, from src/browser/entry.ts (the page's plan)
//   library.json       the library as library() loads it in node, minus what that path never reads
//   spec.js            + library-full.json: the whole decide_design answer (decision table + build spec), loaded
//                      only when the visitor asks to see or copy it
//   index.html         the page, in the site's shared shell (scripts/playground-page.mjs, scripts/shell.mjs)
//   app.js             the page's script (scripts/playground-app.js): runs the brief, draws the answer
//   backgrounds.js     every background recipe's HTML, CSS and JS with the shared runtime (scripts/bg-demo.mjs),
//                      loaded when the answer is drawn, to run the picked background live behind the type card
// Run after `tsc` (it reads dist/lib/library.js). scripts/unit.mjs checks both bundles answer exactly as node does.
import { build } from "esbuild";
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import { playgroundPage } from "./playground-page.mjs";
import { BG_BASE, BG_DOC_SRC, BG_RUNTIME, DEMO_MEDIA, DEMO_PARTS } from "./bg-demo.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = join(HERE, "..");
const OUT = join(PKG, "../playground");
mkdirSync(OUT, { recursive: true });

// 1. The bundles. Every `lib/library.js` import becomes the browser one (no filesystem; seeded with fetched JSON).
//    engine.js decides: the section catalogs ship without the prose only the spec prints (wireframes, layer notes,
//    a11y notes, the phone plan's detail), which no picker reads; scripts/unit.mjs proves the plan is unchanged.
//    spec.js prints the whole decide_design answer, so it keeps every word. The page loads it only when asked.
const browserLibrary = join(PKG, "src/browser/library.ts");
const swapLibrary = {
  name: "browser-library",
  setup(b) {
    b.onResolve({ filter: /(^|\/)library\.js$/ }, (args) => (/[\\/]src[\\/](lib|data)[\\/]/.test(args.importer) ? { path: browserLibrary } : undefined));
    b.onResolve({ filter: /^node:/ }, (args) => ({ errors: [{ text: `${args.path} reached the browser bundle from ${args.importer}` }] }));
  },
};
const PROSE = ["wireframe", "a11y", "studiedFrom", "layers", "colour", "avoidWhen", "head", "grid", "item", "plan", "step", "figure", "quote", "people", "honesty", "answers", "body", "states", "fields", "links", "closingBand", "legal", "brand", "extras", "image", "satellites", "cta", "bar", "linkStyle", "opens", "action"];
const PHONE_KEEP = new Set(["layout", "order", "height", "menu", "bar"]);
/** catalog file → the exported array whose recipes lose their prose (summary stays where a picker reads it) */
const STRIP = {
  "contact.ts": ["CONTACT_RECIPES", ["summary", "motion", "type"]], "faq.ts": ["FAQ_RECIPES", ["summary", "motion", "type"]],
  "features.ts": ["FEATURES", ["summary", "motion", "type"]], "footers.ts": ["FOOTERS", ["summary", "motion", "type"]],
  "heroes.ts": ["HEROES", ["motion"]], "nav.ts": ["NAV_RECIPES", ["summary", "motion", "type"]],
  "pricing.ts": ["PRICING_RECIPES", ["summary", "motion", "type"]], "process.ts": ["PROCESS_RECIPES", ["summary", "motion", "type"]],
  "stats.ts": ["STATS_RECIPES", ["summary", "motion", "type"]], "team.ts": ["TEAM_RECIPES", ["summary", "motion", "type"]],
  "testimonials.ts": ["TESTIMONIALS", ["summary", "motion", "type"]], "work.ts": ["WORK_RECIPES", ["summary", "motion", "type"]],
  "moments.ts": ["MOMENTS", ["html", "css", "js", "knobs", "reducedMotion", "mobile", "avoidWhen"]], "motifs.ts": ["MOTIFS", ["html", "css", "placeholderFill", "slop"]],
  "motion.ts": ["MOTION", ["html", "css", "js", "notes"]],
  "backgrounds.ts": ["BG_RECIPES", ["html", "css", "js", "checks", "contrast", "perf", "reduced", "donts", "seenOn", "fits", "wrong", "tokens", "summary", "cost"]],
};
// nav's top-level `bar` is prose; its phone plan's `bar` is the one line the page shows.
const ts = (await import("typescript")).default;
const stripProse = {
  name: "strip-prose",
  setup(b) {
    b.onLoad({ filter: /[\\/]src[\\/]data[\\/][a-z-]+\.ts$/ }, (args) => {
      const file = args.path.split(/[\\/]/).pop();
      const rule = STRIP[file];
      if (!rule) return undefined;
      const [arrayName, extra] = rule;
      const drop = new Set([...(file === "moments.ts" || file === "motifs.ts" || file === "motion.ts" ? [] : PROSE), ...extra]);
      const src = ts.createSourceFile(file, readFileSync(args.path, "utf8"), ts.ScriptTarget.Latest, true);
      const name = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : undefined);
      const recipe = (ctx) => (node) => ts.visitEachChild(node, (p) => {
        if (!ts.isPropertyAssignment(p) && !ts.isShorthandPropertyAssignment(p)) return p;
        const k = name(p);
        if (drop.has(k)) return undefined;
        if (k === "mobile" && ts.isPropertyAssignment(p) && ts.isObjectLiteralExpression(p.initializer))
          return ts.factory.updatePropertyAssignment(p, p.name, ts.visitEachChild(p.initializer, (q) => (PHONE_KEEP.has(name(q)) ? q : undefined), ctx));
        return p;
      }, ctx);
      let hits = 0;
      const out = ts.transform(src, [(ctx) => (root) => ts.visitEachChild(root, (st) => {
        if (!ts.isVariableStatement(st)) return st;
        const decl = st.declarationList.declarations.find((d) => ts.isIdentifier(d.name) && d.name.text === arrayName);
        if (!decl || !decl.initializer || !ts.isArrayLiteralExpression(decl.initializer)) return st;
        hits++;
        return ts.visitEachChild(st, (n) => ts.visitNode(n, function deep(x) {
          if (x === decl.initializer) return ts.visitEachChild(x, (el) => (ts.isObjectLiteralExpression(el) ? recipe(ctx)(el) : el), ctx);
          return ts.visitEachChild(x, deep, ctx);
        }), ctx);
      }, ctx)]);
      if (hits !== 1) throw new Error(`strip-prose: ${arrayName} not found in ${file}`);
      return { contents: ts.createPrinter().printFile(out.transformed[0]), loader: "ts" };
    });
  },
};
const bundle = (entry, outfile, plugins) => build({
  entryPoints: [join(PKG, entry)], bundle: true, format: "esm", platform: "browser", target: ["es2020", "chrome100", "safari15", "firefox100"],
  minify: true, legalComments: "none", metafile: true, outfile: join(OUT, outfile), plugins, logLevel: "warning",
});
const engine = await bundle("src/browser/entry.ts", "engine.js", [swapLibrary, stripProse]);
await bundle("src/browser/spec.ts", "spec.js", [swapLibrary]);

// 2. The library, as node loads it, without what neither path reads (reference-site notes, research sources,
//    tool lists, findings). engine.js gets it without the text only the spec prints, too: the motion patterns' code,
//    the niches' clichés and each visual style's recipe.
const { library } = await import(pathToFileURL(join(PKG, "dist/lib/library.js")).href);
const lib = structuredClone(library());
for (const n of lib.niches) {
  n.references = n.references.map((r) => ({ name: r.name, ...(r.palette ? { palette: r.palette } : {}) }));
  delete n.sources;
  n.typography.observed = [];
  n.typography.trends = [];
}
lib.motion.tools = { libraries: [], native: [], decisions: [], findings: [] };
lib.motion.findings = [];
lib.calibration.findings = [];
lib.systems.findings = [];
writeFileSync(join(OUT, "library-full.json"), JSON.stringify(lib));
for (const p of lib.motion.patterns) for (const k of ["html", "css", "js", "fallback", "perf", "reducedMotion"]) p[k] = "";
lib.motion.measured = {};
for (const n of lib.niches) n.cliches = [];
// a style is matched by its keywords and triggers; its recipe, colour notes and references are spec text
for (const st of lib.styles) for (const k of ["recipe", "color", "references", "sloppyVersion", "accessibility", "performance", "browserSupport", "typography", "components", "motion", "intensity", "summary", "era"]) delete st[k];
writeFileSync(join(OUT, "library.json"), JSON.stringify(lib));

// 3. The backgrounds, live: the recipes' own code (engine.js ships without it), loaded after the answer is drawn.
writeFileSync(join(OUT, "backgrounds.js"), `// The background recipes as live demos for the Brief Playground (built by scripts/build-playground.mjs).
export const BASE = ${JSON.stringify(BG_BASE.css)};
export const RUNTIME = ${JSON.stringify(BG_RUNTIME)};
export const PARTS = ${JSON.stringify(DEMO_PARTS)};
export const CREDITS = ${JSON.stringify(Object.fromEntries(Object.entries(DEMO_MEDIA).map(([k, v]) => [k, v.credit])))};
${BG_DOC_SRC}
export const doc = (id, vars, o) => bgDoc(PARTS[id], BASE, RUNTIME, vars, o);
`);

// 4. The page.
const size = (f) => {
  const buf = readFileSync(join(OUT, f));
  return { raw: statSync(join(OUT, f)).size, gzip: gzipSync(buf, { level: 9 }).length };
};
const sizes = { engine: size("engine.js"), library: size("library.json"), spec: size("spec.js"), full: size("library-full.json"), bg: size("backgrounds.js") };
const { version } = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8"));
writeFileSync(join(OUT, "index.html"), playgroundPage({ sizes, niches: lib.niches.length, version }));
copyFileSync(join(HERE, "playground-app.js"), join(OUT, "app.js"));

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
const line = (f, s) => `${f} ${kb(s.raw)} (${kb(s.gzip)} gzip)`;
console.error(`playground: ${line("engine.js", sizes.engine)} + ${line("library.json", sizes.library)}; on demand ${line("spec.js", sizes.spec)} + ${line("library-full.json", sizes.full)}; after the answer ${line("backgrounds.js", sizes.bg)} → ${join(OUT, "index.html")}`);
