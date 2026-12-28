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
  dayChange: assetUrl('/sfx/day-change.mp3?v=3'),
};

const SFX_GAINS = {
  hover: 0.42,
  confirm: 0.55,
  back: 0.52,
  tab: 0.48,
  critical: 0.68,
  dive: 0.62,
  socialUp: 0.64,
  dayChange: 0.62,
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

// Singleton handle for Day Transition SFX so React StrictMode double-mounts
// or rapid replays can NEVER stack two overlapping clock-tick streams.
let activeDayChangeStop = null;

export function stopDayChangeSfx(fadeMs = 0) {
  if (activeDayChangeStop) {
    const fn = activeDayChangeStop;
    activeDayChangeStop = null;
    fn(fadeMs);
  }
}

export function playDayChangeSfx() {
  stopDayChangeSfx(0);
  if (!sfxEnabled || typeof window === 'undefined') return;
  preloadSfx();

  const ctx = getCtx();
  const buffer = decodedBuffers.dayChange;
  const volume = SFX_GAINS.dayChange ?? 0.62;

  if (ctx && buffer) {
    try {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);

      let stopped = false;
      const stopFn = (fadeMs = 0) => {
        if (stopped) return;
        stopped = true;
        try {
          if (fadeMs > 0 && ctx.state === 'running') {
            const now = ctx.currentTime;
            gain.gain.cancelScheduledValues(now);
            gain.gain.setValueAtTime(gain.gain.value, now);
            gain.gain.linearRampToValueAtTime(0.0001, now + fadeMs / 1000);
            source.stop(now + fadeMs / 1000 + 0.02);
          } else {
            source.stop(0);
          }
        } catch {
          // already ended
        }
      };

      activeDayChangeStop = stopFn;
      source.onended = () => {
        if (activeDayChangeStop === stopFn) activeDayChangeStop = null;
      };
      return;
    } catch {
      // fall through to HTMLAudio fallback
    }
  }

  try {
    const el = new Audio(SFX_FILES.dayChange);
    el.volume = volume;
    let stopped = false;
    let fadeTimer = null;

    const stopFn = (fadeMs = 0) => {
      if (stopped) return;
      stopped = true;
      if (fadeTimer) clearInterval(fadeTimer);
      if (fadeMs > 0 && !el.paused) {
        const startVol = el.volume;
        const steps = 8;
        let step = 0;
        fadeTimer = setInterval(() => {
          step += 1;
          el.volume = Math.max(0, startVol * (1 - step / steps));
          if (step >= steps) {
            clearInterval(fadeTimer);
            el.pause();
            el.currentTime = 0;
          }
        }, Math.max(15, Math.round(fadeMs / steps)));
      } else {
        el.pause();
        el.currentTime = 0;
      }
    };

    activeDayChangeStop = stopFn;
    el.addEventListener('ended', () => {
      if (activeDayChangeStop === stopFn) activeDayChangeStop = null;
    }, { once: true });
    el.play().catch(() => {
      if (activeDayChangeStop === stopFn) activeDayChangeStop = null;
    });
  } catch {
    // ignore autoplay restriction before first gesture
  }
}
