'use client';

import Link from 'next/link';
import TiltCard from './TiltCard';
import Reveal from './Reveal';

const picks = [
  { id: 'beef-noodles', name: 'Beef Noodles', zh: '牛肉面', price: 'Rs 1,100' },
  { id: 'plate-of-chicken', name: 'Plate of Chicken', zh: '大盘鸡', price: 'Rs 4,800' },
  { id: 'lamb-chops', name: 'Roasted Lamb Chops', zh: '烤羊排', price: 'Rs 4,800 / kg' },
  { id: 'mutton-bbq', name: 'Mutton BBQ', zh: '羊肉串', price: 'Rs 400 / pc' },
];

export default function Signature() {
  return (
    <section className="section signature">
      <div className="container">
        <Reveal>
          <span className="kicker">Crowd favourites</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="h2">Start with the <em>classics</em></h2>
        </Reveal>

        <div className="signature__grid">
          {picks.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <TiltCard className="sig-card">
                <Link href={`/ar-menu?dish=${p.id}`} className="sig-card__link" aria-label={`${p.name} in AR`}>
                  <div className="sig-card__img">
                    <img src={`/menu/${p.id}.jpg`} alt={p.name} loading="lazy" />
                  </div>
                  <div className="sig-card__body">
                    <span className="zh">{p.zh}</span>
                    <h3>{p.name}</h3>
                    <p className="price">{p.price}</p>
                    <span className="ar-hint">View in AR →</span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
