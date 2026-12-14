import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import P3Backdrop from '../components/P3Backdrop';
import P3PinkSlideTrail from '../components/P3PinkSlideTrail';
import { SOCIAL_CHANNELS } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playTabSfx } from '../utils/sfx';
import { P3BadgeIcon, P3CharCutout, P3NewStamp } from '../components/P3Icons';
import { assetUrl } from '../utils/asset';

const CHANNEL_BADGES = ['evoker', 'blade', 'star', 'diamond'];

const CHANNEL_PORTRAITS = [
  { name: 'Makoto Yuki', src: '/art/slink/makoto.webp', scale: 1.0, offsetY: 18 },
  { name: 'Yukari Takeba', src: '/art/slink/yukari.webp', scale: 0.96, offsetY: 0 },
  { name: 'Mitsuru Kirijo', src: '/art/slink/mitsuru.webp', scale: 0.95, offsetY: 0 },
  { name: 'Akihiko Sanada', src: '/art/slink/akihiko.webp', scale: 0.95, offsetY: 0 },
];

const CHANNEL_RANKS = [
  { rank: 'MAX', stars: 10, arcana: 'THE STAR', note: 'Software engineering, applied AI & creative technology collaborations.' },
  { rank: '09', stars: 9, arcana: 'THE MAGICIAN', note: 'Source code for SIDIK CV pipeline, Burjo 3D POS, Last Forest Unity 6 & more.' },
  { rank: '08', stars: 8, arcana: 'THE SUN', note: '2× 1st Place National short film & creative video reels with Team JOS.' },
  { rank: 'MAX', stars: 10, arcana: 'THE FOOL', note: 'Direct campus & personal email — based in Semarang / Pemalang, Central Java.' },
];

export default function SocialsPage({ locale = 'id' }) {
  const navigate = useNavigate();
  const tabsRef = useRef(null);
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(null);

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

  const handleCopy = async (value) => {
    playConfirmSfx();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 2200);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  };

  const current = SOCIAL_CHANNELS[active];
  const meta = CHANNEL_RANKS[active] || CHANNEL_RANKS[0];
  const portrait = CHANNEL_PORTRAITS[active] || CHANNEL_PORTRAITS[0];

  return (
    <section className="p3r-screen p3r-slink-screen" aria-label="Social Links">
      <P3Backdrop variant="socials" />
      <div className="p3r-slink-white-slash" aria-hidden="true" />

      <div className="p3r-slink-layout">
        {/* Top-Left Authentic P3R Social Link Banner + Black/White Rank Plate */}
        <div className="p3r-slink-left">
          <div className="p3r-slink-banner">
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

            {/* Authentic Black & White Slanted Rank Plate with Cobalt Offset Shadow */}
            <div key={`plate-${active}`} className="p3r-rank-plate-shell p3r-pop-plate">
              <div className="p3r-rank-plate">
                <div className="p3r-rank-plate-top">{current.handle}</div>
                <div className="p3r-rank-plate-body">
                  <span className="p3r-arcana-notch">ARCANA</span>

                  <div className="p3r-rank-plate-mid">
                    <div className="p3r-rank-plate-left">
                      <div className="p3r-rank-plate-name">{current.label}</div>
                      <div className="p3r-rank-plate-arcana">{meta.arcana}</div>
                    </div>

                    <div className="p3r-rank-plate-right">
                      <span className="p3r-rank-word">RANK</span>
                      <span
                        className={`p3r-rank-big${meta.rank === 'MAX' ? ' is-max' : ''}`}
                      >
                        {meta.rank}
                      </span>
                    </div>
                  </div>

                  <div className="p3r-rank-stars" aria-label={`Rank ${meta.rank}`}>
                    {Array.from({ length: 10 }, (_, idx) => (
                      <span
                        key={idx}
                        className={idx < meta.stars ? 'filled p3r-star-pop' : ''}
                        style={idx < meta.stars ? { '--star-delay': `${110 + idx * 24}ms` } : undefined}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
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
              const isCopied = item.copyValue && copied === item.copyValue;
              const rowStyle = { '--stagger': `${60 + rowIdx * 28}ms` };
              if (item.copyValue) {
                return (
                  <button
                    key={item.text}
                    type="button"
                    className="p3r-slink-row p3r-pop-row"
                    style={rowStyle}
                    onClick={() => handleCopy(item.copyValue)}
                  >
                    <span className="p3r-slink-row-left">
                    <P3BadgeIcon type={CHANNEL_BADGES[active]} />
                    {item.isNew && <P3NewStamp className="p3r-row-new" />}
                    <span className="p3r-slink-row-title">{item.text}</span>
                  </span>
                    <span className="p3r-slink-row-tag">
                      {isCopied ? 'COPIED' : 'COPY'}
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    </span>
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

        {/* Right Side: P3R Monochrome Character Portrait + Dark-Navy Dialogue Box */}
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
              <p className="p3r-dialogue-text">{meta.note}</p>
              {current.href && (
                <a
                  href={current.href}
                  target={current.href.startsWith('http') ? '_blank' : undefined}
                  rel={current.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p3r-action-link"
                >
                  Open {current.label} <ArrowUpRight size={14} />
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
