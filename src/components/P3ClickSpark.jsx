import { useEffect, useRef } from 'react';

const POOL_SIZE = 4;

/* Zero-re-render, zero-GC Persona 3 Reload Diamond Click Spark
   Uses a tiny 4-node DOM pool animated exclusively via Web Animations API (transform + opacity)
   directly on the GPU compositor thread. */
export default function P3ClickSpark() {
  const poolRef = useRef([]);
  const idxRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return undefined;

    const onPointerDown = (e) => {
      const node = poolRef.current[idxRef.current % POOL_SIZE];
      idxRef.current += 1;
      if (!node) return;

      const x = e.clientX;
      const y = e.clientY;
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;

      const outer = node.firstElementChild;
      const inner = node.lastElementChild;

      outer?.animate(
        [
          { transform: 'rotate(45deg) scale3d(0.2, 0.2, 1)', opacity: 0.96 },
          { transform: 'rotate(45deg) scale3d(1.75, 1.75, 1)', opacity: 0 },
        ],
        { duration: 340, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
      );

      inner?.animate(
        [
          { transform: 'rotate(45deg) scale3d(0.15, 0.15, 1)', opacity: 0.95 },
          { transform: 'rotate(45deg) scale3d(1.1, 1.1, 1)', opacity: 0 },
        ],
        { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <div className="p3r-click-spark-layer" aria-hidden="true">
      {Array.from({ length: POOL_SIZE }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            poolRef.current[i] = el;
          }}
          className="p3r-click-spark-host"
        >
          <i className="p3r-click-spark-outer" />
          <i className="p3r-click-spark-inner" />
        </span>
      ))}
    </div>
  );
}
