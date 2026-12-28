import { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import P3Backdrop from '../components/P3Backdrop';
import P3PinkSlideTrail from '../components/P3PinkSlideTrail';
import { SOCIAL_CHANNELS } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playSocialUpSfx, playTabSfx } from '../utils/sfx';
import { P3BadgeIcon, P3CharCutout, P3NewStamp } from '../components/P3Icons';
import { assetUrl } from '../utils/asset';
import { TransitionLayerContext } from '../utils/transitionContext';

const CHANNEL_BADGES = ['evoker', 'blade', 'star', 'diamond'];

const CHANNEL_PORTRAITS = [
  { name: 'Makoto Yuki', src: '/art/slink/makoto.webp', scale: 1.0, offsetY: 16 },
  { name: 'Yukari Takeba', src: '/art/slink/yukari.webp', scale: 0.98, offsetY: 0 },
  { name: 'Mitsuru Kirijo', src: '/art/slink/mitsuru.webp', scale: 0.98, offsetY: 0 },
  { name: 'Akihiko Sanada', src: '/art/slink/akihiko.webp', scale: 0.98, offsetY: 0 },
];

const CHANNEL_RANKS = [
  {
    rank: 'MAX',
    stars: 10,
    numeral: 'XVII',
    arcana: 'THE STAR',
    tarotSrc: '/art/tarot/star.webp',
    accent: '#63f3ff',
    aura: 'rgba(72, 232, 255, 0.34)',
    bond: {
      id: 'Ikatan profesional untuk kolaborasi software engineering, riset AI terapan, dan teknologi kreatif.',
      en: 'Professional bond for software engineering collaborations, applied AI research, and creative tech.',
    },
    note: {
      id: 'Kolaborasi software, AI terapan & teknologi kreatif.',
      en: 'Software engineering, applied AI & creative tech.',
    },
  },
  {
    rank: '09',
    stars: 9,
    numeral: 'I',
    arcana: 'THE MAGICIAN',
    tarotSrc: '/art/tarot/magician.webp',
    accent: '#ff7bbd',
    aura: 'rgba(255, 110, 178, 0.30)',
    bond: {
      id: 'Repositori publik berisi source code pipeline SIDIK CV, sistem POS 3D Burjo, hingga Unity 6 Last Forest.',
      en: 'Public repositories for SIDIK CV pipeline, Burjo 3D POS platform, Last Forest in Unity 6 & more.',
    },
    note: {
      id: 'Source code produksi, Computer Vision & proyek 3D.',
      en: 'Production source code, Computer Vision & 3D builds.',
    },
  },
  {
    rank: '08',
    stars: 8,
    numeral: 'XIX',
    arcana: 'THE SUN',
    tarotSrc: '/art/tarot/sun.webp',
    accent: '#ff5276',
    aura: 'rgba(255, 76, 114, 0.30)',
    bond: {
      id: 'Arsip karya visual, 2× Juara 1 Nasional film pendek bersama Team JOS, dan reel produksi kreatif.',
      en: 'Visual archive featuring 2× 1st Place National short films with Team JOS and creative reels.',
    },
    note: {
      id: '2× Juara 1 Nasional film pendek & reel Team JOS.',
      en: '2× 1st Place National short films & Team JOS reels.',
    },
  },
  {
    rank: 'MAX',
    stars: 10,
    numeral: '0',
    arcana: 'THE FOOL',
    tarotSrc: '/art/tarot/fool.webp',
    accent: '#7ab8ff',
    aura: 'rgba(116, 178, 255, 0.34)',
    bond: {
      id: 'Jalur kontak langsung via email kampus UNNES atau email pribadi — berbasis di Semarang / Pemalang.',
      en: 'Direct communication line via UNNES campus or personal email — based in Semarang / Pemalang.',
    },
    note: {
      id: 'Email kampus & pribadi — Semarang / Pemalang.',
      en: 'Direct campus & personal email — Central Java.',
    },
  },
];

const TAROT_BACK_SRC = '/art/tarot/back.webp';

const AFFINITY_NOTES = [
  { char: '♪', dx: '-18px', dy: '-38px', delay: '0ms', color: '#71fff8' },
  { char: '♫', dx: '4px', dy: '-48px', delay: '75ms', color: '#ffe066' },
  { char: '♪', dx: '24px', dy: '-36px', delay: '145ms', color: '#71fff8' },
];

export default function SocialsPage({ locale = 'id' }) {
  const navigate = useNavigate();
  const { role } = useContext(TransitionLayerContext);
  const tabsRef = useRef(null);
  const copyTimerRef = useRef(null);
  const burstTimerRef = useRef(null);

  const [active, setActive] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);
  const [noteBurst, setNoteBurst] = useState(null);

  const step = (delta) => {
    playTabSfx();
    setActive((i) => (i + delta + SOCIAL_CHANNELS.length) % SOCIAL_CHANNELS.length);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        playBackSfx();
        navigate('/');
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        step(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        step(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    };
  }, []);

  /* Defer off-screen Tarot & portrait pre-decode until portal transition finishes (60fps lock) */
  useEffect(() => {
    if (role !== 'idle') return undefined;
    let cancelled = false;
    const timer = setTimeout(() => {
      const urls = [
        TAROT_BACK_SRC,
        ...CHANNEL_RANKS.map((c) => c.tarotSrc),
        ...CHANNEL_PORTRAITS.map((p) => p.src),
      ];
      urls.forEach((src) => {
        if (cancelled) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = assetUrl(src);
        if (img.decode) img.decode().catch(() => {});
      });
    }, 90);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [role]);

  const handleCopy = async (value, targetKey) => {
    playSocialUpSfx();
    const burstId = Date.now();
    setNoteBurst({ key: targetKey, id: burstId });
    if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    burstTimerRef.current = setTimeout(() => setNoteBurst(null), 1050);

    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(targetKey);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      if (value.includes('@') && !value.startsWith('@')) {
        window.location.href = `mailto:${value}`;
      }
    }
  };

  const current = SOCIAL_CHANNELS[active];
  const meta = CHANNEL_RANKS[active] || CHANNEL_RANKS[0];
  const portrait = CHANNEL_PORTRAITS[active] || CHANNEL_PORTRAITS[0];
  const isMax = meta.rank === 'MAX';
  const langKey = locale === 'id' ? 'id' : 'en';
  const handleCopyValue = current.id === 'email' ? current.handle : (current.href || current.handle);
  const handleCopied = copiedKey === `handle-${current.id}`;

  return (
    <section
      className="p3r-screen p3r-slink-screen"
      aria-label="Social Links"
      style={{
        '--slink-accent': meta.accent,
        '--slink-aura': meta.aura,
      }}
    >
      <P3Backdrop variant="socials" accentColor={meta.accent} />
      <div className="p3r-slink-aura" aria-hidden="true" />
      <div className="p3r-slink-white-slash" aria-hidden="true" />

      <div className="p3r-slink-layout">
        {/* Column 1: P3R Social Link Header + Slanted Rank Plate + Blue Bond Log + Tabs + Links */}
        <div className="p3r-slink-left">
          <div className="p3r-slink-banner">
            <div className="p3r-slink-header-row">
              <h1 className="p3r-slink-giant p3r-pop-left">SOCIAL LINK</h1>

              <div className="p3r-slink-lr-overlay">
                <button
                  type="button"
                  className="p3r-slink-bumper"
                  onClick={() => step(-1)}
                  aria-label="Previous channel"
                >
                  <span className="p3r-slink-arrow">◄</span>
                  <span className="p3r-slink-key">L</span>
                </button>
                <button
                  type="button"
                  className="p3r-slink-bumper"
                  onClick={() => step(1)}
                  aria-label="Next channel"
                >
                  <span className="p3r-slink-key">R</span>
                  <span className="p3r-slink-arrow">►</span>
                </button>
              </div>
            </div>

            {/* Authentic Black & White Slanted Rank Plate with Cobalt Offset Shadow */}
            <div key={`plate-${active}`} className="p3r-rank-plate-shell p3r-pop-plate">
              {noteBurst?.key === `handle-${current.id}` && (
                <span key={noteBurst.id} className="p3r-affinity-burst" aria-hidden="true">
                  {AFFINITY_NOTES.map((n, i) => (
                    <span
                      key={i}
                      className="p3r-affinity-note"
                      style={{
                        '--note-dx': n.dx,
                        '--note-dy': n.dy,
                        '--note-delay': n.delay,
                        color: n.color,
                      }}
                    >
                      {n.char}
                    </span>
                  ))}
                </span>
              )}
              <div className="p3r-rank-plate">
                <button
                  type="button"
                  className="p3r-rank-plate-top p3r-rank-plate-top--copyable"
                  onClick={() => handleCopy(handleCopyValue, `handle-${current.id}`)}
                  title={locale === 'id' ? 'Klik untuk salin tautan/kontak' : 'Click to copy link/contact'}
                >
                  <span className="p3r-rank-handle-text">{current.handle}</span>
                  <span className={`p3r-rank-handle-copy${handleCopied ? ' is-copied' : ''}`}>
                    {handleCopied ? (
                      <>
                        <Check size={12} /> COPIED ♪
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> COPY
                      </>
                    )}
                  </span>
                </button>

                <div className="p3r-rank-plate-body">
                  <span className="p3r-arcana-notch">ARCANA</span>

                  <div className="p3r-rank-plate-mid">
                    <div className="p3r-rank-plate-left">
                      <div className="p3r-rank-plate-name">{current.label}</div>
                      <div className="p3r-rank-plate-arcana">
                        {meta.numeral} · {meta.arcana}
                      </div>
                    </div>

                    <div className="p3r-rank-plate-right">
                      <span className="p3r-rank-word">RANK</span>
                      <span
                        className={`p3r-rank-big${isMax ? ' is-max' : ''}`}
                      >
                        {meta.rank}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`p3r-rank-stars${isMax ? ' is-max' : ''}`}
                    aria-label={`Rank ${meta.rank}`}
                  >
                    {Array.from({ length: 10 }, (_, idx) => (
                      <span
                        key={idx}
                        className={idx < meta.stars ? 'filled p3r-star-pop' : ''}
                        style={idx < meta.stars ? { '--star-delay': `${100 + idx * 24}ms` } : undefined}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Authentic P3R Blue Narrative Bond Log (+ compact Tarot Card on Mobile) */}
          <div key={`bond-${active}`} className="p3r-slink-bond-wrap p3r-pop-up">
            <div className="p3r-slink-bond-log">
              <span className="p3r-slink-bond-kicker">
                {locale === 'id' ? 'IKATAN' : 'BOND'} · {meta.numeral}
              </span>
              <p className="p3r-slink-bond-text">{meta.bond[langKey]}</p>
            </div>

            {/* Mobile-only compact 3D flipping Tarot card beside Bond Log */}
            <button
              type="button"
              className="p3r-slink-tarot-mini"
              onClick={() => step(1)}
              aria-label={`Arcana ${meta.numeral} ${meta.arcana}`}
            >
              <span className="p3r-slink-tarot-3d p3r-slink-tarot-3d--mini">
                <img
                  src={assetUrl(meta.tarotSrc)}
                  alt={`${meta.numeral} ${meta.arcana}`}
                  className="p3r-slink-tarot-face p3r-slink-tarot-face--front"
                  decoding="async"
                />
                <img
                  src={assetUrl(TAROT_BACK_SRC)}
                  alt=""
                  aria-hidden="true"
                  className="p3r-slink-tarot-face p3r-slink-tarot-face--back"
                  decoding="async"
                />
              </span>
            </button>
          </div>

          {/* Channel Quick Tabs + P3R Horizontal Pink Slide Trail */}
          <div ref={tabsRef} className="p3r-slink-tabs p3r-pop-up" role="tablist">
            <P3PinkSlideTrail containerRef={tabsRef} activeKey={active} axis="x" className="p3r-pink-trail--tabs" />
            {SOCIAL_CHANNELS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                className={`p3r-slink-tab${idx === active ? ' active' : ''}`}
                onClick={() => {
                  playConfirmSfx();
                  setActive(idx);
                }}
              >
                <P3CharCutout index={idx} className="p3r-tab-char" />
                <P3BadgeIcon type={CHANNEL_BADGES[idx]} className="p3r-tab-badge" />
                <span>{ch.label}</span>
              </button>
            ))}
          </div>

          {/* Direct Links List */}
          <div key={`links-${active}`} className="p3r-slink-actions">
            {current.links.map((item, rowIdx) => {
              const rowKey = `row-${current.id}-${rowIdx}`;
              const isCopied = item.copyValue && copiedKey === rowKey;
              const rowStyle = { '--stagger': `${60 + rowIdx * 28}ms` };
              if (item.copyValue) {
                return (
                  <button
                    key={item.text}
                    type="button"
                    className="p3r-slink-row p3r-pop-row"
                    style={rowStyle}
                    onClick={() => handleCopy(item.copyValue, rowKey)}
                  >
                    <span className="p3r-slink-row-left">
                      <P3BadgeIcon type={CHANNEL_BADGES[active]} />
                      {item.isNew && <P3NewStamp className="p3r-row-new" />}
                      <span className="p3r-slink-row-title">{item.text}</span>
                    </span>
                    <span className={`p3r-slink-row-tag${isCopied ? ' is-copied' : ''}`}>
                      {isCopied ? 'COPIED ♪' : 'COPY'}
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    </span>
                    {noteBurst?.key === rowKey && (
                      <span key={noteBurst.id} className="p3r-affinity-burst p3r-affinity-burst--row" aria-hidden="true">
                        {AFFINITY_NOTES.map((n, i) => (
                          <span
                            key={i}
                            className="p3r-affinity-note"
                            style={{
                              '--note-dx': n.dx,
                              '--note-dy': n.dy,
                              '--note-delay': n.delay,
                              color: n.color,
                            }}
                          >
                            {n.char}
                          </span>
                        ))}
                      </span>
                    )}
                  </button>
                );
              }
              const Tag = item.href ? 'a' : 'div';
              return (
                <Tag
                  key={item.text}
                  href={item.href || undefined}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`p3r-slink-row p3r-pop-row${item.href ? ' linkable' : ''}`}
                  style={rowStyle}
                >
                  <span className="p3r-slink-row-left">
                    <P3BadgeIcon type={CHANNEL_BADGES[active]} />
                    {item.isNew && <P3NewStamp className="p3r-row-new" />}
                    <span className="p3r-slink-row-title">{item.text}</span>
                  </span>
                  <span className="p3r-slink-row-tag">
                    {item.pillValue}
                    {item.href && <ArrowUpRight size={13} />}
                  </span>
                </Tag>
              );
            })}
          </div>
        </div>

        {/* Column 2 (Desktop): Authentic P3R Center Floating 3D Flipping Tarot Arcana Card */}
        <div className="p3r-slink-tarot-col">
          <div className="p3r-slink-tarot-float">
            <button
              key={`tarot-${active}`}
              type="button"
              className="p3r-slink-tarot-btn"
              onClick={() => step(1)}
              title={
                locale === 'id'
                  ? `Arcana ${meta.numeral} ${meta.arcana} — klik untuk ganti kanal`
                  : `Arcana ${meta.numeral} ${meta.arcana} — click to switch channel`
              }
              aria-label={`Arcana ${meta.numeral} ${meta.arcana}`}
            >
              <span className="p3r-slink-tarot-3d">
                <img
                  src={assetUrl(meta.tarotSrc)}
                  alt={`${meta.numeral} ${meta.arcana}`}
                  className="p3r-slink-tarot-face p3r-slink-tarot-face--front"
                  decoding="async"
                />
                <img
                  src={assetUrl(TAROT_BACK_SRC)}
                  alt=""
                  aria-hidden="true"
                  className="p3r-slink-tarot-face p3r-slink-tarot-face--back"
                  decoding="async"
                />
              </span>
              <span className="p3r-slink-tarot-tag">
                <b>{meta.numeral}</b> {meta.arcana}
              </span>
            </button>
          </div>
        </div>

        {/* Column 3: P3R Monochrome Character Portrait + Dark-Navy Dialogue Box */}
        <aside key={`dlg-${active}`} className="p3r-slink-right">
          <div className="p3r-slink-char-stage" aria-hidden="true">
            <img
              key={`char-${active}`}
              src={assetUrl(portrait.src)}
              alt={portrait.name}
              className="p3r-slink-portrait"
              style={{
                '--char-scale': portrait.scale,
                '--char-offset-y': `${portrait.offsetY}px`,
              }}
              decoding="async"
            />
          </div>
          <div className="p3r-dialogue-wrap">
            <div className="p3r-dialogue-nameplate p3r-pop-plate">Cahya</div>
            <div className="p3r-dialogue-card p3r-dialogue-slash">
              <p className="p3r-dialogue-text">{meta.note[langKey]}</p>
              {current.href && (
                <a
                  href={current.href}
                  target={current.href.startsWith('http') ? '_blank' : undefined}
                  rel={current.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p3r-action-link"
                >
                  {locale === 'id' ? `Buka ${current.label}` : `Open ${current.label}`} <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </aside>
      </div>

      <footer className="p3r-equip-guide-footer">
        <div className="p3r-equip-guide-prompt">
          <div className="p3r-equip-guide-desc">
            {locale === 'id'
              ? 'Pilih kanal Social Link untuk terhubung langsung'
              : 'Choose a Social Link channel to connect directly'}
          </div>
          <div className="p3r-equip-guide-rule">
            <span>Guide</span>
            <i />
          </div>
        </div>
        <div className="p3r-equip-guide-actions">
          <button type="button" className="p3r-sub-guide-btn" onClick={() => step(1)}>
            <b>L/R</b> Switch Channel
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
