import { combos, drinks } from '../data/menu';
import Reveal from './Reveal';

export default function Drinks() {
  return (
    <section id="drinks" className="section drinks">
      <div className="container drinks__grid">
        <div>
          <Reveal>
            <span className="kicker">Drinks &amp; tea</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h2">Cool down, <em>sip slow</em></h2>
          </Reveal>
          <ul className="drink-list">
            {drinks.map((d) => (
              <li key={d.name}>
                <span>
                  {d.name}
                  <small>{d.zh}</small>
                </span>
                <span className="dots" aria-hidden="true" />
                <b>Rs {d.price}</b>
              </li>
            ))}
          </ul>
        </div>

        <div className="combos">
          <Reveal>
            <span className="kicker">Value combos</span>
          </Reveal>
          {combos.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.12}>
              <article className="combo">
                <header>
                  <h3>{c.name}</h3>
                  <p className="price">
                    <small>Rs</small> {c.price}
                  </p>
                </header>
                <ul>
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <p className="menu-note">Extra noodles are free on request. Just let the team know before you order.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
