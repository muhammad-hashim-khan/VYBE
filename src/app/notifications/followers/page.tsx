'use client';

import React from 'react';
import Link from 'next/link';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { NotificationsShell } from '@/features/notifications/components/NotificationsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function FollowerNotificationsPage() {
  const notifications = useNotificationStore((s) => s.notifications);
  const { following, toggleFollowUser } = useProfileStore();
  const list = notifications.filter((n) => n.category === 'followers');

  return (
    <NotificationsShell title="Followers">
      {list.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No follower notifications.</Card>
      ) : (
        <div className="space-y-3">
          {list.map((n) => {
            const isFollowing = following.some((u) => u.username === n.actorHandle);
            return (
              <Card key={n.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <Link href={`/u/${n.actorHandle}`} className="hover:underline">
                  <p className="text-sm font-semibold">{n.actorName}</p>
                  <p className="text-xs text-zinc-400">@{n.actorHandle} • {n.message} • {n.timestamp}</p>
                </Link>
                <Button
                  size="sm"
                  variant={isFollowing ? 'secondary' : 'primary'}
                  onClick={() => toggleFollowUser(n.actorHandle, n.actorName)}
                >
                  {isFollowing ? 'Following' : 'Follow Back'}
                </Button>
              </Card>
            );
          })}
        </div>
      )}
    </NotificationsShell>
  );
}
