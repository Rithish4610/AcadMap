'use client';

import { ReactNode } from 'react';
import { classNames } from '../../lib/utils';

export function Badge({ children, variant = 'default' }: { children: ReactNode; variant?: 'default' | 'secondary' | 'success' }) {
  const styles = {
    default: 'bg-brand-100 text-brand-700',
    secondary: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    success: 'bg-emerald-100 text-emerald-700'
  };

  return <span className={classNames('inline-flex rounded-full px-3 py-1 text-xs font-semibold', styles[variant])}>{children}</span>;
}
