'use client';

import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { DISCOVERY_ITEMS } from '@/features/explore/data/exploreMockData';
import type { DiscoveryContentType, DiscoveryItem } from '@/types/explore';
import { useExploreStore } from '@/stores/useExploreStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const CONTENT_TYPES: DiscoveryContentType[] = [
  'All',
  'Image',
  'Discussion',
  'Educational',
  'Tech Update',
  'Video',
];

export function DiscoveryGrid() {
  const {
    selectedCategory,
    contentType,
    sortBy,
    onlyFollowed,
    onlyInterests,
    preferredInterests,
    setContentType,
    setSortBy,
    setOnlyFollowed,
    setOnlyInterests,
    clearFilters,
  } = useExploreStore();

  const [activeItem, setActiveItem] = useState<DiscoveryItem | null>(null);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const filtered = DISCOVERY_ITEMS.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (contentType !== 'All' && item.contentType !== contentType) return false;
    if (onlyFollowed && !item.isFollowingAuthor) return false;
    if (onlyInterests && !preferredInterests.includes(item.category)) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'featured') return Number(b.isFeatured) - Number(a.isFeatured);
    return a.id.localeCompare(b.id);
  });

  return (
    <section className="space-y-4">
      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B0C10] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Content type"
            value={contentType}
            onChange={(e) => setContentType(e.target.value as DiscoveryContentType)}
            className="h-8 rounded-lg border border-white/10 bg-[#050507] px-2.5 text-xs text-zinc-200"
          >
            {CONTENT_TYPES.map((t) => (
              <option key={t} value={t}>
                Type: {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort order"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'recent')}
            className="h-8 rounded-lg border border-white/10 bg-[#050507] px-2.5 text-xs text-zinc-200"
          >
            <option value="featured">Featured First</option>
            <option value="recent">Recently Added</option>
          </select>

          <button
            type="button"
            onClick={() => setOnlyFollowed(!onlyFollowed)}
            className={`h-8 rounded-lg px-2.5 text-xs font-medium ${
              onlyFollowed
                ? 'bg-violet-600 text-white'
                : 'border border-white/10 bg-[#050507] text-zinc-400'
            }`}
          >
            Followed Creators
          </button>

          <button
            type="button"
            onClick={() => setOnlyInterests(!onlyInterests)}
            className={`h-8 rounded-lg px-2.5 text-xs font-medium ${
              onlyInterests
                ? 'bg-violet-600 text-white'
                : 'border border-white/10 bg-[#050507] text-zinc-400'
            }`}
          >
            My Interests
          </button>
        </div>

        <Button size="sm" variant="ghost" onClick={clearFilters}>
          Clear Filters
        </Button>
      </div>

      {/* Grid or Empty State */}
      {filtered.length === 0 ? (
        <Card className="space-y-3 py-10 text-center">
          <p className="text-sm font-semibold text-zinc-200">No discovery items match these filters</p>
          <p className="text-xs text-zinc-400">Try clearing your filters or selecting another category.</p>
          <Button size="sm" onClick={clearFilters}>
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((item) => {
            const revealed = revealedIds.includes(item.id);
            return (
              <Card key={item.id} className="flex flex-col justify-between space-y-3 p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-violet-300">{item.contextLabel}</span>
                    <span className="text-zinc-500">{item.timestamp}</span>
                  </div>

                  {item.contentWarning && !revealed ? (
                    <div className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                      <span className="flex items-center gap-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                        {item.contentWarning}
                      </span>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setRevealedIds((prev) => [...prev, item.id])}
                      >
                        Show
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-sm font-semibold text-zinc-100">{item.title}</h3>
                      <p className="text-xs leading-relaxed text-zinc-400">{item.summary}</p>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                  <span className="text-zinc-400">
                    {item.authorName} • {item.contentType}
                  </span>
                  <Button size="sm" variant="secondary" onClick={() => setActiveItem(item)}>
                    Open
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-[#14161F] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-violet-300">{activeItem.contextLabel}</span>
              <button onClick={() => setActiveItem(null)} className="text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="text-lg font-bold text-zinc-100">{activeItem.title}</h3>
            <p className="text-sm leading-relaxed text-zinc-300">{activeItem.summary}</p>
            <p className="text-xs text-zinc-500">
              By {activeItem.authorName} (@{activeItem.authorHandle}) • {activeItem.category}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
