'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '../../components/nav/Navbar';
import { CompareTable } from '../../components/CompareTable';
import { useAppStore } from '../../store/useAppStore';
import { fetchComparison } from '../../lib/mock/api';
import { EmptyState } from '../../components/EmptyState';
import { Badge } from '../../components/ui/badge';
import { ProtectedRoute } from '../../components/ProtectedRoute';

export default function ComparePage() {
  const { favorites } = useAppStore();
  const selectedIds = favorites.slice(0, 3);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['compare', selectedIds],
    queryFn: () => fetchComparison(selectedIds),
    enabled: selectedIds.length > 0,
    staleTime: 1000 * 60 * 5
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-panel background-panel p-8 shadow-soft">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Comparison dashboard</p>
                <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Compare your saved colleges side-by-side.</h1>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-slate-600 dark:text-slate-300">Select up to 3 colleges from your saved list. Results update instantly.</p>
              </div>
            </div>
          </div>

          {selectedIds.length === 0 ? (
            <EmptyState
              title="No colleges selected for comparison"
              description="Save colleges from the listing or detail page to compare them here."
              action={<Link href="/colleges" className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">Browse colleges</Link>}
            />
          ) : isError ? (
            <div className="rounded-[28px] border border-red-200 bg-red-50 p-8 text-center text-red-700 dark:border-red-500/30 dark:bg-red-950/20 dark:text-red-200">
              <p className="text-lg font-semibold">Comparison data could not be loaded.</p>
              <button onClick={() => refetch()} className="mt-4 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
                Retry
              </button>
            </div>
          ) : isLoading || !data ? (
            <div className="rounded-[28px] border border-panel background-panel p-12 text-center shadow-soft">
              <p className="text-lg text-slate-700 dark:text-slate-300">Loading comparison details...</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {data.map((college) => (
                  <Badge key={college.id} variant="secondary">{college.name}</Badge>
                ))}
              </div>
              <div className="sticky top-24 z-10 rounded-[32px] border border-panel background-panel p-5 shadow-soft">
                <p className="text-sm text-slate-500 dark:text-slate-400">Sticky comparison summary</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">Comparing {data.length} colleges</p>
              </div>
              <CompareTable colleges={data} />
            </div>
          )}
        </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
