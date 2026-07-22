import type { Assignment } from '../solver/solver.js';
import type { Clue, CompletedPuzzle, PuzzleTemplate } from '../domain/types.js';

export function assemblePuzzle(title: string, template: PuzzleTemplate, assignment: Assignment, clues: Clue[]): CompletedPuzzle {
  const words = Object.values(assignment);
  const clueByWord = new Map(clues.filter((c) => c.validated).map((c) => [c.wordId, c]));
  return {
    schemaVersion: '1.0', id: `puzzle-${Date.now()}`, title, template, words,
    clues: words.flatMap((w) => clueByWord.get(w.id) ? [clueByWord.get(w.id)!] : []),
    entries: template.slots.flatMap((slot) => {
      const word = assignment[slot.id]; const clue = word ? clueByWord.get(word.id) : undefined;
      return word && clue ? [{ slotId: slot.id, wordId: word.id, clueId: clue.id }] : [];
    }),
    metadata: { createdAt: new Date().toISOString(), score: words.reduce((s, w) => s + w.themeScore + w.qualityScore, 0) }
  };
}
