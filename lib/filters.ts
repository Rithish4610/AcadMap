import type { FilterState } from '../types';

export const filterConfig = {
  locations: ['All', 'Bengaluru, India', 'Pune, India', 'Chennai, India', 'Hyderabad, India'] as const,
  feeRanges: [
    { label: 'Under ₹10L', range: [0, 1000000] as [number, number] },
    { label: '₹10L - ₹15L', range: [1000000, 1500000] as [number, number] },
    { label: 'Above ₹15L', range: [1500000, 3000000] as [number, number] }
  ],
  ratingOptions: [0, 3.5, 4, 4.5] as const,
  courseTypes: ['All', 'Undergraduate', 'Postgraduate', 'Diploma', 'Certificate'] as const
};

export const defaultFilters: FilterState = {
  query: '',
  location: 'All',
  feeRange: [0, 3000000],
  rating: 0,
  courseType: 'All'
};
