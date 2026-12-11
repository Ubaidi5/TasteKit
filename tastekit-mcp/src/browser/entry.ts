// Browser entry for the Brief Playground: seed the engine with the library JSON, then run briefs through the
// exact decide → composeDNA path the MCP's decide_design uses. Bundled by scripts/build-playground.mjs.
import { seedLibrary, type LibraryData } from "../lib/library-core.js";
import { run } from "./plan.js";

export { run };
export type { Plan, PlanSection } from "./plan.js";

/** Seed from an already-parsed library (tests, or a page that inlined it). */
export function seed(data: LibraryData): void {
  seedLibrary(data);
}

/** Fetch the library JSON once and seed the engine with it. */
export async function load(url: string): Promise<void> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`library ${r.status}`);
  seedLibrary((await r.json()) as LibraryData);
}
