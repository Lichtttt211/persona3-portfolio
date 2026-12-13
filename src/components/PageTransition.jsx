import { motion } from 'framer-motion';

const DEFAULT_BLOCKS = [
  { color: '#041242', delay: 0 },
  { color: '#0055ff', delay: 0.035 },
  { color: '#48ecff', delay: 0.07 },
  { color: '#ffffff', delay: 0.095 },
];

function DefaultTransition() {
  return DEFAULT_BLOCKS.map((b, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        inset: '-8% -12%',
        background: b.color,
        zIndex: 999 - i,
        originX: 0,
        pointerEvents: 'none',
        willChange: 'transform',
      }}
      initial={{ scaleX: 1, skewX: -12 }}
      animate={{ scaleX: 0, skewX: -12 }}
      transition={{ duration: 0.34, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
    />
  ));
}

function DiagonalTransition() {
  const panels = [
    { color: '#041242', top: '-18%', left: '-22%', width: '128%', height: '38%', delay: 0 },
    { color: '#00d4ff', top: '16%', left: '-18%', width: '124%', height: '24%', delay: 0.03 },
    { color: '#ffffff', top: '38%', left: '-20%', width: '126%', height: '32%', delay: 0.06 },
    { color: '#ff1f5a', top: '68%', left: '-16%', width: '118%', height: '6%', delay: 0.085 },
  ];
  return panels.map((p, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        top: p.top,
        left: p.left,
        width: p.width,
        height: p.height,
        background: p.color,
        zIndex: 999 - i,
        transformOrigin: 'left center',
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
      initial={{ x: '-35%', rotate: -12, skewX: -16, opacity: 1 }}
      animate={{ x: ['0%', '108%'], rotate: -12, skewX: -16, opacity: [1, 1, 0] }}
      transition={{ duration: 0.38, delay: p.delay, times: [0, 0.52, 1], ease: [0.22, 1, 0.36, 1] }}
    />
  ));
}

function VerticalStripesTransition() {
  const stripes = [
    { color: '#041242', left: '54%', width: '34%', delay: 0 },
    { color: '#00e5ff', left: '72%', width: '18%', delay: 0.035 },
    { color: '#ffffff', left: '84%', width: '12%', delay: 0.065 },
    { color: '#ff1f5a', left: '92%', width: '6%', delay: 0.09 },
  ];
  return stripes.map((s, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        top: '-10%',
        left: s.left,
        width: s.width,
        height: '120%',
        background: s.color,
        zIndex: 999 - i,
        transformOrigin: 'top',
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
      initial={{ y: '-65%', skewX: -14, opacity: 1 }}
      animate={{ y: ['0%', '112%'], skewX: -14, opacity: [1, 1, 0] }}
      transition={{ duration: 0.38, delay: s.delay, times: [0, 0.48, 1], ease: [0.22, 1, 0.36, 1] }}
    />
  ));
}

function HorizontalCardsTransition() {
  const cards = [
    { top: '6%', color: '#041242', height: '20%', delay: 0 },
    { top: '26%', color: '#48ecff', height: '16%', delay: 0.03 },
    { top: '42%', color: '#ffffff', height: '22%', delay: 0.06 },
    { top: '64%', color: '#ff1f5a', height: '12%', delay: 0.09 },
  ];
  return cards.map((c, i) => (
    <motion.div
      key={i}
      style={{
        position: 'fixed',
        left: '-10%',
        top: c.top,
        width: '108%',
        height: c.height,
        background: c.color,
        zIndex: 999 - i,
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
      initial={{ x: '-45%', skewX: -14, opacity: 1 }}
      animate={{ x: ['0%', '115%'], skewX: -14, opacity: [1, 1, 0] }}
      transition={{ duration: 0.38, delay: c.delay, times: [0, 0.48, 1], ease: [0.22, 1, 0.36, 1] }}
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
