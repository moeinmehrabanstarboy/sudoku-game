(function (root) {
  "use strict";

  const puzzles = Object.freeze({
    easy: "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
    medium: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
    hard: "000000907000420180000705026100904000050000040000507009920108000034059000507000000"
  });

  function toGrid(input) {
    const grid = typeof input === "string" ? Array.from(input, Number) : Array.from(input || []);
    if (grid.length !== 81 || grid.some((n) => !Number.isInteger(n) || n < 0 || n > 9)) {
      throw new TypeError("A Sudoku board must contain 81 digits from 0 to 9.");
    }
    return grid;
  }

  function candidates(grid, index) {
    const row = Math.floor(index / 9);
    const col = index % 9;
    const used = new Set();
    for (let i = 0; i < 9; i++) {
      used.add(grid[row * 9 + i]);
      used.add(grid[i * 9 + col]);
    }
    const rowStart = Math.floor(row / 3) * 3;
    const colStart = Math.floor(col / 3) * 3;
    for (let r = rowStart; r < rowStart + 3; r++) {
      for (let c = colStart; c < colStart + 3; c++) used.add(grid[r * 9 + c]);
    }
    const result = [];
    for (let n = 1; n <= 9; n++) if (!used.has(n)) result.push(n);
    return result;
  }

  function hasConflict(input, index, value) {
    const grid = toGrid(input);
    const digit = value === undefined ? grid[index] : value;
    if (!digit || !Number.isInteger(index) || index < 0 || index > 80) return false;
    const row = Math.floor(index / 9);
    const col = index % 9;
    for (let i = 0; i < 9; i++) {
      const rowIndex = row * 9 + i;
      const colIndex = i * 9 + col;
      if (rowIndex !== index && grid[rowIndex] === digit) return true;
      if (colIndex !== index && grid[colIndex] === digit) return true;
    }
    const rowStart = Math.floor(row / 3) * 3;
    const colStart = Math.floor(col / 3) * 3;
    for (let r = rowStart; r < rowStart + 3; r++) {
      for (let c = colStart; c < colStart + 3; c++) {
        const other = r * 9 + c;
        if (other !== index && grid[other] === digit) return true;
      }
    }
    return false;
  }

  function solve(input) {
    const grid = toGrid(input);
    for (let i = 0; i < 81; i++) if (grid[i] && hasConflict(grid, i, grid[i])) return null;

    function visit() {
      let bestIndex = -1;
      let bestOptions = null;
      for (let i = 0; i < 81; i++) {
        if (grid[i] !== 0) continue;
        const options = candidates(grid, i);
        if (options.length === 0) return false;
        if (bestOptions === null || options.length < bestOptions.length) {
          bestIndex = i;
          bestOptions = options;
          if (options.length === 1) break;
        }
      }
      if (bestIndex === -1) return true;
      for (const value of bestOptions) {
        grid[bestIndex] = value;
        if (visit()) return true;
        grid[bestIndex] = 0;
      }
      return false;
    }

    return visit() ? grid : null;
  }

  function countSolutions(input, limit = 2) {
    const grid = toGrid(input);
    if (!Number.isInteger(limit) || limit < 1) throw new RangeError("Limit must be positive.");
    for (let i = 0; i < 81; i++) if (grid[i] && hasConflict(grid, i, grid[i])) return 0;
    let count = 0;

    function visit() {
      if (count >= limit) return;
      let bestIndex = -1;
      let bestOptions = null;
      for (let i = 0; i < 81; i++) {
        if (grid[i] !== 0) continue;
        const options = candidates(grid, i);
        if (options.length === 0) return;
        if (bestOptions === null || options.length < bestOptions.length) {
          bestIndex = i;
          bestOptions = options;
          if (options.length === 1) break;
        }
      }
      if (bestIndex === -1) {
        count++;
        return;
      }
      for (const value of bestOptions) {
        grid[bestIndex] = value;
        visit();
        grid[bestIndex] = 0;
        if (count >= limit) return;
      }
    }

    visit();
    return count;
  }

  function transform(input, variant = 0) {
    const source = toGrid(input);
    const n = Math.abs(Math.trunc(variant)) % 9;
    const rowBandShift = n % 3;
    const rowInnerShift = Math.floor(n / 3) % 3;
    const colBandShift = (n * 2) % 3;
    const colInnerShift = (n + 1) % 3;
    const digitShift = n;

    const output = new Array(81);
    for (let row = 0; row < 9; row++) {
      const sourceBand = (Math.floor(row / 3) + rowBandShift) % 3;
      const sourceRow = sourceBand * 3 + ((row % 3 + rowInnerShift) % 3);
      for (let col = 0; col < 9; col++) {
        const sourceColBand = (Math.floor(col / 3) + colBandShift) % 3;
        const sourceCol = sourceColBand * 3 + ((col % 3 + colInnerShift) % 3);
        const value = source[sourceRow * 9 + sourceCol];
        output[row * 9 + col] = value === 0 ? 0 : ((value - 1 + digitShift) % 9) + 1;
      }
    }
    return output;
  }

  const api = Object.freeze({ puzzles, toGrid, solve, countSolutions, hasConflict, transform });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SudokuCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
