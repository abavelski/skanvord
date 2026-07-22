import type { CompletedPuzzle } from '../domain/types.js';
import { slotCells } from '../templates/validator.js';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]!));

export function renderSvg(puzzle: CompletedPuzzle, solution = false, cell = 52): string {
  const { template } = puzzle;
  const letters = new Map<string, string>();
  const entryBySlot = new Map(puzzle.entries.map((e) => [e.slotId, e]));
  const wordById = new Map(puzzle.words.map((w) => [w.id, w]));
  const clueById = new Map(puzzle.clues.map((c) => [c.id, c]));
  const parts = [`<svg xmlns="http://www.w3.org/2000/svg" width="${template.width * cell}" height="${template.height * cell}" viewBox="0 0 ${template.width * cell} ${template.height * cell}">`, '<rect width="100%" height="100%" fill="white"/>'];
  for (const slot of template.slots) {
    const entry = entryBySlot.get(slot.id); if (!entry) continue;
    const word = wordById.get(entry.wordId)!;
    slotCells(slot).forEach((c, i) => letters.set(`${c.row}:${c.column}`, Array.from(word.gridAnswer)[i]!));
    const clue = clueById.get(entry.clueId)!;
    const x = slot.clueCell.column * cell, y = slot.clueCell.row * cell;
    parts.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="#eee" stroke="#111"/>`);
    parts.push(`<text x="${x + 4}" y="${y + 14}" font-size="9">${esc(clue.text.slice(0, 42))}</text>`);
    parts.push(`<text x="${x + cell - 12}" y="${y + cell - 7}" font-size="16">${slot.direction === 'right' ? '→' : '↓'}</text>`);
  }
  for (let r = 0; r < template.height; r++) for (let c = 0; c < template.width; c++) {
    const key = `${r}:${c}`; if (!letters.has(key)) continue;
    parts.push(`<rect x="${c * cell}" y="${r * cell}" width="${cell}" height="${cell}" fill="white" stroke="#111"/>`);
    if (solution) parts.push(`<text x="${c * cell + cell / 2}" y="${r * cell + cell * .68}" text-anchor="middle" font-size="24">${esc(letters.get(key)!)}</text>`);
  }
  parts.push('</svg>'); return parts.join('');
}
