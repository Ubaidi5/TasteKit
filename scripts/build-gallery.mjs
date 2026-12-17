// Builds the GitHub Pages site: every top-level folder with an index.html is a site, copied as-is,
// plus an index page in the order a visitor needs it: a one-line hero, the sites (full-page previews with
// each site's real fonts and colours), how to add TasteKit to an AI tool, a brief to try, and the labs.
//   node scripts/build-gallery.mjs [outDir=_site]
// Adding a new site = adding a folder with an index.html. Nothing else to register.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FONTS_HREF, LABS as LAB_LIST, SHELL_CSS, SHELL_JS, bar, esc, foot } from "./shell.mjs";
import { COMPARE, LABS, PLAYGROUND, siteDirs } from "./sites.mjs";

// The hosted MCP server. One place to change it when the domain moves.
const MCP_URL = "https://mcp.karachisol.com/tastekit";
// The six showcase sites lead the grid, newest first; every other site follows, A to Z.
const SHOWCASE = ["attarhouse", "smashbros", "zameen-dha", "qanoon", "hisaab-ai", "parhai"];
// Tools the MCP server exposes, used when tastekit-mcp/src/server.ts can't be read.
const TOOLS_FALLBACK = 29;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, process.argv[2] ?? "_site");
const unent = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" })[e]);
const meta = (html, re) => unent((html.match(re)?.[1] ?? "").replace(/\s+/g, " ").trim());
const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
const pad = (n) => String(n).padStart(2, "0");

/** The weight to show a Google family in: 400 if the site loads it (or a range that holds it), else the first it loads. */
function pickWeight(spec) {
  const [axes, tuples] = spec.split("@");
  if (!tuples) return null;
  const names = axes.split(","), wi = names.indexOf("wght"), ii = names.indexOf("ital");
  if (wi < 0) return null;
  const rows = tuples.split(";").map((t) => t.split(","));
  const upright = rows.filter((t) => ii < 0 || t[ii] === "0").map((t) => t[wi]).filter(Boolean);
  const vals = upright.length ? upright : rows.map((t) => t[wi]).filter(Boolean);
  if (!vals.length) return null;
  const holds400 = vals.some((v) => { const [a, b = a] = v.split("..").map(Number); return a <= 400 && 400 <= b; });
  return holds400 ? 400 : Number(vals[0].split("..")[0]);
}

/**
 * The site's fonts (Google Fonts + Fontshare), at most three, in order, each with the stylesheet the card
 * needs to show its name in it. Google families are asked for with text= (only the letters of the name),
 * a few KB instead of the whole face; Fontshare has no subsetting, so the site's own link is reused.
 */
function fontsOf(html) {
  const out = [];
  for (const m of html.matchAll(/fonts\.googleapis\.com\/css2?\?([^"'\s>]+)/g))
    for (const f of m[1].replace(/&amp;/g, "&").split("&").filter((p) => p.startsWith("family="))) {
      const [raw, spec = ""] = decodeURIComponent(f.slice(7)).split(":");
      out.push({ name: raw.replace(/\+/g, " "), weight: pickWeight(spec), from: "google" });
    }
  for (const m of html.matchAll(/<link[^>]+href=["']([^"']*api\.fontshare\.com\/v2\/css\?[^"']*)["']/g)) {
    const href = m[1].replace(/&amp;/g, "&");
    for (const f of href.split("?")[1].split("&").filter((p) => /^f(?:\[\]|%5B%5D)=/.test(p))) {
      const id = decodeURIComponent(f.split("=")[1]).split("@")[0];
      out.push({ name: id.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "), weight: null, from: "fontshare", href });
    }
  }
  const fonts = out.filter((f, i) => out.findIndex((g) => g.name === f.name) === i).slice(0, 3);
  const google = fonts.filter((f) => f.from === "google");
  const hrefs = [];
  if (google.length) {
    const text = [...new Set(google.map((f) => f.name).join(""))].sort().join("");
    hrefs.push("https://fonts.googleapis.com/css2?" + google.map((f) => `family=${encodeURIComponent(f.name).replace(/%20/g, "+")}${f.weight ? `:wght@${f.weight}` : ""}`).join("&") + `&text=${encodeURIComponent(text)}&display=swap`);
  }
  for (const f of fonts) if (f.href && !hrefs.includes(f.href)) hrefs.push(f.href);
  return { fonts, hrefs };
}

/** The site's colour tokens from :root, distinct, in the order the site declares them. */
function paletteOf(html) {
  const root = [...html.matchAll(/:root\s*\{([^}]*)\}/g)].map((m) => m[1]).join(";");
  const seen = [];
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const near = (a, b) => { const [x, y] = [rgb(a), rgb(b)]; return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 28; };
  for (const m of root.matchAll(/--[\w-]+\s*:\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\b/gi)) {
    let h = m[1].toLowerCase();
    if (h.length === 4) h = "#" + [...h.slice(1)].map((c) => c + c).join("");
    if (!seen.some((s) => near(s, h))) seen.push(h);
  }
  return seen.slice(0, 6);
}

const sites = siteDirs(ROOT)
  .map((d) => {
    const html = readFileSync(join(ROOT, d, "index.html"), "utf8");
    const title = meta(html, /<title>([^<]*)<\/title>/i) || d;
    const [name, ...rest] = title.split(/\s+[·—–|]\s+|,\s+/);
    return {
      dir: d, title, name: name.trim(), line: rest.join(", ").trim(),
      older: readdirSync(join(ROOT, d)).filter((f) => /^index-.*\.html$/.test(f)).sort(),
      ...fontsOf(html), palette: paletteOf(html), lab: LABS[d] ?? 0,
    };
  });
const work = sites.filter((s) => !s.lab && s.dir !== PLAYGROUND && s.dir !== COMPARE);
const compare = sites.some((s) => s.dir === COMPARE);
const showcase = SHOWCASE.map((d) => work.find((s) => s.dir === d)).filter(Boolean);
const earlier = work.filter((s) => !SHOWCASE.includes(s.dir));
const playground = sites.some((s) => s.dir === PLAYGROUND);
const { EXAMPLES } = playground ? await import(pathToFileURL(join(ROOT, "tastekit-mcp/scripts/playground-page.mjs")).href) : { EXAMPLES: [] };
// The labs, in page order, as the shared top bar lists them (name and recipe count).
const labs = LAB_LIST.flatMap((g) => g.labs).filter((l) => sites.some((s) => s.dir === l.href && s.lab));
let toolCount = TOOLS_FALLBACK;
try { toolCount = readFileSync(join(ROOT, "tastekit-mcp/src/server.ts"), "utf8").match(/\.registerTool\(/g)?.length || TOOLS_FALLBACK; } catch { /* keep the fallback */ }

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const s of sites) cpSync(join(ROOT, s.dir), join(OUT, s.dir), { recursive: true });
// Still previews of the cards, taken by scripts/build-previews.mjs, with their WebP copies (scripts/preview-variants.py).
const PREVIEWS = join(ROOT, "previews");
if (existsSync(PREVIEWS)) cpSync(PREVIEWS, join(OUT, "previews"), { recursive: true });
writeFileSync(join(OUT, ".nojekyll"), "");
const has = (f) => existsSync(join(PREVIEWS, f));

// A site with a still preview shows it, as WebP at 540/1080 px wide with the JPEG as fallback;
// anything else (a new site with no preview yet) runs live in a lazy iframe.
// `sizes` follows the grids below: showcase 3 / 2 / 1 columns, earlier sites 4 / 3 / 2.
const SIZES = { showcase: "(min-width: 1100px) 30vw, (min-width: 640px) 46vw, 92vw", earlier: "(min-width: 1100px) 22vw, (min-width: 640px) 30vw, 45vw" };
const shot = (s, sizes, i) => {
  if (!has(`${s.dir}.jpg`)) return `<iframe data-src="${s.dir}/index.html" title="${esc(s.name)}, live preview" scrolling="no" tabindex="-1" aria-hidden="true" sandbox="allow-scripts allow-same-origin"></iframe>`;
  const load = i < 3 ? `loading="eager"${i === 0 ? ' fetchpriority="high"' : ""}` : 'loading="lazy"';
  const webp = has(`${s.dir}-540.webp`) && has(`${s.dir}-1080.webp`) ? `<source type="image/webp" srcset="previews/${s.dir}-540.webp 540w, previews/${s.dir}-1080.webp 1080w" sizes="${sizes}">` : "";
  return `<picture>${webp}<img src="previews/${s.dir}.jpg" width="1080" height="2400" ${load} decoding="async" alt=""></picture>`;
};
const frame = (s, sizes, i) => `<a class="frame" href="${s.dir}/index.html" aria-label="Open ${esc(s.name)}">
      <span class="frame-bar mono"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="url">tastekit / ${esc(s.dir)}</span><span class="frame-go" aria-hidden="true">Open ↗</span></span>
      <span class="shot">${shot(s, sizes, i)}</span>
    </a>`;
const card = (sizes, offset = 0) => (s, i) => `<li class="work"${s.hrefs.length ? ` data-fonts="${esc(s.hrefs.join(" "))}"` : ""}>
    ${frame(s, sizes, i + offset)}
    <div class="work-meta">
      <h4 class="work-name"><a class="u" href="${s.dir}/index.html">${esc(s.name)}</a></h4>
      ${s.line ? `<p class="work-line">${esc(s.line)}</p>` : ""}
      <dl class="specs">
        ${s.fonts.length ? `<div><dt class="mono">Type</dt><dd>${s.fonts.map((f) => `<span class="font" style="font-family:'${esc(f.name)}', var(--sans)${f.weight && f.weight !== 400 ? `;font-weight:${f.weight}` : ""}">${esc(f.name)}</span>`).join('<span class="sep" aria-hidden="true">/</span>')}</dd></div>` : ""}
        ${s.palette.length ? `<div><dt class="mono">Colour</dt><dd class="sw" role="img" aria-label="${s.palette.join(", ")}">${s.palette.map((c) => `<span class="swatch" style="--c:${c}" title="${c}"></span>`).join("")}</dd></div>` : ""}
        ${s.older.length ? `<div><dt class="mono">Earlier</dt><dd>${s.older.map((f) => `<a class="u" href="${s.dir}/${f}">${esc(f.replace(/^index-|\.html$/g, ""))}</a>`).join(", ")}</dd></div>` : ""}
      </dl>
    </div>
  </li>`;

// "Add it to your AI tool": one panel per client, each with one sentence and one snippet.
// Each snippet was checked against the client's docs in December 2026; re-check them when a client changes:
//   Claude Code  `claude mcp add --help` (also run)        Claude.ai    support.claude.com/en/articles/11175166
//   ChatGPT      help.openai.com/en/articles/12584461      Cursor       .cursor/mcp.json docs (cursor.com/docs/context/mcp)
//   VS Code      code.visualstudio.com/docs/copilot/reference/mcp-configuration
//   Windsurf     docs.windsurf.com/plugins/cascade/mcp     Gemini CLI   github.com/google-gemini/gemini-cli docs/tools/mcp-server.md (also run)
//   Codex        developers.openai.com/codex/mcp (also run) Groq         console.groq.com/docs/tool-use/remote-mcp
//   Local        `npx -y tastekit-mcp@latest` (run: 29 tools over stdio)
const CLIENTS = [
  { id: "claude-code", name: "Claude Code", kind: "CLI", text: "Run this in a terminal. Claude Code connects to the hosted server; nothing is installed.",
    code: `claude mcp add --transport http tastekit ${MCP_URL}` },
  { id: "claude", name: "Claude.ai & Desktop", kind: "Connector", text: "In Claude, open Customize → Connectors, choose Add custom connector and paste this URL. It then works on the web and in Claude Desktop.",
    code: MCP_URL },
  { id: "chatgpt", name: "ChatGPT", kind: "Connector", text: "On ChatGPT web (Business, Enterprise and Edu workspaces), open Plugins, press + and choose Add custom MCP server, then paste this URL.",
    code: MCP_URL },
  { id: "cursor", name: "Cursor", kind: "mcp.json", text: "Add this to ~/.cursor/mcp.json, or to .cursor/mcp.json in one project.",
    code: JSON.stringify({ mcpServers: { tastekit: { url: MCP_URL } } }, null, 2) },
  { id: "vscode", name: "VS Code", kind: "CLI", text: "Run this in a terminal to add the server to VS Code, for Copilot agent mode.",
    code: `code --add-mcp '${JSON.stringify({ name: "tastekit", type: "http", url: MCP_URL })}'` },
  { id: "windsurf", name: "Windsurf", kind: "mcp_config.json", text: "Add this to Windsurf's mcp_config.json and refresh the MCP list. Windsurf reads serverUrl, not url.",
    code: JSON.stringify({ mcpServers: { tastekit: { serverUrl: MCP_URL } } }, null, 2) },
  { id: "gemini", name: "Gemini CLI", kind: "CLI", text: "Run this in a terminal. --scope user makes TasteKit available in every folder.",
    code: `gemini mcp add --transport http --scope user tastekit ${MCP_URL}` },
  { id: "codex", name: "Codex", kind: "CLI", text: "Run this in a terminal. It goes into ~/.codex/config.toml, for the Codex CLI and IDE extension.",
    code: `codex mcp add tastekit --url ${MCP_URL}` },
  { id: "groq", name: "Groq API", kind: "Developers", text: "For developers on the Groq API: pass TasteKit as a remote MCP tool in a Responses API request.",
    code: `curl https://api.groq.com/openai/v1/responses \\
  -H "Authorization: Bearer $GROQ_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "openai/gpt-oss-120b",
    "input": "Design a site for a bakery in Karachi",
    "tools": [{
      "type": "mcp",
      "server_label": "tastekit",
      "server_url": "${MCP_URL}"
    }]
  }'` },
  { id: "local", name: "Local", kind: "stdio", text: "Prefer it on your machine? Any MCP client that runs a command can start TasteKit with this (Node 18 or newer).",
    code: "npx -y tastekit-mcp@latest" },
];
const install = `<div class="tabs" data-tabs>
      <div class="tablist" role="tablist" aria-label="AI tools" hidden>${CLIENTS.map((c, i) => `<button class="tab" type="button" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><b>${esc(c.name)}</b><span class="mono">${esc(c.kind)}</span></button>`).join("")}</div>
      <div class="panels">${CLIENTS.map((c) => `
        <div class="panel" id="panel-${c.id}" data-tab="tab-${c.id}">
          <h3 class="panel-h">${esc(c.name)} <span class="mono">${esc(c.kind)}</span></h3>
          <p class="panel-text">${esc(c.text)}</p>
          <div class="snip"><pre><code>${esc(c.code)}</code></pre><button class="snip-copy" type="button" data-snip-copy hidden aria-label="Copy the ${esc(c.name)} snippet">Copy</button></div>
        </div>`).join("")}
      </div>
      <p class="sr-only" aria-live="polite" data-snip-status></p>
    </div>`;

const labCard = (l) => `<li class="car-item"><a class="car-card" href="${l.href}/index.html">
        <span class="car-shot">${has(`${l.href}-top-480.webp`) ? `<picture><source type="image/webp" srcset="previews/${l.href}-top-480.webp 480w, previews/${l.href}-top-960.webp 960w" sizes="(min-width: 1500px) 360px, (min-width: 900px) 24vw, (min-width: 600px) 40vw, 76vw"><img src="previews/${l.href}.jpg" width="1080" height="675" loading="lazy" decoding="async" alt=""></picture>` : ""}</span>
        <span class="car-meta"><h3 class="car-name">${esc(l.name)}</h3><span class="mono car-count">${esc(l.count)}</span></span>
      </a></li>`;

writeFileSync(join(OUT, "index.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TasteKit by KarachiSol · Index of work</title>
<meta name="description" content="${work.length} websites designed by TasteKit from a one-line brief, shown full page with their real fonts and colours; how to add TasteKit to Claude, ChatGPT, Cursor, VS Code, Gemini CLI, Codex and other AI tools; and ${labs.length} labs of section recipes.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS_HREF}">
<style>
${SHELL_CSS}
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* hero: one line, two ways in, the proof */
.intro { padding: clamp(28px, 6vh, 72px) var(--gutter) clamp(40px, 6vh, 72px); }
.intro-k { display: flex; justify-content: space-between; gap: 16px; color: var(--muted); padding-bottom: 18px; margin: 0 0 clamp(24px, 4.5vh, 52px); border-bottom: 1px solid var(--rule); }
.intro h1 { margin: 0; font: 400 clamp(46px, 7.4vw, 124px)/.92 var(--serif); letter-spacing: -.035em; max-width: 15ch; }
.intro h1 em { color: var(--muted); }
.intro-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 32px; margin-top: clamp(28px, 5vh, 56px); }
.intro-cta { display: flex; flex-wrap: wrap; gap: 12px; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 24px; border-radius: 999px; border: 1px solid var(--ink); font-size: 16px; font-weight: 500; white-space: nowrap; transition: background .3s var(--ease), color .3s var(--ease), border-color .3s var(--ease); }
.btn i { font-style: normal; transition: transform .4s var(--ease); }
.btn:hover, .btn:focus-visible { background: var(--ink); color: var(--paper); }
.btn--solid { background: var(--ink); color: var(--paper); }
.btn--solid:hover, .btn--solid:focus-visible { background: var(--accent); border-color: var(--accent); }
.btn--solid:hover i { transform: translateY(3px); }
.btn:not(.btn--solid):hover i { transform: translateX(3px); }
.proof { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; margin: 0; color: var(--muted); }
.proof b { font: 400 clamp(30px, 3vw, 44px)/1 var(--serif); letter-spacing: -.02em; color: var(--ink); text-transform: none; margin-right: 6px; }
.proof i { font-style: normal; opacity: .6; }
@media (max-width: 560px) { .intro-cta, .btn { width: 100%; } }

/* section heads, compact */
.sec-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 24px; align-items: end; margin-bottom: clamp(28px, 4vw, 52px); }
.sec-head > .mono { grid-column: 1 / span 3; color: var(--muted); align-self: start; margin: 0; padding-top: .9em; }
.sec-head h2 { grid-column: 4 / span 6; margin: 0; font: 400 clamp(36px, 4.4vw, 68px)/.98 var(--serif); letter-spacing: -.03em; }
.sec-head h2 em { color: var(--muted); }
.sec-head > p:last-child:not(.mono) { grid-column: 10 / -1; margin: 0; color: var(--muted); max-width: 32ch; }
.sec-head code { font: 400 13px/1.4 var(--mono); color: var(--ink); overflow-wrap: anywhere; }
@media (max-width: 860px) { .sec-head > .mono, .sec-head h2, .sec-head > p:last-child:not(.mono) { grid-column: 1 / -1; } }

/* sites */
.work-sec { padding: clamp(8px, 2vw, 24px) var(--gutter) clamp(72px, 10vw, 140px); }
.group { display: flex; justify-content: space-between; gap: 16px; margin: 0 0 22px; padding-bottom: 14px; border-bottom: 1px solid var(--rule); color: var(--muted); font-weight: 500; }
.group + .works { margin-bottom: clamp(56px, 8vw, 110px); }
.works { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(40px, 5vw, 72px) clamp(20px, 2.4vw, 36px); }
.works--earlier { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 1099px) { .works { grid-template-columns: repeat(2, minmax(0, 1fr)); } .works--earlier { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 639px) { .works { grid-template-columns: minmax(0, 1fr); } .works--earlier { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 14px; } }
.work { display: grid; gap: 18px; align-content: start; min-width: 0; padding: 2px; margin: -2px; }
/* below the first row, cards are not laid out or painted until they come near the screen (the 2px padding keeps the frame's ring inside the paint clip) */
.works--new .work:nth-child(n+4), .works--earlier .work { content-visibility: auto; contain-intrinsic-height: auto 480px; }
.works--earlier .work { contain-intrinsic-height: auto 450px; }
@media (max-width: 639px) { .works--earlier .work { contain-intrinsic-height: auto 350px; } }
.frame { position: relative; display: block; border-radius: 12px; overflow: hidden; background: var(--paper-2); box-shadow: 0 0 0 1px var(--rule), 0 30px 60px -40px rgba(21, 19, 15, .45); transition: transform .6s var(--ease); }
.frame-bar { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 12px; height: 34px; padding: 0 12px; background: var(--paper); border-bottom: 1px solid var(--rule); color: var(--muted); }
.dots { display: flex; gap: 5px; } .dots i { width: 7px; height: 7px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--rule-strong); }
.url { text-transform: none; letter-spacing: .02em; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: center; }
.frame-go { color: var(--ink); opacity: 0; transition: opacity .4s var(--ease); }
.frame:hover .frame-go, .frame:focus-visible .frame-go { opacity: 1; }
/* the still is the 1440 px page, 3200 px down, fitted to the frame's width; the frame shows its first 16:10 */
.shot { display: block; position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #fff; container-type: inline-size; }
.shot img { position: absolute; top: 0; left: 0; width: 100%; height: auto; max-width: none; transform: translate3d(0, 0, 0); transition: transform 1s var(--ease); }
.shot iframe { position: absolute; top: 0; left: 0; width: 1440px; height: 3200px; border: 0; transform-origin: 0 0; pointer-events: none; background: #fff; }
/* hover travels down the page: a mouse only, never with reduced motion, transform only (the frame is 62.5cqw tall) */
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .frame:hover { transform: translate3d(0, -4px, 0); }
  .frame:hover .shot img { transform: translate3d(0, calc(-100% + 62.5cqw), 0); transition: transform 9s cubic-bezier(.45, 0, .3, 1); }
}
.work-name { font: 400 clamp(28px, 2.4vw, 40px)/1 var(--serif); letter-spacing: -.02em; margin: 0; }
.work-line { color: var(--ink-2); margin: 8px 0 0; font-size: 15px; line-height: 1.45; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
.specs { margin: 14px 0 0; border-top: 1px solid var(--rule); }
.specs div { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 10px; align-items: center; min-height: 40px; padding: 6px 0; border-bottom: 1px solid var(--rule); }
.specs dt { color: var(--muted); } .specs dd { margin: 0; font-size: 14px; min-width: 0; overflow-wrap: anywhere; }
.specs dd a { position: relative; } .specs dd a::after { content: ""; position: absolute; inset: -12px -4px; }
.work-name a { position: relative; } .work-name a::after { content: ""; position: absolute; inset: -8px 0; }
.font { font-size: 17px; } .sep { color: var(--muted); margin: 0 7px; }
.sw { display: flex; align-items: center; min-width: 0; }
.swatch { flex: none; width: 20px; height: 20px; border-radius: 50%; background: var(--c); box-shadow: inset 0 0 0 1px rgba(21, 19, 15, .16), 0 0 0 2px var(--paper); margin-right: -4px; }
.works--earlier .work-name { font-size: clamp(24px, 1.9vw, 30px); }
.works--earlier .work-line { font-size: 14px; }
@media (max-width: 639px) {
  .works--earlier .work { gap: 12px; }
  .works--earlier .work-name { font-size: 22px; }
  .works--earlier .work-line { font-size: 13px; }
  .works--earlier .specs div { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .works--earlier .specs dt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .works--earlier .font { font-size: 14px; } .works--earlier .sep { margin: 0 4px; }
  .works--earlier .frame-bar { height: 28px; padding: 0 8px; } .works--earlier .dots { display: none; }
  .works--earlier .url { text-align: left; } .works--earlier .frame-go { display: none; }
}

/* add it to your AI tool: tabs, one snippet each; without script every panel shows, stacked */
.cmp-band { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 14px 24px; align-items: end; padding: clamp(48px, 7vw, 96px) var(--gutter); border-top: 1px solid var(--rule); }
.cmp-band > .mono { grid-column: 1 / span 3; color: var(--muted); margin: 0; align-self: start; padding-top: .9em; }
.cmp-band h2 { grid-column: 4 / span 6; margin: 0; font: 400 clamp(34px, 4vw, 60px)/1 var(--serif); letter-spacing: -.03em; }
.cmp-band h2 em { color: var(--muted); }
.cmp-band > p:not(.mono) { grid-column: 4 / span 5; margin: 0; color: var(--ink-2); max-width: 46ch; }
.cmp-band .btn { grid-column: 10 / -1; justify-self: start; }
@media (max-width: 860px) { .cmp-band > *, .cmp-band > p:not(.mono), .cmp-band .btn { grid-column: 1 / -1; } }
.install { background: var(--paper-2); padding: clamp(64px, 9vw, 128px) var(--gutter); }
.tabs { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; }
.tablist { grid-column: 1 / span 4; display: flex; flex-direction: column; border-top: 1px solid var(--rule-strong); }
.tablist[hidden] { display: none; }
.tab { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; min-height: 48px; padding: 10px 14px; margin: 0; border: 0; border-bottom: 1px solid var(--rule); background: transparent; text-align: left; cursor: pointer; transition: background .25s var(--ease), color .25s var(--ease); }
.tab b { font-weight: 500; font-size: 16px; }
.tab span { color: var(--muted); }
.tab:hover { background: var(--paper-3); }
.tab[aria-selected="true"] { background: var(--ink); color: var(--paper); }
.tab[aria-selected="true"] span { color: var(--paper-3); }
.tab:focus-visible { outline-offset: -3px; }
.panels { grid-column: 5 / -1; display: grid; gap: 40px; min-width: 0; }
.tablist[hidden] + .panels { grid-column: 1 / -1; }
.tabs.is-on .panels { gap: 0; }
.panel[hidden] { display: none; }
.panel:focus-visible { outline-offset: 6px; }
.panel-h { margin: 0 0 10px; font: 400 clamp(26px, 2.4vw, 36px)/1.05 var(--serif); }
.panel-h span { color: var(--muted); margin-left: 8px; }
.tabs.is-on .panel-h { display: none; }
.panel-text { margin: 0 0 18px; max-width: 58ch; color: var(--ink-2); font-size: 17px; }
.snip { display: flex; align-items: flex-start; gap: 10px; padding: 8px 8px 8px 20px; border-radius: 12px; background: var(--night); color: var(--paper); min-width: 0; }
.snip pre { flex: 1; min-width: 0; margin: 0; padding: 12px 0; font: 400 13.5px/1.6 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; }
.snip-copy { flex: none; min-height: 44px; min-width: 72px; padding: 0 14px; border: 0; border-radius: 8px; background: var(--paper); color: var(--night); font: 500 11px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; cursor: pointer; transition: background .25s var(--ease); }
.snip-copy[hidden] { display: none; }
.snip-copy:hover { background: var(--paper-3); }
.snip-copy:focus-visible { outline-color: var(--paper); }
@media (max-width: 860px) {
  .tablist, .panels, .tablist[hidden] + .panels { grid-column: 1 / -1; }
  .tablist { flex-direction: row; overflow-x: auto; gap: 8px; padding: 2px 2px 10px; border-top: 0; scroll-snap-type: x proximity; scrollbar-width: thin; }
  .tab { flex: none; flex-direction: column; gap: 2px; align-items: flex-start; border: 1px solid var(--rule-strong); border-radius: 12px; padding: 8px 14px; scroll-snap-align: start; }
  .tab b { font-size: 15px; white-space: nowrap; }
  .snip { padding: 8px 8px 8px 16px; }
  .snip pre { font-size: 12.5px; }
}
@media (max-width: 560px) { .snip { flex-direction: column; align-items: stretch; } .snip-copy { align-self: flex-end; } }

/* try a brief */
.try-band { padding: clamp(64px, 9vw, 120px) var(--gutter); }
.try-in { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; padding-top: clamp(32px, 4vw, 56px); border-top: 1px solid var(--ink); align-items: end; }
.try-in > .mono { grid-column: 1 / span 3; color: var(--accent); margin: 0; align-self: start; padding-top: .9em; }
.try-in h2 { grid-column: 4 / span 9; margin: 0; font: 400 clamp(36px, 4.4vw, 68px)/.98 var(--serif); letter-spacing: -.03em; }
.try-in h2 em { color: var(--muted); }
.try-form { grid-column: 4 / -1; }
.try-form label { display: block; color: var(--muted); margin-bottom: 12px; }
.try-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; border: 1px solid var(--ink); border-radius: 18px; background: var(--paper); }
.try-row:focus-within { box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent); }
.try-row input { min-width: 0; border: 0; background: transparent; color: var(--ink); font: 400 clamp(22px, 2.2vw, 30px)/1.2 var(--serif); padding: 14px 20px 14px 24px; min-height: 64px; border-radius: 18px 0 0 18px; }
.try-row input:focus { outline: none; }
.try-row button { margin: 8px; padding: 0 24px; min-height: 48px; border: 0; border-radius: 12px; background: var(--ink); color: var(--paper); font-weight: 500; font-size: 16px; cursor: pointer; transition: background .3s var(--ease); }
.try-row button:hover { background: var(--accent); }
.try-chips { list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0 22px; }
.try-chips a { display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; }
.try-chips a span { color: var(--muted); font: 500 10px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; margin-right: 8px; }
@media (max-width: 860px) { .try-in > .mono, .try-in h2, .try-form { grid-column: 1 / -1; } .try-row { grid-template-columns: minmax(0, 1fr); } .try-row input { border-radius: 18px 18px 0 0; } }

/* labs: one row, scroll-snap, swipe on touch, buttons for a mouse and the keyboard */
.labs { background: var(--night); color: var(--paper); padding: clamp(64px, 9vw, 128px) 0 clamp(56px, 7vw, 96px); content-visibility: auto; contain-intrinsic-height: auto 560px; }
.labs-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 24px; align-items: end; padding: 0 var(--gutter); margin-bottom: clamp(28px, 4vw, 48px); }
.labs-head > .mono { grid-column: 1 / span 3; color: var(--night-muted); margin: 0; align-self: start; padding-top: .9em; }
.labs-head h2 { grid-column: 4 / span 6; margin: 0; font: 400 clamp(36px, 4.4vw, 68px)/.98 var(--serif); letter-spacing: -.03em; }
.labs-head h2 em { color: var(--night-muted); }
.car-btns { grid-column: 10 / -1; justify-self: end; display: flex; gap: 10px; }
.car-btns[hidden] { display: none; }
.car-btn { display: inline-grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; border: 1px solid var(--night-rule); background: transparent; color: var(--paper); font-size: 18px; cursor: pointer; transition: background .3s var(--ease), color .3s var(--ease), opacity .3s; }
.car-btn:hover, .car-btn:focus-visible { background: var(--paper); color: var(--night); }
.car-btn[aria-disabled="true"] { opacity: .35; cursor: default; }
.car-btn[aria-disabled="true"]:hover { background: transparent; color: var(--paper); }
.car { list-style: none; margin: 0; padding: 6px var(--gutter) 16px; display: flex; gap: clamp(14px, 1.6vw, 24px); overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scroll-padding-inline: var(--gutter); scrollbar-width: thin; scrollbar-color: var(--night-rule) transparent; }
.car-item { flex: 0 0 clamp(250px, 24vw, 360px); scroll-snap-align: start; min-width: 0; }
.car-card { display: grid; gap: 14px; border-radius: 12px; }
.car-card:focus-visible { outline-color: var(--paper); outline-offset: 4px; }
.car-shot { display: block; aspect-ratio: 16 / 10; border-radius: 10px; overflow: hidden; background: var(--night-2); box-shadow: 0 0 0 1px var(--night-rule); }
.car-shot img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .8s var(--ease); }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) { .car-card:hover .car-shot img { transform: scale(1.03); } }
.car-meta { display: grid; gap: 4px; }
.car-name { margin: 0; font: 400 clamp(24px, 2vw, 30px)/1.05 var(--serif); letter-spacing: -.01em; }
.car-count { color: var(--night-muted); }
@media (max-width: 860px) { .labs-head > .mono, .labs-head h2 { grid-column: 1 / -1; } .car-btns { grid-column: 1 / -1; justify-self: start; } }
@media (max-width: 599px) { .car-item { flex-basis: 76vw; } }
@media (prefers-reduced-motion: no-preference) { .car { scroll-behavior: smooth; } }
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("work")}
<main id="main">
  <section class="intro" aria-labelledby="intro-title">
    <p class="intro-k mono"><span>Index of work</span><span>${new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span></p>
    <h1 id="intro-title">${WORDS[work.length] ?? work.length} websites, each designed <em>from a single sentence.</em></h1>
    <div class="intro-foot">
      <div class="intro-cta"><a class="btn btn--solid" href="#install">Add it to your AI tool <i aria-hidden="true">↓</i></a>${playground ? `<a class="btn" href="${PLAYGROUND}/index.html">Try a brief <i aria-hidden="true">→</i></a>` : ""}</div>
      <p class="proof mono"><span><b>${work.length}</b>sites</span><i aria-hidden="true">·</i><span><b>${labs.length}</b>labs</span><i aria-hidden="true">·</i><span><b>${toolCount}</b>tools</span></p>
    </div>
  </section>

  <section class="work-sec" id="work" aria-labelledby="work-title">
    <div class="sec-head"><p class="mono">Sites · ${pad(work.length)}</p><h2 id="work-title">Selected sites, <em>shown in full.</em></h2><p>Each preview is the real page. Open one to see it live.</p></div>
    <h3 class="group mono"><span>Showcase</span><span>${pad(showcase.length)}</span></h3>
    <ol class="works works--new">
${showcase.map(card(SIZES.showcase)).join("\n")}
    </ol>
    ${earlier.length ? `<h3 class="group mono"><span>Earlier demos</span><span>${pad(earlier.length)}</span></h3>
    <ol class="works works--earlier">
${earlier.map(card(SIZES.earlier, showcase.length)).join("\n")}
    </ol>` : ""}
  </section>

${compare ? `  <section class="cmp-band" aria-labelledby="cmp-band-title">
    <p class="mono">With or without</p>
    <h2 id="cmp-band-title">Does it actually help? <em>See it blind.</em></h2>
    <p>The same brief and the same client facts, built twice by the same AI: once with TasteKit, once without, shown as A and B. Guess which is which.</p>
    <a class="btn" href="${COMPARE}/index.html">Compare the builds <i aria-hidden="true">→</i></a>
  </section>
` : ""}  <section class="install" id="install" aria-labelledby="install-title">
    <div class="sec-head"><p class="mono">Install · ${toolCount} tools</p><h2 id="install-title">Add it to <em>your AI tool.</em></h2><p>Hosted, nothing to install. Any other MCP client: <code>${MCP_URL}</code></p></div>
    ${install}
  </section>
${playground ? `
  <section class="try-band" aria-labelledby="try-title">
    <div class="try-in">
      <p class="mono">Brief Playground</p>
      <h2 id="try-title">Type one line, <em>watch it decide.</em></h2>
      <form class="try-form" action="${PLAYGROUND}/index.html" method="get">
        <label class="mono" for="try-q">Your brief, decided in your browser</label>
        <div class="try-row"><input id="try-q" name="q" type="text" autocomplete="off" maxlength="300" placeholder="${esc(EXAMPLES[0]?.[1] ?? "")}" required><button type="submit">Decide →</button></div>
        <ul class="try-chips" aria-label="Example briefs">${EXAMPLES.slice(0, 3).map(([tag, q]) => `<li><a class="u" href="${PLAYGROUND}/index.html?q=${encodeURIComponent(q)}"><span>${esc(tag)}</span>${esc(q)}</a></li>`).join("")}</ul>
      </form>
    </div>
  </section>` : ""}
${labs.length ? `
  <section class="labs" id="labs" aria-labelledby="labs-title">
    <div class="labs-head">
      <p class="mono">Labs · ${pad(labs.length)}</p>
      <h2 id="labs-title">The parts, <em>taken apart.</em></h2>
      <div class="car-btns" hidden><button class="car-btn" type="button" data-car="-1" aria-controls="labs-track" aria-label="Scroll to earlier labs">←</button><button class="car-btn" type="button" data-car="1" aria-controls="labs-track" aria-label="Scroll to later labs">→</button></div>
    </div>
    <ul class="car" id="labs-track" data-carousel-track aria-label="${WORDS[labs.length] ?? labs.length} labs, in page order">
      ${labs.map(labCard).join("\n      ")}
    </ul>
  </section>` : ""}
</main>
${foot(".", "work")}
<script>
${SHELL_JS}
(() => {
  // Each card's fonts load when the card comes near, only the letters of their names.
  const added = new Set();
  const addFonts = (el) => el.dataset.fonts.split(' ').forEach((h) => { if (added.has(h)) return; added.add(h);
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = h; document.head.append(l); });
  const cards = document.querySelectorAll('.work[data-fonts]');
  if ('IntersectionObserver' in window) {
    const fio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fio.unobserve(e.target); addFonts(e.target); } }), { rootMargin: '600px 0px' });
    cards.forEach((c) => fio.observe(c));
  } else cards.forEach(addFonts);

  // Cards off screen are laid out at an estimated height until they come near (content-visibility), so a jump
  // to an anchor further down can land a little off once they render. After the native jump (which also moves
  // the keyboard's starting point), re-align until the target stops moving.
  const settle = (t, n = 0) => requestAnimationFrame(() => { const y = t.getBoundingClientRect().top; t.scrollIntoView();
    if (n < 6 && Math.abs(t.getBoundingClientRect().top - y) > 1) settle(t, n + 1); else if (n < 2) settle(t, n + 1); });
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); const t = a && a.hash.length > 1 && document.getElementById(a.hash.slice(1));
    if (t && t.closest('main') && t !== document.querySelector('main')) settle(t); });
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t && t.closest('main')) addEventListener('load', () => settle(t), { once: true }); }

  // Hover scroll is CSS (transform only). will-change is set only while a mouse is over a frame,
  // and dropped once the still has travelled back, so idle cards hold no extra layers.
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  document.querySelectorAll('.frame').forEach((a) => {
    const img = a.querySelector('.shot img'); if (!img) return;
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && fine.matches) img.style.willChange = 'transform'; });
    img.addEventListener('transitionend', () => { if (!a.matches(':hover')) img.style.willChange = ''; });
    img.addEventListener('transitioncancel', () => { if (!a.matches(':hover')) img.style.willChange = ''; });
  });

  // A site with no still yet runs live in an iframe: loaded when near, scaled to the frame.
  const frames = [...document.querySelectorAll('.shot iframe')];
  if (frames.length) {
    const fit = (f) => { f.style.transform = 'scale(' + f.parentElement.clientWidth / 1440 + ')'; };
    const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target.firstElementChild)));
    const lio = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const f = e.target.firstElementChild; f.src = f.dataset.src; lio.unobserve(e.target); }), { rootMargin: '700px 0px' });
    frames.forEach((f) => { ro.observe(f.parentElement); lio.observe(f.parentElement); });
  }

  // Install tabs (WAI-ARIA tabs, automatic activation). Without this script every panel shows, stacked.
  const tabs = document.querySelector('[data-tabs]');
  if (tabs) {
    const list = tabs.querySelector('[role="tablist"]'), btns = [...list.querySelectorAll('[role="tab"]')];
    const panels = btns.map((b) => document.getElementById(b.getAttribute('aria-controls')));
    panels.forEach((p, i) => { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', btns[i].id); p.tabIndex = 0; p.hidden = i !== 0; });
    list.hidden = false; tabs.classList.add('is-on');
    const narrow = matchMedia('(max-width: 860px)');
    const orient = () => list.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
    orient(); narrow.addEventListener('change', orient);
    const select = (i, focus) => {
      btns.forEach((b, j) => { const on = i === j; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; panels[j].hidden = !on; });
      if (focus) { btns[i].focus(); btns[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    };
    btns.forEach((b, i) => b.addEventListener('click', () => select(i)));
    list.addEventListener('keydown', (e) => {
      const i = btns.indexOf(document.activeElement); if (i < 0) return;
      const n = btns.length, to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); select((to + n) % n, true);
    });
    const status = tabs.querySelector('[data-snip-status]');
    tabs.querySelectorAll('[data-snip-copy]').forEach((btn) => { btn.hidden = false; btn.addEventListener('click', () => {
      const code = btn.parentElement.querySelector('code');
      const done = (t, say) => { btn.textContent = t; status.textContent = say; setTimeout(() => { btn.textContent = 'Copy'; status.textContent = ''; }, 1800); };
      const pick = () => { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); done('Select', 'Copy failed. The snippet is selected; press Control or Command and C.'); };
      if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(() => done('Copied', 'Copied to the clipboard.'), pick); else pick();
    }); });
  }

  // Labs carousel: the buttons page the row; at either end the button is marked unavailable.
  const track = document.querySelector('[data-carousel-track]');
  if (track) {
    const wrap = document.querySelector('.car-btns'), [prev, next] = wrap.querySelectorAll('[data-car]');
    wrap.hidden = false;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    [prev, next].forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      track.scrollBy({ left: Number(b.dataset.car) * track.clientWidth * .8, behavior: still.matches ? 'auto' : 'smooth' });
    }));
    const items = track.children, ends = new Map([[items[0], prev], [items[items.length - 1], next]]);
    if ('IntersectionObserver' in window) {
      const eio = new IntersectionObserver((es) => es.forEach((e) => ends.get(e.target).setAttribute('aria-disabled', String(e.intersectionRatio > .9))), { root: track, threshold: [0, .9, 1] });
      ends.forEach((_, el) => eio.observe(el));
    }
  }
})();
</script>
</body>
</html>
`);
console.log(`gallery: ${work.length} sites (${showcase.length} showcase) + ${labs.length} labs, ${toolCount} tools → ${OUT}`);
