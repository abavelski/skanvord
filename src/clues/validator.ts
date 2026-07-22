import type { CandidateWord, Clue } from '../domain/types.js';
import { normalizeAnswer } from '../words/normalizer.js';

export function validateClues(words: CandidateWord[], clues: Clue[], maxCharacters = 45): Clue[] {
  const byId = new Map(words.map((word) => [word.id, word]));
  return clues.map((clue) => {
    const word = byId.get(clue.wordId);
    const valid = Boolean(word) && clue.text.length <= maxCharacters && !normalizeAnswer(clue.text).includes(word!.gridAnswer);
    return { ...clue, validated: valid, qualityScore: valid ? clue.qualityScore : 0 };
  });
}
