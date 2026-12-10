// The work catalog. A work (portfolio, selected work, projects, case studies, gallery, listings, collection, menu
// photos, before and after) section is the part of the page that shows what the business has actually made, sold,
// built or served. The AI default is a 3×2 grid of identical rounded cards with a stock photo, a title, a grey
// line of lorem and a 'View project' button, a carousel that hides five of six items, or a masonry wall that turns
// into a sideways-scrolling mess on a phone. Real sites pick the shape that fits what there is to show: a few deep
// case studies with their outcome, an index of fifty projects by year, a photographer's archive in series, a shop's
// collection with prices, homes with their facts, dishes with what they cost, before and after with the patient's
// consent, a map of where the buildings stand. Each recipe is that shape, what it needs from the client (above all:
// the real work, with the client's permission), how each item is shown, and its phone plan.
// Studied from 888 Dribbble shots (25 searches: portfolio section, work section website, case studies section,
// projects grid website, portfolio grid, gallery section website, masonry gallery, filterable portfolio, horizontal
// scroll portfolio, agency work page, architecture projects website, photography portfolio website, real estate
// listings website, property listing cards, product collection grid, restaurant menu website, before after slider,
// lookbook website, projects list website, case study cards, video portfolio grid, portfolio mobile, interior design
// portfolio website, clinic before after website, project archive website), about 150 looked at closely on
// contact sheets, about 80 ideas noted, plus the work, gallery and product-grid patterns in the layout library and
// the niche studies.
//
// Rules that hold for every recipe:
//  - Only the client's real work, real products, real listings, real dishes. Never stock photos posing as the work;
//    renders are labelled as renders; a project under NDA is shown without the client's name, or not at all.
//  - Outcomes, prices, areas and dates come from the client and are written with their unit and period.
//  - Before and after only with the person's written consent, the same light, angle and crop, no retouching, and a
//    plain note that results vary; clinics follow their regulator's rules on advertising results.
//  - Every item is one link (image and title together); nothing is only reachable by hover; no sideways page scroll.
export const WORK_PHONE_LAYOUTS = {
    "thumb-rows": "One column of 72–88px rows: a 64px thumbnail sits inside each row at the left (the hover preview becomes an inline picture), title 17px, client · year · service at 13px under it; the whole row is one link.",
    "one-col": "Full-width cards stacked one under the other: picture 4:3 or 4:5 on top, title 20px, the one-line outcome or fact under it; show four, then a 48px 'Show all 12 projects' button.",
    "two-col": "Two columns of about 165px: picture 4:5 (one ratio for all), name 15px and price or fact 14px under it; the whole card is the link and any add or save button is 44px inside it.",
    "chips-grid": "Filter chips 44px tall in one row that scrolls sideways inside itself and sticks under the site bar (or a 'Filter · 3' button that opens a bottom sheet), over a one- or two-column grid with a live count ('8 projects').",
    "snap-row": "A contained scroll-snap row: cards about 82% of the screen wide so the next one peeks, a count ('2 / 7') and 44px arrows under it; only this row moves sideways, never the page.",
    "masonry-2": "Two columns of mixed heights (one column for the widest shots), every image with a fixed aspect ratio and lazy-loaded; a tap opens a full-screen viewer that swipes, with a 44px close and the caption under the photo.",
    "compare-stack": "The comparison full width at 4:5: a draggable divider with a 44px handle backed by a range input, or Before / After toggle buttons; what was done, how long and the consent note sit under it.",
    "map-list": "The list first (rows with name, city and year); a 44px 'Map' toggle swaps in the map full width; each pin is a 44px tap area that opens a small bottom card linking to the project.",
};
/** Rules every work section follows on phones, whatever its recipe. */
export const WORK_PHONE_RULES = [
    "Hover previews become pictures you can see: an inline thumbnail in each row or the image on top of the card; nothing on a phone depends on hover.",
    "Filters become one row of 44px chips that scrolls sideways inside itself (sticky under the site bar) or a 'Filter' button that opens a bottom sheet with Apply; the count of items shown updates as they filter.",
    "Masonry and bento grids drop to two columns, or one for wide shots; a four-column wall at 375px turns the work into stamps.",
    "No sideways page scroll, ever: a horizontal strip becomes a contained scroll-snap row with the next card peeking, a count and 44px arrows; the page width stays the screen width.",
    "Every image has width and height (or aspect-ratio) set so nothing jumps, srcset sized for 375px and 2x screens, and loading=\"lazy\" for everything below the first screen.",
    "The whole card (picture and title together) is one link at least 44px tall; extra actions (add to bag, save, play) are 44px buttons inside it that don't swallow the card's link.",
    "Long collections show 6 to 8 items and a 48px 'Show all 24' button (or real pagination); never an endless scroll that hides the footer and the contact details.",
    "Video tiles show a poster frame; they play on tap with sound off, playsinline, and never autoplay a large file on a phone connection; captions or a written summary go with any film that talks.",
    "Full-screen viewers swipe between items, show '3 / 12', close with a 44px button and the back gesture, and return focus to the item opened.",
];
/** Rules every work section keeps: real work, real figures, consent, accessible items. */
export const WORK_HONESTY_RULES = [
    "Only the client's real work, products, listings or dishes, photographed as they are. Never stock photos posing as the work; 3D renders and mock-ups are labelled as such; a project under NDA goes in without the client's name, or not at all.",
    "Outcomes are the client's own figures with their unit, period and source ('+38% online orders in six months, Shopify data'); a case with no measured outcome says what was made, not an invented percentage.",
    "Client names and logos only with permission, and each logo links to that client's real case; a logo wall of brands you never worked for is a lie the visitor can check.",
    "Before and after only with the person's written consent on file, the same light, angle, distance and crop for both, no retouching of either, the treatment and time between them, and a plain 'Results vary from person to person'; clinics follow their regulator's rules on advertising results and never show a face the patient hasn't agreed to.",
    "Prices, areas, sizes and availability are real and current, with currency and unit (PKR 4.2 crore, 10 marla, 1,850 sq ft, 'Sold' and 'Under offer' shown as such); a listing that is gone is marked, not left as bait.",
    "Dishes are the restaurant's own plates shot in its own light, with the real price; never a stock biryani standing in for theirs.",
    "Every item is one link or button with alt text that says what is in the picture (project, place, dish, product), not 'image'; filters, sliders and viewers work with the keyboard and screen readers.",
];
export const WORK_FAMILIES = [
    { id: "index", name: "The index", idea: "When there is a lot of work and the names carry it: a ruled index whose rows show a preview, an archive table by year, client and service, or a wall of client logos that each open a case." },
    { id: "cases", name: "Few cases, told big", idea: "When there are three to six projects worth reading: big cards that lead with the outcome, a stack of full-screen projects, or one featured case with the rest as a short list." },
    { id: "grids", name: "Grids to browse", idea: "When the visitor wants to look and sort: a grid filtered by category, a masonry wall of photographs, a bento of mixed sizes, or a photographer's series behind their covers." },
    { id: "sideways", name: "Sideways, contained", idea: "When the work reads as a sequence: a horizontal strip that pins on desktop and becomes a contained swipe row on phones, one large image with a filmstrip, or a grid of short films." },
    { id: "listings", name: "Things to buy or rent", idea: "When each item has a price: homes and cars with their facts and status, a shop's collection with tabs and quick add, or a lookbook where each look shops its pieces." },
    { id: "proof", name: "Before and after", idea: "When the change is the work: a comparison slider, pairs of results with the treatment and the consent note, or a build told in stages from site to handover." },
    { id: "table", name: "On the table", idea: "For restaurants and cafés: the dishes themselves, photographed in the house light with their price, as a gallery by course or a few signature plates told large." },
    { id: "place", name: "Where and how it was built", idea: "For architects, builders and charities: a map of the projects with the list beside it, or one project at a time as a photo, a drawing and its facts." },
];
export const WORK_RECIPES = [
    // ---------------- index ----------------
    {
        id: "index-hover-preview",
        family: "index",
        name: "Index rows with a preview",
        summary: "A ruled list of projects in large type, with client, service and year in columns; moving to a row (mouse or keyboard focus) shows that project's picture in a frame beside the list, and the row opens the case.",
        show: "list",
        interaction: "preview",
        stage: "light",
        kinds: ["cases", "photos", "videos"],
        needs: ["items", "photos", "years"],
        images: 8,
        holds: [6, 30],
        layers: ["the page", "a framed preview slot that follows the pointer or sits fixed at the right", "the ruled rows of project names", "client, service and year columns on each row"],
        head: "A small label ('Selected work, 2016–2025') and the count; the project names are the display type, so the title stays small or is left out.",
        item: "Row 88–104px: project name at 44–56px in the display face, client and service at 14px, year at the right in tabular figures; the preview is one 4:3 picture, 420px wide, with no text on it.",
        grid: "Rows full width with hairline rules; columns: name 6, client 2, service 2, year 2; the preview slot floats near the pointer (clamped inside the section) or sits fixed in the right third.",
        type: "Names in the display face 44–56px, tight tracking; meta in mono or the body face 13–14px caps; years with tabular figures.",
        colour: "Paper ground, names in ink; non-active rows dim to 35% while one is active; the preview is the only colour on the section.",
        honesty: "Each row is a real project with its real client (or 'Private client' under NDA) and the year it shipped; no row without a case or at least a picture behind it.",
        mobile: {
            layout: "thumb-rows",
            order: ["label and count", "rows with a 64px thumbnail inside each", "'See the full index' button after 10 rows"],
            items: "Name 20px, client · year at 13px under it; the thumbnail at the left of each row.",
            visual: "A 64px 4:3 thumbnail per row; the floating preview is gone.",
            keep: ["the big project names", "the year on every row"],
            drop: ["the floating preview", "the service column (it joins the client line)"],
            tap: "Each row is one 72px+ link; the 'full index' button is 48px.",
            tablet: "Rows full width with an 88px thumbnail at the right of each.",
            watch: "A hover-only preview shows nothing on a phone, so the list looks like plain text; the picture must move into the row.",
        },
        motion: "The preview fades and scales from 96% to 100% in 220ms and trails the pointer with a light lerp; the row's name shifts 12px right; all off with reduced motion (the preview then appears fixed and still).",
        a11y: "Rows are links named by the project; the preview also appears on :focus-visible and is aria-hidden (each row carries its own name and an alt-texted image on the case page); nothing is only in the preview.",
        wireframe: `SELECTED WORK, 2016–2025                                   (24)
──────────────────────────────────────────────────────────────────
Haveli Courtyard House     Private client   Residential   2024
──────────────────────────────────────────────────────────────────
Gulberg Library  ◀ focus   Library board    Civic         2023   ┌──────┐
──────────────────────────────────────────────────────────────────│ pic  │
Ravi Riverfront Pavilion   Parks dept.      Landscape     2022   └──────┘`,
        bestFor: ["architecture-studio", "creative-agency", "designer-portfolio", "photographer-portfolio"],
        personality: ["editorial", "minimal", "confident", "modern", "bold"],
        avoidWhen: "Fewer than six projects, or the visitor has to see the pictures to choose (a shop, a menu); then use cards or a grid.",
        studiedFrom: "Studio and agency index pages where a large name list drives a floating image preview; translated here to focus as well as hover, and to thumbnails inside the rows on phones.",
    },
    {
        id: "archive-table",
        family: "index",
        name: "Archive table by year, client and service",
        summary: "Every project in one sortable table (year, project, client, service, place), with a small thumbnail per row and a few rows starred as full cases; the honest shape for a firm with decades of work.",
        show: "list",
        interaction: "filter",
        stage: "light",
        kinds: ["cases", "photos"],
        needs: ["items", "years", "many"],
        images: 0,
        holds: [15, 300],
        layers: ["the page", "a sticky table header with sort buttons", "rows with an optional 48px thumbnail", "a star or 'Case' tag on the rows that open a full case"],
        head: "A title that says the size ('Every project since 2004 · 186'), a search field and the sort and filter controls on one line.",
        item: "Row 56px: year, thumbnail (optional), project name 17px, client, service, city; starred rows link to a case, the rest expand in place to two lines and a picture.",
        grid: "A real table, full width: year 1, thumb 1, project 4, client 2, service 2, city 2; sticky header; 25 rows then 'Show more'.",
        type: "Body face 15–17px; header in 12px mono caps; years and counts in tabular figures.",
        colour: "Quiet: ink on paper, zebra stripes off, hairline rules; the accent only on the star and the active sort.",
        honesty: "The table is complete or says what it leaves out ('Selected, 186 of about 240'); client names only where the client agreed, otherwise the sector ('Textile mill, Faisalabad').",
        mobile: {
            layout: "chips-grid",
            order: ["title and count", "search field and a 'Sort · Filter' button", "rows as two-line cards", "'Show more' after 20"],
            items: "Each row becomes a two-line item: project 17px, then year · client · service at 13px; starred ones carry a 'Case' tag.",
            visual: "No picture by default; starred cases show a 56px thumbnail at the left.",
            keep: ["the year on every row", "the complete count"],
            drop: ["the table columns (they fold into the second line)", "the inline expand (a starred row opens its case page)"],
            tap: "Rows are 56px+ links; search field 48px tall; sort and filter open a bottom sheet with 44px options.",
            tablet: "The table keeps year, project, client and service; city drops into the expand.",
            watch: "A six-column table at 375px scrolls sideways; fold it into two-line rows.",
        },
        motion: "Sorting re-orders rows with a 160ms fade; the expand opens with a height transition; nothing moves with reduced motion.",
        a11y: "A real <table> with <th scope=\"col\"> and sort buttons carrying aria-sort; search is a labelled input with a live result count; expanding rows use buttons with aria-expanded.",
        wireframe: `EVERY PROJECT SINCE 2004 · 186          [ Search projects… ]  Sort: Year ▾
YEAR  ·  PROJECT                         CLIENT          SERVICE      CITY
2025  ▣  Gulberg Library        ★ Case   Library board   Civic        Lahore
2024     Textile mill offices            Private client  Workplace    Faisalabad
2024  ▣  DHA Phase 6 villa               Private client  Residential  Lahore
2023     Clifton school extension        The Learning Trust  Education Karachi`,
        bestFor: ["architecture-studio", "law-consulting", "designer-portfolio", "developer-tool", "creative-agency"],
        personality: ["precise", "minimal", "trustworthy", "calm", "clear"],
        avoidWhen: "Fewer than fifteen items, or a visual audience that chooses by the picture; a table hides the best work.",
        studiedFrom: "Architecture and design archives set as plain tables (year, client, typology) with a few starred cases; law firms' lists of notable matters.",
    },
    {
        id: "logo-wall-cases",
        family: "index",
        name: "Client logos that open their cases",
        summary: "A grid of client logos where each tile is a link: focus or hover turns the tile over to the result and 'Read the case', and logos without a case are visibly plain, so the wall never claims more than it can show.",
        show: "logos",
        interaction: "open",
        stage: "light",
        kinds: ["cases"],
        needs: ["items", "clients", "outcomes"],
        images: 0,
        holds: [6, 24],
        layers: ["the page", "a ruled grid of logo tiles", "the logos in one colour", "the result and link shown on a tile when it is focused"],
        head: "'Teams that run on Ledgerly' with a count of written cases ('9 written up') so the visitor knows which logos open.",
        item: "Tile 1:1 or 3:2 with the logo at 40% of its width in one ink; the case tiles show a small arrow at rest and, on focus or hover, the one result line ('Month-end close from 9 days to 2') with 'Read the case'.",
        grid: "Four or six columns of tiles sharing hairline borders; case tiles first; plain logos after them.",
        type: "Result line in the display face 20–24px; labels 12px mono caps.",
        colour: "Logos in ink at 80% on paper; a case tile fills with the brand tint on focus; no logo in its own colours.",
        honesty: "Only clients who agreed to be named; every tile that looks clickable has a real case; the result is the client's own figure with period.",
        mobile: {
            layout: "two-col",
            order: ["title and count", "case tiles two across with their result always visible", "plain logos as a 3-across small grid"],
            items: "Case tiles show logo, result line (15px) and an arrow at rest; nothing waits for hover.",
            visual: "Logos 40% of the tile width, one ink.",
            keep: ["the result on each case tile", "the split between case and plain logos"],
            drop: ["the turn-over effect"],
            tap: "Case tiles are 44px+ links (the whole tile); plain logos are not links.",
            tablet: "Three across; results visible at rest.",
            watch: "A result that only shows on hover is invisible on a phone; show it at rest.",
        },
        motion: "On focus or hover the logo lifts out and the result slides in (200ms); with reduced motion the result is simply shown.",
        a11y: "Case tiles are links named '<Client>: <result>. Read the case'; plain logos are images with the client name as alt and no link; the hover state is also the focus state.",
        wireframe: `TEAMS THAT RUN ON LEDGERLY · 9 WRITTEN UP
┌─────────────┬─────────────┬─────────────┬─────────────┐
│ NOORI TEX ↗ │ Month-end   │ DAWAKHANA ↗ │   [logo]    │
│             │ close 9→2   │             │   (no case) │
│             │ Read case → │             │             │
└─────────────┴─────────────┴─────────────┴─────────────┘`,
        bestFor: ["saas", "fintech", "ai-product", "developer-tool", "creative-agency"],
        personality: ["confident", "precise", "clear", "modern", "trustworthy"],
        avoidWhen: "No written cases yet, or no permission to show logos; then show what was made instead of who it was for.",
        studiedFrom: "B2B customer pages where each logo tile flips to a stat and links to its story; agency client walls separating cases from plain logos.",
    },
    // ---------------- cases ----------------
    {
        id: "outcome-cards",
        family: "cases",
        name: "Big cards that lead with the outcome",
        summary: "Two large project cards per row, each a full-bleed picture with the client, what was made and one measured outcome set large under it, so the visitor reads the result before the adjectives.",
        show: "cards",
        interaction: "open",
        stage: "light",
        kinds: ["cases"],
        needs: ["items", "photos", "outcomes"],
        images: 4,
        holds: [2, 6],
        layers: ["the page", "two wide cards per row, offset by 80px", "the picture filling each card", "client · service caption", "the outcome figure and its line"],
        head: "A title that names the kind of result ('Brands we grew, and by how much') with a link to all work at the right.",
        item: "Card: picture 4:3 (or 16:10) with 12px radius; under it client and service in 13px caps, the project name at 24px, and the outcome as a figure at 48px with its unit, period and source in 13px.",
        grid: "Two columns, 7 + 5 or 6 + 6 with the second card dropped 80px; 48px gutter; 3 or 4 cards in all, then 'All 18 projects →'.",
        type: "Outcome figure in the display face 48–64px with tabular figures; names 24px; captions 13px caps.",
        colour: "Pictures carry the colour; the outcome figure in the accent or in ink; paper ground.",
        honesty: "The outcome is the client's own figure with unit, period and source; a project with no measured result shows what was delivered ('Identity, packaging, 42 SKUs') in the same slot, never an invented percentage.",
        mobile: {
            layout: "one-col",
            order: ["title", "cards one under another: picture, client, name, outcome", "'All projects' button"],
            items: "Picture full width 4:3; outcome figure 36px with its source line under it.",
            visual: "4:3 pictures, full width.",
            keep: ["the outcome on every card", "the source line"],
            drop: ["the offset between cards"],
            tap: "The whole card is one link, 44px+; 'All projects' is a 48px button.",
            tablet: "Two columns without the offset.",
            watch: "Outcome text laid over the picture becomes unreadable at 375px; keep it under the picture.",
        },
        motion: "Pictures scale from 1.04 to 1 as they enter; the figure counts only if it is a whole number and finishes in under a second; nothing with reduced motion.",
        a11y: "Each card is one link named by the project and outcome; the picture's alt says what is shown ('Packaging for Noori Textiles on a shelf'); the figure is real text.",
        wireframe: `BRANDS WE GREW, AND BY HOW MUCH                     All 18 projects →
┌────────────────────────────┐  
│                            │   ┌──────────────────────┐
│         picture            │   │       picture        │
└────────────────────────────┘   │                      │
NOORI TEXTILES · IDENTITY, WEB    └──────────────────────┘
+38% online orders                BAKERI · PACKAGING
in six months · Shopify data      42 SKUs, one system`,
        bestFor: ["creative-agency", "designer-portfolio", "saas", "fintech", "ai-product", "nonprofit", "edtech"],
        personality: ["confident", "clear", "bold", "modern", "honest"],
        avoidWhen: "No measured outcomes and nothing to say about the delivery beyond pictures; then a grid or index lets the work speak.",
        studiedFrom: "Agency case cards with the result as a large figure under the image, offset two-column layouts, 'impact' cards on studio sites.",
    },
    {
        id: "fullbleed-stack",
        family: "cases",
        name: "Full-screen projects that stack",
        summary: "Each project fills the screen and sticks while the next one slides over it, with the name lower-left, the counter lower-right and one link; four or five projects told one at a time.",
        show: "cards",
        interaction: "open",
        stage: "photo",
        kinds: ["cases", "photos", "listings"],
        needs: ["items", "photos"],
        images: 5,
        holds: [3, 6],
        layers: ["the page", "one 100svh panel per project, position: sticky; top: 0", "the full-bleed picture or muted loop", "a bottom gradient for legibility", "name, client, year and counter"],
        head: "No separate head: the first panel's label reads 'Selected work 01 / 05'.",
        item: "Panel: picture full bleed; name at 8vw lower-left in white over a 30% gradient; client and year at 14px; '01 / 05' lower-right; 'View project' as a 48px pill.",
        grid: "Full width; each panel 100svh; the next overlaps the previous as it scrolls up; 4–5 panels, then the index link.",
        type: "Names in the display face at 7–9vw, white; small text 14px.",
        colour: "The photographs; white type on a dark gradient at the bottom only.",
        honesty: "Real projects in their real photographs; a render is labelled 'Render' in the caption; never a stock skyline standing in for the building.",
        mobile: {
            layout: "one-col",
            order: ["each project as an 80svh card stacked, no sticky", "name and counter on the picture's lower edge", "index link"],
            items: "Name 30px over the gradient, client · year 13px, the counter at the right.",
            visual: "Picture cropped 4:5 for phones (its own crop, not the desktop one squeezed).",
            keep: ["one project per screen", "the counter"],
            drop: ["the sticky overlap (plain scroll on phones)"],
            tap: "Each card is one link; the pill is 48px.",
            tablet: "Panels at 80svh, still sticky.",
            watch: "Sticky full-height panels with a fixed address bar jump on phones; use svh units and drop the stick below 768px.",
        },
        motion: "Panels stick and the next slides over; the picture scales 1.06 → 1 as its panel arrives; with reduced motion they scroll as plain blocks.",
        a11y: "Each panel is an <article> with its name as heading and one link; alt text describes the project; the counter is text ('Project 1 of 5').",
        wireframe: `┌────────────────────────────────────────────────────────┐
│                                                        │
│                full-bleed project photo                │
│                                                        │
│ Gulberg Library                                01 / 05 │
│ Library board · 2023    [View project]                 │
└────────────────────────────────────────────────────────┘
  ↑ next project slides over this one`,
        bestFor: ["architecture-studio", "creative-agency", "real-estate", "photographer-portfolio", "hotel-travel"],
        personality: ["cinematic", "dramatic", "bold", "premium", "immersive"],
        avoidWhen: "More than six projects, or pictures that don't hold a full screen; the visitor scrolls forever.",
        studiedFrom: "Studio home pages stacking full-screen projects with sticky overlap, name lower-left and counter lower-right.",
    },
    {
        id: "feature-plus-list",
        family: "cases",
        name: "One featured case, the rest as a list",
        summary: "The newest or strongest project gets a large picture with its story in three lines; beside or under it, the next five projects as a compact list with thumbnails, so one is read and the others are found.",
        show: "cards",
        interaction: "open",
        stage: "light",
        kinds: ["cases", "videos"],
        needs: ["items", "photos"],
        images: 4,
        holds: [4, 10],
        layers: ["the page", "the featured picture, 7 columns", "its label, title and three-line story", "the list of other projects with 72px thumbnails"],
        head: "'Latest work' as a label; the featured project's name is the title.",
        item: "Featured: picture 3:2, tag ('New · 2025'), title 36px, a three-line story (problem, what was made, result), link. List rows: 72px thumbnail, name 17px, client · year 13px.",
        grid: "Featured in 7 columns; the list in 5 at the right, aligned to the picture's top; list rows 88px with hairlines.",
        type: "Featured title 36px display; story 17px body; list names 17px semibold.",
        colour: "Paper ground; a soft tint panel behind the list; one accent on the tag.",
        honesty: "The story says what really happened, in the client's terms; the 'New' tag only for work from the last year.",
        mobile: {
            layout: "one-col",
            order: ["featured picture", "tag, title and story", "the list rows with thumbnails"],
            items: "List rows keep their 64px thumbnail; featured story stays three lines.",
            visual: "Featured 4:3 full width; thumbnails 64px.",
            keep: ["the featured story", "thumbnails in the list"],
            drop: ["the side-by-side split"],
            tap: "Featured is one link; list rows are 72px links.",
            tablet: "Featured on top, the list two columns under it.",
            watch: "A five-column list beside the picture becomes a ribbon of text at 375px; it moves under.",
        },
        motion: "List thumbnails fade in with a 40ms stagger; nothing else moves.",
        a11y: "Featured is an <article> with heading and link; the list is a <ul> of links with alt-texted thumbnails.",
        wireframe: `LATEST WORK
┌──────────────────────────────┐   ┌──┐ Bakeri packaging       2025
│                              │   └──┘ Bakeri · Packaging
│        featured picture      │   ┌──┐ Ravi FM rebrand        2024
└──────────────────────────────┘   └──┘ Ravi FM · Identity
NEW · 2025                          ┌──┐ Daftar app            2024
Noori Textiles goes online          └──┘ Daftar · Product
Three lines: problem, what we made, result.  Read the case →`,
        bestFor: ["creative-agency", "designer-portfolio", "saas", "ai-product", "developer-tool", "music-artist", "law-consulting"],
        personality: ["clear", "editorial", "calm", "modern", "friendly"],
        avoidWhen: "Every project matters equally to the buyer (a shop, listings); featuring one hides the rest.",
        studiedFrom: "Portfolio and customer-story sections with one large featured case and a side list of recent work with thumbnails.",
    },
    // ---------------- grids ----------------
    {
        id: "filter-grid",
        family: "grids",
        name: "Grid filtered by category",
        summary: "A grid of projects in one ratio under a row of category filters with counts ('Residential 14 · Commercial 9 · Interiors 11'); filtering narrows the grid in place and the count says how many are shown.",
        show: "grid",
        interaction: "filter",
        stage: "light",
        kinds: ["cases", "photos", "products"],
        needs: ["items", "photos", "categories"],
        images: 9,
        holds: [9, 60],
        layers: ["the page", "the filter row with counts", "the grid of tiles in one ratio", "name and category under each tile"],
        head: "Title and the filter row on the same line or right under it; the live count at the right ('34 projects').",
        item: "Tile 4:3 (one ratio for all), name 17px, category · year 13px under it; the whole tile is a link.",
        grid: "Three columns with 24px gutters (four for small products); 9 or 12 tiles, then 'Show more'.",
        type: "Names 17px semibold; filters 14px with counts in mono.",
        colour: "Neutral ground so the work sets the colour; the active filter in ink, others outlined.",
        honesty: "Categories are the ones the client really works in, each with at least three items; empty or one-item filters are removed rather than padded.",
        mobile: {
            layout: "chips-grid",
            order: ["title and count", "the filters as a sticky 44px chip row that scrolls inside itself", "the grid one column (two for products)", "'Show more'"],
            items: "Tile picture 4:3 full width (or 4:5 at two across); name and category under it.",
            visual: "One ratio for every tile.",
            keep: ["the counts on the filters", "the live count"],
            drop: ["the third column"],
            tap: "Chips 44px tall; tiles are links; 'Show more' 48px.",
            tablet: "Two columns; chips wrap to two lines if they fit, else scroll.",
            watch: "A filter row that wraps to four lines at 375px pushes the work off the first screen; make it one scrolling row or a sheet.",
        },
        motion: "Tiles that leave fade out and the rest slide to their new places (FLIP, 240ms); instant with reduced motion.",
        a11y: "Filters are buttons with aria-pressed (one group labelled 'Filter projects'); the count is an aria-live region; tiles are links with alt text.",
        wireframe: `PROJECTS                                              34 shown
(All 34) (Residential 14) (Commercial 9) (Interiors 11)
┌──────┐ ┌──────┐ ┌──────┐
│      │ │      │ │      │
└──────┘ └──────┘ └──────┘
DHA villa  Gulberg office  Model Town flat
Res · 2024 Com · 2023      Int · 2024`,
        bestFor: ["architecture-studio", "creative-agency", "fashion-ecommerce", "kids-toys", "edtech", "developer-tool", "furniture-home"],
        personality: ["clear", "modern", "practical", "friendly", "calm"],
        avoidWhen: "Fewer than nine items or one category; filters with nothing to filter are clutter.",
        studiedFrom: "Portfolio grids with category tabs and counts; filterable project galleries for architects and interior designers; shop category chips.",
    },
    {
        id: "masonry-gallery",
        family: "grids",
        name: "Masonry wall of photographs",
        summary: "Photographs at their own ratios in three or four columns, close-packed with thin gutters; any photo opens full screen with its caption, and the wall shows a set number with 'More photographs'.",
        show: "grid",
        interaction: "open",
        stage: "light",
        kinds: ["photos", "dishes"],
        needs: ["items", "photos"],
        images: 12,
        holds: [8, 40],
        layers: ["the page", "the masonry columns", "the photographs at their real ratios", "a full-screen viewer over everything when one is opened"],
        head: "A quiet head: 'Weddings, 2024' or 'The space' with the count; the photos are the section.",
        item: "Photo at its own ratio (3:2, 2:3, 4:5, 1:1), 4–8px gutters, no caption on the wall; the viewer shows the caption (place, date, names only with permission).",
        grid: "Four columns at 1440 (three for portraits-heavy sets); CSS columns or a grid with spans; 16–24 photos, then 'More photographs'.",
        type: "Almost none: a small serif title, captions 14px in the viewer.",
        colour: "White or near-black ground matching the photographer's grade; no frames, no shadows.",
        honesty: "Only the photographer's or the place's own photographs, unfiltered beyond their real grade; couples, guests and patients appear only with permission.",
        mobile: {
            layout: "masonry-2",
            order: ["title and count", "two masonry columns of 10 photos", "'More photographs'"],
            items: "Photos at their ratios in two columns; a tap opens the viewer.",
            visual: "Two columns about 170px wide; landscapes may span both.",
            keep: ["the real ratios", "thin gutters"],
            drop: ["the third and fourth columns"],
            tap: "Every photo is a button that opens the viewer; viewer close is 44px; 'More' is 48px.",
            tablet: "Three columns.",
            watch: "Four columns at 375px turn photographs into confetti; two columns, and no layout shift as photos load (set their ratios).",
        },
        motion: "Photos fade in as they load (no slide); the viewer opens with a 200ms zoom from the tile; instant with reduced motion.",
        a11y: "Each photo is a <button> (or link) with alt text describing the moment; the viewer is a <dialog> with arrow keys, Esc and a visible close, and returns focus to the photo.",
        wireframe: `WEDDINGS, 2024 · 64 PHOTOGRAPHS
┌────┐┌──────────┐┌────┐┌────┐
│    ││          ││    ││    │
│    │└──────────┘│    │└────┘
└────┘┌────┐┌────┐└────┘┌────┐
┌────┐│    ││    │┌────┐│    │
└────┘└────┘└────┘└────┘└────┘      [More photographs]`,
        bestFor: ["photographer-portfolio", "wedding", "event-conference", "hotel-travel", "restaurant", "fitness-gym"],
        personality: ["artistic", "calm", "elegant", "editorial", "warm"],
        avoidWhen: "Items that need names and prices (products, listings); a wall hides what they are.",
        studiedFrom: "Photographer and wedding galleries packed as masonry with thin gutters and a full-screen viewer; venue and hotel photo walls.",
    },
    {
        id: "bento-mixed",
        family: "grids",
        name: "Bento of mixed sizes",
        summary: "Six to eight projects in a grid of deliberately different tile sizes (one large, two tall, the rest small), each tile cropped to its slot, so a small body of work looks edited rather than sparse.",
        show: "grid",
        interaction: "open",
        stage: "light",
        kinds: ["cases", "photos", "products"],
        needs: ["items", "photos"],
        images: 7,
        holds: [5, 9],
        layers: ["the page", "a 12-column grid with spanning tiles", "a picture per tile", "a small label chip on each tile's corner"],
        head: "A short title and a one-line intro at the top-left, sitting inside the grid as one of its cells.",
        item: "Tile with 12–16px radius, picture filling it; a white label chip at the bottom-left with the name and year at 13px.",
        grid: "12 columns, 3 rows: a 6×2 lead tile, two 3×2 tiles, three 4×1 tiles (or similar); 16px gaps; every tile a link.",
        type: "Title 40px display; chips 13px semibold.",
        colour: "Pictures carry it; chips white on every tile.",
        honesty: "Crops never cut the thing that was made (the building's roofline, the product's label); each tile is a real project, not filler.",
        mobile: {
            layout: "two-col",
            order: ["title and intro", "lead tile full width", "the rest two across", "link to all work"],
            items: "Each tile keeps its chip; the lead tile 4:3 full width, the rest 1:1.",
            visual: "Lead 4:3; the rest square, about 165px.",
            keep: ["one lead tile larger than the rest"],
            drop: ["the tall and wide spans (square tiles two across)"],
            tap: "Every tile is one link at least 165px square; the chip is inside the link, not a second target.",
            tablet: "Six columns: lead tile 6×2, the rest 3×1.",
            watch: "Spans copied to 375px make slivers 40px wide; reset to a lead tile plus two across.",
        },
        motion: "Tiles reveal with a clip from the bottom in a 50ms stagger; the picture scales to 1.03 on hover and focus; none with reduced motion.",
        a11y: "Tiles are links named by the project; the chip text is the link text; alt text on the picture describes it.",
        wireframe: `┌─────────────────┬────────┬────────┐
│ Selected work   │        │        │
│ Eight projects  │  tall  │  tall  │
├─────────────────┤        │        │
│   lead tile     ├────────┴────────┤
│                 │  wide           │
├──────┬──────┬───┴──┬──────────────┤
│small │small │small │ [Daftar 2024]│`,
        bestFor: ["designer-portfolio", "creative-agency", "architecture-studio", "furniture-home", "ai-product"],
        personality: ["modern", "playful", "confident", "bold", "friendly"],
        avoidWhen: "More than nine items, or items that need equal weight (a shop); the bento implies a ranking.",
        studiedFrom: "Bento-style portfolio grids with one lead tile and mixed spans, label chips on the corners.",
    },
    {
        id: "series-covers",
        family: "grids",
        name: "Series behind their covers",
        summary: "Each series (a wedding, a trip, an album, a collection) is one cover with its title, place, date and photo count; opening it shows the whole series, so the archive reads as stories rather than a pile of photos.",
        show: "grid",
        interaction: "open",
        stage: "dark",
        kinds: ["photos", "videos", "products"],
        needs: ["items", "photos", "series"],
        images: 6,
        holds: [4, 24],
        layers: ["the page", "a grid of covers", "the cover photograph", "the title, place, date and count under it", "a peek of the next two photos on focus"],
        head: "'Stories' or 'Series' with the number of series and of photographs in all.",
        item: "Cover 4:5, title in a serif 24px, place · month year and '48 photographs' at 13px under it; on focus or hover two more photos fan out behind the cover.",
        grid: "Three columns with 32px gutters and 56px between rows; 6 covers, then the archive link.",
        type: "Serif titles 24px; mono meta 12px.",
        colour: "Near-black ground for photographers' work (or warm paper for weddings); no frames.",
        honesty: "Each series is one real event or project, named as the client agreed ('Mehndi, Lahore, March 2024' or the couple's first names with their consent).",
        mobile: {
            layout: "one-col",
            order: ["title and counts", "covers full width one under another", "archive link"],
            items: "Cover 4:5 full width; title 22px; meta under it.",
            visual: "4:5 covers, full width.",
            keep: ["the photo count", "place and date"],
            drop: ["the fan-out peek"],
            tap: "Each cover is one link; the archive link 48px.",
            tablet: "Two columns.",
            watch: "Three 4:5 covers across at 375px are 110px wide; one per row.",
        },
        motion: "On focus or hover two photos fan out 6° behind the cover (200ms); none with reduced motion.",
        a11y: "Covers are links named by the series and count; the fanned photos are decorative (aria-hidden).",
        wireframe: `STORIES · 18 SERIES · 1,240 PHOTOGRAPHS
┌──────┐      ┌──────┐      ┌──────┐
│cover │      │cover │      │cover │
│      │      │      │      │      │
└──────┘      └──────┘      └──────┘
Mehndi at Haveli  Hunza in October  Sana & Ali, Nikah
Lahore · Mar 2024 Hunza · Oct 2023  Karachi · Dec 2024
48 photographs    36 photographs    52 photographs`,
        bestFor: ["photographer-portfolio", "wedding", "music-artist", "hotel-travel", "fashion-ecommerce"],
        personality: ["editorial", "artistic", "warm", "elegant", "calm"],
        avoidWhen: "Single images with no series behind them; covers that open one photo frustrate.",
        studiedFrom: "Photographer archives organised as stories with cover, place, date and count; album and discography grids.",
    },
    // ---------------- sideways ----------------
    {
        id: "horizontal-strip",
        family: "sideways",
        name: "Horizontal strip, pinned on desktop",
        summary: "The section pins while vertical scrolling moves a strip of project cards sideways, with a progress bar and counter; on phones it becomes a contained swipe row, so the page itself never scrolls sideways.",
        show: "strip",
        interaction: "swipe",
        stage: "dark",
        kinds: ["cases", "photos", "listings", "products"],
        needs: ["items", "photos"],
        images: 7,
        holds: [4, 10],
        layers: ["the page", "a pinned viewport the height of the screen", "the strip of cards translating sideways", "the head fixed at the left", "a progress bar and '03 / 07' counter"],
        head: "Title and a one-line intro pinned at the left of the first screen; the cards slide in from the right.",
        item: "Card 520 × 640px: picture 4:5, name 22px and one fact under it (year, outcome, price).",
        grid: "Pinned for (cards × 60vh) of scroll; cards 520px wide with 32px gaps; the head occupies the first 420px.",
        type: "Title 56px display; card names 22px.",
        colour: "A dark band so the pictures glow; progress bar in the accent.",
        honesty: "Each card is a real project; the strip ends with a link to everything, never loops to fake abundance.",
        mobile: {
            layout: "snap-row",
            order: ["title and intro", "the cards as a contained scroll-snap row", "count and 44px arrows", "link to all"],
            items: "Cards 82% wide with the next one peeking; picture 4:5; name and fact under it.",
            visual: "4:5 pictures at about 300px wide.",
            keep: ["the counter", "one fact per card"],
            drop: ["the pin and the scroll-driven movement"],
            tap: "Arrows 44px; each card a link; the row scrolls with a finger and with the arrows.",
            tablet: "A contained snap row with two cards visible.",
            watch: "Copying the pinned translate to phones makes the page scroll sideways or hijacks the thumb; use overflow-x: auto with scroll-snap inside the section only.",
        },
        motion: "On desktop the strip moves with scroll (pin + translateX, scrubbed), with the progress bar following; with reduced motion the section is a plain contained row with arrows.",
        a11y: "The strip is a list of links; arrow buttons are labelled 'Previous project' and 'Next project'; the pinned section stays reachable by keyboard (Tab moves through the cards and scrolls them into view).",
        wireframe: `┌──────────────────────────────────────────────────────────────┐
│ Homes we       ┌────────┐ ┌────────┐ ┌────────┐ ┌──── →       │
│ handed over    │        │ │        │ │        │ │             │
│ in 2024        │  card  │ │  card  │ │  card  │ │             │
│                └────────┘ └────────┘ └────────┘ └────         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━────────────────────────  03 / 07│
└──────────────────────────────────────────────────────────────┘`,
        bestFor: ["creative-agency", "real-estate", "designer-portfolio", "hotel-travel", "music-artist", "event-conference", "photographer-portfolio"],
        personality: ["cinematic", "bold", "immersive", "modern", "dramatic"],
        avoidWhen: "The visitor needs to compare items side by side (prices, specs); a strip shows one or two at a time.",
        studiedFrom: "Agency and real-estate pages with pinned horizontal project strips and progress bars; their mobile versions as swipe rows.",
    },
    {
        id: "filmstrip-viewer",
        family: "sideways",
        name: "One large image with a filmstrip",
        summary: "One photograph large in a stage, with a strip of thumbnails under it and arrows at its sides; the visitor walks through a set (a room, a car, a venue, a piece of jewellery) without leaving the page.",
        show: "strip",
        interaction: "swipe",
        stage: "light",
        kinds: ["photos", "listings", "products"],
        needs: ["items", "photos"],
        images: 8,
        holds: [5, 20],
        layers: ["the page", "the stage holding one large photo", "prev and next arrows at the stage's sides", "the caption and '4 / 12' under the stage", "the filmstrip of thumbnails"],
        head: "A short title naming the set ('The Garden Suite', 'Inside the showroom') and a line of facts.",
        item: "Stage 3:2 at 960px wide; thumbnails 96 × 64px with the active one outlined; caption 14px.",
        grid: "Stage in 9 columns, facts in a 3-column rail at the right (or under); filmstrip full stage width, scrolling inside itself when long.",
        type: "Caption 14px; facts 15px with labels in 12px caps.",
        colour: "Neutral ground; the active thumbnail outlined in ink.",
        honesty: "Every photo is the real room, car or piece, in its real condition; virtual staging and renders are labelled on the photo.",
        mobile: {
            layout: "snap-row",
            order: ["title", "the photos as a full-width swipe row with '4 / 12'", "caption", "facts"],
            items: "One photo per swipe at full width; dots or a count instead of thumbnails.",
            visual: "4:3 full width (the stage's own phone crop).",
            keep: ["the count", "the caption"],
            drop: ["the thumbnail strip (a count replaces it)", "the side arrows (44px arrows under the photo)"],
            tap: "Swipe; 44px arrows under the photo; tap opens the full-screen viewer.",
            tablet: "Stage full width, filmstrip under it as a contained row.",
            watch: "Fifteen thumbnails at 375px are 20px each; drop them for a count.",
        },
        motion: "Photos cross-fade (180ms) or slide with the swipe; thumbnails scroll the active one into view; no autoplay.",
        a11y: "Arrows are buttons labelled 'Previous photo'/'Next photo'; thumbnails are buttons with aria-current; the stage announces '4 of 12' politely; arrow keys work when the stage has focus.",
        wireframe: `THE GARDEN SUITE · 42 m² · KING BED · GARDEN TERRACE
┌───────────────────────────────────────────────┐
‹│                   stage                       │›
 │                                               │
 └───────────────────────────────────────────────┘
 Morning light on the terrace                     4 / 12
 [▢][▢][▢][■][▢][▢][▢][▢][▢][▢]`,
        bestFor: ["hotel-travel", "real-estate", "automotive", "jewelry", "photographer-portfolio", "wedding"],
        personality: ["calm", "premium", "elegant", "clear", "practical"],
        avoidWhen: "Many different projects rather than one set; a viewer hides the choice.",
        studiedFrom: "Hotel room, property and car-dealer galleries with a large stage, side arrows and a thumbnail filmstrip; jewellery detail viewers.",
    },
    {
        id: "reel-grid",
        family: "sideways",
        name: "Grid of short films",
        summary: "Poster frames of films or reels in a grid with their length, client and year; a muted loop plays on hover or focus on desktop, and a tap opens the full film with sound and captions.",
        show: "grid",
        interaction: "play",
        stage: "dark",
        kinds: ["videos"],
        needs: ["items", "video", "photos"],
        images: 6,
        holds: [3, 12],
        layers: ["the page", "the grid of 16:9 (or 9:16) poster frames", "a muted preview loop on the active tile", "duration badge and play button", "title, client and year under each"],
        head: "'Films' or 'Showreel 2025' with a large play button for the reel itself as the first tile.",
        item: "Tile 16:9 (9:16 for vertical reels); duration '01:42' in the corner; a 56px play button; title 17px, client · year 13px under it.",
        grid: "Three columns; the showreel tile spans two columns and two rows at the top-left.",
        type: "Titles 17px; durations in mono 12px.",
        colour: "Near-black ground; white text; the play button in white with an ink triangle.",
        honesty: "Real films the studio made, credited to the real client; a reel cut from other people's footage says whose.",
        mobile: {
            layout: "one-col",
            order: ["the showreel poster with play", "films one under another with posters", "link to all films"],
            items: "Poster full width, duration badge, title and client under it.",
            visual: "16:9 posters full width (9:16 reels two across).",
            keep: ["durations", "captions on every film"],
            drop: ["the hover preview loops"],
            tap: "Play buttons 56px; the full film opens in a viewer with a 44px close.",
            tablet: "Two columns; showreel full width on top.",
            watch: "Autoplaying six loops on a phone burns data and battery; posters only, play on tap.",
        },
        motion: "The preview loop starts on hover or focus after 150ms and stops on leave; never autoplays with sound; no loops with reduced motion.",
        a11y: "Each tile is a button labelled 'Play <title>, 1 minute 42'; films have captions; the viewer is a <dialog> with Esc and focus return; the preview loops are muted and aria-hidden.",
        wireframe: `FILMS · SHOWREEL 2025
┌────────────────────┬─────────┐
│   ▶ Showreel 2025  │ ▶ 00:30 │
│        02:10       ├─────────┤
│                    │ ▶ 01:42 │
├─────────┬──────────┼─────────┤
│ ▶ 00:45 │ ▶ 03:05  │ ▶ 00:58 │`,
        bestFor: ["music-artist", "creative-agency", "event-conference", "wedding", "automotive", "edtech", "fitness-gym"],
        personality: ["cinematic", "bold", "dramatic", "immersive", "modern"],
        avoidWhen: "No real films, or one film only; then the film goes in the hero or a single block.",
        studiedFrom: "Production company and wedding film grids with poster frames, duration badges and hover previews; music video sections.",
    },
    // ---------------- listings ----------------
    {
        id: "property-listings",
        family: "listings",
        name: "Listing cards with the facts",
        summary: "Homes, plots or cars as cards with the photo, price, status and the facts people filter by (beds, baths, area or year, mileage), over a filter bar; the card is the listing, not a teaser.",
        show: "listing",
        interaction: "filter",
        stage: "light",
        kinds: ["listings"],
        needs: ["items", "photos", "prices", "specs"],
        images: 6,
        holds: [3, 60],
        layers: ["the page", "a filter bar (type, area, price range, beds)", "the grid of listing cards", "photo with status tag and save button", "price, facts and location under it"],
        head: "'Homes for sale in DHA Lahore' with the count and a sort ('Newest', 'Price').",
        item: "Card: photo 4:3 with a status tag ('For sale', 'Under offer', 'Sold') and a 44px save button; price 22px with currency; facts row (4 beds · 5 baths · 1 kanal) with icons; location 14px.",
        grid: "Three columns of cards; filter bar sticky above them; 9 cards then pagination.",
        type: "Price 22px semibold, tabular figures; facts 14px; status tag 12px caps.",
        colour: "White cards on a pale ground; status tags in plain colours (green for sale, amber under offer, grey sold).",
        honesty: "Real, current listings with the real price, area unit and status; sold ones marked, not hidden or left as bait; photos of that home or car, not the development's brochure.",
        mobile: {
            layout: "chips-grid",
            order: ["title and count", "a 'Filters · 2' button that opens a sheet, and sort", "cards one column", "pagination"],
            items: "Card photo 4:3 full width; price 20px; facts in one line; location.",
            visual: "4:3 photos full width.",
            keep: ["price, status and the three main facts on every card", "the count"],
            drop: ["the inline filter bar (it moves into a sheet)"],
            tap: "Save 44px; the card is a link; filter sheet options 44px with Apply as a 48px button.",
            tablet: "Two columns; the filter bar collapses to a sheet.",
            watch: "Facts that wrap into three lines push the price down; keep one line with icons and short units.",
        },
        motion: "Cards fade in on load; saving fills the heart with a small pop; no carousel on the card photo unless swiped.",
        a11y: "Filters are a labelled form; the count is aria-live; each card is an <article> with a link on the title; save is a button with aria-pressed; status is text, not only colour.",
        wireframe: `HOMES FOR SALE IN DHA LAHORE · 28        [Type ▾][Area ▾][Price ▾][Beds ▾]  Sort: Newest
┌──────────┐ ┌──────────┐ ┌──────────┐
│FOR SALE ♡│ │UNDER OFFER│ │SOLD     ♡│
└──────────┘ └──────────┘ └──────────┘
PKR 9.5 crore  PKR 4.2 crore  PKR 6.1 crore
5 bd · 6 ba · 1 kanal   3 bd · 4 ba · 10 marla
Phase 6, Block C        Phase 8, Air Avenue`,
        bestFor: ["real-estate", "automotive", "hotel-travel", "furniture-home"],
        personality: ["clear", "practical", "trustworthy", "modern", "calm"],
        avoidWhen: "A developer with one project to sell; then a project story or a filmstrip of that one place.",
        studiedFrom: "Property and car-dealer listing grids with status tags, save buttons, fact rows and sticky filters; their mobile filter sheets.",
    },
    {
        id: "product-collection",
        family: "listings",
        name: "Collection grid with tabs and quick add",
        summary: "Products in one ratio on one background, with collection tabs over the grid, price and colour swatches under each, a second photo on hover or focus and a quick-add button, so the visitor can shop from the section.",
        show: "listing",
        interaction: "shop",
        stage: "light",
        kinds: ["products"],
        needs: ["items", "photos", "prices", "categories"],
        images: 8,
        holds: [4, 48],
        layers: ["the page", "collection tabs", "the product grid", "product photo with a second photo behind it", "name, price, swatches", "quick-add button"],
        head: "'New in: Lawn 2025' with tabs ('All · Unstitched · Ready to wear · Dupattas') and 'Shop all' at the right.",
        item: "Product photo 4:5 on the same background; name 15px; price 15px with the sale price before the old one struck; swatches 16px circles; quick add as a 44px button over the photo's lower edge.",
        grid: "Four columns with 20px gutters; 8 products; 'Shop all 64' under them.",
        type: "Names and prices 15px; tabs 15px; badges ('New', 'Low stock') 11px caps.",
        colour: "Neutral page so the products carry colour; sale price in the accent; no coloured card backgrounds.",
        honesty: "Real prices with currency; 'Low stock' and 'Sale' only when true; the swatches are colours that are in stock.",
        mobile: {
            layout: "two-col",
            order: ["title", "tabs as a scrolling chip row", "products two across", "'Shop all'"],
            items: "Photo 4:5, name 14px, price 14px; swatches as a '+3 colours' note.",
            visual: "4:5 photos about 165px wide.",
            keep: ["price on every product", "the quick add (a 44px bag button in the photo's corner)"],
            drop: ["the hover second photo (swipe on the product page instead)", "swatch circles (a colour count)"],
            tap: "Chips 44px; bag button 44px; the product is a link.",
            tablet: "Three columns.",
            watch: "Four across at 375px makes 80px products with unreadable prices; two across.",
        },
        motion: "The second photo cross-fades in on hover and focus (200ms); quick add slides up; the bag count bumps once when added.",
        a11y: "Tabs are a tablist (or links to collection pages); each product is a link; quick add is a button named 'Add <product> to bag'; the bag update is announced politely.",
        wireframe: `NEW IN: LAWN 2025                                         Shop all 64 →
(All) (Unstitched) (Ready to wear) (Dupattas)
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│      │ │      │ │ NEW  │ │      │
│  [+] │ │  [+] │ │  [+] │ │  [+] │
└──────┘ └──────┘ └──────┘ └──────┘
Gulnar 3-pc  Rs 8,950   Zeba kurta Rs 5,450   …
● ● ●`,
        bestFor: ["fashion-ecommerce", "jewelry", "furniture-home", "kids-toys", "beauty-skincare", "coffee-cafe"],
        personality: ["clear", "modern", "friendly", "practical", "premium"],
        avoidWhen: "The site doesn't sell online; then show the work or the menu, not a shop.",
        studiedFrom: "Store collection grids with category tabs, swatches, a second image on hover and quick-add buttons; their two-up mobile grids.",
    },
    {
        id: "lookbook-shop",
        family: "listings",
        name: "Lookbook that shops its pieces",
        summary: "Large editorial photographs of looks or rooms, each with numbered markers on the pieces and a list beside it that names each piece with its price and a link, so the visitor buys from the picture.",
        show: "listing",
        interaction: "shop",
        stage: "photo",
        kinds: ["products"],
        needs: ["items", "photos", "prices"],
        images: 4,
        holds: [2, 8],
        layers: ["the page", "the editorial photograph", "numbered markers on the pieces", "the piece list beside it with prices", "the next look"],
        head: "The collection's name and season ('Winter in Murree, AW25') as a big serif line over the first look.",
        item: "Look: photo 4:5 at 720px with 32px numbered markers; beside it, rows '1 Wool shawl · Rs 12,500 →' and 'Shop the look' (adds all).",
        grid: "Photo 7 columns, list 4 at the right, vertically centred; looks alternate sides.",
        type: "Serif title 64px; piece rows 16px with prices in tabular figures.",
        colour: "The photography's palette; the list on paper; markers white with ink numbers.",
        honesty: "Every marked piece is for sale at the listed price; pieces that aren't for sale (a prop, a borrowed lamp) are not marked.",
        mobile: {
            layout: "one-col",
            order: ["collection name", "look photo full width with its markers", "the piece list under it", "next look"],
            items: "Piece rows 56px: number, name, price, arrow.",
            visual: "4:5 photo full width; markers 32px with 44px tap areas.",
            keep: ["the numbers linking marker and row", "prices"],
            drop: ["the side-by-side layout"],
            tap: "Markers have 44px tap areas and scroll to their row; rows are 56px links; 'Shop the look' 48px.",
            tablet: "Photo and list side by side at 6 + 6.",
            watch: "Markers on a phone photo collide; keep at most five per look and number them to the list under it.",
        },
        motion: "Markers pulse once when the look enters; focusing a row highlights its marker; nothing with reduced motion.",
        a11y: "Markers are buttons labelled by the piece; the list is the real content (links with name and price); the photo's alt describes the look.",
        wireframe: `WINTER IN MURREE, AW25
┌────────────────────────┐   1  Wool shawl          Rs 12,500 →
│      ①                 │   2  Quilted jacket      Rs 18,900 →
│           ②            │   3  Khaddar trousers    Rs  6,400 →
│                ③       │   4  Peshawari chappal   Rs  7,200 →
│     ④                  │   [Shop the look · Rs 45,000]
└────────────────────────┘`,
        bestFor: ["fashion-ecommerce", "furniture-home", "jewelry", "beauty-skincare"],
        personality: ["editorial", "premium", "elegant", "artistic", "warm"],
        avoidWhen: "No editorial photography, only packshots; a lookbook of packshots is a grid.",
        studiedFrom: "Fashion and interiors lookbooks with numbered hotspots tied to a piece list and 'shop the look'.",
    },
    // ---------------- proof ----------------
    {
        id: "before-after-slider",
        family: "proof",
        name: "Before and after slider",
        summary: "One pair of photographs, taken the same way, laid on top of each other with a divider the visitor drags (or moves with the keyboard); beside it, what was done, how long it took and the consent note.",
        show: "compare",
        interaction: "drag",
        stage: "light",
        kinds: ["beforeAfter"],
        needs: ["items", "photos", "consent"],
        images: 2,
        holds: [1, 4],
        layers: ["the page", "the after photo", "the before photo clipped to the divider", "the divider with its 44px handle", "Before / After labels in the corners", "the details panel beside it"],
        head: "A plain title ('A bathroom in Model Town, six weeks') with the treatment or job named, never 'Amazing transformations'.",
        item: "Comparison 4:3 at 860px wide (4:5 for faces); handle a 44px circle with arrows; labels 12px caps on the photos; details: what was done, time, cost band, a consent line, 'Results vary'.",
        grid: "Comparison in 8 columns, details in 4; up to four pairs as tabs above the comparison.",
        type: "Title 36px; details 16px; labels 12px caps.",
        colour: "Neutral so the photos are judged fairly; the handle in white with an ink ring.",
        honesty: "Written consent on file; both photos with the same light, angle, distance, crop and no retouching; the time between them and what was done; 'Results vary from person to person'; clinics follow their regulator's rules and never show a face without consent.",
        mobile: {
            layout: "compare-stack",
            order: ["title", "comparison full width", "drag handle and a Before / After toggle under it", "details and consent note"],
            items: "One pair at a time; other pairs as chips above.",
            visual: "4:3 (4:5 for faces) full width.",
            keep: ["the consent note", "what was done and how long"],
            drop: ["the side-by-side details (they move under)"],
            tap: "The handle has a 44px target and a range input behind it; Before / After toggle buttons 44px.",
            tablet: "Comparison full width, details under.",
            watch: "Dragging a divider can fight the page scroll on phones; use touch-action: pan-y on the comparison and give the toggle buttons as well.",
        },
        motion: "The divider settles at 50% with a short ease when it enters view; it follows the pointer or keys exactly; no auto-sweeping animation.",
        a11y: "The divider is an <input type=\"range\"> labelled 'Before and after comparison' with its value as a percentage; both photos have alt text saying before or after and what is shown; the toggle buttons use aria-pressed.",
        wireframe: `A BATHROOM IN MODEL TOWN · SIX WEEKS
┌──────────────────┬──────────────────┐   What we did: stripped to brick,
│ BEFORE           │            AFTER │   new drainage, walk-in shower,
│                  ◀▶                 │   porcelain tiles.
│                  │                  │   Six weeks · Rs 9–11 lakh
└──────────────────┴──────────────────┘   Shown with the owners' consent.
(Bathroom) (Kitchen) (Roof terrace)        Results vary with the house.`,
        bestFor: ["health-clinic", "beauty-skincare", "furniture-home", "architecture-studio", "fitness-gym", "automotive"],
        personality: ["clear", "honest", "practical", "trustworthy", "calm"],
        avoidWhen: "The pair wasn't shot the same way, or there's no written consent; a mismatched pair reads as a trick.",
        studiedFrom: "Renovation, dental, skin and detailing sites with draggable before/after dividers, labels in the corners and treatment details beside them.",
    },
    {
        id: "results-pairs",
        family: "proof",
        name: "Pairs of results with what was done",
        summary: "A grid of before-and-after pairs side by side, each with the job or treatment, the time between the photos and a consent tag, filterable by treatment, so the visitor finds a case like theirs.",
        show: "compare",
        interaction: "filter",
        stage: "light",
        kinds: ["beforeAfter"],
        needs: ["items", "photos", "consent", "categories"],
        images: 6,
        holds: [3, 24],
        layers: ["the page", "treatment filters", "the grid of pairs", "before and after photos joined in one card", "caption with treatment, time and consent tag"],
        head: "'Results, shown with consent' and a line on how the photos were taken ('Same light and angle, not retouched').",
        item: "Card: two photos 1:1 side by side with 'Before' and 'After' labels; caption: treatment 16px, time between 13px, a small 'Consent on file' tag.",
        grid: "Three cards across (six photos in a row); filters above; 6 cards then 'More results'.",
        type: "Treatment names 16px semibold; meta 13px.",
        colour: "Plain white cards; labels in ink on white chips.",
        honesty: "Every pair has written consent, matching light and angle, no retouching; captions say what was done and how long; the head says results vary; no faces unless the person agreed to show their face.",
        mobile: {
            layout: "compare-stack",
            order: ["title and how the photos were taken", "treatment chips", "pairs one per row (two photos side by side)", "'More results'"],
            items: "Each pair full width: two 1:1 photos of about 170px side by side; caption under it.",
            visual: "1:1 photos, two per row.",
            keep: ["the consent tag on every pair", "the time between photos"],
            drop: ["three pairs per row"],
            tap: "Chips 44px; a pair opens full screen with a 44px close; 'More' 48px.",
            tablet: "Two pairs per row.",
            watch: "Stacking before above after at 375px separates them by a screen; keep each pair side by side.",
        },
        motion: "Pairs fade in; the filter re-flows them (FLIP 200ms); nothing else.",
        a11y: "Filters are buttons with aria-pressed; each pair is a figure with a figcaption; alt texts say 'Before: …' and 'After: …'.",
        wireframe: `RESULTS, SHOWN WITH CONSENT · SAME LIGHT AND ANGLE, NOT RETOUCHED
(All) (Kitchens) (Bathrooms) (Living rooms)
┌────┬────┐ ┌────┬────┐ ┌────┬────┐
│BEF │AFT │ │BEF │AFT │ │BEF │AFT │
└────┴────┘ └────┴────┘ └────┴────┘
Kitchen refit  Bathroom       Living room
8 weeks ·✓consent 6 weeks ·✓   4 weeks ·✓`,
        bestFor: ["health-clinic", "beauty-skincare", "fitness-gym", "furniture-home", "automotive"],
        personality: ["honest", "clear", "practical", "trustworthy", "friendly"],
        avoidWhen: "Fewer than three consented pairs; one strong pair belongs in a slider.",
        studiedFrom: "Clinic results galleries and renovation case grids with paired photos, treatment captions and filters.",
    },
    {
        id: "renovation-progress",
        family: "proof",
        name: "A build in stages",
        summary: "One project told in three to five dated stages (site, structure, finishing, handover), each a photo with what happened that week, on a line that runs across the section, so the visitor sees how the work is done.",
        show: "strip",
        interaction: "static",
        stage: "light",
        kinds: ["beforeAfter", "cases"],
        needs: ["items", "photos", "stages"],
        images: 4,
        holds: [3, 5],
        layers: ["the page", "a timeline rule across the section", "stage markers with dates", "a photo per stage", "a two-line note under each"],
        head: "The project and its span ('Clifton school, eleven months from slab to first class').",
        item: "Stage: date and stage name in 12px caps on the rule, photo 4:3 under it, two lines on what was done and by whom.",
        grid: "Four columns, one per stage, the rule linking their tops; photos equal height.",
        type: "Stage names 18px semibold; dates mono 12px; notes 15px.",
        colour: "Paper; the rule and markers in ink; the last stage's marker in the accent.",
        honesty: "Photos from the real site on the dates shown, with the owner's permission; a stage that went late says so; no render passed off as the finished building.",
        mobile: {
            layout: "one-col",
            order: ["project and span", "stages as a vertical rail: date, name, photo, note", "link to the full case"],
            items: "Each stage: date and name in bold, photo full width 4:3, two lines.",
            visual: "4:3 photos full width.",
            keep: ["every date", "the notes"],
            drop: ["the horizontal rule (it turns vertical)"],
            tap: "Nothing to tap but the 48px case link.",
            tablet: "Two stages per row with the rule between rows.",
            watch: "Four stages in a row at 375px are 80px each; turn the line vertical.",
        },
        motion: "The rule draws from left to right as the section enters, each marker lighting as it is reached; static with reduced motion.",
        a11y: "Stages are an ordered list; dates are <time> elements; photos have alt text describing the stage.",
        wireframe: `CLIFTON SCHOOL · ELEVEN MONTHS FROM SLAB TO FIRST CLASS
●─────────────────●─────────────────●─────────────────◉
MAR 2024 SITE      JUN 2024 FRAME    OCT 2024 FINISH   FEB 2025 OPEN
┌──────┐           ┌──────┐          ┌──────┐          ┌──────┐
└──────┘           └──────┘          └──────┘          └──────┘
Slab poured,       Roof on before    Plaster, floors,  320 pupils,
soil tested.       the monsoon.      solar fitted.     first day.`,
        bestFor: ["architecture-studio", "nonprofit", "real-estate", "furniture-home"],
        personality: ["honest", "practical", "trustworthy", "calm", "clear"],
        avoidWhen: "No photos from the site during the work; stages without pictures are a process section, not work.",
        studiedFrom: "Construction and renovation case studies told as dated stages with site photos; charity build updates.",
    },
    // ---------------- table ----------------
    {
        id: "dish-gallery",
        family: "table",
        name: "Dishes by course, with prices",
        summary: "The restaurant's own dish photos in a grid grouped by course (or tabs), each with its name, a one-line description and the price, so the gallery is also the menu people came to see.",
        show: "grid",
        interaction: "filter",
        stage: "dark",
        kinds: ["dishes"],
        needs: ["items", "photos", "prices", "categories"],
        images: 8,
        holds: [6, 40],
        layers: ["the page", "course tabs", "the grid of dish photos", "name, line and price under each", "dietary marks"],
        head: "'From the kitchen' with the course tabs ('Small plates · Karahi · From the tandoor · Sweet') and a link to the full menu PDF or page.",
        item: "Photo 1:1 (top-down or 45°, one angle for all), name 17px, one line 14px, price right-aligned 16px; marks (V, spicy) as small text tags.",
        grid: "Four columns; 8 dishes per course; tabs switch courses in place.",
        type: "Dish names in a warm serif 17–20px; prices in tabular figures.",
        colour: "Dark warm ground so the food glows; prices in the accent.",
        honesty: "The restaurant's own plates, shot in its light, at the real portion; real prices with currency; seasonal dishes marked as such.",
        mobile: {
            layout: "chips-grid",
            order: ["title", "course chips scrolling in one row", "dishes two across", "full menu link"],
            items: "Photo 1:1 about 165px; name 15px; price 15px; the line drops to the dish page or a sheet.",
            visual: "1:1 photos two across.",
            keep: ["the price on every dish", "dietary marks"],
            drop: ["the one-line description (tap opens it)"],
            tap: "Chips 44px; each dish opens a sheet with the line and marks, close 44px; menu link 48px.",
            tablet: "Three across.",
            watch: "A four-column menu at 375px turns prices into specks; two across, price always visible.",
        },
        motion: "Switching course cross-fades the grid (200ms); photos fade in on load; nothing else.",
        a11y: "Course tabs are a tablist; each dish is a figure with its name, price and alt text describing the plate; marks are text with a legend.",
        wireframe: `FROM THE KITCHEN                                      Full menu →
(Small plates) (Karahi) (From the tandoor) (Sweet)
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│ dish │ │ dish │ │ dish │ │ dish │
└──────┘ └──────┘ └──────┘ └──────┘
Chicken karahi    Rs 2,450   Seekh kebab   Rs 1,350
Tomato, ginger, green chilli  Four skewers, mint chutney`,
        bestFor: ["restaurant", "coffee-cafe", "hotel-travel"],
        personality: ["warm", "friendly", "practical", "clear", "inviting"],
        avoidWhen: "No photos of the real dishes; then a typeset menu (see the pricing catalog) is more honest than stock food.",
        studiedFrom: "Restaurant sites with dish grids by course, prices under each photo and category tabs; delivery-app style menus translated to the brand.",
    },
    {
        id: "signature-dishes",
        family: "table",
        name: "Three signature plates, told large",
        summary: "Three dishes the place is known for, each a large photo with the dish's story in two lines (where it comes from, who makes it), its price and a 'Book a table' link; the rest of the menu is a link away.",
        show: "cards",
        interaction: "static",
        stage: "dark",
        kinds: ["dishes"],
        needs: ["items", "photos", "prices"],
        images: 3,
        holds: [2, 4],
        layers: ["the page", "three tall photos in a row, the middle one raised", "dish name in a large serif", "the two-line story and price"],
        head: "'What people come back for' in a serif, small label 'Signature dishes'.",
        item: "Photo 3:4 tall; name 32px serif; story 15px two lines; price 17px.",
        grid: "Three columns; the middle card raised 60px; 'See the full menu' and 'Book a table' under them.",
        type: "Serif names 32px; body 15px.",
        colour: "Deep warm ground; cream text; the price in the accent.",
        honesty: "The dishes are the ones the kitchen really makes daily; the story is true (the nihari recipe from the founder's father only if it is).",
        mobile: {
            layout: "snap-row",
            order: ["title", "the three dishes as a contained swipe row with count", "menu and booking buttons"],
            items: "Each card: photo 3:4, name 26px, story and price.",
            visual: "3:4 photos about 300px wide.",
            keep: ["the story", "the price"],
            drop: ["the raised middle card"],
            tap: "Arrows 44px; 'Book a table' 48px; 'Full menu' 48px.",
            tablet: "Three across without the raise.",
            watch: "Three tall photos stacked at 375px take four screens; a swipe row keeps them on one.",
        },
        motion: "Photos rise 24px into place with an 80ms stagger; steam or glow effects never.",
        a11y: "Each dish is an <article> with heading, alt text describing the plate and price as text.",
        wireframe: `SIGNATURE DISHES
What people come back for.
┌──────┐  ┌──────┐  ┌──────┐
│      │  │      │  │      │
│      │  └──────┘  │      │
└──────┘  Nihari    └──────┘
Karahi    Slow overnight, Seekh kebab
Rs 2,450  bone marrow   Rs 1,350
          Rs 1,650
[See the full menu]  [Book a table]`,
        bestFor: ["restaurant", "coffee-cafe", "hotel-travel"],
        personality: ["warm", "premium", "editorial", "inviting", "dramatic"],
        avoidWhen: "No dish stands out, or no good photos of them; a menu list does the job.",
        studiedFrom: "Restaurant home pages featuring three signature dishes as tall photos with a short story and price.",
    },
    // ---------------- place ----------------
    {
        id: "project-map",
        family: "place",
        name: "Map of projects with the list beside it",
        summary: "A simple map of the city or country with a pin per project and the list of projects beside it; selecting a pin or a row highlights the other and shows a small card with the photo, year and link.",
        show: "map",
        interaction: "open",
        stage: "light",
        kinds: ["cases", "listings", "photos"],
        needs: ["items", "locations"],
        images: 4,
        holds: [5, 80],
        layers: ["the page", "a drawn map (outline, roads or districts, no tiles from a stock provider unless needed)", "the pins", "the project list in a side column", "the small card for the active project"],
        head: "'Where our buildings stand' with counts by city ('Lahore 24 · Karachi 11 · Islamabad 6').",
        item: "Pin 16px with a 44px hit area; list row: name 16px, city · year 13px; card: photo 3:2, name, year, link.",
        grid: "Map in 8 columns, list in 4 (scrolling inside itself when long); the card floats near the active pin.",
        type: "List 16px; counts in mono.",
        colour: "A muted map (paper tint, ink outlines); pins in the accent; the active pin larger.",
        honesty: "Pins at the real locations (to the area, not the address, for private homes); only completed projects unless marked 'In progress'.",
        mobile: {
            layout: "map-list",
            order: ["title and counts", "the list first, grouped by city", "a 'Map' toggle that swaps in the map", "the card as a bottom sheet"],
            items: "List rows 56px: name, city · year.",
            visual: "Map full width 4:5 when toggled; card photo 3:2 in the sheet.",
            keep: ["the counts by city", "every project in the list"],
            drop: ["the map beside the list (it becomes a toggle)"],
            tap: "Toggle 44px; pins 44px hit areas; rows 56px links; sheet close 44px.",
            tablet: "Map on top at full width, list under it.",
            watch: "A map with 40 pins at 375px is unreadable and steals the scroll; list first, map on demand, and the map never traps the page scroll.",
        },
        motion: "Pins drop in with a 30ms stagger when the map enters; the card fades; nothing with reduced motion.",
        a11y: "The list is the primary content (links); pins are buttons labelled by project and tied to their rows; the map is an image with a text alternative ('41 projects in 3 cities, listed beside the map').",
        wireframe: `WHERE OUR BUILDINGS STAND · LAHORE 24 · KARACHI 11 · ISLAMABAD 6
┌─────────────────────────────────┐  Gulberg Library     Lahore · 2023
│      •  •                       │  DHA villa           Lahore · 2024
│   •    ◉──┐                     │  Clifton school      Karachi · 2025
│        │ [photo] Gulberg Library│  F-7 offices         Islamabad · 2022
│   •    └───────── 2023 →        │  …
└─────────────────────────────────┘`,
        bestFor: ["architecture-studio", "real-estate", "nonprofit", "hotel-travel"],
        personality: ["precise", "calm", "trustworthy", "clear", "practical"],
        avoidWhen: "Fewer than five projects or all in one neighbourhood; a map with three pins looks empty.",
        studiedFrom: "Architecture and development sites with project maps and synced lists; charity 'where we work' maps.",
    },
    {
        id: "drawing-sheet",
        family: "place",
        name: "One project as photo, drawing and facts",
        summary: "A project laid out like a drawing sheet: the photograph, the plan or section drawing beside it, and a facts table (site, area, year, team, status), with tabs or arrows to the next project.",
        show: "cards",
        interaction: "open",
        stage: "light",
        kinds: ["cases"],
        needs: ["items", "photos", "drawings", "specs"],
        images: 3,
        holds: [1, 6],
        layers: ["the page", "a thin sheet border with a title block", "the photograph", "the drawing on white", "the facts table", "project tabs"],
        head: "Project tabs along the top ('01 Gulberg Library · 02 DHA villa · 03 Clifton school'), the active project's name as the title.",
        item: "Photo 4:3 at 640px; drawing at the same height on white with a scale bar; facts: site, area (m² and sq ft), year, team, status, in a ruled table; one link to the full case.",
        grid: "Photo 6 columns, drawing 4, facts 2 (or facts under the drawing); a title block strip along the bottom like a sheet.",
        type: "Mono for the facts and the title block; the project name in the display face 40px.",
        colour: "Paper white and ink; drawings in ink lines; one accent on the active tab.",
        honesty: "Real drawings of the built project (simplified is fine); areas with units; the status says 'Built', 'On site' or 'Unbuilt competition entry'.",
        mobile: {
            layout: "one-col",
            order: ["project tabs as a scrolling chip row", "photo", "drawing (tap to open full screen)", "facts as a two-column list", "case link"],
            items: "Photo 4:3 full width, drawing 1:1 full width, facts as label/value rows.",
            visual: "4:3 photo, square drawing.",
            keep: ["the facts", "the drawing"],
            drop: ["the sheet border and title block"],
            tap: "Chips 44px; the drawing opens a zoomable viewer with a 44px close; case link 48px.",
            tablet: "Photo and drawing side by side, facts under.",
            watch: "A fine-line drawing at 340px loses its lines; open it full screen with pinch zoom.",
        },
        motion: "The drawing's lines draw in (stroke-dashoffset, 900ms) the first time; tabs cross-fade; static with reduced motion.",
        a11y: "Tabs are a tablist; the drawing has alt text ('Ground floor plan: reading hall, courtyard, children's library'); facts are a <dl>.",
        wireframe: `01 GULBERG LIBRARY · 02 DHA VILLA · 03 CLIFTON SCHOOL
┌──────────────────────┬───────────────┬───────────┐
│                      │  ┌──┬────┐    │ SITE  Lahore│
│      photograph      │  │  │    │    │ AREA 2,400 m²│
│                      │  └──┴────┘    │ YEAR  2023 │
│                      │  plan 1:200   │ STATUS Built│
└──────────────────────┴───────────────┴───────────┘
NOOR STUDIO · PROJECT 01 / 06 · DRAWN 2023`,
        bestFor: ["architecture-studio", "real-estate", "furniture-home"],
        personality: ["precise", "minimal", "editorial", "calm", "confident"],
        avoidWhen: "No drawings the client can share; then a full-bleed stack or index carries the photos.",
        studiedFrom: "Architecture portfolios presenting each project as a sheet with photo, plan and a facts table, and project tabs.",
    },
];
export const getWork = (id) => WORK_RECIPES.find((p) => p.id === id);
export const workFamilyOf = (p) => WORK_FAMILIES.find((f) => f.id === p.family);
export const workCount = WORK_RECIPES.length;
export const workFamilyCount = WORK_FAMILIES.length;
