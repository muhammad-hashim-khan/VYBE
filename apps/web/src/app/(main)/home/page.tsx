'use client';

import React, { useEffect } from 'react';
import { RefreshCw, SlidersHorizontal } from 'lucide-react';
import { MainAppShell } from '@/components/layout/MainAppShell';
import { StoriesBar } from '@/features/feed/components/StoriesBar';
import { PostCard } from '@/features/feed/components/PostCard';
import { RightSidebar } from '@/features/feed/components/RightSidebar';
import { useFeedStore } from '@/stores/useFeedStore';
import { Button, Card, Skeleton, Tabs, Toast } from '@/components/ui';

export default function HomePage() {
  const {
    feedMode,
    posts,
    hiddenPostIds,
    isLoading,
    error,
    toastMessage,
    setFeedMode,
    refreshFeed,
    simulateError,
    clearToast,
  } = useFeedStore();

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(clearToast, 2500);
    return () => clearTimeout(t);
  }, [toastMessage, clearToast]);

  const visiblePosts = posts
    .filter((p) => !hiddenPostIds.includes(p.id))
    .filter((p) => (feedMode === 'following' ? p.isFollowing : true));

  return (
    <MainAppShell rightSidebar={<RightSidebar />}>
      <div className="space-y-6">
        <StoriesBar />

        {/* Feed Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs
            items={[
              { id: 'recommended', label: 'Recommended' },
              { id: 'following', label: 'Following' },
            ]}
            activeId={feedMode}
            onChange={(id) => setFeedMode(id as 'recommended' | 'following')}
          />

          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={refreshFeed} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
              Refresh
            </Button>
            <Button size="sm" variant="ghost" onClick={simulateError} leftIcon={<SlidersHorizontal className="h-3.5 w-3.5" />}>
              Test Error
            </Button>
          </div>
        </div>

        {/* Feed States */}
        {error ? (
          <Card className="space-y-3 text-center">
            <p className="text-sm text-red-400">{error}</p>
            <Button size="sm" onClick={refreshFeed}>
              Retry
            </Button>
          </Card>
        ) : isLoading ? (
          <div className="space-y-4">
            <Card className="space-y-3">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-20 w-full" />
            </Card>
            <Card className="space-y-3">
              <Skeleton className="h-5 w-1/4" />
              <Skeleton className="h-24 w-full" />
            </Card>
          </div>
        ) : visiblePosts.length === 0 ? (
          <Card className="space-y-2 py-10 text-center">
            <p className="text-sm font-semibold text-zinc-200">You&apos;re all caught up</p>
            <p className="text-xs text-zinc-400">
              No posts match this view right now. Try switching feeds or refreshing.
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>

      <Toast message={toastMessage ?? ''} visible={Boolean(toastMessage)} />
    </MainAppShell>
  );
}
