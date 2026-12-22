'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { EXPLORE_CATEGORIES } from '@/types/explore';
import { useExploreStore } from '@/stores/useExploreStore';
import { Button } from '@/components/ui/Button';

export function ExploreHeader() {
  const {
    searchQuery,
    recentSearches,
    preferredInterests,
    setSearchQuery,
    addRecentSearch,
    clearSearch,
    toggleInterest,
  } = useExploreStore();

  const [focused, setFocused] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery);
      setFocused(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Explore &amp; Discovery</h1>
          <p className="text-xs text-zinc-400">
            Intentional discovery across creators, communities, and topics.
          </p>
        </div>

        <Button
          size="sm"
          variant="secondary"
          onClick={() => setPrefsOpen(true)}
        >
          <SlidersHorizontal className="mr-1.5 h-3.5 w-3.5" />
          Discovery Preferences
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search people, posts, topics, or communities..."
            className="h-11 w-full rounded-xl border border-white/10 bg-[#0B0C10] pl-10 pr-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </form>

        {/* Recent Searches Dropdown */}
        {focused && !searchQuery && recentSearches.length > 0 && (
          <div className="absolute left-0 right-0 top-12 z-30 rounded-xl border border-white/10 bg-[#14161F] p-3 shadow-2xl">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Recent Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onMouseDown={() => setSearchQuery(term)}
                  className="rounded-lg border border-white/10 bg-[#0B0C10] px-2.5 py-1 text-xs text-zinc-300 hover:border-violet-500/40 hover:text-white"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Discovery Preferences Modal */}
      {prefsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-[#14161F] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Discovery Preferences</h2>
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-zinc-400">
              Select topics you want prioritized when filtering by &quot;My Interests&quot;.
            </p>
            <div className="flex flex-wrap gap-2">
              {EXPLORE_CATEGORIES.filter((c) => c !== 'All').map((cat) => {
                const active = preferredInterests.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleInterest(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-violet-600 text-white'
                        : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end pt-2">
              <Button size="sm" onClick={() => setPrefsOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
