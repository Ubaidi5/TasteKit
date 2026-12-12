# Handoff: TasteKit by KarachiSol (December 2026)

> **Superseded.** The domains are live, 0.3.2 is published and the support link is decided. The current state is in [`docs/knowledge-base/tastekit-by-karachisol-knowledge-base.md`](../knowledge-base/tastekit-by-karachisol-knowledge-base.md). This note is kept as history.

Where everything stands, what only the owner can do, and what to ask Claude for next. This is written to be read on a fresh machine: nothing local is needed beyond a clone of this repository.

## Live now

| What | Where | Notes |
|---|---|---|
| Showroom (gallery, 15 labs, Playground, 17 sites) | https://ubaidi5.github.io/TasteKit/ | GitHub Pages. Deploys on every merge to `main`. |
| Hosted MCP server | https://taste-kit.vercel.app/mcp | Also answers at `/tastekit`. Vercel project `taste-kit`, root `tastekit-mcp`. Deploys when `tastekit-mcp/` changes. Health check at `/health`. |
| npm | `tastekit-mcp@0.3.1` | 0.3.2 (brand metadata) is merged but **not published yet**; see step 1. |
| Product page | https://karachisol.com/products/tastekit | Still the old copy. The refresh is in a PR; see step 2. |

The work merged this month is PRs #33–#54; `CHANGELOG.md` lists each one. The plan these steps come from is `docs/plans/karachisol-tastekit-brand-and-showroom-plan.md`. Decided so far: the name is **TasteKit by KarachiSol**, and it uses subdomains of karachisol.com instead of new domains.

## Owner steps (only your accounts can do these)

1. **Publish 0.3.2.**
   - GitHub → Releases → Draft a new release → tag `v0.3.2` (Create new tag) → target `main` → Publish.
   - The "Publish tastekit-mcp to npm" action does the rest through npm trusted publishing, with no token. Check: `npx -y -p tastekit-mcp@latest tastekit --version` prints `0.3.2`.
2. **Review and merge the KarachiSol site PR:** https://github.com/Ubaidi5/karachisol/pull/26.
   - It refreshes /products/tastekit: one-line flow, 28 tools, hosted install with copy buttons, the proof section and the roadmap. It also updates the home card, llms.txt and the About line.
   - Its Vercel preview built successfully. It was left unmerged on purpose because it changes the live company site.
3. **Point the subdomains** (Cloudflare DNS for karachisol.com):
   - **Showroom, `tastekit.karachisol.com`:**
     - Cloudflare: CNAME `tastekit` → `ubaidi5.github.io`, proxy **off** (grey cloud), so GitHub can issue the certificate.
     - GitHub: TasteKit repo → Settings → Pages → Custom domain `tastekit.karachisol.com` → Save → once the check passes, tick **Enforce HTTPS**.
     - The old ubaidi5.github.io/TasteKit links then redirect on their own.
   - **MCP server, `mcp.karachisol.com/tastekit`:**
     - Vercel: project `taste-kit` → Settings → Domains → add `mcp.karachisol.com`. Vercel shows the CNAME target.
     - Cloudflare: add that CNAME with proxy **off**.
     - The server already answers at `/tastekit`, so `https://mcp.karachisol.com/tastekit` works as soon as the domain is verified. `taste-kit.vercel.app/mcp` keeps working for existing users.
   - Then ask Claude for "switch TasteKit links to the karachisol.com subdomains" (task A below).
4. **Support link.**
   - Buy Me a Coffee pays out through Stripe, which reportedly doesn't support Pakistan. Sign up and check Payout settings before adding a button.
   - The alternative: a "Hire KarachiSol for your UI" link to `karachisol.com/contact?topic=tastekit`.
   - Tell Claude which one to use (task B).
5. **Use the hosted server yourself:**
   - `claude mcp remove tastekit` (if an old local one is installed);
   - then `claude mcp add --transport http tastekit https://taste-kit.vercel.app/mcp` (or the new `mcp.karachisol.com/tastekit` once step 3 is done);
   - restart the client.

## Next tasks to ask Claude for

- **A. Switch to the subdomains** (after step 3). Every place that holds a URL:
  - `MCP_URL` in `scripts/build-gallery.mjs`;
  - the footer command in `scripts/shell.mjs`, then run `cd tastekit-mcp && npm run build` to regenerate the labs and Playground;
  - the hosted and local install lines in `README.md` and `tastekit-mcp/README.md`;
  - `tastekit-mcp/public/index.html`;
  - in the KarachiSol repo, the two URL constants at the top of `src/components/products/tastekit.tsx`.
- **B. Support link** in the shared footer, the READMEs and `package.json` `funding`, once step 4 is decided.
- **C. KarachiSol look for the showroom** (optional). KarachiSol's tokens, read from its codebase:
  - fonts: Newsreader (display, italic), Inter Tight (text), Geist Mono (labels);
  - colours: canvas `#ececee`, ink `#15171c`, cobalt `#2346e0` for interaction, sol `#f26a2e` (sun mark only);
  - radii: 28/22/20/14px;
  - the section label component: a dashed "01 /" pill.

  The showroom keeps its own look for now, with the KarachiSol endorsement in titles and the footer.
- **D. Blind comparisons page:** the same brief built with and without TasteKit, side by side. This is the proof for Pro.
- **E. Engine round six** (optional). The remaining issues are listed under "Remaining engine issues" in each showcase site's `NOTES.md` (attarhouse, smashbros, zameen-dha, qanoon, hisaab-ai, parhai). Each round has helped less than the one before.
- **Before TasteKit Pro charges money:** Vercel's Hobby plan is non-commercial, so move the MCP project to Vercel Pro.

## On a new machine

```bash
git clone https://github.com/Ubaidi5/TasteKit && cd TasteKit/tastekit-mcp
npm ci && npm run build && npm test   # unit (142 groups) + MCP e2e (stdio, HTTP, Vercel handler)
```

- To re-shoot gallery previews after a site or lab changes: `node scripts/build-previews.mjs --only <dir>` from the repo root. It needs Playwright, Python and Pillow.
- Releases: bump `version` in `tastekit-mcp/package.json`, merge, then create a `v<version>` release on GitHub.
