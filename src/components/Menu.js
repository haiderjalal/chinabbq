'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { menuTabs } from '../data/menu';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

function DishCard({ dish }) {
  return (
    <TiltCard className="dish">
      <div className="dish__img">
        <img src={`/menu/${dish.id}.jpg`} alt={dish.name} loading="lazy" />
        <span className="dish__zh">{dish.zh}</span>
      </div>
      <div className="dish__body">
        <h3>{dish.name}</h3>
        <div className="dish__row">
          <p className="price">
            <small>Rs</small> {dish.price}
            {dish.unit ? <small className="unit"> {dish.unit}</small> : null}
          </p>
          <Link href={`/ar-menu?dish=${dish.id}`} className="dish__ar" aria-label={`View ${dish.name} in AR`}>
            AR
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}

export default function Menu() {
  const [tab, setTab] = useState(menuTabs[0].id);
  const active = menuTabs.find((t) => t.id === tab);

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <Reveal>
          <span className="kicker">The menu</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="h2">
            Grill, noodle &amp; wok, <em>all in one place</em>
          </h2>
        </Reveal>

        <div className="tabs" role="tablist" aria-label="Menu categories">
          {menuTabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === tab}
              className={`tab ${t.id === tab ? 'is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.id === tab && <motion.span layoutId="tab-pill" className="tab__pill" />}
              <span className="tab__label">{t.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="menu-grid"
            role="tabpanel"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {active.items.map((d) => (
              <DishCard key={d.id} dish={d} />
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal>
          <p className="menu-note">
            Prices in PKR. Dishes shown with photos from the printed menu. Tap <b>AR</b> on any dish to place it on your table.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
