'use client';

import Link from 'next/link';
import { CollegeCard } from '../components/college/CollegeCard';
import { Navbar } from '../components/nav/Navbar';
import { colleges } from '../lib/mock/data';
import { ShieldCheck, Sparkles, Users } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const dynamic = 'force-dynamic';

const featured = colleges.slice(0, 3);

export default function HomePage() {
  const resetFilters = useAppStore((state) => state.resetFilters);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] via-white to-[#f1f5f9] dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">College discovery for future leaders</p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Find the right college, compare offers, and save your best matches.</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              CampusIQ helps students explore colleges with rich insights, intuitive filters, and comparison tools built for confident decisions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/colleges" onClick={resetFilters} className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
                Browse colleges
              </Link>
              <Link href="/auth" className="inline-flex items-center justify-center rounded-full border border-panel px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-500 dark:text-slate-200">
                Sign in to save
              </Link>
            </div>
          </div>
          <div className="rounded-[32px] border border-panel background-panel p-8 shadow-soft">
            <div className="grid gap-6">
              <div className="rounded-[28px] bg-brand-500 p-6 text-white shadow-xl">
                <div className="flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-brand-100">Featured outcome</div>
                <h2 className="mt-4 text-3xl font-semibold">92% placement rate</h2>
                <p className="mt-3 max-w-md text-sm text-brand-100/90">Explore top colleges with industry-ready programs and high student success metrics.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] border border-panel background-panel p-5 shadow-soft">
                  <Users className="h-6 w-6 text-brand-500" />
                  <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">4.6</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Average campus rating</p>
                </div>
                <div className="rounded-[28px] border border-panel background-panel p-5 shadow-soft">
                  <ShieldCheck className="h-6 w-6 text-brand-500" />
                  <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">15</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Top national rankings</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Featured colleges</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">High performing programs</h2>
            </div>
            <Link href="/colleges" onClick={resetFilters} className="text-sm font-semibold text-brand-600 hover:text-brand-500">
              View all colleges &rarr;
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featured.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
