'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { classNames } from '../../lib/utils';

const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={classNames(
          'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
          'bg-brand-500 text-white hover:bg-brand-600',
          className as string
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
export { Button };
export default Button;
