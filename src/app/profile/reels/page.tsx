'use client';

import React from 'react';
import Link from 'next/link';
import { useFeedStore } from '@/stores/useFeedStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { PostCard } from '@/features/feed/components/PostCard';
import { Button } from '@/components/ui/Button';

export default function ProfileReelsPage() {
  const posts = useFeedStore((s) => s.posts);
  const reels = posts.filter((p) => p.contentType === 'reel' || p.contentType === 'video');

  return (
    <ProfileShell title="Profile Reels">
      <div className="flex justify-end">
        <Link href="/reels">
          <Button size="sm" variant="secondary">Open Reels Player</Button>
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {reels.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </ProfileShell>
  );
}
