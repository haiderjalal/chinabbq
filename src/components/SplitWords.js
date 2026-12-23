'use client';

import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

// Headings that rise word by word as they scroll into view.
// Words listed in `accent` are coloured in ember.
export default function SplitWords({ text, accent = [], className = '', delay = 0, as: Tag = 'h2' }) {
  const words = text.split(' ');
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => {
        const plain = word.replace(/[^\p{L}\p{N}]/gu, '');
        return (
          // The trigger sits on the clipped box: the word itself is off-screen until it animates in.
          <motion.span
            key={`${word}-${i}`}
            aria-hidden="true"
            className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            <motion.span
              className={`inline-block ${accent.includes(plain) ? 'text-ember-500' : ''}`}
              variants={{
                hidden: { y: '110%', opacity: 0 },
                show: { y: '0%', opacity: 1, transition: { duration: 0.8, delay: delay + i * 0.07, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
          </motion.span>
        );
      })}
    </Tag>
  );
}
