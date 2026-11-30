import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import badgeLongWebp from '../../assets/badge/badge-long.webp';
import {
  SPRING_ANGLE,
  SPRING_Y,
  MAX_ANGLE,
  MAX_DRAG_DOWN,
  MAX_DRAG_UP,
  PIVOT_Y_OFFSET,
  BADGE_WIDTH,
  BADGE_HEIGHT,
  REST_HEIGHT,
  calculatePendulumAngle,
  clampAngleToViewport,
  calculateDragY,
} from '../../utils/lanyardPhysics';

// Re-export constants for external tuning and testing
export {
  SPRING_ANGLE,
  SPRING_Y,
  MAX_ANGLE,
  MAX_DRAG_DOWN,
  MAX_DRAG_UP,
  PIVOT_Y_OFFSET,
  BADGE_WIDTH,
  BADGE_HEIGHT,
  REST_HEIGHT,
};

// Module-level flag: plays entrance drop-in exactly once per full page load.
// Client-side route changes back to Home do not replay it.
let hasPlayedEntrance = false;

export default function LanyardBadge() {
  const [isVisible, setIsVisible] = useState(false);
  const [isStatic, setIsStatic] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [scale, setScale] = useState(1);
  const [isTooShort, setIsTooShort] = useState(false);

  const containerRef = useRef(null);

  // If first load without reduced-motion, start fully above viewport (-900px)
  const initialDy =
    !hasPlayedEntrance &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? -900
      : 0;

  // Motion values drive transforms directly with zero React re-renders per frame
  const angle = useMotionValue(0);
  const dy = useMotionValue(initialDy);

  // Drag interaction tracking refs
  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    pivotX: 0,
    pivotY: 0,
    lastAngle: 0,
    lastDy: 0,
    lastTime: 0,
    velocityAngle: 0,
    velocityDy: 0,
    springAngleAnim: null,
    springYAnim: null,
    entranceAngleAnim: null,
    entranceYAnim: null,
  });

  // Evaluate visibility rules and media queries:
  // Render badge only when: width >= 1280px AND pointer is fine.
  // Under reduced-motion, render static badge hanging straight with zero animation and no pointer events.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const widthQuery = window.matchMedia('(min-width: 1280px)');
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateVisibility = () => {
      const passesScreenAndPointer = widthQuery.matches && pointerQuery.matches;
      if (!passesScreenAndPointer) {
        setIsVisible(false);
        setIsStatic(false);
        return;
      }

      setIsVisible(true);
      setIsStatic(motionQuery.matches);
    };

    updateVisibility();

    widthQuery.addEventListener('change', updateVisibility);
    pointerQuery.addEventListener('change', updateVisibility);
    motionQuery.addEventListener('change', updateVisibility);

    return () => {
      widthQuery.removeEventListener('change', updateVisibility);
      pointerQuery.removeEventListener('change', updateVisibility);
      motionQuery.removeEventListener('change', updateVisibility);
    };
  }, []);

  // Entrance drop-in animation:
  // Plays once per full page load after hero text has rendered (idle callback with fallback).
  // Drops in with SPRING_Y and sideways swing with SPRING_ANGLE.
  useEffect(() => {
    if (hasPlayedEntrance || !isVisible || isStatic) {
      if (isStatic && dy.get() !== 0) dy.set(0);
      return;
    }

    hasPlayedEntrance = true;

    const triggerEntrance = () => {
      const randomSide = Math.random() > 0.5 ? 1 : -1;
      dragRef.current.entranceYAnim = animate(dy, 0, {
        type: 'spring',
        ...SPRING_Y,
      });
      dragRef.current.entranceAngleAnim = animate(angle, 0, {
        type: 'spring',
        ...SPRING_ANGLE,
        velocity: randomSide * 20, // initial angular swing velocity (~20 deg/s)
      });
    };

    let idleId = null;
    let timerId = null;

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(triggerEntrance, { timeout: 1500 });
    } else {
      timerId = setTimeout(triggerEntrance, 200);
    }

    const currentDrag = dragRef.current;
    return () => {
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timerId) clearTimeout(timerId);
      if (currentDrag.entranceYAnim) currentDrag.entranceYAnim.stop();
      if (currentDrag.entranceAngleAnim) currentDrag.entranceAngleAnim.stop();
    };
  }, [isVisible, isStatic, dy, angle]);

  // Scaling logic: Use the SHORTER of hero height and viewport height
  // Total badge rest height = REST_HEIGHT (674.5px).
  // Rest height must be <= 88% of shorter height.
  // If scale < 0.7, render nothing.
  useEffect(() => {
    if (!isVisible || typeof window === 'undefined') return;

    const heroElement = document.getElementById('hero') || containerRef.current?.closest('section');
    if (!heroElement) return;

    const evaluateScale = () => {
      const heroHeight = heroElement.getBoundingClientRect().height;
      if (heroHeight <= 0) return;

      const viewportHeight = window.innerHeight;
      const effectiveHeight = Math.min(heroHeight, viewportHeight);
      const maxAllowedHeight = effectiveHeight * 0.88;
      const computedScale = Math.min(1, maxAllowedHeight / REST_HEIGHT);

      if (computedScale < 0.7) {
        setIsTooShort(true);
      } else {
        setIsTooShort(false);
        setScale(computedScale);
      }
    };

    evaluateScale();

    const observer = new ResizeObserver(() => evaluateScale());
    observer.observe(heroElement);
    window.addEventListener('resize', evaluateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', evaluateScale);
    };
  }, [isVisible]);

  // Pointer event handlers for drag, rubber-band resistance, and flick release
  const handlePointerDown = (e) => {
    if (isStatic) return;

    // Stop ongoing spring animations on interaction
    if (dragRef.current.entranceYAnim) dragRef.current.entranceYAnim.stop();
    if (dragRef.current.entranceAngleAnim) dragRef.current.entranceAngleAnim.stop();
    if (dragRef.current.springAngleAnim) dragRef.current.springAngleAnim.stop();
    if (dragRef.current.springYAnim) dragRef.current.springYAnim.stop();

    try {
      e.target.setPointerCapture(e.pointerId);
    } catch {
      // Fallback if capture is not supported
    }

    let pX = window.innerWidth - BADGE_WIDTH / 2 - 32;
    let pY = 0;
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      pX = rect.left + rect.width / 2;
      pY = rect.top;
    }

    const now = performance.now();
    dragRef.current.isDragging = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.pivotX = pX;
    dragRef.current.pivotY = pY;
    dragRef.current.lastAngle = angle.get();
    dragRef.current.lastDy = dy.get();
    dragRef.current.lastTime = now;
    dragRef.current.velocityAngle = 0;
    dragRef.current.velocityDy = 0;

    setIsGrabbing(true);
    if (!hasInteracted) setHasInteracted(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.isDragging) return;

    const now = performance.now();
    const dt = Math.max((now - dragRef.current.lastTime) / 1000, 0.008);

    // Delta relative to pivot for angle calculation
    const deltaX = e.clientX - dragRef.current.pivotX;
    const deltaY = e.clientY - dragRef.current.pivotY;

    // Rigid pendulum angle calculation (with CSS sign convention & rubber band)
    const targetAngle = calculatePendulumAngle(deltaX, deltaY, MAX_ANGLE);

    // Viewport clamping: preserve >= 8px margin from window boundaries
    const clampedAngle = clampAngleToViewport(
      targetAngle,
      REST_HEIGHT,
      dragRef.current.pivotX,
      BADGE_WIDTH,
      window.innerWidth,
      8
    );

    // Vertical stretch / slack along strap's axis:
    // User dragging downward pulls the lanyard down; dragging upward produces slack
    const rawDeltaY = e.clientY - dragRef.current.startY;
    const targetDy = calculateDragY(rawDeltaY, MAX_DRAG_DOWN, MAX_DRAG_UP);

    // Track velocities for release flick
    const dAngle = clampedAngle - dragRef.current.lastAngle;
    const dDy = targetDy - dragRef.current.lastDy;
    dragRef.current.velocityAngle = dAngle / dt;
    dragRef.current.velocityDy = dDy / dt;

    dragRef.current.lastAngle = clampedAngle;
    dragRef.current.lastDy = targetDy;
    dragRef.current.lastTime = now;

    angle.set(clampedAngle);
    dy.set(targetDy);
  };

  const releaseBadge = (e) => {
    if (!dragRef.current.isDragging) return;
    dragRef.current.isDragging = false;
    setIsGrabbing(false);

    try {
      if (e && e.pointerId && e.target.hasPointerCapture(e.pointerId)) {
        e.target.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Fallback
    }

    // Feed release velocity into both springAngle and springY
    // Clamped to reasonable bounds to prevent unnatural overshoot on extreme flicks
    const velAngle = Math.max(Math.min(dragRef.current.velocityAngle, 450), -450);
    const velDy = Math.max(Math.min(dragRef.current.velocityDy, 1200), -1200);

    dragRef.current.springAngleAnim = animate(angle, 0, {
      type: 'spring',
      ...SPRING_ANGLE,
      velocity: velAngle,
    });

    dragRef.current.springYAnim = animate(dy, 0, {
      type: 'spring',
      ...SPRING_Y,
      velocity: velDy,
    });
  };

  if (!isVisible || isTooShort) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        width: `${BADGE_WIDTH}px`,
        height: `${REST_HEIGHT}px`,
        transform: `scale(${scale})`,
        transformOrigin: '50% 0%',
      }}
      className="absolute top-0 right-[2%] xl:right-[3%] 2xl:right-[6%] z-20 pointer-events-none select-none"
    >
      {/* 
        RIGID PENDULUM ELEMENT:
        - Pivot is at 50% horizontally and 200px (css) from the image top edge.
        - Positioned so the pivot sits on the hero's top edge (top: 0).
        - Whole image rotates about the pivot by `angle` (CSS clockwise convention).
      */}
      <motion.div
        data-testid="badge-pendulum"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${BADGE_WIDTH}px`,
          height: `${REST_HEIGHT}px`,
          transformOrigin: '50% 0px',
          rotate: isStatic ? 0 : angle,
        }}
      >
        {/*
          AXIAL TRANSLATION ELEMENT:
          - Translates the whole image along its own rotated axis by `dy` for stretch/slack.
        */}
        <motion.div
          data-testid="badge-axial"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${BADGE_WIDTH}px`,
            height: `${REST_HEIGHT}px`,
            y: isStatic ? 0 : dy,
          }}
          className={`flex flex-col items-center ${isStatic ? 'pointer-events-none' : 'pointer-events-auto'}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={releaseBadge}
          onPointerCancel={releaseBadge}
          onLostPointerCapture={releaseBadge}
        >
          {/*
            SINGLE FLATTENED BADGE IMAGE:
            - Display size: 260px x 874.5px (520x1749 real px).
            - marginTop: -200px places the 200px hidden strap above the hero's top edge.
            - Even at maximum stretch (dy = +120px), -200 + 120 = -80px <= 0px,
              so the strap top cut is never exposed.
          */}
          <img
            src={badgeLongWebp}
            alt=""
            width={520}
            height={1749}
            draggable={false}
            tabIndex={-1}
            fetchPriority="low"
            decoding="async"
            style={{
              width: `${BADGE_WIDTH}px`,
              height: `${BADGE_HEIGHT}px`,
              marginTop: `-${PIVOT_Y_OFFSET}px`,
              cursor: isStatic ? 'default' : isGrabbing ? 'grabbing' : 'grab',
              touchAction: 'none',
              userSelect: 'none',
              WebkitUserDrag: 'none',
            }}
            className="filter drop-shadow-md transition-shadow hover:drop-shadow-lg"
          />

          {/* DRAG ME subtle hint: disappears after first drag interaction */}
          {!isStatic && !hasInteracted && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.2, duration: 0.4 }}
              className="mt-2 px-2.5 py-0.5 rounded-full bg-surface border border-ink text-ink font-mono text-[10px] tracking-widest font-bold shadow-sm select-none pointer-events-none"
            >
              DRAG ME
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
