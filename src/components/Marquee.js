const words = [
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

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span key={i}>
            {w}
            <b>✦</b>
          </span>
        ))}
      </div>
    </div>
  );
}
