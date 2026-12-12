# TasteKit as a KarachiSol product: brand, domains and showroom plan

Status: proposal, December 2026. Nothing here is built yet. Decisions marked **D** need the owner's call first.

## Where things stand

| Piece | Today | Problem |
|---|---|---|
| Product page | karachisol.com/products/tastekit (KarachiSol's Next.js site) | Out of date. It describes the old interview flow and 4 tools (there are 28). Its install command lacks `@latest`, it has no hosted URL, and its roadmap still says "about 60%". It doesn't link to the showroom or the Playground. |
| Showroom | ubaidi5.github.io/TasteKit (GitHub Pages: gallery, 15 labs, Playground, 17 sites) | It doesn't look like a KarachiSol product. The home page leads with text: the labs come before the sites. |
| MCP server | taste-kit.vercel.app/mcp (Vercel, 0.3.1) | A third, unrelated-looking address. |
| npm | `tastekit-mcp` | Its homepage and author fields don't mention KarachiSol. |
| Name | "TasteKit" | **tastekit.dev** is a different product: a free, MIT DESIGN.md library for "stop AI-looking UIs" (Stripe, Linear… specs to paste into Cursor, Claude Code, Gemini). No owner is stated and no trademark was found. Its header reads "Free forever. Updated regularly with new app captures.", with a "Share feedback" link and a large yellow "Buy me a coffee" button. An earlier text-only read of the page missed that button. It has the same audience and promise, so confusion is likely. |

KarachiSol's own conventions, for the brand to follow:
- a lowercase `karachisol` wordmark;
- numbered sections ("01 /Apps");
- short, confident lines with one italic word;
- products at `/products/<name>`, all on one template (status label, H1, two CTAs, numbered sections, roadmap, closing CTA, `/contact?topic=<name>`);
- the site runs on Next.js behind Cloudflare.

## Decisions first

- **D1 Name.** Either keep "TasteKit" and always show it as **TasteKit by KarachiSol**, or rename.
  - Renaming gets more expensive with every user: the npm package, the MCP server name in people's configs, URLs and labs.
  - Recommendation: decide before Phase 2 goes public. If you keep the name, never use a bare "TasteKit" logo, and always pair it with the KarachiSol mark.
- **D2 Addresses.** No new domains; use subdomains of karachisol.com, which cost nothing.
  - `tastekit.karachisol.com`: the showroom. It stays on GitHub Pages with a custom domain, and the old ubaidi5.github.io URLs redirect to it automatically.
  - `mcp.karachisol.com/tastekit`: the MCP server, as a Vercel custom domain. `mcp.` can host future KarachiSol MCP servers. `taste-kit.vercel.app/mcp` keeps working for existing configs.
  - Note: Vercel's Hobby plan is for non-commercial use. When TasteKit Pro charges money, the MCP project needs Vercel Pro.
- **D3 Support link.** Buy Me a Coffee pays out through Stripe, and Pakistan is reported as unsupported; Payoneer payouts were dropped.
  - Check Payout settings after signing up before adding the button.
  - Alternatives: a Patreon page, or a "Hire KarachiSol for your UI" link to `/contact?topic=tastekit`. The second turns visitors into client leads, which pays more than coffees.
- **D4 KarachiSol site access.** Updating /products/tastekit means editing the KarachiSol Next.js repo. Either add it to a session, or apply the copy below yourself.

## Phase 1: one brand

1. **Brand rules** (a short doc in this repo):
   - Wordmark: lowercase `tastekit`, with "by karachisol" under or beside it.
   - KarachiSol's colours and fonts, taken from its codebase. They couldn't be read from the live HTML.
   - Numbered section labels, and KarachiSol's copy tone.
2. **Shared shell** (`scripts/shell.mjs`), which carries every lab, the Playground and the gallery:
   - KarachiSol endorsement in the top bar and footer;
   - "A KarachiSol product" with a link to karachisol.com/products/tastekit;
   - KarachiSol tokens.
3. **Package and repo metadata:**
   - npm `homepage` → the product page, plus `author` and `funding` (after D3);
   - README header: "TasteKit by KarachiSol";
   - MCP server `instructions` name the maker in one line.
4. **Showcase notes:** the six showcase sites and older demos say "Built with TasteKit by KarachiSol" in one consistent footer line.

## Phase 2: showroom home, in the order a visitor needs it

The current order is intro → Playground → 15 text-heavy lab cards → sites. The new order:

1. **Hero:** one line, two buttons (Install, Try a brief), and a proof strip: 17 sites · 15 labs · 28 tools. No paragraphs.
2. **Sites first:** the six showcase sites lead, then the older demos. Fixes for the hover preview's cost:
   - The images are 1080×2400 JPEGs today. Serve them with `srcset` (540w for card width, 1080w for retina) as AVIF or WebP with a JPEG fallback.
   - Hover-scroll only for a fine pointer without reduced motion. Set `will-change` on pointer-enter and remove it on leave.
   - `content-visibility: auto` on cards below the fold; `decoding="async"`, and eager loading only for the first row.
   - Measure before and after with Playwright: long tasks, frames dropped during hover, bytes on first load and after a full scroll.
3. **Add it to your AI tool:** tabs with one copy button each. Every snippet gets checked against that tool's current docs before shipping.
   - Claude Code: `claude mcp add --transport http tastekit <url>`.
   - Claude.ai and Claude Desktop: custom connector by URL.
   - ChatGPT: developer-mode connector by URL. Confirm the current steps first.
   - Cursor: `mcp.json` with `url`.
   - VS Code: `code --add-mcp` with `type: http`.
   - Windsurf: `serverUrl`, not `url`.
   - Gemini CLI: `gemini mcp add --transport http tastekit <url>`.
   - Codex: `codex mcp add`.
   - Groq: the API's remote MCP tool (`type: "mcp"`, `server_url`). This is for developers building on Groq; it isn't a chat app.
   - Local fallback: `npx -y tastekit-mcp@latest`.
4. **Try a brief:** a compact band into the Playground.
5. **Labs carousel:** one row with scroll-snap. Each card is the lab's preview image, its name and its count, with no paragraphs. It has arrow buttons, keyboard and swipe support, and the existing "All labs" panel stays. The lab pages themselves don't change.
6. **Footer:** the KarachiSol endorsement, the support link (D3), source and npm.

Done means:
- no horizontal overflow from 320 to 1920px;
- first load no heavier than today (1.86 MB);
- sites visible within the first screen-and-a-half on a phone;
- every install snippet tested where the tool can be run, otherwise checked against its docs.

## Phase 3: karachisol.com/products/tastekit (KarachiSol repo)

Keep the shared product template; update the content:
- **Lede:** one line in, a design decision and spec out. Drop "the AI interviews you first".
- **Demo block:** `decide_design` → the section catalogs → `audit_ui`, with "28 tools".
- **Install:**
  - the hosted URL first;
  - `npx -y tastekit-mcp@latest` second;
  - a link to the showroom's "Add it to your AI tool" section for other clients.
- **Proof:** links to the showcase sites, the labs and the Playground.
- **Roadmap:** what has shipped (0.3.x, hosted server, five engine rounds, labs). "Not yet": blind with/without comparisons, and Pro.
- **CTAs:** "Add to Claude" (the hosted URL), "See the sites" (the showroom) and "Send feedback" (unchanged).

## Phase 4: addresses (after D2)

1. **Showroom domain:**
   - Cloudflare DNS: `tastekit` CNAME → `ubaidi5.github.io`, DNS-only (grey cloud) so GitHub issues the certificate.
   - Repo Settings → Pages: custom domain `tastekit.karachisol.com`, Enforce HTTPS.
2. **MCP domain:**
   - Vercel project `taste-kit` → Domains: add `mcp.karachisol.com`.
   - Cloudflare: CNAME to Vercel, DNS-only.
   - Rewrite `/tastekit` → the function, keeping `/mcp` for the vercel.app URL.
3. **Update every link:** READMEs, the site footer command, the product page, `public/index.html`, and the update notice text.
4. **Optional: move the GitHub repo** to a KarachiSol organisation. GitHub keeps redirects. Two things need updating after a move:
   - the npm trusted publisher (owner field);
   - the Pages domain.

## Phase 5: support and what comes next

- The support link from D3, in the footer and README (`funding` in package.json).
- A blind comparison page: the same brief with and without TasteKit, side by side. This is the proof that sells Pro later.

## Pull requests, in order

1. Brand rules + shared shell endorsement + package metadata (Phase 1).
2. Showroom home redesign: order, image performance, install tabs, labs carousel (Phase 2).
3. Domains wired in and links updated (Phase 4; needs D2 done in Cloudflare, GitHub and Vercel).
4. Support link (Phase 5; needs D3).

The product page (Phase 3) goes in the KarachiSol repo whenever D4 allows.
