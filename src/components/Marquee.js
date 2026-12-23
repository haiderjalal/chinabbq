const dishes = [
  'Roasted Lamb Leg',
  'Beef Noodles',
  'Mutton BBQ',
  'Kung Pao Chicken',
  'Prawn BBQ',
  'Beef Dumplings',
  'Plate of Chicken',
  'Potato BBQ',
  'Chinese Beef Polao',
  'Pancake',
];

// Endless ticker of dish names. The list is doubled so the loop has no seam.
export default function Marquee() {
  const row = [...dishes, ...dishes];
  return (
    <div className="overflow-hidden border-y border-ember-700/40 bg-ember-600 py-4 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((name, i) => (
          <span key={i} className="flex items-center font-display text-3xl tracking-wide sm:text-4xl">
            {name}
            <span className="mx-8 text-ember-200">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
