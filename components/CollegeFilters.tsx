'use client';

import { useMemo, useState } from 'react';
import { filterConfig } from '../lib/filters';
import { useAppStore } from '../store/useAppStore';
import { Badge } from './ui/badge';
import Input from './ui/input';
import { Button } from './ui/button';
import { Funnel, RefreshCcw } from 'lucide-react';

export function CollegeFilters() {
  const { filters, setFilters, resetFilters, addRecentSearch, recentSearch } = useAppStore();
  const [feeIndex, setFeeIndex] = useState(0);
  const [location, setLocation] = useState(filters.location);
  const [courseType, setCourseType] = useState(filters.courseType);
  const [rating, setRating] = useState(filters.rating);
  const [query, setQuery] = useState(filters.query);

  const handleApply = () => {
    setFilters({ location, courseType, rating, feeRange: filterConfig.feeRanges[feeIndex].range, query });
    addRecentSearch(query);
  };

  const selectedFee = useMemo(() => filterConfig.feeRanges[feeIndex], [feeIndex]);

  return (
    <div className="space-y-6 rounded-[32px] border border-panel background-panel p-6 shadow-soft">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-slate-900 dark:text-white">
          <Funnel className="h-5 w-5 text-brand-500" />
          <div>
            <p className="text-sm font-semibold">Search and filters</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Refine your list in one place.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            resetFilters();
            setLocation('All');
            setFeeIndex(0);
            setCourseType('All');
            setRating(0);
            setQuery('');
          }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
        >
          <RefreshCcw className="h-4 w-4" /> Reset
        </button>
      </div>

      <div className="space-y-4">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by college name, program, or location"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            Location
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full rounded-2xl border border-panel bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:bg-slate-950 dark:text-slate-100"
            >
              {filterConfig.locations.map((locationOption) => (
                <option key={locationOption} value={locationOption}>
                  {locationOption}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            Course type
            <select
              value={courseType}
              onChange={(event) => setCourseType(event.target.value as typeof filters.courseType)}
              className="w-full rounded-2xl border border-panel bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:bg-slate-950 dark:text-slate-100"
            >
              {filterConfig.courseTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            Fee range
            <div className="grid gap-2">
              {filterConfig.feeRanges.map((option, index) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setFeeIndex(index)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${feeIndex === index ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-slate-800' : 'border-panel bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </label>
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            Minimum rating
            <select
              value={rating}
              onChange={(event) => setRating(Number(event.target.value))}
              className="w-full rounded-2xl border border-panel bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:bg-slate-950 dark:text-slate-100"
            >
              {filterConfig.ratingOptions.map((value) => (
                <option key={value} value={value}>
                  {value === 0 ? 'Any rating' : `${value}+`}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {recentSearch.length > 0 && recentSearch.map((search) => <Badge key={search}>{search}</Badge>)}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleApply}>Apply filters</Button>
        <Button type="button" className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-200 dark:text-slate-950" onClick={() => setFilters({ query, location, rating, courseType, feeRange: filterConfig.feeRanges[feeIndex].range })}>
          Save selection
        </Button>
      </div>
    </div>
  );
}
