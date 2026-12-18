import { sectionCode } from "./lib/section-code.js";
import { designAnswer } from "./lib/answer.js";
import { createRequire } from "node:module";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { takeUpdateNotice } from "./lib/update-check.js";
import { z } from "zod";
import { BRIEF_QUESTIONS, INTERVIEW_RULES } from "./data/brief.js";
import { DIRECTIONS, getDirection } from "./data/directions.js";
import { briefShape, BriefSchema } from "./lib/brief.js";
import { recommend } from "./lib/recommend.js";
import { decide, focusedDNA } from "./lib/decide.js";
import { buildSpec, motionCatalog, motionRecipesDoc } from "./lib/spec.js";
import { audit, formatAudit } from "./lib/audit.js";
import { composeDNA, brandHexes, diverseDNAs, paletteSummary } from "./lib/compose.js";
import { buildPalette, MOODS } from "./lib/color.js";
import { detectNiche, getNiche, library, nicheOf } from "./lib/library.js";
import { nichePlaybook, typographyReport, layoutReport, paletteReport } from "./lib/reports.js";
import { imageryBlock } from "./lib/imagery.js";
import { copyBlock } from "./lib/copy.js";
import { footerCatalog } from "./lib/footer.js";
import { featuresCatalog } from "./lib/features.js";
import { testimonialsCatalog } from "./lib/testimonials.js";
import { processCatalog } from "./lib/process.js";
import { pricingCatalog } from "./lib/pricing.js";
import { statsCatalog } from "./lib/stats.js";
import { faqCatalog } from "./lib/faq.js";
import { teamCatalog } from "./lib/team.js";
import { workCatalog } from "./lib/work.js";
import { contactCatalog } from "./lib/contact.js";
import { storyCatalog } from "./lib/stories.js";
import { backgroundCatalog } from "./lib/backgrounds.js";
import { navCatalog } from "./lib/nav.js";
import { heroCatalog } from "./lib/hero.js";
import { getStyle, styleCatalog, styleDoc, styleRequest, suggestStyles } from "./lib/styles.js";

// Read from package.json so the server, the CLI and npm never disagree.
export const VERSION: string = createRequire(import.meta.url)("../package.json").version;

const INSTRUCTIONS = `TasteKit helps you build UI that does not look AI-generated. TasteKit is the creative director: the user should not have to brainstorm the design.
Whenever the user asks you to design or build a UI (page, site, landing page, portfolio, store, dashboard, component, app screen), BEFORE writing UI code:
1. decide_design → describe in request what to build, in a sentence or two (plus anything they already said: brand colours, real content, stack). It decides audience, goal, page type, feel, motion, signature scroll moments and design direction from researched niche data, and returns the full build spec. Do NOT interview the user first; only ask one question if you can't tell what the product is.
2. Build strictly from the spec (fetch the motion recipes it names with get_motion_recipes).
3. audit_ui (a lint for known slop patterns) → fix every error/warning, then look at the page yourself at phone and desktop widths. A clean lint is not proof of good design.
4. Show the result with TasteKit's decision table; the user steers in plain words ("calmer", "darker", "more playful") or asks for another take (variant).
Use start_design_brief + recommend_directions + get_design_spec only when the user explicitly wants to choose the direction themselves.
Focused tools when you only need one layer: get_hero_catalog, get_features_catalog, get_testimonials_catalog, get_process_catalog, get_pricing_catalog, get_stats_catalog, get_work_catalog, get_team_catalog, get_faq_catalog, get_contact_catalog, get_story_catalog, get_background_catalog, get_nav_catalog, get_footer_catalog, get_niche_playbook, get_typography, get_color_palette, get_layout_patterns, get_imagery, get_copy_guide, get_visual_style.
Visual styles (glass, bento, neubrutalism…) are optional: apply one only when the user asks for it; most brands need none.`;

// The first answer after a newer release is found carries a one-line update notice (local installs only).
const text = (t: string) => {
  const notice = takeUpdateNotice();
  return { content: [{ type: "text" as const, text: notice ? `${notice}\n\n${t}` : t }] };
};

export function createServer(): McpServer {
  const server = new McpServer({ name: "tastekit", version: VERSION }, { instructions: INSTRUCTIONS });

  server.registerTool(
    "start_design_brief",
    {
      title: "Start design brief",
      description:
        "Only when the user explicitly wants to steer the design themselves (\"ask me first\", \"let me choose\"). Otherwise call decide_design, which decides for them. Returns a short design interview.",
      inputSchema: { request: z.string().max(300).optional().describe("Optional. Your own short summary of the business and the page type, at most 300 characters. Not a copy of the user's message.") },
    },
    async ({ request }) => {
      const qs = BRIEF_QUESTIONS.map(
        (q, i) =>
          `${i + 1}. [${q.id}]${q.required ? " (required)" : ""} ${q.question}\n   why: ${q.why}${q.options ? `\n   options: ${q.options.join(" | ")}` : ""}`,
      ).join("\n");
      return text(
        `# Design interview\n${request ? `Summary: "${request}"\n` : ""}\n${INTERVIEW_RULES}\n\n## Questions\n${qs}\n\nAsk naturally and briefly, in the user's language. Skip what their request already answers.`,
      );
    },
  );

  server.registerTool(
    "decide_design",
    {
      title: "Decide the design (creative director)",
      description:
        "Call this FIRST when the user asks for any UI, page, website, portfolio, store or landing page. In `request`, summarise what to build: the business or product and the kind of page. TasteKit decides the whole brief (audience, goal, page type, feel, motion level, signature scroll moments) and the design direction from its niche research, seeded per brand so two similar businesses get different designs, then returns the decision table and the complete build spec. When the brief lacks facts the page needs (the name, photos, prices, how to reach them, address and hours, reviews), the answer opens with 'Ask the client first': ask the user those questions in ONE message, then call again with their answers in `content` (the name in `brand`). If they say 'you decide', build from the spec as it is. Anything the user already said (pass it in the brief fields) always wins.",
      inputSchema: {
        request: z.string().max(300).describe("Your own short summary of the business and the page type, at most 300 characters (for example: portfolio for a wedding photographer in Lahore). Not a copy of the user's message."),
        variant: z.number().int().min(0).optional().describe("0 by default. 1, 2, … gives another take (different feel, direction, fonts, colour) for the same brand"),
        ...Object.fromEntries(Object.entries(briefShape).map(([k, v]) => [k, (v as z.ZodTypeAny).optional()])),
      },
    },
    async ({ request, variant, ...given }) => {
      const v = variant ?? 0;
      const d = decide(request, given as Record<string, string>, v);
      return text(designAnswer(d, v, request));
    },
  );

  server.registerTool(
    "recommend_directions",
    {
      title: "Recommend design directions",
      description:
        "After the interview: pass the user's answers, get the 2–3 best-fitting design directions (plus one contrasting wildcard). Show them to the user and let them choose before building.",
      inputSchema: briefShape,
    },
    async (args) => {
      const brief = BriefSchema.parse(args);
      const { picks, wildcard } = recommend(brief);
      const all = [...picks, wildcard];
      const dnas = diverseDNAs(brief, all.map((r) => getDirection(r.id)!));
      const fmt = (r: (typeof picks)[number], label: string) => {
        const { direction: d, dna, variant } = dnas.find((x) => x.direction.id === r.id)!;
        const fonts = dna.typography ? `${dna.typography.display.family} + ${dna.typography.body.family}` : `${d.fonts.display} + ${d.fonts.body}`;
        const pal = d.defaultTheme === "dark" ? dna.color.dark : dna.color.light;
        return `### ${label}: ${r.name} (\`${r.id}\`${variant ? `, variant ${variant}` : ""})\n${r.tagline}\n- Why: ${r.why.join("; ") || "general fit"}\n- Fonts (chosen for this brand): ${fonts}\n- Colour mood: ${dna.color.mood.name} — ${paletteSummary(pal)}\n- Hero: ${dna.layout.sections.find((s) => s.slot === "hero")?.pattern.name ?? "—"}\n- Motion: ${d.motion.personality}\n- Feels like: ${d.reference}`;
      };
      const req = styleRequest(brief);
      const sug = suggestStyles(brief, nicheOf(brief)?.id);
      const styleLine = req.picked
        ? `## Visual style\nThe user asked for **${req.picked.style.name}** (${req.picked.intensity}). get_design_spec includes its recipe.`
        : req.none
          ? `## Visual style\nNone (the user said so).`
          : `## Optional visual style\n${[
              ...(sug.noneFirst || !sug.options.length ? ["**None** — this brand reads best without an effect (recommended)"] : []),
              ...sug.options.map((o) => `**${o.style.name}** (\`${o.style.id}\`) — ${o.why.join("; ")}`),
              ...(!sug.noneFirst && sug.options.length ? ["**None**"] : []),
            ].map((x) => `- ${x}`).join("\n")}\nMention these as optional. If the user picks one, pass it as \`style\` to get_design_spec.`;
      return text(
        `# Recommended directions\n\n${picks.map((p, i) => fmt(p, i === 0 ? "Best match" : `Option ${i + 1}`)).join("\n\n")}\n\n${fmt(wildcard, "Wildcard")}\n\nPresent these to the user (name, one line, why) and ask which one to build. They can also mix (e.g. "option 1 but darker"). Then call get_design_spec with the brief + chosen directionId (and its variant, if one is shown, so the spec matches what the user saw). Full list: list_directions.\n\n${styleLine}`,
      );
    },
  );

  server.registerTool(
    "list_directions",
    {
      title: "List design directions",
      description: "List every available design direction with id, tagline and best use cases.",
      inputSchema: {},
    },
    async () =>
      text(
        DIRECTIONS.map((d) => `- **${d.name}** (\`${d.id}\`, ${d.defaultTheme}) — ${d.tagline}\n  Best for: ${d.bestFor.join(", ")}`).join("\n"),
      ),
  );

  server.registerTool(
    "get_design_spec",
    {
      title: "Get design spec",
      description:
        "Returns the complete build spec for the chosen direction, tailored to the brief: fonts, CSS tokens (light/dark, brand colours applied), type scale, layout and page structure, component rules, copy-ready motion recipes, and anti-slop rules. Build strictly from it.",
      inputSchema: {
        directionId: z.string().describe("Direction id from recommend_directions or list_directions"),
        variant: z.number().int().min(0).optional().describe("0 by default. Pass 1, 2, … to re-roll fonts/colour/layout for the same brand"),
        ...briefShape,
      },
    },
    async ({ directionId, variant, ...rest }) => {
      const d = getDirection(directionId);
      if (!d) return { ...text(`Unknown direction "${directionId}". Valid: ${DIRECTIONS.map((x) => x.id).join(", ")}`), isError: true };
      const brief = BriefSchema.parse(rest);
      return text(buildSpec(d, brief, composeDNA(brief, d, variant ?? 0)));
    },
  );


  server.registerTool(
    "get_niche_playbook",
    {
      title: "Get niche playbook",
      description:
        "Researched playbook for one niche (coffee shop, SaaS, fashion store, portfolio, clinic… 26 niches): what visitors expect, must-have sections, real reference sites with their actual fonts and colours, layout patterns, copy voice, components, clichés to avoid and what converts. Pass a niche id or just describe the product.",
      inputSchema: {
        niche: z.string().optional().describe("Niche id (see list) or free text like 'organic coffee shop'"),
      },
    },
    async ({ niche }) => {
      const lib = library();
      if (!niche) return text(`# Niches\n${lib.niches.map((n) => `- \`${n.id}\` — ${n.name} (${n.references.length} reference sites)`).join("\n")}`);
      const n = getNiche(niche) ?? detectNiche(niche);
      if (!n) return { ...text(`No niche matched "${niche}". Valid ids: ${lib.niches.map((x) => x.id).join(", ")}`), isError: true };
      return text(nichePlaybook(n));
    },
  );

  server.registerTool(
    "get_typography",
    {
      title: "Get typography",
      description:
        "Pick distinctive, free fonts for a brand from a verified library (Google Fonts, Fontshare, OFL), avoiding the AI-default fonts. Returns a primary pairing plus alternatives with load links, settings, headline treatments and rules. Same brand → same answer; use variant to re-roll.",
      inputSchema: {
        product: z.string().describe("What the brand/product is"),
        vibe: z.string().describe("How it should feel"),
        audience: z.string().optional(),
        brand: z.string().optional().describe("Existing brand fonts/colours, if any"),
        directionId: z.string().optional().describe("Direction id, if one was chosen — gives the same answer get_design_spec gives for that direction"),
        variant: z.number().int().min(0).optional(),
      },
    },
    async ({ product, vibe, audience, brand, directionId, variant }) => {
      const brief = BriefSchema.parse({ product, vibe, audience, brand });
      const dna = focusedDNA(brief, directionId ? getDirection(directionId) : undefined, variant ?? 0);
      if (!dna.typography) return { ...text("Typography library is empty."), isError: true };
      return text(typographyReport(dna.typography, dna.niche));
    },
  );

  server.registerTool(
    "get_copy_guide",
    {
      title: "Get copy guide",
      description:
        "How to write the page copy so it doesn't read as AI, measured on 43 real homepages vs generated pages: AI copy gives itself away by its SHAPE (2-word section heads, stacked fragments like 'Name it.', mirrored pairs, ', not X', 'for people who…', friendly-aside heads like 'Before you order'), not its buzzwords. Returns the voice, shape rules, real-site patterns with templates for this niche, and the tells to avoid. get_design_spec already includes it.",
      inputSchema: { product: z.string(), vibe: z.string(), content: z.string().optional(), directionId: z.string().optional(), variant: z.number().int().min(0).optional() },
    },
    async ({ product, vibe, content, directionId, variant }) => {
      const brief = BriefSchema.parse({ product, vibe, content });
      const dna = composeDNA(brief, directionId ? getDirection(directionId) : undefined, variant ?? 0);
      return text(copyBlock(dna.copy, { niche: dna.niche, headlineRule: dna.typography?.system?.type.headlineCopy, content }));
    },
  );

  server.registerTool(
    "get_imagery",
    {
      title: "Get imagery plan",
      description:
        "Image plan for a brand, from 46 measured homepages: an image budget (more is not better), which sections get photos and which deliberately don't, what each photo shows with a search query, ONE treatment and ONE frame (CSS in brand shades), how to hot-link free photos without API keys (Unsplash/Pexels/Openverse URL formats), a data-replace convention so users can swap photos later, and the brand's graphic-language motifs + branded placeholder for missing photos. get_design_spec already includes it; call this to work on imagery alone.",
      inputSchema: {
        product: z.string(),
        vibe: z.string(),
        motion: z.string().optional(),
        style: z.string().optional(),
        directionId: z.string().optional(),
        variant: z.number().int().min(0).optional(),
      },
    },
    async ({ product, vibe, motion, style, directionId, variant }) => {
      const brief = BriefSchema.parse({ product, vibe, motion, style });
      const dna = composeDNA(brief, directionId ? getDirection(directionId) : undefined, variant ?? 0);
      return text(imageryBlock(dna.imagery));
    },
  );

  server.registerTool(
    "get_hero_catalog",
    {
      title: "Get hero catalog",
      description:
        "The hero catalog: complete hero recipes (composition, what sits in front of what, subject, a type treatment tuned to it, the small objects around the headline, colour rule, a phone plan with its own order, sizes, crop and first-screen action, motion, accessibility) in 14 families, studied from award-style heroes. No args: list all. `id`: one recipe in full. A family id or a niche id filters the list. decide_design already picks one; use this when the user wants to see or switch heroes (then pass `hero` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'photo-annotation-pin'), family id (e.g. 'peek-band') or niche id (e.g. 'restaurant')") },
    },
    async ({ id }) => text(heroCatalog(id)),
  );

  server.registerTool(
    "get_features_catalog",
    {
      title: "Get features catalog",
      description:
        "The features catalog: complete recipes for the section that says what you get (product features, services, amenities): what carries each feature (a crop of the product, a photo, a number, type, the object itself), how the items are arranged, what switches or scrolls, a phone plan with its own order, accordions, swipe rows and tap sizes, motion, accessibility. 20 recipes in 7 families, studied from 30 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one; use this to read the full recipe or when the user wants another (then pass `features` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'index-preview'), family id (e.g. 'bento') or niche id (e.g. 'health-clinic')") },
    },
    async ({ id }) => text(featuresCatalog(id)),
  );

  server.registerTool(
    "get_testimonials_catalog",
    {
      title: "Get testimonials catalog",
      description:
        "The testimonials catalog: complete recipes for the section where customers speak (quotes, reviews, stories, results): what makes each voice believable (the size of one quote, the volume of many, a measured result, a face or a video, the letter or message it came on, a score with its source), how the quotes are arranged, what switches, what it needs from the client, a phone plan with swipe rows, pickers and tap sizes, motion, accessibility. 23 recipes in 8 families, studied from 808 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one; use this to read the full recipe or when the user wants another (then pass `testimonials` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'card-deck'), family id (e.g. 'wall') or niche id (e.g. 'hotel-travel')") },
    },
    async ({ id }) => text(testimonialsCatalog(id)),
  );

  server.registerTool(
    "get_process_catalog",
    {
      title: "Get how-it-works catalog",
      description:
        "The how-it-works (process, steps, our approach, schedule) catalog: complete recipes for the section that tells a visitor what happens after they say yes: what carries each step (the number set large, a line to follow, the product at that step, the clock or the calendar, a flowchart or a drawing with tags, photos, a tracker or checklist), how the steps are arranged, what moves, what it needs from the client, a phone plan with rails, swipe rows and tap sizes, motion, accessibility. 23 recipes in 7 families, studied from 813 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one when the page has the section; use this to read the full recipe or when the user wants another (then pass `process` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'day-schedule'), family id (e.g. 'time') or niche id (e.g. 'health-clinic')") },
    },
    async ({ id }) => text(processCatalog(id)),
  );

  server.registerTool(
    "get_pricing_catalog",
    {
      title: "Get pricing catalog",
      description:
        "The pricing (plans, packages, price list, membership, tickets, fees) catalog: complete recipes for the section that tells a visitor what it costs and which one is theirs: what carries the prices (the unit as the headline, ruled columns, radio rows beside one card, a slider or a quote builder, a bill preview, a printed-menu price list, a size grid, a fee schedule, packages as photos or drawings, one price set large, an honest range, class passes, ticket windows, donation amounts, buy or pay monthly), how they are arranged, what moves, what it needs from the client, a phone plan with tabs, swipe rows and a total bar, motion, accessibility. 24 recipes in 7 families, studied from 792 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one when the page has the section; use this to read the full recipe or when the user wants another (then pass `pricing` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'price-matrix'), family id (e.g. 'calculator') or niche id (e.g. 'fitness-gym')") },
    },
    async ({ id }) => text(pricingCatalog(id)),
  );

  server.registerTool(
    "get_stats_catalog",
    {
      title: "Get stats catalog",
      description:
        "The stats (numbers, key figures, impact, metrics, track record, by the numbers) catalog: complete recipes for the section that proves something with a count, and only when the client has real figures: what carries the numbers (ruled numerals, a bar docked on the hero, a head beside a 2x2, figures switched by year or place, one number set huge, numbers inside a paragraph with footnotes, a statement of rows, was-and-now results, client logos with their result, a growth line with its moments, bars against the alternatives, where the money goes, progress to a goal, a line of years, the founding year set huge, numbers beside photos, a map of places, drawn units, a spec strip, a live status board, a ticking total, review scores with their source, grades from inspectors), how they are arranged, what moves, what it needs from the client, the honesty it owes (unit, period, source, no fake precision), a phone plan, motion, accessibility. 24 recipes in 8 families, studied from 838 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one when the page has the section; use this to read the full recipe or when the user wants another (then pass `stats` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'ruled-row'), family id (e.g. 'charts') or niche id (e.g. 'nonprofit')") },
    },
    async ({ id }) => text(statsCatalog(id)),
  );

  server.registerTool(
    "get_contact_catalog",
    {
      title: "Get contact catalog",
      description:
        "The contact (contact us, get in touch, book an appointment, book a call or demo, reserve a table, check availability, private hire, enquire about a listing, viewing or test drive, project brief, WhatsApp, visit us, branches, offices, RSVP, donate, closing CTA) catalog: complete recipes for the section where the visitor finally acts: a short form beside the real details, the person who will answer beside a three-field form, a sentence the visitor completes, the email set huge, one card per real channel, a directory of who to write to, one last action before the footer, WhatsApp first with the message prefilled, topic chips that each open a WhatsApp chat, service then day then time slots, the doctor or stylist chosen first with their next free slots, a book-a-call calendar with the host, a table for how many and when, an availability bar, a private-room enquiry, an enquiry with the listing attached, a viewing or test drive on a real slot, a project brief in four steps, the address with hours, the last turn and a static map, every branch with open-now and directions, offices with their local time, an RSVP on the invitation, a donation form whose amounts say what they buy. Each names what the visitor does, the channels it needs from the client (only the ones the brief gives: never a made-up phone, WhatsApp, address, hours or booking system), its fields and its success, error and spam states, accessible honest form rules (real labels, autocomplete, inputmode, inline errors with aria-describedby, privacy note, honeypot before any CAPTCHA), and a phone plan (tap-to-call and WhatsApp buttons, 44px targets, slots as a swipe row and grid, a sticky book button, a static map with Open in Maps instead of an embed). 23 recipes in 8 families, studied from 762 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id, a niche id, an action (book, reserve, enquire, brief, chat, visit, rsvp, donate…) or a channel (whatsapp, booking, address, locations…) filters the list. decide_design already picks one when the page has a contact or booking section; use this to read the full recipe or when the user wants another (then pass `contact` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'whatsapp-first'), family id (e.g. 'book'), niche id (e.g. 'restaurant'), action (e.g. 'reserve') or channel (e.g. 'whatsapp')") },
    },
    async ({ id }) => text(contactCatalog(id)),
  );

  server.registerTool(
    "get_story_catalog",
    {
      title: "Get motion stories catalog",
      description:
        "The motion stories catalog: complete recipes for a scroll-driven product story section (what sites sell as premium 'AI website prompts'): ingredients falling into a bowl, layers that build a burger or a cake, an exploded view with callouts, a 360° turntable scrubbed on a canvas, a can turning through its flavours, a slow tilt with callouts, a colourway that recolours the whole stage, a car or sofa configurator in steps with a running price, a product film scrubbed by scroll, a bottle filling, a bottle out of the mist, an unboxing, a push into the material, a villa walked door to door, a floor plan beside the rooms, a view from day to dusk, a pinned product with changing chapters, a how-it's-made path, tap-through story cards, a product in front of its giant name, ingredients drifting in around it. Each names the briefs it fits and when not to use it (never without a real product, dish or place), the build (CSS scroll-driven animations with a small JS fallback; canvas frame sequences for video; no library required), a performance budget, the honest asset list with the exact image and video prompts to run in the user's own tool (Nano Banana, Flux, Midjourney, Kling, Veo, Runway) plus the ffmpeg command to slice a clip into WebP frames (TasteKit plans assets, it never generates them), a no-AI fallback, a phone plan (short pins, fewer frames, tap to advance) and a reduced-motion plan. 21 recipes in 8 families, studied from 790 Dribbble shots. No args: list all. `id`: one recipe in full with its code and prompts. A family id, a niche id, an object (food, drink, beauty, shoe, wearable, gadget, vehicle, space, furniture) or an engine filters the list. decide_design already offers one when the brief has something to stage; use this to read it in full or when the user wants another (then pass `story` to decide_design / get_design_spec, or `story: \"none\"`).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'flavour-spin'), family id (e.g. 'tour'), niche id (e.g. 'coffee-cafe'), object (e.g. 'drink') or engine (e.g. 'canvas-frames')") },
    },
    async ({ id }) => text(storyCatalog(id)),
  );

  server.registerTool(
    "get_background_catalog",
    {
      title: "Get backgrounds catalog",
      description:
        "The backgrounds catalog: the surface sections sit on, from quiet to living. Paper grain, a halftone ramp, a tonal wash, a soft gradient mesh, a sky that follows the visitor's clock, a fading dot grid, a blueprint, contour lines, a spotlight that follows the pointer, a glow behind the product, rays from above, window light on a wall, drifting colour fields (aurora), a liquid gradient and silk or metal folds on the GPU, a starfield, a dithered field, an ASCII field, a brand duotone photo, a photo or a film under a wash, frosted glass over colour, terrazzo and marble. Each reads only the palette tokens (it recolours with the brand and the theme), names the briefs it fits and where it is wrong (no shader on a law firm, no starfield on a bakery), gives the build in plain CSS/SVG or a small vanilla canvas or WebGL program (no library) with a shared runtime that starts near the screen, pauses off screen and in a hidden tab, caps fps and pixel ratio and keeps a CSS poster, the contrast rule and the scrim text needs (WCAG AA), the reduced-motion and reduced-transparency plans, a phone plan and where on the page it belongs. 24 recipes in 8 families, studied from 731 Dribbble shots. No args: list all. `id`: one recipe in full with its code. A family id, niche id, kind (static, reactive, living) or engine (css, svg, css-js, canvas, webgl, video) filters the list. decide_design already picks one for every page (quiet by default, living only at expressive or cinematic motion or when asked, one per page); use this to read it in full or when the user wants another (then pass `background` to decide_design / get_design_spec, or `background: \"none\"`).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'mesh-gradient'), family id (e.g. 'living'), niche id (e.g. 'ai-product'), kind (e.g. 'living') or engine (e.g. 'webgl')") },
    },
    async ({ id }) => text(backgroundCatalog(id)),
  );

  server.registerTool(
    "get_work_catalog",
    {
      title: "Get work catalog",
      description:
        "The work (portfolio, selected work, projects, case studies, gallery, listings, collection, lookbook, menu photos, before and after, films) catalog: complete recipes for the section that shows what the business has actually made, sold, built or served: index rows with a preview on focus, an archive table by year, client and service, client logos that open their cases, big cards that lead with the outcome, full-screen projects that stack, one featured case with a list, a grid filtered by category, a masonry wall of photographs, a bento of mixed sizes, series behind their covers, a horizontal strip that pins on desktop and swipes in a contained row on phones, one large image with a filmstrip, a grid of short films, listing cards with price, status and facts, a collection grid with tabs and quick add, a lookbook that shops its pieces, a before and after slider, pairs of results with what was done, a build in stages, dishes by course with prices, three signature plates, a map of projects with the list beside it, one project as photo, drawing and facts. Each names what carries the work, what kind of work it can show (cases, photos, products, listings, dishes, beforeAfter, videos), what it needs from the client (real work only, outcomes with their source, logos with permission, before and after only with written consent), a phone plan (hover previews become thumbnails, filters a chip row or sheet, masonry two columns, lazy-loaded images, no sideways page scroll: strips are contained scroll-snap rows), motion and accessibility. 23 recipes in 8 families, studied from 888 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id, a niche id or a kind filters the list. decide_design already picks one when the page shows its work; use this to read the full recipe or when the user wants another (then pass `work` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'index-hover-preview'), family id (e.g. 'grids'), niche id (e.g. 'architecture-studio') or kind (e.g. 'beforeAfter')") },
    },
    async ({ id }) => text(workCatalog(id)),
  );

  server.registerTool(
    "get_team_catalog",
    {
      title: "Get team catalog",
      description:
        "The team (about, meet the team, our people, our doctors, the partners, the chef, founder, our story, advisors and investors, careers) catalog: complete recipes for the section that says who is behind the business: a portrait grid whose bios open in a sheet, an offset wall of portraits, a list of names that shows each face on focus, one person at a time in a spotlight, a line-up of speakers by billing, doctor cards with registration numbers, specialities and booking, law partner profiles with bar enrolment, a directory with filters, the team grouped by role, a letter from the founder with a signature, one group photo with every name, two partners and a shared note, the chef and the kitchen, the team at work as a collage, meet your trainer, a timeline of the years and the people who shaped them, values then the people, a roster set like credits, initials in monograms, portraits drawn in one hand, advisors and investors, board and staff grouped, we're hiring. Each names what carries the people, how each person is shown, whether it needs real photos (no photos, no faces: never stock or AI-generated faces), the credentials it needs from the client (real ones only), a phone plan (two across at most, bios in a bottom sheet, swipe rows, 44px targets), motion and accessibility. 23 recipes in 7 families, studied from 836 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one when the page has the section; use this to read the full recipe or when the user wants another (then pass `team` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'clinician-cards'), family id (e.g. 'founder') or niche id (e.g. 'law-consulting')") },
    },
    async ({ id }) => text(teamCatalog(id)),
  );

  server.registerTool(
    "get_faq_catalog",
    {
      title: "Get FAQ catalog",
      description:
        "The FAQ (frequently asked questions, questions and answers, help, before you book, objections) catalog: complete recipes for the section that answers the doubts a visitor has right before they act, and only when there are real questions (a complex or costly purchase, a regulated niche, doubts about the price, a visit with logistics): what carries the questions (a ruled accordion beside a held head, numbered questions, two columns of short questions, questions beside a photo of the place, every answer left open, questions in the margin, a list driving one answer panel, topic tabs, a sticky topic sidebar, topic cards, search with suggested questions, an ask box that answers from the FAQ with sources, a chat thread, answers signed by the expert with a review date, buyers' questions answered by the seller, a short list beside the person to call, doubts right under the prices, myths against facts, right for you if / not for you if, logistics by the moment, questions on photos, a policy table with the short answer in its own column, a yes/no eligibility check), how they are arranged, how the disclosure works for keyboard and screen readers (button + aria-expanded, never hover), the FAQPage structured-data rule, what it needs from the client, a phone plan, motion. 23 recipes in 8 families, studied from 663 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one when the page has the section; use this to read the full recipe or when the user wants another (then pass `faq` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'policy-table'), family id (e.g. 'topics') or niche id (e.g. 'health-clinic')") },
    },
    async ({ id }) => text(faqCatalog(id)),
  );

  server.registerTool(
    "get_nav_catalog",
    {
      title: "Get nav catalog",
      description:
        "The nav (header, navigation bar, top bar, menu, mega menu, mobile menu, hamburger, tab bar) catalog: complete recipes for the header every page has, each paired with a phone menu: logo left with links right and one button, a centred logo with the links split around it, links numbered like an index, a plain row of words, a masthead that condenses, a floating capsule, a transparent bar over the hero photo that turns solid on scroll, a slim bar that hides on scroll down, a call-and-book utility strip for clinics and law firms, an announcement bar over a shop header with search and the bag, an open-now status with a Reserve button, a store mega menu with a photo, a products menu with descriptions, a row of categories under the bar, the word Menu and a screen of giant links, a menu with a picture of each place, a side panel of numbered chapters, a fixed column beside the work, a side index that marks where you are, search in the middle of the header, ⌘K search for docs, a bottom tab bar on phones, a floating dock. Each names the bar, its behaviour on scroll, what opens from it, what it needs from the client, the phone menu closed and open (drawer, full screen, top sheet, bottom sheet, tab bar, drill-in, accordion, inline, search sheet), and the accessibility every menu needs (skip link, nav label, aria-current, a real menu button with aria-expanded, focus trap and Esc, scroll lock, 44px targets, no hover-only dropdowns). 23 recipes in 8 families, studied from 845 Dribbble shots. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design always picks one with its phone menu; use this to read the full recipe or when the user wants another (then pass `nav` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'utility-strip'), family id (e.g. 'thumb') or niche id (e.g. 'restaurant')") },
    },
    async ({ id }) => text(navCatalog(id)),
  );

  server.registerTool(
    "get_section_code",
    {
      title: "Get section code (lab HTML/CSS)",
      description:
        "The TasteKit lab's own working HTML/CSS for section recipes, desktop (1440×900 stage) and phone (375px): hero, nav, features, testimonials, how-it-works, pricing, stats, work, team, FAQ, contact and footer. Call it before building each section the spec names (the spec lists the exact calls). Keep the composition (what sits where, scale, overlaps, the phone order); swap in the spec's tokens and the client's content; rebuild with fluid sizes. Pass up to four recipe ids, comma-separated. No ids lists every recipe that has code.",
      inputSchema: {
        ids: z.string().optional().describe("One recipe id or up to four, comma-separated (e.g. 'wordmark-subject-front,visit-block')"),
        id: z.string().optional().describe("One recipe id (same as ids)"),
      },
    },
    async ({ ids, id }) => text(sectionCode(ids ?? id)),
  );

  server.registerTool(
    "get_footer_catalog",
    {
      title: "Get footer catalog",
      description:
        "The footer catalog: complete footer recipes (the closing band above it, the stage it sits on, link groups, the parts around them, the bottom row, a phone plan with its own order, accordions and tap sizes, motion, accessibility) in 8 families, studied from real footers. No args: list all. `id`: one recipe in full, with its wireframe. A family id or a niche id filters the list. decide_design already picks one; use this to read the full recipe or when the user wants to switch footers (then pass `footer` to decide_design / get_design_spec).",
      inputSchema: { id: z.string().optional().describe("Recipe id (e.g. 'scene-photo-sky'), family id (e.g. 'quiet-line') or niche id (e.g. 'restaurant')") },
    },
    async ({ id }) => text(footerCatalog(id)),
  );

  server.registerTool(
    "get_visual_style",
    {
      title: "Get visual style",
      description:
        "Optional visual styles: glassmorphism, liquid glass, aurora, minimalism, neumorphism, claymorphism, neubrutalism, bento grid, skeuomorphism, flat, Material 3. Researched from real sites; recipes use the primary/secondary/neutral shade variables. No args: list them. `id`: the full recipe, colour usage, components, accessibility and the slop version to avoid. `product` + `vibe`: suggest 0–2 that fit (none is often right). Apply a style only when the user wants it.",
      inputSchema: {
        id: z.string().optional().describe("Style id or name, e.g. 'glassmorphism', 'bento', 'neo-brutalism'"),
        product: z.string().optional(),
        vibe: z.string().optional(),
      },
    },
    async ({ id, product, vibe }) => {
      if (id) {
        const s = getStyle(id);
        if (!s) return { ...text(`No style matched "${id}".\n\n${styleCatalog()}`), isError: true };
        return text(styleDoc(s));
      }
      if (product || vibe) {
        const b = { product: product ?? "", vibe: vibe ?? "" };
        const sug = suggestStyles(b, detectNiche(product ?? "")?.id);
        const opts = sug.options.map((o) => `- **${o.style.name}** (\`${o.style.id}\`) — ${o.why.join("; ")}`);
        return text(`# Style suggestions\n${sug.noneFirst || !opts.length ? "- **None** (recommended: this brand reads best without an effect)\n" : ""}${opts.join("\n")}${!sug.noneFirst && opts.length ? "\n- **None**" : ""}\n\nAsk the user; apply one only if they want it.`);
      }
      return text(styleCatalog());
    },
  );

  server.registerTool(
    "get_color_palette",
    {
      title: "Get colour palette",
      description:
        "Build a primary + secondary + neutral shade system (50–950 per scale, derived from one source variable each, so changing --primary re-themes everything) plus light/dark semantic tokens, all text pairs WCAG-checked, from a brand colour or a mood. Neutrals are tinted to the accent so it doesn't look like a template. Call with no args to list the 22 colour moods.",
      inputSchema: {
        product: z.string().optional(),
        vibe: z.string().optional(),
        brand: z.string().optional().describe("Brand hex colours, e.g. '#1F6F4A #F2C14E'"),
        mood: z.string().optional().describe("Mood id to force, e.g. 'espresso-crema'"),
        directionId: z.string().optional().describe("Direction id, if one was chosen — gives the same answer get_design_spec gives for that direction"),
        variant: z.number().int().min(0).optional(),
      },
    },
    async ({ product, vibe, brand, mood, directionId, variant }) => {
      if (!product && !vibe && !brand && !mood) return text(`# Colour moods\n${MOODS.map((m) => `- \`${m.id}\` — ${m.name} (${m.strategy}): ${m.personality.join(", ")}`).join("\n")}`);
      const brief = BriefSchema.parse({ product: product ?? "", vibe: vibe ?? "", brand });
      if (mood) {
        const forced = MOODS.find((x) => x.id === mood);
        if (!forced) return { ...text(`Unknown mood "${mood}". Valid: ${MOODS.map((x) => x.id).join(", ")}`), isError: true };
        return text(paletteReport(buildPalette(forced, brandHexes(brief)), product ? detectNiche(product) : undefined));
      }
      const dna = brief.product ? focusedDNA(brief, directionId ? getDirection(directionId) : undefined, variant ?? 0) : composeDNA(brief, directionId ? getDirection(directionId) : undefined, variant ?? 0);
      return text(paletteReport(dna.color, dna.niche, dna.colorSystem));
    },
  );

  server.registerTool(
    "get_layout_patterns",
    {
      title: "Get layout patterns",
      description:
        "Get distinctive section patterns (with ASCII wireframes) instead of the generic AI layout. Either compose a whole page for a product (one non-generic pattern per section), or list every pattern for one section type, e.g. 'hero', 'product-grid', 'pricing', 'work-index'.",
      inputSchema: {
        product: z.string().optional().describe("Compose a page for this product/niche"),
        vibe: z.string().optional(),
        section: z.string().optional().describe("List all patterns for this section type instead"),
        directionId: z.string().optional().describe("Direction id, if one was chosen — gives the same answer get_design_spec gives for that direction"),
        variant: z.number().int().min(0).optional(),
      },
    },
    async ({ product, vibe, section, directionId, variant }) => {
      const lay = library().layout;
      if (section) {
        const ps = Object.hasOwn(lay.sections, section) ? lay.sections[section] : undefined;
        if (!ps) return { ...text(`Unknown section "${section}". Valid: ${Object.keys(lay.sections).join(", ")}`), isError: true };
        return text(layoutReport({ sections: ps.map((p) => ({ slot: section, pattern: p })) }, undefined, true));
      }
      if (!product) return text(`Section types: ${Object.entries(lay.sections).map(([k, v]) => `${k} (${v.length})`).join(", ")}\nPass product to compose a page, or section to list patterns.`);
      const brief = BriefSchema.parse({ product, vibe: vibe ?? "" });
      const dna = composeDNA(brief, directionId ? getDirection(directionId) : undefined, variant ?? 0);
      return text(layoutReport(dna.layout, dna.niche));
    },
  );

  server.registerTool(
    "get_motion_recipes",
    {
      title: "Get motion recipes",
      description:
        "Get copy-paste animation recipes (vanilla CSS/JS, reduced-motion safe), including the signature moments (layered-rise, pinned-image-sequence, counter-columns, scrubbed-statement, hover-preview-index, zoom-through-hero, stacked-sticky-sections, horizontal-rail). Call with no ids to list all, or with ids for the code (and the motion never-do list the spec names).",
      inputSchema: { ids: z.array(z.string()).optional().describe("Recipe ids, e.g. ['line-reveal-headline','marquee']") },
    },
    async ({ ids }) => {
      if (!ids?.length) return text(motionCatalog());
      return text(motionRecipesDoc(ids));
    },
  );

  server.registerTool(
    "audit_ui",
    {
      title: "Lint UI for AI slop",
      description:
        "Run on the UI code you just wrote (HTML/JSX/CSS/Vue/Svelte). Detects AI-slop patterns (purple gradients, generic fonts, template layouts, buzzword copy, emoji icons), missing reduced-motion and basic a11y issues. It is a lint for known patterns, not a quality score: fix every error and warning, but a clean result does not mean the page looks designed.",
      inputSchema: {
        code: z.string().describe("The full UI code (concatenate files if several)"),
        directionId: z.string().optional().describe("The direction used, to check tokens were applied"),
        fonts: z.array(z.string()).optional().describe("The font families the spec chose, to check they were applied"),
        brief: z.string().optional().describe("The user's request plus the client's answers (everything they told you). Counts, ratings, prices, percentages, 'since' years and phone numbers on the page that aren't in it are flagged as invented"),
      },
    },
    async ({ code, directionId, fonts, brief }) => text(formatAudit(audit(code, directionId, fonts, brief))),
  );

  server.registerPrompt(
    "design",
    {
      title: "Design a UI with TasteKit",
      description: "Start a TasteKit design session: interview → direction → spec → build → audit.",
      argsSchema: { request: z.string().describe("What you want to build") },
    },
    ({ request }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I want to build: ${request}\n\nUse TasteKit. Call start_design_brief first and interview me before writing any code. Then recommend directions, let me choose, build from get_design_spec, and run audit_ui before showing me the result.`,
          },
        },
      ],
    }),
  );

  return server;
}
