'use client';

import { motion } from 'framer-motion';
import Reveal from './Reveal';
import Picture from './Picture';
import Parallax from './Parallax';
import SplitWords from './SplitWords';

// Real photos of the restaurant's own food.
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
  return (
    <section id="gallery" className="bg-smoke-100 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal from="left">
          <p className="eyebrow">Gallery</p>
        </Reveal>
        <SplitWords text="Straight from our kitchen" accent={['kitchen']} className="section-heading mt-3" />

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {photos.map((p, i) => (
            <motion.figure
              key={p.src}
              className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-sm bg-smoke-200"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Parallax offset={18} className="h-full w-full">
                <Picture
                  src={p.src}
                  alt={p.caption}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  imgClassName="scale-110 transition-transform duration-700 ease-out group-hover:scale-125"
                />
              </Parallax>
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-smoke-950/90 via-smoke-950/10 to-transparent p-4 text-sm font-semibold uppercase tracking-widest text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 translate-y-3">
                {p.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
