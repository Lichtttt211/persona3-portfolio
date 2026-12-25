import { useContext, useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/asset';
import { playDiveSfx } from '../utils/sfx';
import { TransitionLayerContext } from '../utils/transitionContext';

const VARIANT_CONFIG = {
  menu: {
    video: '/media/p3r-menu-hd.mp4',
    poster: '/media/p3r-menu-poster.jpg',
    loopStart: 6.1,
    artPos: 'center center',
    mobilePos: '16% center',
    tint: 'linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(0,32,140,0.06) 44%, rgba(0,22,118,0.28) 100%)',
    crimsonShards: true,
  },
  about: {
    video: '/media/p3r-bg-status.mp4',
    poster: '/media/p3r-bg-status-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '72% center',
    tint: 'linear-gradient(95deg, rgba(4,12,56,0.42) 0%, rgba(0,30,130,0.18) 55%, rgba(0,20,100,0.12) 100%)',
    crimsonShards: false,
  },
  works: {
    video: '/media/p3r-bg-works.mp4',
    poster: '/media/p3r-bg-works-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '54% center',
    tint: 'linear-gradient(96deg, rgba(4,10,48,0.44) 0%, rgba(0,22,110,0.22) 58%, rgba(0,18,96,0.18) 100%)',
    crimsonShards: false,
  },
  resume: {
    video: '/media/p3r-bg-equip.mp4',
    poster: '/media/p3r-bg-equip-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '78% bottom',
    tint: 'linear-gradient(96deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.12) 55%, rgba(0,18,90,0.04) 100%)',
    crimsonShards: false,
  },
  certs: {
    video: '/media/p3r-bg-awards.mp4',
    poster: '/media/p3r-bg-awards-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '78% center',
    tint: 'linear-gradient(96deg, rgba(4,10,48,0.34) 0%, rgba(0,22,100,0.16) 60%, rgba(0,16,80,0.08) 100%)',
    crimsonShards: false,
  },
  socials: {
    video: '/media/p3r-bg-socials.mp4',
    poster: '/media/p3r-bg-socials-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '34% center',
    tint: 'linear-gradient(96deg, rgba(4,24,88,0.34) 0%, rgba(0,36,120,0.16) 52%, rgba(0,20,86,0.08) 100%)',
    crimsonShards: false,
  },
};

export default function P3Backdrop({ variant = 'menu' }) {
  const { role } = useContext(TransitionLayerContext);
  const isTransitioning = role !== 'idle';
  const canvasRef = useRef(null);
  const mediaRef = useRef(null);
  const mountedFromTransitionRef = useRef(role !== 'idle');
  const diveSfxPlayedRef = useRef(false);
  const [videoActivated, setVideoActivated] = useState(() => role === 'idle');
  const [videoReady, setVideoReady] = useState(false);
  const [videoBlocked, setVideoBlocked] = useState(false);
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.menu;

  // Reset ready flag if variant/video changes
  useEffect(() => {
    setVideoReady(false);
    setVideoBlocked(false);
  }, [cfg.video]);

  // Activate <video> once this layer reaches 'idle' so incoming routes spawn
  // 0 H.264 decoders during the portal reveal, then hand off pixel-identically
  // from the frame-exact HD poster <img> into the live video stream!
  useEffect(() => {
    if (role === 'idle' && !videoActivated) {
      setVideoActivated(true);
    }
  }, [role, videoActivated]);

  useEffect(() => {
    if (!cfg.video || !videoActivated || !mediaRef.current) return undefined;
    const vid = mediaRef.current;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.playsInline = true;

    // Freeze outgoing video on its exact current frame during exit transitions
    if (isTransitioning) {
      vid.pause();
      return undefined;
    }

    let cancelled = false;
    // Play Home intro splash from 0.0s on initial page load / refresh;
    // when returning from a subpage via Back/Esc, seamlessly hand off at loopStart (6.1s)
    // matching p3r-menu-poster.jpg so there is no white flash!
    const loopPoint = cfg.loopStart || 0;
    const startAt = !cfg.nativeLoop && mountedFromTransitionRef.current ? loopPoint : 0;
    let soughtStart = startAt === 0;

    const ensureStartTime = () => {
      if (soughtStart || startAt <= 0) return;
      if (vid.readyState >= 1) {
        if (vid.currentTime < startAt - 0.1) {
          vid.currentTime = startAt;
        }
        soughtStart = true;
      }
    };

    const revealIfAligned = () => {
      if (cancelled) return;
      if (startAt > 0 && vid.currentTime < startAt - 0.15) return;
      setVideoBlocked(false);
      setVideoReady(true);
      // Sync authentic P3R Makoto water-dive SFX right onto the 0.0s splash intro frame
      if (
        !cfg.nativeLoop &&
        startAt === 0 &&
        !diveSfxPlayedRef.current &&
        vid.currentTime < 0.75
      ) {
        diveSfxPlayedRef.current = true;
        playDiveSfx();
      }
    };

    const tryPlay = () => {
      if (cancelled || !mediaRef.current) return;
      ensureStartTime();
      if (!vid.paused && vid.readyState >= 2) {
        revealIfAligned();
        return;
      }
      const p = vid.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          revealIfAligned();
        }).catch((err) => {
          // Only hide video on genuine autoplay policy block (e.g., iOS Low Power Mode)
          if (!cancelled && err?.name === 'NotAllowedError') {
            setVideoBlocked(true);
          }
        });
      }
    };

    const onLoadedMeta = () => {
      ensureStartTime();
      tryPlay();
    };
    const onReady = () => tryPlay();
    const onSeeked = () => {
      if (!vid.paused) revealIfAligned();
    };
    const onPlaying = () => revealIfAligned();

    ensureStartTime();
    tryPlay();

    vid.addEventListener('loadedmetadata', onLoadedMeta);
    vid.addEventListener('loadeddata', onReady);
    vid.addEventListener('canplay', onReady);
    vid.addEventListener('seeked', onSeeked);
    vid.addEventListener('playing', onPlaying);
    window.addEventListener('touchstart', tryPlay, { passive: true });
    window.addEventListener('pointerdown', tryPlay, { passive: true });
    window.addEventListener('click', tryPlay, { passive: true });

    const cleanupBase = () => {
      cancelled = true;
      vid.removeEventListener('loadedmetadata', onLoadedMeta);
      vid.removeEventListener('loadeddata', onReady);
      vid.removeEventListener('canplay', onReady);
      vid.removeEventListener('seeked', onSeeked);
      vid.removeEventListener('playing', onPlaying);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('click', tryPlay);
    };

    if (cfg.nativeLoop) {
      return cleanupBase;
    }

    // Menu video: plays native water-splash intro once on initial load,
    // then loops cleanly back to forced I-frame keyframe loopStart (6.1s).
    const loopBack = () => {
      vid.currentTime = loopPoint || 4.0;
      if (vid.paused) vid.play().catch(() => {});
    };

    const onTimeUpdate = () => {
      if (!videoReady && vid.currentTime >= startAt - 0.15) {
        revealIfAligned();
      }
      if (vid.duration && vid.currentTime >= vid.duration - 0.06) {
        loopBack();
      }
    };

    vid.addEventListener('timeupdate', onTimeUpdate);
    vid.addEventListener('ended', loopBack);
    return () => {
      vid.removeEventListener('timeupdate', onTimeUpdate);
      vid.removeEventListener('ended', loopBack);
      cleanupBase();
    };
  }, [cfg.video, cfg.nativeLoop, cfg.loopStart, isTransitioning, videoActivated]);

  useEffect(() => {
    if (isTransitioning) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.5 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const shardCount = cfg.crimsonShards ? (isCoarsePointer ? 6 : 11) : 0;
    const shards = Array.from({ length: shardCount }, (_, i) => ({
      x: 0.28 + ((i * 59.1) % 66) / 100,
      y: ((i * 37.3) % 100) / 100,
      size: 6 + ((i * 9) % 12),
      speed: 0.008 + ((i * 5) % 7) * 0.0022,
      rot: (i * 0.85) % (Math.PI * 2),
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.12),
      hotPink: i % 3 !== 0,
      alpha: 0.36 + ((i * 7) % 4) * 0.11,
    }));

    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;

    const onPointerMove = (e) => {
      if (isCoarsePointer || prefersReduced) return;
      targetPx = (e.clientX / Math.max(1, width) - 0.5) * 10;
      targetPy = (e.clientY / Math.max(1, height) - 0.5) * 6;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const draw = (now) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (mediaRef.current && !prefersReduced && !isCoarsePointer) {
        curPx += (targetPx - curPx) * 0.055;
        curPy += (targetPy - curPy) * 0.055;
        mediaRef.current.style.transform = `translate3d(${(-curPx).toFixed(2)}px, ${(-curPy).toFixed(2)}px, 0) scale(1.025)`;
      }

      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        const yFrac = ((s.y - t * s.speed) % 1 + 1) % 1;
        const sx = s.x * width + Math.cos(t * 0.65 + i * 2) * 12;
        const sy = yFrac * height;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(s.rot + t * s.rotSpeed);
        ctx.fillStyle = s.hotPink
          ? `rgba(255, 42, 133, ${s.alpha})`
          : `rgba(72, 236, 255, ${s.alpha * 0.85})`;
        ctx.beginPath();
        ctx.moveTo(0, -s.size);
        ctx.lineTo(s.size * 0.72, s.size * 0.35);
        ctx.lineTo(-s.size * 0.45, s.size * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced && (shardCount > 0 || !isCoarsePointer)) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [cfg.crimsonShards, isTransitioning]);

  // On initial Home load, the video starts with the 0.0s white-to-blue water splash intro,
  // so only show the 6.1s calm Makoto poster underneath when returning via transition or if autoplay is blocked.
  const showPosterLayer =
    cfg.nativeLoop || mountedFromTransitionRef.current || videoBlocked;

  return (
    <div className={`p3r-bg p3r-bg--${variant}`} aria-hidden="true">
      {/* Crisp HD poster layer matches exact video start frame (0.0s on subpages, 6.1s on Back-to-Home) */}
      {showPosterLayer && (
        <img
          src={assetUrl(cfg.poster)}
          alt=""
          className="p3r-bg-art p3r-bg-poster-fallback"
          style={{ '--art-pos': cfg.artPos, '--art-pos-mobile': cfg.mobilePos }}
        />
      )}
      {videoActivated && (
        <video
          ref={mediaRef}
          key={cfg.video}
          className={`p3r-bg-art p3r-bg-video${videoReady && !videoBlocked ? ' is-ready' : ' is-pending'}${videoBlocked ? ' is-blocked' : ''}`}
          src={assetUrl(cfg.video)}
          autoPlay
          loop={Boolean(cfg.nativeLoop)}
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          preload="auto"
          style={{ '--art-pos': cfg.artPos, '--art-pos-mobile': cfg.mobilePos }}
        />
      )}
      <div className="p3r-bg-tint" style={{ background: cfg.tint }} />
      {cfg.crimsonShards && <canvas ref={canvasRef} className="p3r-bg-canvas" />}
    </div>
  );
}
