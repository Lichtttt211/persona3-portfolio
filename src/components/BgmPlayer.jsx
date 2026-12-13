import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, SkipForward, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/cahyaPortfolio';
import { assetUrl } from '../utils/asset';
import { playHoverSfx, setSfxEnabled } from '../utils/sfx';

const TRACKS = PROFILE.bgmTracks || [];

export default function BgmPlayer({ locale, onToggleLocale }) {
  const audioRef = useRef(null);
  const autoAttemptedRef = useRef(false);
  const volumeRef = useRef(42);
  const mutedRef = useRef(false);

  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(42);
  const [isMuted, setIsMuted] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const currentTrack = TRACKS[trackIdx] || TRACKS[0];

  // Set initial audio source once so React re-renders never reset audio.src mid-play
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !TRACKS[0]) return;
    audio.src = assetUrl(TRACKS[0].src);
    audio.volume = volumeRef.current / 100;
    audio.muted = mutedRef.current;
  }, []);

  // Sync audio element volume & mute
  useEffect(() => {
    volumeRef.current = volume;
    mutedRef.current = isMuted;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(1, volume / 100));
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Gracefully start BGM on first user gesture anywhere on screen (iOS Safari + Android + Desktop)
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
      audio.volume = Math.max(0, Math.min(1, volumeRef.current / 100));
      audio.muted = mutedRef.current;
      audio
        .play()
        .then(() => {
          autoAttemptedRef.current = true;
          cleanup();
          setIsPlaying(true);
        })
        .catch(() => {});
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
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.muted = isMuted;
      audio.volume = Math.max(0, Math.min(1, volume / 100));
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    setIsMuted((m) => !m);
  };

  const handleVolumeChange = (e) => {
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
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => switchTrack(trackIdx + 1, true)}
      />

      {/* Pure Persona 3 Reload Flat Stark Top-Right HUD */}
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
            <span className="p3r-bgm-name">{currentTrack.title}</span>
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
    </>
  );
}
