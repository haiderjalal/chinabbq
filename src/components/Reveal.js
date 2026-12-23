'use client';

import { motion } from 'framer-motion';

const from = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: -60 },
  right: { x: 60 },
  scale: { scale: 0.9 },
  blur: { y: 16, filter: 'blur(10px)' },
};

// Fades an element in as it scrolls into view. `from` sets the direction it comes from.
export default function Reveal({ children, delay = 0, from: dir = 'up', className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...from[dir] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
