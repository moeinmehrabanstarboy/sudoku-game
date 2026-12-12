const test = require("node:test");
const assert = require("node:assert/strict");
const Sudoku = require("../sudoku-core.js");

for (const [level, puzzle] of Object.entries(Sudoku.puzzles)) {
  test(level + " puzzle is valid and has a unique solution", () => {
    assert.equal(puzzle.length, 81);
    assert.match(puzzle, /^[0-9]{81}$/);
    assert.equal(Sudoku.countSolutions(puzzle, 2), 1);
    const solution = Sudoku.solve(puzzle);
    assert.ok(solution);
    assert.equal(solution.length, 81);
    assert.ok(solution.every((n) => Number.isInteger(n) && n >= 1 && n <= 9));
  });
}

test("symmetry variants remain solvable and unique", () => {
  for (const level of Object.keys(Sudoku.puzzles)) {
    for (let variant = 0; variant < 9; variant++) {
      const puzzle = Sudoku.transform(Sudoku.puzzles[level], variant);
      assert.equal(Sudoku.countSolutions(puzzle, 2), 1);
      assert.ok(Sudoku.solve(puzzle));
    }
  }
});

test("rejects malformed boards", () => {
  assert.throws(() => Sudoku.solve("123"));
  assert.throws(() => Sudoku.solve("x".repeat(81)));
});

test("detects row, column and box conflicts", () => {
  const grid = Array(81).fill(0);
  grid[0] = 5;
  grid[1] = 5;
  assert.equal(Sudoku.hasConflict(grid, 1), true);
  grid[1] = 0;
  grid[10] = 5;
  assert.equal(Sudoku.hasConflict(grid, 10), true);
});
