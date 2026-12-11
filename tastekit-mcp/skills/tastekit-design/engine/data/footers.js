// The footer catalog. A footer is not "four columns of links": it is how the page closes. Each recipe is the
// closing band above it (a call to action, a newsletter, a statement, a quote, the app, or nothing), the
// stage it sits on (plain, a scene, a brand band), how the links are grouped, the small parts around them,
// the bottom row, and how all of it is rebuilt for a phone.
// Studied from 10 footer shots (SaaS on a drawn horizon, a cleaning service with a breakout card, a mental
// health nonprofit, a design studio on a landscape, a tai chi school, a travel company, a childcare centre,
// a travel app, an AI sales tool, a marketing agency) and the 7 footers in the layout library.
//
// Writing rules that hold for every recipe:
//  - The closing band says one thing and asks for one action; the footer under it is quieter than it.
//  - Link groups are named for what people look for (Visit, Work, Help), never "Links" or "Quick links".
//  - Contact details are actions: phone, email and address are links, set larger than the nav links.
//  - The footer takes its colours from the page (a darker step of the background, the brand colour as a
//    band, or the photo); it never introduces a new colour.
export const FOOTER_PHONE_LAYOUTS = {
    "scene-under": "Text and links sit on the plain top of the scene; the picture is cropped for the phone and stays the last thing on the page.",
    "two-up-links": "Short link groups sit two to a row; the closing band, contact and newsletter stack in one column above them.",
    "accordion-stack": "Link groups fold into accordions; brand, contact and the newsletter stay open above them.",
    "name-fit": "The giant name is resized to the screen width (or split onto two lines); links and the subject stack around it.",
    "one-column": "Everything in one column; the big line or the contact details scale with the screen.",
};
/** Rules every footer follows on phones, whatever its recipe. */
export const FOOTER_PHONE_RULES = [
    "Closing band first: the closing line and its one action come before any links; the button is full width and at least 48px tall.",
    "Tap targets: every link, icon and button gets a 44×44px area. Link lists are rows at least 44px tall, not 14px text with 4px gaps.",
    "Link groups: up to two short groups sit side by side. Three or more groups, or any group over five links, fold into accordions (<details>/<summary>, or a button with aria-expanded). Contact details never fold.",
    "Contact: phone numbers are tel: links, emails are mailto: links and the address links to a map, set at 16px or larger so they read as actions.",
    "Newsletter: the input is full width with a 16px font (smaller makes iOS zoom the page) and a visible label or aria-label; the button is 48px tall, under the input or inside it on the right.",
    "Big names and lines scale with the screen (vw or clamp) so the longest word fits at 320px; letters are cropped only at the baseline and only on purpose. Nothing scrolls sideways.",
    "Scenes and photo bands get their own phone crop (art direction or object-position) that keeps the subject; text sits on the plain part of the picture or on a solid panel, never on a busy area.",
    "Overlaps: a card across the page edge keeps at most 48px of overlap on phones, and a breakout object shrinks to under 45% of the card width or sits above it, never over the text.",
    "Bottom row: copyright, legal links and credits wrap onto two or three short lines at 13–14px with 16px between legal links; the padding below is at least 24px plus env(safe-area-inset-bottom).",
];
/** The phone rules in one line, for the spec (the full list is in the catalog and the layout skill's footers.md). */
export const FOOTER_PHONE_SUMMARY = "closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.";
export const FOOTER_FAMILIES = [
    { id: "scene", name: "Footer on a scene", idea: "The footer sits on a landscape, drawn or photographed, that fills its lower half: the links live in the sky and the picture is the last thing on the page." },
    { id: "edge-card", name: "Card across the edge", idea: "The closing card straddles the line where the page ends and the footer begins, and an object or a photo breaks out of it." },
    { id: "name-floor", name: "The name as the floor", idea: "The brand name runs edge to edge at the very bottom, cropped by the baseline or with a person standing in it." },
    { id: "statement-close", name: "Closing statement", idea: "One big closing line, with small photos set into the words or a glow behind it, over a quiet panel of links." },
    { id: "app-close", name: "Get the app", idea: "Store badges and a fan of real app screens close the page; the footer underneath stays plain." },
    { id: "visit-info", name: "Visit and hours", idea: "The practical facts in big type, phone, email, hours and address, under a photo band or beside a drawn map." },
    { id: "quiet-line", name: "One quiet line", idea: "The footer is one idea: the email as the largest text, a link to the next page, or a single row with live clocks." },
    { id: "directory", name: "Directory with newsletter", idea: "Many link groups for a big site, the newsletter first, a region selector and the legal small print, folded into accordions on phones." },
];
const BOTTOM_ROW = "© year and legal name left, legal links (Privacy, Terms) right, 13–14px in the muted text colour";
export const FOOTERS = [
    // ---------------- scene ----------------
    {
        id: "scene-drawn-horizon",
        family: "scene",
        name: "Drawn horizon",
        summary: "A centred closing headline and two buttons on a soft gradient, four calm link columns, and a drawn landscape (a sun, a skyline, a path with people walking) that fills the bottom of the page under the copyright line.",
        closing: "cta",
        stage: "illustration",
        assets: "illustration",
        images: 0,
        layers: ["soft vertical gradient (the page background into a warm light)", "drawn landscape filling the lower 45%: sun disc, hills, a skyline, a path running to the horizon with 3–5 small walking figures", "closing headline, buttons, logo and link columns on the plain upper part", "copyright row, set just above the horizon line"],
        closingBand: "A two-line headline about what the reader can start today (display size, centred, about 2× the section headings), one line under it, a filled primary button and an outline secondary button side by side.",
        links: "Brand block left (logo, one-line tagline in mono, 4 small social icons); four groups right (Product, Company, Resources, Legal), 4 links each, headings in mono, links 15px.",
        brand: "Logo mark + wordmark, a tagline of 4–6 words in the mono face.",
        extras: ["4 social icons at 20px in the muted colour"],
        legal: "Copyright left in mono, a small 'Made with care in <city>' right, both sitting on a hairline just above the horizon.",
        type: "Headline in the display face at 72–96px, tight (-0.03em); headings and tagline in the mono face; links in the body face, muted.",
        colour: "The gradient runs from the page background into a warm light; the drawing uses 4–5 tones of the brand colour and its complement, flat with a fine grain, no outlines.",
        mobile: {
            layout: "scene-under",
            order: ["closing headline (3 lines)", "primary button, full width", "secondary button as a 44px text link", "logo + tagline", "link groups two to a row", "copyright", "the drawn scene, cropped to the sun and the path"],
            links: "Product + Company on one row, Resources + Legal on the next; rows 44px tall.",
            visual: "The drawing gets its own phone crop: about 260px tall, centred on the sun and the path, the skyline cut at both sides.",
            keep: ["both actions", "all four groups", "the scene"],
            drop: ["social icons move next to the copyright"],
            tap: "Primary button 52px, full width; the secondary becomes a text link with a 44px tap area.",
            tablet: "Headline 2 lines, brand block full width above three groups in a row, scene 320px tall.",
            watch: "Shrinking the 1440px drawing to 375px turns the walking people into specks and the sun into a dot: draw or crop a phone version.",
        },
        motion: "The sun rises 24px and the figures walk a few pixels as the footer enters (scroll-linked, desktop only); static under reduced motion.",
        a11y: "The drawing is decorative (aria-hidden or empty alt); the closing band is an h2; the link groups are a <nav aria-label=\"Footer\"> with headings.",
        wireframe: `      Start building
    your future today.
  [ Get started → ]  ( Book a demo )
 LOGO          Product Company Resources Legal
 tagline mono  ·····   ·····   ·····     ·····
 ─────────────────────────────────────────────
 © 2026            ( sun )      made in Lahore
 /\\/\\  ▮▮▌▮▌▮▮  /\\/\\   path ╱ people ╲`,
        bestFor: ["saas", "ai-product", "edtech", "fintech", "developer-tool"],
        personality: ["warm", "optimistic", "friendly", "calm", "modern"],
        avoidWhen: "The brand has no illustration style, or the page is dark and technical: a drawn sunrise then reads as stock art.",
        looks: ["gradient"],
        studiedFrom: "A productivity SaaS that closes on an illustrated city sunrise.",
    },
    {
        id: "scene-photo-sky",
        family: "scene",
        name: "Links in the sky",
        summary: "A full-bleed landscape photo is the whole footer: logo, a two-line studio statement and three columns of links sit in the plain sky, and the land with one small figure fills the lower two thirds.",
        closing: "none",
        stage: "photo",
        assets: "photo",
        images: 1,
        layers: ["one landscape photo with a big plain sky and one small subject (a person, a tree) low in the frame", "a faint fine grain over the photo", "logo, statement, copyright and link columns in the sky, in a dark colour sampled from the land"],
        closingBand: "No band: a two-line statement under the logo (who the studio is for, where it works) is the closing line.",
        links: "Three groups at the right (Studio, Work, Connect), 4 links each, headings in capitals; links set in the display face at 18–20px.",
        brand: "Logo mark + name in capitals, the statement at 22–26px under it, copyright under the statement.",
        extras: ["Social links live inside the Connect group, as words, not icons"],
        legal: "Only the copyright, placed under the statement in the sky; no legal row.",
        type: "One condensed or high-contrast serif for everything, at three sizes only (26px statement, 20px links, 14px copyright).",
        colour: "Text colour is sampled from the darkest tone of the land (a deep olive, a slate); the photo carries all the colour.",
        mobile: {
            layout: "scene-under",
            order: ["logo + statement", "link groups two to a row, then the third", "copyright", "the photo's land and subject, cropped portrait"],
            links: "Studio + Work side by side, Connect below; 44px rows; no accordions (only 12 links).",
            visual: "A portrait crop of the same photo (<picture> with a 4:5 or 9:16 source): sky on top for the text, the subject kept in the lower third.",
            keep: ["statement", "all three groups", "the subject"],
            drop: [],
            tap: "Links as 44px rows; the Contact link opens mailto:.",
            tablet: "Statement and links side by side as on desktop; photo cropped 4:3.",
            watch: "The desktop photo scaled down leaves a thin strip of sky behind 12 links and a subject the size of a grain of rice.",
        },
        motion: "The photo moves up 6% slower than the page as the footer enters (desktop only).",
        a11y: "The photo is decorative; text over the sky must reach 4.5:1 (check the lightest patch of sky, add a 20% white wash at the top if needed).",
        wireframe: `┌─────────────────────────────────────────────┐
│ ✺ STUDIO NAME            STUDIO WORK CONNECT│
│ A studio for brands with  About  Cases Mail │
│ something to say.         ·····  ····· ···· │
│ © 2026                                      │
│      ⛰⛰⛰⛰⛰⛰  (photo)  ⛰⛰⛰⛰⛰⛰          │
│               🌳   ┃ figure                  │
└─────────────────────────────────────────────┘`,
        bestFor: ["creative-agency", "architecture-studio", "photographer-portfolio", "hotel-travel", "designer-portfolio"],
        personality: ["calm", "editorial", "elegant", "quiet", "cinematic"],
        avoidWhen: "There's no photo with a large plain sky, or the site needs a long directory of links.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A design studio footer on a landscape with a lone tree and a walker.",
    },
    {
        id: "scene-photo-glass-bar",
        family: "scene",
        name: "Photo that keeps going",
        summary: "The closing call to action sits on a mountain photo, the footer columns continue on a dark gradient over the same scene, the landscape shows again at the bottom, and the copyright and social icons sit in a frosted glass bar.",
        closing: "cta",
        stage: "photo",
        assets: "photo",
        images: 1,
        layers: ["one tall landscape photo spanning the closing band and the footer (mountains at the top, water or fields at the bottom)", "a dark gradient band across the middle (transparent → 85% → transparent) behind the link columns", "closing headline, button and rating", "link columns", "a frosted bar (backdrop-filter blur 16px, 1px light border) with copyright and round social icons"],
        closingBand: "A serif headline of 3 words, two lines of invitation under it, one white pill button, and a small star rating with a review count.",
        links: "Brand block (logo, two-line line about the kind of traveller) + four groups (About, Experiences, Destinations, Support), 4–5 links each; headings in the display serif.",
        brand: "Logo + a two-line description in the body face.",
        extras: ["Star rating with a real review count under the button", "Round social icons (44px) inside the glass bar"],
        legal: "Inside the glass bar: copyright left, social icons right.",
        type: "Display serif for the closing headline and group headings; body sans for links at 16px.",
        colour: "Everything in white over the photo; the gradient is a darker step of the photo's own shadows, not black.",
        mobile: {
            layout: "scene-under",
            order: ["closing headline", "invitation", "button, full width", "rating", "logo + description", "link groups as accordions", "the lower landscape, cropped", "glass bar: copyright, then icons"],
            links: "Four groups fold into accordions on the dark gradient; contact is not in a group so nothing important hides.",
            visual: "Two crops: the mountains behind the closing band (portrait, peak in the upper third) and the water and fields under the links.",
            keep: ["rating", "glass bar", "both photo moments"],
            drop: ["the long description shortens to one line"],
            tap: "Button 52px full width; accordion headers 52px; social icons 44px.",
            tablet: "Two groups per row, glass bar keeps one line.",
            watch: "One photo stretched behind a 2400px-tall phone footer turns into a blurry wall of pixels: use two crops.",
        },
        motion: "The glass bar's blur only; no scroll effects.",
        a11y: "Text on the photo gets its gradient; the rating has text, not only stars ('4.9 from 1,020 reviews').",
        wireframe: `      (mountain photo)
      Plan the trip north
   One line on what you plan…
        [ Plan my trip ]   ★★★★★ 1,020
░░ LOGO   About  Experiences Destinations Support ░░
░░ line   ····   ·····       ·····        ·····   ░░
      (lake, fields)
 ╭ © 2026 Name Inc.                 (f)(ig)(yt) ╮`,
        bestFor: ["hotel-travel", "wedding", "real-estate", "restaurant"],
        personality: ["cinematic", "warm", "luxurious", "calm", "immersive"],
        avoidWhen: "The page is already photo-heavy all the way down, or there's no tall landscape photo.",
        looks: ["gradient", "glass"],
        excludeWhen: ["no-photos"],
        studiedFrom: "A travel company that closes on a mountain lake with yurts.",
    },
    // ---------------- edge-card ----------------
    {
        id: "edge-card-breakout",
        family: "edge-card",
        name: "Object breaks out of the card",
        summary: "A brand-coloured offer card straddles the line where the page ends and the white footer starts; the product, as a render, leans out of the card's top edge; the footer underneath is simple and clean.",
        closing: "newsletter",
        stage: "light",
        assets: "render",
        images: 1,
        layers: ["page background above, footer background below, meeting halfway behind the card", "the brand-colour card (radius 20–24px)", "a product render or cut-out that rises 80–120px above the card's top edge", "headline, offer line, email field and the small print on the card", "the footer: brand, three groups, contact"],
        closingBand: "On the card: a two-line headline about what subscribers get, one line with the offer (a real number: 20% off the first order), an email field with the button inside it, and two small lines about unsubscribing and privacy.",
        links: "Brand block (logo, 3-line description, social icons) + three groups (Company, Support, Services) + a Contact group with phone and email beside small icons.",
        brand: "Logo + a three-line plain description.",
        extras: ["Offer line with a real number", "Phone and email with icons in the Contact group"],
        legal: BOTTOM_ROW + ", on a full-width hairline.",
        type: "Rounded or geometric sans for everything; card headline at 40px in white.",
        colour: "The card is the brand colour at full strength, the only strong colour in the footer; the footer itself is white or the lightest neutral.",
        mobile: {
            layout: "two-up-links",
            order: ["the object, smaller, above the card", "card: headline, offer, email field, button, small print", "logo + description", "Company + Support side by side, Services + Contact below", "social icons", "bottom row"],
            links: "Two groups to a row, 44px rows; Contact is its own full-width group with tap links.",
            visual: "The object shrinks to about 40% of the card width and sits centred above the card's top edge (overlapping it by 32px), never beside the text.",
            keep: ["offer", "email field", "object"],
            drop: ["the card no longer straddles the page edge: it sits inside the footer with 24px margins"],
            tap: "Email input 16px font, full width; Subscribe button 48px full width under it; phone and email are tel:/mailto: links.",
            tablet: "Object at the card's left as on desktop but 30% smaller; groups three to a row.",
            watch: "The breakout object keeps its desktop size and covers the headline, or the card keeps the negative margin and slides under the section above.",
        },
        motion: "The object floats 6px up and down on a 6s loop (off under reduced motion).",
        a11y: "The email field has a label (visually hidden) and the privacy link is a real link; the object is decorative.",
        wireframe: `        ╭─╮✦
  ┌─────│ │──────────────────────────────┐
  │   ╭─┴─┴─╮     Subscribe and get 20%  │
  │   │ obj │     off your first order    │
──│───╰─────╯     [ email      Subscribe ]│──
  └──────────────────────────────────────┘
 LOGO + about   Company  Support  Services  Contact
 ○ ○ ○ ○        ·····    ·····    ·····     ☎ ✉
 © 2026 Name                 Privacy Terms Legal`,
        bestFor: ["kids-toys", "beauty-skincare", "furniture-home", "fashion-ecommerce", "coffee-cafe"],
        personality: ["friendly", "playful", "clean", "bold", "modern"],
        avoidWhen: "There's no product render or cut-out, or the brand is a service with nothing to hold.",
        studiedFrom: "A home cleaning service with a vacuum leaning out of a blue newsletter card.",
    },
    {
        id: "edge-card-collage",
        family: "edge-card",
        name: "Gradient card with a photo stack",
        summary: "A rounded card with a soft two-colour gradient holds the closing question and one button on the left and two framed photos stacked off-centre on the right; the footer below groups contact, company, services and the newsletter.",
        closing: "cta",
        stage: "light",
        assets: "photo",
        images: 2,
        layers: ["white footer background", "the card: a soft linear gradient between two tints of the brand colours, a 1px border in the stronger tint", "two photos with thick white frames (8–12px), the second offset down-left and overlapping the first", "question, line and button", "four groups and the bottom row"],
        closingBand: "A bold two-line question about growing the business, one line that says what happens next, and one button with an arrow.",
        links: "Get in touch (one line + phone, email, address with icons), Company (3 links), Services (5 underlined links, the services themselves), Stay updated (one line + an email field with a coloured button, then social icons).",
        brand: "Logo sits in the bottom row with the small links, not at the top.",
        extras: ["Underlined service links: they are the offer, so they look like links", "Newsletter with a yellow or brand-coloured button"],
        legal: "Logo + small links (Contact support, FAQ, Privacy, Terms) left, copyright right.",
        type: "One sturdy humanist sans; the card question at 56–64px bold; group headings at 24px.",
        colour: "Gradient between two light tints (yellow into pink, sage into sand); the button uses the deeper tint; the footer stays white.",
        mobile: {
            layout: "accordion-stack",
            order: ["card: question, line, button", "photo stack under the button, inside the card", "Get in touch (open)", "Stay updated (open)", "Company and Services as accordions", "logo + small links", "copyright"],
            links: "Company and Services fold; Get in touch and Stay updated stay open because they are actions.",
            visual: "The two framed photos stay stacked but at 70% of the card width, the front one offset 24px.",
            keep: ["both photos", "underlined services (inside the accordion)"],
            drop: [],
            tap: "Button 52px full width; phone, email and address as 44px tap links; newsletter input 16px with the button below it.",
            tablet: "Card keeps its split; groups two to a row.",
            watch: "Four 14px groups stacked one after another make a 1500px wall of links with the newsletter at the very bottom.",
        },
        motion: "The front photo settles 12px into place when the card enters; no loop.",
        a11y: "Underlined links meet 4.5:1; the photos have real alt text (they show the team).",
        wireframe: `┌─────────────────────────────────────────────┐
│ The outcome, in       ┌────────┐          │
│ one short line.      ┌──│ photo 1│          │
│ What happens next…   │ph│        │          │
│ [ Get started → ]    │2 └────────┘          │
└─────────────────────────────────────────────┘
 Get in touch   Company   Services     Stay updated
 ☎ ✉ ⌖          ·····     _SEO_       [email][Go]
                          _Social_     in ♪ ◎ f
 ▣ Name  Support FAQ Privacy Terms      © 2026`,
        bestFor: ["creative-agency", "law-consulting", "saas", "edtech", "real-estate"],
        personality: ["friendly", "confident", "warm", "modern", "approachable"],
        avoidWhen: "There are no real team or work photos: two stock handshakes kill it.",
        looks: ["gradient"],
        excludeWhen: ["no-photos"],
        studiedFrom: "A digital marketing agency closing on a yellow-to-pink card with two framed team photos.",
    },
    // ---------------- name-floor ----------------
    {
        id: "name-band-subject",
        family: "name-floor",
        name: "Name band with a person in it",
        summary: "The footer card holds the newsletter, links and contact on top; underneath, a brand-colour band carries the name in giant white letters, and a cut-out person stands inside it, in front of most letters and behind one.",
        closing: "newsletter",
        stage: "light",
        assets: "cutout",
        images: 1,
        layers: ["the footer card (white, radius 28px) on a page-coloured background", "the brand-colour band (radius 24px) across the lower half", "the name in white, 20–24vw, spanning the band", "a cut-out person standing in the band whose head and shoulders rise above its top edge", "one letter (the one the person stands behind) repeated in front of them", "a small doodle (a paper plane with a dotted trail) crossing the band's top edge"],
        closingBand: "The newsletter as a pill input with the button inside, top left, with a three-line promise and two trust badges (Licensed, Safe & secure) under it.",
        links: "One group of 5 links and a Get in touch group (address on two lines, phone, email); bottom row: credit, three round social icons, copyright.",
        brand: "The name in the band is the brand; no separate logo at the top.",
        extras: ["Two trust badges with small icons", "Doodle crossing the band's edge"],
        legal: "Credit left, round social icons centred, copyright right.",
        type: "A round, heavy display sans for the name (800–900 weight, tight); body sans for the rest.",
        colour: "The band is the brand colour at full strength; the name is white; the person's clothes should not match the band.",
        mobile: {
            layout: "name-fit",
            order: ["newsletter + promise + badges", "links group", "Get in touch", "the band: name at 23vw on one line (or split onto two lines), person centred in front", "social icons", "credit and copyright on two lines"],
            links: "One 5-link group as 44px rows; Get in touch as tap links.",
            visual: "The person is cropped at the waist and centred; the band is 260–300px tall; the letter in front of them stays the same letter.",
            keep: ["the person", "the doodle", "the badges"],
            drop: [],
            tap: "Email input 16px; the button inside the pill becomes a 48px full-width button under it.",
            tablet: "Name at 20vw, person at the right third as on desktop.",
            watch: "The name at a fixed 300px runs off the screen and the page scrolls sideways; or the person covers the whole name and nobody can read it.",
        },
        motion: "The person rises 20px into place as the band enters; the plane drifts along its trail once.",
        a11y: "The giant name is aria-hidden (the brand is already named in the page); the person is decorative.",
        wireframe: `┌───────────────────────────────────────────────┐
│ ( email          [subscribe] )  Links  Get in touch│
│ promise, 3 lines               ····   address     │
│ ✓ Safe  ✓ Licensed             ····   ☎ ✉  ⌒✈     │
│ ┌─────────────────────────☺──────────────────┐ │
│ │  N A M E   N A M ┃person┃E                  │ │
│ └────────────────────────────────────────────┘ │
│ Credit              (ig)(f)(x)          © 2026 │
└───────────────────────────────────────────────┘`,
        bestFor: ["kids-toys", "edtech", "fitness-gym", "coffee-cafe", "health-clinic"],
        personality: ["playful", "friendly", "warm", "bold", "fun"],
        avoidWhen: "There's no cut-out of a real person from the business, or the hero already uses a subject over a giant name.",
        studiedFrom: "A childcare centre with a father and child standing in the orange name band.",
    },
    {
        id: "name-cropped-baseline",
        family: "name-floor",
        name: "Name cut by the page edge",
        summary: "A short row of links and contact sits above the brand name, which spans the full width in the display face and is cut off by the bottom of the page, so the site ends on the letters.",
        closing: "contact",
        stage: "dark",
        assets: "none",
        images: 0,
        layers: ["the footer background (the darkest step of the page)", "a one-line closing sentence and the email as a link", "two or three short link groups", "the name, 24–28vw, letter-spaced tight, its bottom 12–18% hidden by overflow: hidden"],
        closingBand: "One sentence in the display face at 32–48px ('Have a project? Let's talk') with the email under it as the action.",
        links: "Two or three groups of 3–4 links (Explore, Social), set small and muted, right of the sentence.",
        brand: "The cropped name is the brand block.",
        extras: ["Optional: one live detail (local time, current project)"],
        legal: "Copyright and a credit in one mono row above the name.",
        type: "Display face for the name (a heavy grotesk or a high-contrast serif); mono for the small row.",
        colour: "Name in the page's text colour at 100% or in the accent; everything else muted.",
        mobile: {
            layout: "name-fit",
            order: ["closing sentence", "email link", "groups two to a row", "copyright row", "the name at 26vw, still cropped"],
            links: "Two groups side by side, 44px rows.",
            visual: "No image; the name is sized in vw so the whole word fits the width at 320px.",
            keep: ["the crop at the baseline"],
            drop: ["live detail moves into the copyright row"],
            tap: "Email at 20px, a mailto: link with a 44px tap area.",
            tablet: "Same as desktop with the name at 26vw.",
            watch: "A name set in px or with white-space: nowrap at desktop size scrolls the page sideways on phones.",
        },
        motion: "The name slides up 10% as it enters (clip reveal); static under reduced motion.",
        a11y: "The name is aria-hidden; the email link has visible focus.",
        wireframe: ` Have a project? Let's talk.        Explore  Social
 hello@name.studio                  Work     Instagram
                                    About    LinkedIn
 © 2026 Name · Built in Lahore
█▀▀ █▀█ █▀▄▀█ █▀▀  ← the name, cut by the page edge`,
        bestFor: ["creative-agency", "designer-portfolio", "architecture-studio", "music-artist", "fashion-ecommerce", "developer-tool"],
        personality: ["bold", "editorial", "confident", "minimal", "poster"],
        avoidWhen: "The name is long (more than 10 letters) or not yet known to the visitor.",
        studiedFrom: "The giant-wordmark footer in the layout library and studio sites.",
    },
    // ---------------- statement-close ----------------
    {
        id: "statement-inline-photos",
        family: "statement-close",
        name: "Statement with photos in the words",
        summary: "A dark page closes on a two-line statement with two small photo strips set between its words; under it an inset panel holds the logo, a newsletter, two short link groups, a partner logo and a line drawing.",
        closing: "statement",
        stage: "dark",
        assets: "photo",
        images: 2,
        layers: ["dark page background", "the statement with two 2:1 photo strips (eyes, hands, a detail) set inline at cap height", "an inset panel one step lighter (radius 12px)", "a huge faint line or squiggle running behind the panel's content", "logo, newsletter, groups, partner", "a white line drawing in the panel's corner"],
        closingBand: "Two lines of 4 words at display size, each line with one photo strip set between words (the photos are part of the sentence's rhythm, not a word), then one small line about the impact.",
        links: "Navigation (4 links in two columns), Connect (3 social links as words), and a 'Hosted by' partner logo with a hairline under it.",
        brand: "A heavy rounded wordmark with a two-line slogan under it, the second line indented.",
        extras: ["Newsletter with a one-line reason to subscribe", "Partner or funder logo", "White line drawing (a signpost, a path)"],
        legal: "Copyright and a design credit, 12px, inside the panel.",
        type: "Display sans for the statement (64–88px, tight); the same face smaller for the panel; photos sized to the cap height.",
        colour: "Warm near-black, the panel one step lighter, white type, one strong button colour for Subscribe only.",
        mobile: {
            layout: "two-up-links",
            order: ["statement: each photo strip on its own line between words", "impact line", "logo + slogan", "newsletter", "Navigation + Connect side by side", "partner logo", "copyright and credit"],
            links: "Navigation becomes one column of 4 rows beside Connect; rows 44px.",
            visual: "Photo strips keep their 2:1 shape at the type's cap height (about 40px tall); the squiggle and the line drawing are hidden below 600px.",
            keep: ["photo strips", "partner logo"],
            drop: ["squiggle", "line drawing"],
            tap: "Email input 16px full width, Subscribe 48px under it.",
            tablet: "Statement on two lines at 56px; panel in two columns.",
            watch: "Inline photos at a fixed width push the words off the line; size them in em so they shrink with the type.",
        },
        motion: "Each photo strip wipes open left to right as the line enters (400ms); static under reduced motion.",
        a11y: "Inline photos are decorative (alt=\"\") so the sentence reads cleanly; the partner logo has alt text with the partner's name.",
        wireframe: `   Inclusive [▭eyes▭] Effective
 [▭eyes▭] We deliver results.
     Informed by real life.
 ┌──────────────────────────────────────────┐
 │ wordmark   ∫∫          Stay up to date:   │
 │ slogan     ∫∫          [email ][Subscribe]│
 │ Navigation  Connect    Hosted by: ◐ Logo  │
 │ © 2026      credit                 ⊥ sign │
 └──────────────────────────────────────────┘`,
        bestFor: ["nonprofit", "health-clinic", "law-consulting", "edtech", "creative-agency"],
        personality: ["bold", "human", "confident", "editorial", "moody"],
        avoidWhen: "There are no close-up photos of real people, or the statement is longer than 8 words.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A Canadian mental health nonprofit closing on 'Inclusive / Effective' with eyes set into the words.",
    },
    {
        id: "statement-glow-panel",
        family: "statement-close",
        name: "Glow panel",
        summary: "On a dark page, a large rounded panel lit by a soft glow and two thin curved light lines holds a centred two-line question and one bright button; the footer under it is a calm four-column row with contact details beside icons.",
        closing: "cta",
        stage: "dark",
        assets: "none",
        images: 0,
        layers: ["near-black background with a faint radial glow at the top centre", "the panel: a darker radius-20px card with a 1px warm border", "two thin curved strokes (large ellipses, 1px, the accent at 40%) sweeping in from the panel's lower corners with a small hot spot where they end", "a short accent bar at the panel's top centre", "question, line, button", "footer columns"],
        closingBand: "A two-line question about the result the product gives (bold, 56px), two lines of plain support, one accent button with a soft inner light.",
        links: "Brand (logo, three-line description, four round outline social icons), Company (3 links), Resources (5 links), Get in touch (address, phone, email with small accent icons).",
        brand: "Logo mark in the accent + the name.",
        extras: ["Accent-coloured icons beside the contact lines"],
        legal: "One centred copyright line in the muted colour.",
        type: "A wide or geometric sans for the question; body sans at 16px for links.",
        colour: "Near-black with a warm tint, one accent (orange, electric blue, lime) used only for the glow, the bar, the button and the small icons.",
        mobile: {
            layout: "two-up-links",
            order: ["panel: question (3–4 lines), support line, button", "logo + description", "Company + Resources side by side", "Get in touch", "social icons", "copyright"],
            links: "Company and Resources side by side, 44px rows.",
            visual: "The curved strokes are redrawn tighter (they come in from the bottom corners only) so they don't cross the text.",
            keep: ["glow", "accent bar"],
            drop: ["the long description shortens to one line"],
            tap: "Button 52px full width; contact lines as tel:/mailto: links with 44px rows.",
            tablet: "Panel keeps its shape; Get in touch moves under the two link groups.",
            watch: "Glow layers made with big blurred elements slow phones down: use one radial-gradient on the panel.",
        },
        motion: "The hot spots at the ends of the strokes pulse slowly (4s); off under reduced motion.",
        a11y: "The panel's text reaches 4.5:1 over the glow; the strokes are decorative.",
        wireframe: ` ┌──────────────────═══──────────────────────┐
 │ ╲        One line on the outcome,       ╱ │
 │  ╲        with a number in it.         ╱  │
 │   ╲     support line, two lines       ╱   │
 │    ✶          [ Get started ]        ✶    │
 └───────────────────────────────────────────┘
  ✶ Name         Company   Resources  Get in touch
  description    ·····     ·····      ⌖ ☎ ✉
  (f)(ig)(x)(in)
            © 2026 Name. All rights reserved.`,
        bestFor: ["saas", "ai-product", "developer-tool", "fintech"],
        personality: ["technical", "futuristic", "confident", "dramatic", "modern"],
        avoidWhen: "The page is light and calm; a glowing panel then reads as a different site.",
        studiedFrom: "An AI sales platform closing on an orange-lit dark panel.",
    },
    // ---------------- app-close ----------------
    {
        id: "app-fan-screens",
        family: "app-close",
        name: "App screens in a fan",
        summary: "A serif headline and two store badges sit over a fan of five real app screens, tilted outward and fading into the page colour at the bottom; a plain footer with contact details follows.",
        closing: "app",
        stage: "light",
        assets: "ui",
        images: 0,
        layers: ["page background (a warm light neutral)", "five phone screens in a fan: the centre one upright and in front, the others rotated ±8° and ±16° and stepping back", "a gradient from transparent to the page colour over the lower third of the screens", "headline, line, badges", "footer"],
        closingBand: "A serif headline naming what the app does ('Your whole trip in one app'), two short lines on what it does, and the two official store badges side by side.",
        links: "Brand (logo, three-line story, social icons in soft tinted squares), two groups (Quick links, Support) of 4, Contact Us with address, phone and email beside icons.",
        brand: "Logo mark + name, small.",
        extras: ["Official App Store and Google Play badges at the same height", "Real app screens, not mock-ups with lorem text"],
        legal: "One centred copyright line under a hairline.",
        type: "High-contrast serif for the headline at 56–64px; body sans for everything else.",
        colour: "The screens carry the brand colour; the footer is the page colour with icons in a soft tint of the brand.",
        mobile: {
            layout: "two-up-links",
            order: ["headline", "line", "store badges side by side (each about 46% wide)", "three screens: the centre one and two edges peeking", "logo + story", "two groups side by side", "Contact", "social icons", "copyright"],
            links: "Quick links + Support side by side; Contact full width with tap links.",
            visual: "Only three screens on phones: the centre one at 62% of the width, the two others half hidden behind it; the fade stays.",
            keep: ["both badges", "the fade"],
            drop: ["the two outer screens"],
            tap: "Badges link straight to the stores at 48px tall; contact lines tel:/mailto:.",
            tablet: "Five screens at 70% size; groups three to a row.",
            watch: "Five tilted screens squeezed into 375px become slivers, and tilted elements overflow sideways: clip the fan's container.",
        },
        motion: "The side screens fan out from behind the centre one as the band enters (desktop only).",
        a11y: "Badges have alt text naming the store; the screens are decorative or have one shared description.",
        wireframe: `     Your whole trip in one app
   Flights, hotels and visas in a few taps.
   [▶ Google Play]   [ App Store]
     ╱▭╲  ╱▭▭╲ │▭▭▭│ ╱▭▭╲  ╱▭╲
    (screens fade into the page)
 ✈ Name      Quick links  Support     Contact us
 story…      ·····        ·····       ⌖ ☎ ✉
 ▢ ▢ ▢ ▢
 ─────────────── © 2026 Name ───────────────`,
        bestFor: ["hotel-travel", "fintech", "fitness-gym", "edtech", "restaurant", "ai-product"],
        personality: ["friendly", "modern", "clean", "warm", "optimistic"],
        avoidWhen: "There's no app, or the app screens are not ready to show.",
        looks: ["gradient"],
        studiedFrom: "A travel booking app closing on a fan of orange app screens.",
    },
    // ---------------- visit-info ----------------
    {
        id: "visit-quote-band",
        family: "visit-info",
        name: "Quote band, then the facts",
        summary: "A wide nature photo band carries one short quote; the dark footer under it puts the phone and email in large type opposite the logo, then four columns: about, opening hours, address and social links.",
        closing: "quote",
        stage: "dark",
        assets: "photo",
        images: 1,
        layers: ["a photo band 280–340px tall (bamboo, leaves, water) with a 30% dark wash", "the quote centred on it with the author's name", "the near-black footer", "logo + tagline left, phone and email large right", "two hairlines framing the four columns", "the bottom row"],
        closingBand: "One quote of under 30 words that says what the practice is about, centred in white at 24px, the author under it.",
        links: "About (two lines), Open hours (one line per day group), Address (three lines, linked to a map), Follow us (three social links as words).",
        brand: "Logo + a one-line description of the school or practice.",
        extras: ["Phone and email at 22–24px, right-aligned, as the biggest text in the footer"],
        legal: "Copyright left, Privacy and Terms right.",
        type: "A calm sans throughout; the quote in a bolder weight; hours in the tabular figures of the body face.",
        colour: "Near-black with a green or warm tint taken from the photo; white text; muted grey for hours and address.",
        mobile: {
            layout: "one-column",
            order: ["photo band with the quote (taller, 320px)", "logo + description", "phone and email, large, left-aligned", "Open hours", "Address", "About", "Follow us", "bottom row"],
            links: "No accordions: hours, address and phone are what people came for, so they stay open; Follow us as three 44px rows.",
            visual: "The band crops to the centre of the photo, taller than on desktop so the quote fits on 5–6 lines.",
            keep: ["quote", "all four columns"],
            drop: [],
            tap: "Phone and email as tel:/mailto: links at 20px with 48px tap height; the address opens a map.",
            tablet: "Phone and email under the logo; columns two by two.",
            watch: "The hours and address get folded into accordions or pushed below 'About', and the one thing a visitor needed is hidden.",
        },
        motion: "None beyond hover states; the quote fades in once.",
        a11y: "Hours in a <dl> or <table>; the quote in <blockquote> with <cite>.",
        wireframe: `▒▒▒▒▒▒▒▒▒▒▒▒ (bamboo photo) ▒▒▒▒▒▒▒▒▒▒▒▒
▒▒   "Your quality of life is not…"   ▒▒
▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ author ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
 FORM                          +1 234 567 89 00
 Tai chi & qigong school            info@form.com
 ────────────────────────────────────────────
 About us   Open hours     Address     Follow us
 two lines  Mon 8am–5pm    street      Facebook
 ────────────────────────────────────────────
 Copyright                         Privacy Terms`,
        bestFor: ["fitness-gym", "health-clinic", "beauty-skincare", "restaurant", "coffee-cafe", "law-consulting"],
        personality: ["calm", "natural", "quiet", "trustworthy", "warm"],
        avoidWhen: "The business has no opening hours or address (an online product).",
        excludeWhen: ["online-only"],
        studiedFrom: "A tai chi and qigong school closing on a bamboo photo and a quote.",
    },
    {
        id: "visit-map-hours",
        family: "visit-info",
        name: "Drawn map and today's hours",
        summary: "The footer is a visit card: a big 'Find us' with the address beside a simple drawn map with one pin, and an hours table with today's row highlighted, a 'Book a table' button and 'Get directions'.",
        closing: "contact",
        stage: "brand",
        assets: "none",
        images: 0,
        layers: ["the footer in a deep brand colour", "a drawn map (SVG: 3–5 streets as thick lines, one landmark name, a pin in the accent) in a rounded frame", "'Find us' heading, address, phone", "hours table with today's row highlighted", "two actions", "bottom row"],
        closingBand: "A big 'Find us' (or 'Come in') heading with the address as two lines under it and the neighbourhood named.",
        links: "Hours table (7 rows or grouped days), one small group of 3–4 site links, social as words.",
        brand: "Logo small in the bottom row; the footer is about the place, not the brand.",
        extras: ["Today's row highlighted by script (server-safe default: no highlight)", "'Open now' or 'Closed, opens 8am' badge"],
        legal: "Logo, copyright and a credit for the map data if a real map is used.",
        type: "Display face for 'Find us'; tabular figures for hours so the times line up.",
        colour: "Deep brand colour (espresso, forest, oxblood) with cream text; the pin and today's row in the accent.",
        mobile: {
            layout: "one-column",
            order: ["Find us + address", "Open now badge", "Get directions + Book buttons", "the map, full width, 200px tall", "hours table", "site links", "bottom row"],
            links: "Site links as 44px rows; hours stay open as a table.",
            visual: "The drawn map gets a phone version: fewer streets, the pin centred, 16:10.",
            keep: ["map", "hours", "Open now badge"],
            drop: [],
            tap: "Two buttons at 48px, half width each (Directions opens the maps app with the address; Book opens the booking page); the phone number is a tel: link.",
            tablet: "Map and hours side by side, buttons under the address.",
            watch: "An embedded live map iframe traps the scroll on phones (the page stops scrolling when a thumb lands on the map); use a drawn map or a static image that links out.",
        },
        motion: "The pin drops in once; nothing else.",
        a11y: "The map is an image with alt text naming the address and a nearby landmark; hours in a <table> with a caption.",
        wireframe: `┌─────────────────────────────────────────────┐
│ Find us              ┌───────────────┐ Mon–Fri 8–22│
│ 12 Main Boulevard    │ ═══╪═══ 📍    │ Sat   9–23  │
│ Gulberg, Lahore      │    ║  park    │►Sun   9–20  │
│ ● Open now           └───────────────┘             │
│ [ Get directions ] [ Book a table ]                │
│ Menu  Story  Jobs       Instagram  ·  © 2026 Name  │
└─────────────────────────────────────────────┘`,
        bestFor: ["restaurant", "coffee-cafe", "health-clinic", "fitness-gym", "beauty-skincare", "hotel-travel"],
        personality: ["warm", "friendly", "crafted", "trustworthy", "natural"],
        avoidWhen: "The business has no place people visit.",
        studiedFrom: "Café and clinic footers that put the visit details first; the local-business pages in the niche studies.",
    },
    // ---------------- quiet-line ----------------
    {
        id: "quiet-email-headline",
        family: "quiet-line",
        name: "The email is the headline",
        summary: "The footer is one huge line: the contact email in the display face at the largest size on the page, with an underline that draws in on hover, and a small row of social links and the copyright under it.",
        closing: "contact",
        stage: "light",
        assets: "none",
        images: 0,
        layers: ["the footer background (the page colour or one step darker)", "a small label ('New projects' or 'Say hello')", "the email at 8–11vw", "one small row: socials, location, copyright"],
        closingBand: "The email address itself, preceded by a 3-word label.",
        links: "No link groups: 3–4 social links as words in the small row.",
        brand: "None at the bottom; the email carries the name.",
        extras: ["Optional availability line ('Booking from March')"],
        legal: "Location, copyright and a credit in one mono row.",
        type: "The display face at the largest size on the page, tight tracking; mono for the row.",
        colour: "Text colour on the page colour; the underline in the accent.",
        mobile: {
            layout: "one-column",
            order: ["label", "the email, broken at the @ onto two lines", "availability", "socials as 44px rows", "copyright row"],
            links: "Socials as a short list of rows.",
            visual: "No image: the address itself is the visual, wrapped after the @ so each half fills the width.",
            keep: ["the size contrast"],
            drop: [],
            tap: "The whole email is one mailto: link; on phones it breaks after the @ (a <wbr> or two spans) so it never overflows.",
            tablet: "The email on one line at 9vw.",
            watch: "A long email at a fixed size overflows the screen; size it in vw and allow the break at the @.",
        },
        motion: "The underline draws left to right on hover (300ms); nothing on scroll.",
        a11y: "The link text is the address itself; visible focus ring.",
        wireframe: ` NEW PROJECTS
 hello@name.studio
 ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾
 Booking from March
 Instagram  LinkedIn  Behance     Lahore · © 2026`,
        bestFor: ["designer-portfolio", "photographer-portfolio", "creative-agency", "architecture-studio", "wedding", "music-artist"],
        personality: ["minimal", "confident", "editorial", "quiet", "bold"],
        avoidWhen: "The site has many pages people need to find from the footer.",
        studiedFrom: "Studio and portfolio sites, and the 'huge footer with the contact email' direction note.",
    },
    {
        id: "quiet-next-page",
        family: "quiet-line",
        name: "Next page link",
        summary: "The footer mostly is a large link to the next page ('Next: Our process →') that continues the reading, with the email and copyright in one small line under it.",
        closing: "none",
        stage: "light",
        assets: "none",
        images: 0,
        layers: ["the page background", "a hairline", "small label 'Next'", "the next page's title at display size with an arrow", "one small line: email, socials, copyright"],
        closingBand: "No band: the next-page link is the last thing to read.",
        links: "Only the next-page link and 2–3 small links in the bottom line.",
        brand: "None; the page title carries it.",
        extras: ["The next page's image appears beside the cursor on hover (desktop only)"],
        legal: "Email, socials and copyright in one 14px line.",
        type: "The display face for the next page's title at 6–9vw.",
        colour: "Page colours only.",
        mobile: {
            layout: "one-column",
            order: ["label", "next page title (2 lines max)", "arrow", "small line wraps to 2 lines"],
            links: "The next-page link is a full-width block with a 64px+ tap area.",
            visual: "No hover image on phones.",
            keep: ["the big link"],
            drop: ["hover image"],
            tap: "The whole block is the link.",
            tablet: "Same as desktop at 8vw.",
            watch: "Hover-only previews do nothing on touch; the link must stand on its own.",
        },
        motion: "The arrow moves 8px right on hover.",
        a11y: "The link has the next page's name as its text ('Next: Our process'); the arrow is aria-hidden.",
        wireframe: ` ─────────────────────────────────────────
 NEXT
 Our process  →
 hello@name.com  ·  Instagram  ·  © 2026`,
        bestFor: ["architecture-studio", "designer-portfolio", "creative-agency", "photographer-portfolio", "law-consulting"],
        personality: ["editorial", "minimal", "calm", "literary", "quiet"],
        avoidWhen: "It's a one-page site with no next page.",
        excludeWhen: ["one-page"],
        studiedFrom: "The next-page footer in the layout library.",
    },
    {
        id: "quiet-clock-locations",
        family: "quiet-line",
        name: "Live clocks and places",
        summary: "A large tagline, then the studio's cities side by side, each with its live local time in mono and a contact line, and a row of social links.",
        closing: "contact",
        stage: "dark",
        assets: "none",
        images: 0,
        layers: ["the footer background", "tagline at 4–5vw", "two or three city blocks: city name, live time, address line, email", "social row", "bottom line"],
        closingBand: "A tagline of under 8 words that sounds like the studio, then the cities.",
        links: "Socials as words; 2–3 site links in the bottom line.",
        brand: "Wordmark small in the bottom line.",
        extras: ["Live clocks per city (Intl.DateTimeFormat with the city's time zone)"],
        legal: "Wordmark, copyright and a credit.",
        type: "Display face for the tagline; mono for the clocks so the digits don't jump.",
        colour: "Dark with one accent for a dot that blinks with the seconds.",
        mobile: {
            layout: "one-column",
            order: ["tagline", "each city as a block: name, time, address, email", "socials as rows", "bottom line"],
            links: "Socials as 44px rows.",
            visual: "No image: the live clocks and city names carry the section, one city per row.",
            keep: ["clocks"],
            drop: [],
            tap: "Each email is a mailto: link and each address opens a map.",
            tablet: "The three cities sit side by side in one row, the links in a line below.",
            watch: "Clocks that tick every second re-render the whole footer if built carelessly; update only the text node.",
        },
        motion: "The seconds dot blinks; off under reduced motion.",
        a11y: "Clocks are labelled ('Local time in Lahore') and not announced every second (no aria-live).",
        wireframe: ` We make things people keep.
 LAHORE  14:32:07 ●     LONDON  10:32:07 ●
 street, city           street, city
 hello@…                london@…
 Instagram  LinkedIn  Dribbble
 NAME   © 2026`,
        bestFor: ["creative-agency", "developer-tool", "architecture-studio", "law-consulting"],
        personality: ["technical", "playful", "precise", "confident", "modern"],
        avoidWhen: "The business is in one place and the time there doesn't matter to the visitor.",
        excludeWhen: ["single-location"],
        studiedFrom: "The live-clock footer in the layout library and agency sites.",
    },
    // ---------------- directory ----------------
    {
        id: "directory-newsletter",
        family: "directory",
        name: "Newsletter over a directory",
        summary: "The newsletter with a real reason to join comes first, then five or six named link groups for a large site, a region and currency selector, payment icons and a short legal line.",
        closing: "newsletter",
        stage: "light",
        assets: "none",
        images: 0,
        layers: ["the footer background one step darker than the page", "newsletter row: reason + field", "link groups", "selector, payment icons", "legal small print"],
        closingBand: "One line with the reason to subscribe (early access to drops, one recipe a week) and an inline email field.",
        links: "Five or six groups named for what people look for (Shop, Help, Orders, About, Stores), 4–7 links each, 14px.",
        brand: "Logo small at the start of the legal row.",
        extras: ["Region and currency selector", "Payment method icons", "App badges (optional)"],
        legal: "Logo, copyright, company number or licence, and legal links.",
        type: "Body sans at 14px for links, 13px for the small print; group headings in the body face at 14px semibold.",
        colour: "Neutral; the newsletter button in the brand colour.",
        mobile: {
            layout: "accordion-stack",
            order: ["newsletter reason + field + button", "each link group as an accordion", "region selector", "payment icons", "legal small print"],
            links: "All groups fold into accordions with 52px headers and a + that turns into ×; one open at a time is optional.",
            visual: "No image: payment marks and the country selector are the only graphic parts.",
            keep: ["selector", "payment icons"],
            drop: ["app badges move under the newsletter"],
            tap: "Email input 16px full width with the 48px button under it; selector is a native <select> at 48px.",
            tablet: "Three groups per row, no accordions.",
            watch: "Six open groups stacked make the footer 3000px long on a phone and bury the newsletter's button.",
        },
        motion: "Accordions open with a 250ms height transition; instant under reduced motion.",
        a11y: "Accordions are <details>/<summary> or buttons with aria-expanded; the selector has a label.",
        wireframe: ` Early access to new drops.   [ email          ][ Join ]
 Shop      Help       Orders     About     Stores
 ·····     ·····      ·····      ·····     ·····
 ·····     ·····      ·····      ·····
 [ Pakistan · PKR ▾ ]           VISA ▭ ▭ ▭
 ▣ Name © 2026 · Reg. 12345    Privacy Terms Cookies`,
        bestFor: ["fashion-ecommerce", "furniture-home", "jewelry", "beauty-skincare", "fintech", "event-conference"],
        personality: ["clean", "trustworthy", "neutral", "corporate", "precise"],
        avoidWhen: "The site has fewer than 15 pages; a directory then is padding.",
        excludeWhen: ["few-pages"],
        studiedFrom: "The newsletter-directory footer in the layout library and large e-commerce sites.",
    },
];
export const getFooter = (id) => FOOTERS.find((f) => f.id === id);
export const footerFamilyOf = (f) => FOOTER_FAMILIES.find((x) => x.id === f.family);
