# Build log: Ironline Strength & Conditioning (one-page site)

- Built one self-contained `index.html` (inline CSS/JS, Google Fonts only). Sections: hero with a facts strip for hours, three ways to train, women-only hours, the floor (equipment and photos), memberships, first visit, coaches, a member quote, visit (address and hours), and the footer.
- Look: industrial dark charcoal with one hot-orange accent and a warm chalk-paper band for the women-only section. Type is Big Shoulders Display for condensed uppercase headlines, Manrope for body text and IBM Plex Mono for labels. The wordmark "IRON/LINE" is set in type because there is no logo.
- Every booking CTA goes to the client's WhatsApp (wa.me) with a pre-filled message. A sticky "Book your free first session" bar shows on mobile once the hero is scrolled past.
- Memberships have a monthly / 3-months-up-front toggle. The 3-month prices (10% off) are worked out from the client's monthly prices. No other numbers were invented.
- Only the client's 8 Unsplash photos are used, hotlinked with auto=format and crop params. Icons and the map backdrop are inline SVG.
- Visible [REPLACE] placeholders: the two coach photos (initials monogram behind them) and the map embed.
- Responsive from 320 to 1440 px. Reveal-on-scroll and hover motion are turned off under prefers-reduced-motion. Includes a skip link, focus styles, aria on the menu and toggle, and alt text.
- Check: Playwright Chromium at 1440, 390 and 320 (`node _check/shot.js`), with a scrollWidth overflow probe. Fixed hero/eyebrow alignment, mobile training cards, the clock layout and an over-long pricing headline. Screenshots are in `_check/`.
