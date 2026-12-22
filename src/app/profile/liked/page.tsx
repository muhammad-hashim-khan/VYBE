'use client';

import React from 'react';
import { useFeedStore } from '@/stores/useFeedStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { PostCard } from '@/features/feed/components/PostCard';
import { Card } from '@/components/ui/Card';

export default function LikedContentPage() {
  const { posts, likedIds } = useFeedStore();
  const liked = posts.filter((p) => likedIds.includes(p.id));

  return (
    <ProfileShell title="Liked Content">
      {liked.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          No VYBE reactions sent yet.
        </Card>
      ) : (
        <div className="space-y-4">
          {liked.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </ProfileShell>
  );
}
