'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { menuTabs } from '../data/menu';
import Reveal from './Reveal';

export default function Menu() {
  const [tab, setTab] = useState(menuTabs[0].id);
  const active = menuTabs.find((t) => t.id === tab);

  return (
    <section id="menu" className="bg-smoke-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="eyebrow">The menu</p>
          <h2 className="section-heading mt-3">Grill, noodle &amp; wok, all in one place</h2>
        </Reveal>

        <div role="tablist" aria-label="Menu categories" className="mt-10 flex flex-wrap gap-2">
          {menuTabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === tab}
              onClick={() => setTab(t.id)}
              className={`rounded-sm px-5 py-2.5 text-sm font-semibold uppercase tracking-widest transition-all active:scale-95 ${
                t.id === tab
                  ? 'bg-ember-600 text-white shadow-md'
                  : 'border border-smoke-200 bg-white text-smoke-600 hover:border-ember-300 hover:text-smoke-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {active.items.map((d) => (
              <DishCard key={d.id} dish={d} />
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-10 text-center text-sm text-smoke-600">
          Prices in PKR. Tap <span className="font-semibold text-ember-600">AR</span> on any dish to place it on your table.
        </p>
      </div>
    </section>
  );
}

function DishCard({ dish }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-smoke-200 bg-white transition-all hover:-translate-y-0.5 hover:border-ember-300 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-smoke-100">
        <img
          src={`/menu/${dish.id}.jpg`}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="badge absolute left-3 top-3 bg-smoke-950/80 font-zh text-ember-400">{dish.zh}</span>
<<<<<<< HEAD
=======
        {dish.video && (
          <span className="absolute bottom-3 right-3 inline-flex rounded-full bg-ember-600 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white">
            ▶ Real video
          </span>
        )}
>>>>>>> origin/main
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
            className="text-xs font-semibold uppercase tracking-widest text-ember-600 transition-colors hover:text-ember-700"
          >
            AR →
          </Link>
        </div>
      </div>
    </article>
  );
}
