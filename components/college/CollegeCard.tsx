'use client';

import Link from 'next/link';
import { Heart, MapPin, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { College } from '../../types';
import { formatCurrency, placeholderImage, randomCollegeImage } from '../../lib/utils';
import { RatingStars } from '../RatingStars';
import { useEffect, useState } from 'react';

export function CollegeCard({ college }: { college: College }) {
  const { favorites, toggleFavorite } = useAppStore();
  const isFavorite = favorites.includes(college.id);

  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    const placeholder = placeholderImage(college.name, 800, 500);
    const primary = college.gallery && college.gallery.length > 0 ? college.gallery[0] : randomCollegeImage(college.name, 800, 500);
    const img = new window.Image();
    img.src = primary;
    img.onload = () => setImageSrc(primary);
    img.onerror = () => setImageSrc(placeholder);
  }, [college]);

  return (
    <article className="group rounded-[28px] border border-panel background-panel overflow-hidden shadow-soft transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-52 overflow-hidden bg-slate-200 dark:bg-slate-800">
        <img
          src={imageSrc ?? placeholderImage(college.name, 800, 500)}
          alt={college.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 to-transparent px-4 py-3 text-white">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-200/80">Student life</p>
          <p className="mt-1 text-sm font-semibold">{college.name}</p>
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(college.id)}
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white bg-white/85 text-slate-700 shadow-md transition hover:border-brand-500 hover:text-brand-600"
        >
          <Heart className={isFavorite ? 'text-rose-500' : 'h-5 w-5'} size={20} />
        </button>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{college.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{college.tagline}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {college.rankings.national <= 20 ? `#${college.rankings.national}` : `#${college.rankings.regional}`}
          </div>
        </div>
        <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
          <div className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {college.location}
          </div>
          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" /> {formatCurrency(college.fees)}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <RatingStars value={college.rating} />
          <Link href={`/colleges/${college.id}`} className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
