// Authentic Persona 3 Reload UI Sound Effects Engine
// Preloads real P3R SFX buffers via Web Audio API for 0ms overlapping cursor ticks,
// with lightweight HTMLAudioElement fallback.

import { assetUrl } from './asset';

const SFX_FILES = {
  hover: assetUrl('/sfx/hover.mp3'),
  confirm: assetUrl('/sfx/confirm.mp3'),
  back: assetUrl('/sfx/back.mp3'),
  tab: assetUrl('/sfx/tab.mp3'),
  critical: assetUrl('/sfx/critical-cutin.mp3'),
  dive: assetUrl('/sfx/dive.mp3'),
  socialUp: assetUrl('/sfx/slink-up.mp3'),
};

const SFX_GAINS = {
  hover: 0.42,
  confirm: 0.55,
  back: 0.52,
  tab: 0.48,
  critical: 0.68,
  dive: 0.62,
  socialUp: 0.64,
};

let audioCtx = null;
let sfxEnabled = true;
const decodedBuffers = {};
let preloadStarted = false;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function preloadSfx() {
  if (preloadStarted || typeof window === 'undefined') return;
  preloadStarted = true;
  const ctx = getCtx();
  if (!ctx) return;

  Object.entries(SFX_FILES).forEach(([key, url]) => {
    fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => (buf ? ctx.decodeAudioData(buf) : null))
      .then((decoded) => {
        if (decoded) decodedBuffers[key] = decoded;
      })
      .catch(() => {});
  });
}

// Automatically warm up buffers on first user interaction
if (typeof window !== 'undefined') {
  const warm = () => preloadSfx();
  window.addEventListener('pointerdown', warm, { once: true, passive: true });
  window.addEventListener('keydown', warm, { once: true, passive: true });
}

export function setSfxEnabled(val) {
  sfxEnabled = Boolean(val);
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playSound(key) {
  if (!sfxEnabled || typeof window === 'undefined') return;
  preloadSfx();

  const ctx = getCtx();
  const buffer = decodedBuffers[key];
  const volume = SFX_GAINS[key] ?? 0.48;

  if (ctx && buffer) {
    try {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);
      return;
    } catch {
      // fall through to HTMLAudio fallback
    }
  }

  // Fallback while buffer is still decoding
  try {
    const el = new Audio(SFX_FILES[key]);
    el.volume = volume;
    el.play().catch(() => {});
  } catch {
    // ignore autoplay restriction before first gesture
  }
}

export function playHoverSfx() {
  playSound('hover');
}

export function playConfirmSfx() {
  playSound('confirm');
}

export function playBackSfx() {
  playSound('back');
}

export function playTabSfx() {
  playSound('tab');
}

export function playCriticalSfx() {
  playSound('critical');
}

export function playDiveSfx() {
  playSound('dive');
}

export function playSocialUpSfx() {
  playSound('socialUp');
}
