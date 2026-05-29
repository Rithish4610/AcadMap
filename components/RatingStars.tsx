'use client';

import { Star } from 'lucide-react';

export function RatingStars({ value }: { value: number }) {
  const filled = Math.round(value);
  return (
    <div className="flex items-center gap-1 text-amber-500">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className={index < filled ? 'fill-current' : 'text-slate-300'} size={16} />
      ))}
      <span className="ml-2 text-sm font-semibold text-slate-800 dark:text-slate-100">{value.toFixed(1)}</span>
    </div>
  );
}
