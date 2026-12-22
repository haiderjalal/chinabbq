'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import EmberCanvas from './EmberCanvas';

const orbs = [
  { img: 'beef-noodles', cls: 'orb orb--a', delay: 0 },
  { img: 'lamb-chops', cls: 'orb orb--b', delay: 0.3 },
  { img: 'kung-pao-chicken', cls: 'orb orb--c', delay: 0.6 },
  { img: 'prawn-bbq', cls: 'orb orb--d', delay: 0.9 },
];

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Feeds the pointer position (-0.5..0.5) into CSS so orbs and glow drift with the mouse.
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section ref={ref} className="hero" onPointerMove={onMove}>
      <EmberCanvas />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__flame" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <motion.div className="hero__inner" style={{ y, opacity: fade }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: EASE }}
        >
          Islamabad · Chinese BBQ &amp; noodle house
        </motion.p>

        <h1 className="hero__title" aria-label="China BBQ">
          <span className="hero__word">
            {'CHINA'.split('').map((c, i) => (
              <span className="ltr" key={`a${i}`} aria-hidden="true">
                <motion.span
                  initial={{ y: '110%', rotate: 8 }}
                  animate={{ y: '0%', rotate: 0 }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.07, ease: EASE }}
                >
                  {c}
                </motion.span>
              </span>
            ))}
          </span>
          <span className="hero__word hero__word--accent">
            {'BBQ'.split('').map((c, i) => (
              <span className="ltr" key={`b${i}`} aria-hidden="true">
                <motion.span
                  initial={{ y: '110%', rotate: 8 }}
                  animate={{ y: '0%', rotate: 0 }}
                  transition={{ duration: 1, delay: 0.7 + i * 0.09, ease: EASE }}
                >
                  {c}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          className="hero__zh"
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.25em' }}
          transition={{ delay: 1.1, duration: 1.2, ease: EASE }}
        >
          东方红烧烤
        </motion.p>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
        >
          Smoky skewers, slow beef noodles and classic Chinese dishes, served with fire and flavour.
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.9, ease: EASE }}
        >
          <a href="#menu" className="btn btn--solid">
            Explore the menu
          </a>
          <Link href="/ar-menu" className="btn btn--ghost">
            <span className="ar-dot" /> View AR menu
          </Link>
        </motion.div>
      </motion.div>

      <div className="hero__orbs" aria-hidden="true">
        {orbs.map((o) => (
          <motion.div
            key={o.img}
            className={o.cls}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, y: [0, -16, 0] }}
            transition={{
              opacity: { duration: 1, delay: 1 + o.delay },
              scale: { duration: 1.2, delay: 1 + o.delay, ease: EASE },
              y: { duration: 6 + o.delay * 3, repeat: Infinity, ease: 'easeInOut', delay: o.delay },
            }}
          >
            <img src={`/menu/${o.img}.jpg`} alt="" />
          </motion.div>
        ))}
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
