import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import P3Backdrop from '../components/P3Backdrop';
import P3PinkSlideTrail from '../components/P3PinkSlideTrail';
import { PROFILE, RESUME_SECTIONS } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playHoverSfx, playTabSfx } from '../utils/sfx';
import { P3BadgeIcon, P3CharCutout } from '../components/P3Icons';

const STAMP_LABELS = ['EDU', 'SKL', 'TRK', 'ORG'];
const STRIP_ICONS = ['evoker', 'blade', 'star', 'diamond'];
const ACCENT_COLORS = ['#0066ff', '#e052b0', '#c9142c', '#7b889c'];

const SECTION_META = {
  education: {
    effect: {
      en: '+SINTA-4 Published · Honors Academic Track',
      id: '+Publikasi SINTA-4 · Jalur Akademik Unggulan',
    },
    guide: {
      en: 'Review FMIPA UNNES education & journal publications',
      id: 'Tinjau pendidikan FMIPA UNNES & publikasi ilmiah',
    },
  },
  skills: {
    effect: {
      en: '+Full-Stack Engineering × Real-Time AI/CV',
      id: '+Full-Stack Engineering × Real-Time AI/CV',
    },
    guide: {
      en: 'Inspect software, AI & creative studio arsenal',
      id: 'Periksa stack teknologi web, AI & studio kreatif',
    },
  },
  services: {
    effect: {
      en: '+Hybrid Software Engineer × National Award Director',
      id: '+Software Engineer Hibrida × Juara Nasional Kreatif',
    },
    guide: {
      en: 'Explore four core engineering & media disciplines',
      id: 'Lihat 4 disiplin inti rekayasa & media kreatif',
    },
  },
  organizations: {
    effect: {
      en: '+Cross-Campus Creative & Software Collaborator',
      id: '+Kolaborator Kreatif & Software Lintas Kampus',
    },
    guide: {
      en: 'Review organizational & cross-campus field log',
      id: 'Tinjau pengalaman organisasi & proyek lapangan',
    },
  },
};

export default function ResumePage({ locale }) {
  const navigate = useNavigate();
  const rosterRef = useRef(null);
  const [active, setActive] = useState(0);
  const [rowIdx, setRowIdx] = useState(0);
  const [inspectMode, setInspectMode] = useState(false);

  const current = RESUME_SECTIONS[active];
  const currentMeta = SECTION_META[current.id] || SECTION_META.education;
  const activeRow = current.rows[rowIdx] || current.rows[0];
  const [progVal, ...progRest] = (current.progress || '').split(' ');
  const progUnit = progRest.join(' ');

  const selectSection = (idx, useTabSound = false) => {
    const next = (idx + RESUME_SECTIONS.length) % RESUME_SECTIONS.length;
    if (next !== active) {
      if (useTabSound) playTabSfx();
      else playHoverSfx();
      setActive(next);
      setRowIdx(0);
    }
  };

  const selectRow = (idx) => {
    if (idx !== rowIdx) {
      playHoverSfx();
      setRowIdx(idx);
    }
  };

  const toggleInspect = (nextState) => {
    const target = typeof nextState === 'boolean' ? nextState : !inspectMode;
    if (target) playConfirmSfx();
    else playBackSfx();
    setInspectMode(target);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (inspectMode) {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectRow((rowIdx - 1 + current.rows.length) % current.rows.length);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectRow((rowIdx + 1) % current.rows.length);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          selectSection(active - 1, true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          selectSection(active + 1, true);
        } else if (e.key === 'Escape' || e.key === 'Backspace') {
          e.preventDefault();
          toggleInspect(false);
        }
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectSection(Math.max(0, active - 1));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectSection(Math.min(RESUME_SECTIONS.length - 1, active + 1));
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        toggleInspect(true);
      } else if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'ArrowLeft') {
        playBackSfx();
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, current.rows.length, inspectMode, navigate, rowIdx]);

  const activeEffect =
    activeRow?.effect?.[locale] ||
    activeRow?.effect?.en ||
    currentMeta.effect[locale] ||
    currentMeta.effect.en;

  const activeInfoText =
    activeRow?.info?.[locale] ||
    activeRow?.info?.en ||
    (current.details[locale] || current.details.en)[0];

  return (
    <section
      className={`p3r-screen p3r-equip-screen${inspectMode ? ' is-inspect' : ''}`}
      aria-label="Resume Equip Roster"
    >
      <P3Backdrop variant="resume" />

      {/* Authentic P3R Equip Mode 2: Giant Deep Midnight-Navy Diagonal Diamond Sliding In from Left! */}
      <div className={`p3r-equip-navy-diamond${inspectMode ? ' is-open' : ''}`} aria-hidden="true">
        <span className="p3r-equip-navy-wm">EQUIP</span>
      </div>

      {/* Authentic P3R Equip Screen Layout (White Roster Plane <-> Midnight-Navy Inspect Diamond) */}
      <div className="p3r-equip-layout">
        {/* Left Column: Razor-Sharp Flat Jet-Black Strips + P3R Pink Slide Trail */}
        <div
          ref={rosterRef}
          className="p3r-equip-roster"
          role="tablist"
          aria-label="Resume categories"
        >
          <P3PinkSlideTrail
            containerRef={rosterRef}
            activeKey={active}
            className="p3r-pink-trail--equip"
          />
          {RESUME_SECTIONS.map((sec, i) => {
            const isActive = i === active;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`p3r-equip-strip p3r-pop-strip${isActive ? ' active' : ''}`}
                style={{ '--strip-accent': ACCENT_COLORS[i], '--stagger': `${55 + i * 45}ms` }}
                onMouseEnter={() => {
                  if (!inspectMode) selectSection(i);
                }}
                onClick={() => {
                  if (isActive) {
                    toggleInspect(true);
                  } else {
                    playConfirmSfx();
                    setActive(i);
                    setRowIdx(0);
                  }
                }}
              >
                <span className="p3r-equip-stamp">{STAMP_LABELS[i]}</span>
                <P3CharCutout index={i} className="p3r-equip-char" />
                <P3BadgeIcon type={STRIP_ICONS[i]} className="p3r-equip-badge" />
                <span className="p3r-equip-name">{sec.title}</span>
              </button>
            );
          })}

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p3r-equip-linkedin"
          >
            <span>LINKEDIN PROFILE</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Center/Main: Interactive P3R Equip Spec Sheet (White Roster Plane OR Midnight-Navy Inspect) */}
        <article key={current.id} className="p3r-equip-sheet p3r-pop-up">
          <span className="p3r-equip-crosshair" aria-hidden="true">+</span>

          {/* Deep Inspect Mode Top < L  CATEGORY  R > Header (exact match to real P3R Equip!) */}
          {inspectMode && (
            <div className="p3r-equip-inspect-bar">
              <div className="p3r-equip-inspect-char-tag">
                <span className="p3r-equip-inspect-stamp">{STAMP_LABELS[active]}</span>
                <P3CharCutout index={active} className="p3r-equip-inspect-face" />
              </div>

              <div className="p3r-equip-inspect-lr">
                <button
                  type="button"
                  className="p3r-lr-btn"
                  onClick={() => selectSection(active - 1, true)}
                  aria-label="Previous section"
                >
                  <span className="p3r-lr-arrow">◄</span>
                  <span className="p3r-lr-letter">L</span>
                </button>
                <span className="p3r-equip-inspect-cat">{current.title}</span>
                <button
                  type="button"
                  className="p3r-lr-btn"
                  onClick={() => selectSection(active + 1, true)}
                  aria-label="Next section"
                >
                  <span className="p3r-lr-letter">R</span>
                  <span className="p3r-lr-arrow">►</span>
                </button>
              </div>
            </div>
          )}

          <div className="p3r-equip-sheet-top">
            <span className="p3r-equip-pill-label">{current.panelTitle}</span>

            <div className="p3r-equip-top-right">
              <button
                type="button"
                className={`p3r-equip-inspect-btn${inspectMode ? ' is-open' : ''}`}
                onClick={() => toggleInspect()}
              >
                {inspectMode
                  ? locale === 'id'
                    ? '← Roster'
                    : '← Roster'
                  : 'Inspect ↵'}
              </button>

              <div className="p3r-equip-progress-shell">
                <span className="p3r-equip-progress">
                  <strong className="p3r-equip-progress-val">{progVal}</strong>
                  {progUnit && <span className="p3r-equip-progress-unit">{progUnit}</span>}
                </span>
              </div>
            </div>
          </div>
          <div className="p3r-equip-sheet-rule" aria-hidden="true" />

          {/* Interactive Equip Rows with [E] Equipped Badge & P3R Cyan Stat Metrics */}
          <div className="p3r-equip-list" role="listbox" aria-label={current.panelTitle}>
            {current.rows.map((row, idx) => {
              const isSelected = idx === rowIdx;
              const isHighlightStatus = /PUBLISHED|AWARDED|ACTIVE/i.test(row.status);
              return (
                <div
                  key={row.index}
                  role="option"
                  tabIndex={0}
                  aria-selected={isSelected}
                  className={`p3r-equip-item${isSelected ? ' is-selected' : ''}${row.href ? ' clickable' : ''}`}
                  onMouseEnter={() => selectRow(idx)}
                  onFocus={() => selectRow(idx)}
                  onClick={() => {
                    if (isSelected && !inspectMode) {
                      toggleInspect(true);
                    } else {
                      playConfirmSfx();
                      setRowIdx(idx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleInspect(true);
                    }
                  }}
                >
                  <div
                    className={`p3r-equip-item-pill${isHighlightStatus ? ' is-accent' : ''}`}
                  >
                    {row.status}
                  </div>
                  <div className="p3r-equip-item-line">
                    <span className="p3r-equip-icon-wrap">
                      <P3BadgeIcon type={STRIP_ICONS[active]} />
                      {row.equipped && (
                        <span className="p3r-equip-e-badge" title="Equipped / Primary">
                          E
                        </span>
                      )}
                    </span>
                    <span className="p3r-equip-item-idx">{row.index}</span>
                    <span className="p3r-equip-item-text">{row.title}</span>
                    {row.metric && (
                      <span
                        className={`p3r-equip-item-metric${row.metricUp ? ' is-up' : ''}`}
                      >
                        {row.metric}
                      </span>
                    )}
                    {row.href && (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p3r-equip-row-link"
                        onClick={(e) => e.stopPropagation()}
                        title={locale === 'id' ? 'Buka publikasi' : 'Open publication'}
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Per-Row Effect + Info Inspector (dark box on White Plane -> borderless on Navy Diamond!) */}
          <div className="p3r-equip-notes">
            <div className="p3r-equip-effect-row">
              <span className="p3r-equip-effect-pill">Effect</span>
              <span className="p3r-equip-effect-val">{activeEffect}</span>
            </div>
            <div className="p3r-equip-info-row">
              <span className="p3r-equip-info-pill">Info</span>
              <div className="p3r-equip-info-lines">
                <p>{activeInfoText}</p>
                {activeRow?.href && (
                  <a
                    href={activeRow.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p3r-equip-info-cta"
                  >
                    {locale === 'id' ? 'Buka Jurnal / DOI' : 'Open Journal / DOI'}{' '}
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Authentic Bottom-Right P3R Equip Guide Prompt + Dynamic Controls */}
      <footer className="p3r-equip-guide-footer">
        <div className="p3r-equip-guide-prompt">
          <div className="p3r-equip-guide-desc">
            {inspectMode
              ? locale === 'id'
                ? 'Pilih item untuk detail lengkap · L/R ganti kategori'
                : 'Select item for full specs · L/R switch category'
              : currentMeta.guide[locale] || currentMeta.guide.en}
          </div>
          <div className="p3r-equip-guide-rule">
            <span>Guide</span>
            <i />
          </div>
        </div>
        <div className="p3r-equip-guide-actions">
          <button
            type="button"
            className="p3r-sub-guide-btn p3r-sub-guide-btn--accent"
            onClick={() => toggleInspect()}
          >
            <b>↵</b> {inspectMode ? 'Roster' : 'Inspect'}
          </button>
          <span className="p3r-equip-guide-hint">
            <b>{inspectMode ? 'L/R' : '↑↓'}</b> {inspectMode ? 'Category' : 'Tab'}
          </span>
          <button
            type="button"
            className="p3r-sub-guide-btn"
            onClick={() => {
              if (inspectMode) {
                toggleInspect(false);
              } else {
                playBackSfx();
                navigate('/');
              }
            }}
          >
            <b>⎋</b> Back
          </button>
        </div>
      </footer>
    </section>
  );
}
