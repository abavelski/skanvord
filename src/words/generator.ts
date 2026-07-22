import { z } from 'zod';
import type { CandidateWord, PuzzleSource } from '../domain/types.js';
import type { LlmClient } from '../llm/client.js';

const resultSchema = z.object({
  words: z.array(z.object({
    answer: z.string().min(2),
    category: z.string().optional(),
    themeScore: z.number().min(0).max(1).default(0.7),
    qualityScore: z.number().min(0).max(1).default(0.7),
    difficulty: z.number().min(0).max(1).default(0.5),
    evidence: z.string().optional()
  }))
});

export class LlmWordGenerator {
  constructor(private readonly llm: LlmClient) {}

  async generate(source: PuzzleSource, count = 120): Promise<CandidateWord[]> {
    if (source.type === 'word-list') {
      return source.words.map((answer, index) => ({ id: `word-${index + 1}`, displayAnswer: answer, gridAnswer: answer, source: 'manual', themeScore: 1, qualityScore: 0.8, difficulty: 0.5 }));
    }
    const subject = source.type === 'topic' ? `Topic: ${source.topic}` : `Source text:\n${source.text}`;
    const raw = await this.llm.json<unknown>(
      'You generate answer candidates for arrowword puzzles. Return JSON only.',
      `${subject}\nLanguage: ${source.language}\nGenerate up to ${count} concise, clueable answers. Return {"words":[{"answer":"...","category":"...","themeScore":0.0,"qualityScore":0.0,"difficulty":0.0,"evidence":"optional excerpt"}]}`
    );
    return resultSchema.parse(raw).words.map((word, index) => ({
      id: `word-${index + 1}`,
      displayAnswer: word.answer,
      gridAnswer: word.answer,
      source: source.type,
      category: word.category,
      themeScore: word.themeScore,
      qualityScore: word.qualityScore,
      difficulty: word.difficulty,
      evidence: word.evidence ? { excerpt: word.evidence } : undefined
    }));
  }
}
