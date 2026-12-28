import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Volume2, VolumeX, Play, Pause, SkipForward, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/cahyaPortfolio';
import { assetUrl } from '../utils/asset';
import { playHoverSfx, setSfxEnabled } from '../utils/sfx';

const TRACKS = PROFILE.bgmTracks || [];

export default function BgmPlayer({
  locale,
  onToggleLocale,
  showHud = true,
  menuEnterCount = 0,
}) {
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '';
  const hudRef = useRef(null);
  const audioRef = useRef(null);
  const autoAttemptedRef = useRef(false);
  const preUnlockedRef = useRef(false);
  const preUnlockingRef = useRef(false);
  const userPausedRef = useRef(false);
  const fadeRafRef = useRef(null);
  const showHudRef = useRef(showHud);
  const volumeRef = useRef(42);
  const mutedRef = useRef(false);
  const prevHomeRef = useRef(isHome);
  const dockTimersRef = useRef([]);

  const [dockHome, setDockHome] = useState(isHome);
  const [hudPhase, setHudPhase] = useState('entering');
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(42);
  const [isMuted, setIsMuted] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const currentTrack = TRACKS[trackIdx] || TRACKS[0];
  showHudRef.current = showHud;

  const cancelFade = () => {
    if (fadeRafRef.current) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  };

  const playWithFadeIn = (durationMs = 720) => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return Promise.resolve(false);
    preUnlockingRef.current = false;
    cancelFade();
    const targetVol = Math.max(0, Math.min(1, volumeRef.current / 100));
    audio.muted = mutedRef.current;
    audio.volume = mutedRef.current ? 0 : Math.min(0.04, targetVol);

    return audio
      .play()
      .then(() => {
        autoAttemptedRef.current = true;
        setIsPlaying(true);
        if (mutedRef.current || targetVol <= 0.04 || durationMs <= 0) {
          audio.volume = targetVol;
          return true;
        }
        const startTime = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - startTime) / durationMs);
          // Smooth ease-out curve from quiet fade-in to target BGM volume
          const eased = 1 - Math.pow(1 - p, 2);
          audio.volume = Math.max(0, Math.min(1, volumeRef.current / 100)) * (0.08 + 0.92 * eased);
          if (p < 1 && !audio.paused && !mutedRef.current) {
            fadeRafRef.current = requestAnimationFrame(step);
          } else {
            audio.volume = Math.max(0, Math.min(1, volumeRef.current / 100));
            fadeRafRef.current = null;
          }
        };
        fadeRafRef.current = requestAnimationFrame(step);
        return true;
      })
      .catch(() => false);
  };

  // Clear initial mount entrance phase cleanly once HUD becomes visible
  useEffect(() => {
    if (!showHud) return undefined;
    setHudPhase('entering');
    const t = setTimeout(() => setHudPhase('idle'), 460);
    return () => clearTimeout(t);
  }, [showHud]);

  // Choreographed route dock transition:
  // - Desktop (>880px): 2-phase edge slide-out (old corner) -> dock swap -> spring slide-in (new corner)
  //   synced to the 160ms water-portal / dual-circle wash so it never teleports abruptly!
  // - Mobile (<=880px): stays anchored top-right and glides vertically via GPU CSS transform transition.
  useEffect(() => {
    if (prevHomeRef.current === isHome) return undefined;
    prevHomeRef.current = isHome;

    dockTimersRef.current.forEach(clearTimeout);
    dockTimersRef.current = [];
    setExpanded(false);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isMobile =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(max-width: 880px)').matches;

    if (prefersReduced || isMobile) {
      setDockHome(isHome);
      setHudPhase('idle');
      return undefined;
    }

    const leaveMs = isHome ? 155 : 170;
    setHudPhase('leaving');

    const swapTimer = setTimeout(() => {
      setDockHome(isHome);
      setHudPhase('entering');

      const settleTimer = setTimeout(() => {
        setHudPhase('idle');
      }, 360);
      dockTimersRef.current.push(settleTimer);
    }, leaveMs);

    dockTimersRef.current.push(swapTimer);

    return () => {
      dockTimersRef.current.forEach(clearTimeout);
      dockTimersRef.current = [];
    };
  }, [isHome]);

  // Close expanded playlist panel smoothly when clicking outside HUD
  useEffect(() => {
    if (!expanded) return undefined;
    const onPointerDown = (e) => {
      if (hudRef.current && !hudRef.current.contains(e.target)) {
        setExpanded(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [expanded]);

  // Set initial audio source once so React re-renders never reset audio.src mid-play
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !TRACKS[0]) return;
    audio.src = assetUrl(TRACKS[0].src);
    audio.volume = volumeRef.current / 100;
    audio.muted = mutedRef.current;
  }, []);

  // Sync audio element volume & mute (and cancel active fade-in if user adjusts controls)
  useEffect(() => {
    volumeRef.current = volume;
    mutedRef.current = isMuted;
    const audio = audioRef.current;
    if (!audio) return;
    if (!fadeRafRef.current) {
      audio.volume = Math.max(0, Math.min(1, volume / 100));
    }
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Cancel fade-in animation frame on unmount
  useEffect(() => () => cancelFade(), []);

  // Auto-play Color Your Night smoothly right as Day Transition wipes open into Home Menu
  useEffect(() => {
    if (menuEnterCount <= 0) return;
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return;
    if (!audio.paused && !preUnlockingRef.current) return;

    playWithFadeIn(720);
  }, [menuEnterCount]);

  // Pre-unlock <audio> silently during Intro/Day Transition so entering Home Menu plays immediately
  // even on strict iOS Safari / Android Chrome; also serves as fallback if cold-loaded hands-free.
  useEffect(() => {
    const cleanup = () => {
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('click', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    const unlockOnGesture = (e) => {
      if (autoAttemptedRef.current) {
        cleanup();
        return;
      }
      if (e.target?.closest?.('.p3r-hud-top')) return;
      const audio = audioRef.current;
      if (!audio) return;

      // While Intro Splash or Day Transition is still covering the screen (Home not revealed yet),
      // silently bless the <audio> element without playing music over the clock ticks.
      if (!showHudRef.current) {
        if (preUnlockedRef.current || preUnlockingRef.current) return;
        preUnlockingRef.current = true;
        audio.muted = true;
        audio.volume = 0;
        audio
          .play()
          .then(() => {
            preUnlockedRef.current = true;
            if (autoAttemptedRef.current) {
              preUnlockingRef.current = false;
              cleanup();
              return;
            }
            // If Home happened to reveal while promise resolved, seamlessly fade in instead of pausing
            if (showHudRef.current && !userPausedRef.current) {
              preUnlockingRef.current = false;
              playWithFadeIn(720).then((ok) => {
                if (ok) cleanup();
              });
              return;
            }
            audio.pause();
            audio.currentTime = 0;
            audio.muted = mutedRef.current;
            audio.volume = Math.max(0, Math.min(1, volumeRef.current / 100));
            preUnlockingRef.current = false;
          })
          .catch(() => {
            audio.muted = mutedRef.current;
            preUnlockingRef.current = false;
          });
        return;
      }

      playWithFadeIn(520).then((ok) => {
        if (ok) cleanup();
      });
    };

    window.addEventListener('touchstart', unlockOnGesture, { passive: true });
    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('click', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture, { passive: true });
    return cleanup;
  }, []);

  const switchTrack = (nextIdx, shouldPlay = true) => {
    const idx = (nextIdx + TRACKS.length) % TRACKS.length;
    setTrackIdx(idx);
    autoAttemptedRef.current = true;
    userPausedRef.current = !shouldPlay;
    cancelFade();
    playHoverSfx();

    const audio = audioRef.current;
    if (!audio) return;
    audio.src = assetUrl(TRACKS[idx].src);
    audio.currentTime = 0;
    audio.load();
    if (shouldPlay) {
      audio.muted = mutedRef.current;
      audio.volume = Math.max(0, Math.min(1, volumeRef.current / 100));
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    autoAttemptedRef.current = true;
    cancelFade();
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      audio.muted = isMuted;
      audio.volume = Math.max(0, Math.min(1, volume / 100));
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    cancelFade();
    setIsMuted((m) => !m);
  };

  const handleVolumeChange = (e) => {
    cancelFade();
    const val = Number(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
  };

  return (
    <>
      {/* Native Ad-Free HTML5 Audio Element (persists seamlessly across all routes) */}
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => {
          if (!preUnlockingRef.current) setIsPlaying(true);
        }}
        onPause={() => {
          if (!preUnlockingRef.current) setIsPlaying(false);
        }}
        onEnded={() => switchTrack(trackIdx + 1, true)}
      />

      {/* Pure Persona 3 Reload Choreographed HUD (Home bottom-left <-> Subpage top-right) */}
      {showHud && (
        <div
        ref={hudRef}
        className={`p3r-hud-top${dockHome ? ' is-home' : ''}${hudPhase !== 'idle' ? ` is-${hudPhase}` : ''}`}
      >
        <button
          type="button"
          className="p3r-lang-btn"
          onClick={() => {
            playHoverSfx();
            onToggleLocale();
          }}
          title="Switch Language (ID / EN)"
          aria-label="Switch language"
        >
          <span className={locale === 'id' ? 'on' : ''}>ID</span>
          <i>/</i>
          <span className={locale === 'en' ? 'on' : ''}>EN</span>
        </button>

        <div className={`p3r-bgm-bar${isPlaying ? ' playing' : ''}`}>
          <button
            type="button"
            className="p3r-bgm-trigger"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
          >
            {isPlaying ? <Pause size={13} strokeWidth={2.8} /> : <Play size={13} strokeWidth={2.8} />}
          </button>

          <button
            type="button"
            className="p3r-bgm-track"
            onClick={() => setExpanded((v) => !v)}
            title="Switch track & audio settings"
          >
            <span className={`p3r-eq${isPlaying && !isMuted ? ' on' : ''}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="p3r-bgm-name-mask">
              <span key={currentTrack.id} className="p3r-bgm-name">{currentTrack.title}</span>
            </span>
          </button>

          {TRACKS.length > 1 && (
            <button
              type="button"
              className="p3r-bgm-mute"
              onClick={() => switchTrack(trackIdx + 1, true)}
              aria-label="Next track"
              title="Next P3R Track"
            >
              <SkipForward size={13} />
            </button>
          )}

          <button
            type="button"
            className="p3r-bgm-mute"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>

        {expanded && (
          <div className="p3r-bgm-panel">
            <div className="p3r-bgm-panel-head">
              <div>
                <div className="p3r-bgm-panel-title">{currentTrack.title}</div>
                <div className="p3r-bgm-panel-sub">{currentTrack.artist}</div>
              </div>
              <a
                href={currentTrack.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p3r-bgm-yt"
              >
                YT <ExternalLink size={11} />
              </a>
            </div>

            <div className="p3r-bgm-playlist">
              {TRACKS.map((tr, i) => (
                <button
                  key={tr.id}
                  type="button"
                  className={`p3r-bgm-track-item${i === trackIdx ? ' active' : ''}`}
                  onClick={() => switchTrack(i, true)}
                >
                  <span className="p3r-bgm-track-num">0{i + 1}</span>
                  <span className="p3r-bgm-track-label">{tr.title}</span>
                </button>
              ))}
            </div>

            <label className="p3r-bgm-vol-row">
              <span>VOL</span>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Music volume"
              />
              <span>{isMuted ? 0 : volume}%</span>
            </label>
            <div className="p3r-bgm-panel-actions">
              <button
                type="button"
                className={`p3r-bgm-sfx-btn${sfxOn ? ' on' : ''}`}
                onClick={toggleSfx}
              >
                SFX {sfxOn ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className="p3r-bgm-close-btn"
                onClick={() => setExpanded(false)}
              >
                CLOSE
              </button>
            </div>
          </div>
        )}
        </div>
      )}
    </>
  );
}
