import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import P3Backdrop from '../components/P3Backdrop';
import { ABOUT_PROFILES, PROFILE } from '../data/cahyaPortfolio';
import { playBackSfx, playTabSfx } from '../utils/sfx';
import { assetUrl } from '../utils/asset';
import { P3BadgeIcon, P3CharCutout, P3NewStamp } from '../components/P3Icons';

const ARCHETYPE_ICONS = ['evoker', 'star', 'diamond'];

const DISCIPLINE_STATS = [
  [
    { code: 'WEB', val: 94 },
    { code: 'BCK', val: 90 },
    { code: 'AI', val: 92 },
    { code: 'CV', val: 88 },
    { code: 'FLM', val: 96 },
  ],
  [
    { code: 'GO', val: 89 },
    { code: 'JS', val: 95 },
    { code: 'NLP', val: 93 },
    { code: 'YLO', val: 90 },
    { code: 'SQL', val: 91 },
  ],
  [
    { code: 'DIR', val: 96 },
    { code: 'EDT', val: 95 },
    { code: 'VFX', val: 88 },
    { code: 'PHT', val: 90 },
    { code: '3D', val: 85 },
  ],
];

function t(val, locale) {
  if (typeof val === 'string') return val;
  return val?.[locale] || val?.en || '';
}

export default function AboutPage({ locale }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);

  const step = (delta) => {
    playTabSfx();
    setActive((i) => (i + delta + ABOUT_PROFILES.length) % ABOUT_PROFILES.length);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1);
      else if (e.key === 'Escape' || e.key === 'Backspace') {
        playBackSfx();
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  const current = ABOUT_PROFILES[active];
  const statBars = DISCIPLINE_STATS[active] || DISCIPLINE_STATS[0];

  return (
    <section className="p3r-screen p3r-status-screen p3r-enter-stage" aria-label="Status Profile">
      <P3Backdrop variant="about" />

      {/* Authentic P3R Giant Diagonal Stark White Top Ribbon (mirrors Ken Amada / Nemesis screen) */}
      <div className="p3r-status-ribbon p3r-pop-ribbon">
        <div className="p3r-status-ribbon-inner">
          <button type="button" className="p3r-lr-btn dark" onClick={() => step(-1)} aria-label="Previous profile">
            <span className="p3r-lr-arrow">◄</span>
            <span className="p3r-lr-letter">L</span>
          </button>

          <div className="p3r-status-ribbon-copy">
            <div className="p3r-status-owner">{PROFILE.fullName}</div>
            <div className="p3r-status-arcana-row">
              <span className="p3r-status-arcana-ghost">{current.arcanaLabel}</span>
              <h1 className="p3r-status-archetype">{current.label}</h1>
            </div>
            <div className="p3r-status-metrics">
              <span>
                <em>SEM</em> <b>05</b>
              </span>
              <span>
                <em>GPA</em> <b>{PROFILE.gpa}</b>
              </span>
              <span className="p3r-status-major-inline">{t(current.major, locale)}</span>
            </div>
          </div>

          <button type="button" className="p3r-lr-btn dark" onClick={() => step(1)} aria-label="Next profile">
            <span className="p3r-lr-letter">R</span>
            <span className="p3r-lr-arrow">►</span>
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="p3r-status-main">
        {/* Left: Solid Midnight Navy Skill/Dossier Box (Authentic P3R flat geometry) */}
        <div key={`dossier-${active}`} className="p3r-status-dossier p3r-pop-left">
          <div className="p3r-status-dossier-head">
            <img src={assetUrl('/art/p3-arcana-card.jpg')} alt="" className="p3r-arcana-thumb" width="44" height="62" />
            <div className="p3r-status-dossier-meta">
              <div className="p3r-status-dossier-kicker">
                <P3BadgeIcon type={ARCHETYPE_ICONS[active]} />
                <span>{t(current.lower, locale)}</span>
              </div>
              <h2 className="p3r-status-dossier-title">{t(current.name, locale)}</h2>
            </div>
          </div>

          <div className="p3r-status-lines">
            {(current.upper[locale] || current.upper.en).map((line, idx) => (
              <div
                className="p3r-status-line p3r-pop-row"
                style={{ '--stagger': `${440 + idx * 55}ms` }}
                key={line}
              >
                <span className="p3r-status-line-num">{String(idx + 1).padStart(2, '0')}</span>
                <span>{line}</span>
              </div>
            ))}
          </div>

          <div className="p3r-status-switcher">
            {ABOUT_PROFILES.map((prof, idx) => (
              <button
                key={prof.id}
                type="button"
                className={`p3r-status-tab${idx === active ? ' active' : ''}`}
                onClick={() => {
                  if (idx !== active) {
                    playTabSfx();
                    setActive(idx);
                  }
                }}
              >
                <P3CharCutout index={idx} className="p3r-tab-char" />
                <P3BadgeIcon type={ARCHETYPE_ICONS[idx]} className="p3r-tab-badge" />
                <span>{prof.label}</span>
                {idx === 0 && <P3NewStamp className="p3r-tab-new" />}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Cut-In Portrait + Authentic P3R Slanted Cyan Stat Bars */}
        <div className="p3r-status-right">
          <div key={`cutin-${active}`} className={`p3r-cutin-box p3r-pop-right${current.portraitIsPhoto ? ' is-photo' : ''}`}>
            <img src={assetUrl(current.portraitSrc)} alt={current.portraitTag} className="p3r-cutin-img" />
            <div className="p3r-cutin-caption">{current.portraitTag}</div>
          </div>

          <div className="p3r-stat-bars p3r-pop-up" aria-label="Skill parameters">
            {statBars.map((st, idx) => (
              <div className="p3r-stat-row" key={st.code}>
                <span className="p3r-stat-code">{st.code}</span>
                <span className="p3r-stat-val">{st.val}</span>
                <div className="p3r-stat-track">
                  <div
                    className="p3r-stat-fill p3r-stat-fill-anim"
                    style={{ '--target-w': `${st.val}%`, '--stagger': `${520 + idx * 65}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Authentic P3R Bottom-Right Footer Guide */}
      <footer className="p3r-sub-guide">
        <button
          type="button"
          className="p3r-sub-guide-btn"
          onClick={() => step(1)}
        >
          <b>L/R</b> Switch Dossier
        </button>
        <button
          type="button"
          className="p3r-sub-guide-btn"
          onClick={() => {
            playBackSfx();
            navigate('/');
          }}
        >
          <b>⎋</b> Back
        </button>
      </footer>
    </section>
  );
}
