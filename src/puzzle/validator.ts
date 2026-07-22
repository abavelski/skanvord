import type { CompletedPuzzle } from '../domain/types.js';
import { solveTemplate } from '../solver/solver.js';

export function validatePuzzle(puzzle: CompletedPuzzle): string[] {
  const errors: string[] = [];
  if (puzzle.entries.length !== puzzle.template.slots.length) errors.push('Not every slot has an entry');
  if (puzzle.clues.length !== puzzle.words.length) errors.push('Not every word has a valid clue');
  if (!solveTemplate(puzzle.template, puzzle.words)) errors.push('Word set does not satisfy template constraints');
  return errors;
}
