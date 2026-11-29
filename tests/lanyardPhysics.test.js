import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  rubberBandDistance,
  calculateDragX,
  calculateDragY,
  calculateStrapGeometry,
  clampCardDx,
} from '../src/utils/lanyardPhysics.js';

test('clamp() restricts value within [min, max] range', () => {
  assert.equal(clamp(10, 0, 20), 10);
  assert.equal(clamp(-5, 0, 20), 0);
  assert.equal(clamp(25, 0, 20), 20);
  assert.equal(clamp(0, 0, 20), 0);
  assert.equal(clamp(20, 0, 20), 20);
  // Inverted min and max
  assert.equal(clamp(15, 20, 10), 15);
});

test('rubberBandDistance() produces smooth asymptotic resistance', () => {
  assert.equal(rubberBandDistance(0, 100), 0);
  assert.equal(rubberBandDistance(-10, 100), 0);

  const d1 = rubberBandDistance(50, 100);
  const d2 = rubberBandDistance(100, 100);
  const d3 = rubberBandDistance(500, 100);
  const d4 = rubberBandDistance(5000, 100);

  // Monotonically increasing
  assert.ok(d1 < d2, 'd1 should be less than d2');
  assert.ok(d2 < d3, 'd2 should be less than d3');
  assert.ok(d3 < d4, 'd3 should be less than d4');

  // Must strictly stay below maxLimit
  assert.ok(d4 < 100, 'd4 must strictly remain below limit');
  assert.ok(d4 > 90, 'd4 should approach limit asymptotically');
});

test('calculateDragX() handles horizontal rubber-band symmetrically within MAX_DRAG_X', () => {
  const MAX_DRAG_X = 180;
  // At rest
  assert.equal(calculateDragX(0, MAX_DRAG_X), 0);

  // Positive drag (right)
  const rightSmall = calculateDragX(50, MAX_DRAG_X);
  const rightMedium = calculateDragX(200, MAX_DRAG_X);
  const rightHard = calculateDragX(1000, MAX_DRAG_X);
  const rightExtreme = calculateDragX(10000, MAX_DRAG_X);

  assert.ok(rightSmall > 0 && rightSmall < 50);
  assert.ok(rightSmall < rightMedium);
  assert.ok(rightMedium < rightHard);
  assert.ok(rightHard < MAX_DRAG_X, 'Right drag must never exceed MAX_DRAG_X');
  assert.ok(rightExtreme < MAX_DRAG_X, 'Extreme right drag must strictly stay below MAX_DRAG_X');

  // Negative drag (left) - must be exact inverse of right drag (symmetric)
  const leftSmall = calculateDragX(-50, MAX_DRAG_X);
  const leftMedium = calculateDragX(-200, MAX_DRAG_X);
  const leftHard = calculateDragX(-1000, MAX_DRAG_X);

  assert.equal(leftSmall, -rightSmall);
  assert.equal(leftMedium, -rightMedium);
  assert.equal(leftHard, -rightHard);
  assert.ok(leftHard > -MAX_DRAG_X, 'Left drag must strictly stay above -MAX_DRAG_X');
});

test('calculateDragY() handles downward pull and upward slack correctly', () => {
  const MAX_DRAG_DOWN = 120;
  const MAX_DRAG_UP = 60;

  // At rest
  assert.equal(calculateDragY(0, MAX_DRAG_DOWN, MAX_DRAG_UP), 0);

  // Downward stretch (max ~120px)
  const stretchSmall = calculateDragY(50, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const stretchMedium = calculateDragY(150, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const stretchHard = calculateDragY(600, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const stretchExtreme = calculateDragY(3000, MAX_DRAG_DOWN, MAX_DRAG_UP);

  assert.ok(stretchSmall > 0 && stretchSmall < 50);
  assert.ok(stretchSmall < stretchMedium);
  assert.ok(stretchMedium < stretchHard);
  assert.ok(stretchHard < MAX_DRAG_DOWN, 'Stretch must never exceed MAX_DRAG_DOWN');
  assert.ok(stretchExtreme < MAX_DRAG_DOWN, 'Extreme stretch must never exceed MAX_DRAG_DOWN');

  // Upward slack (max ~60px rise)
  const slackSmall = calculateDragY(-30, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const slackHard = calculateDragY(-400, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const slackExtreme = calculateDragY(-2000, MAX_DRAG_DOWN, MAX_DRAG_UP);

  assert.ok(slackSmall < 0 && slackSmall > -30);
  assert.ok(slackHard < slackSmall);
  assert.ok(slackHard > -MAX_DRAG_UP, 'Slack must never exceed -MAX_DRAG_UP rise');
  assert.ok(slackExtreme > -MAX_DRAG_UP, 'Extreme slack must never exceed -MAX_DRAG_UP rise');
});

test('calculateStrapGeometry() calculates exact angle, length, and clamps at STRAP_MAX_LENGTH', () => {
  const REST = 160;
  const MAX_LENGTH = 340;

  // 1. At rest: dx = 0, dy = 0
  const geoRest = calculateStrapGeometry(0, 0, REST, MAX_LENGTH);
  assert.deepEqual(geoRest.endpoint, { x: 0, y: 160 });
  assert.equal(geoRest.strapLength, 160);
  assert.equal(geoRest.strapAngle, 0);

  // 4. dx = 0, dy = +120 (stretched down)
  const geoDown = calculateStrapGeometry(0, 120, REST, MAX_LENGTH);
  assert.deepEqual(geoDown.endpoint, { x: 0, y: 280 });
  assert.equal(geoDown.strapLength, 280);
  assert.equal(geoDown.strapAngle, 0);

  // 5. dx = 0, dy = -60 (pushed up)
  const geoUp = calculateStrapGeometry(0, -60, REST, MAX_LENGTH);
  assert.deepEqual(geoUp.endpoint, { x: 0, y: 100 });
  assert.equal(geoUp.strapLength, 100);
  assert.equal(geoUp.strapAngle, 0);

  // 6. STRAP_MAX_LENGTH clamp when hypot exceeds 340 (e.g. dx = 300, dy = 200 => hypot ~468.6)
  const geoExtreme = calculateStrapGeometry(300, 200, REST, MAX_LENGTH);
  assert.deepEqual(geoExtreme.endpoint, { x: 300, y: 360 });
  assert.equal(geoExtreme.strapLength, MAX_LENGTH, 'Strap length must be clamped to STRAP_MAX_LENGTH (340)');
  assert.ok(geoExtreme.strapLength <= 340);
});

test('CSS rotation about top pivot lands strap bottom-centre within 0.5px of card anchor (dx, REST + dy)', () => {
  const REST = 160;
  const MAX_LENGTH = 340;
  const dxValues = [-180, -90, 0, 90, 180];
  const dyValues = [-60, 0, 120];

  for (const dx of dxValues) {
    for (const dy of dyValues) {
      const { strapLength, strapAngle } = calculateStrapGeometry(dx, dy, REST, MAX_LENGTH);
      // CSS rotation convention around pivot (0, 0):
      // Initial point: (0, strapLength)
      // Rotated point:
      // x = -strapLength * sin(strapAngle * PI / 180)
      // y = strapLength * cos(strapAngle * PI / 180)
      const rad = strapAngle * (Math.PI / 180);
      const rotatedX = -strapLength * Math.sin(rad);
      const rotatedY = strapLength * Math.cos(rad);

      const targetX = dx;
      const targetY = REST + dy;

      const dist = Math.hypot(rotatedX - targetX, rotatedY - targetY);
      assert.ok(
        dist <= 0.5,
        `Strap end at (dx=${dx}, dy=${dy}) failed attachment: rotated to (${rotatedX.toFixed(2)}, ${rotatedY.toFixed(2)}) but card anchor is at (${targetX}, ${targetY}), distance=${dist.toFixed(2)}px > 0.5px`
      );
    }
  }
});

test('clampCardDx() maintains minimum 8px margin from viewport edges', () => {
  const cardWidth = 260;
  const viewportWidth = 1440;
  const margin = 8;
  const anchorX = 1300; // Near right side of viewport

  const clampedRest = clampCardDx(0, anchorX, cardWidth, viewportWidth, margin);
  assert.equal(clampedRest, 0);

  const clampedRightOverflow = clampCardDx(50, anchorX, cardWidth, viewportWidth, margin);
  assert.equal(clampedRightOverflow, 2);

  const clampedLeftOverflow = clampCardDx(-1500, anchorX, cardWidth, viewportWidth, margin);
  assert.equal(clampedLeftOverflow, -1162);

  const rightEdge = anchorX + clampedRightOverflow + cardWidth / 2;
  assert.equal(rightEdge, viewportWidth - margin);

  const leftEdge = anchorX + clampedLeftOverflow - cardWidth / 2;
  assert.equal(leftEdge, margin);
});
