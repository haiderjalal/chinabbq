'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import Picture from './Picture';
import SplitWords from './SplitWords';
import Parallax from './Parallax';

const steps = [
  'Open the AR menu on an Android phone in Chrome.',
  'Tap a dish, then tap "View on my table".',
  'Slowly move your phone until the table is detected.',
  'Tap to place the dish. Tap again to move it.',
];

export default function ArTeaser() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <Parallax offset={60}>
          <Reveal from="scale">
            <div className="relative mx-auto w-full max-w-xs rounded-[2.5rem] border-[10px] border-smoke-900 bg-smoke-950 p-3 shadow-2xl">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.8rem] bg-gradient-to-b from-smoke-800 to-smoke-950">
                <motion.div
                  className="absolute left-1/2 top-[38%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[6px] border-smoke-100 shadow-2xl"
                  animate={{ y: [0, -10, 0], rotate: [0, 3, 0, -3, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Picture src="/menu/fried-beef-noodles.jpg" alt="" sizes="260px" />
                </motion.div>
                <motion.div
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-400/40 bg-smoke-950/80 px-4 py-1.5 text-xs text-emerald-300"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  Table detected
                </motion.div>
              </div>
            </div>
          </Reveal>
        </Parallax>

        <div>
          <Reveal from="left">
            <p className="eyebrow">New · AR menu</p>
          </Reveal>
          <SplitWords text="See your food before it arrives" accent={['before']} className="section-heading mt-3" />
          <Reveal from="blur" delay={0.1}>
            <p className="mt-6 text-lg leading-[1.6] text-smoke-600">
              Guests can preview dishes at true scale on their own table. Each dish is modelled at true size from the restaurant&apos;s
              own photos, so it looks the way it is served.
            </p>
          </Reveal>
          <motion.ol
            className="mt-8 space-y-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            {steps.map((s, i) => (
              <motion.li
                key={s}
                variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}
                className="flex gap-4 border-b border-smoke-200 pb-3 text-smoke-900"
              >
                <span className="font-display text-2xl leading-none text-ember-600">{String(i + 1).padStart(2, '0')}</span>
                <span>{s}</span>
              </motion.li>
            ))}
          </motion.ol>
          <Reveal from="up" delay={0.3}>
            <Link href="/ar-menu" className="btn-primary mt-8">
              View AR menu
            </Link>
            <p className="mt-4 text-xs text-smoke-600">Works on Android Chrome. Other browsers get the 3D preview.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
