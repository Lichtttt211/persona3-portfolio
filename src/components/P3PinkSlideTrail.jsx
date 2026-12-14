import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Persona 3 Reload Rewind / List Hot-Pink Afterimage Slide Trail.
 * Mutates GPU transform directly via DOM ref (zero React setState re-renders per hover)
 * for locked 60-120fps responsiveness when scrubbing rapidly across list rows.
 */
export default function P3PinkSlideTrail({ containerRef, activeKey, axis = 'y', className = '' }) {
  const trailRef = useRef(null);
  const readyRef = useRef(false);

  const syncPosition = () => {
    const container = containerRef?.current;
    const trail = trailRef.current;
    if (!container || !trail) return;
    const activeEl = container.querySelector('.active');
    if (!activeEl) {
      trail.style.opacity = '0';
      return;
    }

    const padY = axis === 'y' ? 3 : 2;
    const padX = axis === 'y' ? 2 : 3;
    const x = activeEl.offsetLeft - padX;
    const y = activeEl.offsetTop - padY;
    const w = activeEl.offsetWidth + padX * 2;
    const h = activeEl.offsetHeight + padY * 2;

    trail.style.opacity = '1';
    trail.style.width = `${w}px`;
    trail.style.height = `${h}px`;
    trail.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    if (!readyRef.current) {
      readyRef.current = true;
      requestAnimationFrame(() => {
        trailRef.current?.classList.add('is-ready');
      });
    }
  };

  useLayoutEffect(() => {
    syncPosition();
  }, [activeKey]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return undefined;

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncPosition) : null;
    ro?.observe(container);
    window.addEventListener('resize', syncPosition, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncPosition);
    };
  }, [containerRef]);

  return (
    <div
      ref={trailRef}
      aria-hidden="true"
      className={`p3r-pink-trail p3r-pink-trail--${axis}${className ? ` ${className}` : ''}`}
      style={{ opacity: 0 }}
    />
  );
}
