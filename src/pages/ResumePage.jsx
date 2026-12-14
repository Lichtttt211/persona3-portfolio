import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import P3Backdrop from '../components/P3Backdrop';
import P3PinkSlideTrail from '../components/P3PinkSlideTrail';
import { PROFILE, RESUME_SECTIONS } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playHoverSfx } from '../utils/sfx';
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
  experience: {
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

  const select = (idx) => {
    if (idx !== active) {
      playHoverSfx();
      setActive(idx);
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowUp') select(Math.max(0, active - 1));
      else if (e.key === 'ArrowDown') select(Math.min(RESUME_SECTIONS.length - 1, active + 1));
      else if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'ArrowLeft') {
        playBackSfx();
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, navigate]);

  const current = RESUME_SECTIONS[active];
  const currentMeta = SECTION_META[current.id] || SECTION_META.education;
  const [progVal, ...progRest] = (current.progress || '').split(' ');
  const progUnit = progRest.join(' ');

  return (
    <section className="p3r-screen p3r-equip-screen" aria-label="Resume Equip Roster">
      <P3Backdrop variant="resume" />

      {/* Authentic P3R Equip Screen Layout (mirrors Makoto / SEES flat black strips + borderless white plane) */}
      <div className="p3r-equip-layout">
        {/* Left Column: Razor-Sharp Flat Jet-Black Strips + P3R Pink Slide Trail */}
        <div ref={rosterRef} className="p3r-equip-roster" role="tablist" aria-label="Resume categories">
          <P3PinkSlideTrail containerRef={rosterRef} activeKey={active} className="p3r-pink-trail--equip" />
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
                onMouseEnter={() => select(i)}
                onClick={() => {
                  playConfirmSfx();
                  setActive(i);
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

        {/* Center: Borderless Stark Editorial Ink Specs Directly on White Geometric Plane (exact P3R Equip) */}
        <article key={current.id} className="p3r-equip-sheet p3r-pop-up">
          <span className="p3r-equip-crosshair" aria-hidden="true">+</span>
          <div className="p3r-equip-sheet-top">
            <span className="p3r-equip-pill-label">{current.panelTitle}</span>
            <div className="p3r-equip-progress-shell">
              <span className="p3r-equip-progress">
                <strong className="p3r-equip-progress-val">{progVal}</strong>
                {progUnit && <span className="p3r-equip-progress-unit">{progUnit}</span>}
              </span>
            </div>
          </div>
          <div className="p3r-equip-sheet-rule" aria-hidden="true" />

          <div className="p3r-equip-list">
            {current.rows.map((row) => {
              const Tag = row.href ? 'a' : 'div';
              const isHighlightStatus = /PUBLISHED|AWARDED|ACTIVE/i.test(row.status);
              return (
                <Tag
                  key={row.index}
                  href={row.href || undefined}
                  target={row.href ? '_blank' : undefined}
                  rel={row.href ? 'noopener noreferrer' : undefined}
                  className={`p3r-equip-item${row.href ? ' clickable' : ''}`}
                >
                  <div
                    className={`p3r-equip-item-pill${isHighlightStatus ? ' is-accent' : ''}`}
                  >
                    {row.status}
                  </div>
                  <div className="p3r-equip-item-line">
                    <P3BadgeIcon type={STRIP_ICONS[active]} />
                    <span className="p3r-equip-item-idx">{row.index}</span>
                    <span className="p3r-equip-item-text">{row.title}</span>
                    {row.href && <ArrowUpRight size={15} className="p3r-equip-item-arrow" />}
                  </div>
                </Tag>
              );
            })}
          </div>

          <div className="p3r-equip-notes">
            <div className="p3r-equip-effect-row">
              <span className="p3r-equip-effect-pill">Effect</span>
              <span className="p3r-equip-effect-val">
                {currentMeta.effect[locale] || currentMeta.effect.en}
              </span>
            </div>
            <div className="p3r-equip-info-row">
              <span className="p3r-equip-info-pill">Info</span>
              <div className="p3r-equip-info-lines">
                {(current.details[locale] || current.details.en).map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Authentic Bottom-Right P3R Equip Guide Prompt + Controls */}
      <footer className="p3r-equip-guide-footer">
        <div className="p3r-equip-guide-prompt">
          <div className="p3r-equip-guide-desc">
            {currentMeta.guide[locale] || currentMeta.guide.en}
          </div>
          <div className="p3r-equip-guide-rule">
            <span>Guide</span>
            <i />
          </div>
        </div>
        <div className="p3r-equip-guide-actions">
          <span className="p3r-equip-guide-hint">
            <b>↑↓</b> Tab
          </span>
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
        </div>
      </footer>
    </section>
  );
}
