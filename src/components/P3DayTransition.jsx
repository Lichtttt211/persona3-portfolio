import { useEffect, useMemo, useRef, useState } from 'react';
import { playDayChangeSfx, stopDayChangeSfx } from '../utils/sfx';

const SYNODIC_DAYS = 29.53058867;
const FULL_MOON_EPOCH_MS = Date.UTC(2026, 11, 24, 1, 28, 0);
const DOW_UPPER = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function computeDayEntry(baseDate, offsetDays) {
  const d = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate() + offsetDays,
    12,
    0,
    0
  );
  const elapsedDays = (d.getTime() - FULL_MOON_EPOCH_MS) / 86400000;
  const phase = (((elapsedDays % SYNODIC_DAYS) + SYNODIC_DAYS) % SYNODIC_DAYS) / SYNODIC_DAYS;
  const daysLeftRaw = (1 - phase) * SYNODIC_DAYS;
  const isFullMoon = phase < 0.025 || phase > 0.975;
  const daysToFull = isFullMoon ? 0 : Math.max(1, Math.min(29, Math.round(daysLeftRaw)));
  const dow = d.getDay();

  return {
    offset: offsetDays,
    key: `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`,
    dayNum: d.getDate(),
    dow,
    dowLabel: DOW_UPPER[dow],
    isWeekend: dow === 0 || dow === 6,
    phase,
    isFullMoon,
    daysToFull,
  };
}

function DayMoonSvg({ phase, active }) {
  const r = 16;
  const cx = 22;
  const cy = 22;
  const angle = phase * Math.PI * 2;
  const illum = (1 + Math.cos(angle)) / 2;
  const rx = Math.abs(Math.cos(angle)) * r;
  const isWaning = phase > 0 && phase < 0.5;

  let litPath = '';
  if (illum >= 0.95) {
    litPath = 'FULL';
  } else if (illum <= 0.05) {
    litPath = 'NEW';
  } else if (isWaning) {
    const sweepInner = phase < 0.25 ? 0 : 1;
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;
  } else {
    const sweepInner = phase > 0.75 ? 1 : 0;
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;
  }

  const litFill = active ? '#ffe226' : '#f1f5ff';
  const darkFill = active ? '#0d1a4f' : '#262d47';

  return (
    <svg className={`p3r-day-moon-svg${active ? ' is-active' : ''}`} viewBox="0 0 44 44" aria-hidden="true">
      {active && <circle cx={cx} cy={cy} r={r + 4.2} fill="none" stroke="#ffffff" strokeWidth="2.8" />}
      <circle cx={cx} cy={cy} r={r} fill={darkFill} stroke={active ? '#0d1a4f' : 'rgba(255,255,255,0.22)'} strokeWidth="1.2" />
      {litPath === 'FULL' && <circle cx={cx} cy={cy} r={r} fill={litFill} />}
      {litPath !== 'FULL' && litPath !== 'NEW' && <path d={litPath} fill={litFill} />}
    </svg>
  );
}

/**
 * Authentic Persona 3 Reload Live Day Transition (0:00-0:06 exact choreography, pure GPU):
 *  - 'enter'   (0..1280ms): Solid cobalt blue flash -> top/bottom dark shutters carve out diagonal sash
 *                           -> white diagonal line shoots bottom-left to top-right -> dates & moons cascade in!
 *  - 'advance' (1280..2950ms): Staircase glides down-left 1 step (Yesterday -> Today) -> golden active moon ring,
 *                              concentric cobalt ripples bloom, Full Moon LIMIT rolls down by 1!
 *  - 'retract' (2950..3750ms): Cobalt sash & month glide up-right out -> white hairline retracts down-left
 *                              while dates cascade out in reverse (top-right -> bottom-left) into dark navy!
 *  - 'wipe'    (3750..4280ms): Home mounts underneath -> slanted cobalt-beveled dark curtain wipes right-to-left!
 */
export default function P3DayTransition({ onRevealHome, onDone }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'advance' | 'retract' | 'wipe'
  const timersRef = useRef([]);
  const wipingRef = useRef(false);
  const doneFiredRef = useRef(false);

  const calendar = useMemo(() => {
    const now = new Date();
    const days = [];
    for (let offset = -4; offset <= 4; offset += 1) {
      days.push(computeDayEntry(now, offset));
    }
    return {
      year: now.getFullYear(),
      monthNum: now.getMonth() + 1,
      monthName: MONTH_NAMES[now.getMonth()],
      days,
      yesterday: days[3],
      today: days[4],
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerWipeExit = () => {
    if (wipingRef.current) return;
    wipingRef.current = true;
    clearTimers();
    stopDayChangeSfx(240);
    setPhase('wipe');
    onRevealHome?.();
    const tDone = window.setTimeout(() => {
      if (!doneFiredRef.current) {
        doneFiredRef.current = true;
        onDone?.();
      }
    }, 520);
    timersRef.current.push(tDone);
  };

  useEffect(() => {
    playDayChangeSfx();

    // 1. Advance Yesterday -> Today cleanly after sequential bottom-left -> top-right cascade finishes
    const tAdvance = window.setTimeout(() => {
      if (!wipingRef.current) setPhase('advance');
    }, 1280);

    // 2. Retract cobalt sash upward-right & cascade dates out in reverse (top-right -> bottom-left)
    const tRetract = window.setTimeout(() => {
      if (!wipingRef.current) setPhase('retract');
    }, 2950);

    // 3. Reveal Home underneath & sweep slanted cobalt-beveled curtain right-to-left!
    const tWipe = window.setTimeout(triggerWipeExit, 3760);

    timersRef.current.push(tAdvance, tRetract, tWipe);

    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        triggerWipeExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimers();
      stopDayChangeSfx(0);
    };
  }, []);

  const isAdvanced = phase !== 'enter';
  const activeOffset = isAdvanced ? 0 : -1;
  const activeLimit = isAdvanced ? calendar.today.daysToFull : calendar.yesterday.daysToFull;
  const totalDays = calendar.days.length;

  return (
    <div
      className={`p3r-day-root p3r-day-root--${phase}`}
      onClick={triggerWipeExit}
      role="presentation"
      aria-label={`Day transition to ${calendar.monthName} ${calendar.today.dayNum}`}
    >
      {/* Slanted Cobalt-Beveled Curtain Frame that sweeps Right-to-Left in 'wipe' phase */}
      <div className="p3r-day-wipe-frame">
        <div className="p3r-day-backdrop">
          {/* Initial solid Persona cobalt flash that parts as the top & bottom dark shutters carve the sash */}
          <div className="p3r-day-cobalt-flash" aria-hidden="true" />

          {/* Giant Right-Side Full Moon Countdown & Concentric Radar Arcs */}
          <div className="p3r-day-limit-bg" aria-hidden="true">
            <svg className="p3r-day-radar-svg" viewBox="0 0 420 420">
              <circle cx="210" cy="210" r="196" fill="none" stroke="rgba(116, 168, 255, 0.11)" strokeWidth="2" />
              <circle cx="210" cy="210" r="154" fill="none" stroke="rgba(116, 168, 255, 0.15)" strokeWidth="2" />
              <circle cx="210" cy="210" r="112" fill="none" stroke="rgba(116, 168, 255, 0.19)" strokeWidth="1.5" />
            </svg>
            <div key={activeLimit} className="p3r-day-limit-val">
              <span className="p3r-day-limit-tag">LIMIT</span>
              <strong>{activeLimit === 0 ? 'FULL' : activeLimit}</strong>
            </div>
          </div>

          {/* Diagonal Cobalt Blue Month Sash (carved from solid cobalt -> glides up-right out in 'retract') */}
          <div className="p3r-day-sash">
            <div className="p3r-day-ripples" aria-hidden="true">
              <span className="p3r-day-ripple p3r-day-ripple--1" />
              <span className="p3r-day-ripple p3r-day-ripple--2" />
              <span className="p3r-day-ripple p3r-day-ripple--3" />
            </div>

            <div className="p3r-day-month-block">
              <div className="p3r-day-month-meta">
                <span className="p3r-day-year">{calendar.year}</span>
                <span className="p3r-day-month-name">{calendar.monthName}</span>
              </div>
              <div className="p3r-day-month-num">{calendar.monthNum}</div>
            </div>
          </div>

          {/* Diagonal White Hairline & Sequentially Cascading Calendar Staircase */}
          <div className="p3r-day-rail-anchor">
            <div className="p3r-day-hairline" aria-hidden="true" />
            <div className={`p3r-day-track${isAdvanced ? ' is-advanced' : ''}`}>
              {calendar.days.map((d, i) => {
                const isFocused = d.offset === activeOffset;
                const isPast = d.offset < activeOffset;
                // Enter stagger: bottom-left (i=0) -> top-right (i=8)
                const enterDelayMs = 280 + i * 52;
                // Exit stagger: reverse top-right (i=8) -> bottom-left (i=0)
                const exitDelayMs = 110 + (totalDays - 1 - i) * 46;
                return (
                  <div
                    key={d.key}
                    className={`p3r-day-node${isFocused ? ' is-focused' : ''}${isPast ? ' is-past' : ''}`}
                    style={{
                      '--day-idx': d.offset,
                      '--enter-delay': `${enterDelayMs}ms`,
                      '--exit-delay': `${exitDelayMs}ms`,
                    }}
                  >
                    <div className="p3r-day-node-anim">
                      <div className="p3r-day-label">
                        <span className="p3r-day-num">{d.dayNum}</span>
                        <span className={`p3r-day-dow${d.isWeekend ? ' is-weekend' : ''}`}>
                          {d.dowLabel}
                        </span>
                      </div>
                      <div className="p3r-day-moon-wrap">
                        <DayMoonSvg phase={d.phase} active={isFocused} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Iconic Persona 3 Reload Electric-Cobalt Slanted Bevel Stripe along the Exit Cut Edge! */}
        <div className="p3r-day-exit-bevel" aria-hidden="true" />
      </div>
    </div>
  );
}
