import { useEffect, useState } from 'react';

const SYNODIC_DAYS = 29.53058867;
const FULL_MOON_EPOCH_MS = Date.UTC(2026, 11, 24, 1, 28, 0);
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getTimeSlot(hour) {
  if (hour === 0) return { label: 'Dark Hour', darkHour: true };
  if (hour < 5) return { label: 'Late Night', darkHour: false };
  if (hour < 11) return { label: 'Morning', darkHour: false };
  if (hour < 15) return { label: 'Afternoon', darkHour: false };
  if (hour < 18) return { label: 'After School', darkHour: false };
  return { label: 'Evening', darkHour: false };
}

function computeClockState(now) {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const dow = now.getDay();
  const isWeekend = dow === 0 || dow === 6;
  const slot = getTimeSlot(now.getHours());

  // Lunar phase: 0 = Full Moon, 0.5 = New Moon, approaching 1 = next Full Moon
  const elapsedDays = (now.getTime() - FULL_MOON_EPOCH_MS) / 86400000;
  const phase = ((elapsedDays % SYNODIC_DAYS) + SYNODIC_DAYS) % SYNODIC_DAYS / SYNODIC_DAYS;
  const daysLeftRaw = (1 - phase) * SYNODIC_DAYS;
  const isFullMoon = phase < 0.025 || phase > 0.975;
  const daysToFull = isFullMoon ? 0 : Math.max(1, Math.min(29, Math.round(daysLeftRaw)));

  return {
    dateStr: `${month}/${day}`,
    dayShort: DAY_SHORT[dow],
    dow,
    watermark: isWeekend ? 'WEEKEND' : 'WEEKDAY',
    slotLabel: slot.label,
    isDarkHour: slot.darkHour,
    phase,
    isFullMoon,
    daysToFull,
  };
}

/**
 * Renders an accurate astronomical moon phase SVG icon matching P3R's glowing golden moon disc.
 * phase = 0 -> Full Moon (100% lit), 0.25 -> Last Quarter, 0.5 -> New Moon, 0.75 -> First Quarter
 */
function MoonPhaseIcon({ phase, isFullMoon, isDarkHour }) {
  const r = 17;
  const cx = 20;
  const cy = 20;

  // Compute lit path for non-full / non-new phases
  const angle = phase * Math.PI * 2; // 0 = full, pi = new
  const illum = (1 + Math.cos(angle)) / 2; // 1 at full, 0 at new
  const rx = Math.abs(Math.cos(angle)) * r;
  const isWaning = phase > 0 && phase < 0.5;

  // Sweep direction for the semi-ellipse terminator
  let litPath = '';
  if (illum >= 0.96) {
    litPath = 'FULL';
  } else if (illum <= 0.04) {
    litPath = 'NEW';
  } else if (isWaning) {
    // Left half lit (waning from full toward new): gibbous (phase<0.25) bulges right (sweep=0)
    const sweepInner = phase < 0.25 ? 0 : 1;
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;
  } else {
    // Right half lit (waxing from new toward full): gibbous (phase>0.75) bulges left (sweep=1)
    const sweepInner = phase > 0.75 ? 1 : 0;
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;
  }

  const litFill = isDarkHour ? '#3dff9c' : '#ffe600';

  return (
    <svg
      className={`p3r-date-moon-svg${isFullMoon ? ' is-full' : ''}`}
      viewBox="0 0 40 40"
      width="42"
      height="42"
      aria-hidden="true"
    >
      {/* Dark ocean base disc */}
      <circle cx={cx} cy={cy} r={r} fill="#0b1548" stroke="#1836c8" strokeWidth="1.5" />
      {/* Lit golden lunar area */}
      {litPath === 'FULL' && <circle cx={cx} cy={cy} r={r} fill={litFill} />}
      {litPath !== 'FULL' && litPath !== 'NEW' && <path d={litPath} fill={litFill} />}
      {/* Crisp Persona 3 Reload inner & outer highlight rings */}
      <circle cx={cx} cy={cy} r={r - 1.2} fill="none" stroke="rgba(16, 42, 168, 0.55)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={r + 1.2} fill="none" stroke={litFill} strokeOpacity="0.65" strokeWidth="1" />
    </svg>
  );
}

export default function P3DateMoonHud({ mounted = true, onReplayDay, locale = 'id' }) {
  const [clock, setClock] = useState(() => computeClockState(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(computeClockState(new Date()));
    }, 60000);
    return () => window.clearInterval(id);
  }, []);

  const dayToneClass =
    clock.dow === 0 ? ' is-sun' : clock.dow === 6 ? ' is-sat' : '';

  return (
    <aside
      className={`p3r-date-hud${mounted ? ' mounted' : ''}${clock.isDarkHour ? ' is-dark-hour' : ''}${onReplayDay ? ' is-clickable' : ''}`}
      aria-label={`Date ${clock.dateStr} ${clock.dayShort}, ${clock.slotLabel}`}
      role={onReplayDay ? 'button' : undefined}
      tabIndex={onReplayDay ? 0 : undefined}
      title={
        onReplayDay
          ? locale === 'id'
            ? 'Klik untuk putar ulang transisi pergantian hari'
            : 'Click to replay Day Transition'
          : undefined
      }
      onClick={onReplayDay}
      onKeyDown={
        onReplayDay
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onReplayDay();
              }
            }
          : undefined
      }
    >
      {/* Giant condensed WEEKDAY / WEEKEND watermark sitting behind the ocean waves */}
      <span className="p3r-date-watermark" aria-hidden="true">
        {clock.watermark}
      </span>

      {/* Pure-GPU 2-Layer Flowing Blue Ocean Wave Backdrop (0 JS RAF overhead) */}
      <div className="p3r-date-wave-box" aria-hidden="true">
        <svg className="p3r-date-wave p3r-date-wave--back" viewBox="0 0 480 56" preserveAspectRatio="none">
          <path
            d="M0 24 Q 60 6, 120 22 T 240 24 T 360 22 T 480 24 L 480 56 L 0 56 Z"
            fill="rgba(34, 152, 255, 0.56)"
          />
        </svg>
        <svg className="p3r-date-wave p3r-date-wave--front" viewBox="0 0 480 56" preserveAspectRatio="none">
          <path
            d="M0 28 Q 60 12, 120 28 T 240 28 T 360 28 T 480 28 L 480 56 L 0 56 Z"
            fill="rgba(0, 60, 245, 0.78)"
          />
        </svg>
      </div>

      {/* Foreground Crisp Persona 3 Reload Date + Inverted Triangle Day + Time Slot + Moon Countdown */}
      <div className="p3r-date-content">
        <div className="p3r-date-left">
          <div className="p3r-date-top-row">
            <span className="p3r-date-num">{clock.dateStr}</span>
            <span className={`p3r-date-day-tri${dayToneClass}`}>
              <span>{clock.dayShort}</span>
            </span>
          </div>
          <div className="p3r-date-slot">{clock.slotLabel}</div>
        </div>

        <div className="p3r-date-right">
          <div className="p3r-date-limit">
            <span className="p3r-date-limit-lbl">
              {clock.isFullMoon ? 'NEXT' : 'LIMIT'}
            </span>
            <span className="p3r-date-limit-num">
              {clock.isFullMoon ? 'FULL' : clock.daysToFull}
            </span>
          </div>
          <MoonPhaseIcon
            phase={clock.phase}
            isFullMoon={clock.isFullMoon}
            isDarkHour={clock.isDarkHour}
          />
        </div>
      </div>
    </aside>
  );
}
