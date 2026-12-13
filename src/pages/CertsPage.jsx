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
  const swapTimerRef = useRef(null);
  const [catIdx, setCatIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);

  const currentCat = CERT_CATEGORIES[catIdx];
  const currentItem = currentCat.items[itemIdx] || currentCat.items[0];
  const deckForCat = ARCANA_DECK[catIdx] || ARCANA_DECK[0];
  const currentCard = deckForCat[itemIdx % deckForCat.length] || deckForCat[0];

  const [frontCard, setFrontCard] = useState(currentCard);
  const [flipState, setFlipState] = useState({ nonce: 0, dir: 1, mode: 'intro' });
  const prevTargetSrcRef = useRef(currentCard.src);

  // Preload all 12 Tarot fronts + official P3 card back so mid-flip swaps are 0ms instant
  useEffect(() => {
    const urls = ['/art/tarot/back.webp', ...ARCANA_DECK.flat().map((c) => c.src)];
    urls.forEach((u) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = assetUrl(u);
    });
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, []);

  const triggerCardFlip = (nextCard, dir = 1) => {
    if (!nextCard || nextCard.src === prevTargetSrcRef.current) return;
    prevTargetSrcRef.current = nextCard.src;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);

    setFlipState((prev) => ({ nonce: prev.nonce + 1, dir, mode: 'swap' }));
    // Swap front texture right when card is strictly face-down (~165ms, showing back.webp)
    swapTimerRef.current = window.setTimeout(() => {
      setFrontCard(nextCard);
    }, 165);
  };

  const selectItem = (nextIdx, explicitDir) => {
    const itemsLen = currentCat.items.length;
    const clamped = (nextIdx + itemsLen) % itemsLen;
    if (clamped === itemIdx) return;
    const dir = explicitDir ?? (clamped > itemIdx ? 1 : -1);
    const nextDeck = ARCANA_DECK[catIdx] || ARCANA_DECK[0];
    const nextCard = nextDeck[clamped % nextDeck.length] || nextDeck[0];
    setItemIdx(clamped);
    triggerCardFlip(nextCard, dir);
  };

  const switchCat = (nextIdx, explicitDir) => {
    const len = CERT_CATEGORIES.length;
    const idx = (nextIdx + len) % len;
    const dir = explicitDir ?? (nextIdx >= catIdx ? 1 : -1);
    playTabSfx();
    setCatIdx(idx);
    setItemIdx(0);
    const nextDeck = ARCANA_DECK[idx] || ARCANA_DECK[0];
    triggerCardFlip(nextDeck[0], dir);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        playBackSfx();
        navigate('/');
      } else if (e.key === 'ArrowLeft') {
        switchCat(catIdx - 1, -1);
      } else if (e.key === 'ArrowRight') {
        switchCat(catIdx + 1, 1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        playHoverSfx();
        selectItem(itemIdx + 1, 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        playHoverSfx();
        selectItem(itemIdx - 1, -1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [catIdx, itemIdx, currentCat.items.length, navigate]);

  return (
    <section className="p3r-screen p3r-quest-screen p3r-certs-screen" aria-label="Awards and Certificates">
      <P3Backdrop variant="certs" />

      <div className="p3r-quest-layout p3r-quest-layout--certs">
        {/* Tilted Midnight-Navy Credential Ledger (mirrors P3R Quest Ledger) */}
        <div className="p3r-quest-slab p3r-pop-left">
          <div className="p3r-quest-watermark" aria-hidden="true">AWARDS</div>

          <div className="p3r-quest-tabs-row">
            <button type="button" className="p3r-lr-btn" onClick={() => switchCat(catIdx - 1, -1)} aria-label="Previous">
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
                  onClick={() => switchCat(idx, idx >= catIdx ? 1 : -1)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button type="button" className="p3r-lr-btn" onClick={() => switchCat(catIdx + 1, 1)} aria-label="Next">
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
                      selectItem(idx);
                    }
                  }}
                  onClick={() => {
                    playConfirmSfx();
                    selectItem(idx);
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

        {/* Right Side: Authentic 2-Sided 3D Flipping Persona 3 Reload Tarot Arcana Card */}
        <aside className="p3r-cert-side p3r-pop-card">
          <div className="p3r-cert-card-stage">
            <div
              key={`aura-${flipState.nonce}`}
              className={`p3r-tarot-aura${flipState.mode === 'swap' ? ' is-burst' : ''}`}
              aria-hidden="true"
            />
            <div
              key={`flip-${flipState.nonce}`}
              className={`p3r-tarot-card-3d ${
                flipState.mode === 'intro'
                  ? 'p3r-tarot-flip--intro'
                  : flipState.dir < 0
                    ? 'p3r-tarot-flip--rev'
                    : 'p3r-tarot-flip--fwd'
              }`}
            >
              <div className="p3r-tarot-face p3r-tarot-face--front">
                <img
                  src={assetUrl(frontCard.src)}
                  alt={`Persona 3 Tarot Card — ${currentCard.label}`}
                  className="p3r-cert-arcana-img"
                  width="360"
                  height="510"
                  decoding="async"
                />
              </div>
              <div className="p3r-tarot-face p3r-tarot-face--back" aria-hidden="true">
                <img
                  src={assetUrl('/art/tarot/back.webp')}
                  alt=""
                  className="p3r-cert-arcana-img"
                  width="360"
                  height="510"
                  decoding="async"
                />
                <div className="p3r-tarot-back-glow" />
              </div>
            </div>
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
