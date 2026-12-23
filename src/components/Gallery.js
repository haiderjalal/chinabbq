'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';
import Picture from './Picture';
import Parallax from './Parallax';
import SplitWords from './SplitWords';

// Real photos of the restaurant's own food, plus generated representative images.
const photos = [
  { src: '/menu/fried-beef-noodles.jpg', caption: 'Fried Beef Noodles' },
  { src: '/gallery/fried-beef-noodles-2.jpg', caption: 'Fried Beef Noodles' },
  { src: '/menu/beef-polao.jpg', caption: 'Chinese Beef Polao' },
  { src: '/gallery/beef-polao-2.jpg', caption: 'Chinese Beef Polao' },
  { src: '/menu/mutton-bbq.jpg', caption: 'Mutton BBQ' },
  { src: '/menu/prawn-bbq.jpg', caption: 'Prawn BBQ' },
  { src: '/menu/lamb-chops.jpg', caption: 'Roasted Lamb Chops' },
  { src: '/menu/kung-pao-chicken.jpg', caption: 'Kung Pao Chicken' },
];

export default function Gallery() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  // Scrolls one card at a time and tracks which card is in view.
  const step = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-card]');
    const width = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * width, behavior: 'smooth' });
  };
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-card]');
    if (!card) return;
    setIndex(Math.round(track.scrollLeft / (card.offsetWidth + 24)));
  };

  return (
    <section id="gallery" className="relative overflow-hidden bg-smoke-100 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal from="left">
              <p className="eyebrow">Gallery</p>
            </Reveal>
            <SplitWords text="Straight from our kitchen" accent={['kitchen']} className="section-heading mt-3" />
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => step(-1)}
              disabled={index === 0}
              aria-label="Previous photo"
              className="grid h-11 w-11 place-items-center rounded-full border border-smoke-300 bg-white text-smoke-900 transition-all hover:border-ember-500 hover:text-ember-600 active:scale-90 disabled:opacity-30"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => step(1)}
              disabled={index >= photos.length - 2}
              aria-label="Next photo"
              className="grid h-11 w-11 place-items-center rounded-full border border-smoke-300 bg-white text-smoke-900 transition-all hover:border-ember-500 hover:text-ember-600 active:scale-90 disabled:opacity-30"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={onScroll}
        className="scrollbar-none mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-8 sm:px-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))]"
      >
        {photos.map((p, i) => (
          <motion.figure
            key={p.src}
            data-card
            className="group relative aspect-[4/3] w-[78vw] shrink-0 snap-start cursor-zoom-in overflow-hidden rounded-sm bg-smoke-200 sm:w-[440px]"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Parallax offset={18} className="h-full w-full">
              <Picture
                src={p.src}
                alt={p.caption}
                sizes="(min-width: 640px) 440px, 78vw"
                imgClassName="scale-110 transition-transform duration-700 ease-out group-hover:scale-125"
              />
            </Parallax>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-smoke-950/90 via-smoke-950/30 to-transparent p-5 text-sm font-semibold uppercase tracking-widest text-white">
              {p.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
