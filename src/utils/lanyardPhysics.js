/**
 * Pure physics and math helper functions for LanyardBadge interaction.
 * Provides rubber-band resistance, pendulum rotation geometry, and viewport clamping.
 * Fully decoupled from DOM and React state for zero-overhead unit testing.
 *
 * SIGN CONVENTION FOR CSS ROTATION (SINGLE-IMAGE PENDULUM):
 * CSS rotate() is clockwise-positive.
 * In screen coordinates (+X right, +Y down), a body suspended downwards from a pivot at (0, 0)
 * rotates according to the clockwise 2D rotation matrix:
 *   x' = -y * sin(theta) + x * cos(theta)
 *   y' =  y * cos(theta) + x * sin(theta)
 * For a point on the central axis (x = 0, y = R > 0):
 *   x' = -R * sin(theta)
 *   y' =  R * cos(theta)
 * Therefore:
 * - When pointer moves to the RIGHT (deltaX = pointerX - pivotX > 0), the card must swing RIGHT (x' > 0).
 *   Since -R * sin(theta) > 0 requires sin(theta) < 0, theta must be NEGATIVE.
 *   angle = -atan2(deltaX, deltaY)  (in degrees: negative for right drag, positive for left drag).
 * - When pointer moves to the LEFT (deltaX < 0), angle is POSITIVE, swinging the card to the left (x' < 0).
 */

// Named physical constants for tuning
export const SPRING_ANGLE = { stiffness: 60, damping: 5, mass: 1 };
export const SPRING_Y = { stiffness: 180, damping: 8, mass: 1 };
export const MAX_ANGLE = 25; // degrees
export const MAX_DRAG_DOWN = 120; // css px along strap axis
export const MAX_DRAG_UP = 60; // css px along strap axis
export const PIVOT_Y_OFFSET = 200; // css px from top of badge-long.webp to pivot
export const BADGE_WIDTH = 260; // display css width
export const BADGE_HEIGHT = 874.5; // display css height (1749 / 2)
export const REST_HEIGHT = 674.5; // display css height below pivot at rest (874.5 - 200)

/**
 * Clamps a number between a minimum and maximum value.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  if (min > max) {
    const temp = min;
    min = max;
    max = temp;
  }
  return Math.min(Math.max(value, min), max);
}

/**
 * Non-linear asymptotic rubber-band resistance mapping.
 * Commonly used in UI physics (iOS scroll, spring pulls).
 * Maps an unbounded input delta into an asymptotically bounded displacement.
 *
 * @param {number} distance - The raw distance pulled past threshold (>= 0)
 * @param {number} maxLimit - The maximum asymptotic extension bound
 * @param {number} [constant=0.007] - Resistance curvature coefficient
 * @returns {number}
 */
export function rubberBandDistance(distance, maxLimit, constant = 0.007) {
  if (distance <= 0) return 0;
  // Formula: limit * (1 - 1 / (1 + distance * constant))
  return maxLimit * (1 - 1 / (1 + distance * constant));
}

/**
 * Pure pendulum angle calculation from pointer delta relative to pivot.
 * Uses CSS clockwise-positive convention:
 * pointer to the right (deltaX > 0) -> negative angle.
 * pointer to the left (deltaX < 0) -> positive angle.
 * Rubber-bands smoothly beyond maxAngleDeg.
 *
 * @param {number} deltaX - pointerX - pivotX
 * @param {number} deltaY - pointerY - pivotY
 * @param {number} [maxAngleDeg=25] - Clamped limit before rubber-banding
 * @param {number} [maxExtraDeg=10] - Asymptotic rubber-band extension beyond limit
 * @returns {number} Angle in degrees (CSS sign convention)
 */
export function calculatePendulumAngle(deltaX, deltaY, maxAngleDeg = MAX_ANGLE, maxExtraDeg = 10) {
  if (deltaX === 0) return 0;
  // Use positive effective Y (badge hangs down)
  const effectiveY = Math.max(deltaY, 1);
  const rawAngleRad = -Math.atan2(deltaX, effectiveY);
  const rawAngleDeg = rawAngleRad * (180 / Math.PI);

  const sign = rawAngleDeg >= 0 ? 1 : -1;
  const absDeg = Math.abs(rawAngleDeg);

  if (absDeg <= maxAngleDeg) {
    return rawAngleDeg;
  }

  const excess = absDeg - maxAngleDeg;
  const dampedExcess = rubberBandDistance(excess, maxExtraDeg, 0.04);
  return sign * (maxAngleDeg + dampedExcess);
}

/**
 * Calculates the transformed coordinates of a point at distance R along the strap axis
 * under CSS clockwise rotation by angleDeg degrees around pivot (0, 0).
 *
 * @param {number} R - Distance along strap axis from pivot
 * @param {number} angleDeg - CSS rotation angle in degrees
 * @returns {{ x: number, y: number, distance: number }}
 */
export function getTransformedPendulumPoint(R, angleDeg) {
  const rad = angleDeg * (Math.PI / 180);
  // CSS clockwise rotation on initial point (0, R):
  // x' = -R * sin(rad)
  // y' =  R * cos(rad)
  const x = -R * Math.sin(rad);
  const y = R * Math.cos(rad);
  const distance = Math.hypot(x, y);
  return { x, y, distance };
}

/**
 * Clamps rotation angle so the badge card body stays within viewport bounds with minimum margin.
 *
 * @param {number} angleDeg - Proposed pendulum angle in degrees
 * @param {number} R - Distance to bottom of card (e.g. REST_HEIGHT = 674.5)
 * @param {number} anchorX - Viewport X coordinate of the pivot at rest
 * @param {number} cardWidth - Width of the badge (260px)
 * @param {number} viewportWidth - Current viewport innerWidth
 * @param {number} [margin=8] - Minimum pixel distance to viewport edge
 * @returns {number} Viewport-clamped angle in degrees
 */
export function clampAngleToViewport(angleDeg, R, anchorX, cardWidth, viewportWidth, margin = 8) {
  const halfW = cardWidth / 2;
  const rad = angleDeg * (Math.PI / 180);

  // Check the two bottom corners of the card rotated by angleDeg:
  // Corner 1: (+halfW, R), Corner 2: (-halfW, R)
  // x' = x0 * cos(rad) - y0 * sin(rad)
  const x1 = halfW * Math.cos(rad) - R * Math.sin(rad);
  const x2 = -halfW * Math.cos(rad) - R * Math.sin(rad);

  const minX = anchorX + Math.min(x1, x2);
  const maxX = anchorX + Math.max(x1, x2);

  // If within bounds, return original angle
  if (minX >= margin && maxX <= viewportWidth - margin) {
    return angleDeg;
  }

  // If hitting right edge (maxX > viewportWidth - margin)
  if (maxX > viewportWidth - margin) {
    // Rotating further negative swings card further right. We need a more positive angle.
    // Iteratively adjust angle until maxX <= viewportWidth - margin
    let safeAngle = angleDeg;
    for (let step = 0; step < 30; step++) {
      const curRad = safeAngle * (Math.PI / 180);
      const curMaxX = anchorX + Math.max(
        halfW * Math.cos(curRad) - R * Math.sin(curRad),
        -halfW * Math.cos(curRad) - R * Math.sin(curRad)
      );
      if (curMaxX <= viewportWidth - margin) break;
      safeAngle += 1; // move towards center / left
    }
    return safeAngle;
  }

  // If hitting left edge (minX < margin)
  if (minX < margin) {
    let safeAngle = angleDeg;
    for (let step = 0; step < 30; step++) {
      const curRad = safeAngle * (Math.PI / 180);
      const curMinX = anchorX + Math.min(
        halfW * Math.cos(curRad) - R * Math.sin(curRad),
        -halfW * Math.cos(curRad) - R * Math.sin(curRad)
      );
      if (curMinX >= margin) break;
      safeAngle -= 1; // move towards center / right
    }
    return safeAngle;
  }

  return angleDeg;
}

/**
 * Calculates horizontal rubber-band displacement for drag along X axis.
 * Symmetrical around 0: left drag yields negative displacement, right drag positive.
 *
 * @param {number} deltaX - Raw pointer X displacement
 * @param {number} [maxDragX=180] - Maximum asymptotic displacement in X
 * @param {number} [constant=0.007] - Curvature coefficient
 * @returns {number} Damped X displacement
 */
export function calculateDragX(deltaX, maxDragX = 180, constant = 0.007) {
  if (deltaX >= 0) {
    return rubberBandDistance(deltaX, maxDragX, constant);
  }
  return -rubberBandDistance(-deltaX, maxDragX, constant);
}

/**
 * Calculates vertical displacement along Y axis.
 * Pulling down (positive deltaY): extends with resistance up to maxDragDown (~120px).
 * Pushing up (negative deltaY): strap goes slack, badge rises up to maxDragUp (~60px).
 *
 * @param {number} deltaY - Raw pointer Y displacement
 * @param {number} [maxDragDown=120] - Max extension in pixels when pulling down
 * @param {number} [maxDragUp=60] - Max rise in pixels when pushing up
 * @returns {number} Resulting Y displacement
 */
export function calculateDragY(deltaY, maxDragDown = MAX_DRAG_DOWN, maxDragUp = MAX_DRAG_UP) {
  if (deltaY >= 0) {
    return rubberBandDistance(deltaY, maxDragDown, 0.007);
  }
  return -rubberBandDistance(-deltaY, maxDragUp, 0.012);
}

/**
 * Pure strap geometry calculation for backward-compatibility.
 */
export function calculateStrapGeometry(dx, dy, restLength = 160, maxLength = 340) {
  const endpointY = restLength + dy;
  const endpoint = { x: dx, y: endpointY };
  const rawHypot = Math.hypot(dx, endpointY);
  const strapLength = endpointY <= 0 ? rawHypot : Math.min(maxLength, rawHypot);

  const strapAngleRad = dx === 0 ? 0 : -Math.atan2(dx, endpointY);
  const strapAngle = strapAngleRad === 0 ? 0 : strapAngleRad * (180 / Math.PI);

  return {
    endpoint,
    strapLength,
    strapAngle,
  };
}

/**
 * Clamps horizontal displacement dx for legacy 2-body models.
 */
export function clampCardDx(dx, anchorX, cardWidth, viewportWidth, margin = 8) {
  const minDx = margin + cardWidth / 2 - anchorX;
  const maxDx = viewportWidth - margin - cardWidth / 2 - anchorX;
  if (minDx > maxDx) {
    return viewportWidth / 2 - anchorX;
  }
  return clamp(dx, minDx, maxDx);
}

// Backward-compatible alias for legacy calls
export const calculateStretch = calculateDragY;
