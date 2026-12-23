'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { menuTabs } from '../data/menu';
import Reveal from './Reveal';
import Picture from './Picture';
import TiltCard from './TiltCard';
import SplitWords from './SplitWords';

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const card = {
  hidden: { opacity: 0, y: 36, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Menu() {
  const [tab, setTab] = useState(menuTabs[0].id);
  const active = menuTabs.find((t) => t.id === tab);

  return (
    <section id="menu" className="bg-smoke-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal from="left">
          <p className="eyebrow">The menu</p>
        </Reveal>
        <SplitWords text="Grill, noodle & wok, all in one place" accent={['Grill', 'wok']} className="section-heading mt-3" />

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

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            variants={grid}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -14, transition: { duration: 0.2 } }}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {active.items.map((d) => (
              <motion.div key={d.id} variants={card} className="group">
                <DishCard dish={d} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm text-smoke-600">
            Prices in PKR. Tap <span className="font-semibold text-ember-600">AR</span> on any dish to place it on your table.
          </p>
          <p className="mt-3 text-center text-xs text-smoke-500">
            Some dish photos are AI-generated representative images. Actual dishes may look different.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function DishCard({ dish }) {
  return (
    <TiltCard className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-sm border border-smoke-200 bg-white transition-[border-color,box-shadow] duration-300 hover:border-ember-300 hover:shadow-xl">
        <div className="relative aspect-[4/3] overflow-hidden bg-smoke-100">
          <Picture
            src={`/menu/${dish.id}.jpg`}
            alt={dish.name}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <span className="badge absolute left-3 top-3 bg-smoke-950/80 font-zh text-ember-400">{dish.zh}</span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-semibold leading-snug text-smoke-900">{dish.name}</h3>
          <div className="mt-auto flex items-end justify-between pt-4">
            <p className="font-display text-2xl tracking-wide text-ember-600">
              <span className="font-body text-xs tracking-normal text-smoke-600">Rs </span>
              {dish.price}
              {dish.unit && <span className="ml-1 font-body text-xs tracking-normal text-smoke-600">{dish.unit}</span>}
            </p>
            <Link
              href={`/ar-menu?dish=${dish.id}`}
              aria-label={`View ${dish.name} in AR`}
              className="group/ar inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-ember-600 transition-colors hover:text-ember-700"
            >
              AR
              <span className="inline-block transition-transform duration-300 group-hover/ar:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
