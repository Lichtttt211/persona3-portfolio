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
    cssParticles: null,
  },
  about: {
    video: '/media/p3r-bg-status.mp4',
    poster: '/media/p3r-bg-status-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '72% center',
    tint: 'linear-gradient(95deg, rgba(4,12,56,0.42) 0%, rgba(0,30,130,0.18) 55%, rgba(0,20,100,0.12) 100%)',
    crimsonShards: false,
    cssParticles: 'about',
  },
  works: {
    video: '/media/p3r-bg-works.mp4',
    poster: '/media/p3r-bg-works-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '54% center',
    tint: 'linear-gradient(96deg, rgba(4,10,48,0.44) 0%, rgba(0,22,110,0.22) 58%, rgba(0,18,96,0.18) 100%)',
    crimsonShards: false,
    cssParticles: 'works',
  },
  resume: {
    video: '/media/p3r-bg-equip.mp4',
    poster: '/media/p3r-bg-equip-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '78% bottom',
    tint: 'linear-gradient(96deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.12) 55%, rgba(0,18,90,0.04) 100%)',
    crimsonShards: false,
    cssParticles: 'resume',
  },
  certs: {
    underwaterOcean: true,
    artPos: 'center center',
    mobilePos: 'center center',
    tint: 'none',
    crimsonShards: false,
    cssParticles: null,
  },
  socials: {
    video: '/media/p3r-bg-socials.mp4',
    poster: '/media/p3r-bg-socials-poster.jpg',
    nativeLoop: true,
    artPos: 'center center',
    mobilePos: '34% center',
    tint: 'linear-gradient(96deg, rgba(4,24,88,0.34) 0%, rgba(0,36,120,0.16) 52%, rgba(0,20,86,0.08) 100%)',
    crimsonShards: false,
    cssParticles: 'socials',
  },
};

// Zero-JS pure-GPU CSS compositor particles per subpage (0ms JS/frame, 0 canvas texture uploads)
const SUBPAGE_PARTICLES = {
  about: [
    { kind: 'bubble', left: '12%', size: 11, dur: '9.6s', delay: '-2.1s', dx: '14px' },
    { kind: 'bubble', left: '28%', size: 8, dur: '8.2s', delay: '-5.4s', dx: '-12px' },
    { kind: 'bubble', left: '47%', size: 14, dur: '10.8s', delay: '-1.3s', dx: '18px' },
    { kind: 'bubble', left: '63%', size: 9, dur: '8.8s', delay: '-6.2s', dx: '-14px' },
    { kind: 'bubble', left: '78%', size: 12, dur: '9.4s', delay: '-3.7s', dx: '12px' },
    { kind: 'bubble', left: '91%', size: 7, dur: '7.6s', delay: '-4.8s', dx: '-10px' },
    { kind: 'shard', left: '54%', size: 14, dur: '11.4s', delay: '-2.8s', dx: '-18px' },
    { kind: 'shard', left: '71%', size: 11, dur: '9.8s', delay: '-7.1s', dx: '16px' },
    { kind: 'shard', left: '85%', size: 13, dur: '10.6s', delay: '-0.9s', dx: '-14px' },
  ],
  works: [
    { kind: 'mote', left: '14%', size: 6, dur: '9.0s', delay: '-1.8s', dx: '22px' },
    { kind: 'mote', left: '34%', size: 5, dur: '7.8s', delay: '-4.2s', dx: '16px' },
    { kind: 'mote', left: '52%', size: 7, dur: '10.2s', delay: '-6.5s', dx: '24px' },
    { kind: 'mote', left: '68%', size: 5, dur: '8.4s', delay: '-2.9s', dx: '18px' },
    { kind: 'mote', left: '84%', size: 6, dur: '9.6s', delay: '-5.1s', dx: '20px' },
    { kind: 'shard', left: '58%', size: 12, dur: '11.2s', delay: '-3.4s', dx: '14px' },
    { kind: 'shard', left: '77%', size: 10, dur: '9.4s', delay: '-7.6s', dx: '-12px' },
    { kind: 'shard', left: '92%', size: 13, dur: '10.8s', delay: '-1.2s', dx: '16px' },
  ],
  resume: [
    { kind: 'slash', left: '10%', top: '22%', w: 26, h: 6, dur: '11.5s', delay: '-2.0s', tone: 'cobalt' },
    { kind: 'slash', left: '24%', top: '76%', w: 20, h: 5, dur: '9.8s', delay: '-5.6s', tone: 'cyan' },
    { kind: 'slash', left: '48%', top: '16%', w: 28, h: 6, dur: '12.4s', delay: '-7.2s', tone: 'cobalt' },
    { kind: 'slash', left: '66%', top: '64%', w: 22, h: 5, dur: '10.2s', delay: '-1.4s', tone: 'cyan' },
    { kind: 'slash', left: '82%', top: '34%', w: 24, h: 6, dur: '11.0s', delay: '-4.1s', tone: 'white' },
    { kind: 'slash', left: '38%', top: '86%', w: 18, h: 5, dur: '9.2s', delay: '-6.8s', tone: 'cobalt' },
    { kind: 'cross', left: '16%', top: '18%', size: 13, dur: '4.6s', delay: '-0.8s' },
    { kind: 'cross', left: '74%', top: '24%', size: 11, dur: '5.2s', delay: '-2.4s' },
    { kind: 'cross', left: '88%', top: '68%', size: 13, dur: '4.8s', delay: '-3.6s' },
  ],
  socials: [
    { kind: 'bubble', left: '15%', size: 10, dur: '9.8s', delay: '-1.6s', dx: '14px' },
    { kind: 'bubble', left: '42%', size: 8, dur: '8.6s', delay: '-4.9s', dx: '-12px' },
    { kind: 'bubble', left: '62%', size: 12, dur: '10.6s', delay: '-2.5s', dx: '16px' },
    { kind: 'bubble', left: '82%', size: 9, dur: '9.2s', delay: '-6.3s', dx: '-14px' },
    { kind: 'star', left: '48%', size: 9, dur: '9.6s', delay: '-1.1s', dx: '12px' },
    { kind: 'star', left: '66%', size: 11, dur: '11.0s', delay: '-5.2s', dx: '-16px' },
    { kind: 'star', left: '76%', size: 8, dur: '8.8s', delay: '-3.3s', dx: '14px' },
    { kind: 'star', left: '90%', size: 10, dur: '10.2s', delay: '-7.4s', dx: '-12px' },
  ],
};

const UNDERWATER_BUBBLES = [
  { left: '8%', size: 10, dur: '8.5s', delay: '-1.2s', dx: '18px' },
  { left: '16%', size: 13, dur: '9.8s', delay: '-4.5s', dx: '-14px' },
  { left: '25%', size: 7, dur: '7.4s', delay: '-6.0s', dx: '16px' },
  { left: '34%', size: 9, dur: '8.2s', delay: '-3.0s', dx: '-12px' },
  { left: '43%', size: 15, dur: '10.6s', delay: '-4.2s', dx: '22px' },
  { left: '51%', size: 8, dur: '7.8s', delay: '-7.2s', dx: '-16px' },
  { left: '58%', size: 11, dur: '9.2s', delay: '-2.1s', dx: '18px' },
  { left: '64%', size: 14, dur: '10.2s', delay: '-1.4s', dx: '-15px' },
  { left: '70%', size: 7, dur: '6.8s', delay: '-5.0s', dx: '14px' },
  { left: '76%', size: 12, dur: '9.0s', delay: '-6.6s', dx: '-18px' },
  { left: '83%', size: 9, dur: '8.4s', delay: '-3.8s', dx: '15px' },
  { left: '91%', size: 6, dur: '7.2s', delay: '-2.7s', dx: '-10px' },
];

export default function P3Backdrop({ variant = 'menu', accentColor }) {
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

  // Lightweight DPR-1 canvas strictly for Home Menu's iconic crimson/cyan triangles
  useEffect(() => {
    if (isTransitioning || !cfg.crimsonShards) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      // DPR=1 cuts pixel fill-rate by 4x on Retina/HiDPI displays with crisp flat shards
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width);
      canvas.height = Math.floor(height);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const shardCount = isCoarsePointer ? 6 : 11;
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

    const draw = (now) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < shards.length; i += 1) {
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

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [cfg.crimsonShards, isTransitioning]);

  if (cfg.underwaterOcean) {
    return (
      <div className={`p3r-bg p3r-bg--${variant} p3r-bg--underwater`} aria-hidden="true">
        <div className="p3r-underwater-base" />
        {/* Dual counter-drifting organic underwater caustic layers (living liquid shimmer, pure GPU 60fps!) */}
        <img
          src={assetUrl('/art/awards-water-bg.webp')}
          alt=""
          className="p3r-underwater-surface p3r-underwater-surface--a"
          decoding="async"
        />
        <img
          src={assetUrl('/art/awards-water-bg.webp')}
          alt=""
          className="p3r-underwater-surface p3r-underwater-surface--b"
          decoding="async"
        />
        <div className="p3r-underwater-rays" />

        {/* Rising translucent underwater bubbles (pure GPU translate3d) */}
        <div className="p3r-underwater-bubbles">
          {UNDERWATER_BUBBLES.map((b, idx) => (
            <span
              key={idx}
              className="p3r-underwater-bubble"
              style={{
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                '--bub-dur': b.dur,
                '--bub-delay': b.delay,
                '--bub-dx': b.dx,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // On initial Home load, the video starts with the 0.0s white-to-blue water splash intro,
  // so only show the 6.1s calm Makoto poster underneath when returning via transition or if autoplay is blocked.
  const showPosterLayer =
    cfg.nativeLoop || mountedFromTransitionRef.current || videoBlocked;
  const subParticles = cfg.cssParticles ? SUBPAGE_PARTICLES[cfg.cssParticles] : null;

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

      {/* Zero-JS pure-GPU CSS compositor particles for Status, Works, Resume & Social Link */}
      {subParticles && (
        <div
          className={`p3r-sub-particles p3r-sub-particles--${cfg.cssParticles}`}
          style={accentColor ? { '--pt-accent': accentColor } : undefined}
        >
          {cfg.cssParticles === 'socials' && (
            <div className="p3r-pt-ripples">
              <span className="p3r-pt-ripple p3r-pt-ripple--1" />
              <span className="p3r-pt-ripple p3r-pt-ripple--2" />
              <span className="p3r-pt-ripple p3r-pt-ripple--3" />
            </div>
          )}
          {subParticles.map((p, idx) => {
            if (p.kind === 'slash') {
              return (
                <span
                  key={idx}
                  className={`p3r-pt-slash p3r-pt-slash--${p.tone}`}
                  style={{
                    left: p.left,
                    top: p.top,
                    width: `${p.w}px`,
                    height: `${p.h}px`,
                    '--pt-dur': p.dur,
                    '--pt-delay': p.delay,
                  }}
                />
              );
            }
            if (p.kind === 'cross') {
              return (
                <span
                  key={idx}
                  className="p3r-pt-cross"
                  style={{
                    left: p.left,
                    top: p.top,
                    fontSize: `${p.size}px`,
                    '--pt-dur': p.dur,
                    '--pt-delay': p.delay,
                  }}
                >
                  +
                </span>
              );
            }
            return (
              <span
                key={idx}
                className={`p3r-pt-${p.kind}`}
                style={{
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  '--pt-dur': p.dur,
                  '--pt-delay': p.delay,
                  '--pt-dx': p.dx,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
