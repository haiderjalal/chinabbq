'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { arDishes } from '../data/menu';
import ArDishViewer from './ArDishViewer';
import DishSummary from './DishSummary';
import Picture from './Picture';

export default function ArMenu() {
  const [dishId, setDishId] = useState(arDishes[0].id);

  const dish = arDishes.find((d) => d.id === dishId) ?? arDishes[0];

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('dish');
    if (requested && arDishes.some((d) => d.id === requested)) setDishId(requested);
  }, []);

  const pick = (id) => {
    setDishId(id);
    window.history.replaceState(null, '', `/ar-menu?dish=${id}`);
  };

  return (
    <div className="min-h-screen bg-smoke-950 pb-16 pt-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-smoke-300 transition-colors hover:text-ember-400">
            <ArrowLeft size={16} /> Back to menu
          </Link>
          <span className="eyebrow text-ember-400">China BBQ · AR menu</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col gap-5 rounded-sm border border-smoke-800 bg-smoke-900/60 p-4 sm:p-6" aria-live="polite">
            <ArDishViewer key={dish.id} dish={dish} />
            <DishSummary dish={dish} />
            <Link href={`/menu/${dish.id}`} className="self-start text-sm text-ember-400 underline-offset-4 transition-colors hover:text-ember-300 hover:underline">
              Dish details →
            </Link>
          </motion.section>

          <motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} className="rounded-sm border border-smoke-800 bg-smoke-900/60 p-5 lg:max-h-[80vh] lg:overflow-y-auto">
            <p className="eyebrow mb-4 text-ember-400">Choose a dish</p>
            <div className="grid gap-2">
              {arDishes.map((d) => (
                <button
                  key={d.id}
                  onClick={() => pick(d.id)}
                  className={`flex w-full items-center gap-3 rounded-sm p-2 text-left transition-all ${
                    d.id === dish.id ? 'bg-ember-600/15 ring-1 ring-ember-400' : 'hover:bg-white/5'
                  }`}
                >
                  <Picture src={`/menu/${d.id}.jpg`} alt="" sizes="56px" className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-ember-400/40 bg-smoke-800" />
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-semibold">{d.name}</span>
                    <span className="text-xs text-ember-400">Rs {d.price}</span>
                  </span>
                </button>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
