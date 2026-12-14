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
const ACCENT_COLORS = ['#0066ff', '#00b4d8', '#e60026', '#7b2cbf'];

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
  const [progVal, ...progRest] = (current.progress || '').split(' ');
  const progUnit = progRest.join(' ');

  return (
    <section className="p3r-screen p3r-equip-screen" aria-label="Resume Equip Roster">
      <P3Backdrop variant="resume" />

      {/* Authentic P3R Equip Screen Layout (mirrors Makoto / SEES flat black strips + giant white center plane) */}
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
                style={{ '--strip-accent': ACCENT_COLORS[i], '--stagger': `${280 + i * 85}ms` }}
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

        {/* Center-Right: Stark Editorial Ink Specs on White Geometric Field (matches v1_09.jpg) */}
        <article key={current.id} className="p3r-equip-sheet p3r-pop-up">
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
            {(current.details[locale] || current.details.en).map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </article>
      </div>

      <footer className="p3r-sub-guide">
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
