'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useAppStore } from '../../../store/useAppStore';
import { fetchCollegeById } from '../../../lib/mock/api';
import { Navbar } from '../../../components/nav/Navbar';
import { RatingStars } from '../../../components/RatingStars';
import { ReviewCard } from '../../../components/ReviewCard';
import { StatsCard } from '../../../components/StatsCard';
import { formatCurrency } from '../../../lib/utils';
import { BookmarkPlus, Building2, Layers, Sparkles, Trophy } from 'lucide-react';

export default function CollegeDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { favorites, toggleFavorite } = useAppStore();
  const isFavorite = favorites.includes(id);

  const { data: college, isLoading, isError, refetch } = useQuery({
    queryKey: ['college', id],
    queryFn: () => fetchCollegeById(id),
    retry: 1,
    staleTime: 1000 * 60 * 2
  });

  const topReview = useMemo(() => college?.reviews[0], [college]);

  if (isError) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-lg font-semibold text-red-600">Unable to load college details.</p>
          <button onClick={() => refetch()} className="mt-6 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (isLoading || !college) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-[32px] border border-panel background-panel p-10 shadow-soft">
            <div className="h-10 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="h-72 rounded-[28px] bg-slate-200/70 dark:bg-slate-800/70" />
              <div className="space-y-4">
                <div className="h-5 w-3/4 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
                <div className="h-5 w-1/2 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="h-16 rounded-[24px] bg-slate-200/70 dark:bg-slate-800/70" />
                  <div className="h-16 rounded-[24px] bg-slate-200/70 dark:bg-slate-800/70" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6 rounded-[32px] border border-panel background-panel p-8 shadow-soft">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-brand-600">College profile</p>
                    <h1 className="mt-2 text-4xl font-semibold text-slate-900 dark:text-white">{college.name}</h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-300">{college.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(college.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-panel px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200"
                  >
                    <BookmarkPlus className="h-4 w-4" />
                    {isFavorite ? 'Saved' : 'Save college'}
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[28px] border border-panel background-panel p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Location</p>
                    <p className="mt-3 font-semibold text-slate-900 dark:text-white">{college.location}</p>
                  </div>
                  <div className="rounded-[28px] border border-panel background-panel p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Fees</p>
                    <p className="mt-3 font-semibold text-slate-900 dark:text-white">{formatCurrency(college.fees)}</p>
                  </div>
                  <div className="rounded-[28px] border border-panel background-panel p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Rating</p>
                    <div className="mt-3"><RatingStars value={college.rating} /></div>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[28px] border border-panel background-panel p-6">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Overview</p>
                  <p className="mt-4 text-slate-600 dark:text-slate-300">{college.description}</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-900">
                      <p className="text-slate-500 dark:text-slate-400">National rank</p>
                      <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">#{college.rankings.national}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-900">
                      <p className="text-slate-500 dark:text-slate-400">Regional rank</p>
                      <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">#{college.rankings.regional}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[28px] border border-panel background-panel p-6">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Highlights</p>
                  <div className="mt-5 grid gap-3">
                    {college.amenities.map((amenity) => (
                      <div key={amenity} className="inline-flex items-center gap-3 rounded-3xl border border-panel bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[28px] border border-panel background-panel p-6">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Courses</p>
                    <div className="mt-4 space-y-3">
                      {college.courses.map((course) => (
                        <div key={course.id} className="rounded-3xl border border-panel p-4 text-sm dark:border-slate-700">
                          <p className="font-semibold text-slate-900 dark:text-white">{course.name}</p>
                          <p className="mt-1 text-slate-600 dark:text-slate-300">{course.duration} • {course.type}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[28px] border border-panel background-panel p-6">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Placements</p>
                    <div className="mt-4 space-y-3">
                      {college.placements.map((placement) => (
                        <div key={placement.year} className="rounded-3xl border border-panel p-4 text-sm dark:border-slate-700">
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-slate-700 dark:text-slate-200">{placement.year}</span>
                            <span className="text-sm text-slate-500 dark:text-slate-400">{placement.placementRate}% placed</span>
                          </div>
                          <p className="mt-3 text-slate-600 dark:text-slate-300">Avg package {placement.averagePackage}, max package {placement.highestPackage}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[32px] border border-panel background-panel p-8 shadow-soft">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-sm text-brand-600">Student performance</p>
                      <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Campus outcomes and insights</h2>
                    </div>
                    <div className="inline-flex rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                      {college.stats.placementRate}% placement rate
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <StatsCard label="Total students" value={`${college.stats.students}`} description="Learners on campus today" icon={<Building2 className="h-5 w-5" />} />
                    <StatsCard label="Faculty" value={`${college.stats.faculty}`} description="Experienced academic mentors" icon={<Layers className="h-5 w-5" />} />
                    <StatsCard label="Placement rate" value={`${college.stats.placementRate}%`} description="Successful student placements" icon={<Trophy className="h-5 w-5" />} />
                    <StatsCard label="International" value={`${college.stats.internationalStudents}%`} description="International student ratio" icon={<Sparkles className="h-5 w-5" />} />
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[32px] border border-panel background-panel p-6 shadow-soft">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Gallery</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {college.gallery.map((image) => (
                    <img
                      key={image}
                      src={image || 'https://via.placeholder.com/560x420?text=Image+not+available'}
                      alt={college.name}
                      loading="lazy"
                      decoding="async"
                      className="h-40 w-full rounded-[28px] object-cover bg-slate-200 dark:bg-slate-800"
                      onError={(event) => {
                        (event.target as HTMLImageElement).src = 'https://via.placeholder.com/560x420?text=Image+not+available';
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-[32px] border border-panel background-panel p-6 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Top review</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">From recent students</p>
                  </div>
                </div>
                {topReview ? <ReviewCard {...topReview} /> : <p className="text-sm text-slate-600 dark:text-slate-300">Reviews coming soon.</p>}
              </div>
              <div className="rounded-[32px] border border-panel background-panel p-6 shadow-soft">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Quick actions</p>
                <div className="mt-4 space-y-3">
                  <Link href="/compare" className="block rounded-2xl border border-panel px-4 py-3 text-sm text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200">
                    Compare colleges
                  </Link>
                  <Link href="/saved" className="block rounded-2xl border border-panel px-4 py-3 text-sm text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200">
                    View saved list
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
