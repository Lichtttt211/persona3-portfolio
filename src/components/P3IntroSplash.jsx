import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/asset';

/**
 * Pure-GPU Persona 3 Reload Moonlight Classroom Intro Curtain.
 * Phases:
 *  - 'scene'    (0..1300ms): Moonlight classroom + Makoto silhouette + diagonal hollow-to-solid title fill
 *  - 'wipe-in'  (1300..1640ms): Slanted pure-white curtain sweeps up from bottom-left to 100% white peak
 *  - 'wipe-out' (1710..2110ms): Backdrop hides at pure white peak while Home mounts underneath, then curtain clears to top-right
 * Click/tap/Enter/Space/Esc during 'scene' triggers the diagonal white wipe immediately.
 */
export default function P3IntroSplash({ onPeakWhite, onDone }) {
  const [phase, setPhase] = useState('scene');
  const peakFiredRef = useRef(false);
  const doneFiredRef = useRef(false);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerWipe = () => {
    setPhase((prev) => {
      if (prev !== 'scene') return prev;
      clearTimers();

      // At 340ms curtain hits 100% pure white peak -> reveal Home underneath & hide intro scene
      const tPeak = window.setTimeout(() => {
        if (!peakFiredRef.current) {
          peakFiredRef.current = true;
          onPeakWhite?.();
        }
        setPhase('peak');

        // Hold 75ms pure white flash, then sweep curtain smoothly out to top-right
        const tOut = window.setTimeout(() => {
          setPhase('wipe-out');
          const tDone = window.setTimeout(() => {
            if (!doneFiredRef.current) {
              doneFiredRef.current = true;
              onDone?.();
            }
          }, 420);
          timersRef.current.push(tDone);
        }, 75);
        timersRef.current.push(tOut);
      }, 340);

      timersRef.current.push(tPeak);
      return 'wipe-in';
    });
  };

  useEffect(() => {
    const autoWipeTimer = window.setTimeout(triggerWipe, 1480);
    timersRef.current.push(autoWipeTimer);

    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        triggerWipe();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimers();
    };
  }, []);

  const showScene = phase === 'scene' || phase === 'wipe-in';

  return (
    <div
      className={`p3r-intro-root p3r-intro-root--${phase}`}
      onClick={phase === 'scene' ? triggerWipe : undefined}
      role="presentation"
    >
      {showScene && (
        <div className="p3r-intro-scene" aria-label="Persona 3 Reload — Cahya Portofolio">
          <img
            src={assetUrl('/art/intro-moonlight.webp')}
            alt=""
            className="p3r-intro-bg"
            width="1920"
            height="1081"
            decoding="sync"
            fetchPriority="high"
          />
          <div className="p3r-intro-vignette" aria-hidden="true" />
          <div className="p3r-intro-blue-bar" aria-hidden="true" />

          <div className="p3r-intro-typo">
            <div className="p3r-intro-eyebrow">Persona 3 Reload</div>
            <div className="p3r-intro-title-wrap">
              {/* Hollow white outline base */}
              <div className="p3r-intro-title p3r-intro-title--outline" aria-hidden="true">
                <span>CAHYA</span>
                <span>PORTOFOLIO</span>
              </div>
              {/* Diagonal solid white sweep fill */}
              <h1 className="p3r-intro-title p3r-intro-title--fill">
                <span>CAHYA</span>
                <span>PORTOFOLIO</span>
              </h1>
            </div>
          </div>
        </div>
      )}

      {/* Single Pure-GPU Slanted Pure-White Curtain (bottom-left -> full white -> top-right) */}
      <div className="p3r-intro-curtain" aria-hidden="true" />
    </div>
  );
}
