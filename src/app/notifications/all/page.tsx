'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { NotificationsShell } from '@/features/notifications/components/NotificationsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function AllNotificationsPage() {
  const { notifications, markAsRead, dismissNotification, clearHistory } = useNotificationStore();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filtered = notifications.filter((n) => {
    if (statusFilter === 'unread' && n.isRead) return false;
    if (statusFilter === 'read' && !n.isRead) return false;
    if (
      query.trim() &&
      !n.actorName.toLowerCase().includes(query.toLowerCase()) &&
      !n.message.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <NotificationsShell title="All Notifications">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex-1">
          <Input placeholder="Search notifications..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'unread' | 'read')}
          className="h-10 rounded-xl border border-white/10 bg-[#0B0C10] px-3 text-xs text-zinc-200"
        >
          <option value="all">All</option>
          <option value="unread">Unread Only</option>
          <option value="read">Read Only</option>
        </select>
        <Button size="sm" variant="ghost" onClick={clearHistory}>
          Clear All
        </Button>
      </div>

      {filtered.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No matching notifications.</Card>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((n) => (
            <Card key={n.id} className="flex items-center justify-between gap-3 p-4 text-xs">
              <Link href={n.targetHref} onClick={() => markAsRead(n.id)} className="flex-1">
                <p className="text-zinc-200">
                  <strong>{n.actorName}</strong> {n.message}
                </p>
                <p className="text-zinc-500">{n.dateGroup} • {n.timestamp}</p>
              </Link>
              <button type="button" onClick={() => dismissNotification(n.id)} className="text-zinc-500 hover:text-red-400">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </Card>
          ))}
        </div>
      )}
    </NotificationsShell>
  );
}
