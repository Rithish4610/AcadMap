'use client';

import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '../../components/nav/Navbar';
import { CollegeFilters } from '../../components/CollegeFilters';
import { CollegeCard } from '../../components/college/CollegeCard';
import CollegePicks from '../../components/CollegePicks';
import { SkeletonGrid } from '../../components/SkeletonGrid';
import { Pagination } from '../../components/Pagination';
import { EmptyState } from '../../components/EmptyState';
import { fetchColleges } from '../../lib/mock/api';
import { filterConfig } from '../../lib/filters';
import { useAppStore } from '../../store/useAppStore';
import type { College } from '../../types';

const PAGE_SIZE = 6;

export default function CollegesPage() {
  const { filters } = useAppStore();
  const [page, setPage] = useState(1);
  const [debouncedQuery, setDebouncedQuery] = useState(filters.query);

  useEffect(() => {
    const handler = window.setTimeout(() => setDebouncedQuery(filters.query), 450);
    return () => window.clearTimeout(handler);
  }, [filters.query]);

  const queryKey = useMemo(() => ['colleges', { ...filters, query: debouncedQuery }], [filters, debouncedQuery]);

  const { data, isLoading, isError, refetch } = useQuery<College[]>({
    queryKey,
    queryFn: () => fetchColleges({ ...filters, query: debouncedQuery }),
    staleTime: 1000 * 60 * 2
  });

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, filters.location, filters.rating, filters.courseType, filters.feeRange]);

  const totalPages = Math.max(1, Math.ceil((data?.length ?? 0) / PAGE_SIZE));
  const paginated = useMemo(() => data?.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) ?? [], [data, page]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[320px_1fr]">
          <div>
            <CollegeFilters />
          </div>
          <div className="space-y-6">
            <div className="rounded-[32px] border border-panel background-panel p-6 shadow-soft">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-brand-600">College search</p>
                  <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Discover top colleges with tailored filters.</h1>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">Showing {data?.length ?? 0} matches.</p>
              </div>
            </div>

            <div className="mt-6">
              <CollegePicks />
            </div>

            {isError ? (
              <div className="rounded-[28px] border border-red-200 bg-red-50 p-8 text-center text-red-700 dark:border-red-500/30 dark:bg-red-950/20 dark:text-red-200">
                <p className="text-lg font-semibold">Unable to load colleges</p>
                <p className="mt-2">Please refresh, adjust your filters, or try again later.</p>
                <button onClick={() => refetch()} className="mt-4 inline-flex rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
                  Retry
                </button>
              </div>
            ) : isLoading ? (
              <SkeletonGrid />
            ) : data && data.length === 0 ? (
              <EmptyState
                title="No colleges matched your search"
                description="Try broadening the location, fees, or course filters to view more options."
                action={<button onClick={() => window.location.reload()} className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">Reset filters</button>}
              />
            ) : (
              <div className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
                  {paginated.map((college) => (
                    <CollegeCard key={college.id} college={college} />
                  ))}
                </div>
                {totalPages > 1 && <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
