'use client';

import React from 'react';
import { useFeedStore } from '@/stores/useFeedStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { PostCard } from '@/features/feed/components/PostCard';
import { Card } from '@/components/ui/Card';

export default function SavedContentPage() {
  const { posts, savedIds } = useFeedStore();
  const saved = posts.filter((p) => savedIds.includes(p.id));

  return (
    <ProfileShell title="Saved Content">
      {saved.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          No saved posts yet. Bookmark any post from the Home Feed or Reels.
        </Card>
      ) : (
        <div className="space-y-4">
          {saved.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </ProfileShell>
  );
}
