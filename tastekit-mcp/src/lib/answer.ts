// decide_design's whole answer: the questions for the client (when the brief lacks facts the page needs), the
// decision table and the spec. One function, so the MCP tool, the CLI and the browser bundle say the same thing.

import { composeDNA } from "./compose.js";
import { formatDecisions, type Decided } from "./decide.js";
import { clientQuestions, questionsBlock } from "./questions.js";
import { buildSpec } from "./spec.js";

export function designAnswer(d: Decided, variant: number, request: string): string {
  const dna = composeDNA(d.brief, d.direction, variant);
  const asks = questionsBlock(clientQuestions(d.brief, dna.layout.sections.map((s) => s.slot), d.niche?.id, request));
  return `${asks ? `${asks}\n\n---\n\n` : ""}${formatDecisions(d)}\n\n---\n\n${buildSpec(d.direction, d.brief, dna)}`;
}
