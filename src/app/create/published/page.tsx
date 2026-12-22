'use client';

import React from 'react';
import { useFeedStore } from '@/stores/useFeedStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { PostCard } from '@/features/feed/components/PostCard';

export default function PublishedHistoryPage() {
  const posts = useFeedStore((s) => s.posts);

  return (
    <CreateShell title="Published Content" subtitle="All posts currently in your local VYBE feed.">
      <div className="space-y-4">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </CreateShell>
  );
}
