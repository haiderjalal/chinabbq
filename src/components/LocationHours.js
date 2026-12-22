import { site } from '../data/site';
import Reveal from './Reveal';

export default function LocationHours() {
  const cards = [
    { title: 'Address', value: site.address },
    { title: 'Phone', value: site.phone },
    { title: 'Hours', value: site.hours },
  ];

  return (
    <section id="visit" className="bg-smoke-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="eyebrow">Visit us</p>
          <h2 className="section-heading mt-3">Come hungry, leave happy</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-sm border border-smoke-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-ember-300 hover:shadow-md">
                <p className="eyebrow">{c.title}</p>
                <p className="mt-3 text-lg text-smoke-900">{c.value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-10">
            Get directions
          </a>
        </Reveal>
      </div>
    </section>
  );
}
