# With or without TasteKit, round 2: the prompts

Every build in round 2 of the comparison page (`compare/index.html`) was made by a fresh AI agent, using the same Claude model and the same settings. Each agent was given one line: "Read `{DIR}/TASK.md` and do exactly what it says. It is your whole task." `TASK.md` held the prompt below, and `CLIENT.md` held the brief's fact sheet from `facts/`. Both files sit in each build's folder.

- `{BRIEF}` is the one-line brief, the same as round 1.
- `{DIR}` is the build's own folder, inside `{ROOT}`, the folder that held all ten builds. Those two paths are the only things shortened here.
- Builds without TasteKit got exactly the common prompt.
- Builds with TasteKit got the common prompt plus the TasteKit section, inserted before the last line.

The clients are made up for the test. The photos are free Unsplash photos, checked by eye, standing in for the client's own.

Nothing was edited after an agent finished, apart from deleting its `_check/` screenshots. Which build is A and which is B was decided by a coin flip per brief before the builds started. The flip is recorded in `compare.json`.

## Common prompt

```text
Build a one-page marketing website for this brief:

  "{BRIEF}"

The client has answered your questions: their facts (and their photos, if they have any) are in `{DIR}/CLIENT.md`. Read it first.

Rules (the same for every build in this comparison):

1. Output: one self-contained file, `{DIR}/index.html`. Inline CSS and JS. Google Fonts are allowed. No frameworks, no build step, no other files except the ones named below.
2. Photos: use only the client's photos listed in CLIENT.md, hotlinked. No other images; draw anything else with CSS or SVG.
3. Be honest. Use only the facts in CLIENT.md. Don't invent reviews, ratings, statistics, prices, addresses, phone numbers or anything else. Where the page needs something the client didn't give, show a visible placeholder marked [REPLACE].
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

  npx -y -p tastekit-mcp@0.4.0 tastekit <command>

(below, `tastekit` means that whole command)

- Start with `tastekit decide "<the brief>" --brand "<the name in CLIENT.md>" --content "<every fact from CLIENT.md, as one paragraph, photo links included>" > tastekit-spec.md` in your folder. Read the spec and build from it. If it opens with "Ask the client first", the answers are in CLIENT.md; anything still unanswered stays a [REPLACE] placeholder.
- The spec's **Section code** line names `get_section_code` calls; run them as `tastekit code <ids>` and build each of those sections from that code: keep the composition, swap in the spec's tokens and the client's content and photos, rebuild with fluid sizes.
- Where the spec tells you to fetch a recipe or catalog entry, use the matching CLI command (`tastekit hero <id>`, `tastekit footer <id>`…; `tastekit --help` lists them).
- Where a spec rule conflicts with rules 1–3 above, the rules above win.
- Before checking in the browser, run `tastekit audit index.html --brief "<the brief plus every fact from CLIENT.md>"` and fix what it reports as errors. Then run `NODE_PATH=$(npm root -g) tastekit check index.html` (it opens the page at 320, 768 and 1440px) and fix what it finds.
```
