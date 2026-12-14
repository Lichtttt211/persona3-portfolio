import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import P3Backdrop from '../components/P3Backdrop';
import P3PinkSlideTrail from '../components/P3PinkSlideTrail';
import { ARCHIVE_ENTRIES, FEATURED_WORKS } from '../data/cahyaPortfolio';
import { playBackSfx, playConfirmSfx, playHoverSfx, playTabSfx } from '../utils/sfx';
import { assetUrl } from '../utils/asset';
import { P3BadgeIcon } from '../components/P3Icons';

function workIconType(cat) {
  if (cat === 'research') return 'diamond';
  if (cat === 'creative') return 'star';
  return 'evoker';
}

const FILTERS = [
  { id: 'all', label: { en: 'All Works', id: 'Semua' } },
  { id: 'software-ai', label: { en: 'Software & AI', id: 'Software & AI' } },
  { id: 'research', label: { en: 'Research', id: 'Riset' } },
  { id: 'creative', label: { en: 'Creative', id: 'Kreatif' } },
  { id: 'archive', label: { en: 'Archive', id: 'Arsip' } },
];

export default function WorksPage({ locale }) {
  const navigate = useNavigate();
  const listRef = useRef(null);
  const [filterIdx, setFilterIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(FEATURED_WORKS[0].id);
  const [archiveIdx, setArchiveIdx] = useState(0);
  const [showAltImg, setShowAltImg] = useState(false);

  const filter = FILTERS[filterIdx].id;

  const visibleWorks = useMemo(() => {
    if (filter === 'all') return FEATURED_WORKS;
    if (filter === 'archive') return [];
    return FEATURED_WORKS.filter((w) => w.category === filter);
  }, [filter]);

  const selectedWork = useMemo(() => {
    return visibleWorks.find((w) => w.id === selectedId) || visibleWorks[0] || FEATURED_WORKS[0];
  }, [visibleWorks, selectedId]);

  const switchFilter = (nextIdx) => {
    const idx = (nextIdx + FILTERS.length) % FILTERS.length;
    playTabSfx();
    setFilterIdx(idx);
    const nextFilter = FILTERS[idx].id;
    if (nextFilter !== 'archive') {
      const first =
        nextFilter === 'all'
          ? FEATURED_WORKS[0]
          : FEATURED_WORKS.find((w) => w.category === nextFilter);
      if (first) setSelectedId(first.id);
    }
  };

  // Pre-decode all featured work screenshots once on mount so rapid list hover has 0ms decode hitch
  useEffect(() => {
    const urls = [];
    FEATURED_WORKS.forEach((w) => {
      if (w.image) urls.push(w.image);
      if (w.secondaryImage) urls.push(w.secondaryImage);
    });
    urls.forEach((u) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = assetUrl(u);
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, []);

  useEffect(() => {
    setShowAltImg(false);
  }, [selectedWork?.id]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        playBackSfx();
        navigate('/');
      } else if (e.key === 'ArrowLeft') {
        switchFilter(filterIdx - 1);
      } else if (e.key === 'ArrowRight') {
        switchFilter(filterIdx + 1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filter === 'archive') {
          playHoverSfx();
          setArchiveIdx((i) => (i + 1) % ARCHIVE_ENTRIES.length);
        } else if (visibleWorks.length > 0) {
          const cur = visibleWorks.findIndex((w) => w.id === selectedWork.id);
          playHoverSfx();
          setSelectedId(visibleWorks[(cur + 1) % visibleWorks.length].id);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filter === 'archive') {
          playHoverSfx();
          setArchiveIdx((i) => (i - 1 + ARCHIVE_ENTRIES.length) % ARCHIVE_ENTRIES.length);
        } else if (visibleWorks.length > 0) {
          const cur = visibleWorks.findIndex((w) => w.id === selectedWork.id);
          playHoverSfx();
          setSelectedId(visibleWorks[(cur - 1 + visibleWorks.length) % visibleWorks.length].id);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filter, filterIdx, navigate, selectedWork, visibleWorks]);

  const activeImage =
    showAltImg && selectedWork?.secondaryImage ? selectedWork.secondaryImage : selectedWork?.image;

  const selectedArchive = ARCHIVE_ENTRIES[archiveIdx] || ARCHIVE_ENTRIES[0];
  const archiveNum = String(archiveIdx + 1).padStart(2, '0');
  const archiveTotal = String(ARCHIVE_ENTRIES.length).padStart(2, '0');
  const archiveChips = (selectedArchive?.meta || '')
    .split(/\s*(?:\/|•)\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  const selectedWorkIdx = Math.max(
    0,
    visibleWorks.findIndex((w) => w.id === selectedWork?.id)
  );
  const workNum = String(selectedWorkIdx + 1).padStart(2, '0');
  const workTotal = String(Math.max(1, visibleWorks.length)).padStart(2, '0');
  const workStatusText =
    selectedWork?.category === 'research'
      ? locale === 'id'
        ? '✓ CLEAR · PUBLIKASI ILMIAH'
        : '✓ CLEAR · PUBLISHED RESEARCH'
      : selectedWork?.category === 'creative'
        ? locale === 'id'
          ? '✓ CLEAR · JUARA NASIONAL'
          : '✓ CLEAR · NATIONAL WINNER'
        : locale === 'id'
          ? '✓ CLEAR · SIAP PRODUKSI'
          : '✓ CLEAR · PRODUCTION READY';

  return (
    <section className="p3r-screen p3r-quest-screen" aria-label="Works Ledger">
      <P3Backdrop variant="works" />

      <div className="p3r-quest-layout">
        {/* Left Authentic P3R Tilted Midnight-Navy Quest Ledger Slab */}
        <div className="p3r-quest-slab p3r-pop-left">
          <div className="p3r-quest-slab-shadow" aria-hidden="true" />
          <div className="p3r-quest-watermark" aria-hidden="true">
            {[...'WORKS'].map((ch, i) => (
              <span
                key={i}
                className="p3r-quest-wm-ch"
                style={{ '--ch-delay': `${-(i * 0.24).toFixed(2)}s` }}
              >
                {ch}
              </span>
            ))}
          </div>

          {/* L / R Category Capsule Header (mirrors Requests / Missing Persons in real P3R) */}
          <div className="p3r-quest-tabs-row">
            <button
              type="button"
              className="p3r-lr-btn"
              onClick={() => switchFilter(filterIdx - 1)}
              aria-label="Previous category"
            >
              <span className="p3r-lr-arrow">◄</span>
              <span className="p3r-lr-letter">L</span>
            </button>

            <div className="p3r-quest-tabs" role="tablist">
              {FILTERS.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === filterIdx}
                  className={`p3r-quest-tab${idx === filterIdx ? ' active' : ''}`}
                  onClick={() => switchFilter(idx)}
                >
                  {f.label[locale]}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="p3r-lr-btn"
              onClick={() => switchFilter(filterIdx + 1)}
              aria-label="Next category"
            >
              <span className="p3r-lr-letter">R</span>
              <span className="p3r-lr-arrow">►</span>
            </button>
          </div>

          {/* Table Column Header */}
          <div className="p3r-ledger-cols">
            <span>No.</span>
            <span>{filter === 'archive' ? 'Archive Entry' : 'Project'}</span>
            <span className="col-year">Year</span>
            <span className="col-status">Status</span>
          </div>

          {/* Ledger Rows (Pure White + Hot-Pink Trailing Slide Bar) */}
          <div ref={listRef} className="p3r-ledger-rows" role="listbox">
            <P3PinkSlideTrail
              containerRef={listRef}
              activeKey={`${filter}-${filter === 'archive' ? archiveIdx : selectedWork?.id}`}
            />
            {filter === 'archive'
              ? ARCHIVE_ENTRIES.map((item, idx) => {
                  const isActive = idx === archiveIdx;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`p3r-ledger-row${isActive ? ' active' : ''}`}
                      onMouseEnter={() => {
                        if (!isActive) {
                          playHoverSfx();
                          setArchiveIdx(idx);
                        }
                      }}
                      onClick={() => {
                        playConfirmSfx();
                        setArchiveIdx(idx);
                      }}
                    >
                      <span className="row-no">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="row-title-with-icon">
                        <P3BadgeIcon type={workIconType(item.group)} />
                        <span className="row-title">{item.title}</span>
                      </span>
                      <span className="row-year">{item.year}</span>
                      <span className="row-pill">{item.group.toUpperCase()}</span>
                    </button>
                  );
                })
              : visibleWorks.map((work, idx) => {
                  const isActive = work.id === selectedWork.id;
                  return (
                    <button
                      key={work.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`p3r-ledger-row${isActive ? ' active' : ''}`}
                      onMouseEnter={() => {
                        if (!isActive) {
                          playHoverSfx();
                          setSelectedId(work.id);
                        }
                      }}
                      onClick={() => {
                        playConfirmSfx();
                        setSelectedId(work.id);
                      }}
                    >
                      <span className="row-no">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="row-title-with-icon">
                        <P3BadgeIcon type={workIconType(work.category)} />
                        <span className="row-title">{work.title}</span>
                      </span>
                      <span className="row-year">{work.year}</span>
                      <span className="row-pill">✓ {work.tech[0]}</span>
                    </button>
                  );
                })}
          </div>

          {/* Authentic P3R Bottom "Task" Summary Block inside Ledger */}
          <div className="p3r-ledger-task">
            <div className="p3r-ledger-task-label">
              {filter === 'archive' ? 'Archive Note' : 'Scope'}
            </div>
            <p className="p3r-ledger-task-text">
              {filter === 'archive'
                ? selectedArchive.description[locale]
                : selectedWork.summary[locale]}
            </p>
          </div>
        </div>

        {/* Right Side: Sharp HD Preview Monitor + Tech Specs */}
        <div className="p3r-quest-preview p3r-pop-right">
          {filter === 'archive' ? (
            <div key={selectedArchive.title} className="p3r-archive-focus p3r-work-meta-box">
              <div className="p3r-work-meta-glow" aria-hidden="true" />
              <div className="p3r-work-meta-watermark" aria-hidden="true">
                ARC.{archiveNum}
              </div>

              <div className="p3r-work-meta-head">
                <div className="p3r-work-meta-titlewrap">
                  <div className="p3r-work-cobalt-wedge" aria-hidden="true" />
                  <div className="p3r-work-meta-cat">
                    <span className="p3r-info-pill">Archive</span>
                    <span>
                      {selectedArchive.year} · {selectedArchive.group.toUpperCase()}
                    </span>
                  </div>
                  <h2 className="p3r-work-meta-title">{selectedArchive.title}</h2>
                </div>
                {selectedArchive.url && (
                  <div className="p3r-work-cta-shell">
                    <a
                      href={selectedArchive.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p3r-action-link p3r-action-link--skew"
                    >
                      {locale === 'id' ? 'Buka Tautan' : 'Open Link'} <ArrowUpRight size={14} />
                    </a>
                  </div>
                )}
              </div>

              <div className="p3r-work-divider" aria-hidden="true" />

              <ul className="p3r-work-bullets">
                <li>
                  <span className="p3r-work-bullet-idx">01</span>
                  <span className="p3r-work-bullet-text">
                    {selectedArchive.description[locale]}
                  </span>
                </li>
              </ul>

              {archiveChips.length > 0 && (
                <div className="p3r-work-stack">
                  <span className="p3r-effect-pill">Stack</span>
                  {archiveChips.map((chip) => (
                    <span key={chip} className="p3r-stack-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              )}

              <div className="p3r-work-status-bar">
                <div className="p3r-work-status-left">
                  <span className="p3r-work-status-tag">Status</span>
                  <span className="p3r-work-status-clear">
                    {locale === 'id'
                      ? '✓ ARCHIVED · ENTRI TERVERIFIKASI'
                      : '✓ ARCHIVED · VERIFIED ENTRY'}
                  </span>
                </div>
                <div className="p3r-work-status-right">
                  <span>
                    ARC {archiveNum} / {archiveTotal}
                  </span>
                  <span className="p3r-work-status-dot" aria-hidden="true">
                    ■
                  </span>
                  <span>{selectedArchive.group.toUpperCase()}</span>
                </div>
              </div>
            </div>
          ) : (
            selectedWork && (
              <article className="p3r-work-monitor">
                <div className="p3r-work-screen-wrap">
                  <img
                    src={assetUrl(activeImage)}
                    alt={selectedWork.title}
                    className={`p3r-work-screen-img${selectedWork.imageFit === 'contain' ? ' contain' : ''}`}
                    decoding="async"
                  />
                  {selectedWork.secondaryImage && (
                    <button
                      type="button"
                      className="p3r-img-switch"
                      onClick={() => {
                        playHoverSfx();
                        setShowAltImg((v) => !v);
                      }}
                    >
                      <ImageIcon size={13} />
                      <span>{showAltImg ? '1 / 2' : '2 / 2'}</span>
                    </button>
                  )}
                </div>

                <div className="p3r-work-meta-box">
                  <div className="p3r-work-meta-glow" aria-hidden="true" />
                  <div className="p3r-work-meta-watermark" aria-hidden="true">
                    No.{workNum}
                  </div>

                  <div className="p3r-work-meta-head">
                    <div className="p3r-work-meta-titlewrap">
                      <div className="p3r-work-cobalt-wedge" aria-hidden="true" />
                      <div className="p3r-work-meta-cat">
                        <span className="p3r-info-pill">Info</span>
                        <span>
                          {selectedWork.categoryLabel[locale]} · {selectedWork.year}
                        </span>
                      </div>
                      <h2 className="p3r-work-meta-title">{selectedWork.title}</h2>
                    </div>
                    {selectedWork.link && (
                      <div className="p3r-work-cta-shell">
                        <a
                          href={selectedWork.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p3r-action-link p3r-action-link--skew"
                        >
                          {selectedWork.link.label[locale]} <ArrowUpRight size={14} />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="p3r-work-divider" aria-hidden="true" />

                  <ul className="p3r-work-bullets">
                    {(selectedWork.highlights[locale] || selectedWork.highlights.en).map(
                      (h, idx) => (
                        <li key={h}>
                          <span className="p3r-work-bullet-idx">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="p3r-work-bullet-text">{h}</span>
                        </li>
                      )
                    )}
                  </ul>

                  <div className="p3r-work-stack">
                    <span className="p3r-effect-pill">Stack</span>
                    {selectedWork.tech.map((tech) => (
                      <span key={tech} className="p3r-stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="p3r-work-status-bar">
                    <div className="p3r-work-status-left">
                      <span className="p3r-work-status-tag">Status</span>
                      <span className="p3r-work-status-clear">{workStatusText}</span>
                    </div>
                    <div className="p3r-work-status-right">
                      <span>
                        REQ {workNum} / {workTotal}
                      </span>
                      <span className="p3r-work-status-dot" aria-hidden="true">
                        ■
                      </span>
                      <span>{selectedWork.categoryLabel[locale].toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>

      <footer className="p3r-equip-guide-footer">
        <div className="p3r-equip-guide-prompt">
          <div className="p3r-equip-guide-desc">
            {filter === 'archive'
              ? locale === 'id'
                ? 'Jelajahi arsip proyek & dokumentasi terverifikasi'
                : 'Browse verified archive entries & live links'
              : locale === 'id'
                ? 'Pilih karya unggulan untuk detail & repositori'
                : 'Select a featured work for details & repository'}
          </div>
          <div className="p3r-equip-guide-rule">
            <span>Guide</span>
            <i />
          </div>
        </div>
        <div className="p3r-equip-guide-actions">
          <button
            type="button"
            className="p3r-sub-guide-btn"
            onClick={() => switchFilter(filterIdx + 1)}
          >
            <b>L/R</b> Filter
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
