// The FAQ catalog. An FAQ (frequently asked questions, questions and answers, help, "before you book") is the
// section that answers the doubts a visitor has right before they act: what it costs and what's included, whether
// insurance covers it, what to bring, how to cancel, whether they qualify. The AI default is a centred heading
// "Frequently Asked Questions", eight grey boxes with chevrons, filler questions nobody asks ("What makes us
// different?") and answers that start with "Great question!". Real sites only add the section when the purchase is
// complex, the niche is regulated, the price raises objections, or the visit has logistics, and then pick the shape
// that fits how people look for the answer: a short list next to the price, topics, search, a person who answers,
// a table of policies, a checklist for the visit. Each recipe is that shape, how the questions are arranged, how the
// disclosure works for keyboard and screen readers, what it needs from the client, and its phone plan.
// Studied from 663 Dribbble shots (25 searches: faq section, faq landing page, faq accordion, faq ui, frequently
// asked questions, faq page design, faq mobile, faq web design, help center, support page, faq saas, faq pricing,
// faq clinic, faq dental, faq law firm, faq event, faq conference, faq real estate, faq ecommerce, faq fintech,
// faq gym, faq restaurant, questions and answers, faq dark, faq minimal), about 170 looked at closely on contact
// sheets, about 80 ideas noted, plus the FAQ patterns in the layout library and the niche studies.
//
// Rules that hold for every recipe:
//  - Only questions real customers ask (from the inbox, the phone, the sales calls), in their words. No question,
//    no section: an FAQ written to fill space is worse than none.
//  - The first sentence of every answer IS the answer ("Yes, we take Saya Health and Noor Takaful."), then the detail.
//  - Every disclosure is a real <button> with aria-expanded inside a heading, works with Enter and Space, never
//    opens on hover, and keeps its answer in the HTML (so search, find-in-page and the FAQPage data can read it).
//  - The list ends with a way to ask a person, with the channel and how fast they answer.
export const FAQ_PHONE_LAYOUTS = {
    accordion: "One column of full-width question rows (56px+ tall, the whole row is the button, the +/− at the right edge); tapping opens the answer in place below it and the page never jumps.",
    "open-stack": "Every answer stays open: question in bold, answer under it, a hairline between pairs, short enough that the whole list is a two-minute read.",
    "chips-accordion": "Topic chips in one horizontal scroll row that sticks under the site bar while the list scrolls; tapping a chip jumps to (or filters to) its group of accordion rows.",
    "search-top": "The search field sits at the top, full width and 52px tall, with three suggested questions as chips under it; results replace the list as the visitor types.",
    "swipe-cards": "Each question is a card about 82% of the screen wide in a scroll-snap row so the next peeks, with a count; tapping a card flips or opens it to the answer.",
    thread: "A single column like a messaging app: the visitor's question in a bubble on the right, the answer in a bubble on the left, with the name and face of who answered.",
    "drill-in": "A list of topics or questions as 56px rows with a chevron; tapping slides in the answer (or the topic's questions) with a Back button at the top, like a settings screen.",
    rows: "Table rows become stacked blocks: the question first, the short answer (Yes / No / Rs 2,000) in bold beside or under it, the condition in small text, a hairline between.",
};
/** Rules every FAQ section follows on phones, whatever its recipe. */
export const FAQ_PHONE_RULES = [
    "Every question row is a tap target at least 56px tall and the full width of the column; the +/− or chevron is decoration, never the only thing you can tap.",
    "Questions wrap onto two or three lines at 17–18px; they are never truncated with an ellipsis, and the icon stays top-aligned with the first line.",
    "Opening an answer never scrolls the page on its own and never closes the answer the visitor was reading above it in a way that yanks the page up; if one-open-at-a-time is used, keep the opened row's top where it was.",
    "Long answers (over about 80 words) open with the one-line answer in bold, then the detail, then a link; a numbered list beats a wall of text.",
    "Topic chips scroll sideways in one row and stick under the site bar; each chip is 44px tall, and the active one is marked by more than colour.",
    "The 'still have a question?' hand-off sits right after the last question with a real channel (call, WhatsApp, email) as a 52px button and the time it takes to answer.",
    "Search fields are 52px tall with type=search, a visible label or clear placeholder, and results that update without a page load; 'no results' offers the contact hand-off.",
    "Nothing scrolls sideways except a deliberate swipe row of cards with the next card peeking and a count.",
    "Answers are 16px with a 1.55 line height inside 20px side padding; no cards nested inside cards eating the width, and links inside answers get 44px hit areas.",
];
/** The phone rules in one line, for the spec. */
export const FAQ_PHONE_SUMMARY = "56px full-width question rows, whole row tappable; questions wrap, never truncate; opening never jumps the page; long answers start with the answer in bold; topic chips scroll and stick, 44px; a real contact button after the last question; 52px search; no sideways scroll except a peeking swipe row.";
/** Rules every FAQ keeps: when it earns its place, how answers are written, how the widget works, the structured data. */
export const FAQ_WRITING_RULES = [
    "An FAQ earns its place when the purchase is complex or expensive, the niche is regulated (health, law, money, insurance), the price raises objections, or the visit has logistics (booking, parking, what to bring, refunds). A portfolio or a café rarely needs one.",
    "Only real questions, in the customer's words, taken from calls, emails and sales objections; five true questions beat fifteen invented ones. Never 'What makes you different?' or 'Why choose us?'.",
    "The first sentence of the answer is the answer (Yes / No / the price / the time), then the condition, then a link to the full policy. No 'Great question!', no marketing in answers.",
    "Each question is a real <button aria-expanded> inside a heading (or a native <details>/<summary>), works with Tab, Enter and Space, has a visible focus ring, and never opens on hover alone.",
    "Answers stay in the HTML when closed (hidden, not fetched later), so find-in-page, search engines and screen readers can reach them; an answer can be linked to by its own #id.",
    "Mark the questions up as schema.org FAQPage (JSON-LD, one Question / acceptedAnswer per pair) only when the page's own visible questions match it word for word; don't use it for ads or for questions the page doesn't show.",
    "Regulated answers (dosage, legal outcomes, returns on money) say who wrote or checked them and when, and never promise a result.",
];
export const FAQ_FAMILIES = [
    { id: "list", name: "One list that opens", idea: "The accordion done properly: ruled rows beside a held head, questions numbered like an index, two columns for short lists, or the list beside a photo of the place." },
    { id: "open", name: "Answers left open", idea: "Nothing to click: every answer is on the page, set as two columns of pairs, as an editorial page with the question in the margin, or as a list that drives one answer panel." },
    { id: "topics", name: "Sorted by topic", idea: "When there are more than a dozen questions: tabs of topics over the list, a sticky sidebar of topics beside a long page, or topic cards that each show their top questions." },
    { id: "search", name: "Search first", idea: "The visitor types before they read: a search field with suggested questions that filters as they type, or an assistant that answers from the FAQ and shows its sources." },
    { id: "voices", name: "Answered by people", idea: "The answer comes from someone: a chat thread, answers signed by the doctor or lawyer with a review date, buyers' questions answered by the seller, or a short list beside the person you can call." },
    { id: "doubts", name: "Doubts near the decision", idea: "Questions that are really objections, placed where the visitor decides: a short list right under the prices, myths set against facts, or 'right for you if / not for you if'." },
    { id: "visit", name: "Before you come", idea: "Logistics for a visit, a class or an event: what to bring, where to park, when to arrive, grouped by the moment it matters; or questions on photos of the place." },
    { id: "policy", name: "Rules in writing", idea: "Answers that are policies: a table with the short answer in its own column (covered / not covered, the fee, the deadline), or a few yes/no questions that tell the visitor whether they qualify." },
];
export const FAQ_RECIPES = [
    // ---------------- list ----------------
    {
        id: "ruled-accordion",
        family: "list",
        name: "Ruled accordion beside a held head",
        summary: "The head (a short title, one line on who answers, a contact link) sits sticky in the left third; on the right, questions as full-width ruled rows with a + that turns to −, one answer open at a time.",
        show: "accordion",
        interaction: "toggle",
        stage: "light",
        needs: ["questions", "contact"],
        images: 0,
        holds: [5, 10],
        layers: ["the page", "the head held sticky on the left", "a top rule, then one hairline per row", "per row: question text, +/− at the right edge", "the open answer under its row"],
        head: "A small label ('Questions'), a 2-line title in the display face that says what the questions are about ('Before your first visit'), one line and a text link to ask a person.",
        item: "Question at 20–22px in the body face, medium weight, the full row is the button; a 28px +/− at the right edge; the answer at 16–17px, max 60ch, 24px under the question with a bold first sentence.",
        grid: "12 columns: head in 4 (sticky, top 120px), list in 7 from column 6; rows 76–88px closed with 1px rules; 120px of air above and below.",
        type: "Title in the display face 44–56px; questions in the body face 20–22px medium; answers 16–17px regular, 1.6 line height.",
        colour: "Ink on paper; rules at 18% ink; the +/− and the focus ring in the accent; the open row gets no box, only its answer.",
        answers: "One to four sentences each, the answer first; link to the full policy at the end rather than pasting it.",
        mobile: {
            layout: "accordion",
            order: ["label and title", "the questions as 56px+ rows", "ask-a-person line with a 52px button"],
            items: "Questions 17px wrap on two lines; + top-aligned with the first line; answer 16px under it with 20px padding.",
            visual: "No picture.",
            keep: ["the rules", "one-open-at-a-time", "the contact line"],
            drop: ["the sticky head (it scrolls with the page, above the list)"],
            tap: "Each full row is the button, 56px minimum; the contact button is 52px and full width.",
            tablet: "Head above the list, list 10 columns wide.",
            watch: "A sticky head in a 375px column covers the answers; unstick it below 900px.",
        },
        motion: "The answer opens with a 220ms height and opacity ease (grid-template-rows 0fr → 1fr) and the + rotates 45° into a ×; with reduced motion it opens at once.",
        a11y: "Each question is an <h3> holding a <button aria-expanded aria-controls> whose panel is a region labelled by it; or <details name=\"faq\"><summary> for one-open-at-a-time with no script. Focus ring 2px in the accent, offset 4px.",
        wireframe: `QUESTIONS                 ─────────────────────────────────────────
Before your first visit.  Do you take insurance?                  −
                          Yes: Saya Health, Noor Takaful and Indus Care panels.
Still unsure? Call the    Bring your card; we bill them directly.
front desk → 042 3571 88  ─────────────────────────────────────────
                          Does a scale and polish hurt?           +
                          ─────────────────────────────────────────
                          Can I bring my child to my appointment? +
                          ─────────────────────────────────────────`,
        bestFor: ["health-clinic", "law-consulting", "architecture-studio", "real-estate", "beauty-skincare", "wedding", "photographer-portfolio", "designer-portfolio"],
        personality: ["calm", "editorial", "trustworthy", "minimal", "clear"],
        avoidWhen: "There are more than 12 questions; past that people need topics or search.",
        studiedFrom: "Split FAQ sections with a sticky left head and a 'contact us' line, ruled rows with plus icons on the right; clinic and studio pages that keep it to six questions.",
    },
    {
        id: "numbered-index",
        family: "list",
        name: "Numbered questions like an index",
        summary: "Each question carries a large mono number (01, 02 …) set in its own column; rows are ruled like a table of contents, and the open answer sits indented under its number.",
        show: "accordion",
        interaction: "toggle",
        stage: "light",
        needs: ["questions"],
        images: 0,
        holds: [5, 9],
        layers: ["the page", "a heavy top rule", "per row: the number, the question, the +/−", "the open answer indented to the question's column"],
        head: "A big title on its own line ('07 things people ask before they sign') where the number matches the count, with one short line under it.",
        item: "The number in mono 14px or in the display face 40px in a 120px column; the question 22–26px; the answer under the question's column, max 58ch.",
        grid: "Content width 10/12, centred; three tracks: number 120px, question 1fr, icon 48px; rows 84px closed; a thicker rule above the first row.",
        type: "Numbers in mono or the display face, tabular; questions in the display face at 24px or the body face medium; answers 16–17px.",
        colour: "Ink on paper or on a deep brand colour; numbers at 45% ink so the question leads; the open row's number turns the accent.",
        answers: "Short and plain; the number makes it feel like a document, so each answer reads like a clause: fact, condition, link.",
        mobile: {
            layout: "accordion",
            order: ["title with its count", "numbered rows", "contact line"],
            items: "The number moves above the question as a 12px mono label ('03 / 07'), the question 18px under it; the row stays the button.",
            visual: "No picture.",
            keep: ["the numbers", "the ruled rows"],
            drop: ["the separate number column"],
            tap: "Full row 64px+ (it now holds the number and the question).",
            tablet: "Number column shrinks to 72px.",
            watch: "A 120px number column leaves 200px for the question at 375px; move the number above it.",
        },
        motion: "Same height ease as any accordion; the number cross-fades to the accent when its row opens.",
        a11y: "An <ol> of items so the count is announced; each item an <h3><button aria-expanded> with the number inside the button text ('Question 3 of 7') visually as the label.",
        wireframe: `07 things people ask before they sign
════════════════════════════════════════════════════════
01   How long does a brand identity take?              +
────────────────────────────────────────────────────────
02   What do you need from us before we start?         −
     A one-page brief, your current files and one
     decision-maker who can sign off within 48 hours.
────────────────────────────────────────────────────────
03   Can we pay in two parts?                          +`,
        bestFor: ["creative-agency", "designer-portfolio", "saas", "ai-product", "architecture-studio", "law-consulting", "developer-tool"],
        personality: ["editorial", "confident", "structured", "minimal", "precise"],
        avoidWhen: "The questions have no order and the list is long; numbering 18 questions looks like a contract.",
        studiedFrom: "FAQ lists numbered 001–005 in mono, 'NN before you ask' headings, studio pages with indexed questions in a heavy ruled table.",
    },
    {
        id: "two-column-accordion",
        family: "list",
        name: "Two columns of short questions",
        summary: "A short head centred above two columns of rounded question boxes; each box opens on its own, so a column can grow without moving the other.",
        show: "accordion",
        interaction: "toggle",
        stage: "light",
        needs: ["questions"],
        images: 0,
        holds: [6, 12],
        layers: ["a tinted band", "two independent columns", "per question: a rounded box with the question and a +", "the open box grows with a slightly darker tint"],
        head: "A small label and a plain, centred title ('Let's clear a few things up'), one line under it; no 'Frequently Asked Questions' in caps.",
        item: "A box with 20px padding, 16–18px question, a 24px + in a circle; the open box holds the answer in 15–16px and gets a 1.5px accent border.",
        grid: "Content width 10/12; two columns with a 20px gap, each a flex column with a 12px gap so they move independently; 120px top and bottom.",
        type: "Title 40–48px; questions in the body face 17px semibold; answers 15–16px.",
        colour: "Boxes white on a tinted band (or the band's ink at 6% on dark); the open box's border and + in the accent.",
        answers: "Short (two or three lines) so the columns stay even; anything longer gets a link.",
        mobile: {
            layout: "accordion",
            order: ["label and title", "the boxes in one column, left column first", "contact line"],
            items: "One column of boxes, 56px+ each, 10px apart; questions wrap.",
            visual: "No picture.",
            keep: ["the boxes", "the accent border on the open one"],
            drop: ["the second column (it joins the first, in reading order)"],
            tap: "The whole box is the button, 56px minimum.",
            tablet: "Keeps two columns down to 820px.",
            watch: "A CSS grid of two columns with rows makes the neighbour stretch when one opens; use two flex columns.",
        },
        motion: "The box grows with a 200ms height ease; nothing else moves.",
        a11y: "Each box an <h3><button aria-expanded>; the two columns are one list in the DOM (CSS columns or a split), so screen readers read them in order.",
        wireframe: `             Let's clear a few things up.
  ┌─────────────────────────────┐ ┌─────────────────────────────┐
  │ Is the course recorded?   × │ │ Who mentors me?           + │
  │ No. Every class is live,    │ └─────────────────────────────┘
  │ recordings stay 30 days.    │ ┌─────────────────────────────┐
  └─────────────────────────────┘ │ Is it for repeaters too?  + │
  ┌─────────────────────────────┐ └─────────────────────────────┘
  │ Can I talk to my mentor?  + │ ┌─────────────────────────────┐
  └─────────────────────────────┘ │ What's in the mock exams? + │`,
        bestFor: ["edtech", "saas", "ai-product", "fitness-gym", "kids-toys", "event-conference", "fintech"],
        personality: ["friendly", "clear", "modern", "approachable", "clean"],
        avoidWhen: "Answers are long or legal; two columns of long answers become a wall.",
        studiedFrom: "'Let's clear a few things up' two-column boxed FAQs on course and SaaS sites; two-column accordions with an icon per question.",
    },
    {
        id: "photo-beside",
        family: "list",
        name: "Accordion beside a photo of the place",
        summary: "A tall photo of the place or the thing (the house, the dining room, the treatment room) fills one side; the questions sit beside it, so the answers feel grounded in somewhere real.",
        show: "accordion",
        interaction: "toggle",
        stage: "photo",
        needs: ["questions", "photos"],
        images: 1,
        holds: [4, 7],
        layers: ["the page", "the photo, full height of the section, rounded or bled to the edge", "an optional caption chip on the photo", "the head and the ruled questions beside it"],
        head: "Title and one line above the questions; a contact chip ('Talk to Sana, our agent') can sit over the photo's corner.",
        item: "Ruled rows like any accordion, 18–20px questions, + at the right; answers 16px.",
        grid: "Photo 5 columns (or bled to the left edge, 45% wide), list 6 columns; the photo is as tall as the list with four questions open, object-fit cover.",
        type: "Title 40–52px in the display face; questions in the body face.",
        colour: "Paper and ink; the photo carries the colour; rules 18% ink.",
        answers: "Few and practical (viewing, deposit, timing, what's included); this is a short list, not a help centre.",
        mobile: {
            layout: "accordion",
            order: ["title", "the photo as a 4:3 crop", "the questions", "contact button"],
            items: "Standard 56px rows under the photo.",
            visual: "4:3 crop, full bleed or 20px inset with a 16px radius; the caption chip stays on it.",
            keep: ["the photo", "the caption chip"],
            drop: ["the full-height photo (it becomes a 4:3 crop above the list)"],
            tap: "Rows 56px+, contact button 52px.",
            tablet: "Photo above the list at 16:9.",
            watch: "A full-height portrait photo above the list pushes the first question two screens down; crop it to 4:3.",
        },
        motion: "The photo can drift 24px on scroll (parallax) at most; the accordion as usual. Reduced motion: still.",
        a11y: "Each question an <h3><button aria-expanded aria-controls>; the photo has alt text describing the place; the caption chip is a real link if it names a person to contact.",
        wireframe: `┌──────────────────────┐   Questions before a viewing
│                      │   ─────────────────────────────────
│   [photo: the house, │   What's included in the price?   +
│    front garden]     │   ─────────────────────────────────
│                      │   How much is the deposit?        −
│  ┌────────────────┐  │   10% on signing; the rest at transfer,
│  │ Talk to Sana → │  │   usually 45 days later.
└──┴────────────────┴──┘   ─────────────────────────────────`,
        bestFor: ["real-estate", "restaurant", "hotel-travel", "wedding", "furniture-home", "coffee-cafe", "beauty-skincare"],
        personality: ["warm", "elegant", "calm", "human", "editorial"],
        avoidWhen: "There's no real photo of the place; a stock photo beside the questions is decoration.",
        excludeWhen: ["no-photos"],
        studiedFrom: "Real estate FAQs beside a house photo with a 'For sale' tag; restaurant and drinks FAQs beside a cut-out photo; contact chips sitting on the photo's corner.",
    },
    // ---------------- open ----------------
    {
        id: "open-two-column",
        family: "open",
        name: "Every answer on the page",
        summary: "No accordion at all: question and answer pairs set in two or three columns of text, each question bold, each answer short, so the visitor reads the whole thing in one sweep.",
        show: "open",
        interaction: "static",
        stage: "light",
        needs: ["questions"],
        images: 0,
        holds: [4, 9],
        layers: ["the page", "the head on its own row", "a grid of pairs", "a hairline above each pair"],
        head: "A plain title ('Good to know') and a line with the contact link; set left, not centred.",
        item: "The question in 18px semibold, the answer under it in 15–16px, 3–5 lines; a hairline above each pair.",
        grid: "Head 4 columns; pairs in a 2- or 3-column grid across 8 columns, 48px column gap, 40px row gap.",
        type: "Questions in the body face semibold; answers regular; no icons.",
        colour: "Ink on paper; hairlines 15% ink; links underlined in the accent.",
        answers: "Must be short (under 50 words) because they are all visible; if one needs more, link it.",
        mobile: {
            layout: "open-stack",
            order: ["title", "pairs in one column", "contact line"],
            items: "One column of pairs, hairline between, 28px apart.",
            visual: "No picture.",
            keep: ["every answer open"],
            drop: ["the extra columns"],
            tap: "Nothing to open; links in answers are 44px tall hit areas.",
            tablet: "Two columns.",
            watch: "Nine open pairs in one column is a long scroll; keep it to the six that matter most on phones and link the rest.",
        },
        motion: "None, or each pair fades up 12px once as it enters.",
        a11y: "A <dl> (dt question, dd answer) or h3 + p pairs; nothing interactive, so nothing to get wrong. Best for FAQPage data because what's in the HTML is what's on screen.",
        wireframe: `Good to know                Is there a free trial?      Can I change plans later?
Anything else? Write to     Yes, 14 days, no card.      Yes, any time; we prorate
hello@ledgerly.pk →                                     to the day.
                            ──────────────────────      ──────────────────────
                            Do you work with FBR?       Who can see my books?
                            Yes: invoices are FBR-      Only people you invite.
                            ready, with your NTN.       We never sell data.`,
        bestFor: ["saas", "developer-tool", "fintech", "ai-product", "nonprofit", "music-artist", "coffee-cafe"],
        personality: ["clear", "honest", "minimal", "calm", "readable"],
        avoidWhen: "There are more than nine questions or any answer needs a paragraph.",
        studiedFrom: "Help pages that lay every question and answer out in a three-column grid with no clicking; minimal SaaS FAQs with bold questions and short answers.",
    },
    {
        id: "question-margin",
        family: "open",
        name: "Questions in the margin",
        summary: "Set like a well-made document: each question in the display face in the left margin, its full answer as body text on the right, with a rule between; for answers that need a paragraph.",
        show: "open",
        interaction: "static",
        stage: "light",
        needs: ["questions"],
        images: 0,
        holds: [3, 7],
        layers: ["the page", "a rule above each pair", "the question in the margin column", "the answer as running text, with links and lists"],
        head: "A large title across the top ('Everything you should know before you instruct us'), a reviewed-by line with a date.",
        item: "Question 26–32px in the display face (serif or the heading face) across 4 columns; the answer 17–18px running text across 6 columns, with short lists and links.",
        grid: "12 columns: question 1–4, answer 6–11; pairs 64px apart; a 1px rule across the full content width above each.",
        type: "Questions in the display face, italic or light; answers in a readable text face at 17–18px, 1.65 line height.",
        colour: "Ink on warm paper; the rule and links in a dark accent; no boxes.",
        answers: "Proper paragraphs (60–160 words) for questions that deserve them: fees, timelines, what happens if; still answer-first.",
        mobile: {
            layout: "open-stack",
            order: ["title and reviewed-by line", "each question then its answer", "contact line"],
            items: "Question 22px in the display face, answer 16px under it; 40px between pairs with a rule.",
            visual: "No picture.",
            keep: ["the display face on questions", "the reviewed-by line"],
            drop: ["the margin column"],
            tap: "Links 44px tall.",
            tablet: "Margin column becomes 3 of 8.",
            watch: "Long open answers on a phone are a long read; add an in-page list of the questions at the top that jumps to each.",
        },
        motion: "None.",
        a11y: "h3 for each question, the answer as normal paragraphs; give each h3 an id so a question can be linked to; a jump list at the top as a <nav>.",
        wireframe: `Everything you should know before you instruct us
Reviewed by Ayesha Malik, Advocate High Court · March 2026
──────────────────────────────────────────────────────────────────
How are your fees     We quote a fixed fee for each stage after the
worked out?           first meeting: filing, hearings, judgment. You
                      pay stage by stage, never by the hour.
──────────────────────────────────────────────────────────────────
What if we lose?      You pay for the stages already done, nothing
                      more. We will never promise you an outcome.`,
        bestFor: ["law-consulting", "health-clinic", "fintech", "architecture-studio", "nonprofit", "jewelry"],
        personality: ["editorial", "literary", "serious", "trustworthy", "calm"],
        avoidWhen: "The answers are one-liners; a margin layout with one-line answers looks empty.",
        studiedFrom: "Editorial FAQ pages with serif questions in the left margin and long answers on the right; law-firm pages with fee questions answered in full.",
    },
    {
        id: "master-detail",
        family: "open",
        name: "Question list with one answer panel",
        summary: "The questions are a list on the left; the selected one's answer fills a large panel on the right, with room for a list, a link or a small picture. Like tabs, but for 5–8 questions.",
        show: "tabs",
        interaction: "switch",
        stage: "dark",
        needs: ["questions"],
        images: 0,
        holds: [4, 8],
        layers: ["a dark or tinted band", "the question list, one row highlighted", "the answer panel, a larger card on the right", "the answer, with optional bullets and a button"],
        head: "Title over the list ('Still have questions?'), the list right under it.",
        item: "A question row 56–64px with an arrow; the active one filled in the accent; the panel holds the answer at 17px with up to 5 bullets and one link.",
        grid: "List 5 columns, panel 6 columns from column 7, panel as tall as the list; 24px radius on the panel.",
        type: "Questions 16–17px semibold; answer 17px; panel title repeats the question at 24px.",
        colour: "Dark band, the active row in the accent, the panel one step lighter than the band.",
        answers: "Medium length (40–90 words) with a short list; the panel is big, so short answers look lost.",
        mobile: {
            layout: "accordion",
            order: ["title", "questions as rows; the answer opens under its row", "contact line"],
            items: "The panel's content moves under its question as an accordion answer.",
            visual: "No picture.",
            keep: ["the active colour on the open row"],
            drop: ["the side panel"],
            tap: "Rows 56px+.",
            tablet: "List above, panel below, the list as wrapping chips.",
            watch: "A panel that stays on the right on a phone puts the answer below all the questions; turn it into an accordion.",
        },
        motion: "The panel's content cross-fades (160ms) when the question changes; the active row slides its fill.",
        a11y: "A tablist (role=tablist, arrow keys move between questions) with one tabpanel; or, simpler and fine, buttons with aria-controls pointing at the panel and aria-pressed on the active one. All answers stay in the DOM (hidden), so find-in-page works.",
        wireframe: `Still have questions?
┌────────────────────────────────┐ ┌──────────────────────────────────┐
│ What if my project doesn't  →  │ │ Every project is different.      │
│ fit a set package?             │ │                                  │
├────────────────────────────────┤ │ We quote from a 30-minute call:  │
│ Can you work with our team? →  │ │ · what you need in 8 weeks       │
├────────────────────────────────┤ │ · who on your side signs off     │
│ Do you work with startups?  →  │ │ · one price, in writing          │
├────────────────────────────────┤ │                                  │
│ What happens after launch?  →  │ │ Book a call →                    │
└────────────────────────────────┘ └──────────────────────────────────┘`,
        bestFor: ["creative-agency", "saas", "ai-product", "developer-tool", "fintech", "automotive"],
        personality: ["confident", "modern", "bold", "structured", "technical"],
        avoidWhen: "There are more than eight questions, or answers are one line.",
        studiedFrom: "'Still have questions?' sections with a highlighted question row on the left and a large answer card on the right; FAQ cards on dark SaaS pages.",
    },
    // ---------------- topics ----------------
    {
        id: "topic-tabs",
        family: "topics",
        name: "Topic tabs over the list",
        summary: "A row of topic tabs (Booking, Payment, Insurance, After treatment) sits above one accordion; picking a topic swaps the list, with a count on each tab.",
        show: "tabs",
        interaction: "switch",
        stage: "light",
        needs: ["questions", "topics"],
        images: 0,
        holds: [10, 30],
        layers: ["the page", "the head", "the tab row with counts", "the accordion for the chosen topic"],
        head: "Title and a line; the tabs right under it, left-aligned with the list.",
        item: "Tabs as pills 44px tall with a count ('Payment 6'); the list as ruled accordion rows.",
        grid: "Content width 8/12 centred, or head 4 + tabs and list 8; tabs wrap on two lines if needed, never scroll on desktop.",
        type: "Tabs 15px medium; questions 18–20px; answers 16px.",
        colour: "Active tab filled in ink or the accent; inactive outlined; list as the ruled accordion.",
        answers: "As the accordion; group questions so no topic has more than eight.",
        mobile: {
            layout: "chips-accordion",
            order: ["title", "topic chips in one scrolling row (sticky)", "the chosen topic's questions", "contact button"],
            items: "Chips 44px, scroll sideways; the list under them as 56px rows.",
            visual: "No picture.",
            keep: ["the counts on chips", "one list at a time"],
            drop: ["wrapping tabs (they become one scrolling row)"],
            tap: "Chips 44px tall with 8px gaps; rows 56px+.",
            tablet: "Tabs wrap on two lines.",
            watch: "Five wrapping tab rows on a phone push the questions off screen; one scrolling chip row, sticky.",
        },
        motion: "The list cross-fades (150ms) when the topic changes; height animates so the page doesn't jump.",
        a11y: "role=tablist with aria-selected tabs and arrow-key movement, each list a tabpanel; or plain filter buttons with aria-pressed and the list's heading updated. A hash per topic (#payment) so it can be linked.",
        wireframe: `Questions, by topic
( Booking 5 ) ( Payment 6 )( Insurance 4 )( After treatment 7 )
──────────────────────────────────────────────────────────────
Can I pay in instalments?                                    −
Yes, for treatments over Rs 60,000: three monthly payments,
no interest, with a signed plan.
──────────────────────────────────────────────────────────────
Do you take cards?                                           +`,
        bestFor: ["health-clinic", "fintech", "edtech", "event-conference", "fashion-ecommerce", "saas", "hotel-travel", "furniture-home"],
        personality: ["clear", "trustworthy", "structured", "friendly", "clean"],
        avoidWhen: "There are fewer than ten questions; tabs for nine questions just hide them.",
        studiedFrom: "Category pills (General, Pricing, Dashboard, API) above an accordion; bank FAQs with topic chips and counts; e-commerce FAQs by Payment, Shipping, Returns.",
    },
    {
        id: "sidebar-topics",
        family: "topics",
        name: "Sticky topic sidebar beside a long page",
        summary: "A long FAQ page: the topics as a sticky sidebar list on the left that tracks where you are, and every topic's questions as open sections on the right, one after another.",
        show: "open",
        interaction: "static",
        stage: "light",
        needs: ["questions", "topics", "many"],
        images: 0,
        holds: [15, 60],
        layers: ["the page", "the sticky sidebar of topics, current one marked", "topic sections with their own heading", "questions inside each, as accordions or open pairs"],
        head: "Page-level title and a search link; each topic section has its own h2.",
        item: "Topic links 15px in the sidebar with a 2px marker on the current one; questions as accordion rows under each topic heading.",
        grid: "Sidebar 3 columns sticky at top 100px, content 8 columns from column 5; topic sections 80px apart.",
        type: "Topic headings 28–32px; questions 18px; sidebar 15px.",
        colour: "Quiet: ink on paper, the current topic marker in the accent.",
        answers: "Can be longer here: this is the help page, not a home-page section. Each topic starts with the most-asked question.",
        mobile: {
            layout: "chips-accordion",
            order: ["title", "topic chips (sticky)", "each topic: heading then rows", "contact button"],
            items: "The sidebar becomes a sticky chip row; chips jump to their topic heading and the current one is marked as you scroll.",
            visual: "No picture.",
            keep: ["current-topic tracking"],
            drop: ["the sidebar column"],
            tap: "Chips 44px; rows 56px+.",
            tablet: "Sidebar becomes the chip row below 1024px.",
            watch: "A sidebar stacked above 40 questions is a wall of links before any answer; make it a sticky chip row.",
        },
        motion: "None beyond the current-topic marker sliding (IntersectionObserver).",
        a11y: "The sidebar is a <nav aria-label=\"FAQ topics\"> with aria-current on the current topic; topic sections are <section aria-labelledby>; scroll-margin-top so headings don't hide under the sticky bar.",
        wireframe: `Help
┌───────────────┐  Orders
│▌Orders      6 │  ───────────────────────────────────────────
│ Delivery    8 │  Can I change my order after paying?      +
│ Returns     5 │  ───────────────────────────────────────────
│ Sizes       4 │  How do I track my parcel?                +
│ Payment     7 │
└───────────────┘  Delivery
                   ───────────────────────────────────────────
                   How long to Karachi?  2–3 working days.  −`,
        bestFor: ["fashion-ecommerce", "furniture-home", "saas", "developer-tool", "fintech", "edtech", "jewelry", "kids-toys"],
        personality: ["clear", "structured", "neutral", "readable", "trustworthy"],
        avoidWhen: "It's a section on the home page; this is a help page shape.",
        studiedFrom: "Bank and e-commerce help pages with a topic sidebar (Accounts, Cards, Loans, Security) beside the questions; sidebars with a marker on the current topic.",
    },
    {
        id: "topic-cards",
        family: "topics",
        name: "Topic cards with their top questions",
        summary: "A grid of topic cards (each with a small picture or icon that means something, its name and its three most-asked questions as links), leading to the full answers.",
        show: "cards",
        interaction: "static",
        stage: "light",
        needs: ["questions", "topics", "many"],
        images: 0,
        holds: [12, 40],
        layers: ["the page", "the head with an optional search", "a 3- or 4-column card grid", "per card: icon or small photo, topic name, three question links, 'all 9 →'"],
        head: "Title ('How can we help?'), optional search under it; cards below.",
        item: "Card with 24px padding: a 40px icon or a 16:9 photo, topic 20px, three question links 15px with arrows, a 'See all 9' link.",
        grid: "3 or 4 columns, 20px gaps; content width 10/12.",
        type: "Topic names 20px semibold; questions 15px as links.",
        colour: "White cards on a tinted page, or hairline cards on paper; icons in one line style in the accent.",
        answers: "Live on their own page or in an accordion under the cards; each card shows the three questions people ask most.",
        mobile: {
            layout: "drill-in",
            order: ["title and search", "topic rows with icon and count", "tap a topic: its questions slide in, with Back", "contact button"],
            items: "Cards become 64px rows (icon, topic, count, chevron); the three questions show only after the tap.",
            visual: "Icons stay at 28px; photos drop.",
            keep: ["the icons", "the counts"],
            drop: ["the three questions per card (behind the tap)", "the card photos"],
            tap: "Rows 64px; Back button 44px.",
            tablet: "Two columns of cards.",
            watch: "Twelve full cards stacked is twelve screens; turn them into rows.",
        },
        motion: "Cards lift 2px on hover (desktop only); the drill-in on phones slides 24px with a fade.",
        a11y: "Cards are <section> with an h3; the question links are real links; no whole-card link wrapping other links. On phones the drill-in is a disclosure (aria-expanded) or a real page, and Back returns focus to the topic.",
        wireframe: `How can we help?            [ Search questions…            ]
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ ⌂ Buying vs rent │ │ ₨ Fees & tax     │ │ ✎ Paperwork      │
│ Is a 5-marla…  → │ │ What's the CVT?→ │ │ What's an NOC? → │
│ Can I rent to…  →│ │ Who pays the…  → │ │ How long does… → │
│ All 9 →          │ │ All 6 →          │ │ All 7 →          │
└──────────────────┘ └──────────────────┘ └──────────────────┘`,
        bestFor: ["real-estate", "fintech", "saas", "fashion-ecommerce", "edtech", "hotel-travel", "automotive"],
        personality: ["friendly", "clear", "structured", "approachable", "modern"],
        avoidWhen: "There are fewer than three topics or fewer than twelve questions.",
        studiedFrom: "Help-centre grids of topic cards with their top questions, real estate FAQs with photo topic cards ('Buying vs leasing', 'Insurance'), landlord/tenant topic columns.",
    },
    // ---------------- search ----------------
    {
        id: "search-hero",
        family: "search",
        name: "Search with suggested questions",
        summary: "A big search field leads the section ('What do you want to know?'), with three suggested questions as chips under it; typing filters the accordion below live and highlights the match.",
        show: "search",
        interaction: "filter",
        stage: "brand",
        needs: ["questions", "many"],
        images: 0,
        holds: [12, 60],
        layers: ["a brand-coloured band", "the title and the search field", "suggested-question chips", "the filtered accordion on the page below", "a no-results state with the contact hand-off"],
        head: "Title as the question the visitor has ('What do you want to know?'), the field 56–64px under it, chips under the field.",
        item: "Field 640px wide, 60px tall, with a search icon and a clear button; chips 40px; results as accordion rows with the matched words marked.",
        grid: "Band full width with the field centred (or left at 5 columns); results 8 columns on the page below.",
        type: "Title 44–56px; field text 18px; results like the accordion.",
        colour: "Brand colour band, white field; marks in a pale accent; results on paper.",
        answers: "Write questions the way people type them ('refund', 'cancel', 'late'), and add a few synonyms per answer for the filter.",
        mobile: {
            layout: "search-top",
            order: ["title", "search field (52px)", "three chips", "the questions (filtered)", "no-results: contact button"],
            items: "Results replace the list as you type; the field stays at the top of the section.",
            visual: "No picture.",
            keep: ["the chips", "the no-results hand-off"],
            drop: ["the tall band (it shrinks to the title and the field)"],
            tap: "Field 52px with type=search; chips 44px; rows 56px+.",
            tablet: "Field 100% of 8 columns.",
            watch: "The phone keyboard covers half the screen; keep results directly under the field, not below a tall band.",
        },
        motion: "Results filter with a 120ms fade; no layout jump while typing (debounce 120ms).",
        a11y: "<label> for the field (visually hidden is fine), role=search on the form, an aria-live=polite count ('4 questions match'); all questions still in the HTML; works without script as a plain list.",
        wireframe: `██████████████████████████████████████████████████████████
██   What do you want to know?                            ██
██   ┌──────────────────────────────────────────────┐     ██
██   │ ⌕  refund                                   ×│     ██
██   └──────────────────────────────────────────────┘     ██
██   ( Cancel a booking ) ( Late delivery ) ( Sizes )     ██
██████████████████████████████████████████████████████████
  2 questions match
  How do I get a refund for a cancelled order?          +
  Refunds for faulty items: how long do they take?      +`,
        bestFor: ["fashion-ecommerce", "saas", "fintech", "hotel-travel", "edtech", "developer-tool", "kids-toys", "furniture-home"],
        personality: ["clear", "modern", "friendly", "technical", "neutral"],
        avoidWhen: "There are fewer than a dozen questions; a search field over eight questions is theatre.",
        studiedFrom: "'Questions, answered' search bars with suggested chips over the list; help centres led by 'How can we help?' fields; FAQ search with highlighted matches.",
    },
    {
        id: "ask-assistant",
        family: "search",
        name: "Ask box that answers from the FAQ",
        summary: "An ask field answers in a sentence or two drawn from the written FAQ and links the source questions; the full list sits under it, so nothing depends on the assistant.",
        show: "search",
        interaction: "type",
        stage: "dark",
        needs: ["questions", "assistant", "many"],
        images: 0,
        holds: [12, 80],
        layers: ["a dark panel", "the ask field with example prompts", "the answer card with its sources", "the plain FAQ list below the panel"],
        head: "'Ask about plans, data or setup' as the field's label; three example questions as chips.",
        item: "Answer card: 2–4 sentences, then 'From: How is my data stored? · Can I export?' as links to the written answers; a 'Talk to a person' link always under it.",
        grid: "Panel 8 columns centred, 32px padding; the written FAQ below in the usual accordion.",
        type: "Field 18px; answer 17px; sources 13px mono.",
        colour: "Dark panel, light field; sources in the accent; the written list on paper.",
        answers: "The written answers are the source of truth; the assistant only quotes and links them, and says 'I don't know, here's who to ask' when the FAQ doesn't cover it.",
        mobile: {
            layout: "search-top",
            order: ["field with chips", "answer card with sources", "the written questions", "contact button"],
            items: "Answer card full width; sources as 44px links.",
            visual: "No picture.",
            keep: ["the sources", "the written list", "the person link"],
            drop: ["chips beyond three"],
            tap: "Field 52px; send button 44px; chips 44px.",
            tablet: "Panel full width of the content.",
            watch: "An answer card without sources on a phone looks like the final word; sources must show without scrolling sideways.",
        },
        motion: "The answer streams in by sentence or fades in whole; respect reduced motion (show at once).",
        a11y: "The answer region is aria-live=polite; the field has a label; the written FAQ is the accessible fallback and is always on the page.",
        wireframe: `┌────────────────────────────────────────────────────────┐
│ Ask about plans, data or setup                         │
│ [ can my accountant see my invoices?             ] ↵   │
│ ( Free trial? ) ( Export to Excel ) ( FBR invoices )   │
│ ────────────────────────────────────────────────────── │
│ Yes. Invite them as a Viewer: they see invoices and    │
│ reports, can't edit or delete.                         │
│ From: Who can see my books? · Roles and permissions    │
│ Not it? Talk to a person →                             │
└────────────────────────────────────────────────────────┘
All questions ↓`,
        bestFor: ["ai-product", "saas", "developer-tool", "fintech"],
        personality: ["technical", "modern", "futuristic", "precise", "clean"],
        avoidWhen: "There's no assistant built on the written answers, or the niche is regulated advice (health, law) where a generated answer can do harm.",
        studiedFrom: "AI support pages with an ask field over chat-style answer cards; 'Ask me' buttons beside FAQ search; answer cards that cite their source articles.",
    },
    // ---------------- voices ----------------
    {
        id: "chat-bubbles",
        family: "voices",
        name: "Questions as a chat",
        summary: "The FAQ is a conversation: the visitor's question in a bubble on the right, the answer from a named person on the left, with their face; more questions are reply chips at the bottom.",
        show: "chat",
        interaction: "toggle",
        stage: "light",
        needs: ["questions", "person"],
        images: 1,
        holds: [4, 8],
        layers: ["the page", "a phone-width column", "question bubbles (right) and answer bubbles (left) with a small face", "reply chips for the remaining questions"],
        head: "'Ask us anything' with the face and name of who answers ('Hina, studio manager, answers within an hour').",
        item: "Question bubble in the accent, right-aligned; answer bubble in a light tint, left, with a 32px face; chips 40px for other questions.",
        grid: "A 560px column centred (or beside the head at 5 + 6 columns); bubbles max 80% of the column.",
        type: "Bubbles 16px; names 13px.",
        colour: "Accent bubbles for the visitor, tinted bubbles for the answers; a light page.",
        answers: "Written as a person talks: short, warm, first person, still answer-first ('Yes! Bring…').",
        mobile: {
            layout: "thread",
            order: ["who answers (face, name, time to reply)", "the thread", "chips for more questions", "WhatsApp button"],
            items: "Bubbles max 85% of the width; chips wrap.",
            visual: "Faces at 28px.",
            keep: ["the faces", "the chips"],
            drop: [],
            tap: "Chips 44px; WhatsApp button 52px.",
            tablet: "Same column, centred.",
            watch: "Tapping a chip must add its Q and A to the thread without jumping the page to the top.",
        },
        motion: "Tapping a chip adds the question bubble, a 600ms typing dot, then the answer; reduced motion: both appear at once.",
        a11y: "Chips are buttons that reveal pre-written answers (all answers in the HTML, hidden until chosen); the thread is a list with 'You asked' / 'Hina answered' as visually hidden labels; the live region announces new answers.",
        wireframe: `Ask us anything · Hina answers within an hour
                         ┌─────────────────────────────┐
                         │ How much does a shoot cost? │
                         └─────────────────────────────┘
(H) ┌─────────────────────────────────────┐
    │ From Rs 45,000 for a 2-hour family  │
    │ shoot, edited photos in 10 days.    │
    └─────────────────────────────────────┘
( What's your process? ) ( Can we pick the place? ) ( Payment? )`,
        bestFor: ["photographer-portfolio", "wedding", "beauty-skincare", "kids-toys", "coffee-cafe", "designer-portfolio", "fitness-gym"],
        personality: ["friendly", "playful", "warm", "human", "personal"],
        avoidWhen: "The answers are policies or legal; chat bubbles make a refund rule look casual.",
        studiedFrom: "FAQ sections drawn as message threads with reply chips; mobile help screens as chats; small studios that answer in first person.",
    },
    {
        id: "signed-answers",
        family: "voices",
        name: "Answers signed by the expert",
        summary: "Each answer carries who wrote it (face, name, credential) and when it was last reviewed, so health, legal and money answers read as advice from a person, not a website.",
        show: "accordion",
        interaction: "toggle",
        stage: "light",
        needs: ["questions", "person"],
        images: 1,
        holds: [4, 10],
        layers: ["the page", "the expert's portrait and credential beside the head", "the accordion", "a byline under each open answer"],
        head: "Title, then the expert: portrait 120px, name, credential ('BDS, PMDC 00000-D'), 'Reviewed March 2026'.",
        item: "Accordion row as usual; the open answer ends with a byline: small face, 'Dr Sana Iqbal · reviewed 12 Mar 2026'.",
        grid: "Head with portrait 4 columns, list 7 columns; the portrait is a real photo, square or 4:5.",
        type: "Questions 19px; answers 16–17px; byline 13px mono or small caps.",
        colour: "Clinical calm: paper, ink, one accent on the + and the byline.",
        answers: "Medically or legally careful: what it usually is, what changes it, when to see someone; never a promise; a review date on every one.",
        mobile: {
            layout: "accordion",
            order: ["title", "the expert (64px face, name, credential, review date)", "rows", "book button"],
            items: "Standard rows; the byline stays under each answer.",
            visual: "Portrait as a 64px circle beside the name.",
            keep: ["the credential", "the review date", "the bylines"],
            drop: ["the large portrait (it shrinks to 64px)"],
            tap: "Rows 56px+; book button 52px.",
            tablet: "Portrait beside the title.",
            watch: "The review date and credential are the point; never drop them on phones to save space.",
        },
        motion: "Accordion as usual; nothing else.",
        a11y: "Each question an <h3><button aria-expanded>; the byline in a <footer> inside each answer; portrait alt names the person; dates in <time datetime>.",
        wireframe: `Your questions, answered by Dr Sana Iqbal
(portrait) BDS, PMDC 00000-D · reviewed 12 March 2026
──────────────────────────────────────────────────────
Is teeth whitening safe for sensitive teeth?        −
Usually, yes, with a lower-strength gel over two
visits. If you have exposed roots we'll say no.
(·) Dr Sana Iqbal · reviewed 12 Mar 2026
──────────────────────────────────────────────────────
How long does a root canal take?                    +`,
        bestFor: ["health-clinic", "law-consulting", "fintech", "beauty-skincare", "nonprofit"],
        personality: ["trustworthy", "calm", "serious", "human", "clear"],
        avoidWhen: "There's no named expert willing to sign the answers.",
        studiedFrom: "Clinic FAQs beside a doctor's portrait, health help pages with 'medically reviewed by' bylines, law firms with an attorney's photo next to the questions.",
    },
    {
        id: "buyer-questions",
        family: "voices",
        name: "Buyers' questions, answered by the seller",
        summary: "Questions asked by real buyers about this product, home or car, each with who asked, when, the seller's answer and how many found it useful, plus an 'Ask a question' button.",
        show: "form",
        interaction: "toggle",
        stage: "light",
        needs: ["questions", "community"],
        images: 0,
        holds: [3, 12],
        layers: ["the page", "the head with a count and the Ask button", "question cards with asker and date", "the seller's answer under each", "'Show 12 more'"],
        head: "'Questions about this home (14)' with 'Ask a question' on the right and a sort (Most useful / Newest).",
        item: "Q in 17px semibold with 'Asked by Bilal, 3 Nov'; A in 16px with 'Answered by Haris & Sons, 4 Nov'; 'Useful (12)' as a small button.",
        grid: "Content 8 columns beside a 4-column summary (search within questions, Ask button); cards separated by rules, not boxes.",
        type: "Body face throughout; meta in 13px.",
        colour: "Neutral; seller answers marked with a small badge in the accent.",
        answers: "Answered by the seller with a name and a date; unanswered questions show 'We'll answer within a day'.",
        mobile: {
            layout: "open-stack",
            order: ["count and Ask button", "three questions with answers", "'Show more' button", "the ask form opens as a sheet"],
            items: "Each Q/A pair stacked with its meta; 'Useful' button stays.",
            visual: "No picture.",
            keep: ["asker and date", "the seller badge"],
            drop: ["the side summary (Ask moves to the top)"],
            tap: "Ask and Show more 52px; Useful 44px.",
            tablet: "Summary above the list.",
            watch: "The ask form must open in a sheet or in place, not a new page that loses the visitor's place.",
        },
        motion: "None; 'Show more' appends without moving the page.",
        a11y: "Each pair an <article> with the question as h3; the form has labels; the Useful button has aria-pressed and its count in the label.",
        wireframe: `Questions about this home (14)            [ Ask a question ]
──────────────────────────────────────────────────────────────
Is the gas connection in the owner's name?
Asked by Bilal · 3 Nov 2026
  Yes, Sui Northern, transferred at sale.      ◆ Haris & Sons
  · 4 Nov                                        Useful (12)
──────────────────────────────────────────────────────────────
Can the basement be rented separately?`,
        bestFor: ["real-estate", "automotive", "furniture-home", "fashion-ecommerce", "jewelry", "kids-toys"],
        personality: ["honest", "clear", "neutral", "friendly", "readable"],
        avoidWhen: "There are no real buyer questions yet; seeding fake ones is dishonest.",
        studiedFrom: "Q&A tabs on listings and product pages with asker, date and helpful counts; 'Answer this question' buttons; listing pages with a Questions tab beside Reviews.",
    },
    {
        id: "contact-handoff",
        family: "voices",
        name: "Short list beside the person to call",
        summary: "Four to six questions on one side and a large contact panel on the other: a real person's face, their name, the hours, the channels and how fast they answer. The hand-off is half the section.",
        show: "accordion",
        interaction: "toggle",
        stage: "light",
        needs: ["questions", "contact", "person"],
        images: 1,
        holds: [3, 6],
        layers: ["the page", "the contact panel (a tinted card with a portrait)", "the short accordion beside it"],
        head: "'Questions? Most are below. The rest, ask Sara.' over both; the panel has its own short head.",
        item: "Panel: 96px portrait, name and role, hours ('Mon–Sat, 9–6'), the reply time ('within 2 hours'), buttons for call, WhatsApp, email. Accordion rows as usual.",
        grid: "Accordion 7 columns, panel 4 columns (or the panel first on the left for service businesses).",
        type: "Panel name 22px; buttons 16px; accordion as usual.",
        colour: "Panel in a warm tint or the brand colour; buttons solid in ink.",
        answers: "Only the four to six questions that block a booking; anything else goes to the person.",
        mobile: {
            layout: "accordion",
            order: ["title", "the questions", "the contact panel with the person and 52px buttons"],
            items: "Rows as usual; the panel follows the last question.",
            visual: "Portrait 72px circle.",
            keep: ["the person", "the reply time", "the call and WhatsApp buttons"],
            drop: ["the side-by-side layout"],
            tap: "Call and WhatsApp as 52px full-width buttons using tel: and wa.me links.",
            tablet: "Panel under the list, buttons side by side.",
            watch: "On a phone the call button is the most useful thing on the page; never shrink it to an icon.",
        },
        motion: "None beyond the accordion.",
        a11y: "Questions as <h3><button aria-expanded>; contact links name the action and the channel ('Call Sara on 0300 1234567'); hours in text, not only an icon.",
        wireframe: `Questions? Most are below. The rest, ask Sara.
──────────────────────────────────────  ┌──────────────────────┐
Do you work with early-stage startups? + │ (Sara)  Sara Ahmed   │
──────────────────────────────────────  │ Client lead          │
How long does a typical project take?  + │ Mon–Sat, 10–7        │
──────────────────────────────────────  │ replies in 2 hours   │
Can you work with our in-house team?   + │ [ Book a 15-min call]│
──────────────────────────────────────  │ [ WhatsApp ]         │
                                        └──────────────────────┘`,
        bestFor: ["creative-agency", "wedding", "law-consulting", "architecture-studio", "photographer-portfolio", "music-artist", "designer-portfolio", "hotel-travel"],
        personality: ["warm", "human", "friendly", "personal", "confident"],
        avoidWhen: "There's no person who will actually answer in the time promised.",
        studiedFrom: "FAQ sections with 'Book a 15 min call' cards and a face beside the list, 'Still can't find your answer?' panels, 'Do you have other questions?' bars with a call button.",
    },
    // ---------------- doubts ----------------
    {
        id: "pricing-objections",
        family: "doubts",
        name: "Doubts right under the prices",
        summary: "Four to six short questions directly under the plans, set as a compact two-column grid: the real objections (trial, cancel, hidden fees, contract, switching) answered in a line each.",
        show: "open",
        interaction: "static",
        stage: "light",
        needs: ["questions", "prices"],
        images: 0,
        holds: [4, 6],
        layers: ["the pricing section above", "a thin rule", "a small head", "a 2-column grid of short Q/A pairs"],
        head: "A small line, not a big title ('Before you pick a plan'), aligned with the plans' left edge.",
        item: "Question 16–17px semibold, answer 15px, one or two lines; no boxes, no icons.",
        grid: "Same width as the pricing cards; 2 or 3 columns; 40px under the plans; 32px row gap.",
        type: "Body face only; small, quiet, part of the pricing section.",
        colour: "Same as the pricing section; hairlines only.",
        answers: "One line each, with the number: 'Yes, 14 days, no card.' 'No setup fee. Tax is added at checkout (17% GST).' 'Cancel from Settings; you keep access to the end of the month.'",
        mobile: {
            layout: "open-stack",
            order: ["after the last plan: small head", "pairs in one column"],
            items: "Pairs stacked, hairline between, 20px apart.",
            visual: "No picture.",
            keep: ["every answer open"],
            drop: ["the second column"],
            tap: "Links 44px.",
            tablet: "Two columns.",
            watch: "On phones the plans are long; the objections must come right after the last plan, not after the comparison table.",
        },
        motion: "None.",
        a11y: "A <dl> under the pricing heading's section, or h3/p pairs; it belongs to the pricing section's landmark.",
        wireframe: `[ Starter Rs 2,500 ]  [ Business Rs 6,500 ]  [ Firm Rs 14,000 ]
──────────────────────────────────────────────────────────────
Before you pick a plan
Is there a free trial?              Any setup fee?
Yes, 14 days, no card.              None. 17% GST is added at checkout.
Can I cancel any time?              Can I switch plans?
Yes, from Settings; you keep        Yes; we prorate to the day.
access to the end of the month.`,
        bestFor: ["saas", "ai-product", "developer-tool", "fitness-gym", "edtech", "fintech", "event-conference"],
        personality: ["clear", "honest", "minimal", "confident", "readable"],
        avoidWhen: "The page has no pricing section, or the doubts aren't about money and terms.",
        studiedFrom: "Pricing pages with a compact FAQ right under the plans; 'Is there a free trial?' / 'Can I cancel?' pairs in two columns; gym membership pages with first-month questions.",
    },
    {
        id: "myth-fact",
        family: "doubts",
        name: "What people think, what's true",
        summary: "The common beliefs that stop people (\"Braces are only for children\", \"A lawyer costs lakhs just to talk\") set against what's actually true, two columns per row.",
        show: "open",
        interaction: "static",
        stage: "brand",
        needs: ["questions", "myths"],
        images: 0,
        holds: [3, 6],
        layers: ["a brand-coloured band", "the head", "rows with 'You might think' on the left and 'Actually' on the right", "a source or reviewer line"],
        head: "'Things people believe about braces' with a reviewer line.",
        item: "Left: the belief in quotes, 20px, struck lightly or set in a muted tone; right: the fact, 17px, starting with the plain answer, with a short reason.",
        grid: "Two columns (5 + 6) per row with a vertical rule; rows 40px apart; content width 10/12.",
        type: "Beliefs in the display face italic; facts in the body face.",
        colour: "Brand band; beliefs at 60% opacity; facts at full; a small accent tag 'Actually'.",
        answers: "Each fact is checkable and says who says so; never mock the visitor for believing the myth.",
        mobile: {
            layout: "open-stack",
            order: ["title", "each belief then its fact", "reviewer line", "book button"],
            items: "Belief (muted, italic) above its fact; a hairline between pairs.",
            visual: "No picture.",
            keep: ["the two tones", "the reviewer line"],
            drop: ["the vertical rule"],
            tap: "Book button 52px.",
            tablet: "Two columns kept.",
            watch: "Without the tone change the myth reads as advice when stacked; keep it muted and labelled.",
        },
        motion: "None, or the belief fades to its muted tone as the row enters.",
        a11y: "Each pair labelled in text ('Myth:' 'Fact:'), not by colour or strike-through alone.",
        wireframe: `Things people believe about braces       Reviewed by Dr Omar Farooq
────────────────────────────────────┬──────────────────────────────
"Braces are only for children."     │ ACTUALLY  A third of our
                                    │ patients are over 25.
────────────────────────────────────┼──────────────────────────────
"Clear aligners don't really work." │ ACTUALLY  They do for mild
                                    │ crowding; we'll say if not.`,
        bestFor: ["health-clinic", "law-consulting", "nonprofit", "fintech", "beauty-skincare", "fitness-gym"],
        personality: ["confident", "clear", "honest", "bold", "trustworthy"],
        avoidWhen: "The objections are about price or logistics; those are plain questions.",
        studiedFrom: "'The legal help you didn't know to ask for' blocks, clinic pages that answer myths, quiz-like FAQ cards that mark the wrong belief.",
    },
    {
        id: "fit-check",
        family: "doubts",
        name: "Right for you if, not for you if",
        summary: "Two honest lists side by side: who this is for and who should look elsewhere, each point a short sentence; the questions that decide the fit, answered before anyone books.",
        show: "open",
        interaction: "static",
        stage: "light",
        needs: ["questions", "fit"],
        images: 0,
        holds: [6, 10],
        layers: ["the page", "the head", "two columns: 'A good fit if' with ticks, 'Not the right fit if' with a dash", "a line with an alternative for the second group"],
        head: "'Is this for you?' with one line.",
        item: "Each point 17px with a 20px tick or dash; 3–5 points per side.",
        grid: "Two columns, 5 + 5 of 12, with a 1px rule or two tinted cards; 120px of air.",
        type: "Body face; the two column heads 22px.",
        colour: "Ticks in the accent, dashes in muted ink; no red crosses.",
        answers: "Honest and specific ('You want a full brand in under 3 weeks' is a good 'not for you'); point the second group somewhere useful.",
        mobile: {
            layout: "open-stack",
            order: ["title", "good fit list", "not the right fit list", "alternative link", "book button"],
            items: "The two lists stack, each with its head.",
            visual: "No picture.",
            keep: ["both lists", "the alternative"],
            drop: [],
            tap: "Links 44px; book button 52px.",
            tablet: "Two columns kept.",
            watch: "Ticks and dashes must not be the only difference; each list keeps its heading.",
        },
        motion: "None.",
        a11y: "Two lists with headings; icons aria-hidden; the meaning is in the headings.",
        wireframe: `Is this course for you?
A good fit if                       Not the right fit if
✓ You can give it 6 hours a week     – You need a job in a month
✓ You've written some HTML before    – You've never used a computer
✓ You want a mentor, not videos        for more than email
                                     Try our free intro week first →`,
        bestFor: ["edtech", "creative-agency", "fitness-gym", "saas", "law-consulting", "designer-portfolio", "ai-product"],
        personality: ["honest", "confident", "clear", "friendly", "human"],
        avoidWhen: "Everybody is a fit (a café); then it's filler.",
        studiedFrom: "'Is this for you?' blocks on course and coaching pages, agency 'who we work with' lists with an honest 'not for you if' column.",
    },
    // ---------------- visit ----------------
    {
        id: "before-you-visit",
        family: "visit",
        name: "Before you come, by the moment it matters",
        summary: "Logistics grouped by when they matter (Before, Getting here, On the day, After), each a short column of answers with a small drawn icon; the address and a map link sit in the corner.",
        show: "cards",
        interaction: "static",
        stage: "light",
        needs: ["questions", "logistics"],
        images: 0,
        holds: [6, 14],
        layers: ["the page", "the head with the address and hours", "four columns by moment", "per item: a short question in bold, a one-line answer"],
        head: "'Before your first class' with the address, the hours and a map link on the right.",
        item: "Moment label in mono with a 24px line icon; items as bold question + one-line answer, 15–16px.",
        grid: "Four equal columns under the head, 32px gap, hairline above each column.",
        type: "Moment labels 12px mono caps; questions 16px semibold; answers 15px.",
        colour: "Paper, ink; icons in the accent, one line weight.",
        answers: "Concrete: times, what to bring, where to park, what it costs to cancel. Five words if possible.",
        mobile: {
            layout: "accordion",
            order: ["title", "address and hours with a Directions button", "each moment as an accordion row, the first one open"],
            items: "Each moment becomes a row ('Getting here · 3'); open shows its items.",
            visual: "Icons 20px beside the moment label.",
            keep: ["the address and Directions button", "the moment labels"],
            drop: ["the four columns"],
            tap: "Rows 56px; Directions 52px with a maps link; phone number as tel:.",
            tablet: "Two columns of moments.",
            watch: "On the day, the phone is how people read this: the address and Directions button go first, not last.",
        },
        motion: "None.",
        a11y: "Each moment an h3 with its list; the address in <address>; the map link names the place.",
        wireframe: `Before your first class          Studio 2, MM Alam Rd · Mon–Sat 6am–10pm · Map →
BEFORE           GETTING HERE       ON THE DAY        AFTER
Book online,     Park on the        Arrive 10 min     Showers and
free first       service lane,      early; bring      lockers; bring
class.           free after 7pm.    water and a       a padlock.
Injured? Tell    Green Line: Gulberg towel.           Cancel by 2pm
the coach.       stop, 4 min walk.  Mats provided.    or lose a credit.`,
        bestFor: ["fitness-gym", "event-conference", "health-clinic", "restaurant", "hotel-travel", "music-artist", "wedding", "coffee-cafe"],
        personality: ["friendly", "clear", "practical", "warm", "structured"],
        avoidWhen: "There's no place to come to (an online product).",
        excludeWhen: ["online-only"],
        studiedFrom: "'Everything you need before your visit' booking pages, gym first-timer FAQs (what to wear, injuries), event 'know before you go' columns.",
    },
    {
        id: "photo-cards",
        family: "visit",
        name: "Questions on photos of the place",
        summary: "Each question is a tall card with a photo of what it's about (the queue, the tables, the stage, the car park); the answer is printed on the card over a dark gradient. A swipe row on phones.",
        show: "cards",
        interaction: "static",
        stage: "photo",
        needs: ["questions", "photos", "logistics"],
        images: 4,
        holds: [3, 6],
        layers: ["the page", "a row of portrait cards", "per card: photo, a dark gradient at the bottom, the question in the display face, the answer under it"],
        head: "'Good to know before you come' in the display face, left, with arrows on the right.",
        item: "Card 3:4, 18px radius, photo object-fit cover; question 24px in the display face, answer 15px, both on a gradient at the bottom third.",
        grid: "4 cards across the content width (or 3 and a peeking fourth), 20px gaps.",
        type: "Questions in the display face; answers in the body face.",
        colour: "Photos carry the colour; text white on a 0→75% black gradient; tag chip in the accent.",
        answers: "One line, because the card is small: 'Yes, walk-ins after 10pm.' 'Groups of 8+, call ahead.'",
        mobile: {
            layout: "swipe-cards",
            order: ["title", "the cards as a swipe row with a count", "the same answers as a plain list link"],
            items: "Cards 82% wide, 4:5, next one peeking; count '1 / 4'.",
            visual: "Photos fill each card; gradient keeps text readable.",
            keep: ["the photos", "the answers on the cards"],
            drop: ["the arrows (swipe instead; a count stays)"],
            tap: "Cards aren't buttons; the list link is 44px.",
            tablet: "Two and a half cards visible.",
            watch: "White text on a light photo; check contrast on every card at phone size.",
        },
        motion: "Cards rise 16px in sequence once; nothing else.",
        a11y: "Each card a <figure> with the question as heading and the answer as text (not baked into the image); photos have alt; the swipe row is a list with a label and the count in text.",
        wireframe: `Good to know before you come                               ← →
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ [photo:  │ │ [photo:  │ │ [photo:  │ │ [photo:  │
│ the bar] │ │ terrace] │ │ cellar]  │ │ the door]│
│Walk-ins? │ │Groups?   │ │Corkage?  │ │Dress?    │
│Yes, after│ │8+, call  │ │Rs 3,000  │ │Smart     │
│10pm.     │ │ahead.    │ │a bottle. │ │casual.   │
└──────────┘ └──────────┘ └──────────┘ └──────────┘`,
        bestFor: ["restaurant", "event-conference", "hotel-travel", "music-artist", "wedding", "coffee-cafe"],
        personality: ["dramatic", "warm", "bold", "editorial", "cinematic"],
        avoidWhen: "The answers need more than a line, or there are no real photos.",
        excludeWhen: ["no-photos"],
        studiedFrom: "Restaurant FAQ phone screens with the question over a photo ('Do you accept large groups?'), event pages with know-before-you-go photo tiles.",
    },
    // ---------------- policy ----------------
    {
        id: "policy-table",
        family: "policy",
        name: "Table with the short answer in its own column",
        summary: "Policy questions as table rows: the question, the short answer in bold in its own column (Covered / Rs 2,000 / 48 hours / No), and the condition in small text, so the visitor scans the answers without opening anything.",
        show: "table",
        interaction: "static",
        stage: "light",
        needs: ["questions", "policies"],
        images: 0,
        holds: [6, 16],
        layers: ["the page", "the head with 'last updated'", "a table: question, short answer, condition", "a link to the full policy document"],
        head: "'Insurance, fees and cancellations' with 'Updated 1 Nov 2026' and a link to the full policy (PDF).",
        item: "Row: question 16px, short answer 16px bold in a 180px column (with a small status dot for yes/no), condition 14px muted.",
        grid: "Content width 10/12; columns 5 / 2 / 5; rows 64px with hairlines; group rows under small group headings.",
        type: "Body face; short answers tabular for fees and times.",
        colour: "Neutral; yes in a calm green, no in muted ink (never red); the group headings in the accent.",
        answers: "The short answer is a word, an amount or a time; the condition says when it changes; nothing hides in fine print.",
        mobile: {
            layout: "rows",
            order: ["title and updated date", "each row: question, then the short answer in bold, then the condition", "full policy link"],
            items: "Rows become blocks; the short answer sits at the top right of the block or right under the question.",
            visual: "No picture.",
            keep: ["the short answers", "the updated date", "the policy link"],
            drop: ["the column layout"],
            tap: "Policy link 44px; any row links 44px.",
            tablet: "Table kept with the condition column narrower.",
            watch: "A three-column table at 375px scrolls sideways; rebuild rows as stacked blocks.",
        },
        motion: "None.",
        a11y: "A real <table> with a caption and th scope=col on desktop; on phones the same table restyled as blocks keeps th labels via data-label or is a <dl> per row; yes/no in text, the dot aria-hidden.",
        wireframe: `Insurance, fees and cancellations           Updated 1 Nov 2026 · Full policy ↓
QUESTION                         ANSWER        WHEN IT CHANGES
Do you take Saya Health?       ● Covered     Consultations and X-rays; implants
                                               need pre-approval (5 days).
Cancellation fee?                Rs 2,000      Only if you cancel under 24 hours.
Do you see walk-ins?             No            Emergencies: call 042 3571 88.
Payment plans?                   3 months      Treatments over Rs 60,000.`,
        bestFor: ["health-clinic", "law-consulting", "fintech", "hotel-travel", "edtech", "automotive", "event-conference"],
        personality: ["trustworthy", "structured", "clear", "serious", "neutral"],
        avoidWhen: "The answers aren't short; a table with paragraphs in cells is unreadable.",
        studiedFrom: "Insurance and coverage FAQs on clinic pages, fee schedules answered in a table, hotel policy rows (check-in, pets, cancellation) with the answer in its own column.",
    },
    {
        id: "eligibility-check",
        family: "policy",
        name: "Three questions that say whether you qualify",
        summary: "Two to four yes/no questions (age, city, income, documents) the visitor answers in place; the section then says plainly whether they qualify and what to bring, with the full eligibility FAQ under it.",
        show: "form",
        interaction: "check",
        stage: "brand",
        needs: ["questions", "policies", "fit"],
        images: 0,
        holds: [2, 4],
        layers: ["a tinted panel", "the steps (question with Yes / No buttons)", "the result card", "the written eligibility questions below"],
        head: "'Can I apply?' and 'Takes 20 seconds; we don't save your answers.'",
        item: "A question 20px with two 48px Yes / No buttons; the result as a card: 'You can apply. Bring your CNIC and 3 months of bank statements.' or 'Not yet: here's why, and what to do.'",
        grid: "Panel 8 columns, questions one under the other; the result appears under the last question; the written FAQ below at full width.",
        type: "Questions 20px; result 22px with a list at 16px.",
        colour: "Tinted panel; selected buttons solid; result card white with a green or amber rule.",
        answers: "The rules are the client's real criteria, written out under the check as well; a 'not yet' result always says why and what to do next.",
        mobile: {
            layout: "rows",
            order: ["title and privacy line", "each question with two big buttons", "the result card", "the written criteria"],
            items: "One question per row, buttons side by side at 50% each.",
            visual: "No picture.",
            keep: ["the privacy line", "the written criteria"],
            drop: [],
            tap: "Yes / No buttons 52px tall, half the width each.",
            tablet: "Panel full width.",
            watch: "The result must appear right under the last answer on a phone; scroll it into view gently if it lands below the fold.",
        },
        motion: "The result card fades in (200ms); reduced motion: appears at once.",
        a11y: "Each question a fieldset with a legend and two radio-like buttons (aria-pressed) or real radios; the result in an aria-live=polite region; the written criteria make it work without script.",
        wireframe: `Can I apply?  Takes 20 seconds; we don't save your answers.
┌──────────────────────────────────────────────────────────┐
│ Are you 21 or older?                 [ Yes ] [  No  ]    │
│ Do you live in Lahore or Karachi?    [ Yes ] [  No  ]    │
│ Earn Rs 50,000+ a month?             [ Yes ] [  No  ]    │
│ ──────────────────────────────────────────────────────── │
│ You can apply. Bring your CNIC and 3 months of bank      │
│ statements; a decision takes 2 working days.             │
└──────────────────────────────────────────────────────────┘
The full rules, in writing ↓`,
        bestFor: ["fintech", "edtech", "law-consulting", "nonprofit", "real-estate", "health-clinic"],
        personality: ["clear", "trustworthy", "friendly", "structured", "modern"],
        avoidWhen: "There are no hard criteria, or the check would collect personal data it doesn't need.",
        studiedFrom: "Loan and scholarship pages with 'Am I eligible?' yes/no steps, quiz-style question cards with a result, clinic 'are you a candidate?' checks before booking.",
    },
];
export const getFaq = (id) => FAQ_RECIPES.find((p) => p.id === id);
export const faqFamilyOf = (p) => FAQ_FAMILIES.find((f) => f.id === p.family);
export const faqCount = FAQ_RECIPES.length;
export const faqFamilyCount = FAQ_FAMILIES.length;
