'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { PostCard } from '@/features/feed/components/PostCard';
import { Button } from '@/components/ui/Button';
import type { FeedPost } from '@/types/vybe';

export default function FinalPreviewPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const { composer, saveDraft } = useCreateStore();

  const previewPost: FeedPost = {
    id: 'preview_post',
    authorName: user?.fullName ?? 'You',
    authorHandle: user?.username ?? 'vybe_user',
    timestamp: 'Preview',
    category: 'For You',
    contentType: composer.contentType,
    contextLabel: `Create Studio Preview • ${composer.visibility}`,
    contentWarning: composer.contentWarning || undefined,
    text: `${composer.caption || composer.text || 'Your post content...'} ${composer.hashtags.join(' ')}`.trim(),
    media: composer.media.length > 0 ? composer.media : undefined,
    audio: composer.audio,
    likeCount: 0,
    commentCount: 0,
  };

  return (
    <CreateShell title="Final Preview" subtitle="Review how your post will appear in the VYBE feed.">
      <div className="mx-auto max-w-xl space-y-4">
        <PostCard post={previewPost} />
        <div className="flex justify-between">
          <Button variant="secondary" onClick={() => saveDraft()}>
            Save as Draft
          </Button>
          <Button onClick={() => router.push('/create/publish')}>Continue to Publish</Button>
        </div>
      </div>
    </CreateShell>
  );
}
