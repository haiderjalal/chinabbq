'use client';

import { motion } from 'framer-motion';
import { combos, drinks } from '../data/menu';
import Reveal from './Reveal';
import SplitWords from './SplitWords';
import TiltCard from './TiltCard';

const list = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const row = { hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function Drinks() {
  return (
    <section id="drinks" className="bg-smoke-50 py-24">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal from="left">
            <p className="eyebrow">Drinks &amp; tea</p>
          </Reveal>
          <SplitWords text="Cool down, sip slow" accent={['slow']} className="section-heading mt-3" />
          <motion.ul
            className="mt-10 divide-y divide-smoke-200 rounded-sm border border-smoke-200 bg-white"
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {drinks.map((d) => (
              <motion.li key={d.name} variants={row} className="flex items-baseline gap-3 px-5 py-4 transition-colors hover:bg-smoke-50">
                <span className="text-smoke-900">
                  {d.name}
                  <span className="ml-2 font-zh text-xs text-smoke-600">{d.zh}</span>
                </span>
                <span className="flex-1 translate-y-[-4px] border-b border-dotted border-smoke-300" aria-hidden="true" />
                <b className="whitespace-nowrap font-display text-lg tracking-wide text-ember-600">Rs {d.price}</b>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <div className="space-y-6">
          <Reveal from="right">
            <p className="eyebrow">Value combos</p>
          </Reveal>
          {combos.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.12} from="right">
              <TiltCard>
                <article className="rounded-sm border border-smoke-200 bg-smoke-950 p-7 text-white shadow-xl">
                  <header className="flex items-baseline justify-between">
                    <h3 className="font-display text-3xl tracking-wide">{c.name}</h3>
                    <p className="font-display text-2xl tracking-wide text-ember-400">Rs {c.price}</p>
                  </header>
                  <ul className="mt-4 space-y-2 text-sm text-smoke-200">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span className="text-ember-400">—</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <p className="text-sm text-smoke-600">Extra noodles are free on request. Just let the team know before you order.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
