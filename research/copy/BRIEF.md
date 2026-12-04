# TasteKit copy research — structure, not buzzwords

**Question.** TasteKit already bans buzzwords and gives each niche a voice, yet generated pages still read as AI-written. What in the *structure* of the copy gives them away, and what do well-written real sites do instead?

**Short answer.** Our six generated pages are no longer generic. They are *more* specific than real sites (body specificity median 0.43 vs 0.38) and use no buzzwords or exclamation marks. The giveaway is rhythm and shape: section headlines are half as long (median 2 words vs 4), symmetrical fragment pairs and stacks repeat, sections open with insider asides ("Before you pack"), the audience is described as "people who…", and sentences end on a ", not X" antithesis. If a linter counts how many distinct structural tells fire on a page, a threshold of 3 or more flags 4 of 6 AI pages and 1 of 43 real pages.

## Files
| File | What it holds |
|---|---|
| `real-sites.json` | 43 real homepages across 17 niches, plus 1 control: hero, 3–5 section headlines, CTAs, nav, body metrics, notes and tell hits for each. Also aggregate stats and the excluded sites. |
| `ai-sample.json` | The same measurements for bachat, goofyjin, kaarvan, khaka, ringsix and safar. |
| `tells.json` | 31 detectors: 23 at item level and 8 at page level. Each has its regex or heuristic, hits on real vs AI pages, the false-positive rate on real pages, a separation score, a verdict, the fix, and a composite linter. |
| `patterns.json` | 23 teachable patterns. Each has the niches it fits, 2+ sites it was seen on (evidence of 12 words or fewer, checked against the page source), and a fill-in template. |

## Method
1. **Fetch.** On 2026-12-04, each homepage was fetched once with `curl` (one request per site, 1 s apart, browser UA). Sites that returned 403 were skipped (Aesop, Ace & Tate, Catbird). Client-rendered pages with no copy in the source were excluded rather than guessed (Oatly, HAY, Teenage Engineering, Everlane, Taylor Stitch and others; see the table below).
2. **Extract.** A stdlib `html.parser` script pulled the text of `h1/h2/h3/p/a/button/li` out of the page source. It dropped `script/style/svg/noscript` and tagged whether each item sat in `nav/header` or `footer`. Nothing was rendered, so all text comes from the source.
3. **Curate.** For each page I recorded the hero (the first visible h1, or the first headline when the h1 is a hidden logo; seasonal heroes are flagged in `heroNote`), 3–5 section headlines in page order (dropping cart/search/utility headings), the primary CTAs and the top-level nav. A script then checked that every curated headline and CTA appears verbatim in the source: 0 misses. Quotes are cut to 12 words.
4. **Measure (scripted, same code for both sets).**
   - *Headline:* words, segments (split on `.?!;` or a line break), form, end punctuation, question, number, proper noun, brand name. Form is one of: label (3 words or fewer, no end punctuation), fragment, fragment-stack (2 or more segments of 4 words or fewer), sentence (contains a verb or pronoun from a lexicon), or phrase.
   - *Body:* only `<p>` sentences outside nav and footer. Legal, cookie and cart strings and duplicates are dropped, capped at 80 sentences. Measured: mean words, stdev, CV, share of sentences with 6 words or fewer and with 20 or more, and specificity. A sentence counts as specific if it has a digit, currency, %, a time or day word, a material or ingredient word, or a mid-sentence capitalised proper noun other than the brand. Also measured: we/you/neither share, em dashes and exclamations.
   - *CTA:* average words and the share of generic labels (Get started, Learn more, Shop now, Explore…).
   - Pages with fewer than 10 body sentences are kept but marked `lowConfidence` and left out of the body aggregates.
5. **Tells.** Every detector ran on the curated headlines and the body sentences of all 50 pages. I report the share of real pages each one fires on (its false-positive risk), the share of AI pages, and the rate per 100 items.
6. **Limits.** There are only 6 AI pages, so one page is 17 percentage points and separations are directional. Proper-noun detection does not work on Title Case or ALL CAPS headlines. Real e-commerce homepages in December are dominated by seasonal promos, which inflates their share of short headlines.

## Headline numbers: real vs AI
| Metric | Real (43 pages, 238 heads) | AI (6 pages, 44 heads) |
|---|---|---|
| Section headline words, median | **4** (mean 4.7) | **2** (mean 2.9) |
| Hero words, median | 5 | 4 |
| Headlines of 3 words or fewer | 40% | 61% |
| Headlines that are full sentences | 39% | 23% |
| Fragment-stack headlines ("Name it. Watch it fill.") | 3% | 11% |
| Headlines naming the brand | 12% | 0% |
| Headlines with a number | 13% | 9% |
| Headline word-count stdev per page, median | 1.74 | 1.30 |
| Body sentence length, median of page means | 10.6 words | 9.6 words |
| Sentences of 20+ words, median share | **11%** | **6.5%** |
| Sentence-length CV, median | 0.58 | 0.61 (no difference) |
| Body sentences with a concrete specific, median | 0.38 | 0.43 (AI is *more* specific) |
| "you/your" sentences, median share | 26% | 28% (no difference) |
| Exclamations per 100 sentences | 2.5 | 0 |
| Em dashes per 100 visible words, median | 0.09 | **0.26** |
| CTA length, mean words | 2.7 | 3.7 |
| Generic CTA labels | 16% | 0% |

## The 10 most useful findings
1. **Short section headlines are the biggest measurable gap.** Real section heads have a median of 4 words; ours have 2. 61% of our headlines are 3 words or fewer, against 40% on real sites, and real sites reach 40% mainly through shop labels like "Best Sellers". On brand and service pages, real heads are full sentences 39% of the time. *Rule:* on service, fintech and SaaS pages, at least half the section heads should be complete statements of 5–11 words, with labels kept for utility sections.
2. **Symmetry is the signature.** Mirrored pairs ("Serious beans, goofy people.", "Save the change. Keep the plan.") fire on 3 of 6 AI pages and 5 of 43 real pages (12%). Fragment stacks fire on 3 of 6 vs 6 of 43 (14%). When real brands use the shape, it is once per page and one half carries a fact (Kotn: "25 schools built. 5,127 farms supported.").
3. **Insider-aside section heads are AI-only.** "Before you pack", "Before you order", "Two ways in", "Pick your pace", "First time?" fire on 3 of 6 AI pages and 0 of 43 real pages. Real sites use the label the visitor scans for, or a literal long version ("What to Expect in Your First Workout", Barry's).
4. **"People who…" audience framing is the strongest single tell:** 4 of 6 AI pages vs 3 of 43 real (7% false positives). Real sites name the audience ("For relocators") or let visitors pick ("I'm a learner / I'm a parent or teacher").
5. **", not X" antithesis is a default ending in our copy.** It shows up in 3.1% of AI headlines and sentences vs 0.5% of real ones (about 6x), and on 3 of 6 AI pages vs 5 of 43 real. Real brands spend it once, as a slogan (Monzo's hero, Resend's "Reach humans, not spam folders").
6. **The classic tells are already gone, and linting them would flag good sites.** Hype words fire on 19 of 43 real pages and 0 AI pages. Exclamations: 15 of 43 vs 0. "From X to Y": 10 of 43 vs 0. Triads: 14 of 43 vs 1 of 6. Generic CTAs: 7 of 43 vs 0. Keep the generation bans, but do not use these as AI detectors.
7. **Specificity is not the problem any more.** Our body copy names Gulberg, Rs amounts, 55-minute classes and 1,000 m altitude limits. Specificity is 0.43 vs 0.38 on real sites, and CTAs are longer and more specific (3.7 vs 2.7 words, 0% generic). The fix is not "add numbers". It is to stop wrapping the numbers in slogan-shaped headlines.
8. **We avoid long sentences.** Real body copy keeps a median of 11% of sentences at 20 words or more, such as a history paragraph or a sourcing paragraph that lists farms and places. Ours keeps 6.5%. Overall length variance (CV) is the same, so the missing piece is the long, list-carrying sentence, not variety in general.
9. **Real headlines name things; ours describe moods.** 12% of real headlines contain the brand and many contain product, farm or version names ("Introducing Claude Opus 5.5", "NANO CHALLA", "Finca Don Carlos"). None of our 44 headlines names the brand, and product names are rare (kaarvan's "Rohi Kurta" is the exception).
10. **One joke per page, and AI-only quip forms.** Real sites spend wit once, then switch to facts (Stumptown, sweetgreen, Mejuri). Ours puts a quip in nearly every block. Three forms never appear on real pages: the self-aware closer ("Okay, that's enough scrolling."), the future-self aphorism ("Your future self will notice.") and the comic third item ("your laptop, your best friend, or your worst opinions"). Em dashes are about 3x denser in our visible text (0.26 vs 0.09 per 100 words), mostly in titles and labels.

**Composite linter.** Count the distinct tells from `tells.json → compositeLinter.tellsUsed` that fire on a page. Scores: bachat 8, ringsix 8, goofyjin 5, safar 3, kaarvan 1, khaka 0. Among real pages the highest is Parachute at 3 (seasonal slogan heads); Wise, Strava and Kotn score 2; everything else scores 0–1. A threshold of 3 or more gives 4 of 6 AI pages and 1 of 43 real pages (2% false positives). Khaka and kaarvan pass and are the house examples to copy: long, factual body sentences, literal heads and named products.

## Best-separating tells
| Tell | Real pages hit (false positives) | AI pages hit | Verdict |
|---|---|---|---|
| for-people-who | 3/43 (7%) | 4/6 | strong |
| before-you-heading (insider aside) | 0/43 (0%) | 3/6 | strong |
| short-fragment-with-full-stop | 3/43 (7%) | 3/6 | strong |
| mirrored-pair-headline | 5/43 (12%) | 3/6 | useful |
| not-x-antithesis | 5/43 (12%) | 3/6 | useful |
| fragment-stack-headline | 6/43 (14%) | 3/6 | useful |
| mostly-short-headlines (page) | 14/43 (33%) | 4/6 | useful on non-shop pages only |
| em-dash density ≥0.25/100 words | 10/43 (23%) | 3/6 | useful |
| two-word-comma ("Questions, answered"), cute closer, future-self, your-X-your-Y-your-Z | 0/43 each | 1/6 each | AI-only, rare |
Inverse (more common on real sites, so do not lint): hype adjectives, exclamations, from-X-to-Y, triads, generic CTAs, adjective stacks.

## Most teachable patterns (see `patterns.json`)
- **hero-category-plus-audience**: "Email for developers", "The current account for home and abroad".
- **section-head-full-sentence** for argument sections, and **section-head-plain-label** for utility sections.
- **stat-headline-with-unit-and-time**: "Businesses on Stripe generated $1.9T in 2025."
- **cta-names-object-and-amount**: "Give $60 monthly", "Add to Cart — $120", "Book your first class".
- **cta-self-identify / nav-in-customer-units**: age bands, cities and materials as nav; "I'm a learner".
- **tasting-notes-not-adjectives**: three or four flavour or ingredient nouns, plus the origin.
- **named-testimonial-with-context**: full name, role, company, and a number.
- **one-joke-then-facts** and **let-sentences-run-long**, which answer findings 8 and 10 directly.

## Verification table
Every site in the table was fetched on 2026-12-04. "Used" means its copy was measured. Body counts marked (low) are under 10 sentences and are left out of the body aggregates.

| Site | Niche | Fetch | Used | Body sentences | Note |
|---|---|---|---|---|---|
| Basecamp | saas | 200 | yes | 36 |  |
| Linear | saas | 200 | yes | 24 |  |
| Mailchimp | saas | 200 | yes | 21 |  |
| Ghost | saas | 200 | yes | 43 |  |
| Plausible | saas | 200 | yes | 25 |  |
| Gumroad | saas | 200 | yes | 32 |  |
| Stripe | developer-tool | 200 | yes | 39 |  |
| Vercel | developer-tool | 200 | yes | 3 (low) |  |
| Supabase | developer-tool | 200 | yes | 30 |  |
| Resend | developer-tool | 200 | yes | 37 |  |
| PostHog | developer-tool | 200 | yes | 54 |  |
| Monzo | fintech | 200 | yes | 68 |  |
| Mercury | fintech | 200 | yes | 28 |  |
| Wise | fintech | 200 | yes | 24 |  |
| Counter Culture Coffee | coffee-cafe | 200 | yes | 11 | no text hero; first h1 is a product-grid label |
| Workshop Coffee | coffee-cafe | 200 | yes | 13 | seasonal banner h2 (no h1) |
| Monmouth Coffee | coffee-cafe | 200 | yes | 21 | no h1; page opens on a news block |
| Onyx Coffee Lab | coffee-cafe | 200 | yes | 80 | no h1; first h2 |
| Stumptown Coffee | coffee-cafe | 200 | yes | 43 | no h1; first h2 |
| Dishoom | restaurant | 200 | yes | 47 |  |
| Tartine Bakery | restaurant | 200 | yes | 27 |  |
| sweetgreen | restaurant | 200 | yes | 21 | hero is a styled <p>, no h1 |
| Patagonia | fashion-ecommerce | 200 | yes | 19 | seasonal |
| Kotn | fashion-ecommerce | 200 | yes | 19 | no h1; first section h2 |
| Tatcha | beauty-skincare | 200 | yes | 39 | seasonal |
| Brightland | beauty-skincare | 200 | yes | 80 | first h1 is the logo; second h1 used |
| Floyd | furniture-home | 200 | yes | 33 | h1 is the brand; the real hero line is an h2 |
| Burrow | furniture-home | 200 | yes | 22 |  |
| Parachute | furniture-home | 200 | yes | 1 (low) | seasonal |
| Schoolhouse | furniture-home | 200 | yes | 7 (low) | h1 is visually hidden 'Schoolhouse homepage' |
| Lovevery | kids-toys | 200 | yes | 5 (low) |  |
| GRIMM'S | kids-toys | 200 | yes | 3 (low) |  |
| GiveDirectly | nonprofit | 200 | yes | 14 |  |
| charity: water | nonprofit | 200 | yes | 21 | seasonal |
| AutoCamp | hotel-travel | 200 | yes | 44 |  |
| Intrepid Travel | hotel-travel | 200 | yes | 12 |  |
| Brilliant | edtech | 200 | yes | 50 |  |
| Anthropic | ai-product | 200 | yes | 5 (low) |  |
| Parsley Health | health-clinic | 200 | yes | 48 |  |
| Strava | fitness-gym | 200 | yes | 17 |  |
| Barry's | fitness-gym | 200 | yes | 9 (low) |  |
| Mejuri | jewelry | 200 | yes | 31 | seasonal promo |
| Joy | wedding | 200 | yes | 21 |  |
| beyond tellerrand | event-conference | 200 | control | 20 | generic-copy control |
| Aesop | - | 403 | no | - | HTTP 403 to automated fetch - skipped |
| Ace & Tate | - | 403 | no | - | HTTP 403 to automated fetch - skipped |
| Catbird | - | 403 | no | - | HTTP 403 - skipped |
| Oatly | - | 200 | no | - | client-rendered; source holds only the h1 'the Original Oat Drink Company' - too little copy to measure |
| HAY | - | 200 | no | - | client-rendered; no headings in source |
| Teenage Engineering | - | 200 | no | - | client-rendered; no headings in source |
| Everlane | - | 200 | no | - | source has nav + 3 sentences only |
| Taylor Stitch | - | 200 | no | - | source is menus and account forms only |
| Cuyana | - | 200 | no | - | source mostly cart/gift-wrap UI |
| Glossier | - | 200 | no | - | source mostly promo banners |
| Vitruvi | - | 200 | no | - | source mostly sale banners |
| Maiden Home | - | 200 | no | - | source mostly cart/region UI |
| The Hoxton | - | 200 | no | - | source mostly booking-form strings |

## Sources
Each URL is listed in `real-sites.json` (`sites[].url`, `control`, `excluded`) and in `patterns.json` (`seenOn[].url`). The AI sample comes from `<name>/index.html` in this worktree.
