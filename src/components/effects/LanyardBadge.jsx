import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import strapWebp from '../../assets/lanyard/strap.webp';
import cardClipWebp from '../../assets/lanyard/card-clip.webp';
import {
  calculateDragX,
  calculateDragY,
  calculateStrapGeometry,
  clampCardDx,
} from '../../utils/lanyardPhysics';

/**
 * Named physics and spring configuration constants as specified in the brief.
 * Exposed at top-level for straightforward tuning and verification.
 * All springs are deliberately underdamped for lively, organic settling.
 */
export const LANYARD_REST_LENGTH = 160;
export const STRAP_MAX_LENGTH = 340;
export const MAX_DRAG_X = 180;
export const MAX_DRAG_DOWN = 120;
export const MAX_DRAG_UP = 60;
export const CARD_FOLLOW = 0.6;
// eslint-disable-next-line react-refresh/only-export-components
export const SPRING_X = { stiffness: 90, damping: 7, mass: 1 };
// eslint-disable-next-line react-refresh/only-export-components
export const SPRING_Y = { stiffness: 180, damping: 8, mass: 1 };
// eslint-disable-next-line react-refresh/only-export-components
export const SPRING_CARD_ANGLE = { stiffness: 60, damping: 5, mass: 1 };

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

  // If first load without reduced-motion, start fully above viewport (-700px)
  const initialDy =
    !hasPlayedEntrance &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? -700
      : 0;

  // Motion values drive transforms directly with zero React re-renders per frame
  // dx and dy are displacements from rest position (0, LANYARD_REST_LENGTH)
  const dx = useMotionValue(0);
  const dy = useMotionValue(initialDy);
  const cardAngle = useMotionValue(0);

  // Derived transforms for the strap
  const strapAngle = useTransform([dx, dy], ([latestDx, latestDy]) => {
    return calculateStrapGeometry(latestDx, latestDy, LANYARD_REST_LENGTH, STRAP_MAX_LENGTH).strapAngle;
  });

  const strapLength = useTransform([dx, dy], ([latestDx, latestDy]) => {
    return calculateStrapGeometry(latestDx, latestDy, LANYARD_REST_LENGTH, STRAP_MAX_LENGTH).strapLength;
  });

  // Strap box extends 80px above pivot so rotation never exposes a gap or cut end
  const strapBoxHeight = useTransform(strapLength, (len) => len + 80);

  // Card translation tracks the strap's lower endpoint
  // Overlap: strap bottom edge sits 4px below top edge of card-clip.webp.
  // Card rotates around (50%, 25px). To maintain exact attachment (distance <= 0.5px) at the 4px ring anchor:
  // x = dx - 21 * sin(cardAngleRad)
  // y = LANYARD_REST_LENGTH + dy - 25 + 21 * cos(cardAngleRad)
  const cardX = useTransform([dx, cardAngle], ([latestDx, latestAngle]) => {
    const rad = (latestAngle || 0) * (Math.PI / 180);
    return latestDx - 21 * Math.sin(rad);
  });

  const cardY = useTransform([dy, cardAngle], ([latestDy, latestAngle]) => {
    const rad = (latestAngle || 0) * (Math.PI / 180);
    return LANYARD_REST_LENGTH + latestDy - 25 + 21 * Math.cos(rad);
  });

  // Drag interaction tracking refs
  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    velocityX: 0,
    velocityY: 0,
    springXAnim: null,
    springYAnim: null,
    cardAngleAnim: null,
    entranceXAnim: null,
    entranceYAnim: null,
  });

  // Lagging card follow: whenever strapAngle changes, cardAngle springs toward strapAngle * CARD_FOLLOW
  useEffect(() => {
    const currentDrag = dragRef.current;
    const unsubscribe = strapAngle.on('change', (latestStrapAngle) => {
      const targetAngle = latestStrapAngle * CARD_FOLLOW;
      currentDrag.cardAngleAnim = animate(cardAngle, targetAngle, {
        type: 'spring',
        ...SPRING_CARD_ANGLE,
      });
    });

    return () => {
      unsubscribe();
      if (currentDrag.cardAngleAnim) currentDrag.cardAngleAnim.stop();
    };
  }, [strapAngle, cardAngle]);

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
  // Drops in with SPRING_Y and SPRING_X with a random slight sideways swing (+/-120 px/s).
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
      dragRef.current.entranceXAnim = animate(dx, 0, {
        type: 'spring',
        ...SPRING_X,
        velocity: randomSide * 120, // initial dx velocity about +/-120 px/s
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
      if (currentDrag.entranceXAnim) currentDrag.entranceXAnim.stop();
    };
  }, [isVisible, isStatic, dy, dx]);

  // Scaling logic: Use the SHORTER of hero height and viewport height
  // Total badge rest height = 160 + 514.5 = 674.5px.
  // Rest height must be <= 88% of shorter height.
  // If scale < 0.7, render nothing.
  useEffect(() => {
    if (!isVisible || typeof window === 'undefined') return;

    const heroElement = document.getElementById('hero') || containerRef.current?.closest('section');
    if (!heroElement) return;

    const badgeRestHeight = LANYARD_REST_LENGTH + 514.5;

    const evaluateScale = () => {
      const heroHeight = heroElement.getBoundingClientRect().height;
      if (heroHeight <= 0) return;

      const viewportHeight = window.innerHeight;
      // Use the SHORTER of hero height and viewport height
      const effectiveHeight = Math.min(heroHeight, viewportHeight);
      const maxAllowedHeight = effectiveHeight * 0.88;
      const computedScale = Math.min(1, maxAllowedHeight / badgeRestHeight);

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

    // Stop any ongoing entrance or spring animations on interaction
    if (dragRef.current.entranceYAnim) dragRef.current.entranceYAnim.stop();
    if (dragRef.current.entranceXAnim) dragRef.current.entranceXAnim.stop();
    if (dragRef.current.springXAnim) dragRef.current.springXAnim.stop();
    if (dragRef.current.springYAnim) dragRef.current.springYAnim.stop();
    if (dragRef.current.cardAngleAnim) dragRef.current.cardAngleAnim.stop();

    try {
      e.target.setPointerCapture(e.pointerId);
    } catch {
      // Fallback if capture is not supported
    }

    const now = performance.now();
    dragRef.current.isDragging = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.lastTime = now;
    dragRef.current.velocityX = 0;
    dragRef.current.velocityY = 0;

    setIsGrabbing(true);
    if (!hasInteracted) setHasInteracted(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.isDragging) return;

    const now = performance.now();
    const dt = Math.max((now - dragRef.current.lastTime) / 1000, 0.008); // seconds

    const rawDeltaX = e.clientX - dragRef.current.startX;
    const rawDeltaY = e.clientY - dragRef.current.startY;

    // Compute pointer velocity for release flick
    const moveX = e.clientX - dragRef.current.lastX;
    const moveY = e.clientY - dragRef.current.lastY;
    dragRef.current.velocityX = moveX / dt;
    dragRef.current.velocityY = moveY / dt;

    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.lastTime = now;

    // Non-linear rubber-band resistance
    const targetDx = calculateDragX(rawDeltaX, MAX_DRAG_X);
    const targetDy = calculateDragY(rawDeltaY, MAX_DRAG_DOWN, MAX_DRAG_UP);

    // Viewport clamping: preserve >= 8px margin from window boundaries
    let anchorX = window.innerWidth - 130 - 32; // Default fallback estimate
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      anchorX = rect.left + rect.width / 2;
    }
    const clampedDx = clampCardDx(targetDx, anchorX, 260, window.innerWidth, 8);

    dx.set(clampedDx);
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

    // Feed release velocity into both springX and springY
    // Clamped to reasonable bounds to prevent unnatural overshoot on extreme flicks
    const velX = Math.max(Math.min(dragRef.current.velocityX, 1200), -1200);
    const velY = Math.max(Math.min(dragRef.current.velocityY, 1200), -1200);

    dragRef.current.springXAnim = animate(dx, 0, {
      type: 'spring',
      ...SPRING_X,
      velocity: velX,
    });

    dragRef.current.springYAnim = animate(dy, 0, {
      type: 'spring',
      ...SPRING_Y,
      velocity: velY,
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
        width: '260px',
        height: `${LANYARD_REST_LENGTH + 514.5}px`,
        transform: `scale(${scale})`,
        transformOrigin: '50% 0%',
      }}
      className="absolute top-0 right-[2%] xl:right-[3%] 2xl:right-[6%] z-20 pointer-events-none select-none"
    >
      {/* 
        1. STRAP CONTAINER:
        Rotates by strapAngle around its top-center pivot (50% 0%).
        Extends 80px above pivot (top: -80px) so rotation never exposes a cut end.
        Anchored at its BOTTOM edge inside an overflow-hidden box.
        Natural scale texture (48.5px x 362.5px), never stretched.
      */}
      <motion.div
        data-testid="strap-container"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          marginLeft: '-24.25px', // Center 48.5px width on 260px container
          width: '48.5px',
          transformOrigin: '50% 0px',
          rotate: isStatic ? 0 : strapAngle,
          zIndex: 1,
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            top: -80, // Extends 80px above pivot
            left: 0,
            width: '48.5px',
            height: isStatic ? `${LANYARD_REST_LENGTH + 80}px` : strapBoxHeight,
            overflow: 'hidden',
          }}
        >
          <img
            src={strapWebp}
            alt=""
            width={97}
            height={725}
            draggable={false}
            tabIndex={-1}
            fetchPriority="low"
            decoding="async"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '48.5px',
              height: '362.5px',
              pointerEvents: 'none',
              userSelect: 'none',
              WebkitUserDrag: 'none',
            }}
          />
          {/* Test anchor marker for transformed bottom-centre */}
          <div data-testid="strap-bottom-marker" style={{ position: 'absolute', bottom: 0, left: '50%', width: 0, height: 0, pointerEvents: 'none' }} />
        </motion.div>
      </motion.div>

      {/* 
        2. CARD & CLIP CONTAINER:
        Translated to strap's lower endpoint (cardX, cardY).
        Rotated around card pivot: 50% horizontally and 25px from top (inside ring).
        Strap bottom edge sits 4px below top edge of card-clip.webp (card drawn on top, z-index: 2).
      */}
      <motion.div
        data-testid="card-container"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '260px',
          height: '514.5px',
          x: isStatic ? 0 : cardX,
          y: isStatic ? LANYARD_REST_LENGTH - 4 : cardY,
          transformOrigin: '50% 25px',
          rotate: isStatic ? 0 : cardAngle,
          zIndex: 2,
        }}
        className={`flex flex-col items-center ${isStatic ? 'pointer-events-none' : 'pointer-events-auto'}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={releaseBadge}
        onPointerCancel={releaseBadge}
        onLostPointerCapture={releaseBadge}
      >
        {/* Test anchor marker for transformed top-centre ring anchor (4px below card top edge) */}
        <div data-testid="card-ring-marker" style={{ position: 'absolute', top: 4, left: '50%', width: 0, height: 0, pointerEvents: 'none' }} />
        {/* Card and clip image: display width 260px, display height 514.5px (520x1029 real px) */}
        <img
          src={cardClipWebp}
          alt=""
          width={520}
          height={1029}
          draggable={false}
          tabIndex={-1}
          fetchPriority="low"
          decoding="async"
          style={{
            width: '260px',
            height: '514.5px',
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
    </div>
  );
}
