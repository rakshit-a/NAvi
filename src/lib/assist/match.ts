import { ANSWERS, type Answer } from "./data";

export function matchAnswer(input: string): Answer | null {
  const q = input.toLowerCase().trim();
  if (!q) return null;
  const exact = ANSWERS.find((a) => a.question.toLowerCase() === q);
  if (exact) return exact;
  let best: Answer | null = null;
  let score = 0;
  for (const a of ANSWERS) {
    const s = a.keywords.filter((k) => q.includes(k)).length;
    if (s > score) { score = s; best = a; }
  }
  return best;
}
