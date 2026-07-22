export type Direction = 'right' | 'down';

export interface CandidateWord {
  id: string;
  displayAnswer: string;
  gridAnswer: string;
  source: 'topic' | 'text' | 'manual' | 'filler';
  category?: string;
  themeScore: number;
  qualityScore: number;
  difficulty: number;
  evidence?: { sourceId?: string; excerpt?: string };
}

export interface Clue {
  id: string;
  wordId: string;
  text: string;
  difficulty: number;
  qualityScore: number;
  validated: boolean;
}

export interface PuzzleSlot {
  id: string;
  clueCell: { row: number; column: number };
  startCell: { row: number; column: number };
  direction: Direction;
  length: number;
}

export interface PuzzleTemplate {
  id: string;
  width: number;
  height: number;
  slots: PuzzleSlot[];
}

export interface PuzzleEntry {
  slotId: string;
  wordId: string;
  clueId: string;
}

export interface CompletedPuzzle {
  schemaVersion: '1.0';
  id: string;
  title: string;
  template: PuzzleTemplate;
  entries: PuzzleEntry[];
  words: CandidateWord[];
  clues: Clue[];
  metadata: { createdAt: string; topic?: string; score: number };
}

export type PuzzleSource =
  | { type: 'topic'; topic: string; language: string }
  | { type: 'text'; title?: string; text: string; language: string }
  | { type: 'word-list'; words: string[]; language: string };
