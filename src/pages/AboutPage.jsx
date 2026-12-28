import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import P3Backdrop from '../components/P3Backdrop';
import P3SocialStatsOverlay from '../components/P3SocialStatsOverlay';
import { ABOUT_PROFILES, PROFILE } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playHoverSfx, playTabSfx } from '../utils/sfx';
import { assetUrl } from '../utils/asset';

const STATS_HEROES = [
  {
    num: '01',
    charName: 'Makoto Yuki',
    roleTag: 'LEADER',
    arcanaWord: 'Fool',
    rankLabel: 'Sem 05',
    personaTitle: 'Full-Stack Dev',
    specialtyKind: 'SPECIALTY',
    specialtyLabel: 'Full-Stack',
    metricA: { label: 'Projects', val: '18' },
    metricB: { label: 'GPA', val: '3.77' },
    barA: { label: 'GPA', value: '3.77', max: '4.00', pct: 94 },
    barB: { label: 'WRK', value: '18', max: '18', pct: 100 },
    portrait: '/art/p3r-stat-makoto.webp',
    accent: '#009dff',
    ghost: 'rgba(0, 88, 255, 0.52)',
    badgeColor: '#00a8ff',
    stats: [
      { code: 'WEB', val: 94 },
      { code: 'BCK', val: 90 },
      { code: 'AI', val: 92 },
      { code: 'CV', val: 88 },
      { code: 'FLM', val: 96 },
    ],
  },
  {
    num: '02',
    charName: 'Akihiko Sanada',
    roleTag: 'PARTY',
    arcanaWord: 'Emperor',
    rankLabel: 'SINTA 4',
    personaTitle: 'AI & CV Builder',
    specialtyKind: 'SPECIALTY',
    specialtyLabel: 'ML & Vision',
    metricA: { label: 'IndoBERT', val: '91.3%' },
    metricB: { label: 'Papers', val: '02' },
    barA: { label: 'ACC', value: '91.3', max: '100', pct: 91 },
    barB: { label: 'PUB', value: '02', max: '02', pct: 100 },
    portrait: '/art/p3r-stat-akihiko.webp',
    accent: '#e60026',
    ghost: 'rgba(210, 18, 46, 0.48)',
    badgeColor: '#ff3b30',
    stats: [
      { code: 'GO', val: 89 },
      { code: 'JS', val: 95 },
      { code: 'NLP', val: 93 },
      { code: 'YLO', val: 90 },
      { code: 'SQL', val: 91 },
    ],
  },
  {
    num: '03',
    charName: 'Aigis',
    roleTag: 'PARTY',
    arcanaWord: 'Chariot',
    rankLabel: '2× 1st',
    personaTitle: 'Visual & Film',
    specialtyKind: 'SPECIALTY',
    specialtyLabel: 'Film & 3D',
    metricA: { label: 'National', val: '2× 1st' },
    metricB: { label: 'Certs', val: '06' },
    barA: { label: 'DIR', value: '96', max: '100', pct: 96 },
    barB: { label: 'AWD', value: '04', max: '04', pct: 100 },
    portrait: '/art/p3r-stat-aigis.webp',
    accent: '#d8cf18',
    ghost: 'rgba(176, 170, 20, 0.52)',
    badgeColor: '#ff8c00',
    stats: [
      { code: 'DIR', val: 96 },
      { code: 'EDT', val: 95 },
      { code: 'VFX', val: 88 },
      { code: 'PHT', val: 90 },
      { code: '3D', val: 85 },
    ],
  },
];

function t(val, locale) {
  if (typeof val === 'string') return val;
  return val?.[locale] || val?.en || '';
}

function SpecialtyStarburst({ color }) {
  return (
    <svg className="p3r-atk-burst" viewBox="0 0 64 46" fill="none" aria-hidden="true">
      <path
        d="M18 4 L23 16 L37 11 L28 22 L42 29 L26 30 L27 43 L18 32 L7 38 L13 26 L2 18 L15 17 Z"
        fill={color}
      />
      <circle cx="20" cy="23" r="4.5" fill="#ffffff" />
      <path
        d="M44 15 L47 21 L54 19 L49 25 L56 29 L48 30 L48 37 L44 31 L37 34 L41 27 L35 22 L42 22 Z"
        fill={color}
        opacity="0.92"
      />
    </svg>
  );
}

export default function AboutPage({ locale }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [panelMode, setPanelMode] = useState('dossier'); // 'dossier' | 'skills'
  const [socialStatsPhase, setSocialStatsPhase] = useState('closed'); // 'closed' | 'open' | 'closing'
  const closeTimerRef = useRef(null);

  const step = (delta) => {
    playTabSfx();
    setActive((i) => (i + delta + ABOUT_PROFILES.length) % ABOUT_PROFILES.length);
  };

  const switchPanel = (mode) => {
    if (panelMode === mode) return;
    playHoverSfx();
    setPanelMode(mode);
  };

  const openSocialStats = useCallback(() => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    playConfirmSfx();
    setSocialStatsPhase('open');
  }, []);

  const closeSocialStats = useCallback(() => {
    setSocialStatsPhase((prev) => {
      if (prev !== 'open') return prev;
      playBackSfx();
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = window.setTimeout(() => {
        setSocialStatsPhase('closed');
      }, 420);
      return 'closing';
    });
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (socialStatsPhase !== 'closed') return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1);
      else if (e.key.toLowerCase() === 'q') switchPanel('dossier');
      else if (e.key.toLowerCase() === 'e') switchPanel('skills');
      else if (e.key.toLowerCase() === 's') openSocialStats();
      else if (e.key === 'Escape' || e.key === 'Backspace') {
        playBackSfx();
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, openSocialStats, panelMode, socialStatsPhase]);

  const current = ABOUT_PROFILES[active];
  const hero = STATS_HEROES[active] || STATS_HEROES[0];
  const lines = current.upper[locale] || current.upper.en;

  return (
    <section
      className="p3r-screen p3r-stats-screen p3r-enter-stage"
      style={{ '--hero-accent': hero.accent, '--hero-ghost': hero.ghost }}
      aria-label="Persona 3 Reload Status Screen"
    >
      <P3Backdrop variant="about" accentColor={hero.accent} />

      {/* Top-Right Iconic Slanted Dual Pills (mirrors ZL THEURGY / PERSONA ZR) */}
      <div className="p3r-stats-top-pills p3r-pop-right" role="tablist" aria-label="View mode">
        <button
          type="button"
          role="tab"
          aria-selected={panelMode === 'dossier'}
          className={`p3r-stats-pill${panelMode === 'dossier' ? ' active' : ''}`}
          onClick={() => switchPanel('dossier')}
        >
          <span className="p3r-pill-key">Q</span>
          <span>DOSSIER</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={panelMode === 'skills'}
          className={`p3r-stats-pill${panelMode === 'skills' ? ' active' : ''}`}
          onClick={() => switchPanel('skills')}
        >
          <span>SKILLS</span>
          <span className="p3r-pill-key">E</span>
        </button>
      </div>

      {/* Right Full-Height Character Bust with Lagged Colored Afterimage Ghost (exact P3R Stats look) */}
      <div key={`hero-art-${active}`} className="p3r-stats-portrait-stage">
        <div
          className="p3r-stats-portrait-ghost p3r-ghost-lag"
          style={{
            WebkitMaskImage: `url(${assetUrl(hero.portrait)})`,
            maskImage: `url(${assetUrl(hero.portrait)})`,
          }}
          aria-hidden="true"
        />
        <img
          src={assetUrl(hero.portrait)}
          alt={hero.charName}
          className="p3r-stats-portrait-img p3r-portrait-cutin"
        />
        <div className="p3r-stats-role-plate p3r-role-pop">
          <span className="p3r-role-checkers" aria-hidden="true">
            <i />
            <i />
          </span>
          <span>{hero.roleTag}</span>
        </div>
      </div>

      {/* Main Slanted Persona 3 Reload STATS Ribbon + Dossier/Skills Area */}
      <div className="p3r-stats-content">
        {/* Diagonal < L • • • R > Bumper Row */}
        <div className="p3r-stats-lr-bar p3r-pop-ribbon">
          <button
            type="button"
            className="p3r-lr-btn"
            onClick={() => step(-1)}
            aria-label="Previous status slide"
          >
            <span className="p3r-lr-arrow">◄</span>
            <span className="p3r-lr-letter">L</span>
          </button>

          <div className="p3r-stats-dots" role="tablist" aria-label="Status slides">
            {STATS_HEROES.map((item, idx) => (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`${item.charName} — ${ABOUT_PROFILES[idx]?.label}`}
                className={`p3r-stats-dot${idx === active ? ' active' : ''}`}
                onClick={() => {
                  if (idx !== active) {
                    playTabSfx();
                    setActive(idx);
                  }
                }}
              />
            ))}
          </div>

          <button
            type="button"
            className="p3r-lr-btn"
            onClick={() => step(1)}
            aria-label="Next status slide"
          >
            <span className="p3r-lr-letter">R</span>
            <span className="p3r-lr-arrow">►</span>
          </button>
        </div>

        {/* Iconic Slanted White + Jet-Black Diagonal STATS Ribbon (mirrors Aigis / Chariot screen) */}
        <div key={`ribbon-${active}`} className="p3r-stats-diag-ribbon p3r-pop-ribbon">
          {/* Giant Cut-Off Numeral on Far Left */}
          <div className="p3r-stats-giant-num" aria-hidden="true">
            {hero.num}
          </div>

          <div className="p3r-stats-ribbon-body">
            {/* Upper Jet-Black Bar: Name / Level + HP Cyan & SP Yellow Bars */}
            <div className="p3r-stats-black-top">
              <div className="p3r-stats-name-group">
                <span className="p3r-stats-owner-name">{PROFILE.fullName}</span>
                <span className="p3r-stats-sub-char">{current.label}</span>
              </div>

              <div className="p3r-stats-lv-block">
                <span className="p3r-stats-lv-slash">/</span>
                <span className="p3r-stats-lv-lbl">Sem</span>
                <strong className="p3r-stats-lv-num">05</strong>
              </div>

              <div className="p3r-stats-mini-bars">
                <div className="p3r-mini-meter cyan">
                  <div className="p3r-mini-nums">
                    <b>{hero.barA.value}</b>
                    <span>/{hero.barA.max}</span>
                  </div>
                  <div className="p3r-mini-track">
                    <i style={{ width: `${hero.barA.pct}%` }} />
                  </div>
                  <em>{hero.barA.label}</em>
                </div>

                <div className="p3r-mini-meter yellow">
                  <div className="p3r-mini-nums">
                    <b>{hero.barB.value}</b>
                    <span>/{hero.barB.max}</span>
                  </div>
                  <div className="p3r-mini-track">
                    <i style={{ width: `${hero.barB.pct}%` }} />
                  </div>
                  <em>{hero.barB.label}</em>
                </div>
              </div>
            </div>

            {/* Middle White Band: Arcana + Rank + Persona Role */}
            <div className="p3r-stats-arcana-band">
              <span className="p3r-stats-arcana-name">{hero.arcanaWord}</span>
              <span className="p3r-stats-arcana-lv">{hero.rankLabel}</span>
              <h1 className="p3r-stats-persona-title">{hero.personaTitle}</h1>
            </div>

            {/* Thick Jet-Black Divider Bar */}
            <div className="p3r-stats-black-rule" aria-hidden="true" />

            {/* Bottom White Band: Starburst Specialty Badge + Attack/Defense Metrics */}
            <div className="p3r-stats-bottom-band">
              <div className="p3r-stats-atk-wrap">
                <SpecialtyStarburst color={hero.badgeColor} />
                <div className="p3r-stats-atk-copy">
                  <span className="p3r-stats-atk-kicker">{hero.specialtyKind}</span>
                  <strong className="p3r-stats-atk-val">{hero.specialtyLabel}</strong>
                </div>
              </div>

              <div className="p3r-stats-inline-metrics">
                <span>
                  {hero.metricA.label} <b>• {hero.metricA.val}</b>
                </span>
                <span>
                  {hero.metricB.label} <b>• {hero.metricB.val}</b>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower-Left Authentic P3R Midnight Navy Dossier / Skills Panel */}
        <div key={`panel-${active}-${panelMode}`} className="p3r-stats-lower-panel p3r-pop-left">
          <div className="p3r-stats-lower-watermark" aria-hidden="true">
            {hero.arcanaWord.toUpperCase()}
          </div>

          <div className="p3r-stats-lower-head">
            <div className="p3r-stats-cobalt-wedge" aria-hidden="true" />
            <img
              src={assetUrl('/images/portrait.png')}
              alt={PROFILE.fullName}
              className="p3r-stats-avatar"
              width="42"
              height="42"
            />
            <div className="p3r-stats-lower-meta">
              <div className="p3r-stats-lower-kicker-row">
                <span className="p3r-info-pill">Info</span>
                <span className="p3r-stats-lower-kicker">{t(current.lower, locale)}</span>
              </div>
              <h2 className="p3r-stats-lower-title">{t(current.major, locale)}</h2>
            </div>

            <span className="p3r-stats-arcana-chip">
              ARCANA {hero.num} · {hero.arcanaWord.toUpperCase()}
            </span>

            <div className="p3r-stats-mobile-toggle">
              <button
                type="button"
                className={panelMode === 'dossier' ? 'active' : ''}
                onClick={() => switchPanel('dossier')}
              >
                DOSSIER
              </button>
              <button
                type="button"
                className={panelMode === 'skills' ? 'active' : ''}
                onClick={() => switchPanel('skills')}
              >
                SKILLS
              </button>
            </div>
          </div>

          <div className="p3r-stats-divider" aria-hidden="true" />

          {panelMode === 'dossier' ? (
            <div className="p3r-status-lines">
              {lines.map((line, idx) => (
                <div
                  className="p3r-status-line p3r-pop-row"
                  style={{ '--stagger': `${100 + idx * 35}ms` }}
                  key={line}
                >
                  <span className="p3r-status-line-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p3r-stats-bars-panel" aria-label="Skill parameters">
              {hero.stats.map((st, idx) => (
                <div className="p3r-stat-row" key={st.code}>
                  <span className="p3r-stat-code">{st.code}</span>
                  <span className="p3r-stat-val">{st.val}</span>
                  <div className="p3r-stat-track">
                    <div
                      className="p3r-stat-fill p3r-stat-fill-anim"
                      style={{ '--target-w': `${st.val}%`, '--stagger': `${100 + idx * 40}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Authentic P3R Bottom-Right Footer Guide */}
      <footer className="p3r-sub-guide">
        <button
          type="button"
          className="p3r-sub-guide-btn p3r-sub-guide-btn--accent"
          onClick={openSocialStats}
        >
          <b>S</b> Social Stats
        </button>
        <button type="button" className="p3r-sub-guide-btn" onClick={() => step(1)}>
          <b>L/R</b> Switch
        </button>
        <button
          type="button"
          className="p3r-sub-guide-btn"
          onClick={() => switchPanel(panelMode === 'dossier' ? 'skills' : 'dossier')}
        >
          <b>Q/E</b> {panelMode === 'dossier' ? 'Skills' : 'Dossier'}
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

      <P3SocialStatsOverlay
        phase={socialStatsPhase}
        locale={locale}
        onClose={closeSocialStats}
      />
    </section>
  );
}
