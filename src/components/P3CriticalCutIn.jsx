import { useEffect } from 'react';
import { assetUrl } from '../utils/asset';

const CUTIN_IMG = assetUrl('/art/makoto-cutin.webp');

// Preload Makoto cut-in image once so the first click triggers with 0ms frame delay
let preloaded = false;
export function preloadCriticalCutIn() {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;
  const img = new Image();
  img.src = CUTIN_IMG;
}

/**
 * Persona Critical Hit Cut-In Overlay (Makoto Yuki P3R Eyes + Jagged Comic Slash + Giant "!!")
 * Triggers when launching GitHub from Home Menu, then redirects cleanly without popup blockers.
 */
export default function P3CriticalCutIn({ active, label = 'GITHUB · LICHTTTT211', onComplete }) {
  useEffect(() => {
    if (!active) return undefined;
    const t = window.setTimeout(() => {
      onComplete?.();
    }, 920);
    return () => window.clearTimeout(t);
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="p3r-cutin-overlay" role="status" aria-live="polite" aria-label={`Opening ${label}`}>
      {/* Dark navy + electric cyan impact flash backdrop */}
      <div className="p3r-cutin-backdrop" />
      <div className="p3r-cutin-flash" />

      {/* Slanted Jagged Comic Slash SVG containing Makoto Yuki's official P3R Critical Eyes */}
      <div className="p3r-cutin-stage">
        <svg
          className="p3r-cutin-svg"
          viewBox="0 0 1600 720"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            {/* Jagged comic torn-paper diagonal slash clipPath */}
            <clipPath id="p3r-cutin-slash-clip">
              <path d="M -60 445 L 95 405 L 185 398 L 295 362 L 420 354 L 545 316 L 685 304 L 830 264 L 980 250 L 1140 206 L 1295 192 L 1460 144 L 1660 112 L 1660 368 L 1480 404 L 1315 418 L 1160 458 L 1015 470 L 860 512 L 705 526 L 555 568 L 415 582 L 265 620 L 115 632 L -60 676 Z" />
            </clipPath>
          </defs>

          {/* Outer jagged black ink border (slightly expanded) */}
          <path
            className="p3r-cutin-outer-black"
            d="M -70 426 L 88 386 L 180 378 L 290 342 L 418 334 L 540 296 L 682 284 L 826 244 L 976 230 L 1136 186 L 1292 172 L 1456 124 L 1670 92 L 1670 388 L 1486 424 L 1320 438 L 1164 478 L 1018 490 L 864 532 L 710 546 L 560 588 L 420 602 L 268 640 L 118 652 L -70 696 Z"
            fill="#04070f"
          />

          {/* Crisp torn white comic paper outline */}
          <path
            className="p3r-cutin-inner-white"
            d="M -65 436 L 92 396 L 183 388 L 293 352 L 419 344 L 543 306 L 684 294 L 828 254 L 978 240 L 1138 196 L 1294 182 L 1458 134 L 1665 102 L 1665 378 L 1483 414 L 1318 428 L 1162 468 L 1017 480 L 862 522 L 708 536 L 558 578 L 418 592 L 266 630 L 116 642 L -65 686 Z"
            fill="#ffffff"
          />

          {/* Makoto Yuki's Official P3R Critical Eyes gliding inside the jagged cut-in */}
          <g clipPath="url(#p3r-cutin-slash-clip)">
            <rect x="-60" y="90" width="1720" height="620" fill="#06227a" />
            <image
              href={CUTIN_IMG}
              x="-60"
              y="72"
              width="1720"
              height="650"
              preserveAspectRatio="xMidYMid slice"
              className="p3r-cutin-eyes-img"
            />
          </g>

          {/* Flying jagged white/black comic tear shards above & below the slash */}
          <g className="p3r-cutin-shards">
            <polygon points="150,350 285,315 245,342 320,330 210,364" fill="#ffffff" stroke="#04070f" strokeWidth="6" strokeLinejoin="miter" />
            <polygon points="480,268 640,224 590,256 680,242 540,284" fill="#ffffff" stroke="#04070f" strokeWidth="6" strokeLinejoin="miter" />
            <polygon points="118,522 250,486 210,514 275,504 162,538" fill="#ffffff" stroke="#04070f" strokeWidth="6" strokeLinejoin="miter" />
            <polygon points="438,632 595,586 555,614 635,600 495,648" fill="#ffffff" stroke="#04070f" strokeWidth="6" strokeLinejoin="miter" />
          </g>

          {/* Giant Persona Comic "!!" Exclamation Marks on the Right */}
          <g className="p3r-cutin-bangs">
            {/* Left tall "!" */}
            <polygon
              points="1190,12 1358,28 1284,386 1166,374"
              fill="#ffffff"
              stroke="#04070f"
              strokeWidth="22"
              strokeLinejoin="miter"
            />
            <polygon
              points="1158,414 1278,426 1258,524 1140,512"
              fill="#ffffff"
              stroke="#04070f"
              strokeWidth="22"
              strokeLinejoin="miter"
            />
            {/* Right tilted "!" */}
            <polygon
              points="1396,86 1546,126 1424,432 1320,404"
              fill="#ffffff"
              stroke="#04070f"
              strokeWidth="22"
              strokeLinejoin="miter"
            />
            <polygon
              points="1306,448 1408,476 1378,566 1278,538"
              fill="#ffffff"
              stroke="#04070f"
              strokeWidth="22"
              strokeLinejoin="miter"
            />
          </g>
        </svg>
      </div>

      {/* Crisp P3R destination strip */}
      <div className="p3r-cutin-banner">
        <span className="p3r-cutin-tag">CRITICAL</span>
        <span className="p3r-cutin-dest">{label}</span>
      </div>

      {/* Bright electric cyan/white exit flash right before redirecting */}
      <div className="p3r-cutin-exit-flash" />
    </div>
  );
}
