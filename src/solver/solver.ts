import type { CandidateWord, PuzzleSlot, PuzzleTemplate } from '../domain/types.js';
import { slotCells } from '../templates/validator.js';

export type Assignment = Record<string, CandidateWord>;

type Crossing = { a: string; ai: number; b: string; bi: number };

function crossings(template: PuzzleTemplate): Crossing[] {
  const result: Crossing[] = [];
  for (let i = 0; i < template.slots.length; i++) for (let j = i + 1; j < template.slots.length; j++) {
    const a = template.slots[i]!, b = template.slots[j]!;
    const ac = slotCells(a), bc = slotCells(b);
    ac.forEach((x, ai) => bc.forEach((y, bi) => { if (x.row === y.row && x.column === y.column) result.push({ a: a.id, ai, b: b.id, bi }); }));
  }
  return result;
}

function compatible(slot: PuzzleSlot, word: CandidateWord, assignment: Assignment, cs: Crossing[]): boolean {
  const letters = Array.from(word.gridAnswer);
  return cs.every((c) => {
    if (c.a === slot.id && assignment[c.b]) return letters[c.ai] === Array.from(assignment[c.b]!.gridAnswer)[c.bi];
    if (c.b === slot.id && assignment[c.a]) return letters[c.bi] === Array.from(assignment[c.a]!.gridAnswer)[c.ai];
    return true;
  });
}

export function solveTemplate(template: PuzzleTemplate, words: CandidateWord[]): Assignment | null {
  const byLength = new Map<number, CandidateWord[]>();
  for (const word of words) byLength.set(Array.from(word.gridAnswer).length, [...(byLength.get(Array.from(word.gridAnswer).length) ?? []), word]);
  const cs = crossings(template);
  const search = (assignment: Assignment): Assignment | null => {
    if (Object.keys(assignment).length === template.slots.length) return assignment;
    const remaining = template.slots.filter((slot) => !assignment[slot.id]);
    const slot = remaining.map((s) => ({ s, c: (byLength.get(s.length) ?? []).filter((w) => !Object.values(assignment).some((x) => x.gridAnswer === w.gridAnswer) && compatible(s, w, assignment, cs)) })).sort((x, y) => x.c.length - y.c.length)[0];
    if (!slot || slot.c.length === 0) return null;
    for (const word of slot.c.sort((a, b) => (b.themeScore + b.qualityScore) - (a.themeScore + a.qualityScore))) {
      const solved = search({ ...assignment, [slot.s.id]: word });
      if (solved) return solved;
    }
    return null;
  };
  return search({});
}
