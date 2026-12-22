'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import EmberCanvas from './EmberCanvas';
import { site } from '../data/site';

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-smoke-950 text-white">
      <img
        src="/gallery/fried-beef-noodles-2.jpg"
        alt=""
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-smoke-950/90 via-smoke-950/70 to-smoke-950/30" />
      <EmberCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-6">
        <motion.p
          className="eyebrow text-ember-400"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          Islamabad · Chinese BBQ &amp; noodle house
        </motion.p>

        <motion.h1
          className="mt-5 font-display text-6xl leading-[1.05] tracking-wide sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          China <span className="text-ember-500">BBQ</span>
        </motion.h1>

        <motion.p
          className="mt-3 text-lg tracking-[0.3em] text-ember-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          东方红烧烤
        </motion.p>

        <motion.p
          className="mt-6 max-w-xl text-lg leading-[1.6] text-smoke-200"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease: EASE }}
        >
          {site.tagline}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
        >
          <a href="#menu" className="btn-primary">
            Explore the menu
          </a>
          <Link
            href="/ar-menu"
            className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-white px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-smoke-900 active:scale-95"
          >
            View AR menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
