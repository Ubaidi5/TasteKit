# Build log — physio clinic (without)

- Built a single self-contained `index.html` (inline CSS/JS, Google Fonts only): hero, clinic-vs-home split, conditions grid, home-visit steps + "who it suits", first-session timeline, team, patient stories, fees/hours/areas, FAQ, booking form, footer.
- Concept: the clinic-to-home "route" — hero is an SVG street map with a dotted path from a clinic pin to a home pin and a therapist dot travelling along it (CSS offset-path; static under reduced motion).
- Palette: warm paper (#F5F0E7), deep green (#1E5A4B), near-black green ink, terracotta accent (#B9542F), saffron highlights. Type: Fraunces (display) + Manrope (body), plus a short Urdu line in Noto Nastaliq Urdu for local warmth.
- Honesty: no invented names, fees, numbers, reviews, addresses or areas; every such slot is a dashed terracotta `[REPLACE: …]` marker. Team photos are CSS/SVG silhouettes labelled "PHOTO — REPLACE"; testimonials are empty reserved blocks.
- Booking form toggles clinic/home (shows "area" field for home visits); the "Book at clinic / Request home visit" buttons preselect the mode; submit shows a not-connected [REPLACE] notice.
- Responsive 320–1440 via CSS grid + 3 breakpoints; mobile menu; reveal-on-scroll and all transitions disabled for prefers-reduced-motion.
- Checked once with Playwright/Chromium at 1440, 390 and 320 (scrollWidth == clientWidth at all three). Fixed: nav CTA text colour, default <figure> margins, placeholder chips breaking flex list rows, long single-column conditions list on mobile (made compact). Screenshots in `_check/`.
- Tools: Write/Edit, python3 for small string edits, `node -e` with `require('playwright')` for screenshots.
