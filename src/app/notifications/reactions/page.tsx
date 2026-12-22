'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { NotificationsShell } from '@/features/notifications/components/NotificationsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ReactionNotificationsPage() {
  const { notifications, markAsRead } = useNotificationStore();
  const list = notifications.filter((n) => n.category === 'reactions');

  return (
    <NotificationsShell title="Reactions">
      {list.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No reaction notifications.</Card>
      ) : (
        <div className="space-y-3">
          {list.map((n) => (
            <Card key={n.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 text-violet-400" />
                <div>
                  <p className="text-xs text-zinc-200">
                    <strong>{n.actorName}</strong> {n.message}
                  </p>
                  {n.preview && <p className="mt-1 text-xs text-zinc-400">{n.preview}</p>}
                  <p className="mt-1 text-[11px] text-zinc-500">{n.timestamp}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {!n.isRead && (
                  <Button size="sm" variant="ghost" onClick={() => markAsRead(n.id)}>Mark Read</Button>
                )}
                <Link href={n.targetHref}>
                  <Button size="sm" variant="secondary">View Post</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </NotificationsShell>
  );
}
