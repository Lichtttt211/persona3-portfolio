import { useEffect, useState } from 'react';

/* 6 Authentic Persona 3 Reload Pure-GPU Compositor Transitions
   Single active route (1 video max) + transform/opacity-only keyframes -> locked 60fps,
   zero clip-path mask overhead, zero stuck states, unmounts cleanly after 540ms. */

export default function PageTransition({ children, variant = 'default', active = true }) {
  const [showOverlay, setShowOverlay] = useState(active);

  useEffect(() => {
    if (!active) {
      setShowOverlay(false);
      return;
    }
    setShowOverlay(true);
    const t = setTimeout(() => setShowOverlay(false), 540);
    return () => clearTimeout(t);
  }, [variant, active]);

  return (
    <div className="p3-page-shell">
      {showOverlay && (
        <div className={`p3r-tr-layer p3r-tr--${variant}`} aria-hidden="true">
          {/* 1. STATUS (/about): -6deg Diagonal Split Slash (ref video 0:40-0:42) */}
          {variant === 'about' && (
            <>
              <div className="p3r-tr-status-top" />
              <div className="p3r-tr-status-bot" />
              <div className="p3r-tr-status-slash" />
            </>
          )}

          {/* 2. WORKS (/works): Water-Ripple Plunge + -8deg Upward Dive (ref 0:04 & 1:13) */}
          {variant === 'works' && (
            <>
              <div className="p3r-tr-works-curtain" />
              <div className="p3r-tr-works-ripple" />
            </>
          )}

          {/* 3. RESUME (/resume): White Triangle Slash (ref 0:14-0:15 EQUIP) */}
          {variant === 'resume' && (
            <>
              <div className="p3r-tr-equip-curtain" />
              <div className="p3r-tr-equip-blade" />
            </>
          )}

          {/* 4. AWARDS (/certs): 3-Way Glass Shard Refraction (ref 0:24 Persona/Tarot) */}
          {variant === 'certs' && (
            <>
              <div className="p3r-tr-shard-a" />
              <div className="p3r-tr-shard-b" />
              <div className="p3r-tr-shard-c" />
            </>
          )}

          {/* 5. SOCIAL LINK (/socials): Dark Hour Arc Sweep (ref 1:26 & 1:55) */}
          {variant === 'socials' && (
            <>
              <div className="p3r-tr-arc-veil" />
              <div className="p3r-tr-arc-sweep" />
            </>
          )}

          {/* 6. Back to Home (/): Reverse Ocean Wave Right-to-Left (ref 0:13) */}
          {variant === 'default' && (
            <>
              <div className="p3r-tr-back-wave" />
              <div className="p3r-tr-back-crest" />
            </>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
