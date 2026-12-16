# BUILD-LOG

- Built a one-page marketing site (`index.html`, inline CSS/JS) for an invoicing and expense app for small creative agencies, under the working name "Folio" (marked [REPLACE]).
- Look: warm paper background, ink black, one vermilion accent. Fraunces serif for headlines, Inter for body text, JetBrains Mono for labels and figures, so it reads like studio paperwork.
- Hero: a CSS-drawn invoice mockup built from time and expense lines, with floating "receipt captured" and "invoice paid" cards. It is labelled "Illustration · sample figures".
- Sections: problem (3 pains), a dark "how it works" band (3 steps with mini UI), a features bento with phase-budget bars, a before/after comparison, a proof area, pricing, an FAQ (details/summary) and a signup CTA.
- Honesty: quotes, metrics, logos, prices, contact, address, legal entity and integrations are all yellow dashed [REPLACE] placeholders. Nothing is invented.
- Responsive from 320 to 1440 (grid collapses, mobile menu, hero cards stack under 480px). Scroll reveals are skipped and transitions disabled under prefers-reduced-motion. Also has a skip link and focus-visible styles.
- Check: a Playwright (Chromium) script took screenshots at 1440 and 390 into `_check/` and measured scrollWidth (no overflow). After that I fixed hero card overlaps, the PAID stamp sitting on top of an amount on mobile, and wrapping labels on the phase bars.
- Tools: Write/Edit, python3 for small string replacements, node + playwright for the screenshots.
