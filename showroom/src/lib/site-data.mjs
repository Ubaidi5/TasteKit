// Everything the home page shows, read from the repo at build time: the demo sites (name, one line, palette and the
// preview stills), the labs, the tool count and the install snippets. Run from showroom/ (Astro builds there).
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { LABS as LAB_GROUPS } from "../../../scripts/shell.mjs";
import { COMPARE, LABS, siteDirs, workDirs } from "../../../scripts/sites.mjs";

export const ROOT = resolve(process.cwd(), "..");
// The hosted MCP server. One place to change it when the domain moves.
export const MCP_URL = "https://mcp.karachisol.com/tastekit";
export const GITHUB = "https://github.com/Ubaidi5/TasteKit";
// The six showcase sites lead the grid, newest first; every other site follows, A to Z.
const SHOWCASE = ["attarhouse", "smashbros", "zameen-dha", "qanoon", "hisaab-ai", "parhai"];
// Tools the MCP server exposes, used when tastekit-mcp/src/server.ts can't be read.
const TOOLS_FALLBACK = 29;
export const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];

const unent = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" })[e]);
const meta = (html, re) => unent((html.match(re)?.[1] ?? "").replace(/\s+/g, " ").trim());

/** The site's colour tokens from :root, distinct, in the order the site declares them (at most six). */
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

const PREVIEWS = join(ROOT, "previews");
export const hasPreview = (f) => existsSync(join(PREVIEWS, f));

const all = siteDirs(ROOT).map((d) => {
  const html = readFileSync(join(ROOT, d, "index.html"), "utf8");
  const title = meta(html, /<title>([^<]*)<\/title>/i) || d;
  const [name, ...rest] = title.split(/\s+[·—–|]\s+|,\s+/);
  return { dir: d, name: name.trim(), line: rest.join(", ").trim(), palette: paletteOf(html), lab: LABS[d] ?? 0 };
});
const workSet = new Set(workDirs(ROOT));
export const work = all.filter((s) => workSet.has(s.dir));
export const showcase = SHOWCASE.map((d) => work.find((s) => s.dir === d)).filter(Boolean);
export const earlier = work.filter((s) => !SHOWCASE.includes(s.dir));
export const hasCompare = all.some((s) => s.dir === COMPARE);
export const labs = LAB_GROUPS.flatMap((g) => g.labs).filter((l) => all.some((s) => s.dir === l.href && s.lab));
export const recipeCount = (() => {
  try { return Object.keys(JSON.parse(readFileSync(join(ROOT, "tastekit-mcp/library/renders.json"), "utf8")).recipes).length; } catch { return 274; }
})();
export const toolCount = (() => {
  try { return readFileSync(join(ROOT, "tastekit-mcp/src/server.ts"), "utf8").match(/\.registerTool\(/g)?.length || TOOLS_FALLBACK; } catch { return TOOLS_FALLBACK; }
})();

// "Add it to your AI tool": one panel per client. Each snippet was checked against the client's docs in December
// 2026; re-check them when a client changes:
//   Claude Code  `claude mcp add --help` (also run)        Claude.ai    support.claude.com/en/articles/11175166
//   ChatGPT      help.openai.com/en/articles/12584461      Cursor       .cursor/mcp.json docs (cursor.com/docs/context/mcp)
//   VS Code      code.visualstudio.com/docs/copilot/reference/mcp-configuration
//   Windsurf     docs.windsurf.com/plugins/cascade/mcp     Gemini CLI   github.com/google-gemini/gemini-cli docs/tools/mcp-server.md (also run)
//   Codex        developers.openai.com/codex/mcp (also run) Groq         console.groq.com/docs/tool-use/remote-mcp
//   Local        `npx -y tastekit-mcp@latest` (run: 29 tools over stdio)
// `where` is where the snippet goes; `then` is how to start once it is added.
export const CLIENTS = [
  { id: "claude-code", name: "Claude Code", kind: "CLI", where: "Run this in a terminal. Claude Code connects to the hosted server; nothing is installed.",
    code: `claude mcp add --transport http tastekit ${MCP_URL}`, copy: "Copy command" },
  { id: "claude", name: "Claude.ai & Desktop", kind: "Connector", where: "In Claude, open Customize → Connectors, choose Add custom connector and paste this URL. It then works on the web and in Claude Desktop.",
    code: MCP_URL, copy: "Copy URL" },
  { id: "chatgpt", name: "ChatGPT", kind: "Connector", where: "On ChatGPT web (Business, Enterprise and Edu workspaces), open Plugins, press + and choose Add custom MCP server, then paste this URL.",
    code: MCP_URL, copy: "Copy URL" },
  { id: "cursor", name: "Cursor", kind: "mcp.json", where: "Add this to ~/.cursor/mcp.json, or to .cursor/mcp.json in one project.",
    code: JSON.stringify({ mcpServers: { tastekit: { url: MCP_URL } } }, null, 2), copy: "Copy JSON" },
  { id: "vscode", name: "VS Code", kind: "CLI", where: "Run this in a terminal to add the server to VS Code, for Copilot agent mode.",
    code: `code --add-mcp '${JSON.stringify({ name: "tastekit", type: "http", url: MCP_URL })}'`, copy: "Copy command" },
  { id: "windsurf", name: "Windsurf", kind: "mcp_config.json", where: "Add this to Windsurf's mcp_config.json and refresh the MCP list. Windsurf reads serverUrl, not url.",
    code: JSON.stringify({ mcpServers: { tastekit: { serverUrl: MCP_URL } } }, null, 2), copy: "Copy JSON" },
  { id: "gemini", name: "Gemini CLI", kind: "CLI", where: "Run this in a terminal. --scope user makes TasteKit available in every folder.",
    code: `gemini mcp add --transport http --scope user tastekit ${MCP_URL}`, copy: "Copy command" },
  { id: "codex", name: "Codex", kind: "CLI", where: "Run this in a terminal. It goes into ~/.codex/config.toml, for the Codex CLI and IDE extension.",
    code: `codex mcp add tastekit --url ${MCP_URL}`, copy: "Copy command" },
  { id: "groq", name: "Groq API", kind: "Developers", where: "For developers on the Groq API: pass TasteKit as a remote MCP tool in a Responses API request.",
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
  }'`, copy: "Copy request" },
  { id: "local", name: "Local", kind: "stdio", where: "Prefer it on your machine? Any MCP client that runs a command can start TasteKit with this (Node 18 or newer).",
    code: "npx -y tastekit-mcp@latest", copy: "Copy command" },
];

/** The first thing to say to your AI once TasteKit is added. */
export const FIRST_PROMPT = "Use TasteKit to design a one-page website for my business: a bakery in Lahore that takes custom cake orders on WhatsApp. Ask me what you need first, then build it from TasteKit's section code and run its checks.";
