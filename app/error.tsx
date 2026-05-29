'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Error({ error }: { error: Error }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-xl rounded-3xl border border-panel background-panel p-10 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">Something went wrong</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">We couldn’t load this page. Try refreshing or returning home.</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="rounded-full bg-brand-500 px-5 py-2 text-white transition hover:bg-brand-600"
          >
            Go home
          </button>
          <button
            type="button"
            onClick={() => router.refresh()}
            className="rounded-full border border-slate-200 px-5 py-2 text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200"
          >
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}
