import type { CandidateWord } from '../domain/types.js';

export function normalizeAnswer(value: string): string {
  return value.normalize('NFC').replace(/[^\p{Letter}]/gu, '').toLocaleUpperCase();
}

export function normalizeWords(words: CandidateWord[], minLength = 3, maxLength = 15): CandidateWord[] {
  const seen = new Set<string>();
  return words.flatMap((word) => {
    const gridAnswer = normalizeAnswer(word.displayAnswer);
    const length = Array.from(gridAnswer).length;
    if (length < minLength || length > maxLength || seen.has(gridAnswer)) return [];
    seen.add(gridAnswer);
    return [{ ...word, gridAnswer }];
  });
}
