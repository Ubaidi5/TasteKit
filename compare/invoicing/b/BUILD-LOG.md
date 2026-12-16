# Build log: invoicing and expense app for small creative agencies

- Built `index.html`, a one-page landing page for a working product name, "Folio" (marked [REPLACE]). It is one file with inline CSS and JS and no images.
- The design follows the TasteKit spec (`tastekit decide`): "Monochrome Ink" direction, ink on paper, square corners, 1px ink hairlines, no shadows. The red accent appears in only 3 places: the two trial buttons and the "Paid" stamp.
- Sections come from the spec's recipes, fetched with `tastekit nav|hero|features|testimonials|pricing|faq|footer|backgrounds|recipes <id>`:
  - square floating nav with a phone top sheet;
  - isometric file-box hero drawn in SVG, with invoice, expense and retainer cards rising out of it, on a dot grid;
  - customer case-study links;
  - Invoices, Expenses and Details panels as stacked sticky sections, with drawn product UI;
  - results cards on an inverted band;
  - plans-to-table pricing (tabs on phones), with plan doubts listed under it;
  - drawn-horizon footer.
- Honesty: no real customers, results, prices, trial terms, contact details or city were given, so each is a visible `[REPLACE]` placeholder. Product UI numbers are labelled "Sample data".
- Fonts: Fontshare's Supreme and Switzer were swapped for Host Grotesk and Azeret Mono (Google Fonts only, per the rules).
- Motion: masked line reveal on the hero and closing headlines, stacked sticky panels, press feedback on buttons, a bottom-sheet demo dialog, and a scroll-linked footer sunrise. All of it is off under prefers-reduced-motion.
- Checks:
  - `npx -y -p tastekit-mcp@0.3.2 tastekit audit index.html` reports 0 errors and 1 warning (three-card-grid, from the 3×2 hairline spec grid).
  - A Playwright/Chromium pass at 1440, 390 and 320px found no sideways scroll. Screenshots are in `_check/`.
  - Fixes from that pass: the footer grid at 320px, side padding inside the panels on phones, and the phone spec-grid borders.
