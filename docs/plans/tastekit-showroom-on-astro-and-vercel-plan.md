# The TasteKit showroom on Astro and Vercel

Status: step 1 done (PR #73, the Astro showroom on GitHub Pages). Step 3 done (PR #74, the labs' copy buttons and accordions). Step 2 (Vercel) is not planned: on 28 December 2026 the owner chose to stay on GitHub Pages. Its steps are kept in case the showroom ever needs a server.

## Why

The owner's notes on the showroom (December 2026):
1. Redo the site's UI with TasteKit itself. The labs' copy button for handing a section to the AI goes unnoticed.
2. Too much text: use accordions.
3. The top bar is poor.
4. Remove the playground.
5. "Add it to your tool" is too empty.
6. Site cards waste space: nobody reads Type / Colour / Earlier. Put the colour dots beside the name.

And: "Best possible solution chahiye mujhe, jis ko scale bhi kar sakein, aur wo fast and efficient ho."

## Decisions

- **Astro 7 for the home page.** Static HTML with no JavaScript by default, first-class on Vercel, and room for more pages (docs, a blog, a pricing page for TasteKit Pro) without a rewrite. Next.js was weighed and rejected: it adds a client runtime the showroom doesn't need.
- **The labs, demo sites and comparison stay generated HTML.** `showroom/scripts/sync-static.mjs` copies them into `public/` before each build, so every address stays the same (`/hero-lab/index.html`, `/attarhouse/index.html`, `/compare/index.html`).
- **One shell.** `scripts/shell.mjs` holds the tokens, top bar and footer for the home page, the labs and the comparison.
- **The look is TasteKit's own decision.** `tastekit decide` with the KarachiSol brand (fonts Newsreader, Inter Tight and Geist Mono; colours `#ececee`, `#15171c`, `#2346e0` and `#f26a2e`; developer tool, light) gave:
  - direction Dev Noir, light;
  - hero `diagram-flow-line`;
  - features `bento-proof-tiles`.
- **The playground goes.** People use TasteKit inside their AI tool, not on the site. Removed:
  - the `playground/` folder;
  - its builder, page, app and strip scripts;
  - the browser entry and spec bundles;
  - `esbuild`;
  - four unit groups.

  `src/browser/plan.ts` stays because the decision snapshot uses it. `/playground` redirects home on both hosts.

## Step 1 (PR #73): done

- Home page:
  - hero with the four steps on a dashed line;
  - the 17 sites (showcase two-up, older demos four-up, colour dots beside the name);
  - How it works: four tiles with real engine output, each with an accordion;
  - the compare band;
  - install: three steps per tool, copy buttons that name what they copy, and four questions;
  - the labs carousel.
- New top bar:
  - Sites, a Labs panel, Compare, GitHub, and "Add to your AI tool";
  - on phones a Menu button opens the same panel, and below 375px the button reads "Install".
- Labs and the comparison were rebuilt with the new shell.
- Checked with `tastekit check` (no findings at 320, 768 and 1440px) and `audit` (0 errors, 0 warnings).
- `pages.yml` builds `showroom/` on Node 24 and uploads `showroom/dist`.

## Step 2: move the showroom to Vercel (optional, not planned)

Claude can't do this step. The Vercel connector in Claude sessions belongs to another team, and the container has no Vercel login.

1. Go to vercel.com and switch to the team **ubaid-hussain-projects**, the one that already has `taste-kit`.
2. Click **Add New… → Project**. Import the Git repository `Ubaidi5/TasteKit`.
3. On the configure screen:
   - **Project Name:** `tastekit-showroom`.
   - **Root Directory:** click **Edit** and choose `showroom`.
   - **Framework Preset:** Astro. It is detected from `showroom/vercel.json`.
   - Leave Build Command, Output Directory and Install Command as they are. `vercel.json` sets them.
4. Click **Deploy**. When it finishes, open the `….vercel.app` address and check:
   - the home page loads;
   - `/hero-lab/` and `/compare/` load;
   - `/playground` lands on the home page.
5. In the project, open **Settings → Build and Deployment**:
   - set **Node.js Version** to **24.x**;
   - check that **Include files outside the root directory in the Build Step** is on. The build copies the labs and sites from the repo root.
   - If you changed anything, redeploy from **Deployments → ⋯ → Redeploy**.
6. Open **Settings → Domains → Add Domain** and enter `tastekit.karachisol.com`. Vercel shows a **CNAME** value. Copy it.
7. In Cloudflare, open **karachisol.com → DNS → Records** and edit the `tastekit` record:
   - **Target:** the value from Vercel (it replaces `ubaidi5.github.io`);
   - **Proxy status:** DNS only (grey cloud), so Vercel can issue the certificate.

   Save.
8. Back in Vercel, wait until the domain shows **Valid Configuration**. Then open https://tastekit.karachisol.com/.
9. On GitHub, open **Ubaidi5/TasteKit → Settings → Pages** and click **Remove** next to the custom domain.
10. Tell Claude it is done. Claude will then:
    - open a PR that removes `.github/workflows/pages.yml`;
    - add an ignore rule, so the showroom only rebuilds when the site changes;
    - update the knowledge base.

Note: Vercel Hobby is for non-commercial use. Move both projects to Pro before TasteKit Pro charges money.

## Step 3 (PR #74): done

Shipped as planned, with the button labelled "Copy for your AI" and the Moments Lab included. Planned text, kept for the record:


- **Labs' copy buttons:** each recipe's `id⧉` becomes a labelled button, for example "Copy for your AI". It copies a ready prompt ("Use TasteKit's `get_section_code` for `hero: wordmark-subject-front` and build it with my brand"), and a line of helper text says what to do with it.
- **Long lab text:** goes into accordions.
- **After the change:** run `tastekit check` and `audit` on two labs.
