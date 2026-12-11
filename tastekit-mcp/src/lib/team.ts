// Picks the page's team section (about, meet the team, our doctors, the partners, the kitchen, our story) from the
// team catalog: a full recipe (what carries the people, how each person is shown, what it needs from the client, a
// phone plan), plus two alternatives from other families. It reads who is behind the business (one founder, two
// partners, a family, a small crew, credentialed professionals, a big staff), whether real photos of them exist,
// and the niche; it never offers a recipe built on faces when the brief has no photos.

import { TEAM_FAMILIES, TEAM_HONESTY_RULES, TEAM_PHONE_LAYOUTS, TEAM_PHONE_RULES, TEAM_RECIPES, getTeam, teamFamilyOf, type TeamNeed, type TeamRecipe } from "../data/team.js";
import { type Brief } from "./brief-utils.js";
import type { SectionPattern } from "./library.js";
import { pickWeighted } from "./seed.js";
import { groupFit, vibeGroups } from "./taste.js";

export type TeamWho = "solo" | "duo" | "small" | "large" | "unknown";

export interface TeamDNA {
  recipe: TeamRecipe;
  /** true when the brief named this recipe or its family */
  asked: boolean;
  why: string[];
  alternatives: TeamRecipe[];
  /** the brief says real photos of the people exist */
  photos: boolean;
  /** who is behind the business, as far as the brief says */
  who: TeamWho;
}

const lc = (xs: string[]) => xs.map((x) => x.toLowerCase());

/** Words that say the brief wants a team or about section. */
export const TEAM_ASK = /\b(?:meet the (?:team|doctors?|dentists?|lawyers?|partners?|chefs?|trainers?|coaches|founders?|makers?|speakers?)|our (?:team|people|doctors?|dentists?|lawyers?|partners|chefs?|trainers|coaches|founders?|story|staff|specialists|consultants|agents|speakers)|about us|about (?:the|our) (?:team|founders?|studio|firm|clinic)|who we are|team (?:section|page|photo)|founder'?s? (?:letter|note|story)|the (?:people|team) behind|advisors|investors|backed by|we'?re hiring|careers|join (?:us|the team)|open roles|line-?up|speakers)\b/i;
/** Brief content that only a team section carries: named people with roles or credentials, a family business, a chef. */
export const TEAM_SIGNAL = /\b(?:founded by|run by|started by|husband[- ]and[- ]wife|family[- ](?:run|owned|business)|(?:second|third|fourth) generation|generations|pmdc|fcps|mbbs|advocate (?:high|supreme) court|bar council|certified (?:trainers?|coaches)|our (?:head )?chef)\b/i;
/** A named doctor or chef in the brief ("Dr Ayesha Malik", "Chef Usman"). Case matters: the name is capitalised. */
export const TEAM_NAMED = /\b(?:Dr\.?|Chef)\s+[A-Z][a-z]+/;
/** The brief says no team section. */
export const TEAM_NO = /\b(?:no (?:team|about) (?:section|page)|without (?:a |the )?team (?:section|page)|skip (?:the )?team|drop (?:the )?team|no team photos? and no names)\b/i;

const PHOTO_WORDS = /\b(?:photos? of (?:the |our )?(?:team|staff|doctors?|people|founders?|chefs?|trainers?|partners|us)|team photos?|group photo|headshots?|portraits?|photoshoot|photo ?shoot|we have photos|real photos|staff photos)\b/i;
const NO_PHOTO_WORDS = /\b(?:no (?:team |staff |real )?(?:photos?|headshots?|portraits?|pictures)|without (?:photos?|headshots?|faces)|don'?t have (?:any )?(?:photos?|headshots?)|not comfortable (?:with|showing) (?:photos?|faces)|faceless)\b/i;
const GROUP_WORDS = /\b(?:group photo|team photo|photo of (?:all of )?us|all of us together|the whole team)\b/i;
const CANDID_WORDS = /\b(?:behind the scenes|candids?|at work|in the kitchen|in the workshop|workshop photos|bts|on site|in action|action (?:photos|shots))\b/i;
const ILLUSTRATION_WORDS = /\b(?:illustrat\w*|drawn portraits?|drawings? of (?:us|the team)|caricatures?|line portraits?)\b/i;
const CRED_WORDS = /\b(?:pmdc|fcps|mbbs|bds|mds|mrcp\w*|frcs|board[- ]certified|registered|licen[cs]ed|advocate|barrister|bar council|enrolled|llb|llm|acca|cfa|chartered|riba|pec|certified|certifications?|qualified|qualifications|credentials|nasm|reps|ace|ryt)\b/i;
const SPECIALITY_WORDS = /\b(?:speciali[sz]\w*|orthodont\w*|endodont\w*|cardiolog\w*|paediatric\w*|pediatric\w*|dermatolog\w*|practice areas?|family law|corporate law|criminal|tax law|strength|mobility|yoga|boxing|pilates|residential|commercial)\b/i;
const BOOKING_WORDS = /\b(?:book (?:with|a|an)|appointments?|consultations?|sessions?|classes|timetable|schedule|availability)\b/i;
const FOUNDER_WORDS = /\b(?:founders?|founded by|started by|i started|i run|i'?m a|one[- ](?:woman|man|person)|solo|owner[- ]run|run by (?:me|one)|my (?:studio|shop|practice|clinic|kitchen|bakery|brand))\b/i;
const DUO_WORDS = /\b(?:duo|two of us|husband[- ]and[- ]wife|wife[- ]and[- ]husband|couple|co-?founders?|two (?:partners|founders|architects|photographers|sisters|brothers)|[A-Z][a-z]+ (?:&|and) [A-Z][a-z]+(?:'s)? (?:studio|photography|architects))\b/;
const FAMILY_WORDS = /\b(?:family[- ](?:run|owned|business)|generations?|since (?:18|19|20)\d\d|founded in (?:18|19|20)\d\d|established (?:in )?(?:18|19|20)\d\d|est\.? (?:18|19|20)\d\d|our history|heritage|grandfather|grandmother|father'?s|legacy)\b/i;
const VALUES_WORDS = /\b(?:values|principles|we believe|beliefs|manifesto|ethos|how we work|our approach)\b/i;
const BACKER_WORDS = /\b(?:investors?|backed by|advisors?|advisory board|angels?|seed round|series [ab]|funded by|y ?combinator|accelerator)\b/i;
const HIRING_WORDS = /\b(?:hiring|careers|open roles|open positions|join (?:us|the team)|we'?re growing|vacanc\w*|jobs)\b/i;
const MANY_WORDS = /\b(?:directory|find a (?:doctor|lawyer|agent|specialist)|hospitals?|branches|offices in|across \d+ (?:cities|offices|branches))\b/i;
const CHEF_WORDS = /\b(?:chefs?|kitchen|cooks?|pastry|baker|tandoor|nihari|menu)\b/i;
const TRAINER_WORDS = /\b(?:trainers?|coaches|instructors?|pt sessions?|personal training)\b/i;
const SPEAKER_WORDS = /\b(?:speakers?|line-?up|headliners?|talks?|panel(?:ists)?|keynotes?|artists? (?:playing|performing))\b/i;
const BOARD_WORDS = /\b(?:board of (?:trustees|directors)|trustees|governance|board members|annual report)\b/i;
const DARK_WORDS = /\b(?:dark|night|moody|black)\b/i;

/** How many people the brief says there are ("a team of 14", "40 staff", "6 doctors"), if it says. */
export function teamSize(text: string): number | undefined {
  const m = text.match(/\b(\d{1,3})\s*(?:people|staff|employees|doctors|dentists|lawyers|partners|chefs|trainers|coaches|instructors|consultants|agents|architects|designers|engineers|specialists|members of staff|team members|person team|-person team)\b/i) ?? text.match(/\bteam of (\d{1,3})\b/i);
  return m ? +m[1] : undefined;
}

/** Words in the brief that point straight at one recipe. */
const HINTS: Record<string, RegExp> = {
  "portrait-grid-sheet": /\b(?:team grid|grid of (?:the )?team|headshots? of everyone)\b/i,
  "offset-portrait-wall": /\b(?:black and white portraits|portrait wall|editorial portraits)\b/i,
  "hover-name-list": /\b(?:list of names|name list|names? as a list)\b/i,
  "spotlight-slider": /\b(?:one at a time|spotlight|slider of (?:doctors|partners|people))\b/i,
  "speaker-lineup": SPEAKER_WORDS,
  "clinician-cards": /\b(?:dr\.?\s+[a-z]+|doctors?|dentists?|dermatologists?|physio\w*|pmdc|fcps|mbbs|bds)\b/i,
  "partner-profiles": /\b(?:partners?|advocates?|lawyers?|barristers?|attorneys?|bar council|enrolled)\b/i,
  "specialist-directory": MANY_WORDS,
  "care-team-by-role": /\b(?:care team|hygienists?|nurses?|front desk|receptionists?|by role)\b/i,
  "founder-letter": /\b(?:founder'?s? (?:letter|note)|letter from|note from|in (?:my|her|his) own words|i started)\b/i,
  "small-team-photo": GROUP_WORDS,
  "duo-portrait-note": DUO_WORDS,
  "kitchen-story": /\b(?:chef\s+[a-z]+|our chef|head chef|the kitchen)\b/i,
  "work-collage": CANDID_WORDS,
  "trainer-cards": TRAINER_WORDS,
  "company-timeline": FAMILY_WORDS,
  "values-and-team": VALUES_WORDS,
  "credits-roster": /\b(?:credits|roster|collaborators)\b/i,
  "initials-monograms": /\b(?:initials|monograms?|avatars?)\b/i,
  "drawn-portraits": ILLUSTRATION_WORDS,
  "backers-row": BACKER_WORDS,
  "board-directory": BOARD_WORDS,
  "careers-teaser": HIRING_WORDS,
};

/** The team recipe the brief asks for by id, family id or name ("team: credits roster", "credits-roster"). */
export function askedTeam(text: string): TeamRecipe | undefined {
  const t = text.toLowerCase();
  const byId = TEAM_RECIPES.find((r) => t.includes(r.id));
  if (byId) return byId;
  const byName = TEAM_RECIPES.find((r) => t.includes(r.name.toLowerCase()));
  if (byName) return byName;
  const fam = TEAM_FAMILIES.find((f) => new RegExp(`\\b${f.id}\\b`).test(t) || t.includes(f.name.toLowerCase()));
  return fam ? TEAM_RECIPES.find((r) => r.family === fam.id) : undefined;
}

export interface TeamContext {
  nicheId?: string;
  vibe?: string;
  directionWords?: string[];
  /** what the brand can honestly supply */
  has: Partial<Record<TeamNeed, boolean>>;
  /** needs the brief states in its own words (the rest are only implied by the niche, and count for less) */
  said?: Partial<Record<TeamNeed, boolean>>;
  /** real photos of the people exist */
  photos: boolean;
  who: TeamWho;
  size?: number;
  dark?: boolean;
  /** the brief's own words, for recipe hints */
  text?: string;
}

/** How much each need is worth when present and costs when missing (a faces recipe with no photos is far worse than a missing bio). */
const NEED_COST: Record<TeamNeed, [number, number]> = {
  people: [0, 0],
  photos: [1.5, -10],
  groupPhoto: [4, -10],
  candids: [3, -10],
  credentials: [3, -5],
  specialities: [1.5, -2.5],
  bios: [0.5, -1.5],
  founder: [4, -6],
  story: [3.5, -6],
  values: [3, -4],
  booking: [2, -3],
  backers: [6, -12],
  hiring: [6, -12],
  many: [3, -6],
  illustrations: [6, -12],
};
const NEED_WHY: Partial<Record<TeamNeed, string>> = {
  photos: "there are real portraits of the people",
  groupPhoto: "there's a photo of the whole team together",
  candids: "there are photos of the team at work",
  credentials: "the credentials are the reason to trust them",
  specialities: "visitors choose by speciality",
  founder: "one founder is the face of it",
  story: "the years and the family are the story",
  values: "the beliefs come first, then the people",
  booking: "visitors book a specific person",
  backers: "real backers lend weight",
  hiring: "there are open roles",
  many: "there are enough people to need a way to find one",
  illustrations: "there are drawn portraits in one hand",
};

/** Niches whose people are licensed, so credentials are expected (the client still has to supply the real ones). */
const CREDENTIAL_NICHES = new Set(["health-clinic", "law-consulting", "beauty-skincare", "fitness-gym", "edtech", "fintech"]);
const SPECIALITY_NICHES = new Set(["health-clinic", "law-consulting", "fitness-gym", "real-estate", "beauty-skincare"]);
const BOOKING_NICHES = new Set(["health-clinic", "fitness-gym", "beauty-skincare"]);
const SOLO_NICHES = new Set(["designer-portfolio", "photographer-portfolio"]);
/** Niches where the person behind it usually is the brand (a wedding photographer, a designer). */
const FOUNDER_NICHES = new Set([...SOLO_NICHES, "wedding"]);
const VALUES_NICHES = new Set(["creative-agency", "architecture-studio", "nonprofit"]);
/** Recipes made for one kind of person: only when the brief or the niche has that person. */
const ONLY_WHEN: Record<string, { words: RegExp; niches: string[] }> = {
  "speaker-lineup": { words: SPEAKER_WORDS, niches: ["event-conference", "music-artist"] },
  "kitchen-story": { words: CHEF_WORDS, niches: ["restaurant", "coffee-cafe", "hotel-travel"] },
  "trainer-cards": { words: TRAINER_WORDS, niches: ["fitness-gym"] },
  "clinician-cards": { words: /\b(?:doctors?|dentists?|dermatologists?|physio\w*|clinicians?|consultants?|dr\.?\s+[a-z]+|pmdc)\b/i, niches: ["health-clinic", "beauty-skincare"] },
  "partner-profiles": { words: /\b(?:partners?|advocates?|lawyers?|barristers?|attorneys?|solicitors?)\b/i, niches: ["law-consulting"] },
  "board-directory": { words: BOARD_WORDS, niches: ["nonprofit"] },
};

export function scoreTeam(p: TeamRecipe, o: TeamContext): { score: number; why: string[] } {
  const why: string[] = [];
  let s = 0;
  if (o.nicheId) {
    if (p.bestFor.includes(o.nicheId)) { s += 4; why.push("made for this kind of business"); }
    else s -= 3;
  }
  const fit = groupFit(vibeGroups(o.vibe), lc(p.personality));
  if (fit) { s += 2 * fit; why.push(`matches the feel (${p.personality.slice(0, 3).join(", ")})`); }
  const dir = new Set(lc(o.directionWords ?? []));
  s += 0.8 * p.personality.filter((x) => dir.has(x)).length;
  for (const n of p.needs) {
    const [bonus, cost] = NEED_COST[n];
    if (o.has[n]) {
      const b = o.said && !o.said[n] ? bonus * 0.4 : bonus;
      s += b;
      if (NEED_WHY[n] && b >= 1) why.push(NEED_WHY[n]!);
    }
    else s += cost;
  }
  // No real photos: never build on faces. Recipes that work without them get a nudge and say why.
  if (!o.photos && p.photo !== "needs") { s += p.photo === "none" ? 1.5 : 1; if (p.photo === "none") why.push("works without photos of the people"); }
  // Who is behind it: one founder, two partners, a small crew or a big staff.
  if (o.size !== undefined && (o.size < p.holds[0] || o.size > p.holds[1])) s -= 4;
  if (o.who === "solo") s += p.holds[0] <= 1 ? 3 : p.holds[0] >= 4 ? -4 : 0;
  if (o.who === "duo") s += p.holds[0] <= 2 && p.holds[1] <= 6 ? 2 : p.holds[0] >= 4 ? -3 : 0;
  if (o.who === "large") s += p.holds[1] >= 20 ? 2 : p.holds[1] <= 6 ? -3 : 0;
  const only = ONLY_WHEN[p.id];
  if (only && !only.words.test(o.text ?? "") && !(o.nicheId && only.niches.includes(o.nicheId))) s -= 8;
  if (o.text && HINTS[p.id]?.test(o.text)) { s += 3; why.push("the brief points at it"); }
  if (o.dark !== undefined) s += (p.stage === "dark") === o.dark ? 0.6 : 0;
  return { score: s, why };
}

export function teamContext(b: Brief, opts: { nicheId?: string; directionWords?: string[] }): TeamContext {
  const text = [b.product, b.goal, b.content, b.references, b.pageType, b.audience, b.team].filter(Boolean).join(" ");
  const n = opts.nicheId;
  const is = (set: Set<string>) => !!n && set.has(n);
  const size = teamSize(text);
  const photos = !NO_PHOTO_WORDS.test(text) && (PHOTO_WORDS.test(text) || GROUP_WORDS.test(text) || CANDID_WORDS.test(text));
  const said: Partial<Record<TeamNeed, boolean>> = {
    people: true,
    photos,
    groupPhoto: photos && GROUP_WORDS.test(text),
    candids: photos && CANDID_WORDS.test(text),
    credentials: CRED_WORDS.test(text),
    specialities: SPECIALITY_WORDS.test(text),
    bios: /\bbios?\b|\bprofiles?\b/i.test(text),
    founder: FOUNDER_WORDS.test(text),
    story: FAMILY_WORDS.test(text),
    values: VALUES_WORDS.test(text),
    booking: BOOKING_WORDS.test(text),
    backers: BACKER_WORDS.test(text),
    hiring: HIRING_WORDS.test(text),
    many: MANY_WORDS.test(text) || (size ?? 0) >= 12,
    illustrations: ILLUSTRATION_WORDS.test(text),
  };
  const who: TeamWho = size !== undefined ? (size <= 1 ? "solo" : size === 2 ? "duo" : size >= 12 ? "large" : "small")
    : DUO_WORDS.test(text) ? "duo" : FOUNDER_WORDS.test(text) || is(SOLO_NICHES) ? "solo" : said.many ? "large" : "unknown";
  return {
    nicheId: n, vibe: b.vibe, directionWords: opts.directionWords, photos, who, size,
    has: {
      ...said,
      bios: true,
      credentials: said.credentials || is(CREDENTIAL_NICHES),
      specialities: said.specialities || is(SPECIALITY_NICHES) || TRAINER_WORDS.test(text),
      booking: said.booking || is(BOOKING_NICHES),
      founder: said.founder || is(FOUNDER_NICHES),
      values: said.values || is(VALUES_NICHES),
    },
    said,
    dark: b.theme ? DARK_WORDS.test(b.theme) : undefined,
    text,
  };
}

/** Picks the team recipe. */
export function pickTeam(opts: { brief: Brief; nicheId?: string; directionWords?: string[]; rand: () => number; exclude?: (p: TeamRecipe) => boolean }): TeamDNA {
  const b = opts.brief;
  const ctx = teamContext(b, opts);
  const scored = TEAM_RECIPES.map((p) => ({ p, ...scoreTeam(p, ctx) })).map((x) => (opts.exclude?.(x.p) ? { ...x, score: -Infinity } : x));
  const asked = b.team ? askedTeam(b.team) : undefined;
  const chosen = asked ?? pickWeighted(scored.map((x) => ({ item: x.p, score: x.score })), opts.rand, 5, 2)!;
  const ranked = scored.filter((x) => x.score > -Infinity && x.p.family !== chosen.family).sort((a, b2) => b2.score - a.score);
  const alternatives: TeamRecipe[] = [];
  for (const x of ranked) {
    if (alternatives.length >= 2) break;
    if (!alternatives.some((a) => a.family === x.p.family)) alternatives.push(x.p);
  }
  const why = asked ? ["you asked for it"] : (scored.find((x) => x.p === chosen)?.why ?? []);
  return { recipe: chosen, asked: !!asked, why: why.length ? why : ["a strong general fit"], alternatives, photos: ctx.photos, who: ctx.who };
}

/** The recipe as a layout section pattern (so the page composition and imagery plan see it). No real photos of the
 * people: the imagery plan gets none for this section, so no stock faces are sourced for it. */
export function teamAsPattern(t: TeamDNA): SectionPattern & { images: number } {
  const p = t.recipe;
  return {
    id: p.id,
    name: `${p.name} (${teamFamilyOf(p).name})`,
    description: "Built from the **Team** block below.",
    personality: p.personality,
    bestFor: p.bestFor,
    images: t.photos && p.photo !== "none" ? p.images : 0,
  };
}

const NEED_NOTE: Record<TeamNeed, string> = {
  people: "the real names and roles of the people who do the work",
  photos: "real portraits of everyone, one light",
  groupPhoto: "one real photo of the whole team",
  candids: "real photos of the team at work",
  credentials: "the real qualifications and registration numbers",
  specialities: "each person's speciality",
  bios: "a two-line bio each",
  founder: "the founder's own words and signature",
  story: "the real years and what happened in each",
  values: "the beliefs, each with proof",
  booking: "who can be booked, and when",
  backers: "backers who agreed to be named",
  hiring: "the roles open now, with city and type",
  many: "the full staff list",
  illustrations: "drawn portraits by one illustrator",
};

/** The team section rebuilt for phones. */
export function teamPhoneBlock(p: TeamRecipe): string {
  const m = p.mobile;
  return `### Team on phones (375px) — ${m.layout}
${TEAM_PHONE_LAYOUTS[m.layout]}
- **Order:** ${m.order.map((o, i) => `${i + 1}) ${o}`).join(" ")}
- **People:** ${m.people}
- **Picture:** ${m.visual}
- **Keeps:** ${m.keep.length ? m.keep.join("; ") : "everything above"}.${m.drop.length ? ` **Drops or moves:** ${m.drop.join("; ")}.` : ""}
- **Taps:** ${m.tap}
- **Tablet:** ${m.tablet}
- **Watch for:** ${m.watch}
- **Every team section on phones:** ${TEAM_PHONE_RULES.join(" ")}`;
}

/** The compact block that goes into the build spec (the full recipe, with the phone and honesty rules every team
 * section follows, is one call away). */
export function teamBlock(t: TeamDNA): string {
  const p = t.recipe;
  const m = p.mobile;
  const faces = t.photos ? "" : p.photo === "needs" ? " No photos given: get real portraits first or switch." : " No photos given: initials or words, not faces.";
  return `## Team — ${p.name} (\`${p.id}\`, ${teamFamilyOf(p).name})
${t.asked ? "You asked for it." : `Why: ${t.why.slice(0, 2).join("; ")}.`} ${p.summary}
- **Honest:** real names, roles, credentials; never stock or AI faces.${faces} **Needs:** ${p.needs.filter((n) => n !== "people").map((n) => NEED_NOTE[n]).join("; ") || NEED_NOTE.people}.
- **Phone (${m.layout}):** ${m.order.join(" → ")}.
Full recipe: \`get_team_catalog({ id: "${p.id}" })\`. Others: ${t.alternatives.map((a) => `\`${a.id}\``).join(", ")}.`;
}

/** The full recipe, for the catalog tool. */
export function teamRecipeDoc(p: TeamRecipe, alternatives: TeamRecipe[] = []): string {
  const fam = teamFamilyOf(p);
  return `## Team — ${p.name} (\`${p.id}\`)
Family: **${fam.name}**: ${fam.idea}

${p.summary}

\`\`\`
${p.wireframe}
\`\`\`

- **People carried by:** ${p.show} · **The visitor:** ${p.interaction} · **Photos:** ${p.photo === "needs" ? "needs real portraits" : p.photo === "optional" ? "with or without" : "no faces"} · **Holds:** ${p.holds[0]}–${p.holds[1]} people · **Needs:** ${p.needs.map((n) => NEED_NOTE[n]).join("; ")}
- **Layers, back to front:** ${p.layers.map((l, i) => `${i + 1}) ${l}`).join(" ")}
- **Head:** ${p.head}
- **Each person:** ${p.item}
- **Arrangement (1440px):** ${p.grid}
- **Type:** ${p.type}
- **Colour:** ${p.colour}
- **People, honestly:** ${p.people}
- **Motion:** ${p.motion}
- **Accessibility:** ${p.a11y}
- **Don't use when:** ${p.avoidWhen}

${teamPhoneBlock(p)}

- **Every team section stays honest and works for everyone:** ${TEAM_HONESTY_RULES.join(" ")}

Never four stock-photo circles with 'John Doe, CEO' and a LinkedIn icon, cards that flip on hover to hide the bio, or a 'backed by' row of names that never invested.${alternatives.length ? `\n\nOthers that fit (switch with \`team: "<id>"\`): ${alternatives.map((a) => `**${a.name}** (\`${a.id}\`, ${teamFamilyOf(a).name})`).join(" · ")}.` : ""}`;
}

export function teamCatalog(filter?: string): string {
  const one = filter ? getTeam(filter) : undefined;
  if (one) return teamRecipeDoc(one, TEAM_RECIPES.filter((p) => p.family !== one.family && p.bestFor.some((b) => one.bestFor.includes(b))).slice(0, 2));
  const fams = TEAM_FAMILIES.filter((fam) => !filter || fam.id === filter || TEAM_RECIPES.some((p) => p.family === fam.id && p.bestFor.includes(filter)));
  return `# Team catalog — ${TEAM_RECIPES.length} recipes in ${TEAM_FAMILIES.length} families
The team (about, meet the team, our doctors, the partners, the kitchen, our story) section says who is behind the business. Each recipe names what carries the people (portraits, a list, cards, one photo, a letter, a story, type, logos), how each person is shown, whether it needs real photos, what it needs from the client, and a phone plan. Pick by who is behind it (one founder, two partners, a family, a small crew, licensed professionals, a big staff) and by what exists: no real photos, no faces. Pass an id for the full recipe, a family id, or a niche id to filter. Use one with \`team: "<id>"\` in decide_design / get_design_spec.
${fams
  .map((fam) => `\n## ${fam.name} (\`${fam.id}\`)\n${fam.idea}\n${TEAM_RECIPES.filter((p) => p.family === fam.id && (!filter || filter === fam.id || p.bestFor.includes(filter)))
    .map((p) => `- **${p.name}** (\`${p.id}\`) — ${p.summary} _People:_ ${p.show}. _Photos:_ ${p.photo}. _Needs:_ ${p.needs.join(", ")}. _Phone:_ ${p.mobile.layout}. _Best for:_ ${p.bestFor.join(", ")}.`)
    .join("\n")}`)
  .join("\n")}

## Real people, honestly shown
${TEAM_HONESTY_RULES.map((r) => `- ${r}`).join("\n")}`;
}
