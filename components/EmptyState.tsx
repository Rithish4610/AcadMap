'use client';

import { ReactNode } from 'react';
import { Smile } from 'lucide-react';

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="rounded-[28px] border border-panel background-panel p-10 text-center shadow-soft">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
        <Smile className="h-8 w-8" />
      </div>
      <h2 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
