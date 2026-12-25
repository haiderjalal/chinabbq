import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { arDishes } from '../../../data/menu';
import ArDishViewer from '../../../components/ArDishViewer';
import DishSummary from '../../../components/DishSummary';

/** Only the dishes in the menu data get a page; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return arDishes.map((dish) => ({ slug: dish.id }));
}

function findDish(slug) {
  return arDishes.find((dish) => dish.id === slug) ?? null;
}

export async function generateMetadata({ params }) {
  const dish = findDish((await params).slug);
  if (!dish) return {};

  const path = `/menu/${dish.id}`;
  const description = `${dish.name} (${dish.zh}) at China BBQ, Islamabad. View it at true size in 3D and AR on your own table.`;
  return {
    title: `${dish.name} · China BBQ`,
    description,
    alternates: { canonical: path },
    openGraph: { title: dish.name, description, url: path, images: [`/menu/${dish.id}.jpg`] },
    twitter: { card: 'summary_large_image', images: [`/menu/${dish.id}.jpg`] },
  };
}

export default async function DishPage({ params }) {
  const dish = findDish((await params).slug);
  if (!dish) notFound();

  return (
    <div className="min-h-screen bg-smoke-950 pb-16 pt-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/ar-menu" className="inline-flex items-center gap-2 text-sm text-smoke-300 transition-colors hover:text-ember-400">
            <ArrowLeft size={16} /> Back to AR menu
          </Link>
          <span className="eyebrow text-ember-400">China BBQ · Dish</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <ArDishViewer dish={dish} />

          <div className="flex flex-col gap-8">
            <DishSummary dish={dish} />

            <ol className="space-y-3 text-smoke-200">
              <li className="flex gap-4 border-b border-smoke-800 pb-3">
                <span className="font-display text-2xl leading-none text-ember-400">01</span>
                <span>Open this page on an Android phone in Chrome.</span>
              </li>
              <li className="flex gap-4 border-b border-smoke-800 pb-3">
                <span className="font-display text-2xl leading-none text-ember-400">02</span>
                <span>Tap &quot;View on my table&quot; and slowly move the phone until the table is detected.</span>
              </li>
              <li className="flex gap-4 border-b border-smoke-800 pb-3">
                <span className="font-display text-2xl leading-none text-ember-400">03</span>
                <span>Tap to place the dish at its real size. Tap again to move it.</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
