import type { PuzzleSlot, PuzzleTemplate } from '../domain/types.js';

export function slotCells(slot: PuzzleSlot): Array<{ row: number; column: number }> {
  return Array.from({ length: slot.length }, (_, i) => ({ row: slot.startCell.row + (slot.direction === 'down' ? i : 0), column: slot.startCell.column + (slot.direction === 'right' ? i : 0) }));
}

export function validateTemplate(template: PuzzleTemplate): string[] {
  const errors: string[] = [];
  const clueCells = new Set<string>();
  for (const slot of template.slots) {
    const clueKey = `${slot.clueCell.row}:${slot.clueCell.column}`;
    if (clueCells.has(clueKey)) errors.push(`Duplicate clue cell ${clueKey}`);
    clueCells.add(clueKey);
    for (const cell of [slot.clueCell, ...slotCells(slot)]) {
      if (cell.row < 0 || cell.column < 0 || cell.row >= template.height || cell.column >= template.width) errors.push(`Slot ${slot.id} is outside grid`);
    }
  }
  return errors;
}
