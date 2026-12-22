'use client';

import React from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/stores/useAuthStore';
import { useFeedStore } from '@/stores/useFeedStore';
import { useFocusStore } from '@/stores/useFocusStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function AccountOverviewPage() {
  const user = useAuthStore((s) => s.user);
  const { posts, likedIds, savedIds } = useFeedStore();
  const { activeMode, interestsByMode } = useFocusStore();
  const { followers, following, achievements } = useProfileStore();

  return (
    <ProfileShell title="Account Overview">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Account</p>
          <p className="mt-1 text-base font-bold">{user?.fullName ?? 'VYBE Creator'}</p>
          <p className="text-xs text-zinc-500">@{user?.username ?? 'vybe_user'}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Social Graph</p>
          <p className="mt-1 text-base font-bold">
            {followers.length} Followers • {following.length} Following
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Content &amp; Reactions</p>
          <p className="mt-1 text-base font-bold">
            {posts.length} Posts • {likedIds.length} VYBEs • {savedIds.length} Saved
          </p>
        </Card>
      </div>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-xs text-zinc-400">Active Focus Mode</p>
          <p className="text-base font-bold capitalize text-violet-300">{activeMode}</p>
          <p className="text-xs text-zinc-400">
            Interests: {(interestsByMode[activeMode] ?? []).join(', ')}
          </p>
        </div>
        <Link href="/settings">
          <Button size="sm" variant="secondary">Manage in Settings</Button>
        </Link>
      </Card>

      <Card className="p-5 text-xs text-zinc-400">
        Unlocked Achievements: {achievements.filter((a) => a.unlocked).length} / {achievements.length}
      </Card>
    </ProfileShell>
  );
}
