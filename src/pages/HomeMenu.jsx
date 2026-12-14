import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import P3Backdrop from '../components/P3Backdrop';
import P3CriticalCutIn, { preloadCriticalCutIn } from '../components/P3CriticalCutIn';
import { PROFILE } from '../data/cahyaPortfolio';
import { playConfirmSfx, playCriticalSfx, playHoverSfx } from '../utils/sfx';

const MENU_ITEMS = [
  {
    id: 'about',
    label: 'STATUS',
    path: '/about',
    rot: -13,
    offsetX: -12,
    size: 'md',
    guide: {
      en: 'Inspect profile, stats & disciplines',
      id: 'Lihat profil, status & keahlian utama',
    },
  },
  {
    id: 'works',
    label: 'WORKS',
    path: '/works',
    rot: -9,
    offsetX: 8,
    size: 'lg',
    guide: {
      en: 'Explore 10 featured works & archive',
      id: 'Jelajahi 10 karya unggulan & arsip proyek',
    },
  },
  {
    id: 'resume',
    label: 'RESUME',
    path: '/resume',
    rot: -12,
    offsetX: -4,
    size: 'md',
    guide: {
      en: 'Check education, tech stack & roles',
      id: 'Cek pendidikan, teknologi & pengalaman',
    },
  },
  {
    id: 'certs',
    label: 'AWARDS',
    path: '/certs',
    rot: -7,
    offsetX: 6,
    size: 'md',
    guide: {
      en: 'Verify national awards & certificates',
      id: 'Lihat penghargaan nasional & sertifikasi',
    },
  },
  {
    id: 'socials',
    label: 'SOCIAL LINK',
    path: '/socials',
    rot: -5,
    offsetX: 16,
    size: 'sm',
    guide: {
      en: 'Connect on LinkedIn, Instagram & Email',
      id: 'Terhubung lewat LinkedIn, Instagram & Email',
    },
  },
  {
    id: 'github',
    label: 'GITHUB',
    href: PROFILE.github,
    rot: 9,
    offsetX: 2,
    size: 'md',
    guide: {
      en: 'Open Lichtttt211 repositories',
      id: 'Buka seluruh repositori GitHub Lichtttt211',
    },
  },
];

function renderWaveLabel(label, rowIdx) {
  return [...label].map((ch, ci) =>
    ch === ' ' ? (
      <span key={ci} className="p3r-menu-ch-space">
        {' '}
      </span>
    ) : (
      <span
        key={ci}
        className="p3r-menu-ch"
        style={{ '--ch-delay': `${-(rowIdx * 0.42 + ci * 0.14).toFixed(2)}s` }}
      >
        {ch}
      </span>
    )
  );
}

export default function HomeMenu({ locale }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const [cutInUrl, setCutInUrl] = useState(null);
  const [diving, setDiving] = useState(null);

  const stackRef = useRef(null);
  const activeRef = useRef(0);
  const diveTimerRef = useRef(null);
  const touchStartPos = useRef({ x: 0, y: 0 });
  const touchTotalMove = useRef(0);
  const touchJustSelected = useRef(false);
  const suppressNextClick = useRef(false);

  const activate = (idx) => {
    if (diving !== null) return;
    if (idx < 0 || idx >= MENU_ITEMS.length) return;
    if (activeRef.current === idx) return;
    activeRef.current = idx;
    playHoverSfx();
    setActive(idx);
    setPopKey((k) => k + 1);
  };

  const trigger = (item, idx = activeRef.current) => {
    if (diving !== null) return;
    if (item.href) {
      playCriticalSfx();
      setCutInUrl(item.href);
    } else if (item.path) {
      playConfirmSfx();
      setDiving({ idx });
      clearTimeout(diveTimerRef.current);
      diveTimerRef.current = setTimeout(() => {
        navigate(item.path);
      }, 280);
    }
  };

  // Zero-dead-zone hit resolver: checks exact element first, then nearest vertical menu item
  const findMenuIdxAtPoint = (clientX, clientY, allowVerticalSnap = false) => {
    const hit = document.elementFromPoint(clientX, clientY);
    const directRow = hit?.closest?.('[data-menu-idx]');
    if (directRow) {
      const idx = Number(directRow.getAttribute('data-menu-idx'));
      if (!Number.isNaN(idx)) return idx;
    }

    if (!allowVerticalSnap || !stackRef.current) return -1;
    const rows = stackRef.current.querySelectorAll('[data-menu-idx]');
    let bestIdx = -1;
    let bestDist = Infinity;

    rows.forEach((el) => {
      const r = el.getBoundingClientRect();
      const centerY = r.top + r.height * 0.5;
      const dist = Math.abs(clientY - centerY);
      if (clientY >= r.top - 14 && clientY <= r.bottom + 14 && dist < bestDist) {
        bestDist = dist;
        bestIdx = Number(el.getAttribute('data-menu-idx'));
      }
    });

    return bestIdx;
  };

  useEffect(() => {
    preloadCriticalCutIn();
    const t = setTimeout(() => setMounted(true), 90);
    const onPageShow = () => {
      setCutInUrl(null);
      setDiving(null);
    };
    window.addEventListener('pageshow', onPageShow);
    return () => {
      clearTimeout(t);
      clearTimeout(diveTimerRef.current);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        activate((activeRef.current - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        activate((activeRef.current + 1) % MENU_ITEMS.length);
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement?.tagName === 'BUTTON') return;
        e.preventDefault();
        trigger(MENU_ITEMS[activeRef.current]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Global full-screen touch cursor tracking on Home Menu (like X5464 TouchNav, zero dead zones)
  useEffect(() => {
    const isInteractiveHud = (target) =>
      Boolean(target?.closest?.('.p3r-hud-top, .p3r-mobile-dock'));

    const onTouchStart = (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      if (isInteractiveHud(e.target)) return;
      const t = e.touches[0];
      touchStartPos.current = { x: t.clientX, y: t.clientY };
      touchTotalMove.current = 0;
      suppressNextClick.current = false;

      const idx = findMenuIdxAtPoint(t.clientX, t.clientY, true);
      if (idx >= 0 && idx !== activeRef.current) {
        touchJustSelected.current = true;
        activate(idx);
      } else {
        touchJustSelected.current = false;
      }
    };

    const onTouchMove = (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      if (isInteractiveHud(e.target)) return;
      const t = e.touches[0];
      const dist = Math.hypot(
        t.clientX - touchStartPos.current.x,
        t.clientY - touchStartPos.current.y
      );
      if (dist > 8) {
        touchTotalMove.current = dist;
        suppressNextClick.current = true;
      }

      const idx = findMenuIdxAtPoint(t.clientX, t.clientY, true);
      if (idx >= 0) {
        activate(idx);
      }
    };

    const onTouchEnd = () => {
      if (touchTotalMove.current > 8 || touchJustSelected.current) {
        suppressNextClick.current = true;
        setTimeout(() => {
          suppressNextClick.current = false;
          touchJustSelected.current = false;
        }, 360);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  const activeItem = MENU_ITEMS[active];
  const isDiving = diving !== null;

  return (
    <section
      className={`p3r-screen p3r-home${isDiving ? ' is-diving' : ''}`}
      aria-label="Persona 3 Reload Main Menu"
    >
      <P3Backdrop variant="menu" />

      {/* Top-Left Iconic Slanted Persona Typography (Cahya / Portofolio) */}
      <h1 className={`p3r-brand-title${mounted ? ' mounted' : ''}`}>
        <span>Cahya</span>
        <span>Portofolio</span>
      </h1>

      {/* Center Tightly-Stacked Alternating-Angle Persona 3 Reload Command Menu */}
      <div className="p3r-menu-stage">
        <nav
          ref={stackRef}
          className="p3r-menu-stack"
          aria-label="Portfolio menu"
        >
          {MENU_ITEMS.map((item, i) => {
            const isActive = active === i;
            const isPicked = diving?.idx === i;
            return (
              <a
                key={item.id}
                data-menu-idx={i}
                href={item.href || item.path}
                target={item.href ? '_blank' : undefined}
                rel={item.href ? 'noopener noreferrer' : undefined}
                className={`p3r-menu-item p3r-menu-item--${item.size}${isActive ? ' active' : ''}${isPicked ? ' is-picked' : ''}${mounted ? ' mounted' : ''}`}
                style={{
                  '--item-rot': `${item.rot}deg`,
                  '--item-x': `${item.offsetX}px`,
                  '--item-delay': `${i * 38}ms`,
                  zIndex: isActive ? 30 : 10 + i,
                }}
                onMouseEnter={() => activate(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') activate(i);
                }}
                onFocus={() => activate(i)}
                onClick={(e) => {
                  if (suppressNextClick.current || touchJustSelected.current) {
                    e.preventDefault();
                    suppressNextClick.current = false;
                    touchJustSelected.current = false;
                    return;
                  }
                  activate(i);
                  e.preventDefault();
                  trigger(item, i);
                }}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="p3r-menu-rotator">
                  {/* Authentic P3R White + Hot-Pink Edged Diagonal Shard */}
                  <span
                    key={isActive ? `shard-${i}-${popKey}` : `idle-${i}`}
                    className={`p3r-menu-shard-pink${isActive ? ' pop' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="p3r-menu-shard-white" aria-hidden="true" />

                  {/* Dual-color Split Typography: Black protruding top-left + Scarlet Red over white shard */}
                  <span className="p3r-menu-text-wrap" aria-hidden="true">
                    <span className="p3r-menu-text p3r-menu-text--base">
                      {isActive ? item.label : renderWaveLabel(item.label, i)}
                    </span>
                    <span className="p3r-menu-text p3r-menu-text--red">
                      {item.label}
                    </span>
                  </span>
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Bottom-Right Authentic P3R Command Guide */}
      <footer className={`p3r-command-guide${mounted ? ' mounted' : ''}`}>
        <div className="p3r-guide-desc">{activeItem.guide[locale]}</div>
        <div className="p3r-guide-rule">
          <span>Command</span>
          <i />
        </div>
        <div className="p3r-guide-keys">
          <span>
            <b>↵</b> Confirm
          </span>
          <span>
            <b>↑↓</b> Select
          </span>
        </div>
      </footer>

      {/* Authentic P3R 0:04 Royal-Blue Water Wash (behind menu text) + Seamless #070d38 Seal Curtain (over everything) */}
      {isDiving && (
        <>
          <div className="p3r-home-water-overlay" aria-hidden="true">
            <div className="p3r-home-water-wave" />
          </div>
          <div className="p3r-home-seal-overlay" aria-hidden="true">
            <div className="p3r-home-seal-curtain" />
          </div>
        </>
      )}

      <P3CriticalCutIn
        active={Boolean(cutInUrl)}
        label="GITHUB · LICHTTTT211"
        onComplete={() => {
          const target = cutInUrl;
          setCutInUrl(null);
          if (target) {
            window.location.assign(target);
          }
        }}
      />
    </section>
  );
}
