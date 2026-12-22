'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { NotificationsShell } from '@/features/notifications/components/NotificationsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function CommentNotificationsPage() {
  const { notifications, markAsRead, dismissNotification } = useNotificationStore();
  const list = notifications.filter((n) => n.category === 'comments');

  return (
    <NotificationsShell title="Comments & Replies">
      {list.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No comment notifications.</Card>
      ) : (
        <div className="space-y-3">
          {list.map((n) => (
            <Card key={n.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 text-blue-400" />
                <div>
                  <p className="text-xs text-zinc-200">
                    <strong>{n.actorName}</strong> {n.message}
                  </p>
                  {n.preview && <p className="mt-1 text-xs text-zinc-400">{n.preview}</p>}
                  <p className="mt-1 text-[11px] text-zinc-500">{n.timestamp}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={n.targetHref} onClick={() => markAsRead(n.id)}>
                  <Button size="sm" variant="secondary">Reply</Button>
                </Link>
                <Button size="sm" variant="ghost" onClick={() => dismissNotification(n.id)}>Dismiss</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </NotificationsShell>
  );
}
