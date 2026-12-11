# Changelog

Changes merged to `main`, by pull request (titles as merged; newest first within each group).

## Engine and spec

- **#32** Spec and bundle headroom: largest spec 59.6k → 54.8k chars, playground engine.js 157 → 119 KB gzip, no decision changed. Detail that comes with a fetch the spec already names (motion never-do list, copy tells with fixes, typography principles) moves behind that tool call; every decision is checked byte-identical against a baseline snapshot.
- **#30** Engine fixes, round two: recipes obey their own rules, AA text on every shade, honest image budgets, one owner per size, niche-true footers and nav, fewer lint false positives.
- **#28** Engine fixes from the showcase builds: niche detection (product signals win; forced niche via the brief's `niche` field and CLI `--niche`), palette per brief, motion intent words ("scroll animation", "parallax"… raise motion to expressive), stated prices parsed into a pricing section, structured recipe exclusions (`excludeWhen`) enforced in every picker, niche-aware wording, spec consistency checks (`specConflicts`), fewer audit false positives.

## Showcase

- **#31** Showcase: six sites refreshed to the round-two engine.
- **#29** Showcase: five sites rebuilt on the fixed engine.
- **#27** Showcase: six sites built from one-line briefs, with engine spec and notes (`attarhouse/`, `smashbros/`, `zameen-dha/`, `qanoon/`, `hisaab-ai/`, `parhai/`, each with `tastekit-spec.md` and `NOTES.md`).

## Site and playground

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
