import { useEffect, useRef } from 'react';
import { assetUrl } from '../utils/asset';

const CUTIN_VIDEO = assetUrl('/media/p3r-github-cutin.mp4');

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Hardware-accelerated green-screen chroma-key + spill suppression for #007f00 outer key
const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;

void main() {
  vec4 c = texture2D(u_tex, v_uv);
  float rbMax = max(c.r, c.b);
  float gExcess = c.g - rbMax;

  // Outer green screen (#007f00) has gExcess ~0.48; Makoto's cyan/blue/white/skin stays < 0.05
  float alpha = 1.0 - smoothstep(0.07, 0.22, gExcess);

  // Suppress any residual green spill along anti-aliased jagged ink edges
  float despilledG = min(c.g, rbMax + 0.04);
  vec3 rgb = mix(vec3(c.r, despilledG, c.b), c.rgb, alpha);

  gl_FragColor = vec4(rgb * alpha, alpha);
}
`;

function initWebGL(canvas) {
  const gl =
    canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }) ||
    canvas.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(prog, 'a_pos');
  gl.useProgram(prog);
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  gl.clearColor(0, 0, 0, 0);
  return { gl, tex, canvas };
}

// Keep export compatible with HomeMenu.jsx
export function preloadCriticalCutIn() {
  // Handled natively by the mounted preloaded <video> element below
}

/**
 * Authentic Smooth 60fps Persona Critical Cut-In Video Overlay.
 * Plays p3r-github-cutin.mp4 (jdpRhmpBAIE hand-animated jagged slash + animated Makoto Yuki P3R eyes)
 * keyed to true alpha transparency in real time via WebGL chroma-key shader.
 */
export default function P3CriticalCutIn({ active, label = 'GITHUB · LICHTTTT211', onComplete }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const glStateRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) return undefined;

    const vid = videoRef.current;
    const canvas = canvasRef.current;
    if (!vid || !canvas) return undefined;

    let finished = false;
    let rafId = 0;
    let rvfcId = 0;
    let lastTime = -1;

    // Temporarily pause underlying full-HD backdrop video so hardware decoder dedicates 100% to cut-in
    const bgVideos = Array.from(document.querySelectorAll('.p3r-bg-video'));
    const pausedBg = [];
    bgVideos.forEach((bv) => {
      if (!bv.paused) {
        bv.pause();
        pausedBg.push(bv);
      }
    });

    const resumeBg = () => {
      pausedBg.forEach((bv) => bv.play().catch(() => {}));
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(rafId);
      if (rvfcId && typeof vid.cancelVideoFrameCallback === 'function') {
        vid.cancelVideoFrameCallback(rvfcId);
      }
      onCompleteRef.current?.();
    };

    // Crisp 720p internal canvas matches 720p60 source 1:1 (zero redundant upscaling or GPU stall)
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    const targetW = isCoarse ? 960 : 1280;
    const targetH = isCoarse ? 540 : 720;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    if (!glStateRef.current || glStateRef.current.canvas !== canvas) {
      glStateRef.current = initWebGL(canvas);
    }
    const glState = glStateRef.current;
    const ctx2d = !glState ? canvas.getContext('2d', { willReadFrequently: true }) : null;

    const uploadFrame = () => {
      if (finished || vid.readyState < 2) return;
      if (vid.currentTime === lastTime) return;
      lastTime = vid.currentTime;

      if (glState) {
        const { gl, tex } = glState;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (ctx2d) {
        ctx2d.drawImage(vid, 0, 0, canvas.width, canvas.height);
        const img = ctx2d.getImageData(0, 0, canvas.width, canvas.height);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const rb = d[i] > d[i + 2] ? d[i] : d[i + 2];
          const gEx = d[i + 1] - rb;
          if (gEx > 48) {
            d[i + 3] = 0;
          } else if (gEx > 18) {
            d[i + 3] = Math.round(((48 - gEx) / 30) * 255);
            if (d[i + 1] > rb + 10) d[i + 1] = rb + 10;
          }
        }
        ctx2d.putImageData(img, 0, 0);
      }
    };

    const scheduleNext = () => {
      if (finished || vid.ended) return;
      if (typeof vid.requestVideoFrameCallback === 'function') {
        rvfcId = vid.requestVideoFrameCallback(() => {
          uploadFrame();
          scheduleNext();
        });
      } else {
        rafId = requestAnimationFrame(() => {
          uploadFrame();
          scheduleNext();
        });
      }
    };

    const onEnded = () => finish();
    const safetyTimer = window.setTimeout(finish, 1280);

    vid.addEventListener('ended', onEnded, { once: true });
    vid.currentTime = 0;
    vid.muted = true;
    vid.playsInline = true;
    vid.play().catch(() => {
      window.setTimeout(finish, 260);
    });

    scheduleNext();

    return () => {
      finished = true;
      cancelAnimationFrame(rafId);
      if (rvfcId && typeof vid.cancelVideoFrameCallback === 'function') {
        vid.cancelVideoFrameCallback(rvfcId);
      }
      window.clearTimeout(safetyTimer);
      vid.removeEventListener('ended', onEnded);
      vid.pause();
      resumeBg();
    };
  }, [active]);

  return (
    <>
      {/* Preloaded silent 1080p60 cut-in video (710 KB) ready at frame 0 for 0ms latency */}
      <video
        ref={videoRef}
        src={CUTIN_VIDEO}
        muted
        playsInline
        preload="auto"
        className="p3r-cutin-src-video"
        aria-hidden="true"
      />

      {active && (
        <div
          className="p3r-cutin-overlay"
          role="status"
          aria-live="polite"
          aria-label={`Opening ${label}`}
        >
          <div className="p3r-cutin-backdrop" />
          <canvas ref={canvasRef} className="p3r-cutin-canvas" aria-hidden="true" />
          <div className="p3r-cutin-banner">
            <span className="p3r-cutin-tag">CRITICAL</span>
            <span className="p3r-cutin-dest">{label}</span>
          </div>
          <div className="p3r-cutin-exit-flash" />
        </div>
      )}
    </>
  );
}
