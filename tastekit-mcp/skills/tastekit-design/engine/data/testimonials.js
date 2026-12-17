// The testimonials catalog. "Testimonials" is the section where customers speak: quotes, reviews, stories,
// results. The AI default is three white cards, a row of five stars on each, "Amazing experience!" and a stock
// face; real sites let something make each voice believable instead: the size of one quote, the volume of many,
// the result the customer got, their face or their video, the object the words came on (a letter, a message, a
// clipping), or a score with its source. Each recipe is that carrier, how the quotes are arranged, what switches,
// and how all of it is rebuilt for a phone.
// Studied from about 95 distinct ideas noted out of 808 Dribbble shots (searches: testimonials, reviews section,
// wall of love, customer stories, case study testimonial, video testimonial, review carousel, social proof,
// success stories, what our clients say) and the testimonial patterns in the layout library.
//
// Writing rules that hold for every recipe:
//  - Every quote is specific: a before, a detail, a number or a name ("We stopped chasing 40 invoices a month"),
//    never "Amazing service, highly recommend!". Cut a long review to its most specific sentence.
//  - Every quote has a real name and something that places the person (role and company, city, "stayed 3 nights
//    in March", "member since 2023"). No "John Doe", no stock face passed off as a customer: use initials or the
//    company's logo when there is no real photo.
//  - Stars only with their source and count ("4.8 on Google, 1,284 reviews"); never five gold stars on every card.
//  - Section heads are about 4 words, or one full sentence when the section argues a point. Not "What our
//    clients say" or "Don't just take our word for it".
export const TESTIMONIAL_PHONE_LAYOUTS = {
    single: "One voice fills the section: the quote set big enough to be the point, then who said it; nothing beside it.",
    stack: "One column: each testimonial whole (its picture, its words, its name) before the next, in order of strength.",
    "swipe-row": "The testimonials become a horizontal scroll-snap row: each card about 84% of the screen wide so the next one peeks, with a count.",
    "one-at-a-time": "One testimonial shown at a time; the picker (avatars, logos, names or arrows) becomes a swipe row of 44px+ targets right above it.",
    "wall-cut": "The wall shows its 4–6 strongest quotes in one column, then a 'Show more' button that reveals the rest in place.",
};
/** Rules every testimonials section follows on phones, whatever its recipe. */
export const TESTIMONIAL_PHONE_RULES = [
    "The head and one whole testimonial (words and name) are on the first screen of the section; no tiny cards that need zooming.",
    "Quotes are set at 16–18px on phones (never under 15px); a long one is cut in the copy to its most specific sentences; never clamp it mid-word with an ellipsis.",
    "Nothing rotates by itself: carousels, decks and drifting rows stop; they become swipe rows (scroll-snap, the next card peeks by 12–16%, a count like 2 / 6) with real previous/next buttons too.",
    "Pickers (avatars, logos, names, tabs) become a swipe row of 44px+ targets directly above the quote they change; the chosen one is marked by more than colour (a ring, a bar, bold).",
    "Walls show their 4–6 strongest quotes, then a 'Show more' button (aria-expanded) that reveals the rest in place, never a 4000px column of cards.",
    "Each name, role and source stays with its own quote; portraits get a phone crop on the face (1:1 or 4:5) and never push the words below the first screen.",
    "Videos show a poster frame with a 48px play button and the quote as text under it; captions on, inline playback, never autoplay with sound.",
    "Scores keep their source, count and date beside them ('4.8 on Google · 1,284 reviews'); stars are one image with the score as real text.",
    "Hover does nothing on a phone: what appears on hover (a quote at an avatar, a straightened note) is shown by default or opens on tap with aria-expanded.",
];
/** The phone rules in one line, for the spec (the full list is in the catalog and the layout skill's testimonials.md). */
export const TESTIMONIAL_PHONE_SUMMARY = "head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.";
export const TESTIMONIAL_FAMILIES = [
    { id: "one-voice", name: "One voice, big", idea: "A single testimonial carries the whole section at display size: the quote, a portrait or a photo of where it happened, and nothing competing with it." },
    { id: "wall", name: "A wall of many", idea: "Volume is the proof: many short quotes at once, each marked with where it was said (a post, a review, a message)." },
    { id: "results", name: "Results first", idea: "The number the customer got leads (8×, 120/80, −31%); the quote under it explains how." },
    { id: "selector", name: "One at a time, you choose", idea: "One testimonial is shown; a row of faces, logos or a deck of cards picks the next one." },
    { id: "faces", name: "Faces and voices", idea: "The people lead: tall portraits, videos, name spines or a wall of framed photos, with their words beside them." },
    { id: "editorial", name: "Set like print", idea: "Quotes set like a newspaper page, a letter on paper or a press clipping: for brands that read rather than scroll." },
    { id: "playful", name: "Notes and orbits", idea: "Tilted sticky notes over a big script word, or customers' faces orbiting the brand: for friendly, young brands." },
    { id: "ratings", name: "Scores you can check", idea: "A score with its source and count, then reviews that carry their context: the product, the stay, the order." },
];
export const TESTIMONIALS = [
    // ---------------- one-voice ----------------
    {
        id: "giant-quote",
        family: "one-voice",
        name: "Giant quote",
        summary: "One quote set across the full width in the display face, as big as a headline, with a small signature line and the client's logo under it, and nothing else in the section.",
        voice: "type",
        interaction: "static",
        stage: "light",
        needs: ["words"],
        images: 0,
        quotes: [1, 1],
        length: "medium",
        layers: ["the page background (or one solid brand-colour field)", "the quote in display type, 10/12 columns wide", "the signature row: a 40px portrait or initials, name, role, logo"],
        head: "No section head: the quote is the head. At most a small label above it ('Client, 2026' or 'Kind words').",
        quote: "An opening quotation mark hung outside the text block, 3–4 lines of display type, then the signature row 48px below: a small portrait, name in bold, role and company muted, the logo at the right end.",
        grid: "The quote spans columns 2–11, left-aligned (or centred for short ones); the signature row aligns with its first letter.",
        type: "Quote in the display face at 48–64px, line-height 1.1, tracking slightly tight; signature at the body size.",
        colour: "Quote in the text colour or in the brand colour on a light field; on a brand field, the quote is the field's light tone. One colour, no highlighted words.",
        mobile: {
            layout: "single",
            order: ["the label (if any)", "the quote", "the signature row", "the logo"],
            items: "The quote at clamp(28px, 8vw, 40px), still the biggest thing on the screen; the hung quotation mark moves inside.",
            visual: "The portrait stays 40px beside the name; the logo moves under the name.",
            keep: ["the quote whole"],
            drop: ["the hanging quotation mark outside the margin"],
            tap: "Nothing to tap unless the logo links to a case study (then 44px tall).",
            tablet: "Same as desktop at 40–48px, 10 columns.",
            watch: "A 60-word quote at 56px becomes 14 lines on a phone: pick a quote of 25–35 words for this recipe, or cut it.",
        },
        motion: "The quote's lines rise 12px and fade in one after another (80ms apart) once. Static under reduced motion.",
        a11y: "A real <blockquote> with <figcaption> for the person; the quotation marks are CSS, so screen readers don't read them twice.",
        wireframe: `  “Northline didn't hand us a playbook.
   They asked the right questions, and
   that changed where we were going.”

  ( ) Saima Rauf · Head of Strategy, Daftar   [logo]`,
        bestFor: ["creative-agency", "designer-portfolio", "architecture-studio", "law-consulting", "saas", "developer-tool", "ai-product", "photographer-portfolio"],
        personality: ["confident", "minimal", "editorial", "bold", "premium"],
        avoidWhen: "The best quote is generic ('Great team, would recommend'): a giant quote amplifies weak words. Also when there are only short one-liners.",
        studiedFrom: "A studio site's full-width quote in its brand blue with a small signature; a type-only quote bleeding off the edge beside a client's wordmark.",
    },
    {
        id: "photo-strip-quote",
        family: "one-voice",
        name: "Photo with a quote strip",
        summary: "A full-bleed photo of the customer where it happened (at the table, on the site, in the field) with one quote set on a solid strip along its bottom edge, like a documentary still with its subtitle.",
        voice: "photo",
        interaction: "static",
        stage: "photo",
        needs: ["photos", "words"],
        images: 1,
        quotes: [1, 2],
        length: "short",
        layers: ["the photo, full bleed, 80–90vh", "a soft dark gradient on its lower third only", "the strip: a solid panel (the brand colour or near-black) holding the quote", "the name and place under the quote in the strip"],
        head: "None, or a small label at the top-left over the photo ('From the farm in Sindh').",
        quote: "One or two sentences on the strip in the body face at 24–28px, then the name, what they do and where, in small caps or mono.",
        grid: "The photo fills the width; the strip sits bottom-left, 7/12 wide, flush with the photo's edge or inset 32px.",
        type: "Quote 24–28px in the body or a text serif; the name line 13px mono caps.",
        colour: "The strip is one solid colour (brand or near-black) at 100%, so the quote never sits on the photo itself.",
        mobile: {
            layout: "single",
            order: ["the photo, re-cropped 4:5 on the person", "the strip, now under the photo (full width)", "the name line"],
            items: "The strip moves below the photo instead of covering it, and grows to full width.",
            visual: "A 4:5 phone crop that keeps the person's face and hands; the gradient goes.",
            keep: ["the photo", "the quote", "the place"],
            drop: ["the gradient"],
            tap: "Nothing to tap.",
            tablet: "Photo 16:10, the strip overlapping its bottom edge by 40px.",
            watch: "A strip over a phone-sized photo covers the face; put it under.",
        },
        motion: "The strip slides up 24px as the section enters; the photo scales from 1.04 to 1 behind it. Static under reduced motion.",
        a11y: "The photo's alt describes the person and the moment ('Rubina checking her wheat crop in Badin'); the quote is real text in a blockquote.",
        wireframe: `┌──────────────────────────────────────┐
│          [ photo: the customer        │
│            where it happened ]        │
│ ┌──────────────────────┐             │
│ │ “The loan came in 3   │             │
│ │  days, before sowing.”│             │
│ │ RUBINA · FARMER, BADIN│             │
└─┴──────────────────────┴─────────────┘`,
        bestFor: ["restaurant", "hotel-travel", "nonprofit", "fitness-gym", "coffee-cafe", "automotive", "real-estate"],
        personality: ["warm", "documentary", "honest", "grounded", "cinematic"],
        avoidWhen: "There is no real photo of the customer in context; a stock photo with a quote on it reads as an ad.",
        studiedFrom: "A documentary farm photo with a subtitle line along the bottom (impact report); a restaurant's food photo with a bold quote on black beside it.",
    },
    {
        id: "portrait-and-quote",
        family: "one-voice",
        name: "Portrait and quote",
        summary: "A large portrait on one side and a long serif quote on the other, with a row of 3–4 name tabs under the quote that swap both the person and their words.",
        voice: "face",
        interaction: "switch",
        stage: "light",
        needs: ["portraits", "words"],
        images: 4,
        quotes: [2, 4],
        length: "long",
        layers: ["the page", "the portrait in a tall frame (4:5), left 5/12", "the quote and its signature, right 6/12", "the name tabs under the quote, a 1px rule under each, the active one in the text colour"],
        head: "A small label over the quote ('Patients', 'Clients since 2019'); no big head, the quote is the head.",
        quote: "The quote in a text serif at 28–32px (4–6 lines), the name in bold, the role or context muted, then the tabs.",
        grid: "Portrait 5 columns, quote 6 columns with one column of air between; tabs align under the quote's first letter.",
        type: "Quote in a serif at 28–32px, line-height 1.3; tabs at 15px, the active one semibold.",
        colour: "Neutral; the active tab's underline in the accent; the portrait's background matched to the page tone.",
        mobile: {
            layout: "one-at-a-time",
            order: ["label", "the name tabs as a swipe row", "the portrait, 1:1 on the face", "the quote", "the name and role"],
            items: "One person at a time; the tabs sit above the portrait so changing person doesn't need a scroll back up.",
            visual: "Portrait 1:1, cropped on the face, 100% width minus padding.",
            keep: ["the tabs", "the full quote"],
            drop: ["the gap column"],
            tap: "Tabs are 44px tall buttons in a role=tablist row that scrolls sideways.",
            tablet: "Portrait 5/12 on the left as on desktop, the quote at 24px.",
            watch: "Tabs left under a long quote end up a screen away from the portrait they change.",
        },
        motion: "Switching fades the portrait and the quote out and in (200ms) together; no sliding. Instant under reduced motion.",
        a11y: "A real tablist (role=tab, aria-selected, arrow keys); each panel is a figure with the blockquote and figcaption; portraits have names in alt.",
        wireframe: `┌────────────┐  PATIENTS
│            │  “I'd put off the implant for six
│  portrait  │   years. Dr Mehr showed me the scan,
│   4:5      │   the plan and the price on day one.”
│            │  Naila Shah · Lahore, 2025
└────────────┘  [Naila]  Owais   Farah   Bilal`,
        bestFor: ["health-clinic", "law-consulting", "edtech", "fitness-gym", "wedding", "photographer-portfolio", "real-estate", "creative-agency"],
        personality: ["calm", "trustworthy", "warm", "editorial", "personal"],
        avoidWhen: "There are no real portraits; a row of stock faces is worse than no faces.",
        excludeWhen: ["no-faces"],
        studiedFrom: "A one-quote section with a row of name tabs under it picking the speaker; a portrait between two quotes signed by hand; a dark serif quote beside a portrait.",
    },
    // ---------------- wall ----------------
    {
        id: "masonry-wall",
        family: "wall",
        name: "Masonry wall",
        summary: "Twelve to eighteen short quotes of different lengths in a masonry of three or four columns, each marked with where it was said (a post, a Google review, an App Store review, an email) and fading out under a 'Show more' button.",
        voice: "type",
        interaction: "static",
        stage: "light",
        needs: ["words"],
        images: 0,
        quotes: [9, 18],
        length: "short",
        layers: ["the page", "cards in 3–4 masonry columns, white with a 1px border", "inside each: avatar, name and handle, the source mark top-right, the quote", "a fade to the page colour over the last row", "the 'Show more' button on the fade"],
        head: "A full-sentence head centred above ('2,400 teachers wrote to us this year'), with the count if it's real.",
        quote: "A 32px avatar, name in bold, handle or role muted, the source mark (X, Google, App Store, mail) top-right, then 1–4 lines of quote at 15px; a date at the bottom in mono.",
        grid: "4 columns at 1440px (CSS columns or a masonry grid), 16px gaps; the strongest quotes in the first row.",
        type: "Quotes in the body face at 15–16px; names 14px semibold; dates 12px mono.",
        colour: "Neutral cards; the source marks in their own colours, small (16px); no stars.",
        mobile: {
            layout: "wall-cut",
            order: ["head", "the 5 strongest quotes", "'Show more' button", "the rest after tapping"],
            items: "One column, full-width cards; the rest revealed in place.",
            visual: "No picture; avatars stay 32px.",
            keep: ["source marks", "dates"],
            drop: ["the fade over the last row (the button replaces it)"],
            tap: "'Show more' is a 48px full-width button with aria-expanded; each card links to the original post if public.",
            tablet: "Two masonry columns, 8 cards then the button.",
            watch: "Eighteen stacked cards on a phone is a 4,000px scroll; cut to 5.",
        },
        motion: "Cards fade in column by column as the wall enters; nothing moves after that. Static under reduced motion.",
        a11y: "A list (ul) of figures; the source mark has a text label ('on Google'); 'Show more' uses aria-expanded and moves focus to the first new card.",
        wireframe: ` 2,400 teachers wrote to us this year.
┌──────┐┌──────┐┌──────┐┌──────┐
│@ayesha X│Google ★││ App  ││ mail │
│"Marked │"Class 6 ││"My son││"We use│
│ 120    ││ finally ││ asks  ││ it for│
│ papers"│└──────┘│ for it"│└──────┘
└──────┘┌──────┐└──────┘┌──────┐
░░░░░░░░ [ Show more ] ░░░░░░░░`,
        bestFor: ["saas", "ai-product", "developer-tool", "edtech", "kids-toys", "beauty-skincare", "coffee-cafe", "event-conference"],
        personality: ["friendly", "lively", "modern", "community", "honest"],
        avoidWhen: "There are fewer than 9 real quotes: a half-empty wall says the opposite of what it means.",
        studiedFrom: "A 'wall of love' of tweet cards with handles; a dense masonry of text-only quotes under a mono headline; app-store-style reviews with their titles.",
    },
    {
        id: "drifting-rows",
        family: "wall",
        name: "Drifting rows",
        summary: "Two or three rows of short quote chips that drift slowly sideways in opposite directions, pausing when hovered or focused, under a one-line head; the volume reads at a glance.",
        voice: "type",
        interaction: "drift",
        stage: "dark",
        needs: ["words"],
        images: 0,
        quotes: [10, 24],
        length: "short",
        layers: ["a dark field", "rows of chips, each a rounded card with a 1px light border", "a fade to the field colour at both ends of every row", "the head and a count above"],
        head: "One line centred ('Loved by 9,000 developers') with the real count, plus a small link to the full wall.",
        quote: "A chip: 28px avatar, name and handle on one line, then 1–2 lines of quote at 15px; max 360px wide.",
        grid: "Full-bleed rows, 16px apart; each row is the chips twice over so the loop never shows a gap; speeds differ by row (40s and 55s per loop).",
        type: "Quotes 15px in the body face; names 14px semibold; the head 32–40px.",
        colour: "Dark field, chips one step lighter, text near-white; the accent only on the count in the head.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "one row of chips as a swipe row", "a count (1 / 12)", "the link to the full wall"],
            items: "Only one row; it stops drifting and becomes a scroll-snap row of 84%-wide chips.",
            visual: "No picture.",
            keep: ["the count in the head"],
            drop: ["the second and third rows", "the drift", "the end fades"],
            tap: "Previous/next buttons (44px) beside the count; chips link to the original posts.",
            tablet: "Two rows still drifting, slower; pause on touch.",
            watch: "Drifting text on a phone can't be read and steals scroll; it must stop.",
        },
        motion: "CSS transform loop (linear), paused on hover and on focus-within; under reduced motion the rows don't move and become horizontally scrollable.",
        a11y: "The duplicate copy of each row is aria-hidden; a visible 'Pause' control for the motion (WCAG 2.2.2); every chip is reachable by keyboard.",
        wireframe: ` Loved by 9,000 developers
← ┌────────┐┌──────────┐┌────────┐┌─────── ←
  │@nabeel "│││"shipped in│││@sara "  ││
  └────────┘└──────────┘└────────┘└───────
→ ──────┐┌────────┐┌──────────┐┌────────┐ →
   "it ││@umer " ││"the CLI is││@hira " │`,
        bestFor: ["saas", "ai-product", "developer-tool", "music-artist", "event-conference", "fintech", "fashion-ecommerce"],
        personality: ["energetic", "modern", "technical", "bold", "community"],
        avoidWhen: "The page is still (no motion) or the quotes are long; drifting paragraphs can't be read.",
        studiedFrom: "Dark 'wall of love' rows of tweet chips scrolling opposite ways on developer-tool sites; review rows drifting under a count.",
    },
    {
        id: "message-thread",
        family: "wall",
        name: "Messages as they came",
        summary: "Testimonials shown as the messages they really were: a chat thread of WhatsApp or Slack bubbles with times, emoji reactions and a voice note with its waveform, laid out like a phone or a channel.",
        voice: "object",
        interaction: "static",
        stage: "light",
        needs: ["words"],
        images: 0,
        quotes: [4, 8],
        length: "short",
        layers: ["the page", "a soft panel shaped like a chat window (a header with a group or channel name)", "message bubbles, left-aligned, each with a sender name, time and reactions", "one voice-note bubble with a waveform and a duration", "the head beside the window"],
        head: "Head on the left (5/12): a full sentence ('Parents message us every Sunday night'), with one line on where these came from.",
        quote: "A bubble: sender name in a colour, 1–3 lines, the time at the bottom-right in 11px, reactions (2–3 emoji with counts) hanging off the bottom edge.",
        grid: "Head 5 columns left; the chat window 6 columns right, 560px tall, bubbles 16px apart, slightly staggered.",
        type: "Messages in the body face at 15px; names 13px semibold; times 11px.",
        colour: "The window in the lightest neutral; bubbles white; sender names in 3–4 muted hues; the brand colour on the window header only.",
        mobile: {
            layout: "stack",
            order: ["head", "the chat window, full width, 5 messages", "the voice note"],
            items: "The window keeps its shape at full width; only 5 messages, the strongest last (where a chat ends).",
            visual: "No picture; avatars 28px.",
            keep: ["times", "reactions", "the voice note"],
            drop: ["messages after the fifth"],
            tap: "The voice note's play button is 44px and plays the real recording with a transcript under it.",
            tablet: "Head above, window full width, 6 messages.",
            watch: "Bubbles under 15px text become unreadable; keep the font size and cut messages instead.",
        },
        motion: "Bubbles appear one by one like they're arriving (120ms apart, with a typing dot before the first), once. Static under reduced motion.",
        a11y: "An ordered list of messages with sender and time as text; emoji reactions have labels ('3 people reacted with a heart'); the voice note has a transcript.",
        wireframe: ` Parents message us     ┌ Class 4 parents ───────┐
 every Sunday night.    │ Hina  "Zara did all 5  │
                         │ lessons on the bus" 9:12│
                         │   ❤ 3                   │
                         │ Asad  ▶ ılıılı 0:14     │
                         │ Mehr "first A in maths" │
                         └─────────────────────────┘`,
        bestFor: ["saas", "developer-tool", "edtech", "creative-agency", "kids-toys", "fitness-gym"],
        personality: ["friendly", "informal", "honest", "lively", "community"],
        avoidWhen: "The quotes are formal or came from a survey: faking chat messages that never happened is lying.",
        studiedFrom: "A wall of Slack-style shout-outs with emoji reactions; a mixed-media wall with a voice-note waveform card.",
    },
    // ---------------- results ----------------
    {
        id: "result-cards",
        family: "results",
        name: "Result cards",
        summary: "Three or four cards, each opened by the customer's result in large type (8×, −31%, 12 hours a week) with a one-line label, then the quote that explains it, the name and the company's logo; one card inverted to dark.",
        voice: "result",
        interaction: "static",
        stage: "light",
        needs: ["results", "words", "logos"],
        images: 0,
        quotes: [3, 4],
        length: "medium",
        layers: ["the page", "cards with the card radius, one in the text colour (dark)", "inside: the result, its label, a rule, the quote, the signature with the logo"],
        head: "A full-sentence head left-aligned ('Teams that stopped chasing invoices'), a short line under it.",
        quote: "The result at 56–64px in the display face, a 1-line label under it (what was measured, over how long), a hairline, 3–4 lines of quote, then name, role and the logo.",
        grid: "3 equal-height cards in 12 columns (4 each) or 4 cards with the dark one wider; 20px gaps.",
        type: "Result numbers in the display face, tabular; quotes 16px; labels 13px.",
        colour: "Light cards; the dark card in the text colour with the result in the accent; logos in one tone.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the cards as a swipe row, the dark one first", "a count (1 / 3)"],
            items: "Cards at 84% width with the result still the first thing in each.",
            visual: "No picture; logos stay at 20px height.",
            keep: ["the result and its label"],
            drop: [],
            tap: "Previous/next buttons beside the count; a card that opens a case study is one link.",
            tablet: "Two columns, the dark card spanning both on the first row.",
            watch: "A result without its label ('8×' alone) means nothing on a small card; keep the label on one line.",
        },
        motion: "Each result eases up to its value once from ~80% of it (700ms, never from 0) as its card enters. Static under reduced motion.",
        a11y: "The result is real text with its label in the same element ('8× more qualified leads in 3 months'); cards are figures.",
        wireframe: ` Teams that stopped chasing invoices
┌──────────┐┌──────────┐┌▓▓▓▓▓▓▓▓▓▓┐
│ 8×       ││ −31%     │▓ 12 h    ▓│
│ paid on  ││ days to  │▓ saved a ▓│
│ time     ││ payment  │▓ week    ▓│
│──────────││──────────│▓─────────▓│
│"We send  ││"Clients  │▓"Our team▓│
│ one link"││ pay..."  │▓ stopped"▓│
│ Ali · ◇  ││ Sana · ◇ │▓ Omar · ◇▓│`,
        bestFor: ["saas", "fintech", "ai-product", "developer-tool", "edtech", "creative-agency", "law-consulting"],
        personality: ["precise", "confident", "modern", "clean", "technical"],
        avoidWhen: "The results are not measured or not approved by the customer: an invented '8×' is a lie in large type.",
        studiedFrom: "Result-first cards (8X, 2X) with one dark card; a portrait with its results (50%, 5X) beside it; coaching tiles with +92% and a cut-out.",
    },
    {
        id: "case-story-panel",
        family: "results",
        name: "Case story panel",
        summary: "One wide panel tells a single customer's story: their photo on one side, and on the other the logo, the result as the headline, three facts, a quote and a link to the full story; logos above it switch to the next customer.",
        voice: "result",
        interaction: "switch",
        stage: "light",
        needs: ["results", "photos", "logos", "words"],
        images: 3,
        quotes: [1, 4],
        length: "medium",
        layers: ["the page", "a row of 3–4 customer logos as tabs", "the panel with the card radius: photo left (half), content right", "inside the content: logo, headline result, a 3-fact row, quote, link"],
        head: "A short head above the logo tabs ('Stories from our clients'), left-aligned.",
        quote: "Logo (24px tall), the result written as a headline at 32–40px ('Daftar cut month-end from 9 days to 2'), three facts in a row (industry, team size, time with us), a 2–3 line quote with the name, then 'Read the story →'.",
        grid: "Tabs above, left-aligned; the panel 12 columns, photo 6 / content 6, 520px tall.",
        type: "Headline result in the display face; facts in 13px mono labels over 16px values; quote in the body face at 17px.",
        colour: "Neutral panel; the active logo tab at full opacity, the others at 40%; the link in the accent.",
        mobile: {
            layout: "one-at-a-time",
            order: ["head", "the logo tabs as a swipe row", "the photo, 16:10", "the headline result", "the 3 facts, stacked", "the quote and name", "the link"],
            items: "One story at a time; the tabs above the photo.",
            visual: "The photo becomes a 16:10 strip on the people or the place.",
            keep: ["the headline result", "the link"],
            drop: ["the panel's fixed height"],
            tap: "Logo tabs are 44px buttons; the link is a 48px button-like row.",
            tablet: "Photo on top (16:9), content under it, tabs above.",
            watch: "Facts in a row of three overflow at 375px; stack them as label/value pairs.",
        },
        motion: "Switching cross-fades the panel (250ms). Static under reduced motion.",
        a11y: "Logo tabs are a tablist with the company names as accessible labels; the headline is an h3; the link names the story ('Read Daftar's story').",
        wireframe: ` Stories from our clients   [Daftar] Zaraat  Kora
┌───────────────────┬───────────────────┐
│                   │ ◇ DAFTAR          │
│  [ photo of the   │ Month-end from 9  │
│    team ]         │ days to 2         │
│                   │ FINANCE · 40 · 2Y │
│                   │ "We close on the  │
│                   │  2nd now." Hamid  │
│                   │ Read the story →  │`,
        bestFor: ["saas", "fintech", "ai-product", "creative-agency", "architecture-studio", "law-consulting", "nonprofit"],
        personality: ["confident", "precise", "trustworthy", "editorial", "corporate"],
        avoidWhen: "There is no written case study to link to, or only one customer who agreed to be named.",
        studiedFrom: "A customer-story header with photo, facts table and key takeaways; a single case card titled with its result (doubles efficiency, 50%, 2x); company-logo tabs over a portrait and brand-colour quote.",
        redrawWhen: ["no-case-studies"],
    },
    {
        id: "before-after-readouts",
        family: "results",
        name: "Before and after readouts",
        summary: "Each story shows the person's own numbers before and after as readouts (blood pressure, deadlift, skin hydration, a test score) drawn like the instrument that measured them, beside their photo and a few lines in their words.",
        voice: "result",
        interaction: "static",
        stage: "light",
        needs: ["results", "portraits", "words"],
        images: 2,
        quotes: [2, 3],
        length: "medium",
        layers: ["the page", "a story row per person: portrait card left, readouts middle, words right", "each readout: a label, the before value muted, an arrow, the after value large, the unit and the time between"],
        head: "A full sentence left-aligned ('Numbers our members brought back'), with a note on how they were measured.",
        quote: "Portrait (3:4) with first name and age or city; 2–3 readouts (gauge, bar or plain numbers) with before → after and the weeks between; a 3-line quote in their words.",
        grid: "Each story is a 12-column row: portrait 3, readouts 5, words 4; rows separated by a rule, 64px apart.",
        type: "After values in the display face at 48px, tabular; before values 20px muted with a strikethrough-free arrow; labels 12px mono caps.",
        colour: "Neutral; the after value in the accent; gauges drawn in hairlines with the after arc in the accent.",
        mobile: {
            layout: "stack",
            order: ["head", "for each story: portrait (1:1) with name", "the readouts in a 2-up grid", "the quote"],
            items: "Each story whole before the next; readouts two to a row.",
            visual: "Portrait 1:1, 120px, beside the name instead of above.",
            keep: ["before and after values", "the time between", "how it was measured"],
            drop: ["gauge drawings become plain numbers with a thin bar"],
            tap: "Nothing to tap.",
            tablet: "Portrait and readouts side by side, words under.",
            watch: "Gauges under 120px are unreadable; switch to numbers and bars on phones.",
        },
        motion: "Each after value counts from the before value (900ms) and its arc or bar grows, once. Static under reduced motion.",
        a11y: "Readouts are text ('Blood pressure: 150/95 before, 120/80 after 12 weeks'); gauges are decorative SVG with aria-hidden.",
        wireframe: ` Numbers our members brought back
┌──────┐ DEADLIFT        RESTING HR   "I came for my
│ face │ 60 → 110 kg     82 → 64 bpm   back. I stayed
│      │ ━━━━━━━━━━      ━━━━━━━       for the 6 am
└──────┘ 16 weeks        16 weeks      group."
 Sadia, 34                              Sadia, Gulberg`,
        bestFor: ["health-clinic", "fitness-gym", "beauty-skincare", "edtech", "nonprofit"],
        personality: ["honest", "precise", "warm", "motivating", "clinical"],
        avoidWhen: "The numbers can't be verified or would be medical claims the brand isn't allowed to make; results vary disclaimers are needed in health.",
        studiedFrom: "Patient results shown as readouts (120/80, 72 bpm) beside a story; before/after percentages under a close skin photo.",
    },
    // ---------------- selector ----------------
    {
        id: "avatar-picker",
        family: "selector",
        name: "Avatar picker",
        summary: "One quote centred at a large size with the speaker's name under it, and a row of 6–10 round avatars below; the chosen face grows and gets a ring, and clicking another face swaps the quote.",
        voice: "face",
        interaction: "switch",
        stage: "light",
        needs: ["portraits", "words"],
        images: 8,
        quotes: [5, 10],
        length: "medium",
        layers: ["the page (or a soft gradient field)", "the quote, centred, 8/12 wide", "name and role under it", "the avatar row: 48px circles, the chosen one 72px with a 2px ring in the accent"],
        head: "A small label above the quote; the quote is the head.",
        quote: "The quote at 28–36px centred (3–4 lines), the name in bold and the role muted under it.",
        grid: "Centred column, 8 columns; avatars in one row, 12px apart, centred under the name.",
        type: "Quote in the display or a text serif at 28–36px; name 16px.",
        colour: "Neutral or a soft gradient; the ring and the name in the accent; inactive avatars at 70% opacity, still in full colour.",
        mobile: {
            layout: "one-at-a-time",
            order: ["label", "the avatar row as a swipe row", "the quote", "name and role"],
            items: "The avatars move above the quote so the quote changes under your thumb.",
            visual: "Avatars 44px, the chosen one 56px with the ring.",
            keep: ["every avatar"],
            drop: ["the size jump shrinks to 44 → 56px"],
            tap: "Each avatar is a 44px button (role=tab) with the person's name as its label.",
            tablet: "As desktop with 8 avatars.",
            watch: "Ten 48px avatars don't fit 375px; let the row scroll sideways and keep the chosen one in view.",
        },
        motion: "The quote cross-fades (200ms) and the ring moves to the new face. Static swap under reduced motion.",
        a11y: "A tablist of avatar buttons (aria-selected, arrow keys); the quote region is aria-live=polite.",
        wireframe: `          STUDENTS
  “I failed maths in Class 9. I did the
   Saturday sessions for a term and got
   an A in the boards.”
          Hamza Ali · Class 10, Multan
   ○  ○  ○  (◉)  ○  ○  ○  ○`,
        bestFor: ["edtech", "saas", "health-clinic", "beauty-skincare", "event-conference", "kids-toys", "hotel-travel"],
        personality: ["friendly", "warm", "clean", "personal", "calm"],
        avoidWhen: "There are fewer than 5 real portraits, or the avatars would be stock photos.",
        excludeWhen: ["no-faces"],
        studiedFrom: "A row of faces in tinted circles with one selected under a big quote; an avatar row as a selector over a centred quote on a gradient.",
    },
    {
        id: "logo-tabs-panel",
        family: "selector",
        name: "Logo tabs over a quote panel",
        summary: "A row of customer logos works as tabs; the chosen one opens a two-part panel with the person's portrait on the left and their quote set large on a brand-colour block on the right, plus two numbers.",
        voice: "face",
        interaction: "switch",
        stage: "brand",
        needs: ["logos", "portraits", "words"],
        images: 4,
        quotes: [3, 5],
        length: "medium",
        layers: ["the page", "the logo row with a sliding underline", "the panel: portrait (5/12) and a brand-colour block (7/12) side by side", "inside the block: the quote, name, two small numbers, a link"],
        head: "A full-sentence head centred above the logos ('Finance teams that closed the month early').",
        quote: "The quote at 28px in the block's light tone, the name and role, then two numbers with labels side by side and 'Read the story'.",
        grid: "Logos in one centred row; the panel 12 columns, 440px tall, portrait and block touching.",
        type: "Quote 26–30px; numbers 32px in the display face; logos 24px tall.",
        colour: "The block in the brand colour (or each customer's own colour if they approve), text in its light tone; logos in one muted tone, the active one in the text colour.",
        mobile: {
            layout: "one-at-a-time",
            order: ["head", "logo tabs as a swipe row", "portrait (16:10)", "the brand block with the quote", "the two numbers", "the link"],
            items: "One customer at a time; the portrait becomes a strip above the block.",
            visual: "Portrait 16:10 cropped on the face.",
            keep: ["the numbers", "the link"],
            drop: ["the sliding underline (the active tab gets a ring)"],
            tap: "Logo tabs 44px tall with the company name as the accessible label.",
            tablet: "Same two-part panel at 9:7 split.",
            watch: "Logos shrunk into a 375px row become unreadable specks; scroll the row instead.",
        },
        motion: "The underline slides to the chosen logo; the panel cross-fades (250ms). Static under reduced motion.",
        a11y: "Tablist with company names; each tabpanel labelled by its tab; the numbers are text with labels.",
        wireframe: `   Finance teams that closed the month early
     [Daftar]   Kora   Zaraat   Lumen
┌───────────┬▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓┐
│           │▓ “We close on the 2nd    ▓│
│ portrait  │▓  now, not the 9th.”     ▓│
│           │▓ Hamid · CFO, Daftar     ▓│
│           │▓ 7 days   40 people      ▓│`,
        bestFor: ["saas", "ai-product", "developer-tool", "fintech", "creative-agency", "law-consulting"],
        personality: ["confident", "corporate", "modern", "precise", "bold"],
        avoidWhen: "The customers are individuals, not companies; logos of people don't exist.",
        excludeWhen: ["consumer-audience", "no-logos"],
        studiedFrom: "Company-logo tabs switching a portrait and a brand-colour quote panel; persona tabs (customer, partner, rider) switching quote cards.",
    },
    {
        id: "card-deck",
        family: "selector",
        name: "Card deck",
        summary: "Testimonials stacked like a deck of cards in the middle of the section: the top card readable, two behind it offset and turned a few degrees; arrows or a drag send the top card to the back.",
        voice: "object",
        interaction: "switch",
        stage: "light",
        needs: ["words"],
        images: 0,
        quotes: [4, 8],
        length: "medium",
        layers: ["the page", "the head left or above", "two cards behind, rotated −4° and +3°, offset 12px", "the top card: quote, name, small portrait", "arrows and a counter (02 / 06) under the deck"],
        head: "A short head on the left (5/12), with the counter and arrows under it, or centred above the deck.",
        quote: "A card 520px wide: a quotation mark, 4–5 lines at 18px, a rule, a 40px portrait or initials, name and role.",
        grid: "Head 5 columns left; deck centred in the right 7 columns.",
        type: "Quote 18–20px in the body face or a text serif; counter 14px mono.",
        colour: "Cards in 2–3 tints of the palette (each card its own), text colour on all; the page neutral.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the cards as a swipe row (the deck flattens)", "counter + arrows"],
            items: "Cards at 84% width, straight, side by side; each keeps its tint.",
            visual: "No picture beyond 40px portraits.",
            keep: ["the tints", "the counter"],
            drop: ["rotation", "the stacked offset"],
            tap: "Arrows 44px; swipe moves one card.",
            tablet: "The deck stays, smaller (440px cards).",
            watch: "A rotated deck on a phone hides half the top card; flatten it into a row.",
        },
        motion: "Next: the top card slides out 120% and rotates, then tucks under the deck (400ms); the next rises. Under reduced motion it's a plain swap.",
        a11y: "A region labelled 'Testimonials' with a live counter; only the top card is focusable; arrows are buttons with labels.",
        wireframe: `  Notes from couples      ╱──────────╲
  we photographed        ╱┌──────────┐╲
                          │ “We cried  │
  02 / 06                 │  at the    │
  ←  →                    │  album.”   │
                          │ Amna & Ali │
                          └──────────┘`,
        bestFor: ["designer-portfolio", "creative-agency", "wedding", "kids-toys", "coffee-cafe", "beauty-skincare", "photographer-portfolio"],
        personality: ["playful", "warm", "crafted", "friendly", "personal"],
        avoidWhen: "The quotes are long case-study paragraphs, or there are only two.",
        studiedFrom: "A deck of stacked cards with arrows and the top one readable; a stack of testimonial papers in the middle of a gradient band.",
    },
    // ---------------- faces ----------------
    {
        id: "portrait-row",
        family: "faces",
        name: "Portrait row",
        summary: "Three or four tall portraits side by side, each with its person's quote under it and their name written as a handwritten signature, like a row of people standing behind what they said.",
        voice: "face",
        interaction: "static",
        stage: "light",
        needs: ["portraits", "words"],
        images: 4,
        quotes: [3, 4],
        length: "medium",
        layers: ["the page", "portraits in 4:5 frames, the image radius", "under each: the quote, a signature in a script face, the role in small caps"],
        head: "A short head left-aligned above the row, or a full sentence ('Members, in their own words').",
        quote: "Portrait 4:5, then 3–4 lines of quote at 16px, the name in a handwritten script (or a scanned real signature), the role or context in 12px caps.",
        grid: "3 or 4 equal columns, 24px gaps; quotes aligned to a shared top line.",
        type: "Quotes 16–17px; signatures in a script face at 28px; roles 12px mono caps.",
        colour: "Neutral; portraits share one treatment (same light, same background tone, or all black and white).",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the portraits with their quotes as a swipe row", "count"],
            items: "Each card at 80% width: portrait 4:5, then the quote and signature under it.",
            visual: "Portraits keep 4:5, cropped on the face.",
            keep: ["signatures"],
            drop: [],
            tap: "Arrows 44px beside the count.",
            tablet: "Two columns, two rows.",
            watch: "Stacked, four tall portraits make 2,400px of faces before the words; swipe instead.",
        },
        motion: "Portraits rise 24px with their quotes, 100ms apart, once. Static under reduced motion.",
        a11y: "Each is a figure; the script signature is also in plain text (visually hidden) for screen readers; alt text names the person.",
        wireframe: ` Members, in their own words
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│      │ │      │ │      │ │      │
│ face │ │ face │ │ face │ │ face │
└──────┘ └──────┘ └──────┘ └──────┘
"I came   "The 6 am  "My knee   "I bring
 for my    crew..."   is fine"   my mum"
 Sadia     Bilal      Rehan      Mehr`,
        bestFor: ["wedding", "fitness-gym", "health-clinic", "hotel-travel", "restaurant", "nonprofit", "real-estate", "edtech"],
        personality: ["warm", "personal", "honest", "calm", "human"],
        avoidWhen: "The portraits are stock or wildly different in style; four mismatched photos look like a template.",
        excludeWhen: ["no-faces"],
        studiedFrom: "Portrait cards with handwritten signature names; tall portrait photos with a quote under each; a row alternating portrait photos and yellow quote cards.",
    },
    {
        id: "video-wall",
        family: "faces",
        name: "Video wall",
        summary: "One featured video testimonial large on the left and three smaller portrait videos stacked or in a row beside it, each with a poster frame, a play button, the person's name and the one line they say that matters, as text.",
        voice: "video",
        interaction: "play",
        stage: "dark",
        needs: ["video", "portraits"],
        images: 4,
        quotes: [3, 6],
        length: "short",
        layers: ["a dark field", "the featured video (16:9 or 4:5) with a play button", "smaller video cards (9:16 crops) with play buttons", "on each: a bottom gradient, name, role and the key line as a caption"],
        head: "A short head above, left-aligned, with the total minutes of video if there's a page of them.",
        quote: "Poster frame on the speaker's face, a 56px play button, the key line (one sentence, in quotes) over the bottom gradient, name and role under it, duration in the corner.",
        grid: "Featured video 7 columns; the side videos 5 columns in a 3-up row of tall cards (or a 2×2).",
        type: "Key lines 18px semibold on the gradient; names 14px; durations 12px mono.",
        colour: "Dark field; play buttons in the accent; gradients only at the bottom 40% of each video.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the featured video, full width (4:5)", "the others as a swipe row of 9:16 cards"],
            items: "The featured one first and full width; the rest swipe.",
            visual: "Posters re-cropped 4:5 / 9:16 on the face.",
            keep: ["key lines as text", "durations"],
            drop: [],
            tap: "Play buttons 48px; videos play inline with captions, never autoplay with sound.",
            tablet: "Featured full width, the others in a 3-up row.",
            watch: "Five autoplaying videos on a phone burn data and battery; posters until tapped.",
        },
        motion: "Hovering a card plays a muted 3-second loop of its preview; under reduced motion only posters show.",
        a11y: "Each video has captions and a transcript link; play buttons are labelled ('Play Sana's story, 1 min 20'); the key line is real text.",
        wireframe: ` Hear it from them (14 minutes)
┌──────────────────┐ ┌────┐┌────┐┌────┐
│                  │ │ ▶  ││ ▶  ││ ▶  │
│        ▶         │ │    ││    ││    │
│ "I passed the    │ │"..."││"..."││"..."│
│  boards"  · Ali  │ │Sana││Owais││Hira│
└──────────────────┘ └────┘└────┘└────┘`,
        bestFor: ["saas", "edtech", "fitness-gym", "health-clinic", "event-conference", "real-estate", "nonprofit"],
        personality: ["human", "energetic", "honest", "modern", "bold"],
        avoidWhen: "There are no real videos; a play button on a still photo is a broken promise.",
        studiedFrom: "Dark portrait cards with play buttons as a wall; tall video portrait cards under customer logos; a featured video card with its quote under it.",
    },
    {
        id: "name-spines",
        family: "faces",
        name: "Name spines",
        summary: "A row of narrow vertical spines, each with a person's name set sideways like a book on a shelf; the chosen one opens wide into their portrait and quote while the others stay closed.",
        voice: "face",
        interaction: "switch",
        stage: "dark",
        needs: ["portraits", "words"],
        images: 5,
        quotes: [4, 6],
        length: "short",
        layers: ["a dark field", "spines 72px wide, each a tinted strip with the name rotated 90° in caps", "the open spine 560px wide: portrait fills it, the quote on a panel at its bottom"],
        head: "A short head above, left-aligned ('The people behind the shoots').",
        quote: "Open: portrait full height, then on its lower edge the quote (2–3 lines at 18px), name and role. Closed: only the name, sideways, and a small index number.",
        grid: "Full content width, 520px tall: one open spine and 4–5 closed ones, the open one first by default.",
        type: "Spine names in a condensed caps face at 22px, rotated; quotes 18px.",
        colour: "Dark field; closed spines in 3–4 dark tints of the palette; the open one shows the photo.",
        mobile: {
            layout: "one-at-a-time",
            order: ["head", "the names as a swipe row of tabs (no longer sideways)", "the chosen portrait (4:5)", "its quote and name"],
            items: "The spines become horizontal name tabs; one person shown at a time under them.",
            visual: "Portrait 4:5 on the face.",
            keep: ["the index numbers"],
            drop: ["sideways text", "the spine widths"],
            tap: "Name tabs 44px; tapping swaps the portrait and quote.",
            tablet: "Spines kept, 4 of them, the open one 440px.",
            watch: "Sideways names on a phone are unreadable and the spines too thin to tap; turn them into tabs.",
        },
        motion: "The open spine's width eases to 72px while the next grows (450ms, ease-in-out); the quote fades in after. Under reduced motion the switch is instant.",
        a11y: "Spines are tabs in a tablist (name as label, aria-selected); the rotated text is also in the accessible name; the open panel is the tabpanel.",
        wireframe: ` The people behind the shoots
┌─┬─┬─┬──────────────────┬─┐
│A│S│H│                  │M│
│M│A│I│  portrait (open) │E│
│N│N│R│ "They shot our   │H│
│A│A│A│  nikah in rain." │R│
│ │ │ │  Laiba · Lahore  │ │`,
        bestFor: ["photographer-portfolio", "designer-portfolio", "fashion-ecommerce", "music-artist", "creative-agency", "event-conference", "wedding"],
        personality: ["bold", "editorial", "crafted", "dramatic", "premium"],
        avoidWhen: "Names are long or there are more than 6 people; the spines get crowded and unreadable.",
        studiedFrom: "Vertical name spines that open one at a time into a video portrait (Kaity, Laurel); b/w portraits with each customer's name set huge across the photo.",
    },
    {
        id: "framed-wall",
        family: "faces",
        name: "Framed photo wall",
        summary: "Guests' own photos hung like a gallery wall in frames of different sizes, each with a handwritten caption, and one longer quote set beside the wall in a serif.",
        voice: "photo",
        interaction: "static",
        stage: "light",
        needs: ["photos", "words"],
        images: 6,
        quotes: [1, 6],
        length: "short",
        layers: ["a warm wall tone (paper, plaster)", "frames of 3–4 sizes with thin borders and mats, hung on a loose grid", "under each frame a handwritten caption (name, date)", "the main quote in a column beside the wall"],
        head: "The main quote doubles as the head; a small label above it ('From the guestbook').",
        quote: "Each frame: the guest's photo with a white mat, a caption under it ('Hira & Taimur, March'); the main quote 4–5 lines at 28px in a serif with the name under it.",
        grid: "Quote 4 columns left; the wall 8 columns right, 5–6 frames hung unevenly, top edges on 2–3 lines.",
        type: "Main quote in a text serif at 26–30px; captions in a script or a handwriting face at 18px.",
        colour: "Wall in a warm light tone; frames in 2 materials (thin black, natural wood); no accent needed.",
        mobile: {
            layout: "stack",
            order: ["label", "the main quote", "the frames as a 2-column grid", "captions under each"],
            items: "Frames two to a row, all the same size, captions kept.",
            visual: "Photos 1:1 inside their mats.",
            keep: ["captions", "the mats"],
            drop: ["the uneven hanging", "the third frame size"],
            tap: "Frames can open the photo larger (a button with the caption as label).",
            tablet: "Quote above, the wall full width with its uneven hang.",
            watch: "An uneven wall at 375px becomes tiny scattered stamps; regularise it.",
        },
        motion: "Frames swing in by 2° and settle as the wall enters, 80ms apart, once. Static under reduced motion.",
        a11y: "Each frame is a figure with its caption as figcaption and alt text describing the photo; the main quote is a blockquote.",
        wireframe: ` FROM THE GUESTBOOK      ┌───┐ ┌──────┐
 “We came for a weekend  │ ▣ │ │  ▣   │
  and stayed for nine    └───┘ └──────┘
  days.”                 Hira  ┌──┐ ┌───┐
  The Qureshis, Karachi        │▣ │ │ ▣ │
                               └──┘ └───┘`,
        bestFor: ["wedding", "hotel-travel", "restaurant", "photographer-portfolio", "furniture-home", "coffee-cafe", "real-estate"],
        personality: ["warm", "nostalgic", "crafted", "personal", "calm"],
        avoidWhen: "The photos are not the guests' own; stock photos in frames are a mood board, not testimonials.",
        studiedFrom: "A gallery wall of framed customer photos beside a serif head; photos hanging on string like polaroids; a couple's holiday photo with the hotel's line about its guests.",
    },
    // ---------------- editorial ----------------
    {
        id: "newspaper-columns",
        family: "editorial",
        name: "Newspaper columns",
        summary: "Three quotes set like a newspaper page: each with its own serif headline taken from the quote, a dateline, and its text in justified columns with rules between, under a masthead line.",
        voice: "type",
        interaction: "static",
        stage: "light",
        needs: ["words"],
        images: 0,
        quotes: [3, 4],
        length: "long",
        layers: ["the page in a paper tone", "a masthead rule with a small issue line ('Letters from guests · 2026')", "three columns, each: a serif headline, a dateline, the quote as body text, the name", "vertical hairlines between columns"],
        head: "The masthead line is the head: a big serif word or phrase ('Kind words') with the issue line under a double rule.",
        quote: "A serif headline of 3–6 words lifted from the quote ('Nine days instead of two'), a dateline in caps ('KARACHI, MARCH'), 6–10 lines of the quote justified with a drop cap, the name and context in italic.",
        grid: "3 equal columns, 40px gaps with hairlines; the masthead spans all three.",
        type: "Masthead in a display serif at 72–96px; headlines 28px serif; body 16px serif, justified with hyphenation; datelines 11px caps.",
        colour: "Paper tone and ink; the drop cap or one rule in the accent at most.",
        mobile: {
            layout: "stack",
            order: ["masthead", "each article: headline, dateline, quote, name"],
            items: "One column; articles separated by a double rule.",
            visual: "No picture.",
            keep: ["headlines", "datelines", "the drop cap"],
            drop: ["justification (left-aligned on phones)", "vertical hairlines"],
            tap: "Nothing to tap.",
            tablet: "Two columns, the third under them full width.",
            watch: "Justified text in a 343px column makes rivers of white; left-align it on phones.",
        },
        motion: "None beyond a plain fade-in of the page; it's print.",
        a11y: "Each article is an <article> with an h3 headline; the quote a blockquote; hyphenation off for screen readers isn't needed (it's CSS).",
        wireframe: `        KIND WORDS
 ══════ Letters from guests · 2026 ══════
 Nine days      │ The view from │ They knew
 instead of two │ room 4        │ our names
 KARACHI, MARCH │ LAHORE, JUNE  │ DUBAI, DEC
 W̲e came for a  │ We asked for  │ By the
 weekend and... │ the sea...    │ second day
 — The Qureshis │ — Amna R.     │ — Faisal K.`,
        bestFor: ["law-consulting", "architecture-studio", "hotel-travel", "restaurant", "real-estate", "furniture-home", "jewelry", "wedding"],
        personality: ["editorial", "classic", "literary", "premium", "calm"],
        avoidWhen: "The quotes are one-liners; a newspaper of three short lines looks empty.",
        studiedFrom: "Newspaper-style columns where each quote has its own serif title ('An unforgettable journey'); an editorial justified caps column beside a b/w portrait.",
    },
    {
        id: "framed-letter",
        family: "editorial",
        name: "The letter itself",
        summary: "One real thank-you letter or card from a client shown as the object it is (paper, handwriting, a fold, slightly turned) beside a small portrait, with its typed transcript and the client's name next to it.",
        voice: "object",
        interaction: "static",
        stage: "light",
        needs: ["words", "photos"],
        images: 2,
        quotes: [1, 2],
        length: "long",
        layers: ["the page", "the letter (a scan or photo of the real paper) turned −3° with a soft shadow", "a small portrait clipped to its corner (optional)", "the transcript column beside it: the text, the name, the date"],
        head: "A small label ('A letter from the Hashmis') over the transcript; no big head.",
        quote: "The letter as an image (the real handwriting); the transcript 6–10 lines in a text serif at 18px with the name and date under it.",
        grid: "Letter 6 columns left (centred in them, max 480px wide); transcript 5 columns right, vertically centred.",
        type: "Transcript in a text serif at 18–20px, line-height 1.6; the name in italic.",
        colour: "Neutral page so the paper reads as paper; no accent.",
        mobile: {
            layout: "single",
            order: ["label", "the letter image, straightened, 90% width", "the transcript", "name and date"],
            items: "The letter first so the object lands, then the readable text.",
            visual: "Letter at 4:5, straightened (rotation removed), shadow lighter.",
            keep: ["the transcript whole"],
            drop: ["rotation", "the clipped portrait (moves beside the name at 40px)"],
            tap: "The letter can open full screen (a button: 'View the letter').",
            tablet: "Letter above the transcript, 70% width.",
            watch: "Handwriting at phone size can't be read; the transcript must be real text right under it.",
        },
        motion: "The letter lands with a 1° settle and its shadow deepens once. Static under reduced motion.",
        a11y: "The letter image's alt says 'Handwritten letter from the Hashmi family, transcript below'; the transcript is the accessible text.",
        wireframe: `   ╱────────────╲     A LETTER FROM THE HASHMIS
  │ Dear Sana,    │    “Dear Sana, we have looked
  │ we have looked│     at our wedding album every
  │ at our album  │     night this week. My father,
  │ every night...│     who never cries...”
   ╲────────────╱      The Hashmi family · May 2026`,
        bestFor: ["wedding", "photographer-portfolio", "jewelry", "architecture-studio", "real-estate", "nonprofit", "health-clinic"],
        personality: ["personal", "warm", "crafted", "nostalgic", "honest"],
        avoidWhen: "There is no real letter or card; a fake handwritten note is the most obvious lie on a page.",
        studiedFrom: "A framed letter beside a portrait hung like a gallery piece on dark stone; one quote on a hanging ID badge; a quote framed with crop marks.",
    },
    {
        id: "press-clippings",
        family: "editorial",
        name: "Press clippings",
        summary: "What critics and magazines wrote, shown as clippings: each quote cut from its page with the publication's masthead, the date and a torn or ruled edge, laid in a loose row with one clipping larger.",
        voice: "object",
        interaction: "static",
        stage: "light",
        needs: ["words"],
        images: 0,
        quotes: [3, 5],
        length: "short",
        layers: ["the page in a paper or wall tone", "clippings: off-white paper cards with a masthead line, a rule, the quote in the publication's style, the date", "one clipping larger and turned 2°"],
        head: "A short head ('In print') or none; the mastheads carry it.",
        quote: "The publication's name set as its masthead in caps (in your type, not their logo), a rule, the quote at 20–28px in a serif, the writer and the date in 12px.",
        grid: "A loose row of 4–5 clippings across 12 columns, tops staggered by 16–40px, the big one second from left.",
        type: "Mastheads 14px caps with tracking; quotes 20–28px serif; dates 11px mono.",
        colour: "Paper tones (two whites), ink; one clipping may be on newsprint grey.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the clippings as a swipe row", "count"],
            items: "Clippings straightened, 80% width, all the same height.",
            visual: "No picture.",
            keep: ["mastheads", "dates"],
            drop: ["stagger", "rotation", "the size difference"],
            tap: "Each clipping links to the article if it's online (the whole card, with 'Read in Dawn' as its name).",
            tablet: "Two rows of clippings, staggered.",
            watch: "Five rotated clippings at 375px overlap each other; flatten into a row.",
        },
        motion: "Clippings drop in and settle (2° → their angle), 90ms apart, once. Static under reduced motion.",
        a11y: "Each clipping is a figure: blockquote plus figcaption with publication, writer and date; links say where they go.",
        wireframe: ` In print
 ┌───────┐  ╱─────────╲  ┌───────┐ ┌───────┐
 │ DAWN  │ │ THE NEWS  │ │ HERALD│ │ TLI   │
 │───────│ │───────────│ │───────│ │───────│
 │"Best  │ │"The nihari │ │"Worth │ │"A room│
 │ haleem"│ │ alone..." │ │ the   │ │ full" │
 │ 2025  │  ╲─────────╱  │ 2024  │ │ 2026  │`,
        bestFor: ["restaurant", "hotel-travel", "music-artist", "fashion-ecommerce", "jewelry", "beauty-skincare", "coffee-cafe", "automotive"],
        personality: ["editorial", "classic", "premium", "crafted", "confident"],
        avoidWhen: "There's no real press; never put a publication's name on a quote it didn't print.",
        studiedFrom: "Press quotes set as magazine covers and article cards; a newspaper-like review page with mastheads.",
    },
    // ---------------- playful ----------------
    {
        id: "sticky-notes",
        family: "playful",
        name: "Sticky notes",
        summary: "Bright sticky notes, each turned a few degrees and handwritten-looking, piled loosely over a giant script word ('thank you', 'love notes') that runs behind them across the section.",
        voice: "object",
        interaction: "hover",
        stage: "brand",
        needs: ["words"],
        images: 0,
        quotes: [5, 9],
        length: "short",
        layers: ["a field in a light brand tint", "the giant script word behind, in the field's darker tint", "5–9 square notes in 3 bright colours, rotated −6° to +6°, overlapping a little", "a strip of tape on two of them"],
        head: "The script word is the head; a one-line note under it if needed.",
        quote: "A 240px square note: 2–4 lines in a handwriting face at 20px, the first name and a detail at the bottom ('Zara, 7').",
        grid: "Notes scattered over the middle 10 columns on 2 loose rows; the script word centred behind, 1.5× the content width, cropped by the edges.",
        type: "The script word at 240–320px in a brush or script face; notes in a handwriting face at 20px; names 14px.",
        colour: "Notes in 3 bright tints (yellow, pink, mint) with dark ink; the field one tint of the brand.",
        mobile: {
            layout: "swipe-row",
            order: ["the script word, cropped to its first half", "the notes as a swipe row", "count"],
            items: "Notes 80% wide, each still turned 2–3°, colours kept.",
            visual: "No picture.",
            keep: ["the colours", "the handwriting face"],
            drop: ["overlaps", "tape on all but the first"],
            tap: "Swipe; 44px arrows beside the count.",
            tablet: "Two loose rows, fewer overlaps.",
            watch: "Overlapping notes on a phone hide each other's words; separate them.",
        },
        motion: "Hovering a note straightens it and lifts it 6px; the notes drop in one by one as the section enters. Static under reduced motion.",
        a11y: "A list of notes, each a figure; the script word is aria-hidden (decorative) with a real h2 visually hidden; handwriting face kept legible (no ornamental script for the quotes).",
        wireframe: `  ~~ thank you ~~ (giant script)
   ┌─────┐  ╱─────╲   ┌─────┐
   │"I can│ │"best   │  │"we do│
   │ count│ │ Sunday"│  │ it   │
   │ to   │  ╲─────╱   │ daily"│
   │ 100!"│   ┌─────┐  └─────┘
   │ Zara,7│  │"my mum│
   └─────┘    └─────┘`,
        bestFor: ["kids-toys", "coffee-cafe", "edtech", "creative-agency", "designer-portfolio", "event-conference", "music-artist"],
        personality: ["playful", "friendly", "warm", "lively", "crafted"],
        avoidWhen: "The brand is formal or the quotes are long; a sticky note holds one line.",
        studiedFrom: "A pile of tilted pink sticky-note cards; a huge script word 'Reviews' behind bright yellow tilted notes; a fan of colourful cards from the bottom under a dark head.",
    },
    {
        id: "avatar-orbit",
        family: "playful",
        name: "Avatar orbit",
        summary: "The brand's mark in the centre with customers' faces orbiting it on two or three thin rings; hovering or focusing a face shows its quote in a card beside the orbit, and one quote shows by default.",
        voice: "face",
        interaction: "hover",
        stage: "dark",
        needs: ["portraits", "words"],
        images: 10,
        quotes: [5, 12],
        length: "short",
        layers: ["a dark field", "2–3 concentric rings in hairlines", "avatars on the rings (40–64px), a few coloured dots between them", "the brand mark in the centre", "the quote card to the right of the orbit"],
        head: "A full-sentence head on the left ('9,000 teams run their week on Tidewell'), the orbit middle, the quote card right.",
        quote: "Card: a 2–3 line quote at 18px, name, role and company; the matching avatar gets a ring.",
        grid: "Head 4 columns, orbit 5 columns (480px circle), quote card 3 columns.",
        type: "Head 40px; quote 18px; names 14px.",
        colour: "Dark field, rings at 15% white, dots in 3 palette colours, the active avatar ringed in the accent.",
        mobile: {
            layout: "one-at-a-time",
            order: ["head", "the orbit, 280px, static", "the avatars repeated as a swipe row of tabs under it", "the quote card"],
            items: "The orbit becomes decoration; a row of avatar tabs picks the quote.",
            visual: "Orbit 280px, 6 avatars on it.",
            keep: ["the centre mark"],
            drop: ["the outer ring", "hover"],
            tap: "Avatar tabs 44px under the orbit; the quote card changes under them.",
            tablet: "Orbit above, head and card side by side under it.",
            watch: "Tapping 40px faces on a spinning ring is impossible; give phones a plain row.",
        },
        motion: "Rings turn very slowly (90s per turn) in opposite directions and stop on hover or focus; under reduced motion they don't turn.",
        a11y: "The avatars are buttons in reading order (not ring order) that update the card (aria-live=polite); the rotation can be paused.",
        wireframe: `  9,000 teams run       ·  ○   ·      ┌──────────┐
  their week on      ○  ╭───╮  ○     │ "We stop │
  Tidewell.         ·  │ T │  ·      │  Mondays │
                     ○  ╰───╯  ◉ ─── │  at 10." │
                        ·  ○   ·     │ Umer, PM │`,
        bestFor: ["saas", "ai-product", "developer-tool", "event-conference", "edtech", "nonprofit"],
        personality: ["modern", "lively", "community", "bold", "friendly"],
        avoidWhen: "There are fewer than 8 real faces, or the page has no motion budget.",
        excludeWhen: ["no-faces"],
        studiedFrom: "An orbit of avatars around a speaker with the quote to the side; a constellation of avatars joined by lines; avatars orbiting beside an italic serif head.",
    },
    // ---------------- ratings ----------------
    {
        id: "rating-summary",
        family: "ratings",
        name: "Rating summary",
        summary: "The score in large type with its source and count, a bar for each star level, filters by topic, and a list of reviews that each carry a title, the product or size bought, a verified mark, the date and the customer's own photos.",
        voice: "rating",
        interaction: "static",
        stage: "light",
        needs: ["ratings", "words"],
        images: 3,
        quotes: [4, 8],
        length: "medium",
        layers: ["the page", "a summary column: the score, stars as one image, count and source, 5 distribution bars, topic chips", "the review list: rows separated by hairlines"],
        head: "A short head above the summary ('Reviews') with the count; no adjectives.",
        quote: "A review row: stars and the title in bold ('Fits true to size'), name, city, 'Verified buyer', what they bought (colour, size), the date; 2–4 lines; thumbnails of their photos (64px); 'Helpful (12)'.",
        grid: "Summary 4 columns (sticky inside the section on desktop only if the list is long), list 8 columns.",
        type: "Score at 64px in the display face with '/5' small; titles 16px semibold; body 15px; meta 13px muted.",
        colour: "Neutral; stars and bars in one warm tone (not gold gradients); 'Verified' in a quiet green.",
        mobile: {
            layout: "wall-cut",
            order: ["the score, source and count", "distribution bars", "topic chips as a swipe row", "4 reviews", "'Show more reviews' button"],
            items: "One column; photos stay as a 64px thumbnail row.",
            visual: "Customer photos as square thumbnails, tap to open.",
            keep: ["source and count", "verified marks", "what they bought"],
            drop: ["the summary's sticky position"],
            tap: "Chips 36px tall with 44px hit areas; 'Show more' 48px; thumbnails open a viewer.",
            tablet: "Summary above the list, bars beside the score.",
            watch: "Reviews without what was bought (size, shade, variant) don't help the next buyer on a phone either.",
        },
        motion: "Bars grow to their share once. Static under reduced motion.",
        a11y: "Score as text ('4.8 out of 5, from 1,284 reviews on Google'); bars have their percentages as text; chips are toggle buttons with aria-pressed.",
        wireframe: ` Reviews (1,284)
 4.8 /5  ★★★★★          ★★★★★ Fits true to size
 Google · 1,284          Hina · Karachi · Verified
 5 ██████████ 82%        Sage, M · March 2026
 4 ██ 12%                "Washed it 6 times, no
 3 ▌ 4%                   shrinking."  ▣ ▣  Helpful 12
 [fit] [fabric] [delivery]`,
        bestFor: ["beauty-skincare", "fashion-ecommerce", "jewelry", "furniture-home", "kids-toys", "coffee-cafe", "restaurant", "automotive"],
        personality: ["honest", "practical", "clean", "trustworthy", "precise"],
        avoidWhen: "There's no real review source to cite, or fewer than 20 reviews: a score of 5.0 from 6 people reads as fake.",
        studiedFrom: "A product page's rating summary with star-distribution bars over a review list; app-store-style reviews with titles; reviews with star rows and dates.",
        redrawWhen: ["no-reviews"],
    },
    {
        id: "stay-reviews",
        family: "ratings",
        name: "Reviews with the stay",
        summary: "Review cards that carry the visit they came from: the guest's own photo, when they came, how long, who with and what they booked, a score out of 10 with its source, then their words.",
        voice: "rating",
        interaction: "static",
        stage: "light",
        needs: ["ratings", "photos", "words"],
        images: 3,
        quotes: [3, 6],
        length: "medium",
        layers: ["the page", "the overall score with its source on the left", "cards: the guest's photo (top), a context row of small chips, the score, the review, the name"],
        head: "A short head left ('Guests this season') with the overall score and source under it ('9.2 on Booking.com · 640 reviews').",
        quote: "Guest photo 4:3, then chips (March · 3 nights · 2 adults · Sea-view room), the score (9/10) with the source mark, 3–4 lines of review, the name and city.",
        grid: "Score column 3, cards in a row across 9 columns (3 cards) or a 4-card scroll row.",
        type: "Overall score 56px; card scores 20px semibold; chips 12px; reviews 15px.",
        colour: "Neutral cards; chips in a soft neutral; the score in the accent; source marks in their own colours, small.",
        mobile: {
            layout: "swipe-row",
            order: ["head and overall score with source", "the cards as a swipe row", "count", "link to all reviews"],
            items: "Cards at 84% width; the chips wrap onto two lines.",
            visual: "Guest photos 4:3.",
            keep: ["the context chips", "the source"],
            drop: [],
            tap: "Arrows 44px; the link to all reviews is a 48px row.",
            tablet: "Two cards visible, the row scrolls.",
            watch: "Without the context chips a review is just a stranger's opinion; never drop them on phones.",
        },
        motion: "Cards slide in 24px, 80ms apart, once. Static under reduced motion.",
        a11y: "Context chips are a list with plain text; scores as text ('9 out of 10 on Booking.com'); photos have alt from the guest's caption.",
        wireframe: ` Guests this season      ┌────────┐┌────────┐┌────────┐
 9.2 /10                 │ photo  ││ photo  ││ photo  │
 Booking.com · 640       │Mar·3n·2││Jan·5n·4││Dec·2n·2│
                          │ 9/10 B ││10/10 G ││ 9/10 T │
                          │"Woke to││"Kids in││"Hamour │
                          │ the sea"││ pool"  ││ on roof"│`,
        bestFor: ["hotel-travel", "restaurant", "real-estate", "wedding", "event-conference"],
        personality: ["warm", "honest", "practical", "calm", "trustworthy"],
        avoidWhen: "There's no booking or review platform to cite, or guests' photos can't be used.",
        studiedFrom: "A travel review card with the traveller's avatar, trip dates and group size; a house photo card with the owner's quote on it; review cards under bold diagonal stripes.",
        redrawWhen: ["no-reviews"],
    },
];
export const getTestimonial = (id) => TESTIMONIALS.find((t) => t.id === id);
export const testimonialFamilyOf = (t) => TESTIMONIAL_FAMILIES.find((f) => f.id === t.family);
export const testimonialCount = TESTIMONIALS.length;
export const testimonialFamilyCount = TESTIMONIAL_FAMILIES.length;
