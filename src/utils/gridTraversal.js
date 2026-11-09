/**
 * Supercover DDA / Amanatides-Woo Grid Line Segment Traversal
 * Traverses all cells touched by a continuous segment from (x0, y0) to (x1, y1).
 * Guarantees zero gaps on fast diagonal, horizontal, vertical, and sub-cell flicks.
 *
 * @param {number} x0 - Start x in canvas coordinate space
 * @param {number} y0 - Start y in canvas coordinate space
 * @param {number} x1 - End x in canvas coordinate space
 * @param {number} y1 - End y in canvas coordinate space
 * @param {number} cellSize - Width/height of square cell (e.g. 48)
 * @param {number} cols - Total grid columns
 * @param {number} rows - Total grid rows
 * @param {(col: number, row: number) => void} onCell - Callback for each crossed cell
 */
export function traverseGridSegment(x0, y0, x1, y1, cellSize, cols, rows, onCell) {
  if (cols <= 0 || rows <= 0 || cellSize <= 0) return;

  const clampCol = (c) => Math.max(0, Math.min(cols - 1, c));
  const clampRow = (r) => Math.max(0, Math.min(rows - 1, r));

  const c0 = clampCol(Math.floor(x0 / cellSize));
  const r0 = clampRow(Math.floor(y0 / cellSize));
  const c1 = clampCol(Math.floor(x1 / cellSize));
  const r1 = clampRow(Math.floor(y1 / cellSize));

  // 1. Same-cell early exit
  if (c0 === c1 && r0 === r1) {
    onCell(c0, r0);
    return;
  }

  // Mark starting cell
  onCell(c0, r0);

  const dx = x1 - x0;
  const dy = y1 - y0;

  const stepX = dx > 0 ? 1 : (dx < 0 ? -1 : 0);
  const stepY = dy > 0 ? 1 : (dy < 0 ? -1 : 0);

  // Time parameter t (0 to 1) to cross the next vertical / horizontal boundary
  let tMaxX = stepX > 0
    ? ((c0 + 1) * cellSize - x0) / dx
    : (stepX < 0 ? (c0 * cellSize - x0) / dx : Infinity);

  let tMaxY = stepY > 0
    ? ((r0 + 1) * cellSize - y0) / dy
    : (stepY < 0 ? (r0 * cellSize - y0) / dy : Infinity);

  const tDeltaX = stepX !== 0 ? cellSize / Math.abs(dx) : Infinity;
  const tDeltaY = stepY !== 0 ? cellSize / Math.abs(dy) : Infinity;

  let c = c0;
  let r = r0;

  // Safety bound: maximum Manhattan cell distance plus diagonal cushion
  const maxSteps = Math.abs(c1 - c0) + Math.abs(r1 - r0) + 4;
  let steps = 0;
  const EPSILON = 1e-6;

  while ((c !== c1 || r !== r1) && steps < maxSteps) {
    steps++;

    if (Math.abs(tMaxX - tMaxY) < EPSILON) {
      // Ray passes directly through a corner vertex:
      // Supercover DDA includes both neighboring orthogonal cells to guarantee no diagonal leaks
      if (stepX !== 0 && c + stepX >= 0 && c + stepX < cols) {
        onCell(c + stepX, r);
      }
      if (stepY !== 0 && r + stepY >= 0 && r + stepY < rows) {
        onCell(c, r + stepY);
      }
      c += stepX;
      r += stepY;
      tMaxX += tDeltaX;
      tMaxY += tDeltaY;
    } else if (tMaxX < tMaxY) {
      c += stepX;
      tMaxX += tDeltaX;
    } else {
      r += stepY;
      tMaxY += tDeltaY;
    }

    if (c >= 0 && c < cols && r >= 0 && r < rows) {
      onCell(c, r);
    }
  }

  // Ensure end cell is always marked even with floating-point boundary imprecision
  if (c !== c1 || r !== r1) {
    onCell(c1, r1);
  }
}
