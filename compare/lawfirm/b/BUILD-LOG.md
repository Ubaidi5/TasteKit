# Build log: Islamabad family and property law firm landing page

- One self-contained `index.html` (inline CSS and JS, Google Fonts only): hero, practice areas, overseas-client strip, 4-step process, principles, advocates, booking section, FAQ, CTA band, footer.
- Palette: deep ink green, warm parchment and brass, for a calm, discreet, trustworthy tone. Type: Fraunces (serif display), Manrope (body), Noto Nastaliq Urdu for one Urdu line as a local touch.
- In the hero, a "Start your booking" card (matter + in person/video) prefills the full booking form and scrolls to it. The practice-area links prefill it too.
- Booking form: chip radios, client-side validation with inline errors, no past dates, consent checkbox, and an accessible success state with a summary. It is marked as a demo until it is connected to a real backend.
- No photos: the Margalla-style hills, the icons, the map and the advocate portraits are drawn in SVG/CSS and labelled as placeholders.
- Honesty: firm name, address, phone, email, hours, fees, advocate names/enrolments, the partner quote and the bar details are all visible `[REPLACE]` tags. The page has no reviews, statistics or founding year.
- Responsive from 320px to 1440px, with a mobile menu below 760px. Scroll reveals and smooth scrolling are turned off under `prefers-reduced-motion`. The page also has a skip link, focus rings and aria-expanded on the menu.
- Check: one Playwright/Chromium pass at 1440, 390 and 320px (`node shot script` with `chromium.launch()`, scrollWidth vs clientWidth check). There was no horizontal overflow. One fix: the `[REPLACE]` tag contrast inside the light form card in the dark section. Screenshots are in `_check/`.
