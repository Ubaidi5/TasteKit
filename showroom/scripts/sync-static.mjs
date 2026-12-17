// Fills showroom/public/ from the repo before every Astro build: each demo site, lab and the comparison (every
// top-level folder with an index.html, see scripts/sites.mjs) and the preview stills, copied as they are, so their
// addresses don't change (/hero-lab/index.html, /attarhouse/index.html, /compare/index.html…).
// The playground is gone: /playground/ redirects home (vercel.json, and a small page here for GitHub Pages).
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { siteDirs } from "../../scripts/sites.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const PUBLIC = join(HERE, "../public");

rmSync(PUBLIC, { recursive: true, force: true });
mkdirSync(PUBLIC, { recursive: true });
const dirs = siteDirs(ROOT);
for (const d of dirs) cpSync(join(ROOT, d), join(PUBLIC, d), { recursive: true });
if (existsSync(join(ROOT, "previews"))) cpSync(join(ROOT, "previews"), join(PUBLIC, "previews"), { recursive: true });
mkdirSync(join(PUBLIC, "playground"), { recursive: true });
writeFileSync(join(PUBLIC, "playground", "index.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>TasteKit by KarachiSol</title><meta http-equiv="refresh" content="0; url=../"><link rel="canonical" href="https://tastekit.karachisol.com/"></head><body><p>The Brief Playground has moved into your AI tool. <a href="../#install">Add TasteKit</a>.</p></body></html>\n`);
writeFileSync(join(PUBLIC, ".nojekyll"), "");
writeFileSync(join(PUBLIC, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="9" fill="#f26a2e"/></svg>\n`);
console.log(`sync: ${dirs.length} folders and the previews → showroom/public`);
