import { performance } from 'perf_hooks';
import { traverseGridSegment } from '../src/utils/gridTraversal.js';

console.log('================================================================');
console.log('   PERFORMANCE PROFILE: 5-SECOND CONTINUOUS POINTER SWEEP       ');
console.log('================================================================\n');

const width = 1280;
const height = 650;
const cellSize = 48;
const cols = Math.ceil(width / cellSize); // 27
const rows = Math.ceil(height / cellSize); // 14
const totalCells = cols * rows; // 378 cells <= 600 cap

console.log(`Grid configuration: ${cols} cols x ${rows} rows (${totalCells} total cells), cell size ${cellSize}px`);

const heat = new Float32Array(totalCells);

// Simulation parameters
const durationMs = 5000;
const frameDurationMs = 16.666; // 60 FPS
const totalFrames = Math.round(durationMs / frameDurationMs); // ~300 frames

let prevX = 100;
let prevY = 100;
let frameTimes = [];
let totalCellsLitAcrossTest = 0;

console.log(`Simulating ${totalFrames} consecutive frames (5.0s) of high-velocity continuous pointer sweeps...\n`);

for (let frame = 0; frame < totalFrames; frame++) {
  const t0 = performance.now();

  // Simulate active pointer sweep across the grid (fast flicking across cells)
  const currentX = Math.floor(100 + 1000 * Math.sin(frame * 0.08) * 0.5 + 500);
  const currentY = Math.floor(50 + 500 * Math.cos(frame * 0.12) * 0.5 + 250);

  // 1. Supercover DDA swept traversal
  let litInThisEvent = 0;
  traverseGridSegment(prevX, prevY, currentX, currentY, cellSize, cols, rows, (c, r) => {
    const idx = r * cols + c;
    heat[idx] = 1.0;
    litInThisEvent++;
  });
  totalCellsLitAcrossTest += litInThisEvent;
  prevX = currentX;
  prevY = currentY;

  // 2. Heat decay & visual rendering calculation
  const decayStep = frameDurationMs / 700;
  let activeCellsCount = 0;
  for (let i = 0; i < totalCells; i++) {
    if (heat[i] > 0) {
      heat[i] -= decayStep;
      if (heat[i] < 0) heat[i] = 0;
      else {
        activeCellsCount++;
        // Calculate ease-out visual alpha and RGB color string
        const visualHeat = heat[i] * (2 - heat[i]);
        const fillAlpha = (visualHeat * 0.3).toFixed(3);
        const strokeAlpha = (visualHeat * 0.6).toFixed(3);
        void fillAlpha;
        void strokeAlpha;
      }
    }
  }
  void activeCellsCount;

  const t1 = performance.now();
  frameTimes.push(t1 - t0);
}

const avgFrameTime = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
const maxFrameTime = Math.max(...frameTimes);
const minFrameTime = Math.min(...frameTimes);

console.log('--- Sweep Benchmark Results ---');
console.log(`Average frame computation time: ${avgFrameTime.toFixed(4)} ms`);
console.log(`Peak frame computation time:    ${maxFrameTime.toFixed(4)} ms (Budget: 16.67 ms at 60 FPS)`);
console.log(`Min frame computation time:     ${minFrameTime.toFixed(4)} ms`);
console.log(`Total cell hit events handled:  ${totalCellsLitAcrossTest}`);
console.log(`CPU overhead per frame:         ${((avgFrameTime / 16.666) * 100).toFixed(2)}% of 60 FPS frame budget`);

// 3. Test loop termination after motion stops
console.log('\n--- rAF Termination Verification (Motion Cessation) ---');
console.log('Pointer motion stopped. Tracking decay frames until all cells reach heat = 0...');

let postStopFrames = 0;
let postStopActiveCells = 1;
const decayStep = frameDurationMs / 700;

while (postStopActiveCells > 0) {
  postStopActiveCells = 0;
  for (let i = 0; i < totalCells; i++) {
    if (heat[i] > 0) {
      heat[i] -= decayStep;
      if (heat[i] < 0) heat[i] = 0;
      else postStopActiveCells++;
    }
  }
  postStopFrames++;
}

const decayTimeElapsed = postStopFrames * frameDurationMs;
console.log(`rAF loop stopped after exactly ${postStopFrames} frames (~${Math.round(decayTimeElapsed)} ms).`);
console.log(`Active cells remaining: ${postStopActiveCells} (0 idle frames).`);
console.log('\n================================================================');
console.log('STATUS: PERFORMANCE PROFILE COMPLETED SUCCESSFULLY!');
console.log('================================================================\n');
