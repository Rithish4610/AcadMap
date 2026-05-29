'use client';

import { MessageCircle, User } from 'lucide-react';
import { RatingStars } from './RatingStars';

export function ReviewCard({ author, score, date, comment }: { author: string; score: number; date: string; comment: string }) {
  return (
    <div className="rounded-[28px] border border-panel background-panel p-6 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">{author}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">{date}</p>
          </div>
        </div>
        <RatingStars value={score} />
      </div>
      <p className="mt-4 text-slate-600 dark:text-slate-300 flex items-start gap-2 text-sm">
        <MessageCircle className="mt-1 h-4 w-4 text-brand-500" />
        {comment}
      </p>
    </div>
  );
}
