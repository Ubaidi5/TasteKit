// The features catalog. "Features" is the section that says what you get: a product's features, a clinic's
// services, a hotel's amenities, a studio's disciplines. The AI default is three icon-in-a-circle cards; real
// sites let something carry each feature instead: a crop of the product, a photo, a number, a numbered line of
// type, the object itself. Each recipe is that carrier, how the items are arranged, what switches or scrolls,
// and how all of it is rebuilt for a phone.
// Studied from 30 Dribbble shots out of about 500 (searches: features section, bento features, sticky scroll
// features, benefits, why choose us, services, amenities, clinic services, studio services) and the features
// patterns in the layout library.
//
// Writing rules that hold for every recipe:
//  - Each feature is a specific noun phrase and one sentence with a concrete detail (a time, a count, a name):
//    "Payouts in 2 days", never "Fast payouts". No "Seamless", "Powerful", "Easy to use".
//  - The thing that carries the feature (a UI crop, a photo, a number, the product) is the proof. Icons in
//    coloured circles are not a carrier; if an icon is used it is small, line-drawn and beside the title.
//  - 3–6 features per section. More than that goes into a quieter second list or a link to a features page.
//  - Section heads are about 4 words, or one full sentence when the section argues a point.
export const FEATURE_PHONE_LAYOUTS = {
    stack: "One column in order of importance: the biggest tile or the first feature first, every span reset to full width.",
    "swipe-row": "The items become a horizontal scroll-snap row: each card about 84% of the screen wide so the next one peeks, with a count.",
    accordion: "The list becomes accordions; the visual moves inside the open item, right under its label.",
    unpinned: "Nothing sticks: each step becomes its visual, then its copy, one after another.",
    "two-up": "Short items (a number, a word, a small icon) sit two to a row; anything with a sentence takes the full width.",
};
/** Rules every features section follows on phones, whatever its recipe. */
export const FEATURE_PHONE_RULES = [
    "Nothing pins below 768px: sticky columns and scroll stories become a plain sequence (each step's visual, then its copy). No scroll-jacking on phones.",
    "Hover does nothing on a phone: a preview, an expanded panel or a hidden line that appears on hover is shown by default or opens on tap (a button with aria-expanded).",
    "The section head and the first feature are on the first screen of the section; more than 6 items become a swipe row or show 4 with a 'Show all' button.",
    "Swipe rows use scroll-snap, the next card peeks by 12–16%, a count or dots show where you are, nothing autoplays, and the row scrolls with the keyboard too.",
    "Tabs and accordion headers are rows at least 48px tall; the visual for the open item sits directly under its label, never at the top of the section far from it.",
    "UI crops stay readable: crop to the part that proves the claim instead of shrinking the whole screen; text inside an artifact stays at 12px or more, or draw a simpler phone version.",
    "Big numbers and numerals scale with clamp() and stay on one line at 320px; a number inside a bar moves above the bar when the bar gets shorter than the number.",
    "Photos get their own phone crop (4:5 or 1:1) that keeps the subject; text sits on a plain area or a solid panel, never on a busy part of the photo.",
    "Bento spans reset to full width and tiles stack in order of importance, not in the desktop grid's DOM order; gaps 12–16px, section padding 56–72px top and bottom.",
];
/** The phone rules in one line, for the spec (the full list is in the catalog and the layout skill's features.md). */
export const FEATURE_PHONE_SUMMARY = "nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.";
export const FEATURE_FAMILIES = [
    { id: "bento", name: "Bento of real things", idea: "Tiles of different sizes, and each one holds a real thing (a number, a crop of the product, a photo, a drawing) instead of an icon and two lines." },
    { id: "artifact-row", name: "Cards that show", idea: "A short row where each feature is proved by a small artifact from the product above its words, or one wide visual with the features captioned under it." },
    { id: "switcher", name: "One visual, a list that switches it", idea: "A list of features on one side and one big visual on the other that changes with the open item: tabs, an accordion or a numbered index." },
    { id: "scroll-story", name: "Sticky side, scrolling side", idea: "One column holds still while the other scrolls past it, so each feature gets the whole screen for a moment." },
    { id: "numbered", name: "Numbers carry it", idea: "Giant numerals, percentages or tall numbered panels do the work an icon grid usually does." },
    { id: "editorial-list", name: "Editorial list", idea: "Type-led rows and hairlines instead of cards: an index of services, a numbered list beside one photo, a spec grid, a ledger of amenities." },
    { id: "the-thing", name: "The thing itself", idea: "The product or the place is the section: one big photo of it with its parts named around it." },
];
export const FEATURES = [
    // ---------------- bento ----------------
    {
        id: "bento-proof-tiles",
        family: "bento",
        name: "Proof tiles",
        summary: "A two-tone headline over a five-tile bento where every tile holds proof from the product: a card in its hand, one big number, a live conversion, a 90-day chart and the tools it connects to.",
        carrier: "ui",
        interaction: "static",
        stage: "light",
        assets: "ui",
        images: 0,
        items: [4, 6],
        pins: false,
        layers: ["page background one step off-white", "tiles in white with a 1px border and the card radius", "inside each tile: the artifact (top or centre) and a 2-line caption (bottom-left)"],
        head: "Two lines: the claim in the text colour, the second line in the muted colour (same size, same weight), left-aligned above the grid.",
        item: "Artifact first (a crop of the real UI, a big number at 64–80px, a small chart), then a bold 4-word title and one muted sentence with a number in it.",
        grid: "12 columns: one tall tile (4 cols × 2 rows) holding the product, then 4 tiles around it; one tile is wide (8 cols) for the chart. Gaps 16px.",
        type: "Headline 48–56px, tight; tile titles 18px semibold; the big number in the display face at 72px with the unit in the body size beside it.",
        colour: "Neutral tiles; the brand colour appears only inside the artifacts (a button, the chart line, the card) so the product brings the colour.",
        mobile: {
            layout: "stack",
            order: ["headline (both lines)", "the big-number tile", "the tall product tile, cropped to its top half", "the chart tile", "the remaining tiles, two small ones side by side"],
            items: "Every tile is full width except two small square tiles that pair up; captions stay under their artifact.",
            visual: "Each UI artifact is re-cropped to the 300px-wide part that proves its caption (the total, the button), not scaled down whole.",
            keep: ["the big number", "the chart"],
            drop: ["decorative orbit lines around the integrations tile"],
            tap: "Tiles are not links unless they open a page; if they do, the whole tile is the link with a visible arrow.",
            tablet: "Two columns: the tall product tile spans two rows on the left, the others stack on the right; the chart goes full width.",
            watch: "A 1440px dashboard shrunk to 343px leaves 6px text and a meaningless chart; crop or redraw each artifact for the phone.",
        },
        motion: "Tiles rise 16px and fade in, 60ms apart, once; the number eases up to its real value from ~80% of it over 900ms (never from 0). Static under reduced motion.",
        a11y: "Artifacts are images of UI with alt text that states the claim ('Invoice paid in 4.2 days on average'); the number is real text.",
        wireframe: ` Get paid in days, not weeks.
 Every invoice, payout and card in one place.
 ┌────────┐┌──────────┐┌───────────────────┐
 │ ▭ card ││ 4.2 days ││ 12,500 → 134,812  │
 │        ││ avg time ││ convert at mid-mkt│
 │ Cards  │└──────────┘└───────────────────┘
 │ with   │┌───────────────────┐┌──────────┐
 │ limits ││ ╱╲╱‾‾ 90-day cash ││ ◎ syncs  │
 └────────┘└───────────────────┘└──────────┘`,
        bestFor: ["saas", "fintech", "ai-product", "developer-tool", "edtech"],
        personality: ["precise", "modern", "clean", "confident", "technical"],
        avoidWhen: "There is no real product UI to crop, or the numbers would be invented: an empty bento of fake charts is the new icon grid.",
        studiedFrom: "A business-banking features bento (cards, payout time, currency conversion, cash forecast, accounting sync).",
    },
    {
        id: "bento-colour-blocks",
        family: "bento",
        name: "Colour blocks",
        summary: "Five or six tiles in different soft colours, each with a bold title, one line and a drawing or cut-out that breaks the tile's edge, set inside one rounded panel.",
        carrier: "illustration",
        interaction: "static",
        stage: "light",
        assets: "illustration",
        images: 0,
        items: [4, 6],
        pins: false,
        layers: ["the page", "one big rounded panel in the lightest neutral", "tiles in 4–5 pastel tints of the palette, each its own colour", "a drawing or cut-out per tile, bottom-right, overlapping the tile edge by 8–16px"],
        head: "A short head above the panel, left-aligned, or no head when the tiles' titles say enough.",
        item: "Bold title (2 lines max) top-left, one line under it, the drawing bottom-right; one tile may hold a small real UI chip instead of a drawing.",
        grid: "Masonry of 2 sizes: two tall tiles and three or four short ones, in 3 columns, 16px gaps, so no two neighbours share a colour.",
        type: "Titles in a rounded or grotesque display face at 28–32px, tight; the line under it 15px.",
        colour: "Tints of the palette's colours at 15–25% (never neon); titles in the darkest text colour on every tile, so contrast holds on each tint.",
        mobile: {
            layout: "stack",
            order: ["head", "the tiles in their reading order, tall ones first"],
            items: "Each tile full width, 200–260px tall, drawing bottom-right at about 40% of the tile width.",
            visual: "Drawings stay whole; tiles get shorter, not narrower drawings.",
            keep: ["every tile's colour"],
            drop: ["overlaps past the tile edge shrink to 8px"],
            tap: "If a tile links somewhere, the whole tile is the link (44px+ tall by nature).",
            tablet: "Two columns, tall tiles spanning two rows.",
            watch: "Six tinted tiles stacked make a 1600px candy column; keep it to 4–5 on phones or make it a swipe row.",
        },
        motion: "Each drawing settles with a small 4° rotation and scale from 0.96 as its tile enters; static under reduced motion.",
        a11y: "Drawings are decorative (empty alt); titles are h3s; check contrast of the text on each tint.",
        wireframe: ` ┌──────────────┐┌──────────┐┌──────────┐
 │ Collect cards││ Track    ││ Set goals│
 │ one line     ││ spending ││  ◎ dart  │
 │      ▭▭ (art)│└──────────┘└──────────┘
 └──────────────┘┌──────────────┐┌───────┐
 ┌──────────────┐│ Airport      ││ Find &│
 │ Plan a budget││ lounges (art)││ apply │
 │     (people) │└──────────────┘└───────┘
 └──────────────┘`,
        bestFor: ["kids-toys", "edtech", "fintech", "nonprofit", "event-conference", "coffee-cafe"],
        personality: ["playful", "friendly", "warm", "optimistic", "bold"],
        avoidWhen: "The brand is quiet, luxury or technical, or there is no illustration style: stock 3D blobs in pastel boxes read as a template.",
        studiedFrom: "A credit-card app's illustrated bento and a colour-block 'features deep dive' grid.",
    },
    {
        id: "bento-photo-mosaic",
        family: "bento",
        name: "Photo mosaic",
        summary: "A headline with a short note beside it, then a mosaic of photo tiles with their caption inside and a few plain text tiles between them, closing on one wide photo tile with a video button.",
        carrier: "photo",
        interaction: "static",
        stage: "light",
        assets: "photo",
        images: 4,
        items: [4, 6],
        pins: false,
        layers: ["a soft tinted panel", "photo tiles with a dark gradient at the bottom for the caption", "2–3 plain text tiles in the panel's darker tint", "a round play or arrow button on the wide tile"],
        head: "Headline at the left (two lines), a 2–3 line note at the right edge of the same row.",
        item: "Photo tiles: photo, caption over the bottom gradient in 2 lines, a small round arrow. Text tiles: a short title and a link.",
        grid: "Left column of three short text tiles; right of it a 2×2 of photo tiles; under them one photo tile spanning the photo columns with the closing line.",
        type: "Headline 44–52px; captions on photos 20px semibold in white; text tiles 16px.",
        colour: "The panel takes a tint of the page's accent (sage, sand, blush); captions are white on a 0→60% black gradient.",
        mobile: {
            layout: "stack",
            order: ["headline", "note", "the wide photo tile (it carries the closing line)", "photo tiles two to a row", "text tiles as a list of links"],
            items: "Photo tiles become 1:1 squares two per row; text tiles become 48px link rows under them.",
            visual: "Every photo gets a 1:1 crop on its subject; the wide tile becomes 4:5.",
            keep: ["the video button"],
            drop: ["the note moves under the headline"],
            tap: "Photo tiles are links with the whole tile as the target; the play button is 56px.",
            tablet: "Text tiles become a row of three above the photo grid.",
            watch: "Captions written over a photo become unreadable when the tile shrinks: keep the gradient, two lines, 16px minimum.",
        },
        motion: "Photos ease in from scale 1.04 to 1 as they enter; static under reduced motion.",
        a11y: "Photos have alt text describing the scene; captions are real text; the play button has an aria-label naming the video.",
        wireframe: ` Walk in, slow down.             A short note on
                                 what you'll find.
 ┌────────┐┌───────────┐┌───────────┐
 │Tea bar │││ photo    ││ photo     │
 ├────────┤│ Cedar oils│ Sauna 80° │
 │Workshop│└───────────┘└───────────┘
 ├────────┤┌────────────────────────┐
 │Gift set││ ▶ photo · Book a slow  │
 └────────┘│   Sunday, 3 hours      │
           └────────────────────────┘`,
        bestFor: ["beauty-skincare", "furniture-home", "fashion-ecommerce", "coffee-cafe", "hotel-travel", "fitness-gym", "restaurant", "nonprofit"],
        personality: ["warm", "natural", "calm", "organic", "friendly"],
        avoidWhen: "There are fewer than 4 good photos, or the features are abstract (software settings): a mosaic of stock photos says nothing.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A nature-products 'discover what moves you' mosaic and spa and wellness feature grids.",
    },
    // ---------------- artifact-row ----------------
    {
        id: "artifact-cards",
        family: "artifact-row",
        name: "Artifact cards",
        summary: "Three cards in a row; each opens with a small icon and a plain title, then a crop of the product doing that job (a chart, a schedule, a review), then one sentence about the result.",
        carrier: "ui",
        interaction: "static",
        stage: "light",
        assets: "ui",
        images: 0,
        items: [3, 4],
        pins: false,
        layers: ["warm off-white page", "cards one step lighter with a soft 1px border and a faint shadow", "inside each: a framed artifact on the card's tint"],
        head: "A short head or none: the three titles are the head. If present, centred and about 4 words.",
        item: "Small line icon in a 28px tinted square + title on one line, the artifact (about 45% of the card height), then one sentence naming the outcome.",
        grid: "Three equal columns at 1440, 24px gaps, cards about 400px tall; the artifacts line up on one baseline.",
        type: "Titles 22–24px semibold; body 15px muted; text inside artifacts 12–13px.",
        colour: "Each artifact may carry one semantic colour (a red line falling, a green tick), muted; the icons share one tint.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the three cards as a swipe row", "a count (1/3)"],
            items: "Cards at 84% width with scroll-snap; or stacked full width when there are only 3 and the artifacts are short.",
            visual: "Artifacts re-cropped to 300px wide; a chart keeps its axis labels at 12px.",
            keep: ["all three artifacts"],
            drop: ["the shadow (border only)"],
            tap: "Swipe row scrolls with touch and keyboard; dots are 24px apart with 44px hit areas.",
            tablet: "Three columns still fit at 1024; at 768 two columns and the third centred under them.",
            watch: "An artifact with 10 rows of data becomes noise at phone width: show 3 rows.",
        },
        motion: "The chart line draws in, the schedule fills, the review slides in, each once as its card enters; static under reduced motion.",
        a11y: "Each artifact has alt text that states its point; the row is a list (<ul>) of cards.",
        wireframe: ` ┌────────────┐┌────────────┐┌────────────┐
 │▣ Fewer fines││▣ No pulled ││▣ Protect   │
 │ ╲___ 4,200 ││ campaigns  ││ reviews    │
 │     ╲__ 42 ││ ▭ Jun ✓ 2mo││ ★4.8 · 1,2k│
 │ Flag risky ││ Catch a ban││ Answer bad │
 │ claims...  ││ before ... ││ reviews... │
 └────────────┘└────────────┘└────────────┘`,
        bestFor: ["saas", "fintech", "ai-product", "law-consulting", "developer-tool"],
        personality: ["clean", "trustworthy", "precise", "calm", "corporate"],
        avoidWhen: "The product has no screen to crop (a service, a place); then the artifact becomes a fake chart.",
        studiedFrom: "A compliance tool's three cards (fines chart, campaign schedule, reviews panel).",
    },
    {
        id: "visual-band-captions",
        family: "artifact-row",
        name: "One visual, three captions",
        summary: "A dark section with a headline and a short paragraph side by side, one wide visual that shows the product's core idea in motion, and three captioned columns under it split by hairlines.",
        carrier: "ui",
        interaction: "static",
        stage: "dark",
        assets: "ui",
        images: 0,
        items: [3, 4],
        pins: false,
        layers: ["near-black section", "a fine grid or dot texture inside the visual's frame", "the visual: a drawn diagram, a waveform, a data flow (SVG or video)", "captions under it"],
        head: "Headline left (2 lines, light weight), a 3-line paragraph right, on one row above the visual.",
        item: "Under the visual: bold title (13–15px), then 2–3 lines muted. No icons.",
        grid: "Visual spans the full content width (about 1200 × 420); the three captions sit in equal columns under it, divided by 1px rules.",
        type: "Headline 44px in a light or regular weight; captions in the body face, titles semibold.",
        colour: "One accent inside the visual (an electric blue, a lime); everything else white at 90% and 60%.",
        mobile: {
            layout: "stack",
            order: ["headline", "paragraph", "the visual, cropped", "the three captions, stacked with rules between"],
            items: "Captions full width, each separated by a hairline, 24px apart.",
            visual: "The visual gets a phone crop (about 343 × 260) centred on its key moment; animated ones run their shortest loop.",
            keep: ["the visual"],
            drop: ["the background grid texture"],
            tap: "Nothing to tap unless the visual has a play control (48px).",
            tablet: "Captions stay in three columns at 1024; at 768 they stack.",
            watch: "A 3:1 visual squeezed to 343px is 115px tall: crop it closer, don't shrink it.",
        },
        motion: "The visual animates on a 6–10s loop (data flowing, a waveform settling) when in view, paused when not; a still frame under reduced motion.",
        a11y: "The visual has a text alternative describing what it shows; a looping video has a pause button.",
        wireframe: ` Turning sound into         One paragraph on what
 structured data.           happens to the input.
 ┌─────────────────────────────────────────┐
 │  ·:·:·:· (    ◉    ) ∿∿∿∿∿∿∿∿∿~~~~       │
 └─────────────────────────────────────────┘
 Noise removal │ Speaker labels │ Searchable
 in real time  │ for every voice│ archive`,
        bestFor: ["ai-product", "developer-tool", "music-artist", "automotive", "saas"],
        personality: ["technical", "bold", "modern", "precise", "dark"],
        avoidWhen: "There is no single idea to draw: a generic glowing blob in the band says nothing.",
        studiedFrom: "An audio-AI section (sound turned into a waveform disc) and dark developer-tool feature bands.",
    },
    // ---------------- switcher ----------------
    {
        id: "accordion-visual",
        family: "switcher",
        name: "Accordion with one visual",
        summary: "A centred head, then a list of 3–5 features on the left where the open one shows its sentence, and one visual on the right that swaps to match it.",
        carrier: "ui",
        interaction: "switch",
        stage: "light",
        assets: "ui",
        images: 1,
        items: [3, 5],
        pins: false,
        layers: ["the page", "a white panel holding the list", "the visual: a photo with a UI card floating on it, in a tall rounded frame"],
        head: "Centred head about 4 words, no subhead.",
        item: "Closed: a 56px row with the title. Open: the row gets a border and shadow, and a 2-line sentence appears under the title.",
        grid: "Two columns: list 5/12, visual 6/12, vertically centred against each other.",
        type: "Row titles 18px semibold; the open sentence 15px muted.",
        colour: "The open row has a white fill and a hairline on the panel's tint; the visual may carry the brand colour.",
        mobile: {
            layout: "accordion",
            order: ["head", "each feature as an accordion row", "inside the open row: its sentence, then its visual"],
            items: "One open at a time; the first is open on load.",
            visual: "Each item's visual sits inside its open row at 4:3; no shared visual at the top.",
            keep: ["every visual"],
            drop: ["the floating UI card shrinks into the photo's corner"],
            tap: "Rows 56px tall, the whole row is the button, with a + / × marker.",
            tablet: "Same as desktop at 1024; at 768 the visual goes above the list.",
            watch: "Keeping one shared visual above the list on a phone means tapping a row changes something off-screen.",
        },
        motion: "The visual crossfades (200ms) when the open item changes; the sentence opens with a height transition. Instant under reduced motion.",
        a11y: "Buttons with aria-expanded and aria-controls, or tabs with role=tablist and arrow keys; the visual is described per item.",
        wireframe: `              Core features
 ┌──────────────────────┐ ┌────────────────┐
 │ Spending insights    │ │  photo         │
 │ See where it goes,   │ │   ┌──────────┐ │
 │ by shop, every week. │ │   │ ▭ Rent  ▸│ │
 └──────────────────────┘ │   │ ▭ Food  ▸│ │
 │ Wallet sync          │ │   └──────────┘ │
 │ Save-up rules        │ └────────────────┘`,
        bestFor: ["saas", "fintech", "health-clinic", "edtech", "creative-agency", "real-estate"],
        personality: ["clean", "calm", "trustworthy", "modern", "friendly"],
        avoidWhen: "Every feature matters equally and a visitor should see all of them at once (a clinic's opening hours, a price list).",
        studiedFrom: "A finance app's 'core features' switcher and an agency's services accordion.",
    },
    {
        id: "index-preview",
        family: "switcher",
        name: "Index with a preview",
        summary: "A large numbered index of services in display type on the right, and a framed photo of the active one on the left with its number in big type beside it; the list is the menu, the photo is the proof.",
        carrier: "photo",
        interaction: "hover",
        stage: "light",
        assets: "photo",
        images: 5,
        items: [4, 7],
        pins: false,
        layers: ["the page", "the counter (01) in display type at the far left", "one framed photo of the active service", "the index: service names at 32–40px, the inactive ones in a muted colour, each with a small arrow"],
        head: "Headline centred above in 2 lines, set plainly; the small category label over the list is the only other text.",
        item: "One row: service name in display type, a small ↗ at the right end, a 1px rule under it; the active row in the text colour, the others at 35% opacity.",
        grid: "Counter 1/12, photo 4/12, index 6/12 at the right; rows about 72px apart.",
        type: "Index names in the display face at 32–40px; the counter at 64px; a tiny label (category) above the list in caps.",
        colour: "Neutral; the active row and its arrow take the text colour, the counter takes the accent.",
        mobile: {
            layout: "accordion",
            order: ["headline", "category label", "each service as a row; the open one shows its photo and a line"],
            items: "Rows 56px, names at 24px; tapping a row opens it (photo 4:3 + one line + a link); the counter is dropped.",
            visual: "Each service's photo sits inside its open row, 4:3, on the subject.",
            keep: ["every service", "the arrow links"],
            drop: ["the big counter"],
            tap: "The row is a button that opens; the arrow inside is a separate 44px link to the service page.",
            tablet: "Photo above the list, full width, swapping on tap.",
            watch: "Hover is the only way to see a service's photo on desktop; on touch there is no hover, so the photos would never appear.",
        },
        motion: "On hover or focus the photo swaps with a 220ms clip-path wipe and the counter rolls to the new number; instant under reduced motion.",
        a11y: "Each row is a link (or a button with aria-expanded on phones); focus triggers the same preview as hover; photos have alt text.",
        wireframe: `        Dentistry built on
         good equipment.
                              TECHNOLOGY
      ┌──────────┐  Intra-oral camera  ↗
 01   │  photo   │  ─────────────────────
 /05  │          │  Soft-tissue laser  ↗
      └──────────┘  Digital X-ray      ↗
                    Same-day crowns    ↗`,
        bestFor: ["health-clinic", "creative-agency", "architecture-studio", "law-consulting", "designer-portfolio", "photographer-portfolio", "restaurant"],
        personality: ["editorial", "precise", "confident", "elegant", "modern"],
        avoidWhen: "There is no photo per service, or the services need prices and details side by side (use a ledger).",
        excludeWhen: ["no-photos"],
        studiedFrom: "A dental clinic's technology index (camera, laser, imaging) with a photo preview and counter.",
    },
    {
        id: "tabbed-photo-panel",
        family: "switcher",
        name: "Tabs over a photo",
        summary: "A dark full-bleed photo with a two-line headline at the top left, and two or three large tabs at the bottom; the open tab grows into a white card with a paragraph and a button while the others stay as glass labels.",
        carrier: "photo",
        interaction: "switch",
        stage: "photo",
        assets: "photo",
        images: 3,
        items: [2, 3],
        pins: false,
        layers: ["a moody full-bleed photo per tab", "a dark gradient from the left", "headline top-left", "tabs: the open one a white card, the closed ones translucent dark labels"],
        head: "Two lines in a light weight over the photo, top-left; no subhead.",
        item: "Closed tab: the name in 32px. Open tab: the name, a 3-line paragraph, and one button in the card.",
        grid: "Section 720px tall; tabs along the bottom in a row, the open one about 2× the width of a closed one.",
        type: "Headline 44px light; tab names in the display face at 32px; paragraph 15px.",
        colour: "The photo sets the mood; white card with dark text; closed tabs white at 12% with a backdrop blur.",
        mobile: {
            layout: "accordion",
            order: ["headline over the top of the photo", "the photo, cropped 4:5", "each tab as a stacked card under the photo; the open one shows its paragraph and button"],
            items: "Tabs become full-width cards (closed ones 56px tall), one open at a time.",
            visual: "The photo stops being the background: it sits above the tabs as a 4:5 image and swaps with the open tab.",
            keep: ["the button in the open card"],
            drop: ["the backdrop blur (plain dark fill)"],
            tap: "Tab cards are 56px+ buttons; the card's button is 48px and full width.",
            tablet: "Same as desktop with the section 600px tall.",
            watch: "Text over a full-bleed photo at 375px lands on the busiest part of the image; move the tabs off the photo.",
        },
        motion: "The open card grows (300ms) and the photo crossfades; instant under reduced motion.",
        a11y: "A real tablist (role=tab, aria-selected, arrow keys) with each panel labelled; text over the photo keeps 4.5:1 contrast via the gradient.",
        wireframe: ` ┌─────────────────────────────────────────┐
 │ Hormone care built      (dark photo)    │
 │ around your stage.                      │
 │                                         │
 │ ┌ Cycle ─┐ ┌─ Perimenopause ──────────┐ │
 │ │ glass  │ │ Track symptoms, see what │ │
 │ └────────┘ │ helps. [ Start free ]    │ │
 └────────────┴──────────────────────────┴─┘`,
        bestFor: ["health-clinic", "beauty-skincare", "fitness-gym", "hotel-travel", "automotive", "wedding"],
        personality: ["moody", "elegant", "calm", "premium", "bold"],
        avoidWhen: "There are more than 3 things to compare, or no strong photo per tab.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A women's-health app's dark tabbed panel (wellness / perimenopause).",
    },
    // ---------------- scroll-story ----------------
    {
        id: "sticky-copy-photos",
        family: "scroll-story",
        name: "Sticky copy, scrolling photos",
        summary: "A soft card on the left holds still with the current feature's caps headline, paragraph and progress dots, while tall photos with a small UI chip on each scroll past on the right.",
        carrier: "photo",
        interaction: "scroll",
        stage: "light",
        assets: "photo",
        images: 4,
        items: [3, 5],
        pins: true,
        layers: ["the page", "the sticky card (left, a tint of the neutral)", "tall rounded photos in a column on the right", "a small white UI chip overlapping each photo's lower edge"],
        head: "No separate head: the sticky card's headline changes with each photo.",
        item: "Sticky side: a caps headline (2 lines), a 3-line paragraph, dots for the steps. Scrolling side: a 4:5 photo with one UI chip (a receipt line, a confirmation).",
        grid: "Sticky card 5/12 at top: 20vh; photo column 6/12; each photo about 80vh tall with 120px between.",
        type: "Caps headline in a heavy grotesque at 36px; paragraph 16px; chip text 13px.",
        colour: "Neutral card; the chip in white with one brand-colour icon.",
        mobile: {
            layout: "unpinned",
            order: ["feature 1: the photo (4:5) with its chip", "feature 1: caps headline and paragraph", "features 2–4 the same way, 48px apart"],
            items: "Each feature is a plain block: photo, then copy; the dots are dropped.",
            visual: "Photos 4:5, the chip stays inside the photo's lower edge at 80% width.",
            keep: ["every photo", "every chip"],
            drop: ["the sticky card", "the progress dots"],
            tap: "Nothing to tap unless a step links out (a 48px link under its copy).",
            tablet: "Keeps the sticky layout from 1024; at 768 it is unpinned like a phone.",
            watch: "A sticky column on a phone traps the copy over the photos; a scroll story must become a normal sequence.",
        },
        motion: "The sticky card's text crossfades when the next photo crosses the middle of the screen; the dots fill. Under reduced motion the text swaps without fading.",
        a11y: "The sticky copy is a live region or, better, each photo carries its own visually hidden copy so the order works without sticking; dots are decorative.",
        wireframe: ` ┌────────────────┐   ┌──────────────┐
 │ SPEND ABROAD.  │   │   photo      │
 │ NEVER CONVERT. │   │ ┌──────────┐ │
 │ Pay in the     │   │ │✓ €42 paid│ │
 │ local currency │   │ └──────────┘ │
 │ ● ○ ○ ○        │   └──────────────┘
 └──────(sticky)──┘   ┌──────────────┐
                      │   photo …    │`,
        bestFor: ["fintech", "hotel-travel", "real-estate", "nonprofit", "wedding", "fitness-gym"],
        personality: ["confident", "warm", "modern", "friendly", "bold"],
        avoidWhen: "The page already pins another section, or there are fewer than 3 strong photos.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A travel-money app's sticky info card over scrolling photos with payment chips.",
    },
    {
        id: "sticky-device-steps",
        family: "scroll-story",
        name: "Sticky phone, scrolling steps",
        summary: "A real phone frame holds still on one side and its screen changes as each feature's headline, line and photo scroll past on the other.",
        carrier: "ui",
        interaction: "scroll",
        stage: "light",
        assets: "ui",
        images: 3,
        items: [3, 5],
        pins: true,
        layers: ["the page", "the sticky phone frame with its current screen", "on the scrolling side: a headline, one line and a lifestyle photo per step"],
        head: "No separate head; each step's headline is a 40px statement.",
        item: "Step: headline (2–3 words), one line, a wide photo of the feature in use (16:10).",
        grid: "Phone 4/12 sticky at top: 12vh; steps 7/12, each about 90vh.",
        type: "Step headlines in the display face at 40–48px, tight; line 16px.",
        colour: "Neutral page; the phone's screen carries the brand colour (its primary button).",
        mobile: {
            layout: "unpinned",
            order: ["step 1: headline and line", "step 1: the phone screen as a framed screenshot", "step 1: the photo", "steps 2–4 the same way", "store badges or the button"],
            items: "Each step is a block; the screen is shown as a framed screenshot at 70% width, not a sticky phone.",
            visual: "Screens as images, 280px wide, centred; photos 4:3.",
            keep: ["each step's screen"],
            drop: ["the sticky phone frame", "every other photo if the section gets past 4 screens tall"],
            tap: "Store badges or the button after the last step are 48px.",
            tablet: "The phone sticks from 1024px up; at 768px the steps run unpinned like on a phone, two screens per row.",
            watch: "A sticky phone frame on a 375px screen fills it; the copy has nowhere to go.",
        },
        motion: "The screen slides up to the next one when a step crosses the middle; under reduced motion it swaps instantly.",
        a11y: "Every screen has alt text; the step order works with the phone hidden.",
        wireframe: ` ┌──────┐   Fund in any
 │ $100 │   currency.
 │ 1 2 3│   One line on how.
 │ 4 5 6│   ┌────────────────────┐
 │[Next]│   │ photo, person, café│
 └(sticky)  └────────────────────┘
            Split a bill. …`,
        bestFor: ["fintech", "saas", "edtech", "ai-product"],
        personality: ["friendly", "modern", "confident", "clean", "optimistic"],
        avoidWhen: "There is no mobile app; or the page already pins another section.",
        studiedFrom: "A wallet app's sticky changing-phone section with scrolling info.",
    },
    {
        id: "card-shuffle",
        family: "scroll-story",
        name: "Card shuffle",
        summary: "One service at a time: a big orange number, the service name in caps and a line on the left, and a fanned stack of cards on the right that shuffles to bring the next one forward as you scroll.",
        carrier: "photo",
        interaction: "scroll",
        stage: "light",
        assets: "photo",
        images: 4,
        items: [3, 5],
        pins: true,
        layers: ["warm paper background", "a thin vertical progress line with dots at the far left", "number, name, line and link", "a fanned stack of 4 cards (photos or work samples), each rotated a few degrees"],
        head: "A small label at the top-left ('Our services'), nothing else.",
        item: "Number (01) in the accent colour at 32px, the name in caps at 40px (2 lines), 2 lines of copy, a 'Learn more' link.",
        grid: "Section pinned for (n × 80vh); text 4/12 at left, stack 6/12 at right; the stack's front card about 420px tall.",
        type: "Names in a heavy grotesque in caps; number in the accent colour; body 16px.",
        colour: "Paper neutral; the number and the active dot in the accent.",
        mobile: {
            layout: "swipe-row",
            order: ["label", "a swipe row of services: each card shows its photo, number, name, line and link"],
            items: "Each service becomes one card at 84% width; the fan is replaced by the row itself.",
            visual: "Each service's front photo at 4:5 inside its card.",
            keep: ["numbers", "links"],
            drop: ["the fanned stack", "the progress line"],
            tap: "Link 44px; the row scrolls with touch and keyboard.",
            tablet: "The shuffle pins from 1024px up; at 768px it becomes the swipe row with cards at 60% width.",
            watch: "A pinned shuffle on a phone hijacks the scroll for several screens.",
        },
        motion: "As you scroll, the front card slides off left with a 6° turn and the next one rises; text crossfades. Under reduced motion it is a plain list of services with one photo each.",
        a11y: "The services are a list in the DOM; the shuffle is visual only; links are real.",
        wireframe: ` ● OUR SERVICES
 │
 ●  01                   ┌──────┐
 │  BRAND               ┌┴─────┐│
 ○  IDENTITY           ┌┴─────┐││
 │  Marks and type     │ card ││┘
 ○  that last a decade.│ ▣ A  │┘
    LEARN MORE »       └──────┘`,
        bestFor: ["creative-agency", "designer-portfolio", "photographer-portfolio", "wedding", "music-artist"],
        personality: ["bold", "playful", "confident", "editorial", "warm"],
        avoidWhen: "The page already pins another section, or there are no images per service.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A studio's scroll-shuffle services section (01 Brand identity with a fanned card stack).",
    },
    // ---------------- numbered ----------------
    {
        id: "big-numeral-tiles",
        family: "numbered",
        name: "Big numeral tiles",
        summary: "A centred two-line argument headline, then five dark tiles where a giant numeral fills the top of each tile and the feature's title and two lines sit under it.",
        carrier: "number",
        interaction: "static",
        stage: "brand",
        assets: "none",
        images: 0,
        items: [4, 6],
        pins: false,
        layers: ["a brand-coloured panel with a soft inner glow", "dark tiles", "giant numerals in a light tint of the brand colour, cut off by the top of the tile"],
        head: "A full-sentence head (it argues: 'Here's why it's faster than typing'), centred, with one line under it.",
        item: "Numeral at 120–160px in a heavy face, bottom-cropped; title 18px semibold; two lines 14px.",
        grid: "Three tiles on the first row, two on the second (the second row's tiles wider), 12px gaps.",
        type: "Numerals in a heavy condensed or grotesque face; titles and copy in the body face.",
        colour: "Tiles near-black; numerals in one solid light tint of the brand colour (no gradient text); the panel in the brand colour's lightest tint.",
        mobile: {
            layout: "stack",
            order: ["headline", "line", "each tile full width"],
            items: "Tiles full width, the numeral beside the title (80px) instead of above it, so each tile is about 140px tall.",
            visual: "No image; the numerals scale with clamp(64px, 18vw, 160px).",
            keep: ["every numeral"],
            drop: ["the inner glow"],
            tap: "The CTA under the tiles is full width, 48px.",
            tablet: "Two tiles per row with the numeral above the title; the fifth tile spans the full width.",
            watch: "Five tiles each 300px tall with a 160px numeral make a 1500px stack; put the numeral beside the title.",
        },
        motion: "Numerals slide up 24px inside their crop as the tiles enter, 80ms apart; static under reduced motion.",
        a11y: "Numerals are decorative (aria-hidden); the order is a real <ol>.",
        wireframe: `   Why it beats typing it out yourself.
 ┌──────────┐┌──────────┐┌──────────┐
 │ ███      ││ ███      ││ ███      │
 │  █1      ││  █2      ││  █3      │
 │ Accurate ││ Summaries││ Free to  │
 └──────────┘└──────────┘└──────────┘
 ┌───────────────┐┌───────────────┐
 │ ███4 Private  ││ ███5 40 langs │`,
        bestFor: ["saas", "ai-product", "edtech", "event-conference", "developer-tool", "kids-toys"],
        personality: ["bold", "confident", "modern", "playful", "technical"],
        avoidWhen: "The features have no order or count worth showing, or the page is quiet and editorial.",
        studiedFrom: "A transcription tool's 'why our solution is better' section with five giant numerals.",
    },
    {
        id: "proof-bars",
        family: "numbered",
        name: "Proof bars",
        summary: "Three horizontal bars of different lengths, each holding a claim on the left and a big percentage on the right, with a caps headline and a link to the full report under them.",
        carrier: "number",
        interaction: "static",
        stage: "light",
        assets: "none",
        images: 0,
        items: [3, 4],
        pins: false,
        layers: ["the page", "pale track for each bar (full width)", "the bar itself in the brand colour, its length = the percentage", "claim and number inside the bar"],
        head: "Under the bars: a caps headline (3 lines) on the left, a paragraph and a 'Read the report' link on the right.",
        item: "One bar: claim in 2 lines at 14px on the left, the number at 56–64px on the right, inside the bar.",
        grid: "Bars full content width, 96px tall, 12px apart; the head row under them in two columns.",
        type: "Numbers in the body face's light weight at 64px; the headline in caps at 28px.",
        colour: "Bars in the brand colour, the track in its 10% tint; white text in the bars.",
        mobile: {
            layout: "stack",
            order: ["headline", "the bars", "paragraph", "report link"],
            items: "Bars full width; the number moves above the claim (both left-aligned) when the bar is shorter than 60%.",
            visual: "No image: the bars themselves are the visual, so their lengths must stay true to the numbers.",
            keep: ["the real lengths"],
            drop: [],
            tap: "The report link is a 44px tall row with an arrow; the bars are not links.",
            tablet: "Same as desktop; the head row under the bars stacks into one column at 768px.",
            watch: "A 64px number inside a bar that is 40% of 343px overflows it; move it above.",
        },
        motion: "Bars grow from 0 to their length (600ms, ease-out) when they enter, the numbers ease up with them from ~80% of their value (never from 0); static under reduced motion.",
        a11y: "Each bar is a figure with its number and claim as text (or a <meter> with a label); the source of the numbers is linked.",
        wireframe: ` ┌────────────────────────────────── 98% ┐
 │ felt heard in their first session      │
 └────────────────────────────────────────┘
 ┌─────────────────────────────── 88% ┐░░░
 │ better within the first few weeks  │
 └────────────────────────────────────┘░░░
 ┌──────────────────────── 71% ┐░░░░░░░░░░
 HOW 2,400 CLIENTS    Paragraph. Read the report ›`,
        bestFor: ["health-clinic", "nonprofit", "edtech", "law-consulting", "fitness-gym"],
        personality: ["trustworthy", "calm", "precise", "clean", "confident"],
        avoidWhen: "The numbers are not real and sourced; invented percentages are worse than none.",
        excludeWhen: ["no-percentages"],
        studiedFrom: "A mental-health service's outcome bars (98% / 88% / 71%) with a report link.",
    },
    {
        id: "numbered-pillars",
        family: "numbered",
        name: "Numbered pillars",
        summary: "Four tall panels side by side, each with a large serif numeral, a small ornament and the service name; the active one fills with the brand colour or a photo and the others stay paper-white.",
        carrier: "number",
        interaction: "hover",
        stage: "light",
        assets: "photo",
        images: 4,
        items: [3, 5],
        pins: false,
        layers: ["the page", "four tall panels with hairlines between them", "on the active panel: a photo duotoned in the brand colour", "numeral, ornament, name, one line"],
        head: "None inside the panels; a small label and a 2-line head above them, left-aligned.",
        item: "Numeral (01) in a high-contrast serif at 64px, a thin ornament, the name in serif at 22px (2 lines), one line at 13px.",
        grid: "Four equal columns, about 520px tall, the text centred at 55% height.",
        type: "One high-contrast serif for numerals and names; small caps label above.",
        colour: "Paper white panels; the active one in the brand colour (a deep wine, a forest green) with a duotone photo at 30%.",
        mobile: {
            layout: "stack",
            order: ["label + head", "each pillar as a full-width panel, 200px tall, the photo visible on all of them"],
            items: "Every panel shows its photo (duotone) on phones since there is no hover; numeral and name left-aligned.",
            visual: "Photos 16:9 behind the text with the duotone, so text keeps its contrast.",
            keep: ["numerals", "ornaments"],
            drop: ["the hover state"],
            tap: "If panels link, each is a 200px tall link.",
            tablet: "A 2×2 grid of pillars, each 360px tall, with every photo visible (touch tablets have no hover).",
            watch: "Four 520px pillars stacked = 2000px of mostly empty panel; shorten them.",
        },
        motion: "On hover or focus the panel fills (300ms) and the photo fades in; the neighbours narrow slightly. Static under reduced motion.",
        a11y: "Each panel is a link or an article; focus shows the same state as hover.",
        wireframe: ` WHERE WE WORK
 ┌────────┬────────┬────────┬────────┐
 │        │▓▓▓▓▓▓▓▓│        │        │
 │   01   │▓▓ 02 ▓▓│   03   │   04   │
 │  ~❦~   │▓▓~❦~▓▓▓│  ~❦~   │  ~❦~   │
 │ Private│Visiting│Referral│ Our    │
 │ clinic │patients│partners│ team   │
 └────────┴────────┴────────┴────────┘`,
        bestFor: ["law-consulting", "health-clinic", "hotel-travel", "real-estate", "architecture-studio", "jewelry"],
        personality: ["elegant", "premium", "calm", "editorial", "trustworthy"],
        avoidWhen: "The brand is playful or technical, or the items need more than one line each.",
        studiedFrom: "A dental group's four numbered serif pillars with one wine-coloured active panel.",
    },
    // ---------------- editorial-list ----------------
    {
        id: "service-index-rows",
        family: "editorial-list",
        name: "Service index rows",
        summary: "A small label and a short question as the head, then full-width rows: a number, the service name, three tags in a muted line and an arrow at the far right, each row a link.",
        carrier: "type",
        interaction: "static",
        stage: "light",
        assets: "none",
        images: 0,
        items: [3, 8],
        pins: false,
        layers: ["the page", "rows on a faint tint with the card radius (or bare rows with hairlines)", "an arrow in the accent colour"],
        head: "Small label, then a question or a 3–5 word head on the left; a 2-line note on the right of the same row.",
        item: "One row: number (01) at 15px, name at 20–24px, tags at 13px muted (3 short words), arrow ↗ at the right.",
        grid: "Rows full width, 72–88px tall; number 1/12, name 4/12, tags 5/12, arrow at the end.",
        type: "Name in the display face; tags and number in the body face, muted.",
        colour: "Neutral; the arrow and the hover fill in the accent's lightest tint.",
        mobile: {
            layout: "stack",
            order: ["label", "head", "note", "rows"],
            items: "Rows stay rows: number and arrow on the first line with the name, tags wrap onto a second line.",
            visual: "No image: the type and the hairlines carry the section; keep the row rhythm even.",
            keep: ["all rows", "tags"],
            drop: [],
            tap: "Each row is one link, at least 64px tall.",
            tablet: "Same as desktop with tags shortened to two.",
            watch: "Squeezing four columns into 343px wraps the name into 3 lines; put tags on their own line.",
        },
        motion: "On hover the row's fill slides in from the left and the arrow nudges 4px; none under reduced motion.",
        a11y: "Each row is one <a> with the full service name as its text; the arrow is decorative.",
        wireframe: ` SERVICES
 How can we help?                A note on how
                                 we work.
 ┌─────────────────────────────────────────┐
 │ 01   Websites & builds   strategy, UX ↗ │
 ├─────────────────────────────────────────┤
 │ 02   Relaunch            audit, copy  ↗ │
 ├─────────────────────────────────────────┤
 │ 03   Care plans          hosting, SEO ↗ │`,
        bestFor: ["creative-agency", "designer-portfolio", "architecture-studio", "law-consulting", "photographer-portfolio", "music-artist"],
        personality: ["minimal", "precise", "editorial", "confident", "clean"],
        avoidWhen: "The services need photos to be understood (a salon, a restaurant).",
        studiedFrom: "A German studio's service rows (01–03 with tags and arrows) and agency service indexes.",
    },
    {
        id: "photo-numbered-list",
        family: "editorial-list",
        name: "Photo beside a numbered list",
        summary: "One tall photo or cut-out of a person in motion on the left, and a numbered list of five benefits on the right, each a serif numeral, a title and two lines, on a warm paper background.",
        carrier: "photo",
        interaction: "static",
        stage: "light",
        assets: "photo",
        images: 1,
        items: [4, 6],
        pins: false,
        layers: ["warm paper background with a faint large botanical or brand motif", "the photo or cut-out (left), its edge breaking out of a soft panel", "the numbered list (right)"],
        head: "A small serif head above the list ('Why yoga, why here'), 28–32px.",
        item: "Numeral (01.) in serif at 28px beside the title in serif at 22px; two lines under it at 14px.",
        grid: "Photo 5/12 at the left, list 6/12 at the right, list items 28px apart.",
        type: "One serif for the head, numerals and titles; body in a quiet sans.",
        colour: "Paper tones (sand, cream); text in a warm dark brown; no accent needed.",
        mobile: {
            layout: "stack",
            order: ["head", "the photo, 4:5, cropped on the person", "the list"],
            items: "List full width, numeral beside the title.",
            visual: "Photo 4:5; a cut-out keeps its breakout but within the screen width.",
            keep: ["the photo", "all items"],
            drop: ["the background motif"],
            tap: "Nothing to tap unless a CTA follows (48px).",
            tablet: "The photo stays beside the list (5/12 and 7/12) and shrinks to 3:4.",
            watch: "A cut-out that breaks out to the left edge on desktop pushes past the screen on a phone; contain it.",
        },
        motion: "List items fade up 12px one after another; the photo eases in. Static under reduced motion.",
        a11y: "The list is an <ol>; the photo has alt text describing the person and the movement.",
        wireframe: `             Why yoga, why here
  ┌────────┐ 01. Less stress
  │  ╲o    │     Two lines on how.
  │   |\\   │ 02. Better flexibility
  │  /  \\  │ 03. Deeper sleep
  │ (photo)│ 04. Stronger back
  └────────┘ 05. A calmer week`,
        bestFor: ["fitness-gym", "beauty-skincare", "wedding", "coffee-cafe", "restaurant", "music-artist"],
        personality: ["calm", "warm", "elegant", "natural", "editorial"],
        avoidWhen: "There is no single strong photo of the service in use.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A yoga studio's 'why choose yoga' list beside a dancer cut-out.",
    },
    {
        id: "hairline-spec-grid",
        family: "editorial-list",
        name: "Hairline spec grid",
        summary: "A headline and a short paragraph side by side, one object or render under them on a faint grid, and six features in a 3×2 grid split only by hairlines, each with a small line icon, a title and two lines.",
        carrier: "type",
        interaction: "static",
        stage: "light",
        assets: "none",
        images: 0,
        items: [6, 9],
        pins: false,
        layers: ["the page", "a band with a faint perspective grid and one object or render (optional)", "the 3×2 grid: hairlines between cells, no boxes"],
        head: "Small label, headline left (2 lines), a 3-line paragraph and a small button on the right.",
        item: "Line icon 20px (stroke matches the type weight), title 16px semibold, two lines 14px muted.",
        grid: "Three columns, two rows; cells with 32px padding; 1px rules between cells only (no outer border).",
        type: "Headline 44px; titles and copy in the body face.",
        colour: "Neutral; icons in the text colour (not the accent); the one button in the accent. Works dark too.",
        mobile: {
            layout: "two-up",
            order: ["label", "headline", "paragraph + button", "the object (optional, small)", "the grid"],
            items: "Two columns with the title and one line; if any title wraps past two lines, one column with hairlines between.",
            visual: "The object shrinks to 200px tall or is dropped.",
            keep: ["icons", "hairlines"],
            drop: ["the perspective grid band"],
            tap: "The one button is 48px tall and full width under the paragraph.",
            tablet: "Three columns still fit at 1024px; at 768px two columns with the sixth cell spanning both.",
            watch: "Three hairline columns at 343px become 100px wide cells of wrapped text.",
        },
        motion: "None beyond a single fade-in of the grid.",
        a11y: "Icons are decorative; the grid is a list; titles are h3s.",
        wireframe: ` DESIGN SERVICES
 Design for what          Paragraph on the
 you actually sell.       studio. [ Let's talk ]
 ░░░░░░░░░░░ ◆ render ░░░░░░░░░░░░░░░░░░░
 ◎ Research first │ ◇ Brand systems │ ▢ Responsive
   two lines      │   two lines     │   two lines
 ─────────────────┼─────────────────┼──────────────
 ⧉ Workshops      │ ◷ On-time       │ ↻ Support`,
        bestFor: ["developer-tool", "saas", "creative-agency", "automotive", "architecture-studio", "law-consulting"],
        personality: ["minimal", "precise", "technical", "clean", "corporate"],
        avoidWhen: "There are only 3 features (a hairline grid of 3 is the icon-card row again), or they need images.",
        studiedFrom: "A design agency's 6-cell feature grid under a render, and a dark 6-cell hairline benefits grid.",
    },
    {
        id: "amenity-ledger",
        family: "editorial-list",
        name: "Amenity ledger",
        summary: "A big serif 'Amenities' head with one paragraph about the place, then amenities grouped in labelled columns (Wellness, Dining, Outdoors) as line-icon rows, with one photo at the side.",
        carrier: "type",
        interaction: "static",
        stage: "light",
        assets: "photo",
        images: 1,
        items: [9, 24],
        pins: false,
        layers: ["the page", "one tall photo of the place (right)", "the head and paragraph", "three or four labelled columns of amenity rows"],
        head: "A big serif head (one word or two) and a 3–4 line paragraph about what the place is like, written like a host, not a brochure.",
        item: "One row: a 20px line icon and the amenity name at 16px (optionally a short detail, '24h', 'heated', in muted).",
        grid: "Head and paragraph over 7/12; columns of amenities under them, 3–4 across; the photo 4/12 at the right, full height.",
        type: "Head in a serif at 64–80px; rows in the body face; column labels in small caps with letter-spacing.",
        colour: "Paper neutral; icons and text in the text colour; the photo carries the colour.",
        mobile: {
            layout: "accordion",
            order: ["head", "paragraph", "the photo, 4:5", "each amenity group as an accordion; the first one open"],
            items: "Groups fold into accordions (52px headers); rows inside stay 44px tall with the icon.",
            visual: "The photo goes between the paragraph and the groups, 4:5.",
            keep: ["every amenity"],
            drop: [],
            tap: "Accordion headers 52px; rows are not links.",
            tablet: "Two columns of groups, the photo above them.",
            watch: "24 amenities stacked one per row is 1100px of icons; fold the groups.",
        },
        motion: "None beyond the accordion transition (instant under reduced motion).",
        a11y: "Each group is a heading with a list; icons are decorative; accordions are <details>/<summary>.",
        wireframe: ` Amenities                         ┌──────┐
 Guests walk the mile-long          │photo │
 boardwalk at dawn and …            │      │
 WELLNESS     DINING      OUTDOORS  │      │
 ◌ Spa        ☕ Café 7–11 ⛵ Marina │      │
 ◌ Pool 28°   ◇ Rooftop   ⌂ Trails  │      │
 ◌ Gym 24h    ⧉ Room svc  ☼ Beach   └──────┘`,
        bestFor: ["hotel-travel", "real-estate", "fitness-gym", "event-conference", "restaurant", "coffee-cafe"],
        personality: ["calm", "trustworthy", "elegant", "natural", "clean"],
        avoidWhen: "There are fewer than 8 amenities; a ledger of three items looks empty.",
        studiedFrom: "A marina resort's amenities page and categorised amenity lists from hotel and villa sites.",
    },
    // ---------------- the-thing ----------------
    {
        id: "product-spec-sheet",
        family: "the-thing",
        name: "Product spec sheet",
        summary: "The product photographed big and cropped by the left edge on a dark field, and on the right a serif headline, a short paragraph and a 2×2 of specs with small caps labels, like a catalogue page.",
        carrier: "product",
        interaction: "static",
        stage: "dark",
        assets: "product",
        images: 1,
        items: [4, 6],
        pins: false,
        layers: ["a deep field (near-black, or the product's own darkest tone)", "the product cut-out or photo, very large, cropped by the left edge", "a thin vertical index on the right edge (01–04)", "the text column"],
        head: "A small label ('The dial'), then a serif headline of 2 lines in one colour, and a 3-line paragraph.",
        item: "Spec: a small caps label at 11px ('Case'), the spec at 15px ('Stainless steel, 40.5mm'), a hairline above each.",
        grid: "Product 6/12 bleeding off the left edge; text 5/12; specs in a 2×2 under the paragraph.",
        type: "Headline in a high-contrast serif at 48px; labels in small caps; specs in the body face.",
        colour: "The field takes the product's darkest tone; the small label and the index take the product's own colour (the dial green, the leather tan).",
        mobile: {
            layout: "stack",
            order: ["label", "headline", "the product, cropped to its most detailed part, 1:1", "paragraph", "specs, 2 per row"],
            items: "Specs two to a row with hairlines; long specs take the full width.",
            visual: "The product is cropped on its detail (the dial, the grain, the stitch) at 1:1, not shown whole and small.",
            keep: ["the crop", "all specs"],
            drop: ["the vertical index"],
            tap: "A 'See all specs' link under the grid as a 44px row; spec cells are not tappable.",
            tablet: "Product photo above at 16:9 cropped on its detail, text and specs below at full width.",
            watch: "A product photo bled off the left edge at 1440px is cut in half at 375px; re-crop it.",
        },
        motion: "The product drifts 24px and rotates 2° with scroll (desktop); static under reduced motion.",
        a11y: "The product photo has alt text naming the model; specs are a <dl>.",
        wireframe: ` ┌──────────────┐      THE DIAL
 │ ◜◝           │      Cut from light,
 │◟  ◉  ◞ watch │      not printed.
 │ ◟◞  (cropped)│      Paragraph, 3 lines.
 │              │      CASE ────── STRAP ──────
 │              │      Steel 40mm  Bracelet
 └──────────────┘      GLASS ───── WATER ──────`,
        bestFor: ["jewelry", "automotive", "furniture-home", "fashion-ecommerce", "coffee-cafe", "beauty-skincare"],
        personality: ["premium", "elegant", "precise", "moody", "editorial"],
        avoidWhen: "The product is software, or there is no excellent close-up photo of it.",
        studiedFrom: "A watch brand's dial section (green dial cropped by the edge, serif headline, 2×2 specs).",
    },
    {
        id: "photo-scatter-statement",
        family: "the-thing",
        name: "Statement among photos",
        summary: "One centred caps statement in the middle of the section with four captioned photos of the place set at its corners, each with a small caption under it, like a brochure spread.",
        carrier: "photo",
        interaction: "static",
        stage: "light",
        assets: "photo",
        images: 4,
        items: [4, 6],
        pins: false,
        layers: ["the page", "four landscape photos at the corners of a 1200 × 760 field, at slightly different sizes and heights", "the statement centred over the empty middle", "captions under each photo"],
        head: "The statement is the head: 3–5 words in caps at 48–56px, two lines, centred.",
        item: "Photo (3:2) with a caption in caps at 14px ('Infinity pool') and one muted line under it ('Heated, open from 7').",
        grid: "Photos at the four corners (two left, two right, staggered by 80px), the statement in the centre third.",
        type: "Statement in a wide or geometric grotesque, caps, tracked +0.02em; captions in the same face at 14px.",
        colour: "Neutral; the photos carry the colour.",
        mobile: {
            layout: "two-up",
            order: ["the statement", "photos two to a row with their captions"],
            items: "Photos 1:1 two per row, captions under each at 13px; the stagger is dropped.",
            visual: "Each photo gets a square crop on its subject.",
            keep: ["every caption"],
            drop: ["the stagger"],
            tap: "If photos link to rooms or menus, each is a link with the caption as its text.",
            tablet: "Statement on top, photos in a 2×2 grid under it.",
            watch: "Corner photos around a centred statement have no room at 375px; the statement would sit on top of a photo.",
        },
        motion: "Photos drift toward the centre by 16px as the section scrolls through (desktop); static under reduced motion.",
        a11y: "Photos have alt text; captions are real text in figcaptions.",
        wireframe: ` ┌────────┐                   OCEAN VIEW
 │ photo  │                  ┌────────┐
 └────────┘                  │ photo  │
 INFINITY POOL               └────────┘
          EVERY DETAIL,
            CONSIDERED.
 ┌────────┐                  ┌────────┐
 │ photo  │                  │ photo  │
 PRIVATE CINEMA              CHEF'S KITCHEN`,
        bestFor: ["hotel-travel", "real-estate", "restaurant", "wedding", "furniture-home"],
        personality: ["elegant", "premium", "calm", "editorial", "minimal"],
        avoidWhen: "There are not four strong photos of the place, or the features are not visual.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A villa developer's amenities spread ('every indulgence, considered') with four captioned photos.",
    },
];
export const getFeature = (id) => FEATURES.find((f) => f.id === id);
export const featureFamilyOf = (f) => FEATURE_FAMILIES.find((x) => x.id === f.family);
export const featureCount = FEATURES.length;
export const featureFamilyCount = FEATURE_FAMILIES.length;
