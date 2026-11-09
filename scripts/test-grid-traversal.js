import { traverseGridSegment } from '../src/utils/gridTraversal.js';

console.log('================================================================');
console.log('       UNIT TEST: SUPERCOVER DDA GRID TRAVERSAL                 ');
console.log('================================================================\n');

let allPassed = true;
let testCount = 0;
let passedCount = 0;

function assert(condition, message) {
  testCount++;
  if (condition) {
    passedCount++;
    console.log(`[PASS] ${message}`);
  } else {
    allPassed = false;
    console.error(`[FAIL] ${message}`);
  }
}

const cellSize = 48;
const cols = 20;
const rows = 15;

function collectCells(x0, y0, x1, y1) {
  const cells = [];
  const visited = new Set();
  traverseGridSegment(x0, y0, x1, y1, cellSize, cols, rows, (c, r) => {
    const key = `${c},${r}`;
    if (!visited.has(key)) {
      visited.add(key);
      cells.push({ c, r });
    }
  });
  return cells;
}

// 1. Same-cell test
{
  const cells = collectCells(10, 10, 20, 20);
  assert(cells.length === 1 && cells[0].c === 0 && cells[0].r === 0, 'Same-cell: marks exactly 1 cell [0,0]');
}

// 2. Horizontal segment (left to right)
{
  const cells = collectCells(10, 24, 230, 24);
  // (10, 24) is cell c=0, r=0. (230, 24) is cell c=4, r=0 (since 230 / 48 = 4.79)
  assert(cells.length === 5, `Horizontal (L->R): marks exactly 5 consecutive cells (got ${cells.length})`);
  const colsTraversed = cells.map(c => c.c);
  assert(JSON.stringify(colsTraversed) === JSON.stringify([0, 1, 2, 3, 4]), 'Horizontal (L->R): cells are consecutive [0, 1, 2, 3, 4]');
}

// 3. Reversed horizontal segment (right to left)
{
  const cells = collectCells(230, 24, 10, 24);
  assert(cells.length === 5, `Horizontal (R->L): marks exactly 5 consecutive cells (got ${cells.length})`);
  const colsTraversed = cells.map(c => c.c);
  assert(JSON.stringify(colsTraversed) === JSON.stringify([4, 3, 2, 1, 0]), 'Horizontal (R->L): cells are consecutive in reverse [4, 3, 2, 1, 0]');
}

// 4. Vertical segment (top to bottom)
{
  const cells = collectCells(24, 10, 24, 230);
  assert(cells.length === 5, `Vertical (T->B): marks exactly 5 consecutive cells (got ${cells.length})`);
  const rowsTraversed = cells.map(c => c.r);
  assert(JSON.stringify(rowsTraversed) === JSON.stringify([0, 1, 2, 3, 4]), 'Vertical (T->B): cells are consecutive [0, 1, 2, 3, 4]');
}

// 5. Reversed vertical segment (bottom to top)
{
  const cells = collectCells(24, 230, 24, 10);
  assert(cells.length === 5, `Vertical (B->T): marks exactly 5 consecutive cells (got ${cells.length})`);
  const rowsTraversed = cells.map(c => c.r);
  assert(JSON.stringify(rowsTraversed) === JSON.stringify([4, 3, 2, 1, 0]), 'Vertical (B->T): cells are consecutive in reverse [4, 3, 2, 1, 0]');
}

// 6. Fast diagonal swipe (no gaps test)
{
  // Diagonal segment from (10, 10) to (200, 200)
  const cells = collectCells(10, 10, 200, 200);
  assert(cells.length >= 5, `Diagonal segment: marks continuous cells (got ${cells.length})`);
  // Verify adjacency (no skips greater than 1 in either col or row)
  let noGaps = true;
  for (let i = 1; i < cells.length; i++) {
    const dC = Math.abs(cells[i].c - cells[i - 1].c);
    const dR = Math.abs(cells[i].r - cells[i - 1].r);
    if (dC > 1 || dR > 1) {
      noGaps = false;
      break;
    }
  }
  assert(noGaps, 'Diagonal segment: contiguous with zero gaps between consecutive cells');
}

// 7. Fast horizontal flick (high velocity single pointermove event)
{
  // Moving 800px in one frame
  const cells = collectCells(5, 50, 805, 50);
  const startCol = 0;
  const endCol = Math.floor(805 / 48); // 16
  assert(cells.length === (endCol - startCol + 1), `Fast horizontal flick: marks all ${endCol - startCol + 1} cells across 800px sweep`);
  const allConsecutive = cells.every((cell, idx) => cell.c === idx && cell.r === 1);
  assert(allConsecutive, 'Fast horizontal flick: every single intermediate cell is hit without omission');
}

// 8. Diagonal corner crossing (supercover)
{
  // Segment from (40, 40) to (56, 56) directly crossing vertex at (48, 48)
  const cells = collectCells(40, 40, 56, 56);
  assert(cells.length >= 2, `Corner vertex crossing: marked ${cells.length} cells`);
  // Must include [0,0] and [1,1]
  const hasStart = cells.some(c => c.c === 0 && c.r === 0);
  const hasEnd = cells.some(c => c.c === 1 && c.r === 1);
  assert(hasStart && hasEnd, 'Corner crossing: connects start and end cells');
}

console.log('\n----------------------------------------------------------------');
console.log(`SUMMARY: ${passedCount}/${testCount} tests passed.`);
if (allPassed) {
  console.log('STATUS: ALL GRID TRAVERSAL TESTS PASSED SUCCESSFULLY!\n');
} else {
  console.error('STATUS: TRAVERSAL TEST SUITE FAILED!\n');
  process.exit(1);
}
