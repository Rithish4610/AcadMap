import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="max-w-lg rounded-3xl border border-panel background-panel p-10 text-center shadow-soft">
        <p className="text-sm uppercase tracking-[0.2em] text-brand-500">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">Page not found</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">The college page or route you are looking for does not exist.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-brand-500 px-6 py-3 text-white transition hover:bg-brand-600">
          Return home
        </Link>
      </div>
    </div>
  );
}
