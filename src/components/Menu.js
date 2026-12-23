'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { menuTabs } from '../data/menu';
import Reveal from './Reveal';
import SplitWords from './SplitWords';
import MenuCarousel from './MenuCarousel';

const list = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const row = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } } };

export default function Menu() {
  const [tab, setTab] = useState(menuTabs[0].id);
  const [showAll, setShowAll] = useState(false);
  const active = menuTabs.find((t) => t.id === tab);

  return (
    <section id="menu" className="relative overflow-hidden bg-smoke-50 py-24">
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-ember-300/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal from="left">
              <p className="eyebrow">The menu</p>
            </Reveal>
            <SplitWords text="Grill, noodle & wok, all in one place" accent={['Grill', 'wok']} className="section-heading mt-3 max-w-2xl" />
          </div>
          <Reveal from="right" delay={0.2}>
            <p className="max-w-xs text-sm leading-[1.6] text-smoke-600">
              Browse by category, then swipe through the dishes. Tap <span className="font-semibold text-ember-600">AR</span> to place any dish on your table.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div role="tablist" aria-label="Menu categories" className="mt-10 flex flex-wrap gap-2">
            {menuTabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={t.id === tab}
                onClick={() => setTab(t.id)}
                className={`relative rounded-sm px-5 py-2.5 text-sm font-semibold uppercase tracking-widest transition-colors active:scale-95 ${
                  t.id === tab ? 'text-white' : 'border border-smoke-200 bg-white text-smoke-600 hover:border-ember-300 hover:text-smoke-900'
                }`}
              >
                {t.id === tab && (
                  <motion.span
                    layoutId="menu-tab-pill"
                    className="absolute inset-0 rounded-sm bg-ember-600 shadow-md"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              <MenuCarousel key={tab} items={active.items} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16 flex justify-center">
          <button
            onClick={() => setShowAll((s) => !s)}
            aria-expanded={showAll}
            className="group inline-flex items-center gap-3 rounded-sm border-2 border-smoke-900 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-smoke-900 transition-all hover:bg-smoke-900 hover:text-white active:scale-95"
          >
            {showAll ? 'Hide full list' : 'See the full list'}
            <span className={`inline-block transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}>↓</span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              key="full"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                {menuTabs.map((t) => (
                  <motion.div key={t.id} variants={list} initial="hidden" animate="show">
                    <h3 className="mb-4 border-b-2 border-ember-600 pb-2 font-display text-2xl tracking-wide">{t.label}</h3>
                    <ul className="space-y-2">
                      {t.items.map((d) => (
                        <motion.li key={d.id} variants={row} className="flex items-baseline justify-between gap-3 text-sm">
                          <Link href={`/ar-menu?dish=${d.id}`} className="text-smoke-900 transition-colors hover:text-ember-600">
                            {d.name}
                          </Link>
                          <span className="whitespace-nowrap font-display tracking-wide text-ember-600">Rs {d.price}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal delay={0.1}>
          <p className="mt-12 text-center text-sm text-smoke-600">Prices in PKR.</p>
          <p className="mt-3 text-center text-xs text-smoke-500">Some dish photos are AI-generated representative images. Actual dishes may look different.</p>
        </Reveal>
      </div>
    </section>
  );
}
