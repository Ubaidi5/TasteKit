# Build log: Kharcha landing page (without)

- Built one self-contained `index.html`: sticky nav, hero, "who it's for" strip, 5-tile bento of features, a dark project-profit spotlight, 3-step flow, pricing with a monthly/yearly toggle, data promises, an honest beta section, FAQ (`<details>`), final CTA and footer.
- Look: warm paper background, ink black, vermilion accent, green for paid and profit. Fraunces for headlines, Inter for body text, JetBrains Mono for numbers and labels (Google Fonts).
- No photos were provided, so every product screen (invoice, WhatsApp reminder, receipt, quote-to-invoice, retainer calendar, currencies, profit bars) is drawn in CSS and SVG. Each is labelled "Illustration · sample data", and the profit chart shows proportions, not money.
- Honesty: only facts from CLIENT.md are used. Yearly prices (USD 15.20 and 39.20 a month) are worked out from the stated 20% off. The testimonial, the legal links and the company name/address are visible [REPLACE] placeholders.
- Responsive from 320px to 1440px using grids that collapse and clamp() type, with a menu button below 920px. Reduced motion turns off the floating, reveal and bar animations and smooth scrolling.
- Checked with Playwright Chromium (`_check/shot.js`, `_check/view.js`) at 1440, 390 and 320 px. scrollWidth matched the viewport each time.
- Fixes from the check: smaller hero H1, the strip and mobile menu had lost their side padding, the WhatsApp bubble covered the invoice buttons, and the receipt chip overlapped the invoice title on mobile (now hidden below 640px).
- Tools: Write, sed/python3 for edits, node + playwright for screenshots.
