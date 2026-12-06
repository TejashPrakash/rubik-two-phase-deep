# Rubik's Cube solver — two-phase with a deeper search

Entry for make.fun's [Build the best Rubik's Cube solver, 6 December 2026](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206) bounty.

Kociemba's two-phase algorithm (cubejs 1.3.2 port, MIT, see `NOTICE`), searched harder than the house
baseline: instead of taking the first solution of at most 22 moves, each cube gets a fixed node budget
searching for a shortest solution of at most 20 moves, then a relaxed pass at 22 and 24 moves.

Budgets are node counts, never the clock, so every run produces byte-identical answers.

Run locally on the kit's practice set:

```
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```
