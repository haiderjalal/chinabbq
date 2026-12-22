import Reveal from './Reveal';

// Real photos of the restaurant's own food.
const photos = [
  { src: '/menu/fried-beef-noodles.jpg', caption: 'Fried Beef Noodles' },
  { src: '/gallery/fried-beef-noodles-2.jpg', caption: 'Fried Beef Noodles' },
  { src: '/menu/beef-polao.jpg', caption: 'Chinese Beef Polao' },
  { src: '/gallery/beef-polao-2.jpg', caption: 'Chinese Beef Polao' },
  { src: '/menu/mutton-bbq.jpg', caption: 'Mutton BBQ' },
  { src: '/menu/prawn-bbq.jpg', caption: 'Prawn BBQ' },
  { src: '/menu/lamb-chops.jpg', caption: 'Roasted Lamb Chops' },
  { src: '/menu/kung-pao-chicken.jpg', caption: 'Kung Pao Chicken' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-smoke-100 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="eyebrow">Gallery</p>
          <h2 className="section-heading mt-3">Straight from our kitchen</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 4) * 0.05}>
              <figure className="group relative aspect-square overflow-hidden rounded-sm bg-smoke-200">
                <img
                  src={p.src}
                  alt={p.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-smoke-950/90 via-smoke-950/10 to-transparent p-4 text-sm font-semibold uppercase tracking-widest text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {p.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
