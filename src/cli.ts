import { Command } from 'commander';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { loadConfig } from './config/env.js';
import { OpenAiCompatibleClient } from './llm/client.js';
import { generatePuzzle } from './pipeline/generate.js';
import { renderSvg } from './render/svg.js';
import { writePdf, writePng } from './render/exporters.js';
import type { PuzzleSource, PuzzleTemplate, CompletedPuzzle } from './domain/types.js';

const program = new Command();
program.name('arrowword-forge');
program.command('generate').requiredOption('--source <file>').requiredOption('--template <file>').requiredOption('--out <file>').action(async (o) => {
  const source = JSON.parse(await readFile(o.source, 'utf8')) as PuzzleSource;
  const template = JSON.parse(await readFile(o.template, 'utf8')) as PuzzleTemplate;
  const puzzle = await generatePuzzle(source, template, new OpenAiCompatibleClient(loadConfig()));
  await mkdir(dirname(o.out), { recursive: true }); await writeFile(o.out, JSON.stringify(puzzle, null, 2));
});
program.command('render').requiredOption('--puzzle <file>').requiredOption('--out <file>').option('--solution').action(async (o) => {
  const puzzle = JSON.parse(await readFile(o.puzzle, 'utf8')) as CompletedPuzzle;
  await mkdir(dirname(o.out), { recursive: true });
  if (o.out.endsWith('.svg')) await writeFile(o.out, renderSvg(puzzle, Boolean(o.solution)));
  else if (o.out.endsWith('.png')) await writePng(puzzle, o.out, Boolean(o.solution));
  else if (o.out.endsWith('.pdf')) await writePdf(puzzle, o.out);
  else throw new Error('Output must be .svg, .png, or .pdf');
});
await program.parseAsync();
