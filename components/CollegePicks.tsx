'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { colleges } from '../lib/mock/data';
import { useAppStore } from '../store/useAppStore';
import { RatingStars } from './RatingStars';
import { useEffect, useState } from 'react';
import { placeholderImage, randomCollegeImage } from '../lib/utils';

export function CollegePicks() {
  const picks = colleges.slice(0, 3);
  const { favorites, toggleFavorite, resetFilters } = useAppStore();

  return (
    <section className="rounded-[28px] border border-panel background-panel p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-brand-600">College picks</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Hand-picked colleges to explore</p>
        </div>
        <Link href="/colleges" onClick={resetFilters} className="text-sm font-semibold text-brand-600 hover:text-brand-500">See all</Link>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {picks.map((c) => (
          <PickCard key={c.id} c={c} saved={favorites.includes(c.id)} toggleFavorite={toggleFavorite} />
        ))}
      </div>
    </section>
  );
}

export default CollegePicks;

function PickCard({ c, saved, toggleFavorite }: { c: typeof colleges[number]; saved: boolean; toggleFavorite: (id: string) => void }) {
  const [imageSrc, setImageSrc] = useState<string>(placeholderImage(c.name, 400, 260));

  useEffect(() => {
    const placeholder = placeholderImage(c.name, 400, 260);
    const primary = c.gallery && c.gallery.length > 0 ? c.gallery[0] : randomCollegeImage(c.name, 400, 260);
    const img = new window.Image();
    img.src = primary;
    img.onload = () => setImageSrc(primary);
    img.onerror = () => setImageSrc(placeholder);
  }, [c]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-panel bg-white p-3 text-sm dark:bg-slate-900">
      <div className="relative h-28 w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
        <img src={imageSrc} alt={c.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-3 py-2 text-white">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-200/80">Campus friends</p>
          <p className="mt-1 truncate text-sm font-semibold">{c.name}</p>
        </div>
      </div>
      <div className="mt-3">
        <h4 className="font-semibold text-slate-900 dark:text-slate-100">{c.name}</h4>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{c.location}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RatingStars value={c.rating} />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleFavorite(c.id)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-panel bg-white text-slate-700 transition hover:border-brand-500 ${saved ? 'text-rose-500' : ''}`}
              aria-label={saved ? 'Remove favorite' : 'Save favorite'}
            >
              <Heart className="h-4 w-4" />
            </button>
            <Link href={`/colleges/${c.id}`} className="inline-flex items-center rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">View</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
