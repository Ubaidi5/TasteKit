# TasteKit

**Make AI build UI that does not look AI-generated.**

[![npm](https://img.shields.io/npm/v/tastekit-mcp?label=npm)](https://www.npmjs.com/package/tastekit-mcp) ![status: beta](https://img.shields.io/badge/status-beta-orange) [![license: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Ask any AI tool for a website and you get the same page: a purple gradient, the Inter font, and three cards with icons in circles. TasteKit fixes that. It is a free, open source MCP server (plus a set of Claude skills) that gives your AI a design process and a researched design library to build from.

> **TasteKit is in beta.** Phases 1 and 2 are complete, which covers about 60% of the goal. See the [roadmap](#roadmap).

## What it does

When you ask your AI tool for a page, TasteKit changes how it works:

1. **Decide.** You describe the business in a line. TasteKit acts as the creative director: from its niche research it decides the audience, goal, page type, feel, motion level, signature scroll moments and design direction, seeded per brand, and shows you why. Anything you already said wins. (Prefer to choose yourself? Say "ask me first" and it runs a short interview instead.)
2. **Direction.** It picks one of 14 design directions for your brand (or shows you 2–3 plus a wildcard if you want to choose).
3. **Design DNA.** It composes a design for your brand: fonts, a contrast-checked colour palette, a type scale, and one non-generic layout pattern per section. The same brand always gets the same design; two coffee shops get different ones.
4. **Build from a spec.** It builds from a full spec with font links, colour tokens, wireframes, copy guidance and tested animation recipes.
5. **Lint.** Before showing you anything, it checks its own code for AI-default patterns and fixes them.

Everything comes from research on real, professionally designed sites:

| | |
|---|---|
| 26 | niche playbooks (restaurants, SaaS, clinics, fashion, portfolios…) |
| 279 | free fonts with pairings and type rules |
| 196 | section and layout patterns |
| 14 | design directions |
| 82 | DESIGN.md studies used to calibrate sizes, radius, spacing and breakpoints |
| 631 | measured Webflow interactions behind the motion recipes |

## Installation

TasteKit runs locally through `npx`. You need [Node.js 18 or newer](https://nodejs.org). No account or API key.

Every tool below runs the same command: `npx -y tastekit-mcp`.

### Claude Code

```bash
claude mcp add tastekit -- npx -y tastekit-mcp
```

### Claude Desktop

Open **Settings → Developer → Edit Config** and add:

```json
{
  "mcpServers": {
    "tastekit": { "command": "npx", "args": ["-y", "tastekit-mcp"] }
  }
}
```

Restart Claude Desktop.

### Cursor

Add this to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "tastekit": { "command": "npx", "args": ["-y", "tastekit-mcp"] }
  }
}
```

### Google Antigravity

1. In the agent side panel, click **…** → **MCP Servers** → **Manage MCP Servers** → **View raw config**.
2. Add TasteKit to `mcp_config.json`:

```json
{
  "mcpServers": {
    "tastekit": { "command": "npx", "args": ["-y", "tastekit-mcp"] }
  }
}
```

3. Save, then click **Refresh** under Installed MCP Servers. In the Antigravity CLI, run `/mcp` to check it is listed.

The global file is `~/.gemini/config/mcp_config.json`; a workspace can have its own at `.agents/mcp_config.json`. See [Antigravity's MCP docs](https://antigravity.google/docs/mcp).

### VS Code (GitHub Copilot agent mode)

```bash
code --add-mcp "{\"name\":\"tastekit\",\"command\":\"npx\",\"args\":[\"-y\",\"tastekit-mcp\"]}"
```

Or add it to `.vscode/mcp.json` by hand. Note that VS Code uses `servers`, not `mcpServers`:

```json
{
  "servers": {
    "tastekit": { "type": "stdio", "command": "npx", "args": ["-y", "tastekit-mcp"] }
  }
}
```

### Windsurf

Open Cascade's **MCP** menu → **Open MCP config** (or Windsurf Settings → MCP), add the same `mcpServers` block as Cursor, then press refresh.

### OpenAI Codex

```bash
codex mcp add tastekit -- npx -y tastekit-mcp
```

This writes to `~/.codex/config.toml`, which the Codex CLI, IDE extension and app share.

### Gemini CLI

Add the same `mcpServers` block as Cursor to `~/.gemini/settings.json` (all projects) or `.gemini/settings.json` (one project). Run `/mcp` in Gemini CLI to check it is listed.

### Claude skills (no MCP server)

The same library ships as nine Claude skills with a bundled engine, so they work without the MCP server:

```bash
git clone https://github.com/Ubaidi5/TasteKit
cp -r TasteKit/tastekit-mcp/skills/* ~/.claude/skills/
```

### If it does not start on Windows

Some clients cannot run `npx` directly on Windows. Use `cmd` to run it:

```json
{ "command": "cmd", "args": ["/c", "npx", "-y", "tastekit-mcp"] }
```

## Use it

Ask for UI as you normally would:

> Build me a landing page for my bakery in Lahore.

The AI calls TasteKit on its own. To make sure it does, say **"use TasteKit"**. Answer its interview questions with real details; the more it knows about your brand, the less generic the result.

You can also use the CLI without any AI tool:

```bash
npx -p tastekit-mcp tastekit typography --product "organic coffee shop" --vibe "warm playful"
npx -p tastekit-mcp tastekit audit index.html
```

All tools, directions and CLI commands are listed in [tastekit-mcp/README.md](tastekit-mcp/README.md).

## Examples

Pages built with TasteKit, in this repo. On every push to `main`, a GitHub Pages workflow publishes each folder plus a gallery page with live previews (`.github/workflows/pages.yml`). To add a site, add a folder with an `index.html`. Locally: `node scripts/build-gallery.mjs` writes the same site to `_site/`.

**Motion Stories Lab** (`motion-stories-lab/`) runs every scroll-driven product story as a working demo on a desktop and a phone stage: ingredients falling into a bowl, a burger building itself, a can turning through its flavours, a colourway slider, a film scrubbed on a canvas, a villa walked room by room. Each card has a scrub, a reduced-motion preview, the asset prompts to make it in your own image or video tool (TasteKit plans assets, it never generates them) and the full recipe; the dialog plays it inside a real scrolling page. It is generated by `npm run build`.

**Backgrounds Lab** (`backgrounds-lab/`) runs every surface a section can sit on, live and full-bleed, in the recipe's own code: paper grain, halftone, a tonal wash, a sky that follows the clock, dot grids, contours, a spotlight, a liquid gradient and silk folds on the GPU, a starfield, dither and ASCII, photo and film with their scrim, frosted glass, terrazzo and marble. A palette switcher recolours them all from five real directions, "text on top" shows the copy with its checked contrast ratio, a reduced-motion toggle shows each still frame, living tiles show their frame rate and cost, and each opens at desktop and phone size with its code to copy. It is generated by `npm run build`.

**Moments Lab** (`moments-lab/`) shows every signature scroll moment running the exact recipe code: layered rise, pinned photo stack, counter-scrolling columns, scrubbed statement, index with floating preview, zoom-through hero, stacked sections and the horizontal rail. It is generated by `npm run build`.

**Brief Playground** (`playground/`) runs the engine in the browser: type a one-line brief and see the niche and direction it decides (with its reasons), every section of the page in order with the recipe picked for it and its phone plan, what it left out and why, and the type pairing and palette set live on the background it picked. `?q=` carries the brief, so a result can be shared. Built by `npm run build` (`tastekit-mcp/scripts/build-playground.mjs` bundles `decide → composeDNA` with esbuild; the library is fetched as JSON).

| Folder | Brand |
|---|---|
| `bachat/` | Halal round-up savings app |
| `kaarvan/` | Handwoven khaddar store |
| `khaka/` | Architecture and interiors studio |
| `dera71/` | Nihari and biryani restaurant |
| `muskaan/` | Dental clinic |
| `jugaadlab/` | Robotics and coding classes for kids |
| `designer-portfolio/` | Product designer portfolio |
| `goofyjin/`, `ringsix/`, `safar/` | Coffee, boxing gym, travel |

## Roadmap

TasteKit is in **beta**.

- [x] **Phase 1: design foundations.** Niche playbooks, typography, colour and layout systems measured from real templates, copy and imagery guidance, optional visual styles, and component sizes calibrated from 82 DESIGN.md studies.
- [x] **Phase 2: motion.** Patterns from award-winning sites, 631 measured Webflow interactions and tested WebGL recipes.
- [ ] **What's next (the remaining ~40%).** More niches and per-niche page templates, a hosted remote endpoint, a screenshot-based visual audit, and community-contributed directions.

## Contributing

```bash
cd tastekit-mcp
npm install
node scripts/import-research.mjs   # research/ → library/
npm run build                      # compile + regenerate skills/
npm test                           # unit tests + MCP end-to-end (stdio and HTTP)
```

The raw research lives in `research/` and the generated design data in `tastekit-mcp/library/`. Issues and pull requests are welcome, especially new niches and directions.

## License

MIT. Built by [KarachiSol](https://karachisol.com).
