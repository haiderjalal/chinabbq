'use client';

import { motion } from 'framer-motion';
import Reveal from './Reveal';

const pills = ['Skewers straight off the grill', 'Slow-simmered beef noodles', 'Wok-fired classics', 'Cold plates & sides'];

export default function Story() {
  return (
    <section id="story" className="section story">
      <div className="container story__grid">
        <Reveal>
          <div className="ring">
            <motion.img
              src="/logo/china-bbq-logo.png"
              alt="China BBQ logo"
              className="ring__logo"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            />
            <div className="ring__halo" aria-hidden="true" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="kicker">Our story</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h2">
              Fire, flavour and the taste of <em>China</em> in Islamabad
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="lead">
              From sizzling skewers off the grill to a warming bowl of beef noodles, China BBQ brings bold, smoky Chinese
              street-BBQ and home cooking to your table. One kitchen, two menus, and something for every craving.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <ul className="pills">
              {pills.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
