'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

// Thin ember bar across the top that fills as the visitor scrolls.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-ember-700 via-ember-500 to-ember-300"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
