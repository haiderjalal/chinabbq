'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import EmberCanvas from './EmberCanvas';
import Picture from './Picture';
import Parallax from './Parallax';
import { site } from '../data/site';

const EASE = [0.16, 1, 0.3, 1];

// Each line of the hero rises in on its own, so the first screen feels alive.
const line = (delay, y = 16) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden bg-smoke-950 text-white">
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Picture
          src="/gallery/fried-beef-noodles-2.jpg"
          alt=""
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full bg-smoke-950"
          imgClassName="scale-110"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-smoke-950/95 via-smoke-950/75 to-smoke-950/30" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-smoke-950 to-transparent" />
      <EmberCanvas />

      {/* Floating dish photos on wide screens, each moving at its own depth */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <Parallax offset={90} className="absolute right-[10%] top-[16%] h-64 w-64 rounded-full border border-ember-400/40 shadow-2xl">
          <motion.div className="h-full w-full animate-floaty overflow-hidden rounded-full">
            <Picture src="/menu/lamb-chops.jpg" alt="" sizes="256px" className="h-full w-full bg-smoke-800" />
          </motion.div>
        </Parallax>
        <Parallax offset={-60} className="absolute right-[32%] top-[56%] h-44 w-44 rounded-full border border-ember-400/30 shadow-2xl">
          <motion.div className="h-full w-full animate-floaty overflow-hidden rounded-full" style={{ animationDelay: '-2s' }}>
            <Picture src="/menu/kung-pao-chicken.jpg" alt="" sizes="176px" className="h-full w-full bg-smoke-800" />
          </motion.div>
        </Parallax>
        <Parallax offset={120} className="absolute right-[6%] bottom-[10%] h-52 w-52 rounded-full border border-ember-400/30 shadow-2xl">
          <motion.div className="h-full w-full animate-floaty overflow-hidden rounded-full" style={{ animationDelay: '-4s' }}>
            <Picture src="/menu/prawn-bbq.jpg" alt="" sizes="208px" className="h-full w-full bg-smoke-800" />
          </motion.div>
        </Parallax>
      </div>

      <motion.div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-6" style={{ y: textY, opacity: fade }}>
        <motion.p className="eyebrow text-ember-400" {...line(0.15)}>
          Islamabad · Chinese BBQ &amp; noodle house
        </motion.p>

        <motion.h1
          className="mt-5 font-display text-6xl leading-[1.05] tracking-wide sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
        >
          China <motion.span className="inline-block text-ember-500" animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}>BBQ</motion.span>
        </motion.h1>

        <motion.p className="mt-3 text-lg tracking-[0.3em] text-ember-400" initial={{ opacity: 0, letterSpacing: '0.7em' }} animate={{ opacity: 1, letterSpacing: '0.3em' }} transition={{ delay: 0.9, duration: 1.4, ease: EASE }}>
          东方红烧烤
        </motion.p>

        <motion.p className="mt-6 max-w-xl text-lg leading-[1.6] text-smoke-200" {...line(1.05)}>
          {site.tagline}
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap gap-4" {...line(1.25)}>
          <a href="#menu" className="btn-primary">
            Explore the menu
          </a>
          <Link
            href="/ar-menu"
            className="group inline-flex items-center justify-center gap-2 rounded-sm border-2 border-white px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-smoke-900 active:scale-95"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            View AR menu
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-smoke-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        aria-hidden="true"
      >
        Scroll
        <motion.span className="block h-10 w-px bg-gradient-to-b from-ember-400 to-transparent" animate={{ scaleY: [0, 1, 0], originY: 0 }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.div>
    </section>
  );
}
