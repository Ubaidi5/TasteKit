# Hisaab AI: build notes and engine feedback

Brief: "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic"

Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0). Variants 1 and 2 were also run. All three made the same wrong niche call, so variant 0 was kept.

## What the engine picked (variant 0)
- Direction: Swiss Editorial (runner-up Monochrome Ink). Fonts: Basteleur (Moonlight 300 / Bold 700, self-hosted from the Velvetyne GitLab, OFL, in `fonts/`) + Hanken Grotesk.
- Palette: primary #2F6050, secondary #78472A, neutral tint #6A887A. Colour system "Depth from close tones" (no accent hue, ink and paper).
- Sections: slim-autohide nav, abstract-glass-column hero, proof count + logo grid, artifact-cards, week-gantt, hover-name-list, problem-solution-result case study, result-cards, stacked-quote-lines story, ruled-row stats, archive-table, policy-table FAQ, three-path CTA, book-a-call, visit-quote-band footer.
- Motion: subtle. link-underline-draw, sticky-media-swap, scroll-progress-bar, header-hide-on-scroll, plus row-hover-shift as the direction's signature.
- Background: paper-grain, static. The engine picked no living background, so none was added.

## Engine bugs and weak picks
1. **Wrong niche (the main bug).** `detectNiche` scores "bookkeeping" (+3) and "tax" (+3) under law-consulting. That beats ai-product ("ai", +3) and SaaS, which gets 0 because "app", "free trial" and "a month" are not SaaS aliases and "invoices" doesn't match "invoicing". So a subscription app got the law firm / accountant playbook: goal "Book a free consultation", motion "subtle", audience "who are the people, what are the credentials". Every variant does the same, because the niche isn't re-rolled. Suggested fixes: weight product-shape words ("app", "free trial", "per month", "subscription", "SaaS", "platform") above topic words, add a `saas` alias for "app", and let `decide` accept `--niche`.
2. **No pricing section** in the composition, even though the brief gives a price (free trial, then Rs 1,500 a month). I added `one-price` from the pricing catalog.
3. **"Bold and futuristic" was mostly lost.** Motion was set to subtle and the background is paper grain. Only the hero (glass column) reads as futuristic. The motion call comes from the niche's "trust comes from calm" default even though the user said "bold".
4. **The recipes the spec picks don't fit an online product.** visit-quote-band's own "Don't use when" says "The business has no opening hours or address (an online product)", and the engine still picked it. archive-table ("decades of work") and problem-solution-result (named lawyers) don't fit either.
5. **The audit flags the spec's own picks.** `three-card-grid` fires because artifact-cards (3 cards) and result-cards (3 cards) are both prescribed, along with the three-path CTA and the contact recipe's 3-across time grid. I left this warning in place on purpose, because the spec asked for those sections.
6. **Rule conflicts inside the spec:**
   - The direction says "Never: gradients, drop shadows", but the hero recipe uses a radial-gradient sphere and a 3px hard offset shadow. I followed the hero recipe, inside the hero only.
   - The hero recipe wants an italic second line, but Basteleur has no italic and the tokens set `font-synthesis: none`. I used the type system's other option: a muted-ink second line, indented.
   - scroll-progress-bar's own note says "Don't use for landing pages", but the nav recipe asks for it. I kept it, because the page is long.
   - The colour system allows at most one inverted band, but hover-name-list wants a dark ground and the footer is dark. I kept the team list on a light ground.
   - The motion never-do list says no count-ups, but ruled-row, one-price and result-cards each ask for a count-up. I didn't add any. Instead the stats rules draw in once.
7. **Glyph quirk.** Basteleur's uncial capital A makes "AI" read as "aI" in the wordmark and the h1. That's awkward for a brand with "AI" in its name. The engine could flag display fonts with unusual capitals when the brand name is all caps.
8. **The same palette for unrelated briefs.** `decide` gave exactly this palette (#2F6050 / #78472A / #6A887A) to the nonprofit brief (Parhai) too, and `bachat/` already uses it. `palette --product … --vibe …` for this brief returns Terracotta & clay instead. The mood seeding in `decide`/`composeDNA` looks stuck.

## Deviations from the spec, and why
- Goal: "Start 14 days free" instead of "Book a free consultation", because the niche was wrong. book-a-call is kept as a secondary "20-minute walkthrough".
- Added: pricing `one-price`, because the brief has a price and the spec had no pricing section.
- Dropped: case-study triptych and archive-table. A new app has no case history or decades of projects, and the spec says to leave out sections with no real content.
- Added a small "One HBL alert, three seconds" scrollytelling block under the features. It gives the spec's `sticky-media-swap` motion (its signature moment) somewhere to live, because no section in the composition carried it.
- Proof: the bank names are set as text, not logos, with a no-partnership line, because using the banks' logos would imply a partnership.
- Footer visit-quote-band: "Open hours" became "Support hours" and the address is a clearly marked placeholder office.
- Team: initials only (no portraits). The slot shows a big monogram and a one-line bio. Rows open a bio `<dialog>`.
- Three-card warning: kept; see bug 5.
- Copy: "14 days" for the trial length, the testimonials, the beta figures and the bank-SMS samples are invented. Each is marked `[REPLACE]` in an HTML comment, and the footer says the brand, figures and people are samples. Phone and email are placeholders (0300 0000000, `.example` domain).

## Photos (checked by eye)
- `photo-1470071459604-3b5ec3a7fe05`: green hills and a cliff edge under a low sun. Used in the footer quote band, shown in grayscale. Returns HTTP 200.

## Audit
`audit hisaab-ai/index.html --fonts "Basteleur,Hanken Grotesk"` gives 0 errors, 1 warning (three-card-grid, see above) and 1 note (one ", not X" sentence, "software, not a tax adviser", which is within the one allowed per page).

## Checks
No horizontal scroll at 375 or 1440. The phone drawer traps focus, closes on Esc and returns focus to the menu button. The team sheet is a native `<dialog>`. The booking demo validates inline and shows a success state that says nothing was sent. Reduced motion stops the header slide, the gantt growth, the rule draw and the sphere drift. FAQPage JSON-LD matches the visible table.
