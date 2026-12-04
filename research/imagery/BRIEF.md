# Imagery research: image budgets, hot-linking, graphic motifs

Date: 2026-12-04. Files in this folder:

- `budgets.json`: 46 homepages across 21 niches, with per-site image counts and summaries for each niche group.
- `sources.json`: photo sources that can be hot-linked without an API key, tested by fetching real URLs, plus the sourcing procedure the AI should follow.
- `motifs.json`: 28 graphic motifs that give a brand its identity without photos. 20 of them are verified on at least one live site.

## Method

**Budgets.** I fetched each homepage once with curl. A Python parser walked `<main>` (or `<body>` when there was no `<main>`) and skipped nav, header, footer, menus, drawers, modals and noscript. It counted `<img>`, `<video>`, inline `background-image` and `data-bg`. Responsive variants of the same file were counted once, including Next.js `/_next/image?url=` copies. These were excluded:

- SVG files
- anything whose file name, alt text or class matched logo, icon, avatar, badge, payment or press
- images narrower or shorter than 90px

Counts are split two ways. **Editorial images** set the mood or tell a story. **Product or index tiles** are images inside product grids, project lists or location lists. Sections are the top-level blocks of `<main>` or the `<section>` elements. Hero types come from the first block, plus 8 browser screenshots. Counts are accurate to about ±2. Pages that load their images in the browser are marked `verified: "partial"`.

**Sources.** I fetched the CDN URLs with curl and checked the HTTP status, content-type and size. For cropped URLs I also read the real pixel size from the file header. Search pages were tried two ways, with curl and with WebFetch, because WebFetch is what the building AI has. Licence summaries come from each site's own licence page.

**Motifs.** I grepped the 45 homepages above and 30 more brand and tool sites for CSS and SVG signs: feTurbulence, repeating gradients, radial-gradient dots, marquee, textPath, clip-path, mask, grayscale and similar. I also looked at 9 screenshots (Stumptown, Oatly, Gumroad, Tailwind, Counter Culture, PostHog, Dishoom, Tandem, BIG). Each `seenOn` entry is marked `verified: true` (quoted from source or seen in a screenshot), `partial`, or `false` (included for completeness, not seen this session).

## Verification table

| Item | Result |
|---|---|
| Homepages fetched | 52 attempted; 46 recorded (43 fully verified, 3 partial). Skipped: Catbird (403), charity: water (JS shell), Aman (JS shell), Sabai and Lovevery (mostly loaded in the browser), Snøhetta (no images in HTML) |
| Niches covered | 21 of 26 |
| Motif sites fetched | 41 attempted, 29 OK (Glossier, Aesop, Graza, Liquid Death, SSENSE and others blocked) |
| `images.unsplash.com` | 200 image/jpeg. Width, height, fit=crop, crop=entropy, fm and dpr work. `ar=16:9` also works (1200x675) but Unsplash does not document it. A foreign Referer still gets 200. CORS is `*` |
| `plus.unsplash.com` | 200, but these photos need a paid Unsplash+ licence. Never use them |
| `source.unsplash.com` | 503. The service is retired |
| Unsplash search, curl with a browser User-Agent | 401: an Anubis bot challenge |
| Unsplash search, plain curl or WebFetch | 200. WebFetch returns `/photos/<slug>-<id>` links. Fetching a photo page with WebFetch returns the `images.unsplash.com` URL and the licence line |
| `images.pexels.com` | 200. `w`, `h`, `fit=crop` and `dpr` work. The file name `pexels-photo-<id>.jpeg` worked for 3 of 4 ids; one gave 404 |
| Pexels search, curl | 403 (Cloudflare) |
| Pexels search, WebFetch | 200, with photo ids in `/photo/<slug>-<id>/` links |
| `thumb.wikimedia.org` thumbnails | 200 at standard widths (250, 330, 500, 960, 1280, 1920). A non-standard width (1000px) gives 400 |
| `Special:FilePath?width=` | 200; the size snaps to the nearest standard width |
| `commons.wikimedia.org` search | Not verified: the host did not resolve from this machine (DNS) |
| `upload.wikimedia.org` | Timed out from this network. Not a confirmed failure |
| Openverse API | 200 with no key. Anonymous limits: 100 requests/minute, 1000/day |
| `live.staticflickr.com` (via Openverse) | 200, including with a foreign Referer |
| `picsum.photos` | 200, but photos are random. Use it for wireframes only |
| Pixabay search | 403 |
| Burst search | 301, and no image URLs found |

## The 8 most useful findings

1. **Strong homepages leave 30–50% of sections without any image.** Floyd has no image in 7 of 15 blocks, Linear in 10 of 13, Supabase in 8 of 9, Cal.com in 8 of 14, and Tandem in 3 of 7. The image-free sections are usually value props, stats, reviews, logo walls, pricing, FAQ, tickers and newsletters. "A photo in every section" is the clearest sign of AI slop.

2. **Editorial image budgets are small. The large counts come from real-item grids.** Editorial images per homepage, by group:
   - Shops (coffee, fashion, beauty, furniture, kids, jewellery): 5–16 editorial images, plus 0–70 product tiles. Only 4–8 tiles show at once.
   - Software (SaaS, dev tools, AI, fintech): 1–15 images, mostly UI. Only 0–6 are photographs.
   - Hotels and restaurants: 8–20 images, plus location or recipe tiles.
   - Portfolio sites (architecture, agencies, photographers, music): either a single photo (Big Thief: 1) or an index where every tile is one piece of work (BIG: about 260). No decorative images.

   A large grid is acceptable only when every tile is a real item with a caption. Grimms' 78-image category wall shows what happens otherwise: it reads as a catalogue.

3. **Type-only heroes are common on strong brands.** Counter Culture, Dishoom, Anthropic and Bun all open with no hero photo. Dishoom opens with a framed quote. Counter Culture uses a headline on flat purple. So "no good photo" should mean "type-only hero", not "use a generic stock photo".

4. **Use one image treatment and two or three aspect ratios across the whole site.** Width/height attributes cluster around 0.67–0.8 (portrait and product), 1.0, 1.33–1.5 and 1.78. Brands that use a treatment apply it everywhere:
   - Barry's has film grain baked into every photo.
   - Vercel lays a noise texture over the page (multiply blend, opacity 0.42).
   - Bode uses archival hand-coloured photographs.
   - Cobe's CMS stores a grayscale setting for each image.

5. **Hot-linking without a key works today, if the AI fetches honestly.**
   - **Unsplash:** WebFetch the search page, then the photo page, which gives the `images.unsplash.com/photo-…` URL. Add `?w=&h=&fit=crop&crop=entropy&q=70&auto=format`.
   - **Pexels:** WebFetch the search page to get the id, then use `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=&h=&fit=crop`.

   Both CDNs send CORS `*`, cache for a year, and don't check the Referer. Unsplash blocks browser-impersonating scrapers (Anubis) but serves honest clients. Pexels blocks curl but not WebFetch.

6. **Three traps to avoid:**
   - `source.unsplash.com` is dead (503).
   - `plus.unsplash.com` premium photos load fine but need a paid licence. One search results page mixed in 9 of them.
   - Wikimedia only serves standard thumbnail widths; any other width returns 400. Use `Special:FilePath?width=`, and credit CC BY / BY-SA files.

   For documentary subjects (real places, artworks, plants), Openverse with `license=cc0,pdm` needs no key and lists the creator and licence for each result.

7. **Brand motifs carry identity before real photos arrive, and the verified ones are simple CSS.** Examples seen on live sites:
   - Tailwind: diagonal hatch (`repeating-linear-gradient(315deg …1px…)` on a 10px tile) and a 1px dot grid at 5% opacity.
   - Vercel and PostHog: grain from a noise tile or an SVG `feTurbulence` filter.
   - Linear: monospace "Fig 0.1" labels at 40% opacity.
   - Floyd: "01 - CHOOSE" step numbers.
   - Tandem and Cobe: scrolling tickers.
   - Stumptown: a scalloped awning over the hero.
   - Oatly: a graph-paper page with outlined cards and coloured tag pills.
   - Gumroad: pink coins with thick black outlines.
   - Mistral: a pixel-art cat sprite.
   - Hinge Health: rounded panels that overlap the section above.

8. **Some motifs are now template clichés, so recommend them with care.**
   - The rotating circular-text badge is sold as a drop-in Framer component and listed as an Awwwards "element". Use it only if it carries real information (a founding year, a certification), and keep it static.
   - Blurred gradient blobs and glowing dot-grid heroes are the most recognisable AI-landing-page look.

   For an empty image slot, the best default is a placeholder block in the brand tint with one motif and a caption describing the photo to take (`brand-colour-placeholder` in `motifs.json`). It is better than any random stock photo, and it tells the user what to swap in.

## Gaps

- I did not find these motifs on any live site this session: topographic lines, duotone, arch and blob frames, wavy dividers, hand-drawn marks and registration marks. They are in `motifs.json` marked `verified: false`.
- Award-gallery sites were not sampled for budgets; every budget site comes from the niche reference lists.
- Five niches have no budget data: automotive, edtech, event-conference, law-consulting and designer-portfolio.
