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
const HAND_MAX_FRAME = 6;
const HAND_STEP_MS = 34;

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
  const handRafRef = useRef(0);
  const handFrameRef = useRef(0);

  const [catIdx, setCatIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [handOpen, setHandOpen] = useState(false);
  const [handFrame, setHandFrame] = useState(0);

  const currentCat = CERT_CATEGORIES[catIdx];
  const currentItem = currentCat.items[itemIdx] || currentCat.items[0];
  const deckForCat = ARCANA_DECK[catIdx] || ARCANA_DECK[0];
  const currentCard = deckForCat[itemIdx % deckForCat.length] || deckForCat[0];

  // Start closed (180deg = back.webp gripped inside Makoto's 4 fingers, exact P3R COMMU LIST!)
  const [frontSrc, setFrontSrc] = useState(currentCard.src);
  const [flipAngle, setFlipAngle] = useState(180);
  const prevTargetSrcRef = useRef(currentCard.src);

  // Smoothly animate the 7-frame transparent hand sprite (0=closed grip <-> 6=full open palm)
  const animateHandTo = (targetOpen) => {
    if (handRafRef.current) cancelAnimationFrame(handRafRef.current);
    const targetFrame = targetOpen ? HAND_MAX_FRAME : 0;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      handFrameRef.current = targetFrame;
      setHandFrame(targetFrame);
      return;
    }

    let lastStep = performance.now();
    const tick = (now) => {
      if (now - lastStep >= HAND_STEP_MS) {
        lastStep = now;
        const cur = handFrameRef.current;
        if (cur === targetFrame) {
          handRafRef.current = 0;
          return;
        }
        const next = cur < targetFrame ? cur + 1 : cur - 1;
        handFrameRef.current = next;
        setHandFrame(next);
        if (next === targetFrame) {
          handRafRef.current = 0;
          return;
        }
      }
      handRafRef.current = requestAnimationFrame(tick);
    };
    handRafRef.current = requestAnimationFrame(tick);
  };

  // Defer batch Tarot + Makoto sprite sheet + organic water pre-decoding until portal settles (60fps lock)
  useEffect(() => {
    if (role !== 'idle') return undefined;
    const decodeTimer = window.setTimeout(() => {
      const urls = [
        '/art/awards-water-bg.webp',
        '/art/awards-makoto-body.webp',
        '/art/awards-makoto-hand-sheet.webp',
        '/art/tarot/back.webp',
        ...ALL_TAROT_CARDS.map((c) => c.src),
      ];
      urls.forEach((u) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = assetUrl(u);
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    }, 80);
    return () => {
      window.clearTimeout(decodeTimer);
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (handRafRef.current) cancelAnimationFrame(handRafRef.current);
    };
  }, [role]);

  const pulseAuraAndTilt = (dir = 1) => {
    if (tiltRef.current && typeof tiltRef.current.animate === 'function') {
      tiltRef.current.animate(
        [
          { transform: 'rotateZ(0deg) scale(1)' },
          { transform: `rotateZ(${dir * 3.5}deg) scale(1.07)`, offset: 0.36 },
          { transform: 'rotateZ(0deg) scale(1)' },
        ],
        { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' }
      );
    }
    if (auraRef.current && typeof auraRef.current.animate === 'function') {
      auraRef.current.animate(
        [
          { opacity: 0, transform: 'scale(0.65)' },
          { opacity: 0.94, transform: 'scale(1.24)', offset: 0.36 },
          { opacity: 0, transform: 'scale(1.36)' },
        ],
        { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' }
      );
    }
  };

  // Open Makoto's hand & flip card from back.webp (180deg) -> front Arcana (0deg mod 360)
  const openHandWithCard = (card, dir = 1) => {
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    prevTargetSrcRef.current = card.src;
    setFrontSrc(card.src);
    setHandOpen(true);
    animateHandTo(true);
    setFlipAngle((prev) => {
      // Snap cleanly from face-down (180 mod 360) to next face-up (0 mod 360)
      const mod = ((prev % 360) + 360) % 360;
      if (mod === 180) return prev + dir * 180;
      return prev + dir * 360;
    });
    pulseAuraAndTilt(dir);
  };

  // Close Makoto's hand & flip card cleanly back to back.webp inside his 4 fingers
  const closeHand = () => {
    if (!handOpen) return;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    setHandOpen(false);
    animateHandTo(false);
    setFlipAngle((prev) => {
      const mod = ((prev % 360) + 360) % 360;
      if (mod === 0) return prev - 180;
      return prev;
    });
  };

  // While already open, spin 360deg to reveal newly selected Arcana card
  const spinToCardWhileOpen = (nextCard, dir = 1) => {
    if (!nextCard || nextCard.src === prevTargetSrcRef.current) return;
    prevTargetSrcRef.current = nextCard.src;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    setFlipAngle((prev) => prev + dir * 360);
    pulseAuraAndTilt(dir);
    swapTimerRef.current = window.setTimeout(() => {
      setFrontSrc(nextCard.src);
    }, 168);
  };

  const selectItem = (nextIdx, explicitDir, shouldOpen = false) => {
    const itemsLen = currentCat.items.length;
    const clamped = (nextIdx + itemsLen) % itemsLen;
    const dir = explicitDir ?? (clamped >= itemIdx ? 1 : -1);
    const nextDeck = ARCANA_DECK[catIdx] || ARCANA_DECK[0];
    const nextCard = nextDeck[clamped % nextDeck.length] || nextDeck[0];

    setItemIdx(clamped);
    if (shouldOpen && !handOpen) {
      openHandWithCard(nextCard, dir);
    } else if (handOpen) {
      if (clamped !== itemIdx) {
        spinToCardWhileOpen(nextCard, dir);
      }
    } else {
      // Hand is closed: update front texture silently while card stays face-down (back.webp)
      prevTargetSrcRef.current = nextCard.src;
      setFrontSrc(nextCard.src);
    }
  };

  const switchCat = (nextIdx, explicitDir) => {
    const len = CERT_CATEGORIES.length;
    const idx = (nextIdx + len) % len;
    const dir = explicitDir ?? (nextIdx >= catIdx ? 1 : -1);
    playTabSfx();
    setCatIdx(idx);
    setItemIdx(0);
    const nextDeck = ARCANA_DECK[idx] || ARCANA_DECK[0];
    if (handOpen) {
      spinToCardWhileOpen(nextDeck[0], dir);
    } else {
      prevTargetSrcRef.current = nextDeck[0].src;
      setFrontSrc(nextDeck[0].src);
    }
  };

  const toggleHandCard = () => {
    if (handOpen) {
      playBackSfx();
      closeHand();
    } else {
      playConfirmSfx();
      openHandWithCard(currentCard, 1);
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        playBackSfx();
        if (handOpen) {
          closeHand();
        } else {
          navigate('/');
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleHandCard();
      } else if (e.key === 'ArrowLeft') {
        switchCat(catIdx - 1, -1);
      } else if (e.key === 'ArrowRight') {
        switchCat(catIdx + 1, 1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        playHoverSfx();
        selectItem(itemIdx + 1, 1, false);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        playHoverSfx();
        selectItem(itemIdx - 1, -1, false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [catIdx, itemIdx, handOpen, currentCat.items.length, navigate]);

  const handShiftPct = ((handFrame * 100) / 7).toFixed(4);

  return (
    <section
      className={`p3r-screen p3r-quest-screen p3r-certs-screen${handOpen ? ' is-hand-open' : ''}`}
      aria-label="Awards and Certificates"
    >
      <P3Backdrop variant="certs" />

      {/* Authentic P3R / P3RL Right Diagonal Grey Stripe + Wide White Wedge + Giant AWARDS Watermark */}
      <div className="p3r-certs-white-slash" aria-hidden="true">
        <span className="p3r-certs-slash-word">AWARDS</span>
      </div>

      {/* Direct-Child Full-Height Native 1080p Makoto Stage (Centered on PC, Full-Height Behind Cards on Mobile!) */}
      <div className="p3r-certs-makoto-wrap">
        <div className="p3r-certs-makoto-stage">
          {/* Layer 1 (Back): Native 1080p full-body Makoto (960x1080 uncropped sleeves + full cyan hair!) */}
          <img
            src={assetUrl('/art/awards-makoto-body.webp')}
            alt="Makoto Yuki holding Arcana card"
            className="p3r-certs-makoto-body"
            width="960"
            height="1080"
            decoding="async"
          />

          {/* Layer 2 (Middle): Live 3D Tarot Card (back.webp while gripped -> flips to Front when hand opens!) */}
          <button
            type="button"
            className={`p3r-certs-card-slot${handOpen ? ' is-open' : ''}`}
            onClick={toggleHandCard}
            title={
              handOpen
                ? locale === 'id'
                  ? 'Klik untuk tutup tangan Makoto'
                  : 'Click to close Makoto hand'
                : locale === 'id'
                  ? `Klik untuk buka tangan & lihat ${currentCard.label}`
                  : `Click to open hand & reveal ${currentCard.label}`
            }
            aria-label={handOpen ? 'Close Tarot card' : `Reveal Tarot card (${currentCard.label})`}
          >
            <div ref={auraRef} className="p3r-tarot-aura p3r-tarot-aura--grip" aria-hidden="true" />
            <div className="p3r-tarot-open-float">
              <div className="p3r-tarot-open-sway">
                <div ref={tiltRef} className="p3r-tarot-tilt p3r-tarot-tilt--grip">
                  <div
                    className="p3r-tarot-card-3d"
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
                          className={`p3r-cert-arcana-img p3r-cert-arcana-img--grip p3r-tarot-deck-img${
                            card.src === frontSrc ? ' is-shown' : ''
                          }`}
                          width="360"
                          height="562"
                          decoding="async"
                        />
                      ))}
                    </div>
                    <div className="p3r-tarot-face p3r-tarot-face--back" aria-hidden="true">
                      <img
                        src={assetUrl('/art/tarot/back.webp')}
                        alt=""
                        className="p3r-cert-arcana-img p3r-cert-arcana-img--grip"
                        width="360"
                        height="562"
                        decoding="async"
                      />
                      <div className="p3r-tarot-back-glow" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </button>

          {/* Layer 3 (Front): 7-frame native 1080p hand-opening sprite sheet (0=closed grip <-> 6=open palm!) */}
          <div className="p3r-certs-hand-viewport" aria-hidden="true">
            <img
              src={assetUrl('/art/awards-makoto-hand-sheet.webp')}
              alt=""
              className="p3r-certs-hand-strip"
              style={{ transform: `translate3d(-${handShiftPct}%, 0, 0)` }}
              width="4088"
              height="657"
              decoding="async"
            />
          </div>
        </div>
      </div>

      {/* Foreground Content Layer: Exact Original P3R Tilted Midnight-Navy Quest Slab + Waving AWARDS */}
      <div className="p3r-quest-layout p3r-quest-layout--certs">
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
            <button
              type="button"
              className="p3r-lr-btn"
              onClick={() => switchCat(catIdx - 1, -1)}
              aria-label="Previous"
            >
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

            <button
              type="button"
              className="p3r-lr-btn"
              onClick={() => switchCat(catIdx + 1, 1)}
              aria-label="Next"
            >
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
                      selectItem(idx, undefined, false);
                    }
                  }}
                  onClick={() => {
                    playConfirmSfx();
                    selectItem(idx, undefined, true);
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
              <div className="p3r-certs-ledger-actions">
                <button
                  type="button"
                  className={`p3r-cert-reveal-pill${handOpen ? ' is-open' : ''}`}
                  onClick={toggleHandCard}
                >
                  {handOpen
                    ? locale === 'id'
                      ? 'Tutup Kartu'
                      : 'Close Hand'
                    : locale === 'id'
                      ? 'Buka Kartu ↵'
                      : 'Reveal Card ↵'}
                </button>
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
            </div>
          )}
        </div>

        {/* Right Side (Desktop Only): Sleek Arcana Info Plate tucked cleanly on bottom-right white wedge */}
        <aside className="p3r-cert-side p3r-pop-card">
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
            {handOpen
              ? locale === 'id'
                ? 'Pilih item lain untuk putar kartu, atau tekan Esc untuk menutup tangan'
                : 'Pick another item to spin the card, or press Esc to close hand'
              : locale === 'id'
                ? 'Klik item atau kartu di tangan Makoto untuk membuka Arcana'
                : 'Click any item or the card in Makoto’s hand to reveal its Arcana'}
          </div>
          <div className="p3r-equip-guide-rule">
            <span>Guide</span>
            <i />
          </div>
        </div>
        <div className="p3r-equip-guide-actions">
          <button type="button" className="p3r-sub-guide-btn" onClick={toggleHandCard}>
            <b>↵</b> {handOpen ? 'Close' : 'Reveal'}
          </button>
          <button type="button" className="p3r-sub-guide-btn" onClick={() => switchCat(catIdx + 1)}>
            <b>L/R</b> Switch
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
