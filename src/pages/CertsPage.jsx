import { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import P3Backdrop from '../components/P3Backdrop';
import P3PinkSlideTrail from '../components/P3PinkSlideTrail';
import { CERT_CATEGORIES } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playHoverSfx, playTabSfx } from '../utils/sfx';
import { assetUrl } from '../utils/asset';
import { P3BadgeIcon, P3NewStamp } from '../components/P3Icons';
import { TransitionLayerContext } from '../utils/transitionContext';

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

const ALL_TAROT_CARDS = ARCANA_DECK.flat();

export default function CertsPage({ locale = 'id' }) {
  const navigate = useNavigate();
  const { role } = useContext(TransitionLayerContext);
  const listRef = useRef(null);
  const tiltRef = useRef(null);
  const auraRef = useRef(null);
  const swapTimerRef = useRef(null);
  const [catIdx, setCatIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);

  const currentCat = CERT_CATEGORIES[catIdx];
  const currentItem = currentCat.items[itemIdx] || currentCat.items[0];
  const deckForCat = ARCANA_DECK[catIdx] || ARCANA_DECK[0];
  const currentCard = deckForCat[itemIdx % deckForCat.length] || deckForCat[0];

  const [frontSrc, setFrontSrc] = useState(currentCard.src);
  const [flipAngle, setFlipAngle] = useState(0);
  const [isIntro, setIsIntro] = useState(true);
  const prevTargetSrcRef = useRef(currentCard.src);

  // Defer batch Tarot pre-decoding until portal transition settles (0 texture uploads during bloom)
  useEffect(() => {
    if (role !== 'idle') return undefined;
    const decodeTimer = window.setTimeout(() => {
      const urls = ['/art/tarot/back.webp', ...ALL_TAROT_CARDS.map((c) => c.src)];
      urls.forEach((u) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = assetUrl(u);
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    }, 80);
    const introTimer = window.setTimeout(() => setIsIntro(false), 540);
    return () => {
      window.clearTimeout(decodeTimer);
      window.clearTimeout(introTimer);
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, [role]);

  const triggerCardFlip = (nextCard, dir = 1) => {
    if (!nextCard || nextCard.src === prevTargetSrcRef.current) return;
    prevTargetSrcRef.current = nextCard.src;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    setIsIntro(false);

    // Continuous GPU-composited 360deg rotation right inside Makoto's grip (Opsi A Murni)
    setFlipAngle((prev) => prev + dir * 360);

    // Subtle crisp 3D tilt & pulse in place without leaving Makoto's fingers
    if (tiltRef.current && typeof tiltRef.current.animate === 'function') {
      tiltRef.current.animate(
        [
          { transform: 'rotateZ(0deg) scale(1)' },
          { transform: `rotateZ(${dir * 3}deg) scale(1.06)`, offset: 0.35 },
          { transform: 'rotateZ(0deg) scale(1)' },
        ],
        { duration: 480, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'none' }
      );
    }

    // Electric-blue aura flash peaking right at 180deg (168ms)
    if (auraRef.current && typeof auraRef.current.animate === 'function') {
      auraRef.current.animate(
        [
          { opacity: 0, transform: 'scale(0.66)' },
          { opacity: 0.92, transform: 'scale(1.22)', offset: 0.35 },
          { opacity: 0, transform: 'scale(1.34)' },
        ],
        { duration: 480, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'none' }
      );
    }

    // Swap front texture at exact 180deg midpoint (~168ms) while card is face-down showing back.webp
    swapTimerRef.current = window.setTimeout(() => {
      setFrontSrc(nextCard.src);
    }, 168);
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
          <div className="p3r-quest-slab-shadow" aria-hidden="true" />
          <div className="p3r-quest-watermark" aria-hidden="true">
            {[...'AWARDS'].map((ch, i) => (
              <span
                key={i}
                className="p3r-quest-wm-ch"
                style={{ '--ch-delay': `${-(i * 0.24).toFixed(2)}s` }}
              >
                {ch}
              </span>
            ))}
          </div>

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

        {/* Right Side: Silky 60fps GPU-Composited 2-Sided 3D Persona 3 Reload Tarot Card */}
        <aside className="p3r-cert-side p3r-pop-card">
          <div className="p3r-cert-card-stage">
            <div ref={auraRef} className="p3r-tarot-aura" aria-hidden="true" />
            <div ref={tiltRef} className="p3r-tarot-tilt">
              <div
                className={`p3r-tarot-card-3d${isIntro ? ' p3r-tarot-flip--intro' : ''}`}
                style={{ transform: `rotateY(${flipAngle}deg)` }}
              >
                <div className="p3r-tarot-face p3r-tarot-face--front">
                  {ALL_TAROT_CARDS.map((card) => (
                    <img
                      key={card.src}
                      src={assetUrl(card.src)}
                      alt={
                        card.src === frontSrc
                          ? `Persona 3 Tarot Card — ${currentCard.label}`
                          : ''
                      }
                      aria-hidden={card.src !== frontSrc}
                      className={`p3r-cert-arcana-img p3r-tarot-deck-img${
                        card.src === frontSrc ? ' is-shown' : ''
                      }`}
                      width="360"
                      height="510"
                      decoding="async"
                    />
                  ))}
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

      <footer className="p3r-equip-guide-footer">
        <div className="p3r-equip-guide-prompt">
          <div className="p3r-equip-guide-desc">
            {locale === 'id'
              ? 'Periksa penghargaan nasional, sertifikasi & kartu Arcana'
              : 'Inspect national awards, credentials & Arcana cards'}
          </div>
          <div className="p3r-equip-guide-rule">
            <span>Guide</span>
            <i />
          </div>
        </div>
        <div className="p3r-equip-guide-actions">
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
        </div>
      </footer>
    </section>
  );
}
