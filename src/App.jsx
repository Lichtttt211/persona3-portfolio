import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import BgmPlayer from './components/BgmPlayer';
import P3ClickSpark from './components/P3ClickSpark';
import P3DayTransition from './components/P3DayTransition';
import P3IntroSplash from './components/P3IntroSplash';
import HomeMenu from './pages/HomeMenu';
import { assetUrl } from './utils/asset';
import { TransitionLayerContext } from './utils/transitionContext';
import { buildWaterPortalKeyframes, computeCoverRadius } from './utils/waterBlobClip';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const WorksPage = lazy(() => import('./pages/WorksPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const CertsPage = lazy(() => import('./pages/CertsPage'));
const SocialsPage = lazy(() => import('./pages/SocialsPage'));

const PORTAL_DELAY_MS = 160;
const PORTAL_DURATION_MS = 270;
const EXIT_WASH_MS = 360;

const POSTER_PRECACHE = [
  '/media/p3r-menu-poster.jpg',
  '/media/p3r-bg-status-poster.jpg',
  '/media/p3r-bg-works-poster.jpg',
  '/media/p3r-bg-equip-poster.jpg',
  '/media/p3r-bg-socials-poster.jpg',
];

function RouteView({ location, locale, onReplayDay }) {
  return (
    <Suspense fallback={<div className="p3-loading-fallback" />}>
      <Routes location={location}>
        <Route path="/" element={<HomeMenu locale={locale} onReplayDay={onReplayDay} />} />
        <Route path="/about" element={<AboutPage locale={locale} />} />
        <Route path="/works" element={<WorksPage locale={locale} />} />
        <Route path="/resume" element={<ResumePage locale={locale} />} />
        <Route path="/certs" element={<CertsPage locale={locale} />} />
        <Route path="/socials" element={<SocialsPage locale={locale} />} />
        <Route path="*" element={<HomeMenu locale={locale} onReplayDay={onReplayDay} />} />
      </Routes>
    </Suspense>
  );
}

/* Pure-GPU Persona 3 Reload / P3RL Directional Transitions:
   - Forward (Home -> Subpage):
     Stage 1 (0–235ms): Smooth cubic-Bezier SVG water-blob inside a `mix-blend-mode: multiply`
       overlay scales purely on the GPU compositor while outgoing menu swells gently.
     Stage 2 (160–430ms): Incoming live route blooms from left-center via WAAPI 36-vertex
       pixel-space `clip-path` keyframes (off-main-thread CompositeClipPathAnimation).
   - Back / Out (Subpage -> Home):
     Incoming Home renders cleanly underneath (z-index: 2), while outgoing subpage sits on top
     (z-index: 6) and sweeps cleanly out via a pure-GPU circular arc shrinking into the top-right
     corner (`circle(155% -> 0% at calc(100% - 34px) 30px)` in 350ms, 0 JS per frame!). */
function AnimatedRoutes({ locale, onReplayDay }) {
  const location = useLocation();
  const uidRef = useRef(1);
  const outgoingRef = useRef(null);
  const incomingRef = useRef(null);

  const [layers, setLayers] = useState([
    {
      uid: 1,
      pathname: location.pathname,
      location,
      role: 'idle',
      direction: 'fwd',
      targetPath: null,
    },
  ]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    setLayers((prev) => {
      const currentTop = prev[prev.length - 1];
      if (currentTop && currentTop.pathname === location.pathname) {
        return prev;
      }

      const direction = location.pathname === '/' ? 'back' : 'fwd';
      uidRef.current += 1;

      if (prefersReduced || !currentTop) {
        return [
          {
            uid: uidRef.current,
            pathname: location.pathname,
            location,
            role: 'idle',
            direction,
            targetPath: null,
          },
        ];
      }

      const outgoing = {
        ...currentTop,
        role: 'outgoing',
        direction,
        targetPath: location.pathname,
      };
      const incoming = {
        uid: uidRef.current,
        pathname: location.pathname,
        location,
        role: 'incoming',
        direction,
        targetPath: location.pathname,
      };

      return [outgoing, incoming];
    });
  }, [location]);

  const activeIncoming = layers.length === 2 ? layers[1] : null;
  const activeIncomingUid = activeIncoming?.uid ?? null;
  const activeDirection = activeIncoming?.direction ?? 'fwd';

  useLayoutEffect(() => {
    if (!activeIncomingUid) return undefined;

    const outgoingEl = outgoingRef.current;
    const incomingEl = incomingRef.current;
    if (!incomingEl) return undefined;

    // Release focus from outgoing layer before marking it inert/aria-hidden (0 Chrome a11y warnings)
    if (outgoingEl && document.activeElement && outgoingEl.contains(document.activeElement)) {
      document.activeElement.blur?.();
    }

    let settled = false;
    const promoteToIdle = () => {
      if (settled) return;
      settled = true;
      incomingEl.style.clipPath = '';
      setLayers((prev) => {
        const latest = prev[prev.length - 1];
        if (!latest || latest.uid !== activeIncomingUid) return prev;
        return [{ ...latest, role: 'idle', targetPath: null }];
      });
    };

    // Back / Out: pure-CSS dual-circle water wash on outgoing layer (0 JS per frame)
    if (activeDirection === 'back') {
      const onEnd = (e) => {
        if (e.target === outgoingEl && e.animationName === 'p3rBackDualWash') {
          clearTimeout(guardTimer);
          promoteToIdle();
        }
      };
      const guardTimer = setTimeout(promoteToIdle, EXIT_WASH_MS + 45);
      outgoingEl?.addEventListener('animationend', onEnd);
      return () => {
        clearTimeout(guardTimer);
        outgoingEl?.removeEventListener('animationend', onEnd);
      };
    }

    // Forward: Stage 2 live organic water-blot portal via WAAPI CompositeClipPathAnimation
    const w = window.innerWidth;
    const h = window.innerHeight;
    const cx = w * 0.31;
    const cy = h * 0.44;
    const maxRadius = computeCoverRadius(cx, cy, w, h);
    const seedPhase = Math.random() * Math.PI * 2;
    const keyframes = buildWaterPortalKeyframes(cx, cy, maxRadius, seedPhase);

    if (typeof incomingEl.animate !== 'function') {
      const fallbackTimer = setTimeout(promoteToIdle, PORTAL_DELAY_MS + PORTAL_DURATION_MS);
      return () => clearTimeout(fallbackTimer);
    }

    const anim = incomingEl.animate(keyframes, {
      delay: PORTAL_DELAY_MS,
      duration: PORTAL_DURATION_MS,
      easing: 'linear',
      fill: 'both',
    });

    const guardTimer = setTimeout(promoteToIdle, PORTAL_DELAY_MS + PORTAL_DURATION_MS + 110);
    anim.onfinish = () => {
      clearTimeout(guardTimer);
      anim.cancel();
      promoteToIdle();
    };

    return () => {
      clearTimeout(guardTimer);
      anim.onfinish = null;
      anim.cancel();
      incomingEl.style.clipPath = '';
    };
  }, [activeIncomingUid, activeDirection]);

  return (
    <div className="p3r-portal-stage">
      {layers.map((layer) => {
        const isOutgoing = layer.role === 'outgoing';
        const isIncoming = layer.role === 'incoming';
        const showWaterFlood = isOutgoing && layer.direction === 'fwd';
        return (
          <TransitionLayerContext.Provider
            key={layer.uid}
            value={{ role: layer.role, targetPath: layer.targetPath }}
          >
            <div
              ref={isOutgoing ? outgoingRef : isIncoming ? incomingRef : undefined}
              className={`p3r-portal-layer p3r-portal-layer--${layer.role} p3r-portal-dir--${layer.direction}`}
              inert={isOutgoing || undefined}
            >
              <RouteView location={layer.location} locale={locale} onReplayDay={onReplayDay} />
              {showWaterFlood && (
                <div className="p3r-water-tint-wrap" aria-hidden="true">
                  <svg
                    className="p3r-water-tint-blob p3r-water-tint-blob--fwd"
                    viewBox="0 0 200 200"
                    focusable="false"
                  >
                    <path
                      fill="#006eff"
                      d="M104 12 C142 10 184 36 189 80 C194 124 166 176 118 188 C70 200 22 172 13 124 C4 76 26 30 62 17 C76 12 90 13 104 12 Z"
                    />
                  </svg>
                </div>
              )}
            </div>
          </TransitionLayerContext.Provider>
        );
      })}
    </div>
  );
}

export default function App() {
  const [locale, setLocale] = useState('id');
  const location = useLocation();

  // 3-Act Opening Flow on initial landing/refresh of '/':
  // Act 1: Moonlight Classroom Intro ('CAHYA PORTOFOLIO') -> white diagonal flash peak
  // Act 2: Live P3R Day Transition ('Yesterday -> Today') -> diagonal exit wipe
  // Act 3: Main Home Menu (plus Date HUD click replays Day Transition anytime!)
  const initialPlayIntro = (() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    return location.pathname === '/';
  });

  const [showSplash, setShowSplash] = useState(initialPlayIntro);
  const [showDayTransition, setShowDayTransition] = useState(false);
  const [homeMounted, setHomeMounted] = useState(() => !initialPlayIntro());
  const [menuEnterCount, setMenuEnterCount] = useState(() => (initialPlayIntro() ? 0 : 1));

  // Prefetch subpage chunks + tiny HD poster frames once Home mounts for 0ms decode hitch
  useEffect(() => {
    if (!homeMounted) return undefined;
    const chunkTimer = setTimeout(() => {
      import('./pages/AboutPage');
      import('./pages/WorksPage');
      import('./pages/ResumePage');
      import('./pages/CertsPage');
      import('./pages/SocialsPage');
    }, 450);

    const posterTimer = setTimeout(() => {
      POSTER_PRECACHE.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = assetUrl(src);
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    }, 800);

    return () => {
      clearTimeout(chunkTimer);
      clearTimeout(posterTimer);
    };
  }, [homeMounted]);

  const handleRevealHome = () => {
    setHomeMounted(true);
    setMenuEnterCount((c) => c + 1);
  };

  return (
    <main className="p3-app-root">
      <P3ClickSpark />
      <BgmPlayer
        locale={locale}
        onToggleLocale={() => setLocale((l) => (l === 'en' ? 'id' : 'en'))}
        showHud={homeMounted}
        menuEnterCount={menuEnterCount}
      />
      {homeMounted && (
        <AnimatedRoutes
          locale={locale}
          onReplayDay={() => setShowDayTransition(true)}
        />
      )}
      {showDayTransition && (
        <P3DayTransition
          onRevealHome={handleRevealHome}
          onDone={() => setShowDayTransition(false)}
        />
      )}
      {showSplash && (
        <P3IntroSplash
          onPeakWhite={() => setShowDayTransition(true)}
          onDone={() => setShowSplash(false)}
        />
      )}
    </main>
  );
}
