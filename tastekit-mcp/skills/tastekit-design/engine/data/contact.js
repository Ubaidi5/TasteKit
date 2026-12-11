// The contact catalog. A contact (contact us, get in touch, book, reserve, enquire, visit us, RSVP, donate) section is
// the part of the page where the visitor finally does something: writes, calls, chats, books a time, reserves a
// table, asks about one listing, sends a project brief, comes by, says yes to an invitation or gives. The AI default
// is a centred 'Get in touch' over a five-field form with placeholder-only labels and a reCAPTCHA wall, a fake
// '+1 (555) 000-0000' and '123 Main Street' beside it, and a heavy Google Maps iframe that eats the phone screen. Real
// sites pick the shape that fits what the visitor has to do and the channels the business really answers on: a
// clinic's slots by day, a restaurant's party size and time, a dealer's WhatsApp with the car already in the message,
// an agency's brief in four short steps, a café's hours and the turn after the petrol pump, a charity's amounts with
// what each one buys. Each recipe is that shape, the channels it needs from the client (never invented), its form
// done accessibly and honestly, and its phone plan.
// Studied from 762 Dribbble shots (25 searches: contact section, contact page, contact us website, contact form web
// design, booking section website, appointment booking web, book a table restaurant website, reservation form,
// whatsapp contact website, visit us location hours, store locator website, clinic appointment website, salon
// booking website, gym membership contact, real estate enquiry form, book a call landing page, schedule demo page,
// multi step form web, contact page mobile, rsvp event website, donation form website, get in touch footer cta, map
// contact section, agency contact page, test drive booking), 175 looked at closely on contact sheets, about 80 ideas
// noted, plus the contact-booking and closing CTA patterns in the layout library and the niche studies.
//
// Rules that hold for every recipe:
//  - Only the channels the client gave: never a made-up phone number, WhatsApp, email, address, branch, opening
//    hours or booking system. With none, a short form and a reply promise in the client's words (or a placeholder to
//    fill), never a fake number to look complete.
//  - Forms are accessible and honest: real <label>s, autocomplete, the right type and inputmode, inline errors tied
//    with aria-describedby, few fields, a visible privacy note, success and error states, spam caught quietly
//    (honeypot, time check) before any CAPTCHA.
//  - On phones: tap-to-call, WhatsApp and directions as 44px+ buttons, slots as a swipe row or grid, a sticky book
//    button where booking is the point, and a static map image with 'Open in Maps' instead of an embedded map.
export const CONTACT_PHONE_LAYOUTS = {
    "stack-form": "One column: the head, the two or three ways to reach a person as 48px buttons (call, WhatsApp, email) only if the client has them, then the form with labels above 48px fields (16px text so iOS doesn't zoom), the privacy note and a full-width 52px send button.",
    "tap-buttons": "A stack of full-width 52px buttons, one per real channel, each with its icon, a verb ('Call the clinic', 'WhatsApp us') and the number or address written out under it so it can be copied; the first one is the channel the business answers fastest.",
    "statement": "The address or number still the biggest thing on the screen but wrapped to fit (clamp to 9–11vw, break after the @), with 48px 'Copy' and 'Email' or 'Call' buttons under it; nothing else competes.",
    "date-strip": "Dates as a contained swipe row of 64px day chips (Mon 14) with the next free day picked, times as a 3-across grid of 48px slots under it, taken slots struck through and skipped by keyboard, and a sticky 56px 'Book 10:30 Tue' bar that names the choice.",
    "steps": "One question per screen with a 4px progress bar and '2 of 4', choices as 48px chips or full-width radios, a sticky Back / Next pair at the bottom (Next 52px), the answers kept if the visitor goes back, and the last step showing a summary before Send.",
    "sheet": "The desktop bar becomes one 56px sticky button ('Check availability' or 'Reserve') that opens a bottom sheet with the fields one under the other, native date and number inputs, and the confirm button at the bottom of the sheet.",
    "list-map": "The list first (name, area, open now, 44px Call and Directions buttons per place); the map is a static image with a pin and an 'Open in Maps' link (geo: / maps URL), never a scroll-trapping embed; city chips scroll inside themselves.",
    "amount-chips": "A once / monthly toggle (two 48px segments), amounts as a 2×3 grid of 56px chips each with what it pays for, an 'Other amount' number field with inputmode=decimal, and a sticky 56px 'Give Rs 5,000 monthly' button that names the amount.",
};
/** Rules every contact section follows on phones, whatever its recipe. */
export const CONTACT_PHONE_RULES = [
    "Phone numbers are tel: links, WhatsApp is a wa.me/<number>?text= link with the message prefilled, email is mailto:, an address is a maps link; each a 44px+ button with the number or address also written out so it can be read and copied.",
    "Inputs are 48px tall with 16px text (anything smaller makes iOS zoom in), labels sit above the field, and the keyboard fits the field: type=tel with inputmode=tel, type=email, inputmode=numeric for party size, autocomplete on name, email, tel and postal fields.",
    "Date and time slots are a contained swipe row of days and a grid of 48px times, never a 7-column month calendar squeezed to 375px; taken slots are shown as taken, not hidden, and the time zone is named when visitors can be abroad.",
    "Where booking or giving is the point, one sticky 56px button at the bottom names the choice ('Book Tue 10:30', 'Reserve for 4, 8 pm') and respects the safe area; it never covers the field the visitor is typing in.",
    "Maps are a static image (or a drawn map) with a pin and an 'Open in Maps' link and a 'Directions' button, never an embedded interactive map that traps the scroll and costs a megabyte on a phone connection.",
    "Long forms become steps (one question per screen, a progress bar, Back keeps the answers) or shrink to the three fields that matter; the send button is full width and stays reachable with the keyboard open.",
    "Several channels become a stack of full-width buttons in the order the business answers fastest (WhatsApp before email for most Pakistani and Gulf businesses), not a row of small icons.",
    "Nothing scrolls the page sideways: day chips, city chips and branch cards swipe inside themselves; two-column field rows (first name / last name) become one column under 480px.",
    "Success and error messages appear where the visitor is looking (at the button or at the top of the form, moved into focus), not in a toast that disappears off-screen.",
];
/** Rules every contact form keeps: accessible, honest, short, and kind about spam. */
export const CONTACT_FORM_RULES = [
    "Every field has a real visible <label> tied to it (for/id); placeholders only show an example format ('0300 1234567'), never stand in for the label, and required fields say so in words, not only with a red star.",
    "Ask for the fewest fields that let the business reply: name, one way to reach them and the message; each extra field (company, budget, how did you hear) must change what happens next, or it goes.",
    "Use the right type, inputmode and autocomplete on every field (name, email, tel, postal-code, organization) so phones offer the right keyboard and autofill.",
    "Errors appear inline under the field as text, are tied with aria-describedby and aria-invalid, say how to fix it ('Add the 11-digit mobile number, e.g. 0300 1234567'), and focus moves to the first one; the visitor's input is never wiped.",
    "A visible privacy note beside the button says what happens to the details ('We only use this to reply. No newsletter unless you tick the box.'); any marketing opt-in is a separate unticked box.",
    "After sending, a real success state replaces the form and says what happens next and when ('Thanks Ayesha. We'll call you on 0300… before 6 pm today.'); a failure says so and offers another channel instead of failing silently.",
    "Spam is caught quietly first (a hidden honeypot field, a minimum fill time, server-side checks, rate limits); an invisible or on-demand challenge only when that fails, never a CAPTCHA wall before the visitor has typed anything.",
    "Never invent a channel to look complete: only the phone, WhatsApp, email, address, hours, branches and booking system the client gave. With no channel, the form carries a reply promise in the client's words ('We reply within one working day') or a clearly marked placeholder to fill.",
    "Slots, tables and availability come from the client's real booking system or calendar (named in the spec); never a decorative calendar whose times don't exist, and never fake scarcity ('Only 2 spots left!') the business can't back.",
];
export const CONTACT_FAMILIES = [
    { id: "form", name: "A form, done right", idea: "When writing is the way in: a short form beside the real details, a form beside the person who will answer, or a sentence the visitor completes; every one with real labels, few fields and a reply promise." },
    { id: "say", name: "Just say how", idea: "When the channel is the message: the email or number set huge, one card per real channel, a directory of who to write to, or a last band with one action before the footer." },
    { id: "chat", name: "Chat first", idea: "When the business lives on WhatsApp, as most Pakistani and Gulf businesses do: one click-to-chat button with the message already written, or topic chips that each open a chat about that thing." },
    { id: "book", name: "Book a time", idea: "When the visit has a time: a slot picker by service and day, the person chosen first with their next free times, or a book-a-call calendar for a demo or consultation." },
    { id: "reserve", name: "Reserve", idea: "For restaurants, hotels, courts and rentals: party size, date and time in one card, an availability bar, or an enquiry for a private event in the room itself." },
    { id: "enquire", name: "Ask about this one", idea: "When the question is about one thing: an enquiry with the listing attached, a viewing or test drive on a real slot, or a project brief in four short steps." },
    { id: "visit", name: "Come and see us", idea: "When the visitor has to find the door: the address, hours and the last turn with a static map, a list of branches with open-now and directions, or offices across time zones." },
    { id: "commit", name: "Say yes", idea: "When the answer is a commitment: an RSVP on an invitation card, or a donation form whose amounts say what they pay for." },
];
export const CONTACT_RECIPES = [
    // ---------------- form ----------------
    {
        id: "split-form-details",
        family: "form",
        name: "Form beside the details",
        summary: "A short form on one side and, on the other, the head, the reply promise and only the channels the client really has (phone, WhatsApp, email, address, hours) as working links.",
        carrier: "form",
        actions: ["message", "call", "book", "enquire"],
        stage: "light",
        needs: ["form"],
        images: 0,
        fields: "Name (autocomplete=name), email or phone (one is enough, with a toggle), what it's about (a select of 3–5 real topics), message; an optional file only if the business needs one.",
        layers: ["the section ground", "the details column: head, promise, channel list", "the form on a card or straight on the ground", "inline errors and the success state in place of the form"],
        head: "A plain head that names the reader's job ('Questions about an order or a refund?') and the reply promise from the brief ('We reply within one working day, Mon–Sat').",
        body: "Left: head, promise, then each real channel as a row (icon, label, the value as a link: tel:, mailto:, wa.me, maps). Right: the form, labels above fields, a 3–5 option topic select, message 5 rows, privacy note, send button that names the action ('Send message').",
        grid: "5/7 split on a 12-column grid; details column sticky while the form is longer; 96px between them; form max 560px wide.",
        type: "Head 40–48px in the display face; channel values 17–18px in the body face (they are what people copy); labels 14px medium; help and errors 14px.",
        colour: "Ground in the page's paper; fields with a 1px ink-20% border that turns accent on focus with a 3px focus ring; errors in a red that passes 4.5:1 with an icon, never colour alone.",
        states: "Sending: the button shows a spinner and stays the same width. Success: the form is replaced by a message naming what happens next, focus moves to it. Error: inline per field, a summary at the top for more than two, and on server failure the phone or WhatsApp is offered. Spam: honeypot + minimum fill time.",
        honesty: "Only the channels the client gave appear in the details column; if there are none, the column holds the reply promise and the form alone, never a placeholder number or '123 Main Street'.",
        mobile: {
            layout: "stack-form",
            order: ["head and reply promise", "the real channels as 48px buttons", "the form", "privacy note", "send button"],
            controls: "Labels above 48px inputs at 16px; the topic select a native select; message 4 rows; first/last name merged into one Name field.",
            sticky: "Nothing sticks.",
            keep: ["the reply promise", "every real channel"],
            drop: ["the sticky details column (it moves above the form)", "any decorative illustration"],
            tap: "Channel buttons 48px, fields 48px, send button 52px full width.",
            tablet: "Details above, form below at 640px max width, two short fields side by side.",
            watch: "Squeezed to 375px the split puts the form below a long list of icons; the channels become buttons and the form starts on the second screen at most.",
        },
        motion: "None beyond a 150ms focus ring and the success message fading in; reduced motion: instant.",
        a11y: "<form> with a visible heading as its name; every input has a <label for>; required marked in words; errors with aria-describedby and aria-invalid, focus to the first; the success message is in a role=status region that receives focus.",
        wireframe: `QUESTIONS ABOUT AN ORDER?          ┌────────────────────────────┐
We reply within one working day.   │ Name                       │
                                   │ [________________________] │
☏  042 3500 0142                   │ Email or phone             │
◎  WhatsApp 0300 555 0142          │ [________________________] │
✉  care@kapra.pk                   │ About   [Order / refund ▾] │
⌂  12 Main Boulevard, Gulberg      │ Message [________________] │
   Mon–Sat 10–7                    │ We only use this to reply. │
                                   │ [ Send message ]           │`,
        bestFor: ["saas", "fintech", "edtech", "ai-product", "developer-tool", "kids-toys", "fashion-ecommerce", "jewelry", "furniture-home", "beauty-skincare", "health-clinic", "law-consulting"],
        personality: ["calm", "honest", "minimal", "friendly", "precise"],
        avoidWhen: "The visitor's real job is to book a time, reserve or chat on WhatsApp; then a slot picker, reservation card or WhatsApp-first block does the job in fewer steps.",
        studiedFrom: "The many 'Contact information | Send us a message' splits, kept for their clarity but stripped of the invented numbers, placeholder-as-label fields and twelve-field forms most of them carried.",
    },
    {
        id: "person-and-form",
        family: "form",
        name: "The person who will answer",
        summary: "A real photo (or initials) of the partner, agent or founder who reads the messages, with their name, role and direct line, beside a three-field form signed by them.",
        carrier: "form",
        actions: ["message", "call", "book"],
        stage: "light",
        needs: ["form", "person"],
        images: 1,
        fields: "Name, phone or email, a short message; one optional select ('Best time to call: morning / afternoon / evening').",
        layers: ["the section ground", "the person's portrait in a tall frame", "name, role, direct line and a one-line note in their voice", "the form beside it"],
        head: "A line in the person's own voice ('Tell me what you're planning. I read every message myself.') with their name and role under it.",
        body: "Portrait 4:5 (real photo only, otherwise a large monogram), name 22px, role, the direct line or WhatsApp if the brief has one, the reply promise; then the form of three fields and a button ('Send to Ayesha').",
        grid: "Portrait 4 columns, note and form 6 columns, 2 empty; the portrait's top aligned with the head.",
        type: "The note in the display face at 32–40px, set like a quote; name in bold 20px; fields at the body size.",
        colour: "Warm paper ground; the portrait carries the colour; the button in the accent.",
        states: "Success names the person: 'Thanks, Ayesha will call you before 6 pm.' Error keeps the text and offers the direct line. Spam: honeypot.",
        honesty: "The portrait is the real person who answers, with their consent; no stock smiling headset agent. No photo in the brief: initials in a circle, never a face.",
        mobile: {
            layout: "stack-form",
            order: ["portrait 4:5 cropped to the face, 60% width, with name and role beside it", "the note in their voice", "direct line as a 48px button", "the three fields", "send button"],
            controls: "Three 48px fields, labels above; the best-time select as three 44px radio chips.",
            sticky: "Nothing sticks.",
            keep: ["the person's name on the button", "the direct line"],
            drop: ["the tall portrait (it becomes a 96px circle beside the name)"],
            tap: "Direct line 48px, chips 44px, send 52px.",
            tablet: "Portrait 200px at the left of the note, the form under both.",
            watch: "A full-height portrait on a phone pushes the form two screens down; it shrinks to a face beside the name.",
        },
        motion: "None; the portrait may fade in. Reduced motion: nothing moves.",
        a11y: "Portrait alt is the person's name and role; the form is labelled by the note's heading; radio chips are a fieldset with a legend.",
        wireframe: `┌──────────┐   "Tell me what you're planning.
│ portrait │    I read every message myself."
│  4:5     │   AYESHA MALIK · Partner, family law
│          │   ☏ Direct line 042 3500 0177
└──────────┘   Name   [________________]
               Phone  [________________]
               Message[________________]
               [ Send to Ayesha ]  Replies within a working day`,
        bestFor: ["law-consulting", "real-estate", "creative-agency", "architecture-studio", "fintech", "wedding", "designer-portfolio", "photographer-portfolio"],
        personality: ["warm", "honest", "personal", "calm", "confident"],
        avoidWhen: "The brief names no person who answers, or a team rota answers; a stock face here is a lie the visitor meets on the first call.",
        studiedFrom: "Agency and consultancy contact blocks with 'Prefer to talk directly?' cards carrying the founder's photo and line, and booking cards signed by the person.",
    },
    {
        id: "sentence-form",
        family: "form",
        name: "Fill in the sentence",
        summary: "The form is one sentence the visitor completes in large type: 'Hi, I'm ___. I'd like help with ___ around ___. Reach me at ___.' each blank a real labelled field.",
        carrier: "form",
        actions: ["brief", "message"],
        stage: "light",
        needs: ["form"],
        images: 0,
        fields: "Name, what (a select or short text), when or budget (a select of real ranges), email or phone; four blanks at most.",
        layers: ["the section ground", "the sentence in display type", "the blanks as underlined inputs inside it", "a send button at the end of the sentence"],
        head: "The sentence is the head; a small label above it ('New project').",
        body: "Display type at 48–64px with inline inputs styled as underlines at the same size; selects open native menus; the button follows the last word.",
        grid: "One column, 10 of 12 columns wide, left-aligned; the reply promise and privacy note in small type under it.",
        type: "Display face for the sentence and the inputs; the placeholder shows an example in 40% ink ('a new identity'), the label is visually hidden but present.",
        colour: "Paper or dark ground; underlines in ink 30% turning accent on focus.",
        states: "Success rewrites the sentence: 'Thanks Hamza. We'll write to hamza@… by Thursday.' Error underlines the blank in red with the message under the sentence. Spam: honeypot.",
        honesty: "Budget and timing ranges are the studio's real ones; no blank asks for something the studio won't use.",
        mobile: {
            layout: "stack-form",
            order: ["label", "the sentence broken into lines, each blank a full-width field under its words", "reply promise", "send button"],
            controls: "Each blank becomes a 48px full-width input or select under its lead words ('Hi, I'm'), text 18px.",
            sticky: "Nothing sticks.",
            keep: ["the sentence voice"],
            drop: ["inline blanks inside running text (they become stacked fields)"],
            tap: "Fields 48px, send 52px full width.",
            tablet: "The sentence stays inline at 36px with wrapping blanks.",
            watch: "Inline inputs in 64px type wrap mid-field at 375px and become untappable slivers; they stack under their words.",
        },
        motion: "The caret line underlines grow from left on focus (200ms); reduced motion: none.",
        a11y: "Each blank has a real <label> (visually hidden: 'Your name') and the sentence fragments are aria-hidden text, so the form reads as labelled fields; the button names the action.",
        wireframe: `NEW PROJECT
Hi, I'm [ Hamza ______ ]. I'd like help with
[ a new identity ▾ ] around [ Rs 5–10 lakh ▾ ].
Reach me at [ hamza@ _________ ].        [ Send → ]
We reply within two working days. We only use this to reply.`,
        bestFor: ["creative-agency", "designer-portfolio", "photographer-portfolio", "music-artist", "architecture-studio", "wedding"],
        personality: ["playful", "editorial", "bold", "confident", "friendly"],
        avoidWhen: "The form needs more than four answers, or the audience is formal (law, health, finance); a plain labelled form is kinder there.",
        studiedFrom: "Studio contact pages written as a sentence with blanks, and 'Tell me what you want to make' statements; rebuilt with real labels.",
    },
    // ---------------- say ----------------
    {
        id: "big-email-statement",
        family: "say",
        name: "The address, set huge",
        summary: "The email (or the number) is the section: one line in display type across the page, a copy button beside it, and a short line about what to write.",
        carrier: "statement",
        actions: ["message", "call"],
        stage: "dark",
        needs: ["email"],
        images: 0,
        fields: "No form: the email as a mailto: link, a Copy button, the phone as a tel: link if the brief has one.",
        layers: ["a dark or accent ground", "the email in display type, full width", "a small line of what to write and the reply promise", "Copy and phone buttons"],
        head: "A small label ('New work, collaborations') over the address itself.",
        body: "The address as one link at 8–11vw, a 44px Copy button that turns into 'Copied' and back, the reply promise and, under it, a second smaller channel if the brief has one.",
        grid: "Full bleed with page margins; address left-aligned, the small lines in a 4-column block under its start.",
        type: "Address in the display face, tight tracking, fitted to one line at 1440px; everything else 15–16px.",
        colour: "Dark ground with the address in paper or the accent; hover underlines it.",
        states: "Copy: 'Copied' for two seconds in a role=status region. No form, so no spam to catch beyond address obfuscation being unnecessary (a mailto: link is fine).",
        honesty: "The address is the client's real one and is read; a role address ('hello@') nobody checks is worse than a form.",
        mobile: {
            layout: "statement",
            order: ["label", "the address wrapped after the @", "Email and Copy buttons side by side", "reply promise", "phone as a 48px button if given"],
            controls: "Two 48px buttons, 'Email us' (mailto:) and 'Copy'.",
            sticky: "Nothing sticks.",
            keep: ["the address as the biggest thing on screen"],
            drop: ["one-line fitting (it wraps after the @)"],
            tap: "Buttons 48px; the address itself is also a link with 44px line height.",
            tablet: "Address at 9vw on two lines.",
            watch: "A one-line address fitted to 1440px runs off a phone or shrinks to 14px; it wraps at the @ and stays big.",
        },
        motion: "Letters may rise in on first view (400ms stagger); reduced motion: static.",
        a11y: "The address is a real link with its text as the name; the Copy button announces 'Copied' via role=status.",
        wireframe: `NEW WORK, COLLABORATIONS
studio@noorarchitects.pk                    [ Copy ]
Tell us the site, the brief and the timing. We reply within two days.
☏ 042 3500 0142`,
        bestFor: ["creative-agency", "designer-portfolio", "photographer-portfolio", "architecture-studio", "music-artist", "developer-tool"],
        personality: ["bold", "editorial", "minimal", "confident", "direct"],
        avoidWhen: "The client has no email they read daily, or the visitor needs to book a time or chat on WhatsApp.",
        studiedFrom: "Portfolio and studio footers that close on 'GET-IN TOUCH' and a single giant address, and 'Tell me what you want to make' statements.",
    },
    {
        id: "channel-cards",
        family: "say",
        name: "One card per real channel",
        summary: "Two to four equal cards, one for each way the business really answers (Call, WhatsApp, Email, Visit), each with when it answers and one button that opens that channel.",
        carrier: "buttons",
        actions: ["call", "chat", "message", "visit"],
        stage: "light",
        needs: ["channels"],
        images: 0,
        fields: "No form by default; each card is one action (tel:, wa.me, mailto:, maps). A short form can follow under the cards.",
        layers: ["the section ground", "the head", "a row of channel cards", "each card's button"],
        head: "'Talk to us the way you like' style head with the fastest channel named ('WhatsApp gets the fastest reply').",
        body: "Each card: icon, channel name, what it's for ('Prices and availability'), when it's answered ('9 am–9 pm, every day'), the value written out and one button. Only the channels the brief has: two cards is fine.",
        grid: "Cards in a row (2–4 across), equal width, 24px gaps, max 1200px.",
        type: "Channel name 20px semibold, value 17px tabular, hours 14px muted.",
        colour: "Cards on a tinted ground with a 1px border; the fastest channel's card in the accent.",
        states: "No form; if a short form follows, it carries the usual states.",
        honesty: "A card appears only for a channel the client gave, with its real hours; never a 'Live chat' card with no one behind it.",
        mobile: {
            layout: "tap-buttons",
            order: ["head", "the fastest channel as a full-width 52px button with its value under it", "the other channels the same way", "hours as one line each"],
            controls: "Full-width 52px buttons with the number or address written under each.",
            sticky: "Nothing sticks.",
            keep: ["the order by speed of reply", "the hours"],
            drop: ["the card frames"],
            tap: "52px buttons with a gap between them.",
            tablet: "Two cards per row.",
            watch: "A row of four small icon cards at 375px becomes four 80px squares with clipped numbers; they become a stack of buttons.",
        },
        motion: "None; cards may lift 2px on hover only as decoration (the button carries the action).",
        a11y: "Each card is a list item with a heading and one link named by the action ('Call the clinic, 042 3500 0142'); icons aria-hidden.",
        wireframe: `TALK TO US THE WAY YOU LIKE — WhatsApp gets the fastest reply
┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ ◎ WhatsApp  │ │ ☏ Call      │ │ ✉ Email     │ │ ⌂ Visit     │
│ prices, slots│ │ urgent cases│ │ reports     │ │ Gulberg III │
│ 9am–9pm     │ │ 10am–8pm    │ │ 1 day reply │ │ Mon–Sat     │
│ [Chat ↗]    │ │ [Call]      │ │ [Email]     │ │ [Directions]│`,
        bestFor: ["health-clinic", "hotel-travel", "fintech", "edtech", "saas", "automotive", "furniture-home", "kids-toys", "beauty-skincare"],
        personality: ["friendly", "calm", "honest", "modern", "clear"],
        avoidWhen: "The client answers on one channel only; then a single big statement or a WhatsApp-first block is clearer.",
        studiedFrom: "'Visit us / Office opening / Chat with us / Call us' card rows on agency and SaaS contact pages; reduced to channels that exist, with their hours.",
    },
    {
        id: "department-split",
        family: "say",
        name: "Who to write to",
        summary: "A short directory (sales, support, press, careers) with what each handles and its own address, so the visitor writes to the right person the first time.",
        carrier: "statement",
        actions: ["message"],
        stage: "light",
        needs: ["email", "departments"],
        images: 0,
        fields: "No form, or a topic select at the top of a short form that routes the message.",
        layers: ["the section ground", "the head", "a ruled list of departments", "each one's address or link"],
        head: "A plain head ('Who to write to') and one line on response times.",
        body: "Rows: department name, what it handles ('Invoices, refunds, account access'), the address or link (mailto:, help centre, careers page) and the response time.",
        grid: "Ruled rows 3/6/3: name, what it handles, the link; or a 2×2 grid of blocks for four departments.",
        type: "Names 22px semibold, descriptions 16px, links 16px underlined.",
        colour: "Quiet: ink on paper, rules at 15%; the link in the accent.",
        states: "No form; links open the right channel. If routed through a form, the topic select sets the recipient and the success message names the team.",
        honesty: "Only departments that exist with addresses someone reads; a small company lists one address rather than four aliases into the same inbox.",
        mobile: {
            layout: "tap-buttons",
            order: ["head", "each department: name, what it handles, a 48px button with its address"],
            controls: "One 48px button per department.",
            sticky: "Nothing sticks.",
            keep: ["what each department handles"],
            drop: ["the column layout"],
            tap: "Buttons 48px; rows separated by hairline rules.",
            tablet: "2×2 blocks.",
            watch: "Long addresses in a third column overflow at 375px; they move under the description as buttons.",
        },
        motion: "None.",
        a11y: "A list of headings and links; links name the department and the address.",
        wireframe: `WHO TO WRITE TO                       Replies within one working day
──────────────────────────────────────────────────────────────
Sales        Plans, demos, invoices for teams     sales@ledgerly.pk →
Support      Account access, bugs, refunds        help.ledgerly.pk →
Press        Interviews, logos, founder photos    press@ledgerly.pk →
Careers      Open roles in Lahore and remote      ledgerly.pk/careers →`,
        bestFor: ["saas", "fintech", "ai-product", "developer-tool", "fashion-ecommerce", "event-conference", "nonprofit", "edtech", "music-artist"],
        personality: ["precise", "calm", "minimal", "honest", "corporate"],
        avoidWhen: "One person answers everything; a directory of aliases makes a small business look like a call centre.",
        studiedFrom: "Fashion and SaaS contact pages split into Press / Sales / Head office, and careers or press addresses kept apart from support.",
    },
    {
        id: "closing-band",
        family: "say",
        name: "One last action",
        summary: "A full-width band just before the footer with one sentence and one button that does the page's main job (book, reserve, start, call), plus the reply time or the next free slot under it.",
        carrier: "card",
        actions: ["book", "message", "call", "reserve", "donate"],
        stage: "brand",
        needs: ["form"],
        images: 0,
        fields: "No fields: one button to the booking, form or channel that already exists on the page or site.",
        layers: ["a brand-colour or photo ground", "one sentence in display type", "one button", "a small line of reassurance"],
        head: "One sentence that names the action and its object ('Book a first visit this week').",
        body: "One primary button (48–56px, names the thing: 'Book a cleaning'), a single text link as the alternative (often the phone), a reassurance line ('No fee for the first consultation' only if true).",
        grid: "Centred or left-aligned in 8 columns; 120–160px vertical padding.",
        type: "Sentence 48–72px in the display face; button 17px.",
        colour: "The accent or a deep brand colour as the ground; button in paper with ink text.",
        states: "No form: the button goes to the real booking or contact. If the next free slot is shown, it comes from the booking system.",
        honesty: "The reassurance line and any 'next free slot' are real; no countdown or 'only 2 left' the business can't back.",
        mobile: {
            layout: "statement",
            order: ["the sentence at 32–36px", "the button full width", "the alternative link", "the reassurance line"],
            controls: "One 52px full-width button and one 44px text link.",
            sticky: "Nothing sticks (the page may already have a sticky book button).",
            keep: ["one action only"],
            drop: ["a second equal button"],
            tap: "Button 52px; text link 44px tall.",
            tablet: "Same as desktop at 6 columns.",
            watch: "Two equal buttons side by side shrink to 150px each with truncated labels; one button, one link.",
        },
        motion: "The band's sentence may rise in on view; reduced motion: static.",
        a11y: "A section with a heading; the button is a link if it navigates and a button only if it opens a dialog.",
        wireframe: `██████████████████████████████████████████████████████████████
  Book a first visit this week.
  [ Book a cleaning — Rs 4,000 ]   or call 042 3500 0142
  Next free: Tue 10:30 · from the clinic's booking system
██████████████████████████████████████████████████████████████`,
        bestFor: ["saas", "fintech", "ai-product", "developer-tool", "edtech", "nonprofit", "kids-toys", "fashion-ecommerce", "beauty-skincare", "jewelry", "health-clinic"],
        personality: ["confident", "direct", "bold", "minimal", "calm"],
        avoidWhen: "The footer already closes on the same action (two asks stacked at the bottom read as one too many), or the visitor needs details (hours, map, form) before acting.",
        studiedFrom: "Closing CTA bands above footers on SaaS and clinic pages, kept to one action and a reassurance line.",
    },
    // ---------------- chat ----------------
    {
        id: "whatsapp-first",
        family: "chat",
        name: "WhatsApp first",
        summary: "One big 'Chat on WhatsApp' button with the message already written, the number written out, who replies and when, a QR code for desktop and calling as the second way.",
        carrier: "buttons",
        actions: ["chat", "call", "book", "enquire"],
        stage: "light",
        needs: ["whatsapp"],
        images: 0,
        fields: "No form: a wa.me/<number>?text=<prefilled message> link; optional chips that change the prefilled text.",
        layers: ["the section ground", "the head and reply hours", "the WhatsApp button and the number", "a QR code card for desktop", "call as a secondary link"],
        head: "A plain line ('Message us on WhatsApp') with who replies and when ('Sana at the front desk, 9 am–9 pm, usually within 15 minutes').",
        body: "A 56px WhatsApp button (the WhatsApp green or the accent, with the WhatsApp mark), the number in text under it, a QR card at the right on desktop ('Scan to chat from your phone'), then 'or call 042…' as a link.",
        grid: "6/6: words and button left, QR card right; on wide pages the QR card sits in a 280px frame.",
        type: "Head 40px; number 20px tabular; hours 15px.",
        colour: "WhatsApp green only on the button (or the brand accent with the mark); the rest calm.",
        states: "No form; the link opens WhatsApp or WhatsApp Web. If WhatsApp isn't installed, wa.me shows its own page; the number in text lets them dial instead.",
        honesty: "The WhatsApp number is the client's real WhatsApp Business number, with the real reply hours; never a WhatsApp button that goes to a number nobody watches.",
        mobile: {
            layout: "tap-buttons",
            order: ["head and who replies", "full-width WhatsApp button, the prefilled message under it", "the number in text", "Call as a 48px outline button", "hours"],
            controls: "A 56px WhatsApp button and a 48px Call button; the QR card is dropped.",
            sticky: "Optionally a 56px WhatsApp button pinned at the bottom of the page after the hero, with the safe area.",
            keep: ["the prefilled message", "the reply hours", "the number written out"],
            drop: ["the QR code (you can't scan your own screen)"],
            tap: "WhatsApp 56px, Call 48px, both full width.",
            tablet: "Button and QR side by side.",
            watch: "A floating green bubble that covers the page's own buttons; a pinned full-width bar or the in-section button is enough.",
        },
        motion: "None; no bouncing chat bubbles. Reduced motion: nothing moves anyway.",
        a11y: "The button is a link named 'Chat on WhatsApp with Smile Studio (opens WhatsApp)'; the QR has alt text giving the number; the prefilled message is shown as text.",
        wireframe: `MESSAGE US ON WHATSAPP                         ┌──────────┐
Sana at the front desk replies 9 am–9 pm,       │ ▓▓ QR ▓▓ │
usually within 15 minutes.                      │ ▓▓▓▓▓▓▓▓ │
[ ◎ Chat on WhatsApp ]  0300 555 0142           └──────────┘
"Hi, I'd like to book a cleaning this week."   Scan to chat
or call 042 3500 0142`,
        bestFor: ["health-clinic", "restaurant", "coffee-cafe", "real-estate", "automotive", "beauty-skincare", "fashion-ecommerce", "fitness-gym", "wedding", "hotel-travel", "kids-toys", "jewelry", "furniture-home", "edtech"],
        personality: ["friendly", "warm", "direct", "honest", "local"],
        avoidWhen: "The brief has no WhatsApp number, or the audience is enterprise buyers who expect a demo calendar and email.",
        studiedFrom: "Pakistani and Gulf business sites and 'Contact us on WhatsApp' widgets; rebuilt as an in-page block with a prefilled message, written number and honest hours.",
    },
    {
        id: "whatsapp-topics",
        family: "chat",
        name: "Pick a topic, open the chat",
        summary: "Three to six chips for what people usually ask ('Price of braces', 'Book a cleaning'); each opens WhatsApp with that question already typed.",
        carrier: "buttons",
        actions: ["chat", "book", "enquire"],
        stage: "light",
        needs: ["whatsapp"],
        images: 0,
        fields: "No form: each chip is a wa.me link with its own ?text=; one 'Something else' chip opens a blank chat.",
        layers: ["the section ground", "the head", "the topic chips", "a preview bubble of the message", "reply hours and the number"],
        head: "'What can we help with?' and the reply hours.",
        body: "Chips (44–48px) in two rows; choosing one updates a WhatsApp-style preview bubble with the prefilled text; the big button opens the chat.",
        grid: "Chips and button left 7 columns; the preview bubble on a phone-shaped card right 5 columns.",
        type: "Chips 16px; the preview in the body face.",
        colour: "Chips outlined; the picked one filled; the bubble in a light green.",
        states: "No form; the link opens WhatsApp. Without JavaScript every chip is still a working link.",
        honesty: "Topics are what the front desk is really asked; prices quoted in prefilled messages are left out (the reply gives them).",
        mobile: {
            layout: "tap-buttons",
            order: ["head", "topic chips wrapping in rows", "the preview bubble", "Chat on WhatsApp button", "number and hours"],
            controls: "48px chips that wrap (no sideways scroll); a 56px WhatsApp button.",
            sticky: "Nothing sticks.",
            keep: ["every topic", "the prefilled text visible before opening"],
            drop: ["the phone-shaped frame around the bubble"],
            tap: "Chips 48px, button 56px.",
            tablet: "Chips above, bubble beside the button.",
            watch: "A sideways-scrolling chip row hides half the topics; they wrap.",
        },
        motion: "The bubble text swaps with a 150ms fade; reduced motion: instant.",
        a11y: "Chips are links (each a real wa.me URL) grouped in a list labelled 'Topics'; with JS they also act as a radio group that updates the bubble, announced with aria-live.",
        wireframe: `WHAT CAN WE HELP WITH?              ┌──────────────────────┐
(Book a cleaning) (Price of braces)  │  Hi, I'd like to ask │
(Insurance panels) (Emergency)       │  about the price of  │
(Something else)                     │  braces.          ✓✓ │
[ ◎ Chat on WhatsApp ]               └──────────────────────┘
Replies 9 am–9 pm · 0300 555 0142`,
        bestFor: ["health-clinic", "beauty-skincare", "real-estate", "automotive", "edtech", "fashion-ecommerce", "restaurant", "hotel-travel", "fitness-gym"],
        personality: ["friendly", "playful", "warm", "modern", "local"],
        avoidWhen: "There are only one or two kinds of question; one WhatsApp button is simpler.",
        studiedFrom: "WhatsApp widget builders with prefilled messages and chat-preview cards; turned into topic links that work without JavaScript.",
    },
    // ---------------- book ----------------
    {
        id: "slot-picker",
        family: "book",
        name: "Service, day, time",
        summary: "The service with its length and price, a day from a two-week strip, a time from a grid of real free slots, then name and mobile; the button names the choice.",
        carrier: "slots",
        actions: ["book"],
        stage: "light",
        needs: ["booking"],
        images: 0,
        fields: "Service (radio cards with duration and price), day, time, name, mobile (type=tel, autocomplete=tel); email optional; a note field optional.",
        layers: ["the section ground", "the head and the clinic's hours", "the service list", "the day strip and time grid", "the summary and book button"],
        head: "'Book a visit' with the hours and the cancellation rule in one line.",
        body: "Three columns of the same card: 1) services as radio rows ('Cleaning · 45 min · Rs 4,000'), 2) day strip (14 days, closed days greyed) and time grid of 30-minute slots, 3) summary ('Tue 14 Oct, 10:30, Dr Sana') with name, mobile and the book button.",
        grid: "One wide card 1200px: 4/5/3 columns; or a 3-step row on narrower pages.",
        type: "Service names 17px semibold; slots 15px tabular; the summary 20px.",
        colour: "Free slots outlined; the picked one filled with the accent; taken slots struck through at 35%.",
        states: "Booked: a confirmation with the date, place, what to bring, add-to-calendar and how to cancel; an SMS or WhatsApp confirmation if the system sends one. Slot taken meanwhile: say so and show the next three. Spam: honeypot + rate limit.",
        honesty: "Slots come from the client's real booking system (named in the spec); prices and durations are real; no fake 'only 2 left today'.",
        mobile: {
            layout: "date-strip",
            order: ["head and hours", "service as full-width radio rows", "day strip that swipes inside itself", "time grid 3 across", "name and mobile", "sticky book bar"],
            controls: "Service radios 56px; 64px day chips in a contained swipe row; 48px time slots 3 across; two 48px fields.",
            sticky: "A 56px 'Book Tue 10:30' bar at the bottom once a slot is picked.",
            keep: ["price and duration on every service", "taken slots shown as taken"],
            drop: ["the three-column card (it becomes steps down the page)"],
            tap: "Day chips 64px wide × 56px, slots 48px, book bar 56px.",
            tablet: "Services and calendar side by side, details under.",
            watch: "A 7-column month calendar at 375px gives 40px days and 30px slots; a day strip and a 3-across grid fit a thumb.",
        },
        motion: "The time grid cross-fades when the day changes (150ms); the book bar slides up once a slot is picked; reduced motion: instant.",
        a11y: "Services and slots are radio groups with legends ('Service', 'Time on Tuesday 14 October'); taken slots are disabled radios with 'taken' in their name; the day strip is a list of buttons with aria-pressed; the result is announced.",
        wireframe: `BOOK A VISIT · Mon–Sat 10–8 · free cancellation until 24h before
┌─────────────────────┬──────────────────────────┬────────────────┐
│ ◉ Cleaning 45m 4,000│ Mon Tue Wed Thu Fri Sat  │ Tue 14 Oct     │
│ ○ Filling 60m 6,500 │ 13  [14] 15  16  17  18  │ 10:30 · Dr Sana│
│ ○ Braces consult 30m│ 10:00 [10:30] 11:00      │ Name  [_____]  │
│ ○ Whitening 90m     │ 11:30 ~12:00~ 12:30      │ Mobile[_____]  │
│                     │ 16:00  16:30  17:00      │ [Book 10:30]   │`,
        bestFor: ["health-clinic", "beauty-skincare", "fitness-gym", "law-consulting", "automotive", "photographer-portfolio", "furniture-home"],
        personality: ["calm", "precise", "friendly", "modern", "clear"],
        avoidWhen: "The client has no booking system or calendar to read slots from; then WhatsApp-first or a request form ('preferred day: morning/evening') is honest.",
        studiedFrom: "Salon and clinic booking flows (service → staff → date & time screens), interior studios' 'Book an appointment' cards with time grids, and doctor-booking hero cards.",
    },
    {
        id: "provider-first",
        family: "book",
        name: "Choose the person, then the time",
        summary: "Cards for each doctor, stylist or trainer (real photo or initials, speciality, languages, fee) with their next three free slots as buttons; picking a slot opens the short booking form.",
        carrier: "slots",
        actions: ["book"],
        stage: "light",
        needs: ["booking", "person"],
        images: 3,
        fields: "After picking a slot: name, mobile, first visit yes/no; for clinics an optional reason (select of real reasons).",
        layers: ["the section ground", "the head and a speciality filter", "the provider cards", "each card's next free slots", "a dialog or inline panel with the form"],
        head: "'Book with a specialist' and a filter by speciality or branch if there are more than four people.",
        body: "Card: portrait 1:1 (or monogram), name, credentials (PMDC registration, years), speciality, languages, fee per visit, the next three slots ('Today 5:30', 'Tue 10:00', 'Tue 11:30') and 'More times'.",
        grid: "3 or 4 cards across, 24px gaps; the filter as chips above.",
        type: "Name 19px semibold; credentials 14px; slots 15px tabular on 44px chips.",
        colour: "Cards white on a tinted ground; slots outlined in the accent.",
        states: "Picking a slot opens a dialog with the short form and the summary; confirmation as in the slot picker; if the slot was just taken, the next free ones show in its place.",
        honesty: "Real names, credentials and fees with each person's consent; slots from the real system; no stock doctor photos.",
        mobile: {
            layout: "date-strip",
            order: ["head", "speciality chips (wrap)", "provider cards one per row: face, name, speciality, fee", "next slots as a row of three 48px chips", "the form in a bottom sheet"],
            controls: "One card per row with a 72px face; slots as three 48px chips; 'More times' opens a day strip and time grid.",
            sticky: "Once a slot is picked, a 56px 'Book Dr Sana, Tue 10:00' bar.",
            keep: ["credentials and fee on every card"],
            drop: ["the multi-column grid"],
            tap: "Slot chips 48px; the sheet's fields 48px; book bar 56px.",
            tablet: "Two cards per row.",
            watch: "Four provider cards squeezed side by side leave slots too small to tap; one per row.",
        },
        motion: "The dialog or sheet slides up 200ms; reduced motion: appears.",
        a11y: "Each card is an article with the person's name as its heading; slots are buttons named 'Book Dr Sana Rafiq, Tuesday 14 October, 10:00'; the dialog's fields each have a <label>, it traps focus and returns it.",
        wireframe: `BOOK WITH A SPECIALIST   (All) (Orthodontics) (Implants) (Kids)
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ [face] Dr Sana│ │ [face] Dr Omar│ │ [SR] Dr Saira │
│ Orthodontist │ │ Implants     │ │ Paediatric   │
│ PMDC 00000-D │ │ PMDC 00000-D │ │ PMDC 00000-D │
│ Urdu, English│ │ Urdu, Punjabi│ │ Urdu, English│
│ Rs 3,000     │ │ Rs 3,500     │ │ Rs 2,500     │
│[Today 5:30][Tue 10:00][Tue 11:30]  More times →`,
        bestFor: ["health-clinic", "beauty-skincare", "fitness-gym", "law-consulting", "edtech"],
        personality: ["calm", "honest", "friendly", "clear", "precise"],
        avoidWhen: "One person sees everyone, or the brief has no names and credentials; then the slot picker alone.",
        studiedFrom: "'Find the nearest specialist' and 'Top rated doctors' grids, and salon apps that choose the stylist before the time.",
    },
    {
        id: "book-a-call",
        family: "book",
        name: "Book a call on the calendar",
        summary: "For demos and consultations: the host, how long and what you'll cover beside a calendar and the day's free times, in the visitor's time zone.",
        carrier: "slots",
        actions: ["book", "message"],
        stage: "light",
        needs: ["booking"],
        images: 1,
        fields: "After picking a time: name, work email (type=email, autocomplete=email), company, one optional question ('What should we look at first?').",
        layers: ["the section ground", "the host panel: face, name, duration, agenda", "the month calendar", "the times list for the day", "the details form after a time is picked"],
        head: "'Book a 30-minute walkthrough' with the host's name and what the visitor leaves with.",
        body: "Left: host photo (or logo), name and role, '30 min · Google Meet', three bullets of what you'll cover. Middle: month calendar with available days marked. Right: the day's free times as a column of 44px buttons, time zone selector above them ('Asia/Karachi').",
        grid: "3/5/4 inside a 1100px card; the card may sit beside a short line of proof.",
        type: "Host name 18px; calendar numerals 15px tabular; times 16px.",
        colour: "Available days in the accent tint; today outlined; picked time filled.",
        states: "Confirmed: a page or panel with the date in the visitor's time zone, an add-to-calendar file, the meeting link coming by email and how to reschedule. Fully booked: offer the next week or the form.",
        honesty: "Availability is the host's real calendar (the scheduling tool is named in the spec); the host is a real person; 'no sales pitch' only if true.",
        mobile: {
            layout: "date-strip",
            order: ["host: face, name, duration", "what you'll cover", "time zone", "day strip of available days", "times as a 3-across grid", "details form", "confirm button"],
            controls: "Day chips 64px in a contained swipe row (only available days), 48px time buttons 3 across, 48px fields.",
            sticky: "A 56px 'Confirm Thu 3:30 pm' bar once a time is picked.",
            keep: ["the time zone", "the agenda"],
            drop: ["the month grid (it becomes the day strip)"],
            tap: "Day chips 56px tall, times 48px, confirm 56px.",
            tablet: "Host above, calendar and times side by side.",
            watch: "An embedded scheduling iframe at 375px often scrolls inside itself and hides the confirm button; style the slots natively or give the iframe full height.",
        },
        motion: "Times list slides in when a day is picked (150ms); reduced motion: instant.",
        a11y: "The calendar is a grid with aria-labels for each date and unavailable days disabled; times are buttons with the full date and zone in their name; the time zone is a labelled select.",
        wireframe: `┌────────────────┬──────────────────────────┬─────────────────┐
│ [face] Hira K. │      October 2026        │ Thu 16 Oct      │
│ Product lead   │ Mo Tu We Th Fr Sa Su     │ Asia/Karachi ▾  │
│ 30 min · Meet  │        1  2  3  4  5     │ [ 11:00 am ]    │
│ • your books   │  6  7  8  9 10 11 12     │ [ 12:30 pm ]    │
│ • payroll      │ 13 14 15 [16] 17 18 19   │ [  3:30 pm ]    │
│ • migration    │ 20 21 22 23 24 25 26     │ [  4:00 pm ]    │`,
        bestFor: ["saas", "ai-product", "developer-tool", "fintech", "creative-agency", "law-consulting", "edtech", "designer-portfolio", "architecture-studio"],
        personality: ["precise", "calm", "modern", "confident", "clear"],
        avoidWhen: "The client doesn't take calls on a calendar, or the audience is walk-in consumers; a form or WhatsApp suits them.",
        studiedFrom: "Schedule-a-demo pages with a calendar beside the host card, 'Book a call' cards with the founder's face, and request-a-demo forms with time pickers.",
    },
    // ---------------- reserve ----------------
    {
        id: "table-reservation",
        family: "reserve",
        name: "A table for how many, when",
        summary: "A small card that asks only what the kitchen needs: party size, date and time as chips, then name and mobile; larger parties and private dining get a phone line instead of a form.",
        carrier: "card",
        actions: ["reserve", "call"],
        stage: "dark",
        needs: ["booking"],
        images: 1,
        fields: "Guests (stepper or chips 1–8, '9+ call us'), date (today, tomorrow, then a date input), time (chips of real seatings), name, mobile; a note for allergies or occasions optional.",
        layers: ["a photo of the room or a dark ground", "the reservation card", "the chips and fields", "a line for larger parties and the hours"],
        head: "A short warm line ('An evening worth planning for') and the seatings ('Dinner 7–11, last seating 10:15').",
        body: "Card: guests chips (2 picked), date chips (Today / Tomorrow / Pick a date), time chips of real seatings, name, mobile, 'Reserve' button; under it: 'Table for 9 or more, or the private room: call 042…'.",
        grid: "The card 440px wide on the right third of a full-bleed photo of the room, or centred on a dark ground beside the hours.",
        type: "Head in a serif or the display face at 40px; chips 15px; the policy line 14px.",
        colour: "A dark, warm card (or paper on a dark photo); picked chips in the accent.",
        states: "Confirmed: the booking with date, time, party, the hold time ('We hold the table 15 minutes') and how to cancel; if the system needs approval, 'Request sent: we'll confirm by WhatsApp within an hour'. Full: next free times that evening and the waitlist if real.",
        honesty: "Times are real seatings from the reservation system; deposits and no-show fees are stated before the button, never after.",
        mobile: {
            layout: "sheet",
            order: ["head and seatings", "guests chips", "date chips", "time chips (wrap)", "name and mobile", "Reserve button", "large-party phone line"],
            controls: "48px chips that wrap; native date input; two 48px fields; a 56px sticky Reserve bar that opens the card as a sheet when reached from elsewhere.",
            sticky: "A 56px 'Reserve a table' bar at the bottom of the page on restaurant sites.",
            keep: ["the large-party phone line", "the deposit or hold rule"],
            drop: ["the full-bleed photo behind the card (it sits above as a 16:9 crop)"],
            tap: "Chips 48px, Reserve 56px, phone link 48px.",
            tablet: "The card centred over the photo.",
            watch: "A card over a photo at 375px leaves no photo and a cramped card; photo above, card below.",
        },
        motion: "None; chips fill on tap. Reduced motion: no change.",
        a11y: "Guests, date and time are radio groups with legends; the date input has a label; the confirmation is focused; the deposit rule is text before the button, not a tooltip.",
        wireframe: `┌──────────── photo of the dining room ─────────────┬──────────────┐
│                                                   │ An evening   │
│                                                   │ worth planning│
│                                                   │ Guests (2)(4)│
│                                                   │ Today Tomorrow│
│                                                   │ 7:30 8:00 8:30│
│                                                   │ Name [______]│
│                                                   │ [ Reserve ]  │
│                                                   │ 9+? call 042…│`,
        bestFor: ["restaurant", "coffee-cafe", "hotel-travel"],
        personality: ["warm", "premium", "calm", "elegant", "friendly"],
        avoidWhen: "The restaurant takes no reservations (walk-in only), or reservations go through WhatsApp; then visit-us or WhatsApp-first.",
        excludeWhen: ["booked-on-whatsapp"],
        studiedFrom: "'Book a table' cards with party size, date and time on restaurant sites, printed-menu style reservation panels and 'Online reservation' forms with a call line for larger groups.",
    },
    {
        id: "availability-bar",
        family: "reserve",
        name: "Check availability bar",
        summary: "One bar with the fields that decide availability (dates, guests, court or room) and a 'Check availability' button, docked over a photo of the place.",
        carrier: "form",
        actions: ["reserve", "book"],
        stage: "photo",
        needs: ["booking"],
        images: 1,
        fields: "Check-in and check-out (or date and time), guests (adults, children) or court type; promo code hidden behind a link.",
        layers: ["a photo of the place", "the bar on a solid panel", "the fields in a row", "the button at the end"],
        head: "A short line above the bar ('Rooms from Rs 18,500 a night, breakfast included' only if true).",
        body: "Bar: labelled segments (Check in / Check out / Guests) each opening a native date input or a small popover stepper; the button at the right.",
        grid: "The bar 1100px wide, 88px tall, docked over the bottom edge of a photo or as its own band.",
        type: "Segment labels 12px caps; values 17px; button 17px.",
        colour: "White or paper bar on the photo, a 1px divider between segments; button in the accent.",
        states: "Results: available rooms or slots with prices; none: the nearest available dates and a contact line. Errors: check-out before check-in explained inline.",
        honesty: "Availability and prices come from the real booking engine; 'from' prices are the real lowest; no fake 'booked 12 times today'.",
        mobile: {
            layout: "sheet",
            order: ["head", "one 56px 'Check availability' button", "a bottom sheet with dates, guests and search"],
            controls: "Native date inputs, steppers with 44px − and + buttons, a 56px search button in the sheet.",
            sticky: "A 56px 'Check availability' bar pinned at the bottom on booking pages.",
            keep: ["the real price line"],
            drop: ["the horizontal bar (it becomes one button and a sheet)"],
            tap: "Stepper buttons 44px, sheet fields 48px, search 56px.",
            tablet: "The bar wraps to two rows: dates on top, guests and button below.",
            watch: "Four segments in a row at 375px become 80px slivers with clipped dates; one button, then a sheet.",
        },
        motion: "The sheet slides up 220ms with a scrim; reduced motion: appears.",
        a11y: "A form with a visible or visually hidden heading; every segment a labelled input; steppers announce the value; the sheet is a dialog with focus trapped and Esc to close.",
        wireframe: `          [ photo of the courtyard pool, full bleed ]
┌──────────────────────────────────────────────────────────────────┐
│ CHECK IN      │ CHECK OUT     │ GUESTS             │ [ Check     │
│ Fri 17 Oct    │ Sun 19 Oct    │ 2 adults, 1 child  │ availability]│
└──────────────────────────────────────────────────────────────────┘
Rooms from Rs 18,500 a night, breakfast included`,
        bestFor: ["hotel-travel", "restaurant", "fitness-gym", "event-conference", "automotive"],
        personality: ["premium", "calm", "modern", "confident", "clear"],
        avoidWhen: "There is no live availability to check; a bar that only leads to 'we'll get back to you' over-promises.",
        excludeWhen: ["no-live-availability"],
        studiedFrom: "Hotel and cabin hero booking bars, padel-court and flight search bars, and travel landing pages with date and guest segments.",
    },
    {
        id: "private-hire-enquiry",
        family: "reserve",
        name: "Enquire about the room",
        summary: "For events and private dining: a photo of the room with its capacity and what's included, beside an enquiry form with the occasion, number of guests, preferred date and a budget band.",
        carrier: "form",
        actions: ["enquire", "reserve"],
        stage: "light",
        needs: ["form"],
        images: 1,
        fields: "Occasion (select of real ones: birthday, corporate dinner, mehndi, nikah…), guests (inputmode=numeric), preferred date (date input) and a second choice, budget per head (select of real bands), name, mobile, email optional.",
        layers: ["the section ground", "the room photo with its facts", "the enquiry form", "the reply promise"],
        head: "'Private dining for 12 to 40' with the room's name and what's included.",
        body: "Left: the room photo 4:3, a facts row (seated 40, standing 60, set menus from Rs 6,500 a head, AV available). Right: the form and 'We reply with dates and menus within a day'.",
        grid: "6/6 split; facts as a <dl> under the photo.",
        type: "Head 40px; facts 15px tabular; form at body size.",
        colour: "Calm paper ground; the photo carries the warmth.",
        states: "Success: 'We'll WhatsApp you menus and free dates within a day' (in the client's channel). Error: inline. Spam: honeypot.",
        honesty: "Capacities, minimum spends and menus are real; no 'packages from' the venue doesn't sell.",
        mobile: {
            layout: "stack-form",
            order: ["head", "room photo 4:3", "facts as two columns of label and value", "the form", "reply promise", "send button"],
            controls: "48px fields; occasion and budget native selects; guests number with inputmode=numeric.",
            sticky: "Nothing sticks.",
            keep: ["capacity and minimum spend before the form"],
            drop: ["the side-by-side split"],
            tap: "Fields 48px, send 52px.",
            tablet: "Photo above, facts and form below in two columns.",
            watch: "The facts row (4 items) runs off at 375px; it becomes a 2×2 list.",
        },
        motion: "None.",
        a11y: "Facts are a <dl>; the form is labelled; the photo alt names the room ('The upstairs room set for 30, long tables').",
        wireframe: `PRIVATE DINING FOR 12 TO 40 — The upstairs room
┌──────────────────────┐   Occasion  [ Corporate dinner ▾ ]
│   photo of the room  │   Guests    [ 24 ]
│                      │   Date      [ Fri 24 Oct ] or [ __ ]
└──────────────────────┘   Budget    [ Rs 6,500–8,000 a head ▾ ]
Seated 40 · Standing 60    Name, mobile [________________]
Set menus from Rs 6,500    [ Send enquiry ]  Reply within a day`,
        bestFor: ["restaurant", "hotel-travel", "wedding", "event-conference", "coffee-cafe"],
        personality: ["warm", "premium", "elegant", "calm", "honest"],
        avoidWhen: "The venue has no private room or events offer; a table reservation is enough.",
        studiedFrom: "Restaurant 'Events / private hire' pages and hotel event enquiry forms with occasion, guests and dates.",
    },
    // ---------------- enquire ----------------
    {
        id: "listing-enquiry",
        family: "enquire",
        name: "Enquiry with the listing attached",
        summary: "The form carries the item it's about: the listing's photo, price and reference pinned on top, the message prefilled, the agent with Call and WhatsApp beside it.",
        carrier: "card",
        actions: ["enquire", "chat", "call"],
        stage: "light",
        needs: ["listing"],
        images: 1,
        fields: "Name, mobile, email optional, the prefilled message (editable), 'I'd like to: get more details / book a viewing' radios.",
        layers: ["the section ground", "the listing card pinned at the top of the form", "the form", "the agent card with Call and WhatsApp"],
        head: "'Interested in this house?' with the listing named.",
        body: "Listing card: thumbnail 4:3, title, price with unit (PKR 4.2 crore), area (10 marla), reference (DHA-6-114), status. Then the form with the message prefilled from the listing, and the agent's name with Call and WhatsApp buttons whose WhatsApp text also names the listing.",
        grid: "On a listing page: a 400px sticky card in the right column beside the details. As a section: 5/7 with the agent left and the form right.",
        type: "Price 22px tabular; title 18px; reference 13px mono.",
        colour: "Card white with a 1px border; status badge (Available / Under offer) in a muted colour with text.",
        states: "Success: 'Bilal will call you about DHA-6-114 today before 7 pm.' Sold meanwhile: say so and offer similar listings. Spam: honeypot + rate limit.",
        honesty: "Price, status and reference are current; a sold item is marked sold, not kept as bait; the agent is real.",
        mobile: {
            layout: "tap-buttons",
            order: ["listing card: thumbnail, price, reference", "WhatsApp and Call buttons", "or the form: name, mobile, prefilled message", "send button"],
            controls: "Two 52px buttons side by side (WhatsApp, Call), then a 3-field form.",
            sticky: "On listing pages a 64px bottom bar with price, WhatsApp and Call.",
            keep: ["the reference in every message", "the price with its unit"],
            drop: ["the side column (it becomes a bottom bar)"],
            tap: "Buttons 52px, fields 48px, bar 64px with 48px buttons.",
            tablet: "Card and agent side by side, form under.",
            watch: "A generic 'Contact agent' form loses which house the visitor meant; the reference travels in the form, the WhatsApp text and the call script.",
        },
        motion: "None.",
        a11y: "The listing card is a figure with the listing as caption; the prefilled message is a labelled textarea; Call and WhatsApp links name the listing.",
        wireframe: `INTERESTED IN THIS HOUSE?
┌───────┬─────────────────────────────┐  [face] Bilal Ahmed, agent
│ photo │ 10 marla house, DHA Phase 6 │  [ ◎ WhatsApp ] [ ☏ Call ]
│       │ PKR 4.2 crore · Available   │
└───────┴ Ref DHA-6-114 ──────────────┘
Name [________]  Mobile [________]
Message [Is DHA-6-114 still available? I'd like to see it this week.]
( ) More details  (•) Book a viewing        [ Send enquiry ]`,
        bestFor: ["real-estate", "automotive", "furniture-home", "jewelry"],
        personality: ["honest", "clear", "calm", "confident", "precise"],
        avoidWhen: "The business doesn't sell individual listings, or the brief has no listings to attach.",
        studiedFrom: "Property portals' 'Interested in Amber House?' enquiry cards, viewing-request forms with the listing summary, and car listings with Book test drive beside the price.",
    },
    {
        id: "viewing-slots",
        family: "enquire",
        name: "Book a viewing or test drive",
        summary: "For one house or car: the item, the next five days and their free viewing times, then name and mobile; the confirmation names who meets them and where to park.",
        carrier: "slots",
        actions: ["book", "enquire"],
        stage: "light",
        needs: ["listing", "booking"],
        images: 1,
        fields: "Day, time, name, mobile; for test drives a driving-licence confirmation checkbox and the branch if more than one.",
        layers: ["the section ground", "the item summary", "day and time chips", "the short form", "the meeting point"],
        head: "'See it in person' with the item and the branch.",
        body: "Item strip (thumbnail, model or title, price), then five day chips and the free times for the picked day, then two fields and the button; the meeting point and parking line under.",
        grid: "One 960px card: item strip on top, chips and form in two columns below.",
        type: "Item title 20px; chips 15px tabular.",
        colour: "Neutral; picked chips in the accent.",
        states: "Booked: confirmation with the item, time, person, address with an Open in Maps link and how to reschedule; taken: next free times.",
        honesty: "Times come from the agent's or showroom's real calendar; the item is still available; licence rule stated before booking.",
        mobile: {
            layout: "date-strip",
            order: ["item strip", "day chips (contained swipe row)", "time grid 3 across", "name and mobile", "meeting point", "sticky book bar"],
            controls: "64px day chips, 48px times, 48px fields, 44px checkbox row.",
            sticky: "A 56px 'Book Sat 11:00 viewing' bar.",
            keep: ["the item on the confirmation", "the meeting point"],
            drop: ["the two-column card"],
            tap: "Chips 48px+, bar 56px, checkbox row 44px.",
            tablet: "Two columns kept at 720px.",
            watch: "Without the item named, a viewing request becomes a generic callback; the item stays visible through every step.",
        },
        motion: "Times cross-fade on day change; reduced motion: instant.",
        a11y: "Days and times are radio groups with legends; the licence checkbox has a real label; the confirmation is focused and lists the address as text.",
        wireframe: `SEE IT IN PERSON — Toyota Corolla Altis 1.6 2023 · PKR 72 lakh · Gulberg showroom
  Thu 16  Fri 17  [Sat 18]  Mon 20  Tue 21
  [10:00]  [11:00]  ~12:00~  [15:00]  [16:00]
  Name [__________]  Mobile [__________]  [x] I have a valid licence
  Meet Usman at the front desk. Parking behind the showroom.   [ Book Sat 11:00 ]`,
        bestFor: ["real-estate", "automotive", "furniture-home"],
        personality: ["clear", "calm", "confident", "honest", "modern"],
        avoidWhen: "There is no calendar for viewings; then the listing enquiry with 'Book a viewing' as a choice is honest.",
        studiedFrom: "'Turn interest into a viewing' property flows with time slots per listing, and three-step test-drive booking screens (model, location & timing, confirm).",
    },
    {
        id: "project-brief-steps",
        family: "enquire",
        name: "A project brief in four steps",
        summary: "The intake in four short steps (what, budget, timing, contact) with progress shown, Back that keeps answers and a summary before sending.",
        carrier: "steps",
        actions: ["brief", "message"],
        stage: "dark",
        needs: ["form"],
        images: 0,
        fields: "Step 1 services (multi-select chips), 2 budget (radio bands), 3 timing (radio: ASAP / 1–3 months / later) and an optional date, 4 name, email, company, a few lines about the project, an optional file (PDF up to 10 MB).",
        layers: ["the section ground", "the head and what happens after", "the step card", "the progress bar and Back / Next"],
        head: "'Tell us about your project' with what happens next ('A call within two working days, then a written proposal').",
        body: "Left 5 columns: head, three bullets of what happens after, the studio email as an alternative. Right 7: the card with one step at a time, chips or radios, the progress bar, Back and Next.",
        grid: "5/7 split; the card 640px with 40px padding.",
        type: "Step question 28px; chips 16px.",
        colour: "A dark ground; the card one step lighter; chips outlined, picked ones filled.",
        states: "Each step validates before Next with inline errors; the last step shows a summary with Edit links; success names the next step and date; failure keeps every answer and offers the email.",
        honesty: "Budget bands and timings are the studio's real ones (it's fine to say 'projects start at Rs 8 lakh'); no step that asks what the studio won't use.",
        mobile: {
            layout: "steps",
            order: ["head", "progress and '1 of 4'", "one question with chips", "sticky Back / Next"],
            controls: "48px chips that wrap, full-width radios 56px, Back (44px text) and Next (52px) pinned at the bottom.",
            sticky: "The Back / Next pair at the bottom above the safe area.",
            keep: ["the summary before sending", "the email alternative"],
            drop: ["the left column's bullets (one line under the head)"],
            tap: "Chips 48px, radios 56px, Next 52px.",
            tablet: "The card full width under the head.",
            watch: "All four steps on one long phone form looks like a tax return; one question per screen keeps it light.",
        },
        motion: "Steps slide 24px and fade (200ms) in the direction of travel; reduced motion: instant swap.",
        a11y: "Each step is a fieldset with its question as legend; the progress is text ('Step 2 of 4') not only a bar; focus moves to the new legend on Next; Back is a real button.",
        wireframe: `TELL US ABOUT YOUR PROJECT          ┌───────────────────────────────┐
A call within 2 working days,       │ 2 of 4  ━━━━━━━━──────────    │
then a written proposal.            │ What's the budget?            │
• we read every brief               │ ( ) Under Rs 5 lakh           │
• no pitch decks                    │ (•) Rs 5–15 lakh              │
hello@kaarkhana.studio              │ ( ) Rs 15 lakh+               │
                                    │ ← Back             [ Next → ] │`,
        bestFor: ["creative-agency", "architecture-studio", "designer-portfolio", "developer-tool", "wedding", "furniture-home", "photographer-portfolio"],
        personality: ["confident", "modern", "bold", "precise", "friendly"],
        avoidWhen: "Most visitors just have a quick question; a four-step brief for 'are you free in March?' is a wall.",
        studiedFrom: "Agency 'Tell us about your project' forms with service and budget chips, multi-step form shots with progress bars and 'How big is your team?' steps, and 'Request received' success screens.",
    },
    // ---------------- visit ----------------
    {
        id: "visit-block",
        family: "visit",
        name: "Address, hours and the last turn",
        summary: "Everything for finding the door: a static map with 'Open in Maps', the address with its landmark, 'Open now' and the week's hours, parking and Directions.",
        carrier: "map",
        actions: ["visit", "call"],
        stage: "light",
        needs: ["address", "hours"],
        images: 1,
        fields: "No form: Directions (maps link), Call (tel:), WhatsApp if given.",
        layers: ["the section ground", "a static map image with one pin", "the address, hours and landmarks", "a photo of the entrance", "Directions and Call buttons"],
        head: "'Come by' or the place's name, with 'Open now · until 11 pm' computed from the real hours.",
        body: "Address in two lines plus a landmark ('opposite the Liberty roundabout petrol pump'), the hours as a 7-row table with today bold, parking ('valet after 7 pm'), the entrance photo, and Directions / Call buttons.",
        grid: "Map 7 columns (a static image, 16:10), details 5; the entrance photo as a small 4:3 under the details.",
        type: "Address 22px; hours table 15px tabular; landmark line 15px italic or muted.",
        colour: "A muted, drawn or static map tinted to the palette; the pin in the accent.",
        states: "Open now / Closed now / Opens at 10 am computed from the real hours and the place's time zone; public holidays noted if the brief says so.",
        honesty: "The real address, hours and parking; no stock storefront; 'Open now' is computed, not hard-coded.",
        mobile: {
            layout: "list-map",
            order: ["name and Open now", "address with the landmark", "Directions and Call buttons", "static map image with Open in Maps", "hours table", "parking", "entrance photo"],
            controls: "Two 52px buttons side by side (Directions, Call); the map is an <a> to the maps app.",
            sticky: "Nothing sticks.",
            keep: ["the landmark line", "today's hours first"],
            drop: ["an embedded interactive map (a static image instead)"],
            tap: "Buttons 52px; the map image is a 44px+ link; hours rows are read-only text.",
            tablet: "Map full width, details in two columns under it.",
            watch: "An embedded Google Map at 375px traps the scroll and costs a megabyte; a static image that opens the maps app is lighter and works better.",
        },
        motion: "None; the pin may drop once. Reduced motion: static.",
        a11y: "The address in an <address> element; the map image alt describes the location ('Map: Kapra Café, Main Boulevard Gulberg, opposite the petrol pump'); hours as a table with today marked by text, not colour; Open now as text.",
        wireframe: `┌──────────────── static map ───────────────┐  COME BY · Open now, until 11 pm
│        ╲          ●  Kapra Café           │  14 Main Boulevard, Gulberg III
│   ──────╲─────────────────────            │  opposite the petrol pump
│          ╲    Liberty roundabout          │  Mon–Thu   8 am – 11 pm
│                     [ Open in Maps ↗ ]    │  Fri–Sun   8 am – 1 am
└───────────────────────────────────────────┘  Parking: valet after 7 pm
                                               [ Directions ]  [ Call ]`,
        bestFor: ["coffee-cafe", "restaurant", "health-clinic", "fitness-gym", "furniture-home", "hotel-travel", "beauty-skincare", "jewelry", "automotive", "event-conference"],
        personality: ["warm", "local", "calm", "honest", "friendly"],
        avoidWhen: "The business has no premises visitors come to (online-only), or several branches; then a branch list.",
        excludeWhen: ["online-only"],
        studiedFrom: "'Come see us' map sections with hours and address, café 'Visit us' blocks, and 'Where to find us' panels with Get directions.",
    },
    {
        id: "branch-list",
        family: "visit",
        name: "Every branch, open now",
        summary: "A list of every branch with its area, open-now status, hours, phone and Directions, filtered by city chips, with a map beside it on desktop and a 'Map' toggle on phones.",
        carrier: "map",
        actions: ["visit", "call", "book"],
        stage: "light",
        needs: ["locations"],
        images: 0,
        fields: "No form: a city filter and an optional 'Near me' button (asks for location only on tap).",
        layers: ["the section ground", "the head and city chips", "the branch list", "a static or lightweight map with numbered pins"],
        head: "'14 branches in Lahore, Karachi and Islamabad' with the city chips.",
        body: "Rows: number matching the pin, branch name, area, Open now / Closes 11 pm, phone, Directions, Book (if branches take bookings); the selected row highlights its pin.",
        grid: "List 5 columns scrolling inside a 640px panel, map 7 columns; or list only (2 columns) when a map adds nothing.",
        type: "Branch names 18px semibold; status 14px; numbers in mono.",
        colour: "Open in a green that passes contrast with text 'Open now'; closed muted.",
        states: "Near me: the list sorts by distance after the visitor allows location; denied: nothing breaks. No branches in a city: say so and name the nearest.",
        honesty: "Every branch is real and open (closed ones removed), hours per branch, phones per branch; no 'coming soon' pins dressed as branches.",
        mobile: {
            layout: "list-map",
            order: ["head", "city chips (contained swipe row)", "Near me button", "branch rows with Call and Directions", "Map toggle that swaps in a static map"],
            controls: "44px city chips, 48px Call and Directions per row, a 48px List / Map toggle.",
            sticky: "The city chips stick under the site bar while the list scrolls.",
            keep: ["open-now per branch", "a phone per branch"],
            drop: ["the side-by-side map (a toggle instead)"],
            tap: "Chips 44px, row buttons 48px, toggle 48px.",
            tablet: "List full width with the map above at 16:9.",
            watch: "A map with fourteen pins at 375px is unreadable and hides the list; the list comes first.",
        },
        motion: "Selecting a row pans the map (300ms); reduced motion: jumps.",
        a11y: "A list of articles, each with the branch name as heading; the filter is a group of toggle buttons with aria-pressed; the map is supplementary (aria-hidden pins mirror the list).",
        wireframe: `14 BRANCHES · (All) (Lahore) (Karachi) (Islamabad)   [◎ Near me]
┌──────────────────────────────┬────────────────── map ────────────┐
│ 01 Gulberg  Open now · 6am–11pm │     ①      ②                   │
│    042 3500 0142 [Call][Directions]│         ③                      │
│ 02 DHA Ph 5  Closes 10 pm       │   ④         ⑤                  │
│ 03 Johar Town  Open now         │                                │`,
        bestFor: ["fitness-gym", "health-clinic", "coffee-cafe", "restaurant", "automotive", "fashion-ecommerce", "real-estate", "edtech", "fintech", "furniture-home"],
        personality: ["clear", "calm", "precise", "modern", "friendly"],
        avoidWhen: "There is one location; a visit block tells more about it.",
        studiedFrom: "Store-locator pages with a list beside a map ('Our shops' gazetteers), gym club finders and branch pages with get-directions per row.",
    },
    {
        id: "offices-clocks",
        family: "visit",
        name: "Offices and their local time",
        summary: "Two to five offices in a row, each with the city in display type, the local time ticking beside it, the address and that office's email, so clients abroad know when someone is awake.",
        carrier: "statement",
        actions: ["message", "visit"],
        stage: "dark",
        needs: ["locations", "address"],
        images: 0,
        fields: "No form: each office's email (mailto:) and address (maps link).",
        layers: ["a dark ground", "the city names in display type", "local times", "addresses and emails"],
        head: "'Lahore, Dubai, London' as the head itself, or a small label ('Studios').",
        body: "Each office: city 56–72px, local time in mono ('16:42 PKT'), address lines, email; the current office in the accent.",
        grid: "Columns per office (2–4), aligned on the city baseline.",
        type: "Cities in the display face; times mono tabular; addresses 15px.",
        colour: "Dark ground, paper text, one accent for the clock dots.",
        states: "Times computed in each office's time zone (Intl), updated each minute; without JS the zone is shown as text.",
        honesty: "Only offices with an address and people; a virtual address dressed as an office is a lie a client may visit.",
        mobile: {
            layout: "tap-buttons",
            order: ["each office: city at 40px with local time beside it", "address", "Email and Directions as 48px buttons"],
            controls: "Two 48px buttons per office.",
            sticky: "Nothing sticks.",
            keep: ["local time per office"],
            drop: ["the side-by-side columns"],
            tap: "Buttons 48px.",
            tablet: "Two offices per row.",
            watch: "Three 72px city names side by side overflow at 375px; they stack, one office per block.",
        },
        motion: "The seconds may tick; reduced motion: minutes only, no animation.",
        a11y: "Each office an <address> with the city as heading; the time in a <time> element with the zone written out; the ticking clock not announced (aria-live off).",
        wireframe: `STUDIOS
Lahore            Dubai             London
16:42 PKT         15:42 GST         11:42 GMT
12 Main Blvd,     Office 1402,      2 Rivington St,
Gulberg III       Bay Square        Shoreditch
lahore@…          dubai@…           london@…`,
        bestFor: ["creative-agency", "architecture-studio", "law-consulting", "developer-tool", "saas", "ai-product"],
        personality: ["editorial", "confident", "minimal", "precise", "bold"],
        avoidWhen: "One office, or the offices are only registered addresses; then the big email or a visit block.",
        excludeWhen: ["single-location"],
        studiedFrom: "Agency contact pages listing Berlin / New York / Tokyo with local clocks, and 'Global reach, local precision' office stacks on phones.",
    },
    // ---------------- commit ----------------
    {
        id: "rsvp-card",
        family: "commit",
        name: "RSVP on the invitation",
        summary: "The invitation as a card (names, date, venue with Open in Maps, dress code) and under it a short RSVP: attending or not, how many, dietary needs, reply-by date.",
        carrier: "card",
        actions: ["rsvp"],
        stage: "brand",
        needs: ["event"],
        images: 1,
        fields: "Name (or the guest code from the invitation), attending yes/no (radios), number of guests (up to the invitation's limit), dietary needs (optional text), a message optional.",
        layers: ["a brand or photo ground", "the invitation card", "the event facts", "the RSVP form", "the reply-by date"],
        head: "The event's name or the couple's names, the date and 'Kindly reply by 1 November'.",
        body: "Card: names in a script or display face, date and time, venue name and address with Open in Maps, dress code; then radios 'Joyfully attending / Regretfully declining', guests stepper, dietary field, Send RSVP.",
        grid: "One 640px card centred on a photo or patterned ground; the form inside the card under a rule.",
        type: "Names 56–72px display or script; facts 17px; form at body size.",
        colour: "The event's palette; the card in paper; the button in the accent.",
        states: "Attending: 'See you on the 14th' with add-to-calendar and the venue link. Declining: a kind note. Over the guest limit: explained inline. Spam: guest code or honeypot.",
        honesty: "Date, venue, dress code and guest limits are the real ones; ticket prices (if any) are stated before the button.",
        mobile: {
            layout: "stack-form",
            order: ["names and date", "venue with Open in Maps", "dress code", "attending radios as two 56px buttons", "guests stepper", "dietary field", "Send RSVP"],
            controls: "Two 56px choice buttons, a stepper with 44px − and +, 48px fields.",
            sticky: "Nothing sticks.",
            keep: ["the reply-by date", "the venue link"],
            drop: ["the photo behind the card (it sits above as a 4:5 crop)"],
            tap: "Choices 56px, stepper 44px, send 52px.",
            tablet: "The card centred at 560px.",
            watch: "Script names at 72px overflow at 375px; they scale to 12vw and break between names.",
        },
        motion: "The card may lift in on view; the yes choice can bloom a small ornament; reduced motion: static.",
        a11y: "Attending is a radio group with a legend; the stepper is a number input with labelled buttons; the venue address is an <address>.",
        wireframe: `            ┌──────────────────────────────────┐
            │        Hira & Zain                │
            │  Walima · Sat 14 Nov 2026 · 8 pm │
            │  Pearl Continental, Lahore  ↗ Map │
            │  Dress: formal                    │
            │ ─────────────────────────────── │
            │ (•) Joyfully attending ( ) Decline│
            │ Guests [ − 2 + ]  Dietary [_____] │
            │ [ Send RSVP ]  Reply by 1 Nov    │`,
        bestFor: ["wedding", "event-conference", "music-artist", "nonprofit"],
        personality: ["elegant", "warm", "romantic", "premium", "playful"],
        avoidWhen: "There is no event with a date and venue; or tickets are sold (then pricing handles it).",
        studiedFrom: "Wedding sites with an RSVP button in the nav and a reply card, gala invitation pages with 'Staff RSVP' and countdowns, and event booking cards.",
    },
    {
        id: "donation-form",
        family: "commit",
        name: "Give, and see what it buys",
        summary: "Once or monthly, amounts that each say what they pay for, an other-amount field, the real payment methods and the receipt note before the button.",
        carrier: "form",
        actions: ["donate"],
        stage: "light",
        needs: ["payment"],
        images: 1,
        fields: "Frequency (once / monthly), amount (chips + other amount with inputmode=decimal), zakat yes/no if the charity accepts zakat, name, email or mobile for the receipt; payment details on the payment provider's own step.",
        layers: ["the section ground or a photo of the work", "the head and what the money does", "the donation card", "payment methods and trust lines"],
        head: "'Give a month of school meals' with one line on where the money goes (from the brief).",
        body: "Card: once/monthly toggle (monthly suggested only if the charity wants it, not pre-picked silently), 4–6 amount chips each with what it pays for, other amount, zakat-eligible checkbox, then name and contact, then the payment methods (bank transfer, JazzCash, Easypaisa, card) as real options, the button naming the amount.",
        grid: "Photo or story 6 columns, card 5 columns.",
        type: "Amounts 22px tabular; their meanings 14px; the button 17px.",
        colour: "Calm ground; picked chip in the accent; trust lines muted.",
        states: "Success: thanks with the amount, receipt by email or SMS, and how to cancel a monthly gift. Payment failure: say so and keep the choice. Spam: handled by the payment provider.",
        honesty: "What each amount buys comes from the charity's real costs; only the payment methods it accepts; registration number and tax status only if true; monthly never pre-ticked.",
        mobile: {
            layout: "amount-chips",
            order: ["head and where the money goes", "once / monthly toggle", "amount chips 2×3 with meanings", "other amount", "zakat checkbox", "name and contact", "payment methods", "sticky give button"],
            controls: "Two 48px toggle segments, 56px amount chips, a decimal input, 48px fields, payment options as 56px radio rows.",
            sticky: "A 56px 'Give Rs 2,500 monthly' button that updates with the choice.",
            keep: ["the meaning under each amount", "the cancel-anytime line for monthly"],
            drop: ["the photo beside the card (it goes above as 16:9)"],
            tap: "Chips 56px, toggle 48px, give button 56px.",
            tablet: "Card full width with chips 3 across.",
            watch: "Six amount chips in one row at 375px lose their meanings; a 2×3 grid keeps them.",
        },
        motion: "The give button's amount updates with a 150ms count; reduced motion: instant.",
        a11y: "Frequency and amount are radio groups with legends; meanings are part of each option's label; the other-amount input is labelled with its currency; the give button names the amount.",
        wireframe: `GIVE A MONTH OF SCHOOL MEALS        ┌──────────────────────────────┐
92% of every rupee reaches a school.│ [ Once ] [ Monthly ]         │
Audited 2025 · Reg. no. on file     │ (Rs 1,000) (Rs 2,500) (5,000)│
                                    │ 10 meals   a month   a term  │
                                    │ Other [ Rs _____ ]  [x] Zakat│
                                    │ JazzCash · Easypaisa · Bank  │
                                    │ [ Give Rs 2,500 monthly ]    │`,
        bestFor: ["nonprofit", "edtech", "event-conference", "music-artist"],
        personality: ["warm", "honest", "calm", "hopeful", "clear"],
        avoidWhen: "The organisation doesn't take donations online; then a bank details block and a contact line.",
        studiedFrom: "Donation forms with once/monthly toggles and amount chips, charity landing pages with 'Quick donation here' cards, and amounts tied to what they fund.",
    },
];
export const getContact = (id) => CONTACT_RECIPES.find((p) => p.id === id);
export const contactFamilyOf = (p) => CONTACT_FAMILIES.find((f) => f.id === p.family);
export const contactCount = CONTACT_RECIPES.length;
export const contactFamilyCount = CONTACT_FAMILIES.length;
