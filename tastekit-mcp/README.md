# TasteKit MCP, by KarachiSol

**A free MCP server that stops AI tools from building generic "AI slop" UI.**

A free, open source (MIT) product from [KarachiSol](https://karachisol.com/products/tastekit), a small product studio in Karachi.

Ask an AI for a page and you usually get the same thing: a purple gradient, the Inter font, three cards with icons in circles, and copy about "unlocking seamless experiences". TasteKit gives the AI a design process and a researched library to build from:

0. **Ask.** When the request lacks facts the page needs (the name, photos, prices, channels, address and hours, reviews), `decide_design` opens with at most six questions for the client, to ask in one message before building. The answers go back in `content` and `brand`.
1. **Decide.** `decide_design` takes the user's one-line request and decides the brief (audience, goal, page type, feel, motion, theme), one of 14 design directions, the recipe for every section and the background, from 26 researched niche playbooks. Choices are seeded per brand: the same brand always gets the same design, two coffee shops get different ones. Anything the user said wins.
2. **Spec.** It returns the decision table and one build spec: fonts with load links, a contrast-checked palette with shade scales, the type system, shape and component sizes, page composition with wireframes, the chosen nav, hero, section and footer recipes with phone plans, motion, imagery, background, copy rules and "never do" lists. Recipe details are fetched on demand with the exact call the spec names, such as `get_story_catalog({ id: "pinned-chapters" })`.
3. **Lint and check.** `audit_ui` checks the code for known AI-default patterns, motion and accessibility issues. Given `brief` (the request plus the client's answers), it also flags figures the client never gave: counts, ratings, prices, percentages, 'since' years and phone numbers. `tastekit check page.html` opens the built page at 320, 768 and 1440px. It reports sideways scroll, boxes off the screen or cut by their parent, `[REPLACE]` in display type and broken images. It needs Playwright. These are lints, not a quality score.

Works with any MCP client: Claude Code, Claude Desktop, Cursor, Windsurf, VS Code, Codex, Gemini CLI, Antigravity.

**See it:** [gallery and showcase sites](https://tastekit.karachisol.com/) · [Brief Playground](https://tastekit.karachisol.com/playground/) (the engine in your browser) · [repository](https://github.com/Ubaidi5/TasteKit)

## Install

**Hosted (no install, always the latest):** `claude mcp add --transport http tastekit https://mcp.karachisol.com/tastekit`, or add `https://mcp.karachisol.com/tastekit` as a custom connector in claude.ai, Claude Desktop or Cursor. Your brief is sent to the server to be answered; the server keeps nothing.

**Local:** needs Node.js 18+. No account or API key.

### Claude Code
```bash
claude mcp add tastekit -- npx -y tastekit-mcp@latest
```

### Claude Desktop, Cursor, Windsurf, Gemini CLI, Antigravity (JSON config)
```json
{
  "mcpServers": {
    "tastekit": { "command": "npx", "args": ["-y", "tastekit-mcp@latest"] }
  }
}
```
- Claude Desktop: Settings → Developer → Edit Config
- Cursor: `~/.cursor/mcp.json` or `.cursor/mcp.json`
- Gemini CLI: `~/.gemini/settings.json` or `.gemini/settings.json`
- Antigravity: `~/.gemini/config/mcp_config.json`

### VS Code
`.vscode/mcp.json` uses `servers`:
```json
{
  "servers": {
    "tastekit": { "type": "stdio", "command": "npx", "args": ["-y", "tastekit-mcp@latest"] }
  }
}
```

### Codex
```bash
codex mcp add tastekit -- npx -y tastekit-mcp@latest
```

### Windows
If the client cannot run `npx` directly: `{ "command": "cmd", "args": ["/c", "npx", "-y", "tastekit-mcp@latest"] }`.

### Remote (by URL)
`npm run start:http` serves the same tools over Streamable HTTP at `http://localhost:3333/mcp` (`PORT` changes the port). Add a hosted copy as a custom connector at `https://<host>/mcp`. No login.

**Updating:** `npx -y tastekit-mcp@latest` gets the newest release when the client starts. Without `@latest`, `npx` may keep an old cached copy. Check with `npx -y -p tastekit-mcp@latest tastekit --version`; 0.3.0 has 28 tools, including `decide_design`.

## Use

Ask for UI as usual: *"Build me a landing page for my bakery."* The AI calls TasteKit on its own. To force it, say *"use TasteKit"* or use the `design` prompt (argument: `request`), which runs the interview flow.

## Tools

29 tools. `variant` (integer ≥ 0) re-rolls choices for the same brand wherever it appears; `directionId` makes a single-layer tool give the same answer the spec gives for that direction.

### Decide and build

| Tool | Parameters | What it does |
|---|---|---|
| `decide_design` | `request`, `variant?`, any [brief field](#brief-fields) (all optional) | Default entry point. Decides the brief and direction, returns the decision table and the full spec |
| `start_design_brief` | `request?` | The design interview, only when the user wants to choose themselves |
| `recommend_directions` | brief fields (`product`, `vibe` required) | The 2 best-fitting directions plus a wildcard, with fonts, colour mood and hero for each, and optional visual styles |
| `list_directions` | none | Every direction with id, tagline and best use |
| `get_design_spec` | `directionId`, `variant?`, brief fields (`product`, `vibe` required) | The full build spec for a chosen direction |
| `audit_ui` | `code`, `directionId?`, `fonts?`, `brief?` | Lints UI code (HTML/JSX/CSS/Vue/Svelte) for AI-slop patterns, missing reduced motion and basic accessibility issues |

### Section catalogs

Each takes one optional parameter, `id`. No `id` lists every recipe; a recipe id returns it in full with its wireframe or code; a family id or niche id filters the list. `decide_design` already picks one per section; use these to read a recipe in full or switch (then pass the matching brief field).

| Tool | Section | Recipes / families | Extra filters for `id` | Brief field |
|---|---|---|---|---|
| `get_nav_catalog` | Header and its phone menu | 23 / 8 | | `nav` |
| `get_hero_catalog` | Hero | 29 / 14 | | `hero` |
| `get_features_catalog` | Features, services, amenities | 20 / 7 | | `features` |
| `get_process_catalog` | How it works, steps, schedule | 23 / 7 | | `process` |
| `get_stats_catalog` | Numbers and key figures (only with real figures) | 24 / 8 | | `stats` |
| `get_work_catalog` | Portfolio, gallery, listings, collection, dishes, before and after, films | 23 / 8 | kind (e.g. `beforeAfter`) | `work` |
| `get_team_catalog` | Team, about, founder, doctors, partners, careers | 23 / 7 | | `team` |
| `get_pricing_catalog` | Plans, packages, price lists, membership, tickets, fees | 24 / 7 | | `pricing` |
| `get_testimonials_catalog` | Quotes, reviews, stories, results | 23 / 8 | | `testimonials` |
| `get_faq_catalog` | FAQ (only with real questions) | 23 / 8 | | `faq` |
| `get_contact_catalog` | Contact, booking, reservations, enquiries, WhatsApp, visit us, branches, RSVP, donate | 23 / 8 | action (e.g. `reserve`), channel (e.g. `whatsapp`) | `contact` |
| `get_footer_catalog` | Footer | 16 / 8 | | `footer` |
| `get_story_catalog` | Motion stories: scroll-driven product stories, with image and video prompts for your own tools (TasteKit never generates assets) | 21 / 8 | object (e.g. `drink`), engine (e.g. `canvas-frames`) | `story` |
| `get_background_catalog` | Backgrounds, from paper grain to living canvas and WebGL surfaces, recoloured from the palette tokens | 24 / 8 | kind (`static`, `reactive`, `living`), engine (`css`, `svg`, `css-js`, `canvas`, `webgl`, `video`) | `background` |

**Section code.** `get_section_code` (`ids`: one recipe id or up to four, comma-separated) returns the lab's own working HTML/CSS for any recipe of the twelve section catalogs above, desktop (a 1440×900 stage) and phone (375px). The spec lists the exact calls for the page's sections. The builder keeps the composition and swaps in the spec's tokens and the client's content. The tool answers four ids per call and the spec splits its list to match; the CLI `tastekit code <id,id,…>` answers them all at once.

### Single layers

| Tool | Parameters | What it does |
|---|---|---|
| `get_niche_playbook` | `niche?` (id or free text) | A niche's expectations, sections, reference sites with their fonts and colours, voice, clichés and what converts. No args: the 26 niches |
| `get_typography` | `product`, `vibe`, `audience?`, `brand?`, `directionId?`, `variant?` | Free fonts from a verified library with load links, settings, headline treatments and the type system |
| `get_color_palette` | `product?`, `vibe?`, `brand?` (hex), `mood?`, `directionId?`, `variant?` | Primary, secondary and neutral 50–950 scales plus light/dark tokens, every text pair WCAG-checked. No args: the 22 moods |
| `get_layout_patterns` | `product?`, `vibe?`, `section?`, `directionId?`, `variant?` | A page composition with one non-generic pattern per section, or every pattern for one section type |
| `get_motion_recipes` | `ids?` | No ids: the catalog. With ids: the code, phone and reduced-motion notes, and the motion never-do list |
| `get_imagery` | `product`, `vibe`, `motion?`, `style?`, `directionId?`, `variant?` | Image budget, shot list with search queries, one treatment and one frame, photo sourcing without API keys, `data-replace` labels, graphic motifs and placeholder |
| `get_copy_guide` | `product`, `vibe`, `content?`, `directionId?`, `variant?` | Voice, headline and section-head shape measured on real homepages, niche patterns, and the structural tells of AI copy with fixes |
| `get_visual_style` | `id?`, `product?`, `vibe?` | 11 optional styles (glassmorphism, liquid glass, aurora, minimalism, neumorphism, claymorphism, neubrutalism, bento, skeuomorphism, flat, Material 3): list, one recipe, or suggestions. Applied only when the user asks |

## Brief fields

Used by `decide_design` (all optional), `recommend_directions` and `get_design_spec` (`product` and `vibe` required). The CLI takes each as `--<field>`.

| Field | Meaning |
|---|---|
| `product` | What it is and what the page is for |
| `vibe` | How it should feel, in about three words |
| `audience` | Who will use it |
| `goal` | The one action or feeling the visitor should leave with |
| `pageType` | Landing page, portfolio, dashboard… |
| `references` | Sites or brands the user loves or hates |
| `theme` | `light`, `dark`, `both` or `you decide` |
| `motion` | `none`, `subtle`, `expressive` or `cinematic` |
| `brand` | Existing brand colours (hex), logo, fonts |
| `content` | Real copy and assets the user provided |
| `stack` | Single HTML file, React + Tailwind, Next.js… |
| `style` | An optional visual style the user asked for, or `none` / `you decide` |
| `niche` | Forces the niche when the guess is wrong: a niche id (`saas`, `ai-product`, `law-consulting`, `restaurant`…) or its name |
| `nav`, `hero`, `features`, `process`, `stats`, `work`, `team`, `pricing`, `testimonials`, `faq`, `contact`, `footer` | A section recipe from its catalog: recipe id, family id or name. Empty lets TasteKit pick (and leave out sections the brief cannot back up) |
| `story` | A motion story recipe, family or name, or `none` |
| `background` | A background recipe, family or name, or `none` for a plain page |

## CLI

```bash
npx -p tastekit-mcp@latest tastekit decide "Hisaab AI, AI bookkeeping app for freelancers, Rs 1,500 a month"
npx -p tastekit-mcp@latest tastekit spec --direction quiet-luxury --product "..." --vibe "..."
npx -p tastekit-mcp@latest tastekit audit index.html --fonts "Display Font,Body Font"
```

| Command | What it does |
|---|---|
| `decide "<request>" [--niche id] [brief flags]` | Decide the brief and direction, then print the full spec |
| `spec --direction --product --vibe [brief flags]` | Full design spec for a chosen direction |
| `directions [--product --vibe]` | List directions, or recommend them for a brief |
| `niche [id\|text]` | Niche playbook (no argument: list) |
| `typography --product --vibe` | Fonts for a brand |
| `palette [--product --vibe --brand --mood]` | Light/dark palette and shades (no arguments: list moods) |
| `layout (--product \| --section X)` | Page composition, or section patterns |
| `copy --product --vibe [--content]` | Voice, headline shape, patterns, AI-copy tells |
| `imagery --product --vibe [--motion]` | Image budget, shot list, treatment, motifs |
| `style [id] [--product --vibe]` | Visual styles: list, one recipe, or suggestions |
| `recipes [ids...]` | Motion recipes |
| `nav`, `hero`, `features`, `process`, `stats`, `work`, `team`, `pricing`, `testimonials`, `faq`, `contact`, `footer`, `story`, `backgrounds` `[id\|family\|niche…]` | Section catalogs, with the same filters as the MCP tools |
| `audit <files> [--fonts "A,B"] [--brief "…"]` | Anti-slop lint, plus the facts check with `--brief` (exit code 2 on errors) |
| `check <file\|url> [--widths 320,768,1440]` | Opens the page in Chromium and lists sideways scroll, boxes off screen, `[REPLACE]` in display type and broken images (exit code 1 on findings; needs Playwright). `check --script` prints the same check as browser JS |

`--variant N` re-rolls choices for the same brand. `tastekit` with no command prints the help.

## Claude skills

The same library ships as nine Claude skills in [`skills/`](https://github.com/Ubaidi5/TasteKit/tree/main/tastekit-mcp/skills). They work with or without the MCP server, because they include a bundled engine (`skills/tastekit-design/engine/cli.js`, the same commands as the CLI):

| Skill | Layer |
|---|---|
| `tastekit-design` | Orchestrator: decide → spec → build → audit |
| `tastekit-niches` | 26 niche playbooks |
| `tastekit-typography` | Font library, pairings, type systems, headline treatments |
| `tastekit-color` | Colour moods, the palette generator and colour systems |
| `tastekit-layout` | Section patterns and the nav, hero, features, how-it-works, pricing, stats, work, team, FAQ, contact, testimonials and footer catalogs |
| `tastekit-motion` | Motion systems, recipes, signature moments and motion stories |
| `tastekit-copy` | Copy shape, patterns and AI-copy tells |
| `tastekit-imagery` | Image budgets, sourcing, treatments, frames, motifs and backgrounds |
| `tastekit-styles` | Optional visual styles (glass, bento, brutalism…) |

Install for Claude Code: `cp -r skills/* ~/.claude/skills/`.

## Directions

Swiss Editorial · Neo-Brutalist Pop · Dev Noir · Quiet Luxury · Warm Organic · Kinetic Studio · Soft Product · Retro Future · Data Terminal · Newsprint · Monochrome Ink · Cinematic Dark · Bento Showcase · Handmade Collage

Each defines its fonts, light and dark palettes, shape, layout, components, motion personality, imagery, copy tone and a "never do" list.

## Labs

Every catalog runs live on the project site, each recipe at desktop and phone size:
[Nav](https://tastekit.karachisol.com/nav-lab/) ·
[Hero](https://tastekit.karachisol.com/hero-lab/) ·
[Motion Stories](https://tastekit.karachisol.com/motion-stories-lab/) ·
[Backgrounds](https://tastekit.karachisol.com/backgrounds-lab/) ·
[Stats](https://tastekit.karachisol.com/stats-lab/) ·
[Gallery](https://tastekit.karachisol.com/gallery-lab/) ·
[Features](https://tastekit.karachisol.com/features-lab/) ·
[How It Works](https://tastekit.karachisol.com/how-it-works-lab/) ·
[Team](https://tastekit.karachisol.com/team-lab/) ·
[Pricing](https://tastekit.karachisol.com/pricing-lab/) ·
[Testimonials](https://tastekit.karachisol.com/testimonials-lab/) ·
[FAQ](https://tastekit.karachisol.com/faq-lab/) ·
[Contact](https://tastekit.karachisol.com/contact-lab/) ·
[Footer](https://tastekit.karachisol.com/footer-lab/) ·
[Moments](https://tastekit.karachisol.com/moments-lab/)

## Develop

```bash
npm ci
npm test            # build, unit tests, then end-to-end tests over stdio and HTTP
npm run start:http
```

- Library data lives in `library/` (JSON). Raw research → library: `node scripts/import-research.mjs ../research` (validates, normalises, reports gaps).
- `npm run build` compiles, regenerates the skills from the library (`scripts/build-skills.mjs`) so the MCP server and the skills never drift, and rebuilds the labs and the Brief Playground.
- Tools are registered in `src/server.ts`. Directions: `src/data/directions.ts`. Section catalogs: one file each in `src/data/` (data) and `src/lib/` (picker and formatter). Motion: `src/data/motion.ts`. Colour moods: `src/lib/color.ts`. Audit rules: `src/lib/audit.ts`.

Changes by release: [CHANGELOG.md](https://github.com/Ubaidi5/TasteKit/blob/main/CHANGELOG.md).

TasteKit is free. Want the site built for you? [Hire KarachiSol](https://karachisol.com/contact?topic=project). Feedback: [karachisol.com/contact](https://karachisol.com/contact?topic=tastekit).

MIT licensed.
