import { describe, expect, it } from 'vitest';
import { normalizeAnswer, normalizeWords } from '../src/words/normalizer.js';
import { solveTemplate } from '../src/solver/solver.js';
import { validateTemplate } from '../src/templates/validator.js';
import type { CandidateWord, PuzzleTemplate } from '../src/domain/types.js';

const template: PuzzleTemplate = { id: 'tiny', width: 5, height: 5, slots: [
  { id: 'a', clueCell: { row: 1, column: 0 }, startCell: { row: 1, column: 1 }, direction: 'right', length: 3 },
  { id: 'b', clueCell: { row: 0, column: 2 }, startCell: { row: 1, column: 2 }, direction: 'down', length: 3 }
]};
const w = (id: string, answer: string): CandidateWord => ({ id, displayAnswer: answer, gridAnswer: answer, source: 'manual', themeScore: 1, qualityScore: 1, difficulty: .5 });

describe('core modules', () => {
  it('normalizes answers', () => expect(normalizeAnswer('Black-hole!')).toBe('BLACKHOLE'));
  it('deduplicates words', () => expect(normalizeWords([w('1', 'Mars'), w('2', 'MARS')])).toHaveLength(1));
  it('validates template', () => expect(validateTemplate(template)).toEqual([]));
  it('fills crossing slots', () => {
    const solution = solveTemplate(template, [w('1', 'CAT'), w('2', 'ARE'), w('3', 'DOG')]);
    expect(solution?.a.gridAnswer).toBe('CAT');
    expect(solution?.b.gridAnswer).toBe('ARE');
  });
});
