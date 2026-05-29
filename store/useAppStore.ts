import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { defaultFilters } from '../lib/filters';
import type { College, FilterState } from '../types';

type AuthState = {
  user: { email: string } | null;
  token: string | null;
  login: (email: string) => void;
  logout: () => void;
};

type SavedState = {
  favorites: string[];
  recentSearch: string[];
  toggleFavorite: (collegeId: string) => void;
  addRecentSearch: (query: string) => void;
};

type FilterStore = {
  filters: FilterState;
  setFilters: (next: Partial<FilterState>) => void;
  resetFilters: () => void;
};

export type AppStore = AuthState & SavedState & FilterStore;

export const useAppStore = create<AppStore>()(
  devtools((set, get) => ({
    user: null,
    token: null,
    favorites: [],
    recentSearch: [],
    filters: defaultFilters,
    login: (email: string) => {
      set({ user: { email }, token: 'campusiq-demo-token' });
    },
    logout: () => {
      set({ user: null, token: null });
    },
    toggleFavorite: (collegeId: string) => {
      const favorites = get().favorites.includes(collegeId)
        ? get().favorites.filter((id) => id !== collegeId)
        : [...get().favorites, collegeId];
      set({ favorites });
      localStorage.setItem('campusiq-favorites', JSON.stringify(favorites));
    },
    addRecentSearch: (query: string) => {
      const normalized = query.trim();
      if (!normalized) return;
      const recentSearch = [normalized, ...get().recentSearch.filter((item) => item !== normalized)].slice(0, 6);
      set({ recentSearch });
      localStorage.setItem('campusiq-recent-search', JSON.stringify(recentSearch));
    },
    setFilters: (next) => set({ filters: { ...get().filters, ...next } }),
    resetFilters: () => set({ filters: defaultFilters })
  }))
);

export function hydrateStore() {
  if (typeof window === 'undefined') return;
  const favoritesRaw = window.localStorage.getItem('campusiq-favorites');
  const searchRaw = window.localStorage.getItem('campusiq-recent-search');
  useAppStore.setState({
    favorites: favoritesRaw ? JSON.parse(favoritesRaw) : [],
    recentSearch: searchRaw ? JSON.parse(searchRaw) : []
  });
}
