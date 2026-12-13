import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/asset';

const VARIANT_CONFIG = {
  menu: {
    introVideo: '/media/p3r-menu-intro.mp4',
    video: '/media/p3r-menu-hd.mp4',
    poster: '/media/p3r-menu-poster.jpg',
    artPos: 'center center',
    mobilePos: '16% center',
    tint: 'linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(0,32,140,0.06) 44%, rgba(0,22,118,0.28) 100%)',
    watermark: '',
    crimsonShards: true,
    showWhiteSlice: false,
  },
  about: {
    art: '/art/p3-subpage-ocean.jpg',
    artPos: 'right center',
    mobilePos: '78% center',
    tint: 'linear-gradient(100deg, rgba(2,14,76,0.72) 0%, rgba(0,42,175,0.44) 55%, rgba(0,30,130,0.22) 100%)',
    watermark: 'STATUS',
    crimsonShards: true,
    showWhiteSlice: false,
  },
  works: {
    art: '/art/p3-subpage-ocean.jpg',
    artPos: 'right center',
    mobilePos: '80% center',
    tint: 'linear-gradient(96deg, rgba(4,12,64,0.78) 0%, rgba(0,44,180,0.48) 58%, rgba(0,30,140,0.24) 100%)',
    watermark: 'WORKS',
    crimsonShards: true,
    showWhiteSlice: false,
  },
  resume: {
    art: '/art/p3-subpage-ocean.jpg',
    artPos: 'right bottom',
    mobilePos: '76% bottom',
    tint: 'linear-gradient(102deg, rgba(0,55,205,0.52) 0%, rgba(0,42,175,0.34) 60%, rgba(0,28,125,0.2) 100%)',
    watermark: 'EQUIP',
    crimsonShards: false,
    showWhiteSlice: true,
  },
  certs: {
    art: '/art/p3-subpage-ocean.jpg',
    artPos: 'right center',
    mobilePos: '80% center',
    tint: 'linear-gradient(96deg, rgba(4,12,64,0.78) 0%, rgba(0,44,180,0.48) 58%, rgba(0,28,135,0.24) 100%)',
    watermark: 'AWARDS',
    crimsonShards: true,
    showWhiteSlice: false,
  },
  socials: {
    art: '/art/p3-subpage-ocean.jpg',
    artPos: 'center center',
    mobilePos: '72% center',
    tint: 'linear-gradient(100deg, rgba(0,52,200,0.58) 0%, rgba(0,38,170,0.38) 52%, rgba(0,22,110,0.24) 100%)',
    watermark: 'SOCIAL',
    crimsonShards: true,
    showWhiteSlice: false,
  },
};

export default function P3Backdrop({ variant = 'menu' }) {
  const canvasRef = useRef(null);
  const mediaRef = useRef(null);
  const introRef = useRef(null);
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.menu;

  const [introFading, setIntroFading] = useState(false);
  const [introDone, setIntroDone] = useState(!cfg.introVideo);

  // Ensure both intro splash video & seamless background loop autoplay reliably on desktop/mobile
  useEffect(() => {
    if (!cfg.video) return;

    const ensurePlay = (el) => {
      if (!el) return;
      el.muted = true;
      el.defaultMuted = true;
      el.playsInline = true;
      if (el.paused) el.play().catch(() => {});
    };

    const playBoth = () => {
      ensurePlay(mediaRef.current);
      if (!introDone) ensurePlay(introRef.current);
    };

    playBoth();
    window.addEventListener('pointerdown', playBoth, { once: true, passive: true });
    return () => window.removeEventListener('pointerdown', playBoth);
  }, [cfg.video, introDone]);

  useEffect(() => {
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

    const bubbleCount = cfg.video ? 0 : isCoarsePointer ? 12 : 22;
    const bubbles = Array.from({ length: bubbleCount }, (_, i) => ({
      x: ((i * 67.3) % 100) / 100,
      y: ((i * 41.9) % 100) / 100,
      r: 2.5 + ((i * 17) % 10),
      speed: 0.011 + ((i * 7) % 9) * 0.0028,
      amp: 5 + ((i * 11) % 14),
      freq: 0.55 + ((i * 5) % 7) * 0.14,
      alpha: 0.1 + ((i * 13) % 9) * 0.022,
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

      if (!prefersReduced && !isCoarsePointer) {
        curPx += (targetPx - curPx) * 0.055;
        curPy += (targetPy - curPy) * 0.055;
        const scale = cfg.video ? 1.025 : 1.04;
        const floatY = cfg.video ? 0 : Math.sin(t * 0.9) * 3.5;
        const transformStr = `translate3d(${(-curPx).toFixed(2)}px, ${(floatY - curPy).toFixed(2)}px, 0) scale(${scale})`;
        if (mediaRef.current) mediaRef.current.style.transform = transformStr;
        if (introRef.current) introRef.current.style.transform = transformStr;
      }

      if (!cfg.video) {
        const causticH = Math.min(height * 0.24, 190);
        const grad = ctx.createLinearGradient(0, 0, 0, causticH);
        grad.addColorStop(0, 'rgba(92, 246, 255, 0.22)');
        grad.addColorStop(0.55, 'rgba(0, 200, 255, 0.07)');
        grad.addColorStop(1, 'rgba(0, 120, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let x = 0; x <= width; x += Math.max(36, width / 22)) {
          const wave = Math.sin(x * 0.0085 + t * 1.45) * 13 + Math.cos(x * 0.014 - t * 0.85) * 7;
          ctx.lineTo(x, causticH * 0.52 + wave);
        }
        ctx.lineTo(width, 0);
        ctx.closePath();
        ctx.fill();

        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          const yFrac = ((b.y - t * b.speed) % 1 + 1) % 1;
          const bx = b.x * width + Math.sin(t * b.freq + i) * b.amp;
          const by = yFrac * height;
          ctx.fillStyle = `rgba(128, 246, 255, ${b.alpha})`;
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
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

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [cfg.crimsonShards, cfg.video]);

  return (
    <div className={`p3r-bg p3r-bg--${variant}`} aria-hidden="true">
      {cfg.video ? (
        <>
          {/* Seamless 24s Underwater Loop (always running underneath) */}
          <video
            ref={mediaRef}
            className="p3r-bg-art p3r-bg-video"
            src={assetUrl(cfg.video)}
            poster={assetUrl(cfg.poster)}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            style={{ '--art-pos': cfg.artPos, '--art-pos-mobile': cfg.mobilePos }}
          />
          {/* One-Shot Persona 3 Reload Water-Splash Plunge Intro */}
          {cfg.introVideo && !introDone && (
            <video
              ref={introRef}
              className={`p3r-bg-art p3r-bg-video p3r-bg-intro${introFading ? ' fading' : ''}`}
              src={assetUrl(cfg.introVideo)}
              autoPlay
              muted
              playsInline
              preload="auto"
              style={{ '--art-pos': cfg.artPos, '--art-pos-mobile': cfg.mobilePos }}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (!introFading && v.duration && v.currentTime >= v.duration - 0.3) {
                  setIntroFading(true);
                }
              }}
              onEnded={() => {
                setIntroFading(true);
                setTimeout(() => setIntroDone(true), 280);
              }}
            />
          )}
        </>
      ) : (
        <img
          ref={mediaRef}
          className="p3r-bg-art"
          src={assetUrl(cfg.art)}
          alt=""
          decoding="async"
          fetchPriority="high"
          style={{ '--art-pos': cfg.artPos, '--art-pos-mobile': cfg.mobilePos }}
        />
      )}
      <div className="p3r-bg-tint" style={{ background: cfg.tint }} />
      {cfg.showWhiteSlice && <div className="p3r-bg-white-triangle" />}
      {cfg.watermark && <div className="p3r-bg-watermark">{cfg.watermark}</div>}
      <canvas ref={canvasRef} className="p3r-bg-canvas" />
    </div>
  );
}
