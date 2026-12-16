# With or without TasteKit: the prompts

Every build on the comparison page (`compare/index.html`) was made by a fresh AI agent, using the same Claude model and the same settings, from the prompt below. Each agent worked in its own empty folder and was told not to look at this repository, at the other builds, or at the web for inspiration.

- `{BRIEF}` is the brief.
- `{DIR}` is the build's own folder, inside `{ROOT}`, the folder that held all six builds. Those two paths are the only things shortened here.
- Builds without TasteKit got exactly the common prompt.
- Builds with TasteKit got the common prompt plus the TasteKit section, inserted before the last line.

Nothing was edited after an agent finished, apart from deleting its `_check/` screenshots. Which build is A and which is B was decided by a coin flip per brief. The result is in `compare.json`.

## Common prompt

```text
Build a one-page marketing website for this brief:

  "{BRIEF}"

Rules (the same for every build in this comparison):

1. Output: one self-contained file, `{DIR}/index.html`. Inline CSS and JS. Google Fonts are allowed. No frameworks, no build step, no other files except the ones named below.
2. No photos. Don't hotlink or download any image. Where a photo would go, draw it with CSS or SVG, or use a clearly labelled placeholder block.
3. Be honest. The brief gives no reviews, ratings, client names, statistics, prices, addresses, phone numbers or founding year, so don't invent any. Where the page needs one, show a visible placeholder marked [REPLACE].
4. It must work from 320px to 1440px wide, with no horizontal scroll, and keep reduced-motion users in mind.
5. Aim for the quality of a professional design studio's landing page.
6. Check it once: open the page in Chromium (Playwright is installed, `require('playwright')`, `chromium.launch()`) at 1440px and at 390px, look at the screenshots, and fix anything broken: overflow, overlap, unreadable text. Save the screenshots under `{DIR}/_check/`. Then stop. Don't do further rounds of polish.
7. Work only inside `{DIR}`. Don't read, list or open anything under /home/user (including any website or design files there), and don't look at other folders in {ROOT}. Don't browse the web for design inspiration.
8. When you finish, write `{DIR}/BUILD-LOG.md`: 5–10 short lines on what you built and the main design choices, plus any tools or commands you used.

Your final reply: one line saying it is done.
```

## TasteKit section (TasteKit builds only)

```text
Design tool for this build: TasteKit, a design MCP server. Here you run it through its CLI, the published npm package:

  npx -y -p tastekit-mcp@0.3.2 tastekit <command>

- Start with `npx -y -p tastekit-mcp@0.3.2 tastekit decide "{BRIEF}" > {DIR}/tastekit-spec.md`. Read the spec and build from it.
- Where the spec tells you to fetch a recipe or catalog entry, use the matching CLI command (`tastekit hero <id>`, `tastekit footer <id>`…; `tastekit --help` lists them).
- Where a spec rule conflicts with rules 1–3 above (for example, it suggests photos), the rules above win.
- Before checking in the browser, run `npx -y -p tastekit-mcp@0.3.2 tastekit audit {DIR}/index.html` and fix what it reports as errors.
```
