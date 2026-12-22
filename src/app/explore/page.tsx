'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, Compass, Home, Sparkles, User, Users } from 'lucide-react';
import { EXPLORE_COMMUNITIES, EXPLORE_CREATORS } from '@/features/explore/data/exploreMockData';
import { useExploreStore } from '@/stores/useExploreStore';
import { ExploreHeader } from '@/features/explore/components/ExploreHeader';
import { CategorySelector } from '@/features/explore/components/CategorySelector';
import { FeaturedDiscovery } from '@/features/explore/components/FeaturedDiscovery';
import { TrendingTopics } from '@/features/explore/components/TrendingTopics';
import { CreatorCard } from '@/features/explore/components/CreatorCard';
import { CommunityCard } from '@/features/explore/components/CommunityCard';
import { DiscoveryGrid } from '@/features/explore/components/DiscoveryGrid';
import { SearchResults } from '@/features/explore/components/SearchResults';
import { Card } from '@/components/ui/Card';

export default function ExplorePage() {
  const searchQuery = useExploreStore((s) => s.searchQuery);
  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#050507] pb-20 text-zinc-100 md:pb-8">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-4 md:px-6 md:py-6">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 flex-col md:flex">
          <div className="sticky top-6 space-y-6">
            <Link href="/home" className="flex items-center gap-2.5 px-2 text-lg font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500">
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <span>VYBE</span>
            </Link>

            <nav className="space-y-1">
              <Link
                href="/home"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              <Link
                href="/explore"
                className="flex items-center gap-3 rounded-xl bg-violet-600/20 px-3 py-2.5 text-sm font-medium text-violet-300 ring-1 ring-violet-500/30"
              >
                <Compass className="h-4 w-4" />
                <span>Explore</span>
              </Link>
            </nav>

            <Card className="space-y-2 border-violet-500/20 bg-violet-950/15 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
                <Clock className="h-4 w-4" />
                <span>Healthy Discovery</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                Explore at your own pace. No infinite autoplay or hidden popularity traps.
              </p>
            </Card>
          </div>
        </aside>

        {/* Main Discovery Content */}
        <main className="min-w-0 flex-1 space-y-8">
          <ExploreHeader />

          {isSearching ? (
            <SearchResults />
          ) : (
            <>
              <CategorySelector />
              <FeaturedDiscovery />
              <TrendingTopics />

              {/* Creator Discovery */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                  <User className="h-4 w-4 text-violet-400" />
                  <span>Creators to Discover</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {EXPLORE_CREATORS.map((creator) => (
                    <CreatorCard key={creator.id} creator={creator} />
                  ))}
                </div>
              </section>

              {/* Community Discovery */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                  <Users className="h-4 w-4 text-cyan-400" />
                  <span>Communities</span>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {EXPLORE_COMMUNITIES.map((community) => (
                    <CommunityCard key={community.id} community={community} />
                  ))}
                </div>
              </section>

              {/* Filtered Discovery Grid */}
              <DiscoveryGrid />
            </>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex h-16 items-center justify-around border-t border-white/10 bg-[#0B0C10]/95 backdrop-blur-xl md:hidden">
        <Link href="/home" className="flex flex-col items-center gap-1 text-[11px] text-zinc-400">
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>
        <Link href="/explore" className="flex flex-col items-center gap-1 text-[11px] text-violet-400">
          <Compass className="h-5 w-5" />
          <span>Explore</span>
        </Link>
      </nav>
    </div>
  );
}
