'use client';

import type { College } from '../types';
import { formatCurrency } from '../lib/utils';

const rows = [
  { label: 'Location', key: 'location' },
  { label: 'Annual fees', key: 'fees' },
  { label: 'Rating', key: 'rating' },
  { label: 'National rank', key: 'rank' },
  { label: 'Popular course', key: 'course' },
  { label: 'Placement rate', key: 'placement' }
];

export function CompareTable({ colleges }: { colleges: College[] }) {
  return (
    <div className="overflow-x-auto rounded-[28px] border border-panel background-panel shadow-soft">
      <table className="min-w-[720px] w-full border-separate border-spacing-0 text-left text-sm">
        <thead>
          <tr className="bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-300">
            <th className="border-b border-panel px-6 py-4">Feature</th>
            {colleges.map((college) => (
              <th key={college.id} className="border-b border-panel px-6 py-4 text-slate-900 dark:text-slate-100">
                {college.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="even:bg-slate-50 odd:bg-white dark:even:bg-slate-950 dark:odd:bg-slate-900">
              <td className="border-b border-panel px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">{row.label}</td>
              {colleges.map((college) => {
                let value = '';
                switch (row.key) {
                  case 'location':
                    value = college.location;
                    break;
                  case 'fees':
                    value = formatCurrency(college.fees);
                    break;
                  case 'rating':
                    value = college.rating.toFixed(1);
                    break;
                  case 'rank':
                    value = `#${college.rankings.national}`;
                    break;
                  case 'course':
                    value = college.courses[0]?.name ?? 'N/A';
                    break;
                  case 'placement':
                    value = `${college.stats.placementRate}%`;
                    break;
                }
                return (
                  <td key={college.id + row.key} className="border-b border-panel px-6 py-4 text-slate-600 dark:text-slate-300">
                    {value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
