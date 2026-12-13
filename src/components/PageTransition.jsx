import { motion } from 'framer-motion';

const DEFAULT_BLOCKS = ['#06123d', '#0055ff', '#7ff6ff'];

function DefaultTransition() {
  return DEFAULT_BLOCKS.map((color, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        inset: 0,
        background: color,
        zIndex: 999 - i,
        originX: 0,
        pointerEvents: 'none',
        willChange: 'transform',
      }}
      initial={{ scaleX: 1 }}
      animate={{ scaleX: 0 }}
      transition={{ duration: 0.34, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
    />
  ));
}

function DiagonalTransition() {
  const panels = [
    { color: '#041242', top: '-12%', left: '-18%', width: '96%', delay: 0 },
    { color: '#00e5ff', top: '24%', left: '-12%', width: '82%', delay: 0.04 },
    { color: '#ffffff', top: '58%', left: '-16%', width: '92%', delay: 0.08 },
  ];
  return panels.map((p, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        top: p.top,
        left: p.left,
        width: p.width,
        height: '28%',
        background: p.color,
        zIndex: 999 - i,
        transformOrigin: 'left center',
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
      initial={{ x: -320, rotate: -14, skewX: -14, opacity: 1 }}
      animate={{ x: [0, 80], rotate: -14, skewX: -14, opacity: [1, 0] }}
      transition={{ duration: 0.38, delay: p.delay, times: [0.55, 1], ease: [0.22, 1, 0.36, 1] }}
    />
  ));
}

function VerticalStripesTransition() {
  const stripes = [
    { color: '#041242', left: '66%', width: '30%', delay: 0 },
    { color: '#00e5ff', left: '77%', width: '16%', delay: 0.04 },
    { color: '#c4001a', left: '87%', width: '10%', delay: 0.08 },
  ];
  return stripes.map((s, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        top: '-8%',
        left: s.left,
        width: s.width,
        height: '116%',
        background: s.color,
        zIndex: 999 - i,
        transformOrigin: 'top',
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
      initial={{ y: -560, skewX: -14, opacity: 1 }}
      animate={{ y: [0, 840], skewX: -14, opacity: [1, 0] }}
      transition={{ duration: 0.38, delay: s.delay, times: [0.5, 1], ease: [0.22, 1, 0.36, 1] }}
    />
  ));
}

function HorizontalCardsTransition() {
  const cards = [
    { top: '12%', color: '#0c155a', delay: 0 },
    { top: '30%', color: '#7ff6ff', delay: 0.04 },
    { top: '48%', color: '#ffffff', delay: 0.08 },
    { top: '66%', color: '#c4001a', delay: 0.11 },
  ];
  return cards.map((c, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        left: '-6%',
        top: c.top,
        width: '86%',
        height: '14%',
        background: c.color,
        zIndex: 999 - i,
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
      initial={{ x: -420, skewX: -12, opacity: 1 }}
      animate={{ x: [0, 1400], skewX: -12, opacity: [1, 0] }}
      transition={{ duration: 0.4, delay: c.delay, times: [0.5, 1], ease: [0.22, 1, 0.36, 1] }}
    />
  ));
}

export default function PageTransition({ children, variant = 'default' }) {
  return (
    <div className="p3-page-shell">
      {variant === 'about' && <DiagonalTransition />}
      {(variant === 'resume' || variant === 'works') && <HorizontalCardsTransition />}
      {(variant === 'socials' || variant === 'certs') && <VerticalStripesTransition />}
      {variant === 'default' && <DefaultTransition />}
      {children}
    </div>
  );
}
