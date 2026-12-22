import { combos, drinks } from '../data/menu';
import Reveal from './Reveal';

export default function Drinks() {
  return (
    <section id="drinks" className="bg-smoke-50 py-24">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Drinks &amp; tea</p>
            <h2 className="section-heading mt-3">Cool down, sip slow</h2>
          </Reveal>
          <ul className="mt-10 divide-y divide-smoke-200 rounded-sm border border-smoke-200 bg-white">
            {drinks.map((d) => (
              <li key={d.name} className="flex items-baseline gap-3 px-5 py-4 transition-colors hover:bg-smoke-50">
                <span className="text-smoke-900">
                  {d.name}
                  <span className="ml-2 font-zh text-xs text-smoke-600">{d.zh}</span>
                </span>
                <span className="flex-1 translate-y-[-4px] border-b border-dotted border-smoke-300" aria-hidden="true" />
                <b className="whitespace-nowrap font-display text-lg tracking-wide text-ember-600">Rs {d.price}</b>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <Reveal>
            <p className="eyebrow">Value combos</p>
          </Reveal>
          {combos.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1}>
              <article className="rounded-sm border border-smoke-200 bg-smoke-950 p-7 text-white">
                <header className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl tracking-wide">{c.name}</h3>
                  <p className="font-display text-2xl tracking-wide text-ember-400">Rs {c.price}</p>
                </header>
                <ul className="mt-4 space-y-2 text-sm text-smoke-200">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="text-ember-400">—</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
          <p className="text-sm text-smoke-600">Extra noodles are free on request. Just let the team know before you order.</p>
        </div>
      </div>
    </section>
  );
}
