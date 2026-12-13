import { useEffect } from 'react';

const MAX_LEVEL = 6;

const SOCIAL_STATS_DATA = [
  {
    id: 'top',
    level: 6,
    isMax: true,
    label: { en: 'Engineering', id: 'Engineering' },
    rank: { en: 'Full-Stack Dev', id: 'Full-Stack Dev' },
    cx: 388,
    cy: 176,
    fill: '#59c9ff',
    ringColor: '#8ef5ff',
    emblem: 'burst',
  },
  {
    id: 'left',
    level: 5,
    isMax: false,
    label: { en: 'Academics', id: 'Academics' },
    rank: { en: 'GPA 3.77 · UNNES', id: 'IPK 3,77 · UNNES' },
    cx: 282,
    cy: 324,
    fill: '#4c8dff',
    ringColor: '#5da6ff',
    emblem: 'star',
  },
  {
    id: 'right',
    level: 5,
    isMax: false,
    label: { en: 'Creativity', id: 'Creativity' },
    rank: { en: '2× 1st National', id: '2× Juara 1 Nas.' },
    cx: 456,
    cy: 336,
    fill: '#1b4be6',
    ringColor: '#3d6eff',
    emblem: 'rings',
  },
];

function StatEmblem({ type }) {
  if (type === 'burst') {
    return (
      <svg viewBox="0 0 28 24" className="p3r-sstats-emblem" aria-hidden="true">
        <path
          d="M14 1 L16.2 9.2 L24.5 5.5 L18.5 12 L25 18.5 L16.2 14.8 L14 23 L11.8 14.8 L3 18.5 L9.5 12 L3.5 5.5 L11.8 9.2 Z"
          fill="#060c20"
        />
      </svg>
    );
  }
  if (type === 'star') {
    return (
      <svg viewBox="0 0 28 24" className="p3r-sstats-emblem" aria-hidden="true">
        <path
          d="M14 1.5 L17 9 L25.5 9.5 L18.8 14.5 L21.2 22.5 L14 17.6 L6.8 22.5 L9.2 14.5 L2.5 9.5 L11 9 Z"
          fill="#060c20"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 24" className="p3r-sstats-emblem" aria-hidden="true">
      <circle cx="10.5" cy="12" r="6.2" fill="none" stroke="#060c20" strokeWidth="2.6" />
      <circle cx="17.5" cy="12" r="6.2" fill="none" stroke="#060c20" strokeWidth="2.6" />
    </svg>
  );
}

export default function P3SocialStatsOverlay({ phase, locale = 'id', onClose }) {
  useEffect(() => {
    if (phase === 'closed') return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [phase, onClose]);

  if (phase === 'closed') return null;

  const isClosing = phase === 'closing';
  const maxR = 122;

  return (
    <div
      className={`p3r-sstats-overlay${isClosing ? ' is-closing' : ' is-open'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Persona 3 Reload Social Stats"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Subtle dimmer over STATUS behind the diagonal sheet */}
      <div className="p3r-sstats-dim" aria-hidden="true" onClick={onClose} />

      {/* Slanted SOCIAL STATS Ribbon Title (Top-Left, mirrors P3R Reference) */}
      <div className="p3r-sstats-header" aria-hidden="true">
        <span className="p3r-sstats-header-title">SOCIAL STATS</span>
      </div>

      {/* Giant Expanding / Collapsing Dark Charcoal-Slate Diagonal Triangle Sheet */}
      <div className="p3r-sstats-sheet" aria-hidden="true" />

      {/* Responsive Venn Diagram Stage */}
      <div className="p3r-sstats-stage">
        <div className="p3r-sstats-venn">
          {/* Vector SVG: 3 Overlapping Translucent Circles + Lv.6 Max Rings + Prismatic Center Triangle */}
          <svg
            className="p3r-sstats-svg"
            viewBox="0 0 680 510"
            fill="none"
            aria-hidden="true"
          >
            {/* Thin Level-6 MAX outer target rings for stats below Lv 6 */}
            <g className="p3r-sstats-rings">
              {SOCIAL_STATS_DATA.map((st) =>
                !st.isMax ? (
                  <circle
                    key={`ring-${st.id}`}
                    cx={st.cx}
                    cy={st.cy}
                    r={maxR}
                    stroke={st.ringColor}
                    strokeWidth="3.2"
                    opacity="0.72"
                    className={`p3r-sstats-ring p3r-sstats-ring--${st.id}`}
                    style={{ transformOrigin: `${st.cx}px ${st.cy}px` }}
                  />
                ) : null
              )}
            </g>

            {/* 3 Overlapping Screen-Blended Blue/Cyan Stat Circles (radius scaled to level / 6) */}
            <g className="p3r-sstats-circles">
              {SOCIAL_STATS_DATA.map((st) => {
                const r = Math.round(maxR * (st.level / MAX_LEVEL));
                return (
                  <circle
                    key={`circle-${st.id}`}
                    cx={st.cx}
                    cy={st.cy}
                    r={r}
                    fill={st.fill}
                    className={`p3r-sstats-circle p3r-sstats-circle--${st.id}`}
                    style={{ transformOrigin: `${st.cx}px ${st.cy}px` }}
                  />
                );
              })}
            </g>

            {/* Luminous Prismatic White-Cyan Central Triangle (with subtle RGB edge fringe) */}
            <g
              className="p3r-sstats-prism"
              style={{ transformOrigin: '368px 282px' }}
            >
              <polygon
                points="381,226 320,305 415,321"
                fill="none"
                stroke="#ff3a66"
                strokeWidth="3.5"
                opacity="0.78"
                transform="translate(-3, 1.5)"
              />
              <polygon
                points="381,226 320,305 415,321"
                fill="none"
                stroke="#4bffb5"
                strokeWidth="3.5"
                opacity="0.75"
                transform="translate(2.5, 2)"
              />
              <polygon
                points="381,226 320,305 415,321"
                fill="url(#p3rPrismGrad)"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinejoin="miter"
              />
              <defs>
                <linearGradient id="p3rPrismGrad" x1="320" y1="226" x2="415" y2="325" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                  <stop offset="52%" stopColor="#b8f8ff" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.96" />
                </linearGradient>
              </defs>
            </g>
          </svg>

          {/* Crisp Typography & Tilted Black Rank Bars Positioned Over Each Circle */}
          {SOCIAL_STATS_DATA.map((st) => (
            <div
              key={st.id}
              className={`p3r-sstats-node p3r-sstats-node--${st.id}`}
            >
              {st.id === 'left' ? (
                <div className="p3r-sstats-heading p3r-sstats-heading--left">
                  <span className="p3r-sstats-label">{st.label[locale] || st.label.en}</span>
                  <span className="p3r-sstats-num">{st.level}</span>
                </div>
              ) : (
                <div className="p3r-sstats-heading">
                  <span className="p3r-sstats-num">{st.level}</span>
                  <div className="p3r-sstats-label-col">
                    {st.isMax && <span className="p3r-sstats-max">M A X</span>}
                    <span className="p3r-sstats-label">{st.label[locale] || st.label.en}</span>
                  </div>
                </div>
              )}

              <div className={`p3r-sstats-bar p3r-sstats-bar--${st.id}`}>
                <span className="p3r-sstats-bar-icon">
                  <StatEmblem type={st.emblem} />
                </span>
                <span className="p3r-sstats-bar-text">{st.rank[locale] || st.rank.en}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-Right Back Control */}
      <div className="p3r-sstats-footer">
        <button type="button" className="p3r-sub-guide-btn" onClick={onClose}>
          <b>⎋</b> Back
        </button>
      </div>
    </div>
  );
}
