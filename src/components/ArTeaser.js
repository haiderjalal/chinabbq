'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

const steps = [
  'Open the AR menu on an Android phone in Chrome.',
  'Tap a dish, then tap "View on my table".',
  'Slowly move your phone until the table is detected.',
  'Tap to place the dish. Pinch and rotate to inspect it.',
];

export default function ArTeaser() {
  return (
    <section className="section ar">
      <div className="ar__glow" aria-hidden="true" />
      <div className="container ar__grid">
        <Reveal>
          <div className="phone" aria-hidden="true">
            <div className="phone__screen">
              <motion.div
                className="phone__dish"
                animate={{ y: [0, -10, 0], rotate: [0, 4, 0, -4, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src="/menu/beef-noodles.jpg" alt="" />
              </motion.div>
              <div className="phone__shadow" />
              <div className="phone__chip">Plane detected</div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="kicker">New · AR menu</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h2">
              See your food <em>before</em> it arrives
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="lead">
              Guests can preview any dish at true scale on their own table. Pick a plate, place it in the real world, and
              walk around it.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.4}>
            <Link href="/ar-menu" className="btn btn--solid btn--big">
              <span className="ar-dot" /> View AR menu
            </Link>
            <p className="fine">Works on Android Chrome (WebXR / Scene Viewer). Other browsers get a 3D preview.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
