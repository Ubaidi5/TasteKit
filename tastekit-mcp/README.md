# TasteKit MCP

**Free MCP server that stops AI tools from building generic "AI slop" UI.**

Ask your AI for a page today and you get the same thing every time: a purple gradient, the Inter font, three cards with icons in circles, and copy about "unlocking seamless experiences". TasteKit changes the process:

1. **Interview:** the AI asks you what you're building, who it's for, how it should feel, your references, how much motion you want, and what brand assets and real content you have.
2. **Direction:** it recommends 2–3 of 14 hand-tuned design directions (plus a contrasting wildcard) and you pick one.
3. **Design DNA:** it composes a design for *your* brand from a researched library: a niche playbook (26 niches, real reference sites with their actual fonts and colours), distinctive free fonts (no AI-default fonts), a contrast-checked light/dark palette, and one non-generic pattern per section. Choices are seeded per brand: the same brand always gets the same design, while two coffee shops get different fonts, colours and layouts.
4. **Spec:** it gets a full build spec with fonts and load links, colour tokens, type scale and headline treatment, a page composition with wireframes, niche voice and clichés to avoid, and ready-to-paste animation recipes.
5. **Audit:** before showing you anything, it runs an anti-slop audit on its own code and fixes what it finds.

Works with Claude Code, Claude Desktop, claude.ai, Cursor, Windsurf, VS Code, Codex: any MCP client.

## Install

### Claude Code
```bash
claude mcp add tastekit -- npx -y tastekit-mcp
```

### Claude Desktop / Cursor / Windsurf (JSON config)
```json
{
  "mcpServers": {
    "tastekit": { "command": "npx", "args": ["-y", "tastekit-mcp"] }
  }
}
```
- Claude Desktop: Settings → Developer → Edit Config
- Cursor: `~/.cursor/mcp.json`

### Codex
```toml
# ~/.codex/config.toml
[mcp_servers.tastekit]
command = "npx"
args = ["-y", "tastekit-mcp"]
```

### Remote (by URL)
If someone hosts it (`npm run start:http`), add it as a custom connector: `https://<host>/mcp`. No login needed.

## Use

Just ask for UI as usual: *"Build me a landing page for my bakery."* The AI calls TasteKit automatically. To force it, use the `design` prompt or say *"use TasteKit"*.

## Tools

| Tool | What it does |
|---|---|
| `start_design_brief` | Returns the design interview to run before any code |
| `recommend_directions` | Scores the 14 directions against the brief and returns the top 2 plus a wildcard |
| `list_directions` | Lists every direction |
| `get_design_spec` | Returns the full build spec (design DNA) for the chosen direction, tailored to the brief. `variant` re-rolls |
| `get_niche_playbook` | Researched playbook for a niche: expectations, sections, reference sites, voice, clichés, what converts |
| `get_typography` | Picks distinctive free fonts (verified Google Fonts / Fontshare / OFL) with settings and headline treatments |
| `get_color_palette` | Light + dark palette from a brand colour or one of 22 moods, every text pair WCAG-checked |
| `get_layout_patterns` | Composes a page from non-generic section patterns, or lists every pattern for one section |
| `get_motion_recipes` | Returns 31 copy-paste animation recipes (vanilla CSS/JS, reduced-motion safe) |
| `audit_ui` | Scores code 0–100 for slop patterns (incl. AI-default fonts and the generic hero), motion and accessibility issues, with fixes |

## Claude skills

The same library ships as six Claude skills in [`skills/`](skills/). They work with or without the MCP server, because they include a bundled engine (`skills/tastekit-design/engine/cli.js`):

| Skill | Layer |
|---|---|
| `tastekit-design` | Orchestrator: interview → niche → direction → DNA → build → audit |
| `tastekit-niches` | 26 niche playbooks |
| `tastekit-typography` | Font library, pairings, rules, headline treatments |
| `tastekit-color` | Colour moods and the palette generator |
| `tastekit-layout` | Section patterns with wireframes, grids, page rhythms |
| `tastekit-motion` | Motion recipes and rules |

Install for Claude Code:
```bash
cp -r skills/* ~/.claude/skills/
```

## CLI

```bash
npx -p tastekit-mcp tastekit typography --product "organic coffee shop" --vibe "warm playful"
npx -p tastekit-mcp tastekit spec --direction quiet-luxury --product "..." --vibe "..."
npx -p tastekit-mcp tastekit audit index.html --fonts "Display Font,Body Font"
```

## Directions

Swiss Editorial · Neo-Brutalist Pop · Dev Noir · Quiet Luxury · Warm Organic · Kinetic Studio · Soft Product · Retro Future · Data Terminal · Newsprint · Monochrome Ink · Cinematic Dark · Bento Showcase · Handmade Collage

Each direction defines its fonts, light and dark palettes, shape, layout, components, motion personality and recipes, imagery, copy tone, and a "never do" list.

## Develop

```bash
npm install
npm test          # builds, then runs end-to-end tests over stdio and HTTP
npm run start:http
```

- Library data lives in `library/` (JSON). Raw research → library: `node scripts/import-research.mjs ../research` (validates, normalises, reports gaps).
- `npm run build` compiles and regenerates the skills (`scripts/build-skills.mjs`) from the library, so the MCP and the skills never drift.
- Add a direction: `src/data/directions.ts`. An animation: `src/data/motion.ts`. A colour mood: `src/lib/color.ts`. An audit rule: `src/lib/audit.ts`.

## Roadmap
- More niches and per-niche page templates
- Hosted remote endpoint
- Screenshot-based visual audit
- Community-contributed directions

MIT licensed.
