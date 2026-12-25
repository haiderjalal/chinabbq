import Link from 'next/link';

export default function DishNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-smoke-950 px-4 pt-28 text-center text-white">
      <p className="eyebrow text-ember-400">Dish not found</p>
      <h1 className="font-display text-4xl tracking-wide sm:text-5xl">This dish is not on the AR menu.</h1>
      <Link href="/ar-menu" className="btn-primary">
        Browse the AR menu
      </Link>
    </div>
  );
}
