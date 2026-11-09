import React, { useEffect, useRef, useState } from 'react';
import { traverseGridSegment } from '../../utils/gridTraversal';

/**
 * Parses any CSS color string (hex or rgb/rgba) into an [r, g, b] array.
 * Reads CSS variables resolved by getComputedStyle at runtime (no hardcoded hex values).
 */
function parseColorToRgb(colorStr) {
  if (!colorStr) return [37, 93, 224];
  const trimmed = colorStr.trim();
  if (trimmed.startsWith('#')) {
    let hex = trimmed.slice(1);
    if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
    const num = parseInt(hex, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }
  const match = trimmed.match(/\d+/g);
  if (match && match.length >= 3) {
    return [Number(match[0]), Number(match[1]), Number(match[2])];
  }
  return [37, 93, 224];
}

export default function HeroGridField({ heroRef }) {
  const canvasRef = useRef(null);

  // Environmental compatibility check:
  // Disable if pointer is coarse (touch screen/mobile), prefers-reduced-motion is on, or window < 768px
  const [isSupported, setIsSupported] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !isCoarse && !isReducedMotion;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMediaChange = () => {
      setIsSupported(!coarseQuery.matches && !motionQuery.matches);
    };

    coarseQuery.addEventListener('change', handleMediaChange);
    motionQuery.addEventListener('change', handleMediaChange);

    return () => {
      coarseQuery.removeEventListener('change', handleMediaChange);
      motionQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);

  useEffect(() => {
    if (!isSupported) return;

    const canvas = canvasRef.current;
    const heroEl = heroRef?.current;
    if (!canvas || !heroEl) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Read accent color from the CSS variable behind the theme token at mount
    const computedAccent =
      getComputedStyle(heroEl).getPropertyValue('--color-accent').trim() ||
      getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() ||
      '#255DE0';
    const [accentR, accentG, accentB] = parseColorToRgb(computedAccent);

    // Grid geometry state
    let cellSize = 48;
    let cols = 0;
    let rows = 0;
    let totalCells = 0;
    let width = 0;
    let height = 0;
    let heatArray = new Float32Array(0);

    // Animation & execution state
    let isRafRunning = false;
    let rafId = null;
    let lastFrameTime = 0;
    let isIntersecting = true;
    let isDocumentVisible = !document.hidden;
    let lastPointerPos = null;

    // Helper: start loop if stopped and not hidden/offscreen
    const startLoop = () => {
      if (!isRafRunning && isIntersecting && isDocumentVisible && width >= 768) {
        isRafRunning = true;
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    // Helper: mark cell as hit and awake loop
    const markCellHit = (col, row) => {
      if (col < 0 || col >= cols || row < 0 || row >= rows) return;
      const index = row * cols + col;
      heatArray[index] = 1.0;
      startLoop();
    };

    // Single rAF loop: decays heat over ~700ms (ease-out) and renders lit cells
    const render = (now) => {
      if (!isIntersecting || !isDocumentVisible || width < 768) {
        isRafRunning = false;
        return;
      }

      const dt = Math.min(now - lastFrameTime, 100);
      lastFrameTime = now;

      // 700ms linear decay step
      const decayStep = dt / 700;
      let activeCount = 0;

      ctx.clearRect(0, 0, width, height);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          let h = heatArray[idx];
          if (h <= 0) continue;

          h -= decayStep;
          if (h <= 0) {
            heatArray[idx] = 0;
            continue;
          }

          heatArray[idx] = h;
          activeCount++;

          // Quadratic ease-out curve: h * (2 - h)
          const easeOutHeat = h * (2 - h);
          const fillAlpha = easeOutHeat * 0.3;
          const strokeAlpha = easeOutHeat * 0.6;

          const cellX = c * cellSize;
          const cellY = r * cellSize;

          ctx.fillStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${fillAlpha.toFixed(3)})`;
          ctx.fillRect(cellX, cellY, cellSize, cellSize);

          ctx.strokeStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${strokeAlpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(cellX + 0.5, cellY + 0.5, cellSize - 1, cellSize - 1);
        }
      }

      // If all heat values decayed to 0, stop rAF to guarantee no idle frames
      if (activeCount > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        isRafRunning = false;
      }
    };

    // Pointer events attached to the hero section element (not canvas)
    const onPointerMove = (e) => {
      if (width < 768) return;
      const rect = canvas.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;

      if (!lastPointerPos) {
        // First move after entering or re-entering: do not draw segment from stale position
        lastPointerPos = { x: currentX, y: currentY };
        const c = Math.floor(currentX / cellSize);
        const r = Math.floor(currentY / cellSize);
        markCellHit(c, r);
        return;
      }

      // Swept collision: traverse segment between previous and current points
      traverseGridSegment(
        lastPointerPos.x,
        lastPointerPos.y,
        currentX,
        currentY,
        cellSize,
        cols,
        rows,
        (c, r) => {
          markCellHit(c, r);
        }
      );

      lastPointerPos = { x: currentX, y: currentY };
    };

    const onPointerEnter = (e) => {
      const rect = canvas.getBoundingClientRect();
      lastPointerPos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      const c = Math.floor(lastPointerPos.x / cellSize);
      const r = Math.floor(lastPointerPos.y / cellSize);
      markCellHit(c, r);
    };

    const onPointerLeave = () => {
      // Clear stale pointer position so next entrance starts fresh
      lastPointerPos = null;
    };

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerenter', onPointerEnter, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
    heroEl.addEventListener('pointercancel', onPointerLeave, { passive: true });

    // Tab visibility handling (pause rAF when tab hidden)
    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (!isDocumentVisible && isRafRunning) {
        if (rafId) cancelAnimationFrame(rafId);
        isRafRunning = false;
      } else if (isDocumentVisible) {
        // Resume if any cell still holds residual heat
        let hasResidualHeat = false;
        for (let i = 0; i < totalCells; i++) {
          if (heatArray[i] > 0) {
            hasResidualHeat = true;
            break;
          }
        }
        if (hasResidualHeat) startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Viewport intersection handling (pause rAF when hero scrolled off-screen)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (!isIntersecting && isRafRunning) {
          if (rafId) cancelAnimationFrame(rafId);
          isRafRunning = false;
        } else if (isIntersecting) {
          let hasResidualHeat = false;
          for (let i = 0; i < totalCells; i++) {
            if (heatArray[i] > 0) {
              hasResidualHeat = true;
              break;
            }
          }
          if (hasResidualHeat) startLoop();
        }
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(heroEl);

    // ResizeObserver: compute cols/rows, handle dpr, cap cells at 600
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const newWidth = Math.floor(entry.contentRect.width);
      const newHeight = Math.floor(entry.contentRect.height);

      if (newWidth < 768) {
        width = newWidth;
        height = newHeight;
        if (rafId) cancelAnimationFrame(rafId);
        isRafRunning = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      width = newWidth;
      height = newHeight;

      // Base 48px square cells, capped at 600 total cells
      cellSize = 48;
      cols = Math.ceil(width / cellSize);
      rows = Math.ceil(height / cellSize);

      while (cols * rows > 600) {
        cellSize += 4;
        cols = Math.ceil(width / cellSize);
        rows = Math.ceil(height / cellSize);
      }

      totalCells = cols * rows;
      heatArray = new Float32Array(totalCells);

      // Handle devicePixelRatio capped at 2
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });

    resizeObserver.observe(heroEl);

    // Complete cleanup on unmount: no memory leaks
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerenter', onPointerEnter);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
      heroEl.removeEventListener('pointercancel', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [isSupported, heroRef]);

  if (!isSupported) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      tabIndex="-1"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none"
      />
    </div>
  );
}
