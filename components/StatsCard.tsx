'use client';

import { ReactNode } from 'react';
import { classNames } from '../lib/utils';

export function StatsCard({ label, value, description, icon }: { label: string; value: string; description: string; icon: ReactNode }) {
  return (
    <div className={classNames('rounded-[28px] border border-panel background-panel p-6 shadow-soft', 'flex items-start gap-4')}>
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
        {icon}
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{label}</p>
        <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
      </div>
    </div>
  );
}
