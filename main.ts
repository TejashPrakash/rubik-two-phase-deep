// Rubik's Cube solver: Kociemba's two-phase algorithm (cubejs port, MIT, see NOTICE) searched harder
// than the house baseline. The baseline takes the first solution at most 22 moves; this entry spends a
// fixed node budget per cube looking for a shortest solution of at most 20 moves, then relaxes to 22.
// Budgets are node counts, never the clock, so two runs produce the same answers.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  let moves = [];
  if (cube !== null) {
    let r = solve(cube, { maxLength: 20, nodes: 4500000, first: false });
    if (!r.moves) r = solve(cube, { maxLength: 22, nodes: 1500000, first: false });
    if (!r.moves) r = solve(cube, { maxLength: 24, nodes: 1500000, first: false });
    if (r.moves) moves = r.moves;
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
