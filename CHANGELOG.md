# Changelog

## Releases (npm: `tastekit-mcp`)

- **0.4.3** (there is no 0.4.2 on npm: its tag did not match `package.json`, so the publish stopped)
  - **A short summary, not the user's words** (#76, #77): `decide_design` and `start_design_brief` ask for a summary of what to build, at most 300 characters, and `content` asks only for facts that go on the page.
  - **Image checks in the lint** (#80): `audit_ui` warns about `<img>` without width and height or an aspect-ratio (`img-size`, layout shift), and notes four or more images with none lazy-loaded (`img-lazy`).
  - **Search basics in the lint** (#78): `audit_ui` flags a whole page with no `<title>` (error), two titles, no meta description, no `<html lang>`, no `<h1>` (warnings) or more than one `<h1>` (note). Sections and components are not judged, and several pages linted together are judged one by one (#79).
- **0.4.1**
  - **The client's answers count** (#71): photo links and a "Photos:" line count as the client's own photos; attributed quotes and "what patients said" count as reviews; a phone number, email address or @handle in the answers reaches the footer. "Testimonials: none", "no case studies" and "no customer logos" leave those sections and recipes out instead of asking again.
  - **Nothing page-sized left empty** (#71): the founder's letter needs the founder's words; press covers, awards and a rating breakdown need press, awards and reviews. A proof section with nothing true to show is left out.
  - **Section code in calls that work** (#71): the spec splits its `get_section_code` list into calls of four, and `tastekit code` answers every id at once.
- **0.4.0**
  - **Ask first** (#65): `decide_design` opens with at most six questions for facts the page needs and the brief lacks.
  - **Section code** (#66): `get_section_code`, the 29th tool (CLI `code`). It returns the lab's working HTML/CSS for all 274 section recipes, desktop and phone, and the spec names the calls.
  - **Checks** (#67): the `audit_ui` facts check (`brief`) flags invented counts, ratings, prices and phone numbers. `tastekit check` opens the page at 320, 768 and 1440px.
- **0.3.3**
  - Engine round six (#63): the goal is the action the brief names, with no invented offers; bakeries and sweet shops are counter shops; every Fontshare font has a Google alternative, and "Google Fonts only" in the brief is obeyed.
- **0.3.2**
  - Brand: TasteKit by KarachiSol. npm `homepage` → karachisol.com/products/tastekit, `author` KarachiSol, README headers.
  - The hosted server also answers at `/tastekit`.
- **0.3.1**
  - Update notice for local installs: when a newer release is on npm, the first answer says so once, with the `npx -y tastekit-mcp@latest` fix. It makes one request to the public registry at start-up and sends no user data; turn it off with `TASTEKIT_NO_UPDATE_CHECK=1`.
  - The Streamable HTTP handler is shared with the hosted (Vercel) server (#45).
  - `npm run build:server`.
- **0.3.0** — everything below from #6 to #41. Compared with 0.2.0, which had 13 tools:
  - 28 MCP tools. `decide_design` turns a one-line brief into a full decision and spec.
  - Section catalogs for nav, hero, features, how-it-works, stats, work, team, testimonials, pricing, FAQ, contact and footer.
  - Motion Stories and Backgrounds.
  - Five rounds of engine fixes, and the `niche` field and `--niche` flag.
  - `tastekit --version`.
  - Docs install with `npx -y tastekit-mcp@latest`, so clients don't keep an old cached copy.
  - Released by the tag-triggered publish workflow (#42).
- **0.2.0** — first npm release (5 December 2026): the interview flow (`start_design_brief` → `recommend_directions` → `get_design_spec`), the design libraries and `audit_ui`.

## Pull requests

Changes merged to `main`, by pull request (titles as merged; newest first within each group).

## Engine and spec

- **#71** TasteKit 0.4.1, from comparison round 2. Every bug the five TasteKit builds reported is fixed. Fed the round-2 fact sheets, the five specs now ask nothing. (0.4.0 asked again for photos and reviews, and said there was no phone, email or Instagram.)
  - **Facts (`exclusions.ts`):**
    - `clientPhotos()` reads image links, photo hosts and shared folders, and a "Photos:" line; "none yet" still means none.
    - Quotes with a dash and a name count as quotes.
    - New facts: `press`, `awards`, `founderWords`, `noLogos`.
    - `teamSize` ignores counts inside quotes ("fed 200 people") and class sizes ("6 people max").
  - **Sections the client said it can't fill** (`saidNone`): testimonials and case studies are left out with a "Left out" line.
  - **Footer (`localFooter`):** reads a real number, address or handle from `content`.
  - **Questions:** no team question when the answers name people with a role; no reviews question when the client said none.
  - **New exclusion rules:** `no-press`, `no-awards`, `no-founder-words` and `no-logos`, on `founder-letter`, the press and awards proof patterns, the logo recipes and patterns, and `proof-guest-rating-breakdown` (`no-reviews`).
  - **Proof slots:** when every niche pattern for a slot is ruled out, the section is left out rather than filled from other niches.
  - **Portfolio photos:** a portfolio's per-item motion pattern now gets its photos.
  - **Section code:** the spec splits the list into calls of four ids; `tastekit code` answers all at once.
  - **Snapshot:** 40 of 172 entries changed, all in proof or team picks. One unit group was added.
- **#67** TasteKit 0.4, step 3: check the built page. `audit_ui` takes `brief` (CLI `--brief`) and flags `invented-figure` for counts, ratings, prices, percentages, 'since' years and phone numbers that the client never gave; honest placeholders are left alone. `tastekit check <file|url>` opens the page at 320, 768 and 1440px and lists sideways scroll, boxes off screen or cut by their parent, `[REPLACE]` in display type and broken images (needs Playwright; `--script` prints the browser JS). The skill runs both until clean.
- **#66** TasteKit 0.4, step 2: real code per section. `get_section_code` (29th tool; CLI `tastekit code`) returns the lab's own working HTML/CSS for any of the 274 section recipes, desktop and phone, generated into `library/renders.json` from the lab render scripts. The spec names the calls for the page's sections, and the skill builds each section from its code: keep the composition, swap the tokens and content.
- **#65** TasteKit 0.4, step 1: ask the client first. `decide_design` (and `tastekit decide`) opens with at most six questions for the facts the page needs and the brief lacks: the name, photos or screenshots, prices, how to reach the business, address and hours, reviews, figures, the team and past work. The builder asks once, then calls again with the answers. The spec and the decision table are unchanged. Plan: `docs/plans/tastekit-0-4-ask-build-from-code-check-plan.md`.
- **#63** Engine fixes, round six, from the with/without specs: the goal is the action the brief names (`briefActions`), and niche goals no longer invent an offer ("free first class", "free consultation", "free trial"), so no "Stated price" comes from one. A bakery is a counter shop: order ahead or visit, never "Reserve a table". Every Fontshare font has a Google alternative, printed in the spec as a swap line; "Google Fonts only" in the brief gives Google fonts only. 39 of 172 snapshot entries changed, all from the new goals.
- **#38** Engine fixes, round five: score and case-study sections are redrawn when the brief has no reviews or cases (`redrawWhen`). One rule per thing: scores are a labelled placeholder, never a number, including in heroes. A footer with no email leads with the main action and shows a plain-text `[REPLACE]` email. The accent goes to the main button. Stats are left out under a hero that already has a number row. Team and imagery wording now fits the niche. Wikimedia Commons is suggested for named places. Fewer lint false positives. 17 of 172 snapshot entries changed, all intended.
- **#36** Niche routing: words that say who or where ("home", "kids", "classes") no longer outweigh what is sold. "Home delivery restaurant" → restaurant; "kids coding bootcamp" → edtech; 22 misroutes fixed across a 64-brief probe. The index moment fits at 320px.
- **#34** Engine fixes, round three: portrait team recipes need staff photos; `map-counts` needs named places. Content the brief lacks is labelled as a sample. Each of these now beats what a recipe asks for: the accent budget, a 0px radius, opaque sections, and a single hero surface. `changelog-on-homepage` gets a full recipe. CLI help lists every catalog command.
- **#32** Spec and bundle headroom: largest spec 59.6k → 54.8k chars, playground engine.js 157 → 119 KB gzip, no decision changed. Detail that comes with a fetch the spec already names (motion never-do list, copy tells with fixes, typography principles) moves behind that tool call; every decision is checked byte-identical against a baseline snapshot.
- **#30** Engine fixes, round two: recipes obey their own rules, AA text on every shade, honest image budgets, one owner per size, niche-true footers and nav, fewer lint false positives.
- **#28** Engine fixes from the showcase builds: niche detection (product signals win; forced niche via the brief's `niche` field and CLI `--niche`), palette per brief, motion intent words ("scroll animation", "parallax"… raise motion to expressive), stated prices parsed into a pricing section, structured recipe exclusions (`excludeWhen`) enforced in every picker, niche-aware wording, spec consistency checks (`specConflicts`), fewer audit false positives.

## Showcase

- **#39** Showcase: six sites refreshed to the round-five engine.
- **#37** Showcase: six sites refreshed to the round-three engine, with samples labelled and stock photos marked as stand-ins.
- **#31** Showcase: six sites refreshed to the round-two engine.
- **#29** Showcase: five sites rebuilt on the fixed engine.
- **#27** Showcase: six sites built from one-line briefs, with engine spec and notes (`attarhouse/`, `smashbros/`, `zameen-dha/`, `qanoon/`, `hisaab-ai/`, `parhai/`, each with `tastekit-spec.md` and `NOTES.md`).

## Site and playground

- **#75** Labs: the "Using a recipe" band at the bottom of 14 labs is three accordions (It picks one from your brief, Ask for one by name, Read the full recipe), each holding its text and code, instead of three columns of text.
- **#74** Labs: each of the 347 recipes in the 15 labs has a **Copy for your AI** button ("then paste it in your AI chat") instead of the bare `id⧉`. It copies a prompt naming the recipe and the call that returns its code (`get_section_code`, `get_story_catalog`, `get_background_catalog` or `get_motion_recipes`); the Moments Lab gets one too. Each lab's intro says once what the button does and links to the install steps; the rest of the intro moves into a "More about these recipes" accordion. Lab previews re-shot. A unit group checks every prompt resolves.
- **#73** The showroom on Astro (`showroom/`), in the KarachiSol look TasteKit decided for itself (Newsreader, Inter Tight, Geist Mono; cobalt `#2346e0`). New top bar (Sites, Labs panel, Compare, GitHub, one "Add to your AI tool" button; Menu on phones); a `diagram-flow-line` hero; compact site cards with the colour dots beside the name; How it works as four tiles with real engine output and accordions; install in three steps per tool with copy buttons that say what they copy, and four questions. The Brief Playground is removed (`/playground` redirects home), with its builder, bundles and `esbuild`. Labs and the comparison take the new shell. GitHub Pages now builds `showroom/` on Node 24; a Vercel project is next (owner steps in the plan). `tastekit check`: no findings; `audit`: 0 errors, 0 warnings.
- **#70** With or without, round 2 (`compare/v2/`, `tastekit-mcp@0.4.0`): the same five briefs, each given the same made-up client fact sheet (name, prices, hours, contacts, quotes and five to eight checked photos, `compare/v2/facts/`). New coin flips were recorded before the builds. The TasteKit builds ran `decide` with the facts, `code`, `audit --brief` and `check`. Afterwards `tastekit check` and the lint were run on all ten builds: the five TasteKit builds have no errors or warnings, and the five without TasteKit all have AI-default fonts and the one-word accent headline; physio B (without) is 2px off-screen at 320px. Two 0.4.0 bugs showed up on the TasteKit side, noted on the page: photos and quotes in the facts were not recognised (the spec still asked for them), and the spec's `code` line named more ids than one call returns. The page now shows round 2 first and round 1 below it; round 1 is unchanged.
- **#62** With or without: two more briefs, a law firm in Islamabad and a gym in Karachi. They were built the same way (same prompts, `tastekit-mcp@0.3.2`, coin-flip A/B recorded before the builds were seen), so the page now has five. A new overflow check (`scripts/check-compare-overflow.mjs`) was run on all ten builds at 320, 390 and 1440px. It found two problems, both noted under the build and not fixed: invoicing A (without TasteKit) has a sign-up form 10px off-screen at 320px, and gym B (with TasteKit) has its last membership card cut off at 1440px. `build-compare.mjs --shots --only <briefs>` re-takes only some stills.
- **#61** With or without (`compare/`): three briefs (a Lahore bakery, a Karachi physio clinic and an invoicing app for agencies), each built twice by fresh agents on the same model under the same written rules, once with `tastekit-mcp@0.3.2` and once without. They are shown blind as A/B by coin flip, with a guess-then-reveal step, full-page desktop and phone stills, the build logs, the specs and the prompts (`compare/PROMPTS.md`). One TasteKit build loaded fonts from Fontshare against the rules; this is noted on the page and the build is shown as made. A "With or without" link was added to the shared footer and a band to the showroom home. The page is not a work card.
- **#60** Knowledge base: KarachiSol PR #29 is merged, so karachisol.com/products/tastekit links to both subdomains. The pending item and the new-chat step that checked it are removed.
- **#59** Knowledge base: restore the "Open items" heading.
- **#58** Knowledge base: a "Starting a new chat" section (check the live state, check KarachiSol PR #29, pick the next task with the owner, update this page at the end). The open items now show KarachiSol PR #27 merged and #29 (subdomain links) open.
- **#57** Knowledge base: `docs/knowledge-base/tastekit-by-karachisol-knowledge-base.md` collects what is live, every decision with its reason, release and deploy steps, the traps hit, and the open items. A root `CLAUDE.md` points new sessions to it, and the December handoff note is marked superseded.
- **#56** KarachiSol addresses: the showroom moves to `tastekit.karachisol.com` (old github.io links redirect) and the hosted server is published as `mcp.karachisol.com/tastekit` (`taste-kit.vercel.app/mcp` keeps working), in both READMEs, the shared footer, the gallery's install tabs and the server's landing page. The footer and READMEs add "Hire KarachiSol" and "Send feedback" links in place of a donation button. Opening the MCP URL in a browser now goes to the landing page instead of showing a 405 error; MCP clients are unaffected.
- **#55** Handoff note: `docs/plans/handoff-tastekit-by-karachisol-december-2026.md` (what is live, owner steps, next tasks).
- **#54** Brand: TasteKit by KarachiSol. Page titles, the shared footer ("© TasteKit by KarachiSol", linking to the product page), both READMEs, npm metadata and the hosted server's landing page; version 0.3.2.
- **#53** Showroom home redesign. New order: hero → sites (six showcase sites first) → "Add it to your AI tool" tabs for 10 clients, each snippet checked against the client's docs → Try a brief → labs carousel. First load 1,817 → 747 KB and a full scroll 7,657 → 1,404 KB (WebP srcset previews, fonts loaded per card), with 32 → 2 layouts during a hover-scroll.
- **#52** MCP server also answers at `/tastekit`, ready for the shared KarachiSol host `mcp.karachisol.com/tastekit`; `/mcp` is unchanged.
- **#49** Site footer (gallery, every lab, playground): the install command is the hosted server, `claude mcp add --transport http tastekit https://taste-kit.vercel.app/mcp`, with the connector URL and the local `npx` option under it. The command now wraps instead of being cut off.
- **#48** Docs: the hosted server (`https://taste-kit.vercel.app/mcp`) is the first install option.
- **#47** Vercel deploy fix: a small landing page in `public/` (how to add the server), since Vercel refuses an empty output directory; health check at `/health`.
- **#46** Release 0.3.1.
- **#45** Hosted MCP on Vercel: `api/mcp.js` and `vercel.json` around a shared Streamable HTTP handler. Plus an update notice for local installs: when a newer release is out, the first answer says so once (opt out with `TASTEKIT_NO_UPDATE_CHECK=1`).
- **#44** npm publish keeps `registry-url`, without which the trusted-publishing (OIDC) exchange never ran (ENEEDAUTH); publish logs verbosely.
- **#43** npm trusted publishing (OIDC): the publish workflow needs no npm token; Node 24 / npm 11.5.1+.
- **#42** Release 0.3.0: version from `package.json` everywhere, a tag-triggered npm publish workflow with provenance, and update instructions in the READMEs.
- **#41** Gallery: still full-page previews instead of live iframes (30 MB → 7.8 MB when the whole page is scrolled).
- **#35** Site QA sweep: every page checked at six widths. Fixes: the lab footer's copy button, anchors hidden under the sticky filter, card previews hidden from screen readers, overflow at 320px, 44px tap targets, and lazy-loaded demo images. Report in `docs/qa/site-qa-2026-12.md`.
- **#33** Docs refresh: the READMEs list all 28 tools, the CLI commands, brief fields, labs and showcase sites; this changelog added.
- **#26** Backgrounds: 24 surfaces that recolour from the palette + Backgrounds Lab (`get_background_catalog`, brief field `background`).
- **#25** Motion Stories: 21 scroll-driven product stories + Motion Stories Lab (`get_story_catalog`, brief field `story`).
- **#24** Brief Playground: type a brief, see the engine's page plan live in the browser (`playground/`).
- **#23** Lab top bar: one row with previous/next and an All labs panel.
- **#22** Lab footer: labs in page order with a drawn page, big TasteKit word kept.

## Section catalogs

Each adds an MCP tool, a brief field, a CLI command, a skill reference file and a lab.

- **#21** Contact / Booking catalog: 23 recipes in 8 families + Contact Lab (`get_contact_catalog`).
- **#20** Work / Gallery catalog: 23 recipes in 8 families + Gallery Lab (`get_work_catalog`).
- **#19** Team / About catalog: 23 recipes in 7 families + Team Lab (`get_team_catalog`).
- **#18** Navigation + phone menu catalog: 23 recipes in 8 families + Nav Lab (`get_nav_catalog`).
- **#17** FAQ catalog: 23 recipes in 8 families + FAQ Lab (`get_faq_catalog`).
- **#16** Stats catalog: 24 recipes in 8 families + Stats Lab (`get_stats_catalog`).
- **#15** Pricing catalog: 24 recipes in 7 families, picked per brief; Pricing Lab (`get_pricing_catalog`).
- **#14** How it works catalog: 23 recipes in 7 families, picked per brief; How It Works Lab (`get_process_catalog`).
- **#13** Testimonials catalog: 23 recipes in 8 families + Testimonials Lab (`get_testimonials_catalog`).
- **#12** Features catalog: 20 recipes in 7 families, picked per brief, with a Features Lab (`get_features_catalog`).

Earlier (#1–#11): the MCP server, skills and CLI, the hero (#9, #10) and footer (#11) catalogs, signature moments and the Moments Lab (#6), and the first example sites.
