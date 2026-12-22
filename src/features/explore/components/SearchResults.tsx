'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  DISCOVERY_ITEMS,
  EXPLORE_COMMUNITIES,
  EXPLORE_CREATORS,
  EXPLORE_TOPICS,
} from '@/features/explore/data/exploreMockData';
import { useExploreStore } from '@/stores/useExploreStore';
import { CreatorCard } from '@/features/explore/components/CreatorCard';
import { CommunityCard } from '@/features/explore/components/CommunityCard';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

type SearchTab = 'All' | 'People' | 'Posts' | 'Topics' | 'Communities';

export function SearchResults() {
  const { searchQuery, clearSearch } = useExploreStore();
  const [tab, setTab] = useState<SearchTab>('All');

  const q = searchQuery.trim().toLowerCase();
  if (!q) return null;

  const people = EXPLORE_CREATORS.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.handle.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q),
  );
  const posts = DISCOVERY_ITEMS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q),
  );
  const topics = EXPLORE_TOPICS.filter(
    (t) => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q),
  );
  const communities = EXPLORE_COMMUNITIES.filter(
    (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
  );

  const total = people.length + posts.length + topics.length + communities.length;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['All', 'People', 'Posts', 'Topics', 'Communities'] as SearchTab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
              tab === t
                ? 'bg-violet-600 text-white'
                : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {total === 0 ? (
        <Card className="space-y-3 py-10 text-center">
          <p className="text-sm font-semibold text-zinc-200">
            No results found for &quot;{searchQuery}&quot;
          </p>
          <Button size="sm" variant="secondary" onClick={clearSearch}>
            Clear Search
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          {(tab === 'All' || tab === 'People') && people.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">People</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {people.map((c) => (
                  <CreatorCard key={c.id} creator={c} />
                ))}
              </div>
            </div>
          )}

          {(tab === 'All' || tab === 'Topics') && topics.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Topics</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {topics.map((t) => (
                  <Link key={t.slug} href={`/explore/topics/${t.slug}`}>
                    <Card className="p-4 hover:border-violet-500/40">
                      <p className="text-sm font-semibold text-zinc-100">{t.name}</p>
                      <p className="text-xs text-zinc-400">{t.description}</p>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {(tab === 'All' || tab === 'Communities') && communities.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Communities
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {communities.map((c) => (
                  <CommunityCard key={c.id} community={c} />
                ))}
              </div>
            </div>
          )}

          {(tab === 'All' || tab === 'Posts') && posts.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Posts</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {posts.map((p) => (
                  <Card key={p.id} className="space-y-1 p-4">
                    <p className="text-sm font-semibold text-zinc-100">{p.title}</p>
                    <p className="text-xs text-zinc-400">{p.summary}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
