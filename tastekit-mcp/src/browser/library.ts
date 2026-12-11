// The browser's library module: the bundle swaps every `lib/library.js` import for this one (see
// scripts/build-playground.mjs), so the engine runs unchanged on a library seeded from fetched JSON.
export * from "../lib/library-core.js";
