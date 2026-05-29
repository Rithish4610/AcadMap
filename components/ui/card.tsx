'use client';

import { ReactNode } from 'react';
import { classNames } from '../../lib/utils';

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={classNames('rounded-[28px] border border-panel background-panel p-6 shadow-soft', className ?? '')}>
      {children}
    </div>
  );
}
