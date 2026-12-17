# TasteKit by KarachiSol

**Make AI build UI that does not look AI-generated.**

A free, open source (MIT) product from [KarachiSol](https://karachisol.com/products/tastekit), a small product studio in Karachi.

[![npm](https://img.shields.io/npm/v/tastekit-mcp?label=npm)](https://www.npmjs.com/package/tastekit-mcp) ![status: beta](https://img.shields.io/badge/status-beta-orange) [![license: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Ask an AI tool for a website and you usually get the same page: a purple gradient, the Inter font, a centred hero with two buttons and three cards with icons in circles. TasteKit is a free, open source MCP server (also shipped as Claude skills and a CLI) that gives the AI a design process and a researched design library to build from.

**Live site:** [tastekit.karachisol.com](https://tastekit.karachisol.com/) has the gallery of sites built with it, the [Brief Playground](https://tastekit.karachisol.com/playground/) and a lab for every section catalog.

> TasteKit is in beta. See the [roadmap](#roadmap) and the [changelog](CHANGELOG.md).

## How it works

0. **Ask.** When your one line leaves out facts the page needs (the name, photos, prices, how to reach you, address and hours, reviews), `decide_design` first lists at most six questions. Your AI asks them in one message and calls again with your answers. Say "you decide" to skip: every gap then stays a marked placeholder, never an invented fact.
1. **Decide.** You describe the business in one line. `decide_design` acts as the creative director: from its niche research it decides the audience, goal, page type, feel, motion level, theme, design direction, the recipe for every section and the background, seeded per brand, and shows the reason for each choice. Anything you already said wins. If you would rather choose yourself, say "ask me first" and it runs a short interview instead.
2. **Spec.** It returns one build spec: fonts with load links, contrast-checked colour tokens and shade scales, type system, shape and component sizes, page composition with wireframes, the chosen nav, hero, section and footer recipes with their phone plans, motion, imagery plan, background, copy rules and a "never do" list. Full recipe details are fetched on demand with the tool the spec names (for example `get_nav_catalog({ id: "utility-strip" })`), which keeps the spec short.
3. **Build.** The AI builds strictly from the spec.
4. **Lint and check.** `audit_ui` checks the code for known AI-default patterns, motion and accessibility issues. Given the brief and your answers, it also flags any number on the page you never gave. `tastekit check page.html` opens the page at 320, 768 and 1440px and lists what a visitor would hit: sideways scroll, cut-off boxes, `[REPLACE]` in headlines and broken images. These are lints, not a quality score.
5. **Steer.** You change things in plain words ("calmer", "darker", "less motion") or ask for another take (`variant`).

The same brand always gets the same design; two coffee shops get different ones.

## What is in the library

| | |
|---|---|
| 26 | niche playbooks (restaurants, SaaS, clinics, law firms, nonprofits, portfolios…) |
| 14 | design directions |
| 279 | free fonts (Google Fonts, Fontshare, OFL) in 173 pairings, with type rules |
| 22 | colour moods; palettes with 50–950 shade scales and WCAG-checked text pairs |
| 196 | layout patterns across 20 section types |
| 11 | optional visual styles (glass, bento, neubrutalism…) |
| 92 | motion recipes, including 8 signature scroll moments |
| 82 | DESIGN.md studies used to calibrate sizes, radius, spacing and breakpoints |
| 631 | measured Webflow interactions behind the motion rules |

Section catalogs (complete recipes with a phone plan, motion and accessibility notes):

| Catalog | Recipes | Families | Lab |
|---|---|---|---|
| Nav (header + phone menu) | 23 | 8 | [Nav Lab](https://tastekit.karachisol.com/nav-lab/) |
| Hero | 29 | 14 | [Hero Lab](https://tastekit.karachisol.com/hero-lab/) |
| Motion stories (scroll-driven product stories, with asset prompts) | 21 | 8 | [Motion Stories Lab](https://tastekit.karachisol.com/motion-stories-lab/) |
| Backgrounds (the surface sections sit on) | 24 | 8 | [Backgrounds Lab](https://tastekit.karachisol.com/backgrounds-lab/) |
| Stats | 24 | 8 | [Stats Lab](https://tastekit.karachisol.com/stats-lab/) |
| Work / gallery | 23 | 8 | [Gallery Lab](https://tastekit.karachisol.com/gallery-lab/) |
| Features | 20 | 7 | [Features Lab](https://tastekit.karachisol.com/features-lab/) |
| How it works | 23 | 7 | [How It Works Lab](https://tastekit.karachisol.com/how-it-works-lab/) |
| Team / about | 23 | 7 | [Team Lab](https://tastekit.karachisol.com/team-lab/) |
| Pricing | 24 | 7 | [Pricing Lab](https://tastekit.karachisol.com/pricing-lab/) |
| Testimonials | 23 | 8 | [Testimonials Lab](https://tastekit.karachisol.com/testimonials-lab/) |
| FAQ | 23 | 8 | [FAQ Lab](https://tastekit.karachisol.com/faq-lab/) |
| Contact / booking | 23 | 8 | [Contact Lab](https://tastekit.karachisol.com/contact-lab/) |
| Footer | 16 | 8 | [Footer Lab](https://tastekit.karachisol.com/footer-lab/) |
| Signature scroll moments | 8 | | [Moments Lab](https://tastekit.karachisol.com/moments-lab/) |

## Installation

### Hosted: nothing to install, always up to date

```bash
claude mcp add --transport http tastekit https://mcp.karachisol.com/tastekit
```

In claude.ai, Claude Desktop, Cursor or any client that takes a remote MCP server, add a custom connector with the URL `https://mcp.karachisol.com/tastekit`. Every release reaches you without doing anything. Your brief is sent to the server to be answered; the server is stateless and keeps nothing. The older address, `https://taste-kit.vercel.app/mcp`, is the same server and keeps working.

### Local

TasteKit runs locally through `npx`. You need [Node.js 18 or newer](https://nodejs.org). No account or API key. Every client below runs the same command: `npx -y tastekit-mcp@latest`.

### Claude Code

```bash
claude mcp add tastekit -- npx -y tastekit-mcp@latest
```

### Claude Desktop

Open **Settings → Developer → Edit Config** and add:

```json
{
  "mcpServers": {
    "tastekit": { "command": "npx", "args": ["-y", "tastekit-mcp@latest"] }
  }
}
```

Restart Claude Desktop.

### Cursor

Add the same `mcpServers` block to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project).

### Google Antigravity

1. In the agent side panel, click **…** → **MCP Servers** → **Manage MCP Servers** → **View raw config**.
2. Add the same `mcpServers` block to `mcp_config.json`.
3. Save, then click **Refresh** under Installed MCP Servers. In the Antigravity CLI, run `/mcp` to check it is listed.

The global file is `~/.gemini/config/mcp_config.json`; a workspace can have its own at `.agents/mcp_config.json`. See [Antigravity's MCP docs](https://antigravity.google/docs/mcp).

### VS Code (GitHub Copilot agent mode)

```bash
code --add-mcp "{\"name\":\"tastekit\",\"command\":\"npx\",\"args\":[\"-y\",\"tastekit-mcp@latest\"]}"
```

Or add it to `.vscode/mcp.json` by hand. VS Code uses `servers`, not `mcpServers`:

```json
{
  "servers": {
    "tastekit": { "type": "stdio", "command": "npx", "args": ["-y", "tastekit-mcp@latest"] }
  }
}
```

### Windsurf

Open Cascade's **MCP** menu → **Open MCP config** (or Windsurf Settings → MCP), add the same `mcpServers` block, then press refresh.

### OpenAI Codex

```bash
codex mcp add tastekit -- npx -y tastekit-mcp@latest
```

This writes to `~/.codex/config.toml`, which the Codex CLI, IDE extension and app share.

### Gemini CLI

Add the same `mcpServers` block to `~/.gemini/settings.json` (all projects) or `.gemini/settings.json` (one project). Run `/mcp` to check it is listed.

### Claude skills (no MCP server)

The same library ships as nine Claude skills with a bundled engine, so they work without the MCP server:

```bash
git clone https://github.com/Ubaidi5/TasteKit
cp -r TasteKit/tastekit-mcp/skills/* ~/.claude/skills/
```

### Windows

Some clients cannot run `npx` directly on Windows. Run it through `cmd`:

```json
{ "command": "cmd", "args": ["/c", "npx", "-y", "tastekit-mcp@latest"] }
```

### Updating and checking your version

`npx -y tastekit-mcp@latest` fetches the newest release each time your client starts the server. If your config says `tastekit-mcp` without `@latest`, `npx` can keep running an old cached copy: add `@latest` and restart the client.

To see which version you have, run `npx -y -p tastekit-mcp@latest tastekit --version` (it prints e.g. `0.4.1`), or ask your AI to list the TasteKit tools: 0.4 has 29, including `decide_design`, the section catalogs (`get_hero_catalog` and the rest) and `get_section_code`. If you only see 13, you are on 0.2.0.

When a newer release is out, a local TasteKit says so once, at the top of its first answer: "TasteKit 0.4.0 is available… use `npx -y tastekit-mcp@latest`". The check is a single request to the public npm registry at start-up and sends nothing about you or your brief. Turn it off with the environment variable `TASTEKIT_NO_UPDATE_CHECK=1`.

To run straight from a clone instead (always the newest `main`):

```bash
git clone https://github.com/Ubaidi5/TasteKit && cd TasteKit/tastekit-mcp
npm ci && npm run build
claude mcp add tastekit -- node "$PWD/dist/index.js"
```

After a `git pull`, run `npm run build` again and restart the client.

## Use it

Ask for UI as you normally would:

> Build me a landing page for my bakery in Lahore.

The AI calls TasteKit on its own. To make sure it does, say **"use TasteKit"** or use the `design` prompt. Give real details (prices, phone or WhatsApp, real photos, team names): TasteKit only builds sections and channels the brief can back up, and never invents a phone number, address or figure.

## MCP tools (29)

Full parameters are in [tastekit-mcp/README.md](tastekit-mcp/README.md#tools).

**Decide and build**

| Tool | What it does |
|---|---|
| `decide_design` | Default entry point. Takes the request verbatim (plus any brief fields), decides the whole brief and direction, returns the decision table and the full build spec |
| `start_design_brief` | The short design interview, only when the user wants to choose themselves |
| `recommend_directions` | Scores the 14 directions against a brief: the best 2 plus a wildcard |
| `list_directions` | Every direction with its tagline and best use |
| `get_design_spec` | The full build spec for a chosen direction and brief |
| `audit_ui` | Lints UI code for AI-default patterns, motion and accessibility issues |

**Section catalogs** (each takes an optional `id`: no id lists all, a recipe id returns it in full, a family or niche id filters)

| Tool | Section |
|---|---|
| `get_nav_catalog` | Header and its phone menu |
| `get_hero_catalog` | Hero |
| `get_features_catalog` | Features, services, amenities |
| `get_process_catalog` | How it works, steps, schedule |
| `get_stats_catalog` | Numbers and key figures (only with real figures) |
| `get_work_catalog` | Portfolio, gallery, listings, collection, before/after |
| `get_team_catalog` | Team, about, founder, doctors, partners |
| `get_pricing_catalog` | Plans, packages, price lists, fees |
| `get_testimonials_catalog` | Quotes, reviews, results |
| `get_faq_catalog` | FAQ (only with real questions) |
| `get_contact_catalog` | Contact, booking, reservations, WhatsApp, visit us, RSVP, donate |
| `get_footer_catalog` | Footer |
| `get_story_catalog` | Motion stories: scroll-driven product stories with image and video prompts |
| `get_background_catalog` | Backgrounds, from paper grain to living WebGL surfaces |
| `get_section_code` | The lab's working HTML/CSS for any section recipe above, desktop and phone (four ids per tool call; the CLI takes any number) |

**Single layers**

| Tool | What it does |
|---|---|
| `get_niche_playbook` | Researched playbook for a niche, or the list of 26 |
| `get_typography` | Font pairing with load links, settings and the type system |
| `get_color_palette` | Primary, secondary and neutral shade scales plus light/dark tokens, from a brand colour or one of 22 moods |
| `get_layout_patterns` | A page composition, or every pattern for one section type |
| `get_motion_recipes` | Copy-paste motion recipes and the motion never-do list |
| `get_imagery` | Image budget, shot list, one treatment and frame, photo sourcing without API keys, graphic motifs |
| `get_copy_guide` | Voice, headline shape and the structural tells of AI copy |
| `get_visual_style` | One of 11 optional visual styles, or suggestions for a brand |

## Brief fields

`decide_design`, `recommend_directions` and `get_design_spec` take the same brief. With `decide_design` every field is optional; TasteKit fills what you leave out. The CLI takes each as `--<field>`.

| Field | Meaning |
|---|---|
| `product` | What it is and what the page is for |
| `vibe` | How it should feel, in about three words |
| `audience`, `goal`, `pageType` | Who it is for, the one action, landing page / portfolio / store… |
| `references` | Sites or brands the user loves or hates |
| `theme` | `light`, `dark`, `both` or `you decide` |
| `motion` | `none`, `subtle`, `expressive` or `cinematic`. Words like "scroll animation" or "parallax" in the request raise it to expressive |
| `brand` | Existing brand colours (hex), logo, fonts |
| `content` | Real copy and assets; stated prices are read and get a pricing section |
| `stack` | Single HTML file, React + Tailwind, Next.js… |
| `style` | An optional visual style the user asked for, or `none` |
| `niche` | Forces the niche when the guess is wrong (a niche id such as `saas` or `law-consulting`) |
| `nav`, `hero`, `features`, `process`, `stats`, `work`, `team`, `pricing`, `testimonials`, `faq`, `contact`, `footer` | Pick a section recipe: a recipe id, a family id or its name. Empty lets TasteKit pick |
| `story` | A motion story recipe, family or `none` |
| `background` | A background recipe, family or `none` |

## CLI

The engine also runs without an AI tool:

```bash
npx -p tastekit-mcp@latest tastekit decide "Smash burger joint in Karachi, order on WhatsApp, playful"
npx -p tastekit-mcp@latest tastekit audit index.html --fonts "Display Font,Body Font"
```

| Command | What it does |
|---|---|
| `decide "<request>" [--niche id] [brief flags]` | Decides the brief and direction, then prints the full spec |
| `spec --direction id --product … --vibe … [brief flags]` | Full spec for a chosen direction |
| `directions [--product … --vibe …]` | List the directions, or recommend them for a brief |
| `niche [id\|text]` | A niche playbook (no argument: list) |
| `typography --product … --vibe …` | Fonts for a brand |
| `palette [--product --vibe --brand --mood]` | Light/dark palette and shades (no arguments: list moods) |
| `layout --product …` / `layout --section X` | Page composition, or every pattern for one section |
| `copy --product … --vibe … [--content …]` | Copy guide |
| `imagery --product … --vibe … [--motion …]` | Imagery plan |
| `style [id] [--product … --vibe …]` | Visual styles: list, one recipe, or suggestions |
| `recipes [ids…]` | Motion recipes |
| `nav`, `hero`, `features`, `process`, `stats`, `work`, `team`, `pricing`, `testimonials`, `faq`, `contact`, `footer`, `story`, `backgrounds` `[id\|family\|niche]` | Section catalogs (the same as the MCP catalog tools) |
| `audit <files> [--fonts "A,B"] [--brief "…"]` | Anti-slop lint, plus the facts check with `--brief`; exits with code 2 on errors |
| `check <file\|url>` | Opens the page at 320, 768 and 1440px and lists sideways scroll, cut-off boxes, `[REPLACE]` in display type and broken images (needs Playwright; `--script` prints the browser JS) |

`--variant N` re-rolls the choices for the same brand.

## Live site and examples

On every push to `main`, a GitHub Pages workflow (`.github/workflows/pages.yml`) publishes every top-level folder with an `index.html`, plus a [gallery page](https://tastekit.karachisol.com/) that previews each one full length. To add a site, add a folder with an `index.html`. Locally, `node scripts/build-gallery.mjs` writes the same site to `_site/`.

**[Brief Playground](https://tastekit.karachisol.com/playground/)** (`playground/`) runs the engine in the browser: type a one-line brief and see the niche and direction it decides with its reasons, every section in order with its recipe and phone plan, what it left out and why, and the type pairing and palette on the chosen background. `?q=` carries the brief, so a result can be shared.

**[With or without](https://tastekit.karachisol.com/compare/)** (`compare/`): five briefs (bakery, physio clinic, invoicing app, law firm, gym), each built twice by the same AI model under the same rules, once with TasteKit and once without. Round 2 (`compare/v2/`, 0.4.0) gave both builds the same client fact sheet and photos (`compare/v2/facts/`); round 1 (0.3.2) gave only the one-line brief. They are shown blind as A and B (a coin flip decided which is which), and you guess before seeing the answer. Every build is shown as made, with its build log, the TasteKit spec, and the exact prompts ([round 2](compare/v2/PROMPTS.md), [round 1](compare/PROMPTS.md)). `node scripts/build-compare.mjs` writes the page from `compare/v2/compare.json` and `compare/compare.json`; `--shots` first re-takes the stills, which needs Playwright and Pillow. `node scripts/check-compare-overflow.mjs` is the overflow check run on every build after it was made.

**Labs.** Each section catalog has a lab that shows every recipe at desktop and phone size (links in the [catalog table](#what-is-in-the-library) above). The Motion Stories Lab runs each story as a working demo with its asset prompts; the Backgrounds Lab runs every surface live with a palette switcher, contrast check and reduced-motion toggle. The labs are generated by `npm run build` in `tastekit-mcp/`.

### Showcase: six sites from one-line briefs

Each was built from the output of `tastekit decide "<brief>"`. The folder holds the site, the spec it was built from (`tastekit-spec.md`) and build notes with the engine feedback (`NOTES.md`).

| Site | Brief | Files |
|---|---|---|
| [Attar House](https://tastekit.karachisol.com/attarhouse/) | Hand-blended attar and perfume oils from Lahore's old city | [spec](attarhouse/tastekit-spec.md) · [notes](attarhouse/NOTES.md) |
| [Smash Bros](https://tastekit.karachisol.com/smashbros/) | Smash burger joint in Karachi | [spec](smashbros/tastekit-spec.md) · [notes](smashbros/NOTES.md) |
| [Bahria & DHA Homes](https://tastekit.karachisol.com/zameen-dha/) | Family-run estate agents in DHA Lahore | [spec](zameen-dha/tastekit-spec.md) · [notes](zameen-dha/NOTES.md) |
| [Qanoon & Co](https://tastekit.karachisol.com/qanoon/) | Law firm in Islamabad | [spec](qanoon/tastekit-spec.md) · [notes](qanoon/NOTES.md) |
| [Hisaab AI](https://tastekit.karachisol.com/hisaab-ai/) | AI bookkeeping app for Pakistani freelancers | [spec](hisaab-ai/tastekit-spec.md) · [notes](hisaab-ai/NOTES.md) |
| [Parhai Foundation](https://tastekit.karachisol.com/parhai/) | Nonprofit running girls' schools in rural Sindh | [spec](parhai/tastekit-spec.md) · [notes](parhai/NOTES.md) |

### Earlier examples

| Site | Brand |
|---|---|
| [Bachat](https://tastekit.karachisol.com/bachat/) | Halal round-up savings app |
| [Kaarvan](https://tastekit.karachisol.com/kaarvan/) | Handwoven khaddar store |
| [Khaka Studio](https://tastekit.karachisol.com/khaka/) | Architecture and interiors studio |
| [Dera 71](https://tastekit.karachisol.com/dera71/) | Nihari and biryani restaurant |
| [Muskaan Dental](https://tastekit.karachisol.com/muskaan/) | Dental clinic |
| [Jugaad Lab](https://tastekit.karachisol.com/jugaadlab/) | Robotics and coding classes for kids |
| [Noorframe](https://tastekit.karachisol.com/noorframe/) | Wedding and portrait photographer |
| [Mira Okafor](https://tastekit.karachisol.com/designer-portfolio/) | Product designer portfolio |
| [GoofyJin](https://tastekit.karachisol.com/goofyjin/), [Ring Six](https://tastekit.karachisol.com/ringsix/), [Safar North](https://tastekit.karachisol.com/safar/) | Coffee, boxing gym, travel |

## Roadmap

TasteKit is in **beta**.

- [x] **Design foundations.** Niche playbooks, typography, colour and layout systems measured from real templates, copy and imagery guidance, optional visual styles, component sizes calibrated from 82 DESIGN.md studies.
- [x] **Motion.** Patterns from award-winning sites, 631 measured Webflow interactions, tested WebGL recipes, signature scroll moments and motion stories.
- [x] **Section catalogs.** Nav, hero, features, how it works, stats, work, team, pricing, testimonials, FAQ, contact, footer and backgrounds, each with a phone plan and a lab.
- [x] **Hosted server.** `https://mcp.karachisol.com/tastekit`, always the latest release.
- [x] **Proof.** A blind with/without comparison on the showroom.
- [ ] **Next.** More niches and per-niche page templates, a screenshot-based visual audit, community-contributed directions.

## Contributing

```bash
cd tastekit-mcp
npm ci
node scripts/import-research.mjs   # research/ → library/
npm run build                      # compile, regenerate skills/, labs and the playground
npm test                           # build, unit tests, MCP end-to-end (stdio and HTTP)
```

The gallery (`node scripts/build-gallery.mjs`, run by the Pages workflow) shows each site card as a still from `previews/<dir>.jpg`, served as `previews/<dir>-540.webp` / `-1080.webp` with the JPEG as fallback, each lab in the labs carousel as `previews/<dir>-top-480.webp` / `-960.webp`, and a live iframe for a site that has no still yet. After a site or lab changes, re-run `node scripts/build-previews.mjs` (or `--only <dir>`; needs Playwright and Python with Pillow, runs locally, not in CI). It also makes the WebP copies (`scripts/preview-variants.py`). Commit the new images.

### Releasing to npm

Merging to `main` does not update npm; users get a new version only when it is published. To release:

1. Bump `version` in `tastekit-mcp/package.json` (and `package-lock.json`, e.g. `npm version 0.3.1 --no-git-tag-version`), add it to `CHANGELOG.md`, and merge to `main`.
2. On GitHub, open Releases → Draft a new release, create the tag `v0.3.1` on `main`, and publish it. (Pushing the tag from git works too.)

The **Publish tastekit-mcp to npm** workflow (`.github/workflows/publish-npm.yml`) checks that the tag matches `package.json` and that the version isn't on npm yet. It then runs `npm test` and publishes. It uses npm **trusted publishing** (OIDC), so there is no npm token to create, store or renew, and provenance is added automatically. To set it up once: on npmjs.com open `tastekit-mcp` → Settings → Trusted Publisher, choose GitHub Actions, and enter user `Ubaidi5`, repository `TasteKit`, workflow `publish-npm.yml`. To test a release without publishing, run the workflow from the Actions tab with **dry_run** on.

### Hosting the MCP server (Vercel)

The hosted server is the same engine over Streamable HTTP, with no install for users: they add a URL, and every deploy of `main` is the version they get. `tastekit-mcp/api/mcp.js` is a Vercel function around the shared handler (`src/http-handler.ts`, which `npm run start:http` also uses locally). `tastekit-mcp/vercel.json` builds with `npm run build:server` (just `tsc`), ships `dist/` and `library/` with the function, maps `/mcp`, `/tastekit` and `/health` to it, serves `public/index.html` at `/` (how to add the server), and skips the build when nothing under `tastekit-mcp/` changed.

To set it up once:
1. In Vercel: **Add New → Project**, import `Ubaidi5/TasteKit`, set **Root Directory** to `tastekit-mcp`, then Deploy. vercel.json supplies the rest.
   Or with the CLI: `cd tastekit-mcp && vercel link && vercel --prod`.
2. Check it: `https://<project>.vercel.app/health` returns `{"name":"tastekit-mcp","version":…,"mcp":"/mcp"}`.
3. Users add it with `claude mcp add --transport http tastekit https://<project>.vercel.app/mcp`, or as a custom connector by URL in claude.ai or Claude Desktop.
4. The public address is a custom domain: Vercel project `taste-kit` → Settings → Domains has `mcp.karachisol.com`, with a DNS-only CNAME in Cloudflare. The server answers at `/tastekit` there, so the published URL is `https://mcp.karachisol.com/tastekit`. `mcp.karachisol.com` can host other KarachiSol MCP servers on other paths later.

The showroom uses a custom domain the same way: `tastekit.karachisol.com` is a DNS-only CNAME to `ubaidi5.github.io`, set as the Pages custom domain with HTTPS enforced. Old `ubaidi5.github.io/TasteKit/` links redirect to it.

The server is stateless and keeps nothing: each request builds a fresh server, answers, and is gone. Briefs still travel to the host to be answered, so say so wherever the URL is published.

The raw research lives in `research/` and the generated design data in `tastekit-mcp/library/`. Issues and pull requests are welcome, especially new niches and directions.

## Support

TasteKit is free and stays free. Want the site built for you? [Hire KarachiSol](https://karachisol.com/contact?topic=project). Feedback and ideas: [karachisol.com/contact](https://karachisol.com/contact?topic=tastekit) or a GitHub issue.

## License

MIT. Built by [KarachiSol](https://karachisol.com).
