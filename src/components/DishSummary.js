import Picture from './Picture';

/** Dish name, Chinese name, price and extra photos. Shared by the AR menu and dish pages. */
export default function DishSummary({ dish }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-zh text-sm tracking-widest text-ember-400">{dish.zh}</span>
          <h1 className="font-display text-4xl tracking-wide sm:text-5xl">{dish.name}</h1>
        </div>
        <p className="font-display text-3xl tracking-wide text-ember-400">
          <span className="font-body text-xs tracking-normal text-smoke-400">Rs </span>
          {dish.price}
          {dish.unit && <span className="ml-1 font-body text-xs tracking-normal text-smoke-400">{dish.unit}</span>}
        </p>
      </div>

      {dish.gallery?.length > 0 && (
        <div className="flex gap-3 overflow-x-auto">
          {dish.gallery.map((src) => (
            <Picture key={src} src={src} alt={`${dish.name} photo`} sizes="80px" className="h-16 w-20 shrink-0 overflow-hidden rounded-sm bg-smoke-800" />
          ))}
        </div>
      )}
    </div>
  );
}
