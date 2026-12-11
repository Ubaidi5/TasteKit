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
import { PHONE_KEEP, STRIP } from "./playground-strip.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = join(HERE, "..");
const OUT = join(PKG, "../playground");
mkdirSync(OUT, { recursive: true });

// 1. The bundles. Every `lib/library.js` import becomes the browser one (no filesystem; seeded with fetched JSON).
//    engine.js decides: the data arrays ship without the fields only the spec prints (wireframes, layer notes, a11y
//    notes, the phone plan's detail, the motion stories' staging and prompts, the directions' own fonts and prose),
//    which no picker reads; scripts/unit.mjs tracks every read over many briefs and proves the plan is unchanged.
//    spec.js prints the whole decide_design answer, so it keeps every word. The page loads it only when asked.
const browserLibrary = join(PKG, "src/browser/library.ts");
const swapLibrary = {
  name: "browser-library",
  setup(b) {
    b.onResolve({ filter: /(^|\/)library\.js$/ }, (args) => (/[\\/]src[\\/](lib|data)[\\/]/.test(args.importer) ? { path: browserLibrary } : undefined));
    b.onResolve({ filter: /^node:/ }, (args) => ({ errors: [{ text: `${args.path} reached the browser bundle from ${args.importer}` }] }));
  },
};
// What each data array loses, and why no picker misses it: scripts/playground-strip.mjs.
const ts = (await import("typescript")).default;
const stripProse = {
  name: "strip-prose",
  setup(b) {
    b.onLoad({ filter: /[\\/]src[\\/]data[\\/][a-z-]+\.ts$/ }, (args) => {
      const file = args.path.split(/[\\/]/).pop();
      const arrays = STRIP[file];
      if (!arrays) return undefined;
      const src = ts.createSourceFile(file, readFileSync(args.path, "utf8"), ts.ScriptTarget.Latest, true);
      const name = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : undefined);
      // one element (an object literal): drop the listed paths, recurse into objects a dropped path reaches into,
      // and keep only PHONE_KEEP of a catalog recipe's phone plan
      const prune = (ctx, rule, prefix) => (node) => ts.visitEachChild(node, (p) => {
        if (!ts.isPropertyAssignment(p) && !ts.isShorthandPropertyAssignment(p)) return p;
        const path = prefix + name(p);
        if (rule.drop.includes(path)) return undefined;
        if (!ts.isPropertyAssignment(p) || !ts.isObjectLiteralExpression(p.initializer)) return p;
        if (rule.phone && path === "mobile") return ts.factory.updatePropertyAssignment(p, p.name, ts.visitEachChild(p.initializer, (q) => (PHONE_KEEP.includes(name(q)) ? q : undefined), ctx));
        if (rule.drop.some((d) => d.startsWith(path + "."))) return ts.factory.updatePropertyAssignment(p, p.name, prune(ctx, rule, path + ".")(p.initializer));
        return p;
      }, ctx);
      const hits = new Set();
      const out = ts.transform(src, [(ctx) => (root) => ts.visitEachChild(root, (st) => {
        if (!ts.isVariableStatement(st)) return st;
        const decl = st.declarationList.declarations.find((d) => ts.isIdentifier(d.name) && arrays[d.name.text]);
        if (!decl || !decl.initializer || !ts.isArrayLiteralExpression(decl.initializer)) return st;
        const rule = arrays[decl.name.text];
        hits.add(decl.name.text);
        return ts.visitEachChild(st, (n) => ts.visitNode(n, function deep(x) {
          if (x === decl.initializer) return ts.visitEachChild(x, (el) => (ts.isObjectLiteralExpression(el) ? prune(ctx, rule, "")(el) : el), ctx);
          return ts.visitEachChild(x, deep, ctx);
        }), ctx);
      }, ctx)]);
      for (const a of Object.keys(arrays)) if (!hits.has(a)) throw new Error(`strip-prose: ${a} not found in ${file}`);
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
