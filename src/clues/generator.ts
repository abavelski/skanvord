import { z } from 'zod';
import type { CandidateWord, Clue } from '../domain/types.js';
import type { LlmClient } from '../llm/client.js';

const schema = z.object({ clues: z.array(z.object({ wordId: z.string(), text: z.string().min(1), difficulty: z.number().min(0).max(1).default(0.5), qualityScore: z.number().min(0).max(1).default(0.7) })) });

export class LlmClueGenerator {
  constructor(private readonly llm: LlmClient) {}
  async generate(words: CandidateWord[], language: string, maxCharacters = 45): Promise<Clue[]> {
    const raw = await this.llm.json<unknown>(
      'Write concise arrowword clues. Never include the answer itself. Return JSON only.',
      `Language: ${language}. Maximum clue length: ${maxCharacters} characters. Generate one clue per item:\n${JSON.stringify(words.map(({ id, displayAnswer, category, evidence }) => ({ id, answer: displayAnswer, category, evidence }))) }\nReturn {"clues":[{"wordId":"...","text":"...","difficulty":0.5,"qualityScore":0.8}]}`
    );
    return schema.parse(raw).clues.map((clue, index) => ({ id: `clue-${index + 1}`, ...clue, validated: false }));
  }
}
