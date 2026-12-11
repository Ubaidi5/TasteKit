// The full answer decide_design gives for a brief: the decision table and the complete build spec, the same string
// the MCP tool and `tastekit decide` print. A separate browser bundle (spec.js), loaded only when the playground's
// visitor asks to see or copy it, because it needs every recipe's full text.
import { composeDNA } from "../lib/compose.js";
import { decide, formatDecisions } from "../lib/decide.js";
import { seedLibrary, type LibraryData } from "../lib/library-core.js";
import { buildSpec } from "../lib/spec.js";

export function decideDesignText(request: string, variant = 0): string {
  const d = decide(request, {}, variant);
  return `${formatDecisions(d)}\n\n---\n\n${buildSpec(d.direction, d.brief, composeDNA(d.brief, d.direction, variant))}`;
}

export function seed(data: LibraryData): void {
  seedLibrary(data);
}

export async function load(url: string): Promise<void> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`library ${r.status}`);
  seedLibrary((await r.json()) as LibraryData);
}
