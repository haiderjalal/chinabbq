'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const KEY = 'cbq-intro-seen';

// Logo intro on the first visit of a session. It never blocks content for more than ~2 seconds.
export default function IntroLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return undefined;
    setShow(true);
    const timer = setTimeout(() => {
      sessionStorage.setItem(KEY, '1');
      setShow(false);
    }, 1900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-smoke-950"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.img
              src="/logo/china-bbq-logo.png"
              alt=""
              className="h-28 w-28"
              initial={{ scale: 0.5, opacity: 0, rotate: -25 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.p
              className="font-display text-3xl tracking-[0.3em] text-white"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              CHINA BBQ
            </motion.p>
            <motion.div
              className="h-px w-44 origin-left bg-ember-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
