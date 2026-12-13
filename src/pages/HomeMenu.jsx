import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import P3Backdrop from '../components/P3Backdrop';
import { PROFILE } from '../data/cahyaPortfolio';
import { playConfirmSfx, playHoverSfx } from '../utils/sfx';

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

export default function HomeMenu({ locale }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [popKey, setPopKey] = useState(0);

  const activate = (idx) => {
    setActive((prev) => {
      if (prev === idx) return prev;
      playHoverSfx();
      setPopKey((k) => k + 1);
      return idx;
    });
  };

  const trigger = (item) => {
    playConfirmSfx();
    if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else if (item.path) {
      navigate(item.path);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        activate((active - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        activate((active + 1) % MENU_ITEMS.length);
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement?.tagName === 'BUTTON') return;
        e.preventDefault();
        trigger(MENU_ITEMS[active]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const activeItem = MENU_ITEMS[active];

  return (
    <section className="p3r-screen p3r-home" aria-label="Persona 3 Reload Main Menu">
      <P3Backdrop variant="menu" />

      {/* Far-Left Vertical Editorial Typography bleeding behind protagonist (matches P3R Pause Menu) */}
      <div className="p3r-left-edge-type" aria-hidden="true">
        <span>CAHYA</span>
      </div>

      {/* Top-Left Authentic P3R Stark White Box (mirrors ¥ Wallet Box in real P3R) */}
      <div className={`p3r-wallet-box${mounted ? ' mounted' : ''}`}>
        <div className="p3r-wallet-main">
          <span className="p3r-wallet-prefix">GPA</span>
          <span className="p3r-wallet-num">{PROFILE.gpa}</span>
        </div>
        <div className="p3r-wallet-sub">{PROFILE.fullName.toLowerCase()} · unnes</div>
      </div>

      {/* Center Tightly-Stacked Alternating-Angle Persona 3 Reload Command Menu */}
      <div className="p3r-menu-stage">
        <nav className="p3r-menu-stack" aria-label="Portfolio menu">
          {MENU_ITEMS.map((item, i) => {
            const isActive = active === i;
            return (
              <a
                key={item.id}
                href={item.href || item.path}
                target={item.href ? '_blank' : undefined}
                rel={item.href ? 'noopener noreferrer' : undefined}
                className={`p3r-menu-item p3r-menu-item--${item.size}${isActive ? ' active' : ''}${mounted ? ' mounted' : ''}`}
                style={{
                  '--item-rot': `${item.rot}deg`,
                  '--item-x': `${item.offsetX}px`,
                  '--item-delay': `${i * 38}ms`,
                  zIndex: isActive ? 30 : 10 + i,
                }}
                onMouseEnter={() => activate(i)}
                onFocus={() => activate(i)}
                onClick={(e) => {
                  activate(i);
                  if (item.href) {
                    playConfirmSfx();
                    return;
                  }
                  e.preventDefault();
                  trigger(item);
                }}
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
                  <span className="p3r-menu-text-wrap">
                    <span className="p3r-menu-text p3r-menu-text--base">{item.label}</span>
                    <span className="p3r-menu-text p3r-menu-text--red" aria-hidden="true">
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
    </section>
  );
}
