import type { PuzzleSource, PuzzleTemplate, CompletedPuzzle } from '../domain/types.js';
import { LlmWordGenerator } from '../words/generator.js';
import { normalizeWords } from '../words/normalizer.js';
import { LlmClueGenerator } from '../clues/generator.js';
import { validateClues } from '../clues/validator.js';
import { solveTemplate } from '../solver/solver.js';
import { assemblePuzzle } from '../puzzle/assembler.js';
import type { LlmClient } from '../llm/client.js';

export async function generatePuzzle(source: PuzzleSource, template: PuzzleTemplate, llm: LlmClient): Promise<CompletedPuzzle> {
  const words = normalizeWords(await new LlmWordGenerator(llm).generate(source));
  const assignment = solveTemplate(template, words);
  if (!assignment) throw new Error('Could not fill template with generated words');
  const selected = Object.values(assignment);
  const clues = validateClues(selected, await new LlmClueGenerator(llm).generate(selected, source.language));
  const title = source.type === 'topic' ? source.topic : source.type === 'text' ? (source.title ?? 'Text puzzle') : 'Word puzzle';
  return assemblePuzzle(title, template, assignment, clues);
}
