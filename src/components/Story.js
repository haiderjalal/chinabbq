import Reveal from './Reveal';
import EmberCanvas from './EmberCanvas';

const pills = ['Skewers straight off the grill', 'Slow-simmered beef noodles', 'Wok-fired classics', 'Cold plates & sides'];

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-smoke-950 py-24 text-white">
      <EmberCanvas />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute -inset-10 rounded-full bg-ember-600/20 blur-3xl" aria-hidden="true" />
            <img
              src="/logo/china-bbq-logo.png"
              alt="China BBQ logo"
              className="relative h-full w-full animate-[spin_60s_linear_infinite] object-contain drop-shadow-2xl"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-ember-400">Our story</p>
            <h2 className="section-heading mt-3 text-white">
              Fire, flavour and the taste of China <span className="text-ember-400">in Islamabad</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-[1.6] text-smoke-200">
              From sizzling skewers off the grill to a warming bowl of beef noodles, China BBQ brings bold, smoky Chinese
              street-BBQ and home cooking to your table. One kitchen, two menus, and something for every craving.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 flex flex-wrap gap-3">
              {pills.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-ember-400/40 bg-white/5 px-4 py-2 text-sm text-smoke-100"
                >
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
