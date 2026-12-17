// The showroom: one Astro page (the home page, src/pages/index.astro) and everything else served as it is from
// public/, which scripts/sync-static.mjs fills from the repo (demo sites, labs, the comparison, preview stills).
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tastekit.karachisol.com",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "always" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
