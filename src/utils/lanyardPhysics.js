/**
 * Pure physics and math helper functions for LanyardBadge interaction.
 * Provides rubber-band resistance, strap geometry calculations, and viewport clamping.
 * Fully decoupled from DOM and React state for zero-overhead unit testing.
 *
 * SIGN CONVENTION FOR CSS ROTATION:
 * CSS rotate() is clockwise-positive. For a strap hanging DOWN from a top-center pivot (0, 0),
 * rotating clockwise (+) moves the bottom point (0, L) toward -x (left):
 *   x' = -L * sin(theta)
 *   y' =  L * cos(theta)
 * Therefore, displacing the lower end to the right (+dx > 0) requires a NEGATIVE rotation:
 *   strapAngle = -atan2(dx, REST + dy) (in degrees: negative for right drag, positive for left drag).
 * This guarantees that applying CSS rotate(strapAngle) around the top pivot lands the bottom-centre
 * of the strap precisely at the card anchor point (dx, REST + dy).
 *
 * The card follows the same geometric direction (bottom swings toward the pointer side),
 * scaled by CARD_FOLLOW:
 *   targetCardAngle = strapAngle * CARD_FOLLOW
 */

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
export function calculateDragY(deltaY, maxDragDown = 120, maxDragUp = 60) {
  if (deltaY >= 0) {
    return rubberBandDistance(deltaY, maxDragDown, 0.007);
  }
  return -rubberBandDistance(-deltaY, maxDragUp, 0.012);
}

/**
 * Pure strap geometry calculation for each frame.
 *
 * Given displacements dx and dy from rest position (0, restLength):
 * - endpoint = (dx, restLength + dy)
 * - strapLength = min(maxLength, hypot(endpoint.x, endpoint.y))
 * - strapAngle = -atan2(dx, endpoint.y) in degrees (CSS clockwise convention)
 *
 * @param {number} dx - Horizontal displacement of lower end from pivot
 * @param {number} dy - Vertical displacement of lower end from rest position
 * @param {number} [restLength=160] - Rest length of lanyard in CSS px
 * @param {number} [maxLength=340] - Hard cap on maximum strap length in CSS px
 * @returns {{ endpoint: { x: number, y: number }, strapLength: number, strapAngle: number }}
 */
export function calculateStrapGeometry(dx, dy, restLength = 160, maxLength = 340) {
  const endpointY = restLength + dy;
  const endpoint = { x: dx, y: endpointY };
  const rawHypot = Math.hypot(dx, endpointY);
  // During entrance drop-in (when endpointY <= 0), the clamp is bypassed so the strap connects with 0 gap
  const strapLength = endpointY <= 0 ? rawHypot : Math.min(maxLength, rawHypot);

  // CSS clockwise-positive rotation:
  // Displacing lower end to right (+dx) requires negative rotation (-atan2)
  // Displacing lower end to left (-dx) requires positive rotation (+atan2)
  const strapAngleRad = dx === 0 ? 0 : -Math.atan2(dx, endpointY);
  const strapAngle = strapAngleRad === 0 ? 0 : strapAngleRad * (180 / Math.PI);

  return {
    endpoint,
    strapLength,
    strapAngle,
  };
}

/**
 * Clamps horizontal displacement dx so the card never leaves the viewport.
 * Guarantees a minimum margin of `margin` px to both left and right edges.
 *
 * @param {number} dx - Proposed horizontal displacement
 * @param {number} anchorX - Viewport X coordinate of the lanyard anchor at rest
 * @param {number} cardWidth - Displayed card width in CSS px (e.g. 260)
 * @param {number} viewportWidth - Current window innerWidth in CSS px
 * @param {number} [margin=8] - Minimum distance in px to viewport bounds
 * @returns {number} Clamped dx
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
