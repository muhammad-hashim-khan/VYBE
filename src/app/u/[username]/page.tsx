'use client';

import React, { use } from 'react';
import { useFeedStore } from '@/stores/useFeedStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { PostCard } from '@/features/feed/components/PostCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function PublicUserProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const { posts, showToast } = useFeedStore();
  const { following, blockedHandles, toggleFollowUser, blockUser } = useProfileStore();

  const isFollowing = following.some((u) => u.username === username);
  const isBlocked = blockedHandles.includes(username);
  const userPosts = posts.filter((p) => p.authorHandle === username);

  return (
    <ProfileShell title={`@${username}`}>
      {isBlocked ? (
        <Card className="py-10 text-center text-sm text-zinc-400">
          You have blocked @{username}.
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <h1 className="text-xl font-bold">@{username}</h1>
              <p className="text-xs text-zinc-400">Public VYBE Creator Profile</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={isFollowing ? 'secondary' : 'primary'}
                onClick={() => toggleFollowUser(username)}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
              <Button size="sm" variant="secondary" onClick={() => showToast('Messaging UI coming soon.')}>
                Message
              </Button>
              <Button size="sm" variant="ghost" onClick={() => showToast('Reported (UI preview).')}>
                Report
              </Button>
              <Button size="sm" variant="ghost" onClick={() => blockUser(username)}>
                Block
              </Button>
            </div>
          </Card>

          <div className="space-y-4">
            {userPosts.length > 0 ? (
              userPosts.map((p) => <PostCard key={p.id} post={p} />)
            ) : (
              <Card className="py-8 text-center text-xs text-zinc-400">
                No public posts from @{username} yet.
              </Card>
            )}
          </div>
        </div>
      )}
    </ProfileShell>
  );
}
