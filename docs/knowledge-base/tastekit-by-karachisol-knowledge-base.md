# TasteKit by KarachiSol: knowledge base

The one page to read before working on TasteKit. It covers what TasteKit is, where each part lives, what was decided and **why**, how to release and deploy, the traps already hit, and what is still open.

Last updated: 17 December 2026 (after PR #75, the labs' "Using a recipe" band in accordions). When something here changes, update this page in the same PR.

Older documents give more detail but are snapshots:
- [`CHANGELOG.md`](../../CHANGELOG.md): every PR, grouped.
- [`docs/plans/karachisol-tastekit-brand-and-showroom-plan.md`](../plans/karachisol-tastekit-brand-and-showroom-plan.md): the brand plan, with the options that were weighed.
- [`docs/plans/handoff-tastekit-by-karachisol-december-2026.md`](../plans/handoff-tastekit-by-karachisol-december-2026.md): the handoff before the domains went live.
- [`docs/qa/site-qa-2026-12.md`](../qa/site-qa-2026-12.md): the site QA report.
- [`docs/plans/tastekit-showroom-on-astro-and-vercel-plan.md`](../plans/tastekit-showroom-on-astro-and-vercel-plan.md): the Astro showroom, and the optional move to Vercel (not planned: it stays on GitHub Pages).

---

## 1. What TasteKit is

An MCP server, plus a CLI, that turns a one-line brief ("smash burger joint in Karachi, order on WhatsApp") into a design decision and a build spec. The decision and spec cover:
- niche, direction and palette;
- type, motion and background;
- a section-by-section page plan, picked from recipe catalogs, with a phone plan for each section;
- an `audit_ui` lint for the finished page.

The AI tool the user already uses (Claude, Cursor, ChatGPT and others) calls it and builds the site from the spec.

- 29 MCP tools, all registered in `tastekit-mcp/src/server.ts`. The main one is `decide_design`.
- It is a **KarachiSol product**: "TasteKit by KarachiSol". KarachiSol is the owner's product studio (karachisol.com).
- It is free. Money comes later from a possible TasteKit Pro, and today from client work ("Hire KarachiSol").

## 2. Where everything lives

| Piece | Address | Hosted on | Deploys when |
|---|---|---|---|
| Showroom: home page (Astro, `showroom/`), 15 labs, the comparison, 17 demo sites | https://tastekit.karachisol.com/ (old `ubaidi5.github.io/TasteKit/` redirects) | GitHub Pages, and it stays there: `.github/workflows/pages.yml` builds `showroom/` and uploads `showroom/dist` | every merge to `main` |
| Hosted MCP server | **https://mcp.karachisol.com/tastekit** (also `https://taste-kit.vercel.app/mcp`, which keeps working) | Vercel project `taste-kit` (team ubaid-hussain-projects, Hobby plan), root dir `tastekit-mcp` | a merge to `main` that changes `tastekit-mcp/` |
| npm package | `tastekit-mcp` (bin `tastekit`) | npm, published by `.github/workflows/publish-npm.yml` | a GitHub Release tag `vX.Y.Z` |
| Product page | https://karachisol.com/products/tastekit | KarachiSol site, repo `Ubaidi5/karachisol` (Next.js, bun, Vercel) | merges there; the owner reviews these |
| Source | `Ubaidi5/TasteKit` | GitHub | |

DNS for karachisol.com is on **Cloudflare**. Both subdomains are CNAMEs with the proxy **off** (grey cloud), so GitHub and Vercel can issue certificates:
- `tastekit` → `ubaidi5.github.io`;
- `mcp` → Vercel's target.

### Repository map

- **`tastekit-mcp/`**: the engine.
  - `src/server.ts`: tool registrations and the `text()` helper.
  - `src/index.ts`: stdio entry. `src/http.ts`: local HTTP. `src/http-handler.ts`: shared Streamable HTTP handler. `src/cli.ts`: the CLI.
  - `src/data/`, `src/lib/`: catalogs and pickers.
  - `library/`: generated design data.
  - `api/mcp.js`: the Vercel function. `vercel.json`, and `public/index.html` (the landing page at `/`).
  - `scripts/`: tests, lab builders, skill builder.
  - `src/browser/plan.ts`: one decision as plain data. It was the Brief Playground's view; the playground is gone, and the decision snapshot and the unit tests still use it.
- **`showroom/`**: the home page, in Astro 7 (Node 22.23.4 or newer).
  - `npm run build` first runs `scripts/sync-static.mjs`, which copies every demo site, lab, the comparison and `previews/` into `public/` as they are, so their addresses don't change. Then Astro builds `src/pages/index.astro` into `dist/`.
  - `src/lib/site-data.mjs`: what the page shows, read from the repo at build time: sites, palettes, labs, counts, the `MCP_URL` constant and the 10 install snippets (`CLIENTS`).
  - `src/styles/home.css`, `src/scripts/home.js` (install tabs, copy buttons, labs carousel).
  - `vercel.json`: framework Astro, and `/playground` redirects home.
- **`scripts/`** (repo root):
  - `shell.mjs`: the shared top bar, footer, tokens and install command for the home page, every lab and the comparison.
  - `sites.mjs`: the folder list.
  - `build-previews.mjs` + `preview-variants.py`: preview images, run locally.
- **Top-level folders with an `index.html`**: demo sites (`attarhouse/`, `smashbros/`…) and labs (`hero-lab/`…). Labs and `compare/index.html` are **generated**: edit the builder, then run `npm run build` (labs) or `node scripts/build-compare.mjs`, never hand-edit the HTML.
- **`research/`**: raw niche research.
- **`docs/`**: plans, QA and this knowledge base.

## 3. Decisions and the reasons for them

Newest first. Each entry gives the decision, the reason and the PR.

**`audit_ui` checks image sizes and lazy loading** (Wizzle stand-out plan, "image check").
- **Why.** Wizzle's speed report shows every gallery site's PageSpeed score, and unsized images are a common cause of layout shift (CLS), which PageSpeed scores. The lint only sees code, so file size is checked by Wizzle on preview, not here.
- **Rules:** `img-size` (warning): an `<img>` without both `width` and `height` attributes (JSX values count) and without an aspect-ratio (`aspect-*` class or `aspect-ratio` style on the tag). `img-lazy` (info): four or more images and none with `loading="lazy"`.
- The e2e "clean page" image now has width and height.

**`audit_ui` checks search basics** (Wizzle SEO plan, step 2, #78).
- **Why.** Wizzle hosts the pages AI builders make with TasteKit, and its SEO plan wants every hosted site to start search-ready. The lint caught phone breakers but not a missing title or description.
- **Rules** (only on whole pages: the head rules need `<head>`, the h1 rules need `<body>`, so a section or component is not judged):
  - `no-title` (error): no `<title>`, or an empty one. A `<title>` inside an inline `<svg>` is the icon's name and doesn't count.
  - `duplicate-title` (warning): more than one page `<title>`.
  - `no-meta-description` (warning): no `<meta name="description">`, or an empty one.
  - `no-html-lang` (warning): `<html>` without `lang`.
  - `no-h1` (warning) and `multiple-h1` (info: more than one h1 is valid HTML, so it is only a note).
- `img-alt` stays a warning. The e2e "clean page" now has a lang, a title and a description.
- **Per page** (#79): a host can lint a whole site as one string (Wizzle joins every HTML, CSS and JS file). Each `<!doctype>`/`<html>` starts a page and each page is judged on its own, so two good pages are not a duplicate title or two h1s. With several pages the message says how many: "1 of 3 pages have no <title>".

**Labs: "Copy for your AI" instead of `id⧉`, and the long intro in an accordion** (#74).
- **Why.** In the owner's words, nobody noticed the old button, and a copied id (`hero: "wordmark-subject-front"`) means nothing to someone who doesn't know the brief fields.
- Every recipe card in all 15 labs (347 recipes, Moments Lab included) has a cobalt **Copy for your AI** button with "then paste it in your AI chat" beside it. It copies a prompt that names the recipe and the exact call that returns its code:
  - the 12 section labs: `get_section_code` with the id;
  - Motion Stories Lab: `get_story_catalog`;
  - Backgrounds Lab: `get_background_catalog`;
  - Moments Lab: `get_motion_recipes`.
- The id stays on the card as plain text. The intro of each lab says once what the button does and links to the install steps (`#lab-ask-help`, which every button points to with `aria-describedby`).
- The lab intro keeps its first sentence; the rest is under "More about these recipes".
- **#75:** the dark "Using a recipe" band at the bottom of 14 labs (not Moments, which has none) is now three accordions, one per way in: "It picks one from your brief", "Ask for one by name" and "Read the full recipe", each with its text and code inside. The unit group checks the three titles and that nothing sits outside them.
- The helpers (`askPrompt`, `askButton`, `askNote`, `introText`, `ASK_CSS`, `ASK_JS`) live in `tastekit-mcp/scripts/lab-shared.mjs`. The button colour is its own `--ask` (cobalt), because the Backgrounds Lab's palette switcher repaints `--accent`.
- A unit group checks that every button's prompt resolves: the section id has code, the story and background exist, and the moment is a known motion recipe.
- `tastekit check` finds nothing on the hero, backgrounds and moments labs at 320, 768 and 1440px. `audit` on a lab still reports the sample content inside the recipe demos, the same as before this change.

**The showroom on Astro, in the KarachiSol look, with no playground** (#73). Plan: `docs/plans/tastekit-showroom-on-astro-and-vercel-plan.md`.
- **Why Astro.** The owner wanted the best long-term base that scales and stays fast. Astro ships no JavaScript by default, builds static HTML, has first-class Vercel support, and lets the home page grow into more pages (docs, a blog) without a framework rewrite. The labs and the comparison stay as generated HTML, copied in as they are, so no address changes.
- **Why it stays on GitHub Pages** (owner, 28 December 2026). The showroom is static HTML, so Vercel would serve the same files. Pages is free for this public repo, already has the domain and deploys on every merge. Look at hosting again if the showroom needs a server (login, forms, payments) or TasteKit Pro starts selling: Pages is not meant for running an online business, and Vercel Hobby is non-commercial. The steps are kept in the plan. The hosted MCP stays on Vercel because it needs a server.
- **The look was decided by TasteKit itself.** `decide` with the KarachiSol brand (Newsreader, Inter Tight, Geist Mono; `#ececee`, `#15171c`, cobalt `#2346e0`, sol `#f26a2e`) gave Dev Noir, light, with a `diagram-flow-line` hero and `bento-proof-tiles`. The tokens live in `scripts/shell.mjs`, so every lab took the new look on rebuild.
- **The owner's notes, each answered:**
  - new top bar: Sites, Labs (a panel with every lab), Compare, GitHub, and one cobalt "Add to your AI tool" button; on phones a Menu button opens the same panel, and below 375px the button reads "Install";
  - accordions (`<details>`) for the longer text in How it works and the install questions;
  - copy buttons say what they copy ("Copy command", "Copy URL", "Copy JSON", "Copy prompt"); the footer's says "Copy command";
  - the install section has three steps per tool (add it, an example prompt to copy, what happens next) and four questions;
  - site cards: the preview, then the name with the colour dots on the same row, then one line. Type, Colour and Earlier rows are gone; showcase is two columns, older demos four;
  - the Brief Playground is removed (folder, builder, browser bundles, `esbuild`, 4 unit groups). `/playground` redirects home.
- **Checked with TasteKit's own tools:** `tastekit check` found the bar 37px too wide at 320px (fixed) and `audit` flagged accent-word headlines and copy tells (fixed: muted second lines, plain lab group names). Final result: no findings, 0 errors, 0 warnings.
- **Labs' copy buttons and accordions:** done in #74 (below).

**TasteKit 0.4.1: the client's answers count** (#71).
- **Why.** Comparison round 2 showed that 0.4.0 read only part of what the client gave. Photo links, attributed quotes, the phone number, email and Instagram in `content` were all missed. So every spec asked for them again, and the footers said "no phone", "no email" and "no social accounts". It also picked sections whose content the client didn't have: a founder's letter with no letter, press covers with no press, and a directory for a bakery because a quote said "fed 200 people".
- **What changed.**
  - `briefFacts` (`exclusions.ts`) now reads the client's answers the way they come in:
    - image links, photo hosts and shared folders, or a "Photos:" line, count as the client's own photos (`clientPhotos`);
    - a quote with a dash and a name counts as a quote;
    - "none" said about testimonials, reviews, case studies or logos is honoured (`saidNone`, `noLogos`).
  - `localFooter` reads a real number, address or handle from `content`. Only real ones count: "reminders go by email" is not an address.
  - New rules: `no-press`, `no-awards`, `no-founder-words` and `no-logos`, plus `no-reviews` on the rating breakdown. A proof slot whose niche patterns are all ruled out is left out. It is not filled from other niches, which had put accreditation badges on a bakery.
  - The spec splits its section-code list into calls of four (the tool's limit), and the CLI `code` answers any number.
  - Fed the round-2 fact sheets, the five specs ask nothing (checked by running `decide` with each `compare/v2/facts/*.md` as `--content`).
- **Tried and dropped.** A `no-accreditations` rule took the badges off law firms, clinics and accountants. Their licences are a given, so it was too strict.
- **Snapshot.** 40 of 172 entries changed, all in proof or team picks.
- **Still open:** specs can still ask for a CDN library or a QR code on a single-file page (the gym spec), and a pinned ingredient story whose cut-outs the client lacks.

**With/without, round 2: the client's facts for both** (#70, 17 December 2026).
- **Setup.** The same five briefs. Each got a made-up client fact sheet (`compare/v2/facts/<brief>.md`: name, prices, hours, contacts, quotes where the client has them, five to eight Unsplash photos checked by eye; the invoicing app has none). Both sides got the same sheet and the same rules as round 1, plus "use only the client's photos" and "[REPLACE] what's missing". New coin flips before the builds (`compare/v2/compare.json`). The TasteKit side ran the published `tastekit-mcp@0.4.0` CLI: `decide --content`, `code`, `audit --brief`, `check`. Prompts: `compare/v2/PROMPTS.md`.
- **Result.** The sides split more clearly than in round 1. The TasteKit builds used the lab compositions the engine picked (law firm: a flow-line hero with the four booking steps; bakery: the order steps as a WhatsApp chat; gym: pinned numbered steps over photos). Afterwards `tastekit check` and the lint were run on all ten: the TasteKit builds have no errors or warnings; all five builds without TasteKit use AI-default fonts (Fraunces, Manrope, Outfit, Inter) and the one-word accent headline, and physio B is 2px off-screen at 320px. The lint is part of TasteKit, so only one side was fixed against it; the summary on the page says so. The builds without TasteKit are still polished, so the page claims nothing beyond the notes.
- **0.4.0 bugs it found (for 0.4.1).** (1) Photo links and quotes passed in `--content` are not recognised: every TasteKit spec still asked for photos and reviews, said the client had no photos, and the law firm's said there was no phone or email. (2) The spec's engine line names all the section ids in one `code` call, but `code` answers only the first 4. (3) Specs asked for things the build rules forbid (a CDN library and a QR code for the gym) and for sections that need content the client lacks (a press row and a pinned ingredient story for the bakery). These are noted under the TasteKit builds.
- **Notes rule, round 2.** Notes are the lint and check results, run the same way on all ten builds, plus TasteKit bugs that hit a TasteKit build (said against ourselves).
- **Files.** `compare/v2/<brief>/<a|b>/` and stills `compare/v2/<brief>/<a|b>-desktop|phone.webp`. `build-compare.mjs` writes both rounds on one page (`ROUNDS`), round 2 first; `--shots --round v2|v1 [--only …]`.

**0.4 pilot before release** (17 December 2026, not on the site).
- **Setup.** One brief (the Lahore bakery) with a made-up client fact sheet (`CLIENT.md`: name, prices, hours, WhatsApp, three quotes, eight checked Unsplash photos), built twice by fresh agents with the same prompt. The TasteKit agent used the packed 0.4 build (`decide` with the facts, `code`, `audit --brief`, `check`).
- **Result.**
  - **With TasteKit:** the build used seven lab compositions: a peek-product-row hero, photo tiles with fact tiles, a founder letter, drawn object-tier prices, whatsapp-first contact and a dark map-and-hours footer. Audit was clean.
  - **Without:** the build was polished but used the usual AI layout (an arch hero, a bento grid and chat mock-ups), with italic accent words in 8 headlines (`accent-word-headline` error).
  - Both passed `tastekit check`.
- **Seen in the pilot (for round 7).** The spec chose `founder-letter` though the client gave no letter, so the page carried a large `[REPLACE]` note and a monogram. Recipes that need content the brief lacks should be redrawn, as reviews are.
- **Comparison v2.** Use this method: the client fact sheet with photos is given to both sides, and the rest of the rules are unchanged. Done as round 2 (#70).

**TasteKit 0.4, step 3: check the built page** (#67).
- **Why.** Builders say "checked at 320px" and still ship cut-off boxes. Their own scrollWidth checks missed the gym B card and the invoicing A form in the comparison. Invented figures are the other honesty gap.
- **Facts check.** `audit_ui` takes `brief` (CLI `--brief`): the request plus the client's answers.
  - `src/lib/facts-check.ts` reads the page's visible text and flags counts ("12,000+", "300 reviews"), ratings ("4.9 ★", "★★★★★"), percentages, prices, "since" years and phone numbers whose digits the brief doesn't hold.
  - It is an `invented-figure` error.
  - Text marked `data-replace`, `[REPLACE]`, "to come" or "sample", or that follows a `<!-- [REPLACE] -->` comment, is left alone, and so are all-zero placeholder phones.
  - Without `brief` the check doesn't run.
- **Page check.** `tastekit check <file|url>` (`src/lib/page-check.ts`) opens the page in Chromium at 320, 768 and 1440px. It reports:
  - sideways scroll;
  - boxes off the screen or cut by a clipping parent (the logic of `scripts/check-compare-overflow.mjs`);
  - `[REPLACE]` in display type (h1–h3 or 28px+);
  - broken images.

  It exits with 1 on findings.
  - Playwright is loaded at run time and is not a dependency. `check --script` prints the same check as browser JS, for agents with their own browser tool.
  - There is no MCP tool: the hosted server can't open the builder's files.
- **Skill.** Step 4 is now "Lint, check and look": the audit with `brief`, the page check until clean, then the eye check.

**TasteKit 0.4, step 2: real code per section** (#66).
- **Why.** The labs draw every section recipe as working HTML/CSS, desktop and phone, but the MCP only sent builders a description. A description gets a builder's usual page back; the code carries the composition that makes a recipe distinctive.
- **What.**
  - `scripts/build-section-code.mjs` (first in `npm run build`) collects the 274 renders of the twelve section catalogs, with each catalog's shared CSS and fonts, into `library/renders.json` (about 1.8 MB, 300 KB gzipped).
  - The file is generated but committed, because the Vercel build only runs `tsc`. Never edit it by hand: change the `*-renders.mjs` lab scripts and rebuild. A unit test fails when it is stale.
  - `get_section_code({ ids })` is the 29th tool (CLI `tastekit code <ids>`). It takes up to four ids and returns the shared lab CSS once, then each recipe's desktop and phone code, under "Keep the composition, swap the tokens and content, rebuild with fluid sizes".
  - The spec's page composition ends with a **Section code** line naming the calls for the page's nav, sections and footer. `src/lib/section-code-ids.ts` builds that list from the data modules, so the browser bundle stays free of `node:fs`.
- **Not added.** Screenshots in tool answers: the code is enough, and images would add about 20 MB.

**TasteKit 0.4, step 1: ask the client first** (#65). Plan: `docs/plans/tastekit-0-4-ask-build-from-code-check-plan.md`.
- **Why.**
  - The with/without pairs looked alike, and one cause was the brief: it had no real details.
  - Both builders filled the same `[REPLACE]` slots the same way.
  - TasteKit used to decide everything itself and say "no interview needed".
- **What.**
  - `clientQuestions()` in `src/lib/questions.ts` finds the facts this page needs and the brief lacks, at most six. They are:
    - the name;
    - photos (screenshots for software);
    - prices (when the page has a pricing, menu or product section);
    - how to reach the business (the sign-up link for software);
    - address and hours (for places people visit);
    - reviews (when the page has a proof section);
    - figures (when it has a stats section);
    - the team;
    - past work (not asked of law, health or finance, whose cases are confidential).
  - `designAnswer()` in `src/lib/answer.ts` builds decide_design's whole answer: "Ask the client first", then the decision table and the spec. The MCP tool, the CLI and the browser bundle all use it.
  - The builder asks once, in one message, then calls again with the answers in `content` and `brand`. "You decide" means build now with marked placeholders.
- **Not changed.** The decision table and the spec are the same as before, so the decision snapshot did not change.

**Engine round six: the goal is what the brief says, and fonts load from Google when asked** (#63).
- Evidence came from the five comparison specs (#61, #62), not from new showcase sites:
  - the gym got "Claim a free first class" and the law firm "Book a free consultation": offers nobody made;
  - the invoicing spec printed "**Stated price:** free trial", read back from its own invented goal;
  - the invoicing and physio specs picked Fontshare fonts, though the builders were told "Google Fonts only" (the physio builder broke that rule);
  - the bakery got the restaurant goal "Book a table".
- What changed:
  - `briefActions()` in `decide.ts`: an action the brief names ("custom cake orders on WhatsApp", "book online", "book a table") becomes the goal, word for word.
  - Niche goals no longer promise an offer. A niche may hold one in `offer`, used only when the brief itself says free, trial or complimentary.
  - A bakery, sweet shop or dessert bar (`COUNTER_SHOP` in `brief-utils.ts`) is a counter shop: goal "Order ahead or visit the shop", its own audience line, a visit contact block, and "Order ahead" or "Order on WhatsApp" in place of "Reserve a table" in recipe copy.
  - Every Fontshare family has a close Google family in `src/data/font-alternatives.ts`. A spec with a Fontshare pick adds a "Google Fonts only?" line with the swap and its link. A brief that says "Google Fonts only" or `next/font/google` gets Google fonts only.
- 39 of 172 snapshot entries changed, all from the new goals: the bakery's contact (table/private hire → visit block), the SaaS FAQ that only existed to answer the invented free trial, and Attar House's pricing, which had come from the word "bag" in the old goal.

**With/without comparison: blind, one take each, nothing left out** (#61, #62).
- This is the proof TasteKit was missing. The showroom only showed TasteKit builds, so nobody could see what difference it makes.
- The method, which also answers "how do I know this is fair?":
  - five one-line briefs in different niches (bakery, physio clinic, invoicing app, law firm, gym);
  - each built twice by a fresh agent, same model, same written rules (one HTML file, Google Fonts only, no photos, no invented facts, one browser check, then stop);
  - the only difference: the TasteKit agent ran the published `tastekit-mcp@0.3.2` CLI (`decide`, recipes, `audit`);
  - the agents worked in empty folders and were told not to look at this repo or the other builds;
  - a coin flip set A/B before the builds were seen;
  - nothing was edited afterwards, and every build is shown.
- Honest result: the builds without TasteKit are good too, because current models design well on their own. The page lets visitors judge, and claims nothing.
- One TasteKit build broke a rule (it loaded fonts from Fontshare). That is said on the page; the build was not fixed.
- After the builds, one overflow check (`scripts/check-compare-overflow.mjs`) was run on every build at 320, 390 and 1440px. The builders' own checks compared `scrollWidth` only, which misses boxes cut off by `overflow-x: clip`. It found one problem on each side: invoicing A (without) at 320px, and gym B (with) at 1440px. Both are noted under the build, not fixed.
- Rule for notes: only rule breaks and findings of a check run the same way on every build. Never add a one-off criticism of one side.
- Files:
  - builds in `compare/<brief>/<a|b>/` (`index.html`, `BUILD-LOG.md`, and `tastekit-spec.md` on the TasteKit side);
  - the mapping and notes in `compare/compare.json`;
  - prompts in `compare/PROMPTS.md`;
  - page builder `scripts/build-compare.mjs`.
- `compare` is a page, not a work card (`COMPARE` in `scripts/sites.mjs`).
- Repeat it when the engine changes a lot (a new round or a major version): new folders or a new date, the same prompts, a new coin flip, and keep the old results.

**Support link: "Hire KarachiSol", not Buy Me a Coffee** (#56).
- Buy Me a Coffee pays out through Stripe, and Stripe doesn't support Pakistan, so donations might never be withdrawable.
- A hire link turns visitors into client leads, which pays more than coffees.
- The footer and READMEs carry two links:
  - "Hire KarachiSol" → `karachisol.com/contact?topic=project`;
  - "Send feedback" → `?topic=tastekit`.
- Both topics exist in the KarachiSol contact page's `topicByParam`.
- There is no `funding` field in package.json, because this isn't a donation.

**Opening the MCP URL in a browser redirects to the landing page** (#56).
- The owner opened `mcp.karachisol.com/tastekit` and saw a raw `405 Method not allowed` JSON. That looks broken, even though it's correct MCP behaviour.
- A GET asking for `text/html` now gets a 302 to `/`, the landing page with the install command.
- MCP clients ask for `text/event-stream`, so they still get the 405. e2e covers both cases.

**Subdomains of karachisol.com, not new domains** (#52, #56).
- The owner doesn't want to keep buying domains.
- `tastekit.dev` is taken by an unrelated product: a free DESIGN.md library with a big "Buy me a coffee" button and "Share feedback".
- `mcp.karachisol.com` is shared on purpose: future KarachiSol MCP servers can live on other paths.
- The server answers at `/tastekit`, `/mcp` and `/api/mcp`. The rewrites are in `vercel.json`.

**Name: "TasteKit by KarachiSol"** (#54).
- TasteKit is a branch of the studio, not a separate company.
- Renaming gets more expensive with every user (npm name, server name in configs, URLs), so the name stays and is always shown with "by KarachiSol". Never use a bare TasteKit logo.
- Page titles read "X · TasteKit by KarachiSol". The footer reads "© TasteKit by KarachiSol".
- npm metadata: `homepage` = the product page, `author` = KarachiSol.

**Showroom home order: sites → install → try → labs carousel** (#53). Superseded by #73: hero → sites → how it works → compare → install → labs; there is no "try" band.
- Visitors want proof first, and people don't read long text. In the owner's words: "Labs mostly user parhy ge hi nahi."
- The order is: hero → six showcase sites, then the 11 older ones → "Add it to your AI tool" tabs for 10 clients → Try a brief → labs as an image carousel.
- Lab numbers ("01", "02") were removed everywhere, at the owner's request.
- Each install snippet was checked against the client's docs. Two details that are easy to get wrong:
  - Windsurf uses `serverUrl`;
  - Gemini CLI uses `--scope user`.

**Card previews are images, and hover-scroll was made cheap** (#41, #53).
- Live iframes cost about 30 MB per full scroll and made hover stutter.
- The cards use full-page screenshots, served as WebP `srcset` (540w and 1080w).
- Hover-scroll runs only for a fine pointer without reduced motion.
- Results:
  - first load 1,817 → 747 KB;
  - full scroll 7,657 → 1,404 KB;
  - layouts during hover 32 → 2.

**Hosted MCP as the default install** (#45–#49).
- The owner built a site with TasteKit and it came out mediocre. The cause: npm still had 0.2.0 (13 tools), and clients kept a cached old copy.
- With a hosted server, users add one URL and get every release with no updates on their side.
- Install commands everywhere use the hosted URL first. The local fallback is `npx -y tastekit-mcp@latest`; `@latest` stops clients from keeping an old cached version.

**Update notice for local installs** (#45, in 0.3.1).
- Local users can't be auto-updated.
- At stdio start-up the server makes one request to `registry.npmjs.org/tastekit-mcp/latest`, with a 2.5 s timeout. If a newer version exists, the first tool answer begins with a one-line notice.
- It sends no user data.
- It is off when `TASTEKIT_NO_UPDATE_CHECK`, `VERCEL` or `CI` is set.
- Code: `src/lib/update-check.ts`.

**npm trusted publishing (OIDC), no tokens** (#42–#44).
- The owner's npm tokens kept failing: granular-token expiry from January, 2FA prompts and stage settings. Trusted publishing removes the token entirely and adds provenance.
- npmjs settings for `tastekit-mcp` → Trusted Publisher:
  - GitHub Actions, user `Ubaidi5`, repo `TasteKit`, workflow `publish-npm.yml`, environment empty;
  - **Allow npm publish** checked, dist-tag unchecked.
- The workflow needs Node 24, `id-token: write`, **`registry-url: https://registry.npmjs.org`**, and no `NODE_AUTH_TOKEN`.

**One version number, read from package.json** (#42).
- `VERSION` comes from `createRequire(import.meta.url)("../package.json").version`.
- `tastekit --version`, `/health` and the skill engine copy all agree, and a unit test enforces it.

**Five engine rounds from showcase sites** (#28–#39); round six came later from the comparison (#63).
- Each round built six showcase sites from one-line briefs, wrote down what the engine got wrong in each site's `NOTES.md`, fixed the engine, and rebuilt the sites.
- Round 1 (#28) fixed niche detection, palette per brief and motion intent words. Round 2 (#30) made recipes obey their own rules and gave AA text on every shade. Round 3 (#34) labelled content the brief lacks as a sample and gave hard rules priority over recipes.
- Round 4 (#36) was niche routing: who or where words like "kids" or "home" no longer outweigh what is sold. It fixed 22 misroutes in a 64-brief probe.
- Round 5 (#38): sections with no real data are redrawn, scores are placeholders and never numbers, and the accent goes to the main button.
- Each round helped less than the one before. Round six (#63) was started by the owner and took its evidence from the with/without comparison instead.

**Honesty rules for demo content** (all showcase PRs).
- Never invent figures, reviews or clients. Use labelled placeholders (`[REPLACE]`) and mark samples as samples.
- Stock photos are marked as stand-ins. Wikimedia images are credited, and photos are checked by eye before use.
- The engine enforces part of this: scores are placeholders, and content the brief lacks is labelled as a sample.

## 4. How to

**Test the engine** (run before every PR that touches `tastekit-mcp/`):

```bash
cd tastekit-mcp && npm ci && npm run build && node scripts/unit.mjs && node scripts/e2e.mjs
```

- Unit: 149 groups.
- e2e runs stdio, HTTP, and the Vercel handler at `/`, `/mcp`, `/tastekit` and `/api/mcp`, with 29 tools each, plus the browser-redirect check.
- Guard: the largest spec stays under 60k characters.
- `scripts/decision-snapshot.json` (172 briefs) must stay byte-identical unless a decision change is intended. If one is intended, say which entries changed in the PR.
- `npm run build` also regenerates every lab. Commit those HTML files.

**Build the showroom:** `cd showroom && npm ci && npm run build`, then `npx astro preview` serves `dist/` on port 4321. Rebuild the labs (`cd tastekit-mcp && npm run build`) and the comparison (`node scripts/build-compare.mjs`) first when `scripts/shell.mjs` changed. Check it with `node tastekit-mcp/dist/cli.js check http://localhost:4321/` and `audit showroom/dist/index.html`.

**Release to npm:**
1. Run `cd tastekit-mcp && npm version X.Y.Z --no-git-tag-version`, add the release to `CHANGELOG.md`, open a PR and merge it.
2. On GitHub, go to Releases → Draft a new release, create tag `vX.Y.Z` on `main`, and publish. Do step 1 first: `v0.4.2` was tagged while `package.json` still said 0.4.1, so the workflow stopped and 0.4.2 never reached npm.
3. The workflow checks that the tag matches package.json and that the version isn't on npm yet, runs the tests, and publishes.
4. To verify, run `npx -y -p tastekit-mcp@latest tastekit --version`. To test a release without publishing, run the workflow manually with `dry_run`.

**Deploy the hosted server:** it deploys on its own when a merge changes `tastekit-mcp/`.
- Check `https://mcp.karachisol.com/health`, which returns `{"name":"tastekit-mcp","version":…}`.
- Deploy status shows as the "Vercel" commit status on GitHub.
- Vercel settings: preset **Other**, root `tastekit-mcp`. `vercel.json` sets the rest:
  - build `npm run build:server` (just `tsc`), output `public/`;
  - the function includes `{dist,library}/**`;
  - an ignoreCommand skips builds when nothing under `tastekit-mcp/` changed.

**Change an address.** Every place that holds a URL:
- `MCP_URL` in `showroom/src/lib/site-data.mjs`;
- the footer in `scripts/shell.mjs`, then run `npm run build`;
- both READMEs;
- `tastekit-mcp/public/index.html`;
- the MCP paths in `src/http-handler.ts` and the rewrites in `vercel.json`;
- in the KarachiSol repo, the two constants at the top of `src/components/products/tastekit.tsx`.

**Rebuild the comparison page:** run `node scripts/build-compare.mjs`. Add `--shots --round v2` (or `v1`) to re-take the desktop and phone stills (`compare/v2/<brief>/<a|b>-desktop|phone.webp`, round 1 in `compare/<brief>/`), which needs Playwright and Pillow. For a new round, add a folder and data file like `compare/v2/` and an entry at the front of `ROUNDS`. To add a brief to round 1:
1. Flip a coin for A/B and add the entry to `compare.json` before the builds are seen.
2. Run the two builds with the prompts in `compare/PROMPTS.md`, each in its own empty folder outside the repo.
3. Copy `index.html`, `BUILD-LOG.md` and `tastekit-spec.md` into `compare/<brief>/<a|b>/`.
4. Run `node scripts/build-compare.mjs --shots --only <brief>`.
5. Run `node scripts/check-compare-overflow.mjs` and put what it finds in `notes`.

**Re-shoot gallery previews** after a site or lab changes: run `node scripts/build-previews.mjs --only <dir>` from the repo root. It needs Playwright, Python and Pillow.

## 5. Traps already hit

- **Claude sessions can't push git tags.** The session's git proxy blocks tag pushes and the refs API. The owner creates tags through GitHub Releases. Triggering a workflow with `gh api .../dispatches` and `rerun-failed-jobs` both work.
- **No tool field may ask for the user's exact words.** The Claude directory rejected Wizzle (which vendors this engine) because `decide_design`'s `request` said "The user's request, verbatim". Fields must ask only for what the tool needs (a short summary of what to build), never for the user's own messages word for word.
- **`ENEEDAUTH` on publish** means `registry-url` is missing from `setup-node`, so the OIDC exchange never ran.
- **`404 package not found` during publish** means the npmjs trusted-publisher fields don't match, or "Allow npm publish" is unchecked.
- **Vercel `STATIC_BUILD_EMPTY_OUT_DIR`:** Vercel refuses an empty output directory. That is why `public/index.html` exists. Reproduce it locally with `npx vercel build`.
- **Vercel's Node runtime may pre-parse `req.body`** and drain the stream. `readJson` in `http-handler.ts` handles both cases.
- **A text-only fetch of a web page misses visual elements.** The tastekit.dev "Buy me a coffee" button was missed this way. Take a screenshot when the look matters.
- **Labs are generated.** A hand edit to `hero-lab/index.html` is lost on the next build.
- **The Vercel MCP connector in Claude sessions is the owner's employer team (Alfred Holdings), not TasteKit's.** Never create or change TasteKit projects through it. The container has no Vercel CLI login either, so Vercel steps for TasteKit are owner-only, from the dashboard.
- **Astro 7 needs Node 22.23.4 or newer.** `pages.yml` uses Node 24; a Vercel project for the showroom needs Node 24 too.
- **Vercel Hobby is for non-commercial use.** Move the `taste-kit` project to Vercel Pro before TasteKit Pro charges money.

## 6. How to work in this repo

These are the owner's standing preferences:
- Reply in Roman Urdu, short and plain.
- **Never add co-author lines to commits.** `gh` and `vercel` are available on the CLI.
- **Branch names describe the feature** (e.g. `feature/karachisol-subdomains-and-hire-link`). Never use a `claude/` prefix or a random name.
- **Plans and docs get descriptive file names**, so they are easy to find later.
- **TasteKit:** one PR per task, then merge it into `main` without waiting for approval. Never push straight to `main`.
- **KarachiSol site (`Ubaidi5/karachisol`):** open the PR but **don't merge it**. It is the live company site, and the owner reviews it.
  - Put everything in the PR before asking for review. A commit pushed after the owner merges never reaches `main` (this happened with #27).
- No stray files in the repo root. Screenshots and scratch files go in the session scratchpad.
- **Owner-only steps:** releases and tags, DNS, the Vercel and npmjs dashboards, and merging KarachiSol PRs. Give exact click-by-click steps.

## 7. Starting a new chat

Everything up to 17 December 2026 is done and live:
- the domains;
- the Hire and Feedback links;
- npm 0.4.1 (published 17 December 2026 by the tag `v0.4.1`), with the hosted server on 0.4.1 (29 tools; `/health` says 0.4.1). 0.4.0 was the first 0.4 release; 0.3.3 was merged (#64) but never released: 0.4.0 carries it;
- npm 0.4.3 is ready on `main` (the search and image checks, and the short-summary request, #76 to #80). It goes to npm when the owner publishes the release `v0.4.3`. 0.4.2 was skipped;
- the showroom redesign, and the showroom on Astro in the KarachiSol look (#73);
- the with/without comparison page (https://tastekit.karachisol.com/compare/);
- the KarachiSol product page (karachisol.com/products/tastekit), which shows 0.3.2 and links to both subdomains (KarachiSol PRs #27 and #29);
- this knowledge base.

No local state is needed: clone, install and test (section 4) and you have everything.

1. **Confirm the live state** before changing anything:
   - `curl https://mcp.karachisol.com/health` returns the version;
   - `npm view tastekit-mcp version` matches;
   - https://tastekit.karachisol.com/ loads.
2. **Pick the next enhancement with the owner** from the open items in section 8. Don't start engine round six unless asked.
3. **Close with this page:** when the work is done, update the sections above (live addresses, decisions with reasons, traps), so the next chat starts from here too.

## 8. Open items

- **More comparisons (optional):** add briefs to the with/without page, or redo it after the next big engine change. The method is in section 3.
- **Engine round seven (only when the owner asks).** Still open from the showcase `NOTES.md` files: imagery counts that follow the fallbacks, the `whatsapp-topics` light-green bubble and question headline, and the `reserve-header` nav mentioning Instagram. From the comparison: the gym B build's last membership card is clipped at 1440px and the invoicing A sign-up form is 10px off-screen at 320px (builder issues, noted, not engine bugs yet).
- **Optional, move the repo to a KarachiSol GitHub organisation.** After a move, update the npm trusted publisher owner and check the Pages domain.
