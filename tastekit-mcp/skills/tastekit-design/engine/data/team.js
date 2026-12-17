// The team catalog. A team (about, meet the team, our doctors, the partners, the kitchen, our story) is the section
// that says who is behind the business: whose hands the visitor's money, health, case or dinner is in. The AI
// default is four stock-photo circles with "John Doe, CEO" and a LinkedIn icon, or a grid of identical smiling
// headshots that hides who actually does the work. Real sites pick the shape that fits who is behind it: one founder
// writing in their own voice, a small crew in one photo, credentialed professionals with registration numbers and
// specialities, a chef in a working kitchen, a studio that leads with its values, a family business with its years,
// backers who lend weight, a team that is hiring. Each recipe is that shape, what it needs from the client (above
// all: real photos of the real people, or none at all), how each person is shown, and its phone plan.
// Studied from 836 Dribbble shots (25 searches: team section, meet the team, team page, about us page, our team
// website, team members ui, founder story, about page design, team landing page, doctors team website, clinic
// doctors page, law firm team, attorney profile, chef restaurant about, agency team page, startup about page team,
// investors advisors, company timeline about, trainer profile, team grid hover, team mobile, team card, speakers
// section, leadership team, our story about), about 140 looked at closely on contact sheets, about 80 ideas noted,
// plus the team patterns in the layout library and the niche studies.
//
// Rules that hold for every recipe:
//  - Real people only, with their real names and roles. Never stock photos posing as staff, never AI-generated faces,
//    never "John Doe". No photos yet: initials, a commissioned drawing, or words first, never a grey silhouette.
//  - Credentials are the real ones, written as the regulator or bar writes them (PMDC registration number, FCPS,
//    Advocate High Court with year of enrolment), and only from the brief or the client. Never invent a degree.
//  - The bio says what the person does for the visitor, in one or two sentences, not a list of adjectives.
//  - Whatever opens a bio is a real button that works with the keyboard; nothing is hidden behind hover only.
export const TEAM_PHONE_LAYOUTS = {
    "grid-2": "Two portraits per row (each about 160px wide, 4:5), name and role under each; tapping a person opens their bio in a bottom sheet with a close button and the face at the top.",
    "swipe-row": "One person per card, about 80% of the screen wide, in a scroll-snap row so the next card peeks, with a count and 44px arrow buttons; the action (book, profile) sits inside each card.",
    "sheet-list": "One column of 64px rows: a 44px face or initials, name, role and the key credential; the whole row is the button and opens the full profile in a sheet that slides up.",
    "card-stack": "Full-width cards stacked one under the other, each complete on its own (face, name, credentials, the one action at 48px); no grid squeezed into the width.",
    "chips-list": "Filter chips (speciality, location, group) in one horizontal row that sticks under the site bar, over a list of 64px person rows that filters in place with a count.",
    "story-stack": "Editorial order: the big photo first (cropped 4:5 on the face or the hands), then the words at 17px, then the smaller photos as a peeking swipe strip with captions.",
    rail: "A vertical rail down the left edge with a dot per year or person; each entry is the year or name in bold, one or two lines, and an optional photo full width under it.",
    "open-stack": "Words only, stacked: role or group as a small label, the names under it at 18–20px, a hairline between groups; nothing to tap except real links.",
};
/** Rules every team section follows on phones, whatever its recipe. */
export const TEAM_PHONE_RULES = [
    "Never more than two portraits across at 375px; four in a row makes every face a thumbnail nobody can read.",
    "Bios never depend on hover: the person (photo and name together) is one button at least 44px tall that opens the bio in a bottom sheet or expands it in place, with a visible close and Esc.",
    "Bottom sheets take at most 90% of the screen height, scroll inside, keep the face and name pinned at the top, and lock the page behind them; closing returns focus to the person tapped.",
    "Swipe rows of people use scroll-snap with the next card peeking, a count ('2 / 6') and 44px arrow buttons; nothing else on the section scrolls sideways.",
    "Portraits get a phone crop centred on the face (object-position on the eyes), 4:5 or 1:1, never a wide group photo squeezed to 120px tall: a group photo goes full width and its names become a numbered list under it.",
    "Credentials, registration numbers and specialities stay visible on the phone, at 14px or larger; they are the reason the section exists for a clinic or a firm.",
    "Actions on a person (Book with Dr Ayesha, Call, WhatsApp, Email) are 48px buttons or 44px rows; tel:, mailto: and wa.me links, not copy-only text.",
    "Filter chips are 44px tall in one row that scrolls sideways and sticks under the site bar; the count of people shown updates as they filter.",
    "Long rosters (more than 8 people) show 6 and a 'Show all 24' button, or fold by group, rather than an endless column.",
];
/** The phone rules in one line, for the spec. */
export const TEAM_PHONE_SUMMARY = "max 2 portraits across; bios open in a bottom sheet from a 44px+ button, never hover; face-centred 4:5 crops; group photo full width with names listed under; credentials stay at 14px+; 48px actions with tel:/wa.me; 44px sticky chips; 8+ people show 6 + 'Show all'; no sideways scroll except a peeking swipe row.";
/** Rules every team section keeps: real people, real credentials, honest photos, accessible bios. */
export const TEAM_HONESTY_RULES = [
    "Real people only: the names and roles of the people who actually do the work. Never stock photos posing as staff, never AI-generated faces, never placeholder names ('John Doe', 'Jane Smith').",
    "No real photos yet: use a recipe that doesn't need faces (initials, a commissioned drawing in one style, a words-first roster, a letter with a signature) and say so to the client; never a grey silhouette and never a borrowed face.",
    "Credentials are copied from the client, written as the regulator writes them (MBBS, FCPS, PMDC registration number; Advocate High Court with enrolment year; ACCA; RIBA), with the issuing body. Never invent or round up a degree, an award or a year.",
    "One photographer's light for everyone: the same crop, background and colour treatment across all portraits, or a group photo; a mix of selfies and studio shots reads as fake.",
    "Bios say what the person does for the visitor, in one or two sentences with something specific (what they treat, which cases they take, the dish they're known for), not 'passionate team player'.",
    "Every person is one link or button (photo and name together) with alt text that names them; nothing is revealed on hover alone; bio sheets are dialogs with a visible close, Esc and focus returned on close.",
    "Advisors, investors and partners only with their permission and only real ones; a logo of a fund that didn't invest, or a 'backed by' row of famous names who aren't, is a lie the visitor can check.",
];
export const TEAM_FAMILIES = [
    { id: "faces", name: "Faces, done right", idea: "When there are real portraits of everyone: a grid whose bios open in a sheet, an offset wall of portraits for a studio, a list of names that shows each face on focus, one person at a time in a spotlight, or a line-up of speakers by billing." },
    { id: "credentials", name: "Credentials first", idea: "For doctors, lawyers and other licensed people: the registration, the qualifications and the specialities carry the section, with or without a photo, and the visitor can book or call the right person." },
    { id: "founder", name: "One person, or a few", idea: "When the business is one founder, two partners or a handful of people: a letter in the founder's voice with a signature, one group photo with every name, or a duo portrait with a shared note." },
    { id: "craft", name: "People at work", idea: "Show the work being done rather than posed faces: a chef in the kitchen with the story of the food, a collage of the team at work, trainers in action with the classes they teach." },
    { id: "story", name: "The story behind it", idea: "When the history or the beliefs are the point: a timeline of the years with the people who shaped them, or a studio's values with the team as a strip under them." },
    { id: "words", name: "Words first, no faces", idea: "When there are no photos, or the names matter more than the faces: a roster set like film credits, initials in coloured monograms, or portraits drawn in one consistent hand." },
    { id: "circle", name: "The wider circle", idea: "The people around the team: advisors and investors who lend weight, a board and staff grouped as a nonprofit must show them, or the roles open now for people who want to join." },
];
export const TEAM_RECIPES = [
    // ---------------- faces ----------------
    {
        id: "portrait-grid-sheet",
        family: "faces",
        name: "Portrait grid, bios in a sheet",
        summary: "A grid of matching 4:5 portraits, four across, with name and role under each; clicking a person opens their bio, credentials and links in a side sheet, so the grid stays calm.",
        show: "portraits",
        interaction: "open",
        stage: "light",
        photo: "needs",
        needs: ["people", "photos", "bios"],
        images: 8,
        holds: [4, 16],
        layers: ["the page", "the head: label, title, one line on who they are", "the grid of portraits, one light and crop", "name and role under each", "the bio sheet sliding in from the right when a person is chosen"],
        head: "A small label ('The team'), a two-line title that says what the people do for the visitor ('The twelve people who ship Ledgerly'), and one line with how big the team is and where they sit.",
        item: "Portrait 4:5 with 8px radius, the same background for everyone; name 18px semibold, role 15px muted under it; the whole figure is one button. The sheet: portrait, name, role, 2–3 sentence bio, location, one or two real links.",
        grid: "12 columns; head in 5 at the top left; the grid 4 across with 24px gaps and 48px between rows; 8 people fill two clean rows (avoid an orphan of one).",
        type: "Title in the display face 48–56px; names in the body face 18px semibold; roles 15px regular in a muted ink.",
        colour: "Portraits carry the colour: one background colour (or one photographer's grey) for all; the page stays quiet ink on paper; the focus ring in the accent.",
        people: "Name and real role ('Head of support', not 'Customer happiness ninja'); the bio says what they do for the customer in two sentences. No photos for everyone: don't mix faces and blanks, use initials-monograms instead.",
        mobile: {
            layout: "grid-2",
            order: ["label and title", "portraits two across with name and role", "'Show all 12' when there are more than 8"],
            people: "Name 16px, role 14px under each portrait; tapping opens the bio in a bottom sheet with the portrait at the top.",
            visual: "Portraits 4:5, cropped on the eyes, about 160px wide.",
            keep: ["the same crop for everyone", "name and role under every face"],
            drop: ["the side sheet (it becomes a bottom sheet)"],
            tap: "Each portrait and name is one button, 44px+ tall; the sheet's close button is 44px; Show all is a 48px button.",
            tablet: "Three across; the sheet slides from the right at 420px wide.",
            watch: "Four across at 375px turns faces into 70px stamps; two across, and show six before 'Show all'.",
        },
        motion: "Portraits fade up in a 60ms stagger as the grid enters; the sheet slides in 280ms with the page dimmed; with reduced motion it simply appears.",
        a11y: "Each person is a <button> wrapping the image and name (alt names them) with aria-haspopup=\"dialog\"; the sheet is a <dialog> labelled by the name, Esc closes it, focus returns to the person.",
        wireframe: `THE TEAM
The twelve people who ship Ledgerly.      Lahore and remote, since 2019.
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐      ┌─ sheet ────────────┐
│ face │ │ face │ │ face │ │ face │      │ [face]             │
└──────┘ └──────┘ └──────┘ └──────┘      │ Hamza Qureshi      │
Hamza Q.  Mehwish A. Bilal R.  Zara K.   │ Head of support    │
Head of   Product    Backend   Design    │ Answers every bank │
support   lead       engineer            │ reconciliation...  │`,
        bestFor: ["saas", "developer-tool", "fintech", "real-estate", "edtech", "event-conference", "fitness-gym", "ai-product"],
        personality: ["clear", "friendly", "modern", "human", "calm"],
        avoidWhen: "Some people have no photo, or the photos are a mix of selfies and studio shots; a grid shows every gap.",
        excludeWhen: ["no-faces"],
        studiedFrom: "Team grids with matching coloured backgrounds and name/role under each, and team pages where a click opens a profile drawer instead of flipping a card on hover.",
    },
    {
        id: "offset-portrait-wall",
        family: "faces",
        name: "Offset wall of portraits",
        summary: "Tall black-and-white portraits in three or four columns that start at different heights, with a large statement in the empty corner; each portrait carries the name and role in small caps on the photo's edge.",
        show: "portraits",
        interaction: "static",
        stage: "light",
        photo: "needs",
        needs: ["people", "photos"],
        images: 7,
        holds: [5, 12],
        layers: ["the page", "a big statement set in the empty top-left corner", "portrait columns offset by 80–160px", "name and role in small caps on each portrait's lower edge"],
        head: "The statement is the head: one or two sentences in the display face about how the studio works ('Nine people, one table, no account managers.').",
        item: "Portrait 3:4, black and white or one duotone; name and role in 12px caps on a paper strip along the bottom edge, or under the photo.",
        grid: "Four columns of 300px; column 1 starts low under the statement, columns 2–4 start 0, 120px and 60px down; 32px gutters; the wall runs about 1.3 screens tall.",
        type: "Statement in the display face 56–72px, tight; names 12px caps mono with wide tracking.",
        colour: "Monochrome portraits against warm paper; one accent only for the statement's last word or the link to careers.",
        people: "Names and roles only; the wall is about the group's character, not bios. Under five people, use a small-team photo instead.",
        mobile: {
            layout: "grid-2",
            order: ["the statement", "portraits two across, the right column starting 40px lower", "the careers or about link"],
            people: "Name and role in 11px caps under each portrait.",
            visual: "Portraits 3:4, about 160px wide, black and white.",
            keep: ["the offset (smaller, 40px)", "black and white"],
            drop: ["the third and fourth columns", "names on the photo edge (they move under the photo)"],
            tap: "Nothing to tap but a 48px link to the studio page.",
            tablet: "Three offset columns; the statement on top.",
            watch: "Names set on the photo edge at 375px become unreadable; move them under.",
        },
        motion: "Each column drifts at a slightly different speed (parallax of 20–40px) as the page scrolls; off with reduced motion.",
        a11y: "Each portrait's alt names the person and role; the statement is the section's h2; parallax is decoration only.",
        wireframe: `Nine people, one table,          ┌────┐
no account managers.     ┌────┐  │    │  ┌────┐
                ┌────┐   │    │  │    │  │    │
                │    │   │    │  └────┘  │    │
                │    │   └────┘  SANA M.  └────┘
                └────┘   ALI R.  WRITER   OMER K.
                HIBA N.  DESIGN           MOTION`,
        bestFor: ["creative-agency", "architecture-studio", "music-artist", "designer-portfolio"],
        personality: ["editorial", "bold", "confident", "minimal", "artistic"],
        avoidWhen: "The portraits are casual or inconsistent; the wall makes every mismatch obvious.",
        excludeWhen: ["no-faces"],
        studiedFrom: "Agency and studio about pages with staggered tall monochrome portraits and a large statement in the corner, names in small caps on the image edge.",
    },
    {
        id: "hover-name-list",
        family: "faces",
        name: "Name list that shows each face",
        summary: "A big ruled list of names in the display face with role and city in columns; moving to a name (mouse or keyboard focus) shows that person's portrait beside the list. Without photos, the list stands on its own.",
        show: "list",
        interaction: "reveal",
        stage: "dark",
        photo: "optional",
        needs: ["people"],
        images: 6,
        holds: [5, 20],
        layers: ["the page", "a framed portrait slot on the right (empty until a name is chosen)", "the ruled list of names", "role and city columns on each row"],
        head: "A short label and a one-line title ('Who you'll work with'), small, so the names are the display type.",
        item: "Row 72–84px: name at 40–48px in the display face, role and city in 14px columns at the right; the active row brightens and the portrait (4:5, 360px wide) shows in the fixed slot.",
        grid: "The list in 8 columns, the portrait slot in 3 on the right, sticky; rows ruled with hairlines.",
        type: "Names in the display face 40–48px; roles 14px mono caps; the title small (24px).",
        colour: "Dark ground, names in a dimmed paper colour, the active name at full white; the portrait in colour or duotone.",
        people: "Names and roles; a one-line bio can sit in the portrait slot under the photo. No photos: drop the slot and let the names and roles carry it.",
        mobile: {
            layout: "sheet-list",
            order: ["title", "names as rows with a 44px face at the left (or initials)", "tap a row for the bio sheet"],
            people: "Name 22px, role and city 13px under it; the face moves into the row.",
            visual: "A 44px round face per row; the big portrait only in the sheet.",
            keep: ["the big names", "the ruled rows"],
            drop: ["the sticky portrait slot (the face moves into each row)", "the role columns (they stack under the name)"],
            tap: "Each row is a 64px button that opens the sheet.",
            tablet: "The list full width with a 56px face in each row.",
            watch: "A reveal-on-hover portrait does nothing on a phone; put the face in the row.",
        },
        motion: "The portrait cross-fades (180ms) and nudges 8px toward the active row; with reduced motion it swaps instantly.",
        a11y: "Rows are links or buttons; the portrait appears on :focus-visible as well as hover and is aria-hidden (each row's name is the label); the reveal is decoration, nothing is only in it.",
        wireframe: `WHO YOU'LL WORK WITH
─────────────────────────────────────────  ┌────────┐
Sana Mirza              WRITER    LAHORE    │        │
─────────────────────────────────────────  │  face  │
Ali Raza   ◀ active     DESIGN    KARACHI   │        │
─────────────────────────────────────────  └────────┘
Omer Khalid             MOTION    LAHORE    Ali leads identity.`,
        bestFor: ["creative-agency", "architecture-studio", "designer-portfolio", "law-consulting"],
        personality: ["editorial", "bold", "confident", "modern", "dramatic"],
        avoidWhen: "The client needs visitors to see every face at once (a clinic choosing a doctor).",
        studiedFrom: "Studio sites with huge name lists where the portrait follows the hovered row; translated here to focus as well as hover, and to faces in the rows on phones.",
    },
    {
        id: "spotlight-slider",
        family: "faces",
        name: "One person at a time",
        summary: "A numbered list of names on the left; the chosen person fills the right with a large portrait, their credentials and a quote in their own words, so each senior person gets a full introduction.",
        show: "portraits",
        interaction: "switch",
        stage: "light",
        photo: "needs",
        needs: ["people", "photos", "bios"],
        images: 4,
        holds: [2, 6],
        layers: ["the page", "the numbered name list on the left", "the large portrait on the right", "name, role and credentials beside the portrait", "a quote in the person's words"],
        head: "'The people behind Shifa' style title over the list, small label above.",
        item: "List row: '01 / Dr Ayesha Malik' at 20px. Spotlight: portrait 4:5 at 420px; name 36px; role and credentials 15px; a 3–4 line quote in a serif; one link ('Book with Dr Ayesha').",
        grid: "List in 4 columns, spotlight in 8: portrait 4, text 4; prev/next arrows under the list.",
        type: "Names in the display face; the quote in a serif italic at 22px; credentials in the body face.",
        colour: "Paper ground; the active name in ink with a rule, others at 45%; the portrait on a soft tint.",
        people: "The quote is the person's own words about the work, approved by them; credentials as the regulator writes them. For more than six people, use a grid; the spotlight hides everyone but one.",
        mobile: {
            layout: "swipe-row",
            order: ["title", "one card per person (portrait, name, credentials, quote) in a swipe row", "count and 44px arrows"],
            people: "Each card is the whole spotlight: portrait 4:5, name 24px, credentials 14px, quote 17px.",
            visual: "Portrait 4:5 full card width.",
            keep: ["the quote", "the credentials"],
            drop: ["the name list (the count and swipe replace it)"],
            tap: "Arrows 44px; the card's link 48px; cards swipe with scroll-snap.",
            tablet: "List as chips on top, spotlight under it.",
            watch: "A name list beside a portrait at 375px squeezes both; each person becomes a card.",
        },
        motion: "The portrait cross-fades and the quote slides up 12px on switch (240ms); instant with reduced motion; never auto-rotates.",
        a11y: "The list is a tablist (or buttons with aria-pressed) controlling the spotlight panel; arrow keys move between names; the panel is labelled by the name.",
        wireframe: `THE PEOPLE BEHIND SHIFA
01 / Dr Ayesha Malik  ──   ┌──────────┐  Dr Ayesha Malik
02 / Dr Ahmed Nawaz        │          │  Orthodontist · BDS, FCPS
03 / Dr Sara Iqbal         │ portrait │  "Most adults think braces are
04 / Mariam Shah           │          │   for teenagers. Half my patients
← →                        └──────────┘   are over thirty."   [Book →]`,
        bestFor: ["health-clinic", "law-consulting", "beauty-skincare", "edtech", "real-estate"],
        personality: ["elegant", "calm", "trustworthy", "editorial", "personal"],
        avoidWhen: "More than six people, or no quotes; then a grid or cards show everyone at once.",
        excludeWhen: ["no-faces"],
        studiedFrom: "Clinic and firm team pages with a numbered name list driving one large portrait with credentials and a quote; doctor spotlight sliders.",
    },
    {
        id: "speaker-lineup",
        family: "faces",
        name: "Line-up by billing",
        summary: "Speakers or artists set like a festival poster: the headliners large with their portraits, the rest in descending sizes, each with the talk or set title and the day; faces optional, the billing carries it.",
        show: "type",
        interaction: "static",
        stage: "dark",
        photo: "optional",
        needs: ["people", "bios"],
        images: 4,
        holds: [6, 40],
        layers: ["a dark ground", "day labels as small rules", "headliners at display size with a portrait each", "the second tier smaller", "the rest as a running line of names"],
        head: "'Line-up' or 'Speakers', the event's date and city, and a link to the full schedule.",
        item: "Headliner: portrait 1:1, name 56–72px, talk title and time 16px. Second tier: name 32px and talk title. The rest: names 22px separated by dots.",
        grid: "Two or three headliners across the full width; then a 4-column second tier; then a justified running line.",
        type: "Names in a condensed display face, uppercase; talk titles in the body face; day labels in mono.",
        colour: "Dark ground with one bright accent for the day labels and the headliners' outline; portraits in duotone of the accent.",
        people: "Real speakers who confirmed, with the title of their talk and the time; 'more to be announced' is honest, invented names are not. No headshots yet: the type-only poster works as is.",
        mobile: {
            layout: "open-stack",
            order: ["label, date and city", "headliners one per row with portrait", "second tier as rows of name + talk", "the rest as a wrapped line", "schedule link"],
            people: "Headliners 34px, the second tier 20px with the talk under it, the rest 16px separated by dots.",
            visual: "Headliner portraits 1:1 full width or 96px beside the name.",
            keep: ["the billing order", "the day labels"],
            drop: ["the justified running line (it wraps naturally)"],
            tap: "The schedule link is a 48px button; each speaker name links to their talk with a 44px row.",
            tablet: "Headliners two across, second tier two across.",
            watch: "Condensed names at 72px overflow 375px; size them so the longest name fits one line at 320px.",
        },
        motion: "Names slide up line by line as the section enters (60ms apart); none with reduced motion.",
        a11y: "Real text in reading order (headliners first); each name links to the talk; portraits' alt names the speaker.",
        wireframe: `LINE-UP · LAHORE · 14–15 MARCH
[face] AMNA RIAZ            [face] DANIYAL SHEIKH
       Building payments for        Shipping a design system
       the next 100 million         with four people · Day 2
HIRA LODHI · Day 1   FAWAD ALI · Day 1   SADIA KHAN · Day 2
Talha · Maryam · Usman · Rabia · Saad · Nimra · and 14 more`,
        bestFor: ["event-conference", "music-artist", "edtech"],
        personality: ["bold", "energetic", "dramatic", "confident", "loud"],
        avoidWhen: "Fewer than six people, or everyone is equal (a staff page); billing implies a ranking.",
        studiedFrom: "Conference and festival pages that bill speakers by size like a poster, with talk titles and days, instead of a grid of equal circles.",
    },
    // ---------------- credentials ----------------
    {
        id: "clinician-cards",
        family: "credentials",
        name: "Doctor cards with registration and booking",
        summary: "One card per doctor: photo or initials, name with title, qualifications, the PMDC registration number, specialities as chips, languages, the days they see patients, and a 'Book with Dr …' button.",
        show: "cards",
        interaction: "book",
        stage: "light",
        photo: "optional",
        needs: ["people", "credentials", "specialities", "booking"],
        images: 4,
        holds: [2, 8],
        layers: ["the page", "the head with the clinic's registration line", "cards in a row", "per card: face, name, credentials, chips, days, button"],
        head: "'Your doctors', one line on how many and how qualified, and the clinic's own registration or licence line in small type.",
        item: "Face 1:1 96px (or initials on a tint); 'Dr Ayesha Malik' 20px; 'BDS, FCPS (Orthodontics)' 15px; 'PMDC 00000-D' 13px mono; speciality chips; 'Urdu, English, Punjabi'; 'Mon, Wed, Sat · 4–8 pm'; a full-width 'Book with Dr Ayesha' button.",
        grid: "Three or four cards across in 12 columns with 24px gaps; equal heights, buttons aligned at the bottom.",
        type: "Names in the body face 20px semibold; qualifications 15px; the registration number in mono 13px; chips 13px.",
        colour: "White cards on a tinted clinic ground; chips in a pale tint of the accent; the button solid accent.",
        people: "Qualifications, registration numbers and specialities exactly as the client gives them, with the issuing body; nothing rounded up. No photos: initials on a soft tint, the credentials carry the card.",
        mobile: {
            layout: "card-stack",
            order: ["head and registration line", "one full-width card per doctor", "a link to all doctors when there are more than four"],
            people: "Every card keeps the qualifications, registration number, chips and days.",
            visual: "Face 72px at the card's top left, beside the name.",
            keep: ["the registration number", "the speciality chips", "the Book button in every card"],
            drop: ["the equal-height row (cards size to their content)"],
            tap: "'Book with Dr Ayesha' is a 48px full-width button; chips are not buttons; a 44px 'Call the clinic' link under the cards.",
            tablet: "Two cards across.",
            watch: "Truncating the qualifications to fit removes the reason to trust; let them wrap.",
        },
        motion: "Cards rise in a short stagger; the button's arrow nudges on focus; nothing else.",
        a11y: "Each card is an <article> with the name as its heading; the button names the doctor ('Book with Dr Ayesha Malik'); the registration number has a visually hidden 'PMDC registration' prefix.",
        wireframe: `YOUR DOCTORS                    Shifa Dental · PHC licence R-04412
┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐
│ [face] Dr Ayesha   │ │ [AM]  Dr Ahmed     │ │ [face] Dr Sara     │
│ BDS, FCPS (Ortho)  │ │ BDS, MSc (Endo)    │ │ BDS, MDS (Perio)   │
│ PMDC 00000-D       │ │ PMDC 00000-D       │ │ PMDC 00000-D       │
│ (Braces)(Aligners) │ │ (Root canals)      │ │ (Gums)(Implants)   │
│ Mon Wed Sat · 4–8  │ │ Tue Thu · 10–2     │ │ Fri Sat · 11–5     │
│ [Book with Dr Ay.] │ │ [Book with Dr Ah.] │ │ [Book with Dr Sara]│`,
        bestFor: ["health-clinic", "beauty-skincare"],
        personality: ["trustworthy", "clear", "calm", "structured", "professional"],
        avoidWhen: "The client can't give registration numbers or qualifications; then a portrait grid with roles is more honest than empty credential lines.",
        studiedFrom: "Clinic and telehealth doctor cards with qualifications, speciality chips, languages, availability and a booking button; Pakistani clinic sites that print the PMDC number.",
    },
    {
        id: "partner-profiles",
        family: "credentials",
        name: "Partner profiles in ruled rows",
        summary: "Each partner in a wide ruled row: a sober portrait, name, title, bar enrolment with year, practice areas, education, and direct email and phone; the firm's seniority reads top to bottom.",
        show: "list",
        interaction: "open",
        stage: "light",
        photo: "optional",
        needs: ["people", "credentials", "specialities"],
        images: 4,
        holds: [2, 8],
        layers: ["the page", "a top rule", "per partner a row: portrait column, name and title, credentials column, practice areas column, contacts", "a hairline between rows"],
        head: "'Partners' or 'The people on your case', one line on the firm (founded, cities), small.",
        item: "Portrait 3:4 160px (or initials); name 28px in a serif; 'Senior Partner'; 'Advocate Supreme Court of Pakistan · enrolled 2004'; 'LLB (Punjab), LLM (London)'; practice areas as a short list; email and phone as links; 'Full profile' opens more.",
        grid: "12 columns: portrait 2, name and title 3, credentials 3, practice areas 2, contacts 2; rows 220–260px.",
        type: "Names in a serif 28–32px; credentials 15px; practice areas 15px; contacts 15px with the phone in tabular figures.",
        colour: "Quiet paper and ink; hairlines at 20% ink; one deep accent (navy, oxblood) for links only.",
        people: "Bar enrolment and court level with the year, degrees with the institution, practice areas the partner actually leads; no 'top lawyer' claims (bar rules often forbid them). No photos: initials in a ruled square.",
        mobile: {
            layout: "sheet-list",
            order: ["head", "partners as rows: face, name, title, enrolment", "tap for the full profile sheet with areas and contacts"],
            people: "Name 20px, title and enrolment 14px under it; practice areas and education in the sheet.",
            visual: "Portrait 56px in the row; 3:4 at the top of the sheet.",
            keep: ["the enrolment line in the row", "the seniority order"],
            drop: ["the practice-area and education columns (they move into the sheet)"],
            tap: "Each row is a 72px button; the sheet has 48px Call and Email buttons.",
            tablet: "Portrait, name and credentials in one row; areas under them.",
            watch: "Five columns squeezed into 375px wrap into an unreadable mess; keep the row to who and the enrolment.",
        },
        motion: "None beyond a calm fade; the firm's tone is still.",
        a11y: "Each row is an <article> with the name as h3; 'Full profile' is a button opening a dialog; phone and email are tel:/mailto: links.",
        wireframe: `PARTNERS                                       Karachi · Lahore · since 1998
──────────────────────────────────────────────────────────────────────────
[face]  Saad Rehman           Advocate Supreme Court     Banking disputes
        Senior Partner        enrolled 2004              Arbitration
                              LLB (Punjab), LLM (UCL)    saad@… · 021 3587…
──────────────────────────────────────────────────────────────────────────
[NK]    Nadia Kazmi           Advocate High Court        Family law
        Partner               enrolled 2011              Inheritance`,
        bestFor: ["law-consulting", "fintech", "architecture-studio"],
        personality: ["serious", "trustworthy", "structured", "editorial", "established"],
        avoidWhen: "More than about eight people; past that, use the specialist directory with filters.",
        studiedFrom: "Law firm partner pages with sober portraits, bar admission lines, practice areas and direct contacts in ruled rows; attorney profile shots with credentials in a side column.",
    },
    {
        id: "specialist-directory",
        family: "credentials",
        name: "Directory with filters",
        summary: "A searchable, filterable directory of everyone: chips for speciality and location, a search field, and compact rows or cards with face, name, speciality, credential and the one action; built for 12 to 200 people.",
        show: "list",
        interaction: "filter",
        stage: "light",
        photo: "optional",
        needs: ["people", "many", "specialities"],
        images: 6,
        holds: [12, 200],
        layers: ["the page", "the head with a count", "search field and filter chips", "the result rows", "a count and 'Show more'"],
        head: "'Find a doctor' / 'Find an agent' / 'Our lawyers', the count ('46 specialists across 3 hospitals') and the search field right under it.",
        item: "Row: face 56px or initials, name 18px, speciality and credential 14px, location, the action ('Book', 'Call', 'View listings · 12').",
        grid: "Filters in a 3-column left rail (or chips on top), results in 9 columns as rows or a 3-up card grid; 12 per page.",
        type: "Body face throughout; names 18px semibold; counts in tabular figures.",
        colour: "Neutral paper; active chips filled with ink; rows on white with hairlines.",
        people: "Every entry comes from the client's real staff list with the speciality they are registered for; a directory with one person per speciality is a grid, not a directory. Faces optional: initials keep it even.",
        mobile: {
            layout: "chips-list",
            order: ["head and count", "search field 52px", "sticky chips (speciality, location)", "result rows", "'Show more'"],
            people: "Rows 72px: face 44px, name, speciality, the action as a text button.",
            visual: "44px faces or initials.",
            keep: ["search", "the count", "every filter (as chips or a sheet)"],
            drop: ["the left rail (it becomes chips and a 'More filters' sheet)"],
            tap: "Search 52px; chips 44px; each row 72px; 'Show more' 48px.",
            tablet: "Chips on top, two-column cards.",
            watch: "A left filter rail at 375px pushes the results below the fold; chips plus a filter sheet.",
        },
        motion: "Results cross-fade when filters change (150ms); the count updates without moving the page.",
        a11y: "Search has a label; chips are toggle buttons with aria-pressed; the result count is in an aria-live region; rows are links.",
        wireframe: `FIND A SPECIALIST                         46 doctors · 3 hospitals
[ Search by name or condition            ]
(All) (Cardiology) (Paediatrics) (Orthopaedics) (Lahore) (Islamabad)
[face] Dr Imran Bashir   Cardiologist · FCPS   Lahore     [Book]
[RS]   Dr Rabia Saeed    Paediatrician · MRCPCH  Islamabad [Book]
[face] Dr Kamran Yousaf  Orthopaedic surgeon     Lahore     [Book]
                                     Showing 3 of 46 · [Show more]`,
        bestFor: ["health-clinic", "real-estate", "law-consulting", "automotive", "edtech"],
        personality: ["clear", "structured", "practical", "trustworthy", "neutral"],
        avoidWhen: "Fewer than about 12 people; filters over six people are theatre.",
        excludeWhen: ["small-team"],
        studiedFrom: "Hospital 'find a doctor' pages, estate agency agent directories and law firm people search with chips, counts and compact rows.",
    },
    {
        id: "care-team-by-role",
        family: "credentials",
        name: "Team grouped by role",
        summary: "Staff grouped as the visitor meets them (Dentists, Hygienists, Front desk), each group a labelled row of small faces with name and one credential line.",
        show: "portraits",
        interaction: "static",
        stage: "brand",
        photo: "optional",
        needs: ["people", "credentials"],
        images: 8,
        holds: [6, 24],
        layers: ["a soft brand-tint band", "the head", "group labels in the left column", "per group a row of small faces with name and credential"],
        head: "'Who looks after you', one line on the journey ('From the front desk to the chair').",
        item: "Face 1:1 80px (or initials), name 16px semibold, one credential or role line 14px.",
        grid: "Group label in 3 columns at the left; faces in 9 columns, up to 6 across; 40px between groups with a hairline.",
        type: "Group labels in the display face 28px; names in the body face.",
        colour: "A pale band of the brand tint; faces in natural colour; labels in ink.",
        people: "Every role that touches the visitor, not only the senior ones: the receptionist who answers the phone matters to a patient. Credentials where they exist; initials where there are no photos.",
        mobile: {
            layout: "open-stack",
            order: ["head", "each group: label, then people as rows of face + name + credential"],
            people: "Rows 60px with a 44px face; groups separated by a hairline and label.",
            visual: "44px faces.",
            keep: ["the groups and their order", "a credential line for each person"],
            drop: ["the six-across rows"],
            tap: "Nothing to tap but a 48px 'Book an appointment' button after the last group.",
            tablet: "Group label on top, three across.",
            watch: "Six faces across at 375px become dots; rows instead.",
        },
        motion: "Groups fade in one after another; none with reduced motion.",
        a11y: "Each group is a list with the group label as its heading; images' alt names the person.",
        wireframe: `WHO LOOKS AFTER YOU
Dentists      [face] Dr Ayesha  [face] Dr Ahmed   [SM] Dr Sara
              Orthodontist      Endodontist       Periodontist
──────────────────────────────────────────────────────────────
Hygienists    [face] Mariam     [face] Usman
              Dental hygienist  Dental hygienist
──────────────────────────────────────────────────────────────
Front desk    [face] Amna — answers 042 3571 8800, Mon–Sat`,
        bestFor: ["health-clinic", "nonprofit", "fitness-gym", "edtech"],
        personality: ["warm", "trustworthy", "clear", "friendly", "calm"],
        avoidWhen: "Everyone has the same role; groups of one are noise.",
        studiedFrom: "Clinic 'our care team' pages grouped by role with tabs or labels; nonprofit staff pages split by team.",
    },
    // ---------------- founder ----------------
    {
        id: "founder-letter",
        family: "founder",
        excludeWhen: ["no-founder-words"],
        name: "Letter from the founder",
        summary: "A short letter in the founder's own voice, set like a page: greeting, three or four paragraphs on why the business exists, a handwritten signature with the name and date, and one portrait (or none) beside it.",
        show: "letter",
        interaction: "static",
        stage: "light",
        photo: "optional",
        needs: ["people", "founder"],
        images: 1,
        holds: [1, 2],
        layers: ["the page", "a portrait column (optional)", "the letter text column at reading width", "the signature, name, role and date", "a small P.S. with a way to reach them"],
        head: "No section title beyond a small label ('A note from Hina'); the greeting is the start.",
        item: "Letter at 19–21px in a readable serif, 60ch wide; signature as a scanned image or script face; 'Hina Javed, founder · Lahore, March 2025'.",
        grid: "Portrait in 4 columns at the left (sticky), letter in 6 columns; 160px of air above and below.",
        type: "A book serif for the letter; the signature in a script face or the real scan; the P.S. in the body face.",
        colour: "Warm paper; ink text; the signature in a blue-black like real ink.",
        people: "Written by the founder or in their words, first person, specific (the year, the city, the first customer); no corporate 'we strive'. A real signature only with permission. No portrait: the letter and signature stand alone.",
        mobile: {
            layout: "story-stack",
            order: ["label", "portrait 4:5 (if any)", "the letter at 18px", "signature, name and date", "P.S. with a reply link"],
            people: "One person; the signature at 160px wide.",
            visual: "Portrait full width, 4:5, cropped on the face.",
            keep: ["the whole letter", "the signature and date"],
            drop: ["the sticky portrait column"],
            tap: "The reply link is a 44px row (mailto: or WhatsApp).",
            tablet: "Portrait above the letter at 60% width.",
            watch: "Shrinking the letter to 15px kills the voice; keep 18px and 1.6 line height.",
        },
        motion: "The signature draws itself once when it enters (stroke animation, 1.2s); shown complete with reduced motion.",
        a11y: "The letter is real text; the signature image's alt is the name; the date is a <time>.",
        wireframe: `A NOTE FROM HINA
┌────────┐   Dear reader,
│        │   I started Kaghaz in my mother's garage in 2017 with one
│  face  │   screen printer and a list of forty Lahore cafés…
│        │   …
└────────┘   Hina Javed ~ signature ~
             Founder · Lahore, March 2025
             P.S. I read every email: hina@kaghaz.pk`,
        bestFor: ["designer-portfolio", "photographer-portfolio", "beauty-skincare", "fashion-ecommerce", "kids-toys", "jewelry", "furniture-home", "coffee-cafe", "ai-product", "nonprofit", "wedding", "health-clinic"],
        personality: ["personal", "warm", "honest", "literary", "human"],
        avoidWhen: "The founder isn't the face of the business, or won't write it; a ghost-written letter reads as one.",
        studiedFrom: "Founder story sections set as letters with a portrait and signature; DTC brands and solo studios that open the about page with a note from the founder.",
    },
    {
        id: "small-team-photo",
        family: "founder",
        name: "One group photo with every name",
        summary: "One wide photo of the whole small team together, with every person named left to right under it (or numbered pins on the photo), and a two-line note on who they are.",
        show: "photo",
        interaction: "static",
        stage: "photo",
        photo: "needs",
        needs: ["people", "groupPhoto"],
        images: 1,
        holds: [2, 10],
        layers: ["the group photo, full bleed or in a wide frame", "small numbered pins on each person (optional)", "the names row under the photo", "a two-line note"],
        head: "A plain line over the photo ('The six of us at the roastery, Gulberg').",
        item: "Names in the order they stand: '1 Zain (roasting) · 2 Mahnoor (front of house) · …', 15px, numbered to match the pins.",
        grid: "Photo 12 columns, 16:9 or 21:9; names in one line or two under it; the note in 5 columns at the right.",
        type: "Names in the body face 15–16px with the number in mono; the note in the display face 28px.",
        colour: "The photo carries it; the names on paper under it.",
        people: "A real photo of the real team, all of them; names in standing order with what they do. If someone's missing from the photo, name them under it ('and Faisal, who took the photo').",
        mobile: {
            layout: "story-stack",
            order: ["the line", "the photo full width (4:3 crop that keeps everyone)", "the names as a numbered list", "the note"],
            people: "Numbered list, one name per line, 16px.",
            visual: "Full width, 4:3 crop with everyone in it; pins at 24px.",
            keep: ["every name", "the numbers matching the pins"],
            drop: ["the names in one line (they become a list)"],
            tap: "Nothing to tap; any link 44px.",
            tablet: "Photo full width, names in two columns.",
            watch: "A 21:9 group photo at 375px is 160px tall: faces are dots. Use a 4:3 crop or let it bleed wider with a pan.",
        },
        motion: "None, or the pins pop in one by one; still with reduced motion.",
        a11y: "The photo's alt names everyone left to right; the names list is real text, not only in the image.",
        wireframe: `The six of us at the roastery, Gulberg.
┌──────────────────────────────────────────────────────────┐
│  ①      ②        ③      ④       ⑤        ⑥            │
│       [ one real photo of the whole team ]               │
└──────────────────────────────────────────────────────────┘
① Zain, roasting · ② Mahnoor, front of house · ③ Faisal, pastry
④ Iqra, barista · ⑤ Hassan, deliveries · ⑥ Noor, the owner`,
        bestFor: ["coffee-cafe", "restaurant", "wedding", "architecture-studio", "hotel-travel", "automotive", "kids-toys", "fitness-gym", "fashion-ecommerce", "beauty-skincare"],
        personality: ["warm", "human", "honest", "friendly", "personal"],
        avoidWhen: "More than about ten people (faces too small), or no group photo exists.",
        studiedFrom: "Small-business about sections with one candid group shot and names listed in order or pinned; café and studio pages.",
    },
    {
        id: "duo-portrait-note",
        family: "founder",
        name: "Two people and a shared note",
        summary: "Two partners (a photographer couple, two architects, a husband-and-wife practice) in one portrait or two side by side, with a short note in both their voices and who does what.",
        show: "photo",
        interaction: "static",
        stage: "light",
        photo: "needs",
        needs: ["people", "photos", "bios"],
        images: 2,
        holds: [2, 3],
        layers: ["the page", "the portrait (one shared or two side by side, the second lower)", "the note", "who does what, one line each"],
        head: "'We're Ali & Sana' style: the names are the head, in the display face.",
        item: "Per person: name, what they do ('Ali shoots, Sana edits and plans your day'), one personal line.",
        grid: "Portrait 6 columns at the left (or two 3-column portraits offset), the note in 5 columns.",
        type: "Names in the display face 48–64px with an ampersand; the note at 18px.",
        colour: "Soft, warm; the photo's own palette sets the accent.",
        people: "Both voices, first person plural, with real detail (how they met the work, the city, the years). One portrait of them together beats two headshots.",
        mobile: {
            layout: "story-stack",
            order: ["names", "the portrait 4:5", "the note", "who does what"],
            people: "Two short lines, one each.",
            visual: "One portrait, full width, 4:5.",
            keep: ["the shared note", "who does what"],
            drop: ["the second portrait (keep the shared one)"],
            tap: "A 48px 'Check our dates' or contact button.",
            tablet: "Portrait and note side by side at 50/50.",
            watch: "Two offset portraits at 375px stack into a tall tower; keep one.",
        },
        motion: "The second portrait drifts slightly on scroll; none with reduced motion.",
        a11y: "Alt names both people; the names heading is the section's h2.",
        wireframe: `┌──────────┐
│          │   We're Ali & Sana.
│  the two │   We've photographed 140 weddings across Punjab
│  of them │   since 2016. Ali shoots; Sana plans your day
│          │   and edits every frame herself.
└──────────┘   [ Check our dates ]`,
        bestFor: ["wedding", "photographer-portfolio", "architecture-studio", "designer-portfolio"],
        personality: ["personal", "warm", "elegant", "romantic", "human"],
        avoidWhen: "More than three people, or the two never appear together.",
        excludeWhen: ["no-faces"],
        studiedFrom: "Wedding photographer and two-partner studio about pages with one shared portrait and a note in both voices.",
    },
    // ---------------- craft ----------------
    {
        id: "kitchen-story",
        family: "craft",
        name: "The chef and the kitchen",
        summary: "A big photo of the chef at work, the story of the food in their words (where they trained, what they cook and why), and a strip of kitchen photos with captions naming the people in them.",
        show: "story",
        interaction: "static",
        stage: "dark",
        photo: "needs",
        needs: ["people", "candids", "bios"],
        images: 4,
        holds: [1, 5],
        layers: ["a dark ground", "the chef photo, tall, at work (hands, fire, the pass)", "the story text", "a pull quote in the chef's words", "a strip of 3 kitchen candids with captions"],
        head: "The chef's name and role as the head ('Chef Usman Tariq · kitchen since 2014'), with a line on the cooking.",
        item: "Chef: 3–4 paragraphs at 18px; a pull quote at 32px in italic; captions under candids name the person and what they do ('Bilal on the tandoor, 6 am').",
        grid: "Photo 6 columns, full height; text 5 columns; the candid strip across 12 columns under both.",
        type: "A warm serif for the story and quote; captions in mono 12px.",
        colour: "Charcoal ground, warm white type, the fire or food colour as the only accent.",
        people: "The chef's real training and dishes, the kitchen team named in captions; no posed arms-crossed shot in clean whites if they never look like that. No candids: this recipe isn't the one.",
        mobile: {
            layout: "story-stack",
            order: ["name and role", "the chef photo 4:5", "the story", "the pull quote", "kitchen candids as a swipe strip with captions"],
            people: "Captions 13px under each candid.",
            visual: "Chef photo 4:5 on the hands and face; candids 80% wide in a swipe strip.",
            keep: ["the quote", "the captions with names"],
            drop: ["the side-by-side layout"],
            tap: "The strip swipes; a 48px 'Book a table' button after the story.",
            tablet: "Photo on top at 16:10, text under, candids three across.",
            watch: "A dark, low-light kitchen photo at 375px goes to mud; brighten the crop or pick the brightest frame.",
        },
        motion: "The photo slowly scales from 1.06 to 1 as it enters; the strip doesn't auto-scroll.",
        a11y: "Alt describes the action and names the person; the quote is a <blockquote> with the chef cited.",
        wireframe: `┌──────────────┐  CHEF USMAN TARIQ · KITCHEN SINCE 2014
│              │  Trained at the Pearl Continental, then three years
│  chef at the │  cooking Peshawari at his uncle's dhaba…
│  tandoor     │  "Nihari is a night's work. We start at 11 pm."
└──────────────┘
[ candid ] Bilal on the tandoor  [ candid ] Asma plating  [ candid ] the pass`,
        bestFor: ["restaurant", "coffee-cafe", "hotel-travel", "furniture-home"],
        personality: ["warm", "cinematic", "human", "earthy", "authentic"],
        avoidWhen: "There are no real kitchen photos, only a posed headshot; then a founder letter tells the story better.",
        studiedFrom: "Restaurant about pages pairing the chef at work with the story of the food and a strip of kitchen candids; menus with the chef's note.",
    },
    {
        id: "work-collage",
        family: "craft",
        name: "The team at work, as a collage",
        summary: "A loose collage of candid photos of the team working (whiteboards, the bench, a site visit, the offsite), different sizes on a grid, each with a small caption naming who and what; a line of copy sits in the middle.",
        show: "photo",
        interaction: "static",
        stage: "light",
        photo: "needs",
        needs: ["people", "candids"],
        images: 6,
        holds: [4, 30],
        layers: ["the page", "the collage of 5–7 candids in different sizes", "a line of copy in a gap in the collage", "captions under or on each photo"],
        head: "A line of copy in the collage's gap ('How a Tuesday looks at Kaarkhana'), not a big title.",
        item: "Caption 13px: 'Sana and Ali pinning the Haveli moodboard, Oct 2024'.",
        grid: "A 12-column bento: one large 6×2, two 3×1, one tall 3×2, two small; 16px gaps; the copy occupies one cell.",
        type: "The line in the display face 36–44px; captions in mono 12px.",
        colour: "Photos in natural colour; paper ground; no frames or shadows.",
        people: "Real candids from real days, captioned with first names and what's happening; no staged high-fives. A mix of moments, not six versions of the same meeting.",
        mobile: {
            layout: "grid-2",
            order: ["the line", "photos two across, the large one full width first", "captions under each"],
            people: "Captions 12px under each photo.",
            visual: "One full-width 4:3, then 1:1 pairs.",
            keep: ["every caption", "the variety of moments"],
            drop: ["the bento spans (they reset to full and half width)"],
            tap: "Nothing to tap; a 48px link to careers if hiring.",
            tablet: "Two columns with the large photo spanning both.",
            watch: "A bento that only shrinks makes six thumbnails with unreadable captions; reflow it.",
        },
        motion: "Photos reveal with a clip from the bottom, staggered; none with reduced motion.",
        a11y: "Each photo's alt describes the scene and names people; captions are <figcaption>.",
        wireframe: `┌────────────────────┐ ┌─────────┐ ┌─────────┐
│  whiteboard        │ │  bench  │ │  site   │
│                    │ └─────────┘ │  visit  │
└────────────────────┘ How a Tuesday │       │
┌─────────┐ ┌─────────┐ looks here.  └─────────┘
│ lunch   │ │ review  │  Sana and Ali pinning the Haveli
└─────────┘ └─────────┘  moodboard, Oct 2024`,
        bestFor: ["creative-agency", "saas", "ai-product", "nonprofit", "furniture-home", "jewelry", "fashion-ecommerce", "developer-tool"],
        personality: ["human", "friendly", "authentic", "warm", "playful"],
        avoidWhen: "There are only headshots; a collage of headshots is just a grid.",
        studiedFrom: "Startup and agency about pages with bento collages of candid team photos and captions; 'life at' sections.",
    },
    {
        id: "trainer-cards",
        family: "craft",
        name: "Meet your trainer",
        summary: "One card per trainer with an action photo, their specialities, real certifications, the classes they teach this week with times, and 'Train with Ali'; a swipe row of tall cards.",
        show: "cards",
        interaction: "swipe",
        stage: "dark",
        photo: "needs",
        needs: ["people", "photos", "credentials", "specialities", "booking"],
        images: 5,
        holds: [3, 12],
        layers: ["a dark ground", "the head with arrows and a count", "tall cards in a row (one and a half peeking)", "per card: action photo, name, specialities, certification, classes"],
        head: "'Meet your coaches', a line on how they work, arrows and '1 / 6' at the right.",
        item: "Photo 3:4 in action; name 24px; speciality chips (Strength, Mobility, Boxing); 'REPs Level 3 · 8 years'; this week: 'HIIT Mon 7 am · Strength Wed 6 pm'; 'Train with Ali' button.",
        grid: "Cards 340px wide in a row of four with the fifth peeking; 20px gaps.",
        type: "Names in a condensed display face uppercase; chips and times in mono.",
        colour: "Black ground; cards one step lighter; accent for the button and chips.",
        people: "Real certifications by name and body (REPs, NASM, ACE) only if the trainer holds them; real class times from the timetable. No action photos: use clinician-style cards with initials.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "cards in a swipe row (82% wide)", "count and arrows"],
            people: "Every card keeps chips, certification and two class times.",
            visual: "Photo 3:4 at the top of each card.",
            keep: ["the classes with times", "the button in each card"],
            drop: ["anything past two class times (a 'Full timetable' link)"],
            tap: "'Train with Ali' 48px; arrows 44px; cards swipe with scroll-snap.",
            tablet: "Two and a half cards visible.",
            watch: "Five tall cards stacked on a phone is 3,000px of scrolling; swipe row.",
        },
        motion: "Cards snap; the photo zooms slightly on focus; no auto-advance.",
        a11y: "The row is a list with a label; arrows are buttons with labels; each card's button names the trainer.",
        wireframe: `MEET YOUR COACHES                                  ← →  1 / 6
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───
│ action   │ │ action   │ │ action   │ │ action   │ │
│ photo    │ │ photo    │ │ photo    │ │ photo    │ │
│ ALI KHAN │ │ HIRA     │ │ SAAD     │ │ MINA     │ │
│(Strength)│ │(Mobility)│ │(Boxing)  │ │(Yoga)    │ │
│REPs L3·8y│ │ NASM CPT │ │ 6 yrs    │ │ RYT 200  │ │
│Mon 7 am  │ │ Tue 6 pm │ │ Wed 8 pm │ │ Sat 9 am │ │
│[Train w/]│ │[Train w/]│ │[Train w/]│ │[Train w/]│ │`,
        bestFor: ["fitness-gym", "edtech", "beauty-skincare"],
        personality: ["energetic", "bold", "confident", "friendly", "loud"],
        avoidWhen: "Trainers have no fixed classes or the gym doesn't let members choose; then a portrait grid is enough.",
        excludeWhen: ["no-faces"],
        studiedFrom: "Gym and studio 'meet the trainers' cards with action photos, speciality tags, certifications and classes; instructor profile shots.",
    },
    // ---------------- story ----------------
    {
        id: "company-timeline",
        family: "story",
        name: "The years, and who shaped them",
        summary: "A horizontal timeline of the business's real years: each year with what happened, a photo where one exists, and the person who made it happen; reads like a family album for a family business.",
        show: "story",
        interaction: "swipe",
        stage: "light",
        photo: "optional",
        needs: ["people", "story"],
        images: 4,
        holds: [3, 8],
        layers: ["the page", "a horizontal rule with year ticks", "year labels large", "per year: a short entry, a photo or none, the person", "arrows"],
        head: "'Since 1962' or 'Three generations', one line on the family or founders.",
        item: "Year in the display face 56px; 2–3 lines on what happened; an old photo (sepia allowed if it's real); 'Haji Abdul Rauf opens the first shop in Anarkali'.",
        grid: "Four years visible across 12 columns, scrolling sideways with arrows; the rule runs under the years.",
        type: "Years in a serif or condensed display face; entries 16px.",
        colour: "Paper; old photos as they are; the accent on the current year.",
        people: "Real dates and real events with the people who made them; no invented 'milestones'. No old photos: the years and names carry it as type.",
        mobile: {
            layout: "rail",
            order: ["head", "a vertical rail with each year as an entry", "the current year last, with the people now"],
            people: "Name in bold inside each entry.",
            visual: "Photos full width under their year, 4:3.",
            keep: ["every year", "the names"],
            drop: ["the horizontal scroll and arrows"],
            tap: "Nothing to tap; any 'Read the story' link is 44px.",
            tablet: "A vertical rail with photos beside the entries.",
            watch: "A horizontal timeline on a phone hides years behind swipes nobody does; vertical rail.",
        },
        motion: "On desktop the rail draws left to right as it scrolls into view; years count nothing.",
        a11y: "An ordered list of years in order; arrows are buttons that scroll the list; it can also be scrolled with the keyboard.",
        wireframe: `SINCE 1962 · THREE GENERATIONS
──●──────────────●──────────────●──────────────●──── ← →
 1962            1988            2009            2024
 [old photo]     Rauf's son      [photo]         Hamza takes it
 Haji Abdul Rauf Tariq adds       First Gulberg   online; same
 opens in        gold work        branch          counter, 3 cities`,
        bestFor: ["jewelry", "restaurant", "furniture-home", "law-consulting", "automotive", "hotel-travel", "nonprofit", "real-estate", "coffee-cafe"],
        personality: ["established", "warm", "classic", "trustworthy", "editorial"],
        avoidWhen: "The business is a year or two old; a timeline of three months is padding.",
        studiedFrom: "About pages with horizontal year timelines and archival photos; family-business 'our story' sections with generations.",
    },
    {
        id: "values-and-team",
        family: "story",
        name: "Values, then the people",
        summary: "A studio's about section that leads with three to five numbered beliefs, each a short sentence with one line of proof, and the team as a single strip of small portraits or names under them.",
        show: "type",
        interaction: "static",
        stage: "light",
        photo: "optional",
        needs: ["people", "values"],
        images: 6,
        holds: [3, 15],
        layers: ["the page", "a statement", "numbered values in a ruled list", "the team strip under the last rule"],
        head: "A statement in the display face ('We'd rather do eight projects a year properly.').",
        item: "Value: number in mono, the belief 28px, one line of proof 16px ('So every project has a partner on it from brief to launch'). Team strip: faces 64px or names in a line.",
        grid: "Statement 8 columns; values as 4 ruled rows, number 1 column, belief 6, proof 5; the strip across 12.",
        type: "Display face for the statement and beliefs; body face for proof.",
        colour: "Paper and ink; the numbers in the accent.",
        people: "Beliefs with proof the visitor can check ('We publish our prices'), not 'integrity, excellence, innovation'. The team strip: everyone, in the same style; names only if there are no photos.",
        mobile: {
            layout: "open-stack",
            order: ["statement", "values one per block: number, belief, proof", "the team strip as a swipe row of faces or a wrapped list of names"],
            people: "Faces 56px with first names, or names in a wrapped line.",
            visual: "56px faces.",
            keep: ["the numbered values", "the proof line under each"],
            drop: ["the three-column rows"],
            tap: "A 48px link to the full team page.",
            tablet: "Values full width; strip wraps.",
            watch: "Values set at 28px in three columns wrap word by word on a phone; one column.",
        },
        motion: "Values fade up one by one; none with reduced motion.",
        a11y: "Values are an ordered list; the team strip is a list with names in alt or text.",
        wireframe: `We'd rather do eight projects a year properly.
──────────────────────────────────────────────────────────
01  A partner on every project    from brief to launch, no hand-offs
02  We publish our prices         on this page, in rupees
03  We say no                     to work we can't do well
──────────────────────────────────────────────────────────
[f][f][f][f][f][f][f]  Sana, Ali, Omer, Hiba, Zoya, Raza, Ahsan`,
        bestFor: ["creative-agency", "architecture-studio", "saas", "nonprofit", "designer-portfolio"],
        personality: ["editorial", "confident", "honest", "minimal", "clear"],
        avoidWhen: "The values are generic words; without proof, cut them and use a portrait grid.",
        studiedFrom: "Studio about pages that lead with numbered principles and proof lines, with the team reduced to a strip under them.",
    },
    // ---------------- words ----------------
    {
        id: "credits-roster",
        family: "words",
        name: "A roster set like credits",
        summary: "The team as film credits: roles in small caps on the left, names in a large serif on the right, centred or ruled; no faces at all, because the names are the point.",
        show: "type",
        interaction: "static",
        stage: "dark",
        photo: "none",
        needs: ["people"],
        images: 0,
        holds: [5, 40],
        layers: ["a dark ground", "a small head", "pairs of role and names down the page"],
        head: "'Credits' or 'The studio', with the year.",
        item: "Role 12px caps mono, right-aligned; names 28–32px serif, left-aligned, several per role separated by line breaks.",
        grid: "Centred two-column roster: roles in 5 columns right-aligned, names in 5 left-aligned, a 2-column gutter in the middle.",
        type: "A refined serif for names; mono caps for roles.",
        colour: "Near-black ground, warm white names, roles in a muted tone.",
        people: "Every real name, including freelancers and collaborators credited as such; no faces needed, no faces faked.",
        mobile: {
            layout: "open-stack",
            order: ["head", "each role label, then its names under it, centred"],
            people: "Names 22px, roles 11px caps.",
            visual: "No picture.",
            keep: ["every name", "the roles"],
            drop: ["the two-column alignment (role goes above names)"],
            tap: "Nothing to tap.",
            tablet: "Two columns as desktop, narrower.",
            watch: "Right-aligned roles beside names at 375px collide; stack them.",
        },
        motion: "A slow crawl is tempting; don't. Names fade in group by group.",
        a11y: "A description list (<dl>) of roles and names.",
        wireframe: `                CREDITS · 2025
        DIRECTION   Sana Mirza
           DESIGN   Ali Raza
                    Hiba Noor
           MOTION   Omer Khalid
            WORDS   Zoya Ahmed
     PRODUCTION     Raza Haider (freelance)`,
        bestFor: ["creative-agency", "music-artist", "wedding", "designer-portfolio", "photographer-portfolio", "architecture-studio", "law-consulting"],
        personality: ["editorial", "elegant", "cinematic", "minimal", "dramatic"],
        avoidWhen: "The visitor needs to choose a person (a doctor, a trainer); credits don't help them pick.",
        studiedFrom: "Agency and film studio pages listing the team as credits with roles in small caps and names in a serif, no portraits.",
    },
    {
        id: "initials-monograms",
        family: "words",
        name: "Initials in monograms",
        summary: "Each person as a coloured monogram tile with their initials set large, name, role and one line on what they do; honest and even when there are no photos, and never a grey silhouette.",
        show: "cards",
        interaction: "open",
        stage: "light",
        photo: "none",
        needs: ["people", "bios"],
        images: 0,
        holds: [3, 16],
        layers: ["the page", "the head", "a grid of tiles", "per tile: monogram, name, role, one line"],
        head: "'The team', with a line on the size and where they work.",
        item: "Monogram 1:1 tile with initials in the display face at 64px on one of four brand tints; name 18px; role 15px; one line 15px; the tile opens a short bio.",
        grid: "Four across with 24px gaps; tints cycle in a fixed order so neighbours differ.",
        type: "Initials in the display face, tight; names and roles in the body face.",
        colour: "Four tints from the palette, never random rainbow; ink initials.",
        people: "Real names and roles; the one line says what they do for the customer. Swap in real photos later, all at once, never one by one.",
        mobile: {
            layout: "grid-2",
            order: ["head", "tiles two across", "bio opens in a bottom sheet"],
            people: "Name 16px, role 14px; the one line moves into the sheet.",
            visual: "Monogram tiles 1:1, about 160px.",
            keep: ["the tint order", "name and role"],
            drop: ["the one line (into the sheet)"],
            tap: "Each tile is a 44px+ button opening the sheet.",
            tablet: "Three across.",
            watch: "Long initials (three letters) overflow small tiles; size to the tile with cqi.",
        },
        motion: "Tiles fade in; the initials nudge on focus; nothing else.",
        a11y: "Initials are aria-hidden; the name is the button's label; the sheet is a dialog.",
        wireframe: `THE TEAM · 9 PEOPLE, LAHORE AND REMOTE
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│  HQ  │ │  MA  │ │  BR  │ │  ZK  │
└──────┘ └──────┘ └──────┘ └──────┘
Hamza Q.  Mehwish A. Bilal R. Zara K.
Support   Product    Backend  Design`,
        bestFor: ["saas", "developer-tool", "ai-product", "fintech", "nonprofit", "edtech"],
        personality: ["clear", "honest", "modern", "friendly", "minimal"],
        avoidWhen: "Real, consistent portraits exist; use them.",
        studiedFrom: "Team grids with monogram avatars in brand tints, used by product teams without a photoshoot; avatar fallbacks done with care.",
    },
    {
        id: "drawn-portraits",
        family: "words",
        name: "Portraits drawn in one hand",
        summary: "Each person as a commissioned line drawing in one consistent style (same pen, same crop), with name and role; friendly and even, for teams that won't do a photoshoot.",
        show: "portraits",
        interaction: "static",
        stage: "brand",
        photo: "none",
        needs: ["people", "illustrations"],
        images: 0,
        holds: [3, 12],
        layers: ["a brand-tint ground", "the head", "drawn portraits on circles of a second tint", "name and role under"],
        head: "'Who's behind it', playful but short.",
        item: "Drawing 1:1 on a tinted circle; name 18px; role 15px; an optional fun line ('Fixes the printer').",
        grid: "Four across, or three with bigger drawings; 32px gaps.",
        type: "A friendly display face for the head; body face for names.",
        colour: "Two tints from the palette; the drawings in ink.",
        people: "Drawings made from the real people by one illustrator, never AI-generated faces or a stock avatar set; real names and roles.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "drawings in a swipe row, 70% wide", "count"],
            people: "Name and role under each drawing.",
            visual: "Drawing 1:1 at about 240px.",
            keep: ["the same style for everyone"],
            drop: ["the fun line if it wraps to three lines"],
            tap: "Arrows 44px; the row swipes with scroll-snap.",
            tablet: "Three across.",
            watch: "Thin line drawings at 120px lose their detail; swipe at a bigger size rather than a tiny grid.",
        },
        motion: "The drawings wobble slightly on focus (2° rotate); none with reduced motion.",
        a11y: "Alt says 'Drawing of Hamza Qureshi'; the fun line is real text.",
        wireframe: `WHO'S BEHIND IT
  (drawn)    (drawn)    (drawn)    (drawn)
  Amna       Faraz      Laiba      Junaid
  Founder    Toy design Packing    Deliveries
             "Tests every toy on his niece"`,
        bestFor: ["kids-toys", "edtech", "event-conference", "designer-portfolio", "saas"],
        personality: ["playful", "friendly", "warm", "quirky", "human"],
        avoidWhen: "There is no illustrator; AI-drawn faces and avatar packs are worse than initials.",
        studiedFrom: "Team sections with consistent commissioned line portraits on coloured circles; kids' brands and edtech teams.",
    },
    // ---------------- circle ----------------
    {
        id: "backers-row",
        family: "circle",
        name: "Advisors and investors",
        summary: "A quiet row that says who stands behind the team: fund logos in greyscale, angel investors by name with what they did, and advisors with one credential each; under the team, never above it.",
        show: "logos",
        interaction: "static",
        stage: "light",
        photo: "none",
        needs: ["people", "backers"],
        images: 0,
        holds: [3, 16],
        layers: ["the page", "a small label", "fund logos in a row", "angels and advisors as name + one line"],
        head: "'Backed by' or 'Advisors', small; the round if public ('Seed, 2024').",
        item: "Logo at 28px tall greyscale; angel: 'Aisha Chaudhry, founder of Rozee' 15px; advisor: 'Dr Faisal Khan, ex-SBP payments' 15px.",
        grid: "Logos in one row of 4–6 with even optical size; names in a 3-column list under them.",
        type: "Body face only; small and steady.",
        colour: "Greyscale logos at 60% ink; names in ink.",
        people: "Only real investors and advisors who agreed to be named, with what they actually did; no famous names for decoration.",
        mobile: {
            layout: "open-stack",
            order: ["label", "logos two or three across", "names as a list"],
            people: "One per line: name in semibold, the line under.",
            visual: "Logos 24px tall, three across.",
            keep: ["every name with its line"],
            drop: ["the 3-column list"],
            tap: "Nothing to tap; links to backers are 44px rows if any.",
            tablet: "Logos in one row, names two columns.",
            watch: "Six logos in one row at 375px shrink to 30px wide; wrap them in rows of three.",
        },
        motion: "None.",
        a11y: "Logos have alt with the fund's name; the list is a list.",
        wireframe: `BACKED BY · SEED, 2024
[Fund A]  [Fund B]  [Fund C]  [Fund D]
Aisha Chaudhry, founder of a hiring app    Dr Faisal Khan, ex-central bank payments
Omar Siddiqui, CTO of a ride-hailing app   Nida Rauf, fintech compliance lawyer`,
        bestFor: ["saas", "fintech", "ai-product", "developer-tool", "nonprofit"],
        personality: ["clear", "trustworthy", "minimal", "confident", "neutral"],
        avoidWhen: "There are no outside backers; don't add a row to look funded.",
        studiedFrom: "Startup about pages with an investors row under the team, greyscale fund logos and angels with one line each.",
    },
    {
        id: "board-directory",
        family: "circle",
        name: "Board and staff, grouped",
        summary: "A nonprofit's or company's governance laid out plainly: Board of trustees, Leadership, Staff, each group with names, roles, terms or years, and optional small faces; folding groups for long lists.",
        show: "list",
        interaction: "open",
        stage: "light",
        photo: "optional",
        needs: ["people", "many"],
        images: 4,
        holds: [8, 60],
        layers: ["the page", "the head with a line on governance", "groups as ruled sections that can fold", "rows of names, roles and terms"],
        head: "'Our people' with a line on governance ('A board of seven, elected for three-year terms; 42 staff in 4 districts').",
        item: "Row: optional face 48px, name 17px, role 15px, term or years ('Trustee since 2019').",
        grid: "Group label in 3 columns; names in a 9-column table of three columns; groups open and fold.",
        type: "Body face; group labels in the display face 24px.",
        colour: "Paper; hairlines; the open group marked by a thin accent rule.",
        people: "Real names and terms as published in the annual report; donors check this. Staff by first name and role is fine if they prefer privacy.",
        mobile: {
            layout: "open-stack",
            order: ["head", "groups as accordions (Board open first)", "rows of name, role and term"],
            people: "Rows 56px: name and role, the term under.",
            visual: "Faces 44px if any.",
            keep: ["every group", "terms and years"],
            drop: ["the three-column table"],
            tap: "Group headers are 56px buttons; rows aren't tappable unless they link.",
            tablet: "Groups open, two columns of names.",
            watch: "A 60-name table on a phone is a wall; fold the groups.",
        },
        motion: "Groups open with a height ease; none with reduced motion.",
        a11y: "Group headers are buttons with aria-expanded inside headings; names stay in the HTML when folded.",
        wireframe: `OUR PEOPLE · board of 7, 42 staff in 4 districts
BOARD OF TRUSTEES  −
  Justice (r) Shahida Parveen   Chair            since 2019
  Kamran Lodhi                  Treasurer, ACCA  since 2021
LEADERSHIP         +
FIELD STAFF (34)   +`,
        bestFor: ["nonprofit", "fintech", "law-consulting", "health-clinic", "edtech"],
        personality: ["trustworthy", "structured", "serious", "honest", "clear"],
        avoidWhen: "A small team without a formal board; it reads as bureaucracy.",
        studiedFrom: "Nonprofit and listed-company 'governance' pages grouping board, leadership and staff with terms; foundation sites with folding staff lists.",
    },
    {
        id: "careers-teaser",
        family: "circle",
        name: "We're hiring",
        summary: "A short band after the team: one line on what it's like to work there, a strip of real candids or faces, and the open roles as rows with team, city and type, each linking to the role.",
        show: "list",
        interaction: "static",
        stage: "brand",
        photo: "optional",
        needs: ["people", "hiring"],
        images: 3,
        holds: [1, 8],
        layers: ["a brand-colour band", "a line and a small strip of team candids or faces", "open roles as ruled rows", "a link to all roles"],
        head: "'We're hiring' with the count ('3 open roles'), and one honest line about the work.",
        item: "Role row: title 20px, team, city or remote, full-time/part-time, an arrow; the whole row is the link.",
        grid: "Line and strip in 5 columns at the left; roles in 7 at the right.",
        type: "Display face for the line; body face for roles.",
        colour: "A saturated brand band; white or ink text depending on contrast.",
        people: "Only roles that are really open, with the real location and type; remove the band when there are none rather than 'always hiring'.",
        mobile: {
            layout: "open-stack",
            order: ["line and count", "the candid strip as a 3-photo row", "roles as rows", "all roles link"],
            people: "Role rows 64px: title, then team · city · type.",
            visual: "Three small candids side by side, 1:1.",
            keep: ["every open role with city and type"],
            drop: ["the two-column layout"],
            tap: "Each role row is a 64px link; 'See all roles' 48px.",
            tablet: "Line on top, roles full width.",
            watch: "Role details in four columns wrap to a mess; stack them in one line of small text.",
        },
        motion: "The arrow slides on hover and focus; nothing else.",
        a11y: "Roles are a list of links named by the role title; the count is text.",
        wireframe: `WE'RE HIRING · 3 OPEN ROLES
Small team, real ownership.     Senior backend engineer  Payments · Lahore · Full-time  →
[c][c][c]                       Product designer         Core · Remote (PK) · Full-time →
                                Support lead (Urdu)      Support · Karachi · Full-time  →`,
        bestFor: ["saas", "developer-tool", "ai-product", "creative-agency", "fintech"],
        personality: ["friendly", "confident", "modern", "honest", "clear"],
        avoidWhen: "Nothing is open; a careers band with no roles is a dead end.",
        studiedFrom: "Startup and agency pages closing the team section with open roles as rows and a candid strip; 'join us' teasers.",
    },
];
export const getTeam = (id) => TEAM_RECIPES.find((p) => p.id === id);
export const teamFamilyOf = (p) => TEAM_FAMILIES.find((f) => f.id === p.family);
export const teamCount = TEAM_RECIPES.length;
export const teamFamilyCount = TEAM_FAMILIES.length;
