'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useNotificationStore } from '@/stores/useNotificationStore';

const NOTIF_NAV = [
  { label: 'Overview', href: '/notifications' },
  { label: 'All', href: '/notifications/all' },
  { label: 'Reactions', href: '/notifications/reactions' },
  { label: 'Comments', href: '/notifications/comments' },
  { label: 'Followers', href: '/notifications/followers' },
  { label: 'Invitations', href: '/notifications/invitations' },
  { label: 'Settings', href: '/notifications/settings' },
];

export function NotificationsShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const unreadCount = useNotificationStore(
    (s) => s.notifications.filter((n) => !n.isRead).length,
  );

  return (
    <div className="min-h-screen bg-[#050507] px-4 py-6 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <div className="mt-1 flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
              {unreadCount > 0 && (
                <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  {unreadCount} unread
                </span>
              )}
            </div>
          </div>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto pb-1">
          {NOTIF_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {children}
      </div>
    </div>
  );
}
