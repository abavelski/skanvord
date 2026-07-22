import sharp from 'sharp';
import PDFDocument from 'pdfkit';
import type { CompletedPuzzle } from '../domain/types.js';
import { renderSvg } from './svg.js';

export async function writePng(puzzle: CompletedPuzzle, path: string, solution = false): Promise<void> {
  await sharp(Buffer.from(renderSvg(puzzle, solution))).png().toFile(path);
}

export async function writePdf(puzzle: CompletedPuzzle, path: string): Promise<void> {
  const fs = await import('node:fs');
  const doc = new PDFDocument({ size: 'A4', margin: 40 });
  const stream = fs.createWriteStream(path); doc.pipe(stream);
  doc.fontSize(20).text(puzzle.title); doc.moveDown();
  const puzzlePng = await sharp(Buffer.from(renderSvg(puzzle, false))).png().toBuffer();
  doc.image(puzzlePng, { fit: [515, 700], align: 'center' });
  doc.addPage(); doc.fontSize(20).text(`${puzzle.title} — solution`); doc.moveDown();
  const solutionPng = await sharp(Buffer.from(renderSvg(puzzle, true))).png().toBuffer();
  doc.image(solutionPng, { fit: [515, 700], align: 'center' });
  doc.end(); await new Promise<void>((resolve, reject) => { stream.on('finish', resolve); stream.on('error', reject); });
}
