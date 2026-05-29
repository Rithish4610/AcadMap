'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ page, totalPages, onPageChange }: { page: number; totalPages: number; onPageChange: (next: number) => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-panel background-panel px-4 py-3 text-sm text-slate-700 shadow-soft">
      <span>
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-panel transition enabled:hover:border-brand-500 enabled:hover:text-brand-600 disabled:opacity-50"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-panel transition enabled:hover:border-brand-500 enabled:hover:text-brand-600 disabled:opacity-50"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
