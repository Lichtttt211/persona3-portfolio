import { assetUrl } from '../utils/asset';

export const SEES_CHARS = [
  '/icons/char1.png',
  '/icons/char2.png',
  '/icons/char3.png',
  '/icons/char4.png',
];

/**
 * Razor-sharp 4K vector recreations of Persona 3 Reload's iconic slanted blue/violet
 * skill & equipment micro-icons (replacing the blurry 49x21px PNGs from the reference repo).
 */
export function P3BadgeIcon({ type = 'evoker', className = '' }) {
  if (type === 'star') {
    return (
      <svg
        className={`p3r-micro-icon ${className}`}
        viewBox="0 0 48 24"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="6,1 47,1 42,23 1,23" fill="#2c168f" />
        <polygon points="8,3 44,3 40,21 4,21" fill="#4322bd" />
        <polygon points="10,19 16,5 29,12 24,19" fill="#b494ff" opacity="0.88" />
        <path
          d="M28 4 L30.2 10.2 L37 12 L30.2 13.8 L28 20 L25.8 13.8 L19 12 L25.8 10.2 Z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  if (type === 'diamond') {
    return (
      <svg
        className={`p3r-micro-icon ${className}`}
        viewBox="0 0 48 24"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="6,1 47,1 42,23 1,23" fill="#071659" />
        <polygon points="10,4 43,4 39,20 6,20" fill="#0d268c" />
        <polygon points="24,4 33,12 24,20 15,12" fill="#48ecff" />
        <polygon points="24,7 29.5,12 24,17 18.5,12" fill="#ffffff" />
      </svg>
    );
  }

  if (type === 'blade') {
    return (
      <svg
        className={`p3r-micro-icon ${className}`}
        viewBox="0 0 48 24"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="6,1 47,1 42,23 1,23" fill="#06227a" />
        <polygon points="8,3 44,3 40,21 4,21" fill="#0044cc" />
        <polygon points="9,18 39,5 41,9 15,20" fill="#ffffff" />
        <polygon points="13,11 33,17 29,20 11,15" fill="#48ecff" />
      </svg>
    );
  }

  // Default: 'evoker' (Persona 3 Reload signature cyan-cobalt icon1)
  return (
    <svg
      className={`p3r-micro-icon ${className}`}
      viewBox="0 0 48 24"
      fill="none"
      aria-hidden="true"
    >
      <polygon points="6,1 47,1 42,23 1,23" fill="#051c6e" />
      <polygon points="8,3 44,3 40,21 4,21" fill="#0038cc" />
      <path d="M12 6 L19 6 L17 18 L10 18 Z" fill="#ffffff" />
      <path d="M18 8 L37 13 L35 19 L17 14 Z" fill="#ffffff" />
      <circle cx="14.5" cy="10" r="1.6" fill="#051c6e" />
      <polygon points="34,14 42,11 40,18 33,19" fill="#48ecff" />
    </svg>
  );
}

export function P3NewStamp({ className = '' }) {
  return (
    <img
      src={assetUrl('/icons/newsign.png')}
      alt="NEW"
      className={`p3r-new-stamp ${className}`}
      decoding="async"
    />
  );
}

export function P3CharCutout({ index = 0, className = '' }) {
  const src = SEES_CHARS[index % SEES_CHARS.length];
  return (
    <img
      src={assetUrl(src)}
      alt=""
      aria-hidden="true"
      className={`p3r-char-cutout ${className}`}
      decoding="async"
    />
  );
}
