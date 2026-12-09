// Builds the GitHub Pages site: every top-level folder with an index.html is a site,
// copied as-is, plus a gallery page that previews them all live.
//   node scripts/build-gallery.mjs [outDir=_site]
// Adding a new site = adding a folder with an index.html. Nothing else to register.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, process.argv[2] ?? "_site");
const SKIP = new Set(["tastekit-mcp", "research", "docs", "scripts", "node_modules", "_site", ".github", ".git", ".claude"]);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const meta = (html, re) => (html.match(re)?.[1] ?? "").replace(/\s+/g, " ").trim();

const sites = readdirSync(ROOT)
  .filter((d) => !d.startsWith(".") && !SKIP.has(d) && statSync(join(ROOT, d)).isDirectory() && existsSync(join(ROOT, d, "index.html")))
  .map((d) => {
    const html = readFileSync(join(ROOT, d, "index.html"), "utf8");
    const older = readdirSync(join(ROOT, d)).filter((f) => /^index-.*\.html$/.test(f)).sort();
    return {
      dir: d,
      title: meta(html, /<title>([^<]*)<\/title>/i) || d,
      description: meta(html, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i),
      older,
      lab: d === "moments-lab",
    };
  })
  .sort((a, b) => Number(b.lab) - Number(a.lab) || a.dir.localeCompare(b.dir));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const s of sites) cpSync(join(ROOT, s.dir), join(OUT, s.dir), { recursive: true });
writeFileSync(join(OUT, ".nojekyll"), "");

const card = (s) => `<li class="card${s.lab ? " card--lab" : ""}">
  <a class="shot" href="${s.dir}/index.html" aria-label="Open ${esc(s.title)}">
    <iframe src="${s.dir}/index.html" title="${esc(s.title)} preview" loading="lazy" scrolling="no" tabindex="-1" aria-hidden="true" sandbox="allow-scripts allow-same-origin"></iframe>
  </a>
  <div class="meta">
    <h2><a href="${s.dir}/index.html">${esc(s.title)}</a></h2>
    ${s.description ? `<p>${esc(s.description)}</p>` : ""}
    <p class="links"><a href="${s.dir}/index.html">Open</a>${s.older.map((f) => ` · <a href="${s.dir}/${f}">${esc(f.replace(/^index-|\.html$/g, ""))}</a>`).join("")}</p>
  </div>
</li>`;

writeFileSync(join(OUT, "index.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TasteKit · Site previews</title>
<meta name="description" content="Live previews of every site built with TasteKit.">
<style>
:root { --bg: #f3f1ec; --text: #1c1b18; --muted: #6a665d; --border: #d6d1c6; --card: #fbfaf7; color-scheme: light; }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.5 ui-sans-serif, system-ui, sans-serif; }
header { padding: 10vh 5vw 5vh; max-width: 60rem; }
h1 { font-size: clamp(2.4rem, 7vw, 5.5rem); line-height: 1; letter-spacing: -.03em; margin: 0 0 1rem; }
header p { color: var(--muted); margin: 0; max-width: 46ch; }
ul { list-style: none; margin: 0; padding: 0 5vw 10vh; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 32px 24px; }
.card { background: var(--card); border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
.card--lab { grid-column: 1 / -1; }
.shot { display: block; position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-bottom: 1px solid var(--border); background: #e7e3da; }
.card--lab .shot { aspect-ratio: 21 / 8; }
.shot iframe { position: absolute; top: 0; left: 0; width: 1440px; height: 900px; border: 0; transform-origin: 0 0; pointer-events: none; }
.meta { padding: 16px 18px 18px; }
h2 { font-size: 1.1rem; margin: 0 0 .25rem; }
h2 a { color: inherit; text-decoration: none; }
.meta p { margin: 0; color: var(--muted); font-size: .92rem; }
.links { margin-top: .5rem !important; }
a { color: inherit; }
a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
</style>
</head>
<body>
<header>
  <h1>Site previews</h1>
  <p>${sites.length} live pages built with TasteKit, including the Moments Lab with every signature scroll moment. Each preview is the real page, scaled down.</p>
</header>
<main><ul>
${sites.map(card).join("\n")}
</ul></main>
<script>
// Scale each 1440px-wide live page down to its card.
const fit = () => document.querySelectorAll('.shot').forEach((s) => { const f = s.querySelector('iframe'); const k = s.clientWidth / 1440; f.style.transform = 'scale(' + k + ')'; f.style.height = (s.clientHeight / k) + 'px'; });
addEventListener('resize', fit); fit();
</script>
</body>
</html>
`);
console.log(`gallery: ${sites.length} sites → ${OUT}`);
