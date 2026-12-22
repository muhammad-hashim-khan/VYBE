'use client';

import { create } from 'zustand';
import type { DiscoveryContentType, ExploreCategory } from '@/types/explore';

interface ExploreState {
  searchQuery: string;
  recentSearches: string[];
  selectedCategory: ExploreCategory;
  contentType: DiscoveryContentType;
  sortBy: 'featured' | 'recent';
  onlyFollowed: boolean;
  onlyInterests: boolean;
  preferredInterests: ExploreCategory[];
  followedCreatorIds: string[];
  joinedCommunityIds: string[];
  setSearchQuery: (q: string) => void;
  addRecentSearch: (q: string) => void;
  clearSearch: () => void;
  setSelectedCategory: (cat: ExploreCategory) => void;
  setContentType: (type: DiscoveryContentType) => void;
  setSortBy: (sort: 'featured' | 'recent') => void;
  setOnlyFollowed: (val: boolean) => void;
  setOnlyInterests: (val: boolean) => void;
  toggleInterest: (cat: ExploreCategory) => void;
  toggleFollowCreator: (id: string) => void;
  toggleJoinCommunity: (id: string) => void;
  clearFilters: () => void;
}

export const useExploreStore = create<ExploreState>((set) => ({
  searchQuery: '',
  recentSearches: ['Consent-First', 'Dark UI', 'AI Safety'],
  selectedCategory: 'All',
  contentType: 'All',
  sortBy: 'featured',
  onlyFollowed: false,
  onlyInterests: false,
  preferredInterests: ['Artificial Intelligence', 'Design', 'Technology'],
  followedCreatorIds: [],
  joinedCommunityIds: [],

  setSearchQuery: (q) => set({ searchQuery: q }),
  addRecentSearch: (q) =>
    set((s) => {
      const trimmed = q.trim();
      if (!trimmed) return s;
      const next = [trimmed, ...s.recentSearches.filter((x) => x !== trimmed)].slice(0, 5);
      return { recentSearches: next };
    }),
  clearSearch: () => set({ searchQuery: '' }),
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  setContentType: (type) => set({ contentType: type }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setOnlyFollowed: (val) => set({ onlyFollowed: val }),
  setOnlyInterests: (val) => set({ onlyInterests: val }),
  toggleInterest: (cat) =>
    set((s) => ({
      preferredInterests: s.preferredInterests.includes(cat)
        ? s.preferredInterests.filter((c) => c !== cat)
        : [...s.preferredInterests, cat],
    })),
  toggleFollowCreator: (id) =>
    set((s) => ({
      followedCreatorIds: s.followedCreatorIds.includes(id)
        ? s.followedCreatorIds.filter((x) => x !== id)
        : [...s.followedCreatorIds, id],
    })),
  toggleJoinCommunity: (id) =>
    set((s) => ({
      joinedCommunityIds: s.joinedCommunityIds.includes(id)
        ? s.joinedCommunityIds.filter((x) => x !== id)
        : [...s.joinedCommunityIds, id],
    })),
  clearFilters: () =>
    set({
      selectedCategory: 'All',
      contentType: 'All',
      sortBy: 'featured',
      onlyFollowed: false,
      onlyInterests: false,
    }),
}));
