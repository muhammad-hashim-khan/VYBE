'use client';

import React, { useState } from 'react';
import { useFeedStore } from '@/stores/useFeedStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { PostCard } from '@/features/feed/components/PostCard';

export default function ProfilePostsPage() {
  const posts = useFeedStore((s) => s.posts);
  const [view, setView] = useState<'list' | 'grid'>('list');

  return (
    <ProfileShell title="Published Posts">
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setView('list')}
          className={`rounded-lg px-3 py-1 text-xs ${view === 'list' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'}`}
        >
          List
        </button>
        <button
          type="button"
          onClick={() => setView('grid')}
          className={`rounded-lg px-3 py-1 text-xs ${view === 'grid' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'}`}
        >
          Grid
        </button>
      </div>
      <div className={view === 'grid' ? 'grid gap-4 md:grid-cols-2' : 'space-y-4'}>
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </ProfileShell>
  );
}
