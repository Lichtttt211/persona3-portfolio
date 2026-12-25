/* Original 36-vertex pixel-space organic water-blot keyframe builder
   - Precomputes unit polar vectors & harmonic angles once at module load
   - Generates fixed-vertex-count `px` polygon keyframes for Web Animations API (WAAPI),
     enabling Chromium's Compositor-Thread `CompositeClipPathAnimation` (0 rAF, 0 main-thread JS/frame)
   - Pixel-space radii keep smooth, lush organic silhouettes on both 16:9 PC and portrait mobile */

const VERTEX_COUNT = 36;
const TAU = Math.PI * 2;

const UNIT_X = new Float32Array(VERTEX_COUNT);
const UNIT_Y = new Float32Array(VERTEX_COUNT);
const HARM_2 = new Float32Array(VERTEX_COUNT);
const HARM_3 = new Float32Array(VERTEX_COUNT);
const HARM_5 = new Float32Array(VERTEX_COUNT);

for (let i = 0; i < VERTEX_COUNT; i += 1) {
  const theta = (i / VERTEX_COUNT) * TAU;
  UNIT_X[i] = Math.cos(theta);
  UNIT_Y[i] = Math.sin(theta);
  HARM_2[i] = theta * 2;
  HARM_3[i] = theta * 3;
  HARM_5[i] = theta * 5;
}

export function computeCoverRadius(cx, cy, width, height) {
  const dx = Math.max(cx, width - cx);
  const dy = Math.max(cy, height - cy);
  return Math.hypot(dx, dy) * 1.25;
}

export function buildWaterBlobPolygon(cx, cy, radius, seedPhase, drift) {
  const p3 = seedPhase + drift;
  const p2 = -seedPhase * 1.65 - drift * 0.92;
  const p5 = drift * 1.85 + seedPhase * 0.45;

  let out = 'polygon(';
  for (let i = 0; i < VERTEX_COUNT; i += 1) {
    const ripple =
      1 +
      0.105 * Math.sin(HARM_3[i] + p3) +
      0.068 * Math.sin(HARM_2[i] + p2) +
      0.026 * Math.sin(HARM_5[i] + p5);
    const r = radius * ripple;
    const px = (cx + UNIT_X[i] * r).toFixed(1);
    const py = (cy + UNIT_Y[i] * r).toFixed(1);
    out += i === 0 ? `${px}px ${py}px` : `,${px}px ${py}px`;
  }
  return `${out})`;
}

/**
 * Builds 6 fixed-vertex-count WAAPI keyframes (offset 0 -> 1) with accelerating radius
 * and progressive liquid wave drift so the browser compositor runs the portal off-main-thread.
 */
const PORTAL_OFFSETS = [0, 0.14, 0.34, 0.58, 0.82, 1];

export function buildWaterPortalKeyframes(cx, cy, maxRadius, seedPhase) {
  return PORTAL_OFFSETS.map((offset) => {
    const r = offset === 0 ? 0.4 : maxRadius * Math.pow(offset, 1.72);
    const drift = 2.0 + offset * 1.45;
    return {
      offset,
      clipPath: buildWaterBlobPolygon(cx, cy, r, seedPhase, drift),
    };
  });
}
