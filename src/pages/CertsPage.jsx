import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import P3Backdrop from '../components/P3Backdrop';
import P3PinkSlideTrail from '../components/P3PinkSlideTrail';
import { CERT_CATEGORIES } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playHoverSfx, playTabSfx } from '../utils/sfx';
import { assetUrl } from '../utils/asset';
import { P3BadgeIcon, P3NewStamp } from '../components/P3Icons';

const CAT_BADGES = ['star', 'evoker', 'diamond'];

const ARCANA_DECK = [
  // Category 0: Honors & Awards (4 items)
  [
    { src: '/art/tarot/star.webp', label: 'XVII · THE STAR' },
    { src: '/art/tarot/sun.webp', label: 'XIX · THE SUN' },
    { src: '/art/tarot/chariot.webp', label: 'VII · THE CHARIOT' },
    { src: '/art/tarot/strength.webp', label: 'XI · STRENGTH' },
  ],
  // Category 1: Verified Certs (6 items)
  [
    { src: '/art/tarot/magician.webp', label: 'I · THE MAGICIAN' },
    { src: '/art/tarot/emperor.webp', label: 'IV · THE EMPEROR' },
    { src: '/art/tarot/hermit.webp', label: 'IX · THE HERMIT' },
    { src: '/art/tarot/fortune.webp', label: 'X · FORTUNE' },
    { src: '/art/tarot/justice.webp', label: 'VIII · JUSTICE' },
    { src: '/art/tarot/fool.webp', label: '0 · THE FOOL' },
  ],
  // Category 2: Publications (2 items)
  [
    { src: '/art/tarot/judgement.webp', label: 'XX · JUDGEMENT' },
    { src: '/art/tarot/hierophant.webp', label: 'V · HIEROPHANT' },
  ],
];

export default function CertsPage() {
  const navigate = useNavigate();
  const listRef = useRef(null);
  const [catIdx, setCatIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);

  const switchCat = (nextIdx) => {
    const idx = (nextIdx + CERT_CATEGORIES.length) % CERT_CATEGORIES.length;
    playTabSfx();
    setCatIdx(idx);
    setItemIdx(0);
  };

  const currentCat = CERT_CATEGORIES[catIdx];
  const currentItem = currentCat.items[itemIdx] || currentCat.items[0];
  const deckForCat = ARCANA_DECK[catIdx] || ARCANA_DECK[0];
  const currentCard = deckForCat[itemIdx % deckForCat.length] || deckForCat[0];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        playBackSfx();
        navigate('/');
      } else if (e.key === 'ArrowLeft') {
        switchCat(catIdx - 1);
      } else if (e.key === 'ArrowRight') {
        switchCat(catIdx + 1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        playHoverSfx();
        setItemIdx((i) => (i + 1) % currentCat.items.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        playHoverSfx();
        setItemIdx((i) => (i - 1 + currentCat.items.length) % currentCat.items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [catIdx, currentCat.items.length, navigate]);

  return (
    <section className="p3r-screen p3r-quest-screen p3r-certs-screen" aria-label="Awards and Certificates">
      <P3Backdrop variant="certs" />

      <div className="p3r-quest-layout p3r-quest-layout--certs">
        {/* Tilted Midnight-Navy Credential Ledger (mirrors P3R Quest Ledger) */}
        <div className="p3r-quest-slab p3r-pop-left">
          <div className="p3r-quest-watermark" aria-hidden="true">AWARDS</div>

          <div className="p3r-quest-tabs-row">
            <button type="button" className="p3r-lr-btn" onClick={() => switchCat(catIdx - 1)} aria-label="Previous">
              <span className="p3r-lr-arrow">◄</span>
              <span className="p3r-lr-letter">L</span>
            </button>

            <div className="p3r-quest-tabs" role="tablist">
              {CERT_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === catIdx}
                  className={`p3r-quest-tab${idx === catIdx ? ' active' : ''}`}
                  onClick={() => switchCat(idx)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button type="button" className="p3r-lr-btn" onClick={() => switchCat(catIdx + 1)} aria-label="Next">
              <span className="p3r-lr-letter">R</span>
              <span className="p3r-lr-arrow">►</span>
            </button>
          </div>

          <div className="p3r-ledger-cols">
            <span>No.</span>
            <span>Credential / Honor</span>
            <span className="col-year">{currentItem?.pillLabel || 'Issuer'}</span>
            <span className="col-status">Status</span>
          </div>

          <div ref={listRef} className="p3r-ledger-rows" role="listbox">
            <P3PinkSlideTrail containerRef={listRef} activeKey={`${catIdx}-${itemIdx}`} />
            {currentCat.items.map((item, idx) => {
              const isActive = idx === itemIdx;
              return (
                <button
                  key={item.text}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`p3r-ledger-row${isActive ? ' active' : ''}`}
                  onMouseEnter={() => {
                    if (!isActive) {
                      playHoverSfx();
                      setItemIdx(idx);
                    }
                  }}
                  onClick={() => {
                    playConfirmSfx();
                    setItemIdx(idx);
                  }}
                >
                  <span className="row-no">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="row-title-with-icon">
                    <P3BadgeIcon type={CAT_BADGES[catIdx]} />
                    {item.isNew && <P3NewStamp className="p3r-row-new" />}
                    <span className="row-title">{item.text}</span>
                  </span>
                  <span className="row-year">{item.pillValue}</span>
                  <span className="row-pill">✓ Verified</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Selected Verification Detail inside Ledger */}
          {currentItem && (
            <div className="p3r-ledger-task p3r-ledger-task--row">
              <div>
                <div className="p3r-ledger-task-label">{currentCat.subtitle}</div>
                <p className="p3r-ledger-task-text">{currentItem.sub}</p>
              </div>
              {currentItem.href && (
                <a
                  href={currentItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p3r-action-link"
                >
                  Verify <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Varied Official Persona 3 Tarot Arcana Card & Credential Summary Plate */}
        <aside className="p3r-cert-side p3r-pop-card">
          <div key={`card-${catIdx}-${itemIdx}`} className="p3r-cert-card-stage">
            <img
              src={assetUrl(currentCard.src)}
              alt={`Persona 3 Tarot Card — ${currentCard.label}`}
              className="p3r-cert-arcana-img p3r-tarot-flip"
              width="360"
              height="510"
              decoding="async"
            />
          </div>
          <div key={`note-${catIdx}-${itemIdx}`} className="p3r-cert-side-note">
            <div className="p3r-cert-side-tag p3r-pop-plate">{currentCard.label}</div>
            <div className="p3r-cert-side-body p3r-dialogue-slash">
              <div className="p3r-cert-side-meta">
                <span className="p3r-info-pill">{currentCat.role}</span>
                {currentItem?.pillValue && (
                  <span className="p3r-cert-side-rank">{currentItem.pillValue}</span>
                )}
              </div>
              <p>{currentItem?.text}</p>
            </div>
          </div>
        </aside>
      </div>

      <footer className="p3r-sub-guide">
        <button type="button" className="p3r-sub-guide-btn" onClick={() => switchCat(catIdx + 1)}>
          <b>L/R</b> Switch Category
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
