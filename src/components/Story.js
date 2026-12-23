'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Reveal from './Reveal';
import EmberCanvas from './EmberCanvas';
import SplitWords from './SplitWords';

const pills = ['Skewers straight off the grill', 'Slow-simmered beef noodles', 'Wok-fired classics', 'Cold plates & sides'];

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // The logo turns as you scroll past it, and its glow drifts the other way.
  const turn = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const glow = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-smoke-950 py-24 text-white">
      <EmberCanvas />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal from="scale">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <motion.div className="absolute -inset-10 rounded-full bg-ember-600/25 blur-3xl" style={{ y: glow }} aria-hidden="true" />
            <motion.div className="relative h-full w-full" style={{ rotate: turn }}>
              <img
                src="/logo/china-bbq-logo.png"
                alt="China BBQ logo"
                className="h-full w-full animate-[spin_60s_linear_infinite] object-contain drop-shadow-2xl"
              />
            </motion.div>
          </div>
        </Reveal>

        <div>
          <Reveal from="left">
            <p className="eyebrow text-ember-400">Our story</p>
          </Reveal>
          <SplitWords
            as="h2"
            text="Fire, flavour and the taste of China in Islamabad"
            accent={['China', 'Islamabad']}
            className="section-heading mt-3 text-white"
          />
          <Reveal from="blur" delay={0.2}>
            <p className="mt-6 text-lg leading-[1.6] text-smoke-200">
              From sizzling skewers off the grill to a warming bowl of beef noodles, China BBQ brings bold, smoky Chinese
              street-BBQ and home cooking to your table. One kitchen, two menus, and something for every craving.
            </p>
          </Reveal>
          <motion.ul
            className="mt-8 flex flex-wrap gap-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
          >
            {pills.map((p) => (
              <motion.li
                key={p}
                variants={{ hidden: { opacity: 0, y: 18, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                whileHover={{ y: -3, borderColor: 'rgba(232,138,56,0.9)' }}
                className="cursor-default rounded-full border border-ember-400/40 bg-white/5 px-4 py-2 text-sm text-smoke-100"
              >
                {p}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
