'use client';

import Link from 'next/link';
import { Navbar } from '../../components/nav/Navbar';
import { useAppStore } from '../../store/useAppStore';
import { colleges } from '../../lib/mock/data';
import { CollegeCard } from '../../components/college/CollegeCard';
import { EmptyState } from '../../components/EmptyState';
import { ProtectedRoute } from '../../components/ProtectedRoute';

export default function SavedPage() {
  const { favorites } = useAppStore();
  const savedColleges = colleges.filter((college) => favorites.includes(college.id));

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-panel background-panel p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Saved colleges</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Your favourites are kept here.</h1>
            </div>
            <Link href="/compare" className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">
              Compare favorites
            </Link>
          </div>
        </div>

        {savedColleges.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No saved colleges yet"
              description="Add colleges to your favorites from the list or detail pages to keep them handy."
              action={<Link href="/colleges" className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">Discover colleges</Link>}
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 xl:grid-cols-2">
            {savedColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
