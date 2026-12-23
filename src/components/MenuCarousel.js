'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ScanLine } from 'lucide-react';
import Picture from './Picture';
import TiltCard from './TiltCard';

const EASE = [0.16, 1, 0.3, 1];

// Horizontal, swipeable card carousel. The focused card grows and brightens; the rest step back.
// Works with touch swipes, trackpads, arrow buttons and the keyboard.
export default function MenuCarousel({ items }) {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);
  const total = items.length;

  // The focused card is the one nearest the middle of the track. Recomputed on every scroll.
  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    const centre = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    setActive(best);
  };

  // Scrolls only the track (not the page), centres the card and updates the counter at once.
  const go = (i) => {
    const track = trackRef.current;
    const next = Math.max(0, Math.min(total - 1, i));
    const card = cardRefs.current[next];
    if (!track || !card) return;
    setActive(next);
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(active + 1);
    if (e.key === 'ArrowLeft') go(active - 1);
  };

  return (
    <div>
      <motion.div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={updateActive}
        role="region"
        aria-label="Menu items. Use arrow keys or swipe to browse."
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="scrollbar-none relative -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[10vw] pb-6 pt-4 outline-none focus-visible:ring-2 focus-visible:ring-ember-400 sm:-mx-6 sm:px-[calc(50%-190px)]"
      >
        {items.map((d, i) => {
          const focused = i === active;
          return (
            <div
              key={d.id}
              ref={(el) => (cardRefs.current[i] = el)}
              data-index={i}
              className="w-[80vw] shrink-0 snap-center sm:w-[380px]"
            >
              <motion.div
                animate={{ scale: focused ? 1 : 0.92, opacity: focused ? 1 : 0.55, y: focused ? 0 : 10 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="h-full"
              >
                <TiltCard className="group h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-sm border border-smoke-200 bg-white shadow-xl transition-[border-color,box-shadow] duration-300 hover:border-ember-300">
                    <div className="relative aspect-[4/3] overflow-hidden bg-smoke-100">
                      <Picture
                        src={`/menu/${d.id}.jpg`}
                        alt={d.name}
                        sizes="(min-width: 640px) 380px, 80vw"
                        priority={i < 2}
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <span className="absolute bottom-3 left-4 font-display text-6xl leading-none text-white/90 drop-shadow-lg">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="badge absolute right-3 top-3 bg-smoke-950/80 font-zh text-ember-400">{d.zh}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-semibold leading-snug text-smoke-900">{d.name}</h3>
                      <div className="mt-auto flex items-end justify-between pt-5">
                        <p className="font-display text-3xl tracking-wide text-ember-600">
                          <span className="font-body text-xs tracking-normal text-smoke-600">Rs </span>
                          {d.price}
                          {d.unit && <span className="ml-1 font-body text-xs tracking-normal text-smoke-600">{d.unit}</span>}
                        </p>
                        <Link
                          href={`/ar-menu?dish=${d.id}`}
                          aria-label={`View ${d.name} in AR`}
                          className="inline-flex items-center gap-2 rounded-sm bg-ember-600 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:bg-ember-700 active:scale-95"
                        >
                          <ScanLine size={14} /> AR
                        </Link>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      <div className="mt-6 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Previous dish"
            className="grid h-11 w-11 place-items-center rounded-full border border-smoke-300 bg-white text-smoke-900 transition-all hover:border-ember-500 hover:text-ember-600 active:scale-90 disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => go(active + 1)}
            disabled={active === total - 1}
            aria-label="Next dish"
            className="grid h-11 w-11 place-items-center rounded-full border border-smoke-300 bg-white text-smoke-900 transition-all hover:border-ember-500 hover:text-ember-600 active:scale-90 disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="hidden flex-1 items-center gap-4 sm:flex">
          <div className="relative h-px flex-1 overflow-hidden bg-smoke-300">
            <motion.div
              className="absolute inset-y-0 left-0 bg-ember-600"
              animate={{ width: `${((active + 1) / total) * 100}%` }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>
        </div>

        <p className="font-display text-2xl tracking-wide text-smoke-900">
          {String(active + 1).padStart(2, '0')}
          <span className="text-smoke-400"> / {String(total).padStart(2, '0')}</span>
        </p>
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.25em] text-smoke-500">Swipe, drag or use the arrow keys</p>
    </div>
  );
}
