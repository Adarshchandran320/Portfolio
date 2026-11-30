import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  rubberBandDistance,
  calculateDragX,
  calculateDragY,
  calculatePendulumAngle,
  getTransformedPendulumPoint,
  clampAngleToViewport,
  calculateStrapGeometry,
  SPRING_ANGLE,
  SPRING_Y,
  MAX_ANGLE,
  MAX_DRAG_DOWN,
  MAX_DRAG_UP,
  PIVOT_Y_OFFSET,
  BADGE_WIDTH,
  BADGE_HEIGHT,
  REST_HEIGHT,
} from '../src/utils/lanyardPhysics.js';

test('constants are properly defined with correct values', () => {
  assert.deepEqual(SPRING_ANGLE, { stiffness: 60, damping: 5, mass: 1 });
  assert.deepEqual(SPRING_Y, { stiffness: 180, damping: 8, mass: 1 });
  assert.equal(MAX_ANGLE, 25);
  assert.equal(MAX_DRAG_DOWN, 120);
  assert.equal(MAX_DRAG_UP, 60);
  assert.equal(PIVOT_Y_OFFSET, 200);
  assert.equal(BADGE_WIDTH, 260);
  assert.equal(BADGE_HEIGHT, 874.5);
  assert.equal(REST_HEIGHT, 674.5);
});

test('calculatePendulumAngle() implements CSS sign convention and rubber-bands beyond 25 degrees', () => {
  // At center
  assert.equal(calculatePendulumAngle(0, 400), 0);

  // Pointer to the RIGHT (deltaX > 0) -> NEGATIVE angle in CSS rotate convention
  const rightAngle = calculatePendulumAngle(100, 400);
  assert.ok(rightAngle < 0, `Pointer to right (+100) must produce negative angle, got ${rightAngle}`);

  // Pointer to the LEFT (deltaX < 0) -> POSITIVE angle in CSS rotate convention
  const leftAngle = calculatePendulumAngle(-100, 400);
  assert.ok(leftAngle > 0, `Pointer to left (-100) must produce positive angle, got ${leftAngle}`);
  assert.equal(Math.abs(leftAngle), Math.abs(rightAngle), 'Angles must be symmetric for symmetric pointer displacement');

  // Hard drag beyond 25 degrees rubber-bands smoothly
  const hardRight = calculatePendulumAngle(800, 300); // atan2(800, 300) is ~69 degrees
  assert.ok(hardRight < -25, 'Hard drag must exceed 25 degrees');
  assert.ok(hardRight > -35, 'Hard drag must be rubber-banded within max angle + max extra (~35 deg)');

  const hardLeft = calculatePendulumAngle(-800, 300);
  assert.ok(hardLeft > 25, 'Hard left drag must exceed 25 degrees');
  assert.ok(hardLeft < 35, 'Hard left drag must be rubber-banded within max angle + max extra (~35 deg)');
  assert.equal(hardLeft, -hardRight, 'Rubber-banded angles must remain symmetric');
});

test('Single-image pendulum: card centre lies on circle around pivot within 0.5px for any displacement', () => {
  // Test across multiple radii and pointer positions
  const radii = [400, 500, 674.5, 750];
  const deltaXValues = [-400, -200, -50, 0, 50, 200, 400];
  const deltaYValues = [200, 400, 600];

  for (const R of radii) {
    for (const dx of deltaXValues) {
      for (const dy of deltaYValues) {
        const angle = calculatePendulumAngle(dx, dy);
        const transformed = getTransformedPendulumPoint(R, angle);

        // Distance from pivot (0, 0) to transformed point
        const distDiff = Math.abs(transformed.distance - R);
        assert.ok(
          distDiff <= 0.5,
          `At R=${R}, dx=${dx}, dy=${dy}, angle=${angle.toFixed(2)}: distance ${transformed.distance.toFixed(4)} deviates from R by ${distDiff.toFixed(4)}px > 0.5px`
        );

        // Sign convention verification:
        // If dx > 0 (pointer right), card must be displaced to positive X (x > 0)
        if (dx > 0) {
          assert.ok(
            transformed.x > 0,
            `For dx=${dx} > 0, transformed.x must be > 0 (swung right), got ${transformed.x}`
          );
        } else if (dx < 0) {
          assert.ok(
            transformed.x < 0,
            `For dx=${dx} < 0, transformed.x must be < 0 (swung left), got ${transformed.x}`
          );
        }
      }
    }
  }
});

test('clampAngleToViewport() keeps badge within viewport with >= 8px margin', () => {
  const R = REST_HEIGHT;
  const cardWidth = BADGE_WIDTH;
  const viewportWidth = 1440;
  const anchorX = 1300; // Near right side

  // Angle swinging right (negative angle) could push card past right margin (1432px)
  const extremeRightAngle = -25;
  const clampedAngle = clampAngleToViewport(extremeRightAngle, R, anchorX, cardWidth, viewportWidth, 8);

  const rad = clampedAngle * (Math.PI / 180);
  const halfW = cardWidth / 2;
  const maxX = anchorX + Math.max(
    halfW * Math.cos(rad) - R * Math.sin(rad),
    -halfW * Math.cos(rad) - R * Math.sin(rad)
  );

  assert.ok(
    maxX <= viewportWidth - 8 + 0.1,
    `Max X ${maxX} must be within right viewport bound ${viewportWidth - 8}`
  );
});

test('clamp() restricts value within [min, max] range', () => {
  assert.equal(clamp(10, 0, 20), 10);
  assert.equal(clamp(-5, 0, 20), 0);
  assert.equal(clamp(25, 0, 20), 20);
  assert.equal(clamp(0, 0, 20), 0);
  assert.equal(clamp(20, 0, 20), 20);
  assert.equal(clamp(15, 20, 10), 15);
});

test('rubberBandDistance() produces smooth asymptotic resistance', () => {
  assert.equal(rubberBandDistance(0, 100), 0);
  assert.equal(rubberBandDistance(-10, 100), 0);

  const d1 = rubberBandDistance(50, 100);
  const d2 = rubberBandDistance(100, 100);
  const d3 = rubberBandDistance(500, 100);
  const d4 = rubberBandDistance(5000, 100);

  assert.ok(d1 < d2, 'd1 should be less than d2');
  assert.ok(d2 < d3, 'd2 should be less than d3');
  assert.ok(d3 < d4, 'd3 should be less than d4');
  assert.ok(d4 < 100, 'd4 must strictly remain below limit');
  assert.ok(d4 > 90, 'd4 should approach limit asymptotically');
});

test('calculateDragX() handles horizontal rubber-band symmetrically within MAX_DRAG_X', () => {
  const MAX_DRAG_X = 180;
  assert.equal(calculateDragX(0, MAX_DRAG_X), 0);

  const rightSmall = calculateDragX(50, MAX_DRAG_X);
  const rightMedium = calculateDragX(200, MAX_DRAG_X);
  const rightHard = calculateDragX(1000, MAX_DRAG_X);
  const rightExtreme = calculateDragX(10000, MAX_DRAG_X);

  assert.ok(rightSmall > 0 && rightSmall < 50);
  assert.ok(rightSmall < rightMedium);
  assert.ok(rightMedium < rightHard);
  assert.ok(rightHard < MAX_DRAG_X, 'Right drag must never exceed MAX_DRAG_X');
  assert.ok(rightExtreme < MAX_DRAG_X, 'Extreme right drag must strictly stay below MAX_DRAG_X');

  const leftSmall = calculateDragX(-50, MAX_DRAG_X);
  const leftMedium = calculateDragX(-200, MAX_DRAG_X);
  const leftHard = calculateDragX(-1000, MAX_DRAG_X);

  assert.equal(leftSmall, -rightSmall);
  assert.equal(leftMedium, -rightMedium);
  assert.equal(leftHard, -rightHard);
  assert.ok(leftHard > -MAX_DRAG_X, 'Left drag must strictly stay above -MAX_DRAG_X');
});

test('calculateDragY() handles downward pull and upward slack correctly', () => {
  assert.equal(calculateDragY(0, MAX_DRAG_DOWN, MAX_DRAG_UP), 0);

  const stretchSmall = calculateDragY(50, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const stretchMedium = calculateDragY(150, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const stretchHard = calculateDragY(600, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const stretchExtreme = calculateDragY(3000, MAX_DRAG_DOWN, MAX_DRAG_UP);

  assert.ok(stretchSmall > 0 && stretchSmall < 50);
  assert.ok(stretchSmall < stretchMedium);
  assert.ok(stretchMedium < stretchHard);
  assert.ok(stretchHard < MAX_DRAG_DOWN, 'Stretch must never exceed MAX_DRAG_DOWN');
  assert.ok(stretchExtreme < MAX_DRAG_DOWN, 'Extreme stretch must never exceed MAX_DRAG_DOWN');

  const slackSmall = calculateDragY(-30, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const slackHard = calculateDragY(-400, MAX_DRAG_DOWN, MAX_DRAG_UP);
  const slackExtreme = calculateDragY(-2000, MAX_DRAG_DOWN, MAX_DRAG_UP);

  assert.ok(slackSmall < 0 && slackSmall > -30);
  assert.ok(slackHard < slackSmall);
  assert.ok(slackHard > -MAX_DRAG_UP, 'Slack must never exceed -MAX_DRAG_UP rise');
  assert.ok(slackExtreme > -MAX_DRAG_UP, 'Extreme slack must never exceed -MAX_DRAG_UP rise');
});

test('calculateStrapGeometry() legacy compatibility holds', () => {
  const geoRest = calculateStrapGeometry(0, 0, 160, 340);
  assert.deepEqual(geoRest.endpoint, { x: 0, y: 160 });
  assert.equal(geoRest.strapLength, 160);
  assert.equal(geoRest.strapAngle, 0);
});
