'use client';

import { InputHTMLAttributes, forwardRef } from 'react';
import { classNames } from '../../lib/utils';

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={classNames(
        'w-full rounded-2xl border border-panel bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:bg-slate-950 dark:text-slate-100 dark:border-slate-700 dark:placeholder:text-slate-500',
        className ?? ''
      )}
      {...props}
    />
  );
});

Input.displayName = 'Input';
export default Input;
