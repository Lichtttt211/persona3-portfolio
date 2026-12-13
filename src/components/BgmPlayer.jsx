import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/cahyaPortfolio';
import { setSfxEnabled } from '../utils/sfx';

let ytApiPromise = null;

function loadYouTubeAPI() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevReady) prevReady();
      resolve(window.YT);
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    document.head.appendChild(script);
  });

  return ytApiPromise;
}

export default function BgmPlayer({ locale, onToggleLocale }) {
  const playerHostRef = useRef(null);
  const playerRef = useRef(null);
  const autoAttemptedRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(45);
  const [isMuted, setIsMuted] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadYouTubeAPI().then((YT) => {
      if (cancelled || !YT || !playerHostRef.current) return;
      playerRef.current = new YT.Player(playerHostRef.current, {
        width: '1',
        height: '1',
        videoId: PROFILE.bgm.videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: PROFILE.bgm.videoId,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (ev) => {
            if (cancelled) return;
            setReady(true);
            try {
              ev.target.setVolume(volume);
            } catch {
              // ignore
            }
          },
          onStateChange: (ev) => {
            if (cancelled) return;
            if (ev.data === 1) {
              setIsPlaying(true);
            } else if (ev.data === 2 || ev.data === -1) {
              setIsPlaying(false);
            } else if (ev.data === 0) {
              try {
                ev.target.playVideo();
              } catch {
                // ignore
              }
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy?.();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, []);

  // Gracefully unlock BGM on first user gesture anywhere on screen
  useEffect(() => {
    if (!ready || autoAttemptedRef.current) return;
    const unlockOnGesture = (e) => {
      if (autoAttemptedRef.current) return;
      if (e.target?.closest?.('.p3r-hud-top')) return;
      autoAttemptedRef.current = true;
      try {
        playerRef.current?.setVolume?.(volume);
        playerRef.current?.unMute?.();
        playerRef.current?.playVideo?.();
      } catch {
        // ignore
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, [ready, volume]);

  const togglePlay = () => {
    autoAttemptedRef.current = true;
    const p = playerRef.current;
    if (!p || !ready) return;
    try {
      if (isPlaying) {
        p.pauseVideo();
        setIsPlaying(false);
      } else {
        p.setVolume(isMuted ? 0 : volume);
        if (!isMuted) p.unMute();
        p.playVideo();
        setIsPlaying(true);
      }
    } catch {
      // ignore
    }
  };

  const toggleMute = () => {
    const p = playerRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (p && ready) {
      try {
        if (next) p.mute();
        else {
          p.unMute();
          p.setVolume(volume);
        }
      } catch {
        // ignore
      }
    }
  };

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    const nextMuted = val === 0;
    setIsMuted(nextMuted);
    if (playerRef.current && ready) {
      try {
        if (nextMuted) playerRef.current.mute();
        else {
          playerRef.current.unMute();
          playerRef.current.setVolume(val);
        }
      } catch {
        // ignore
      }
    }
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
  };

  return (
    <>
      <div className="p3r-yt-host" aria-hidden="true">
        <div ref={playerHostRef} />
      </div>

      {/* Pure Persona 3 Reload Flat Stark Top-Right HUD (Zero Glass Slop) */}
      <div className="p3r-hud-top">
        <button
          type="button"
          className="p3r-lang-btn"
          onClick={onToggleLocale}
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
            aria-label={isPlaying ? 'Pause Color Your Night' : 'Play Color Your Night'}
          >
            {isPlaying ? <Pause size={13} strokeWidth={2.8} /> : <Play size={13} strokeWidth={2.8} />}
          </button>

          <button
            type="button"
            className="p3r-bgm-track"
            onClick={() => setExpanded((v) => !v)}
            title="Audio settings"
          >
            <span className={`p3r-eq${isPlaying && !isMuted ? ' on' : ''}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="p3r-bgm-name">{PROFILE.bgm.title}</span>
          </button>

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
                <div className="p3r-bgm-panel-title">{PROFILE.bgm.title}</div>
                <div className="p3r-bgm-panel-sub">{PROFILE.bgm.artist}</div>
              </div>
              <a
                href={PROFILE.bgm.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p3r-bgm-yt"
              >
                YT <ExternalLink size={11} />
              </a>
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
    </>
  );
}
