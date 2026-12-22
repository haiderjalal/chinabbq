import Link from 'next/link';
import Reveal from './Reveal';

const steps = [
  'Open the AR menu on an Android phone in Chrome.',
  'Tap a dish, then tap "View on my table".',
  'Slowly move your phone until the table is detected.',
  'Tap to place the dish. Tap again to move it.',
];

export default function ArTeaser() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto w-full max-w-xs rounded-[2.5rem] border-[10px] border-smoke-900 bg-smoke-950 p-3 shadow-2xl">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[1.8rem] bg-gradient-to-b from-smoke-800 to-smoke-950">
              <div className="absolute left-1/2 top-[38%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[6px] border-smoke-100 shadow-2xl">
                <img src="/menu/fried-beef-noodles.jpg" alt="" className="h-full w-full object-cover" />
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-400/40 bg-smoke-950/80 px-4 py-1.5 text-xs text-emerald-300">
                Table detected
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">New · AR menu</p>
            <h2 className="section-heading mt-3">See your food before it arrives</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-[1.6] text-smoke-600">
<<<<<<< HEAD
              Guests can preview dishes at true scale on their own table. Each dish is modelled at true size from the restaurant's
              own photos, so it looks the way it is served.
=======
              Guests can preview dishes at true scale on their own table. Some dishes play real footage of the plate, so
              you see the food as it is served.
>>>>>>> origin/main
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ol className="mt-8 space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4 border-b border-smoke-200 pb-3 text-smoke-900">
                  <span className="font-display text-2xl leading-none text-ember-600">{String(i + 1).padStart(2, '0')}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.3}>
            <Link href="/ar-menu" className="btn-primary mt-8">
              View AR menu
            </Link>
            <p className="mt-4 text-xs text-smoke-600">
<<<<<<< HEAD
              Works on Android Chrome. Other browsers get the 3D preview.
=======
              Works on Android Chrome. Other browsers get a 3D or video preview.
>>>>>>> origin/main
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
