// Which top-level folders the gallery shows, shared by build-gallery.mjs and build-previews.mjs.
// Every top-level folder with an index.html is a site, except the ones in SKIP.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

export const SKIP = new Set(["tastekit-mcp", "research", "docs", "scripts", "previews", "node_modules", "_site", ".github", ".git", ".claude"]);
export const LABS = { "nav-lab": 1, "hero-lab": 2, "motion-stories-lab": 3, "backgrounds-lab": 4, "stats-lab": 5, "gallery-lab": 6, "features-lab": 7, "how-it-works-lab": 8, "team-lab": 9, "pricing-lab": 10, "testimonials-lab": 11, "faq-lab": 12, "contact-lab": 13, "footer-lab": 14, "moments-lab": 15 };
// The Brief Playground is a page of the site, not a piece of work.
export const PLAYGROUND = "playground";
// The with/without comparison is a page of the site too; its builds live inside it (compare/<brief>/<a|b>/).
export const COMPARE = "compare";

/** Every published folder (sites, labs, playground), sorted. */
export const siteDirs = (root) => readdirSync(root)
  .filter((d) => !d.startsWith(".") && !SKIP.has(d) && statSync(join(root, d)).isDirectory() && existsSync(join(root, d, "index.html")))
  .sort((a, b) => a.localeCompare(b));

/** The folders shown as site cards under "Work": not a lab, not the playground. */
export const workDirs = (root) => siteDirs(root).filter((d) => !LABS[d] && d !== PLAYGROUND && d !== COMPARE);

/** The folders the gallery shows a preview card for: the site cards and the lab cards. */
export const cardDirs = (root) => siteDirs(root).filter((d) => d !== PLAYGROUND && d !== COMPARE);
