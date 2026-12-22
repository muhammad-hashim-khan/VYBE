'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

const MSG_NAV = [
  { label: 'Inbox', href: '/messages' },
  { label: 'New Chat', href: '/messages/new' },
  { label: 'New Group', href: '/messages/create-group' },
  { label: 'Requests', href: '/messages/requests' },
  { label: 'Pinned', href: '/messages/pinned' },
  { label: 'Archived', href: '/messages/archived' },
  { label: 'Search', href: '/messages/search' },
  { label: 'Blocked', href: '/messages/blocked' },
  { label: 'Settings', href: '/messages/settings' },
];

export function MessagesShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#050507] px-4 py-6 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
          </div>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto pb-1">
          {MSG_NAV.map((item) => {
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
