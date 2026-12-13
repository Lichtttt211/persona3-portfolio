import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Persona 3 Reload Rewind / List Hot-Pink Afterimage Slide Trail.
 * Glides smoothly from the previously selected row/tab to the newly active one
 * at z-index 3 (above inactive rows at z-index 2, below the active white row at z-index 4),
 * creating Atlus' signature translucent neon-pink swipe lag & settled pink rim.
 */
export default function P3PinkSlideTrail({ containerRef, activeKey, axis = 'y', className = '' }) {
  const [rect, setRect] = useState(null);
  const [ready, setReady] = useState(false);
  const [gliding, setGliding] = useState(false);
  const prevKeyRef = useRef(activeKey);
  const glideTimerRef = useRef(0);

  const measure = () => {
    const container = containerRef?.current;
    if (!container) return;
    const activeEl = container.querySelector('.active');
    if (!activeEl) return;

    const next = {
      x: activeEl.offsetLeft,
      y: activeEl.offsetTop,
      w: activeEl.offsetWidth,
      h: activeEl.offsetHeight,
    };

    setRect((prev) => {
      if (prev && prev.x === next.x && prev.y === next.y && prev.w === next.w && prev.h === next.h) {
        return prev;
      }
      return next;
    });
  };

  useLayoutEffect(() => {
    measure();
    if (prevKeyRef.current !== activeKey) {
      prevKeyRef.current = activeKey;
      setReady(true);
      setGliding(true);
      window.clearTimeout(glideTimerRef.current);
      glideTimerRef.current = window.setTimeout(() => setGliding(false), 290);
    } else if (!ready) {
      // Enable smooth transitions only after first paint so initial load snaps cleanly
      const id = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(id);
    }
    return undefined;
  }, [activeKey]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return undefined;

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measure()) : null;
    ro?.observe(container);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
      window.clearTimeout(glideTimerRef.current);
    };
  }, [containerRef]);

  if (!rect) return null;

  const padY = axis === 'y' ? 3 : 2;
  const padX = axis === 'y' ? 2 : 3;

  return (
    <div
      aria-hidden="true"
      className={`p3r-pink-trail p3r-pink-trail--${axis}${ready ? ' is-ready' : ''}${gliding ? ' is-gliding' : ''}${className ? ` ${className}` : ''}`}
      style={{
        transform: `translate3d(${rect.x - padX}px, ${rect.y - padY}px, 0)`,
        width: `${rect.w + padX * 2}px`,
        height: `${rect.h + padY * 2}px`,
      }}
    />
  );
}
