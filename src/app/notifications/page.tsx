'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck, MessageCircle, Sparkles, Trash2, UserPlus, Mail } from 'lucide-react';
import type { NotificationCategory, NotificationDateGroup } from '@/types/notification';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { NotificationsShell } from '@/features/notifications/components/NotificationsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const GROUPS: NotificationDateGroup[] = ['Today', 'Yesterday', 'Earlier'];

function CategoryIcon({ category }: { category: NotificationCategory }) {
  if (category === 'reactions') return <Sparkles className="h-4 w-4 text-violet-400" />;
  if (category === 'comments') return <MessageCircle className="h-4 w-4 text-blue-400" />;
  if (category === 'followers') return <UserPlus className="h-4 w-4 text-emerald-400" />;
  if (category === 'invitations') return <Mail className="h-4 w-4 text-cyan-400" />;
  return <Bell className="h-4 w-4 text-zinc-400" />;
}

export default function NotificationsCenterPage() {
  const { notifications, markAsRead, markAllAsRead, dismissNotification } = useNotificationStore();
  const [cat, setCat] = useState<'all' | NotificationCategory>('all');

  const filtered = cat === 'all' ? notifications : notifications.filter((n) => n.category === cat);

  return (
    <NotificationsShell title="Notifications">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'reactions', 'comments', 'followers', 'invitations', 'system'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-xl px-3 py-1 text-xs font-medium capitalize ${
                cat === c ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <Button size="sm" variant="secondary" onClick={markAllAsRead}>
          <CheckCheck className="mr-1.5 h-3.5 w-3.5" /> Mark all as read
        </Button>
      </div>

      {filtered.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          You&apos;re all caught up! No notifications in this view.
        </Card>
      ) : (
        <div className="space-y-6">
          {GROUPS.map((group) => {
            const items = filtered.filter((n) => n.dateGroup === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{group}</h2>
                {items.map((n) => (
                  <Card
                    key={n.id}
                    className={`flex items-start justify-between gap-3 p-4 ${
                      !n.isRead ? 'border-violet-500/35 bg-violet-950/10' : ''
                    }`}
                  >
                    <Link
                      href={n.targetHref}
                      onClick={() => markAsRead(n.id)}
                      className="flex min-w-0 flex-1 items-start gap-3"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5">
                        <CategoryIcon category={n.category} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-200">
                          <strong className="font-semibold">{n.actorName}</strong> {n.message}
                        </p>
                        {n.preview && <p className="mt-1 truncate text-xs text-zinc-400">{n.preview}</p>}
                        <p className="mt-1 text-[11px] text-zinc-500">{n.timestamp}</p>
                      </div>
                    </Link>

                    <div className="flex items-center gap-2">
                      {!n.isRead && (
                        <button
                          type="button"
                          onClick={() => markAsRead(n.id)}
                          title="Mark as read"
                          className="h-2.5 w-2.5 rounded-full bg-violet-500"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => dismissNotification(n.id)}
                        aria-label="Dismiss"
                        className="p-1 text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </NotificationsShell>
  );
}
