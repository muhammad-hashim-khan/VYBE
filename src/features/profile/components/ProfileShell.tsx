'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

const PROFILE_LINKS = [
  { label: 'Profile', href: '/profile' },
  { label: 'Overview', href: '/profile/overview' },
  { label: 'Posts', href: '/profile/posts' },
  { label: 'Reels', href: '/profile/reels' },
  { label: 'Media', href: '/profile/media' },
  { label: 'Saved', href: '/profile/saved' },
  { label: 'Liked', href: '/profile/liked' },
  { label: 'Tagged', href: '/profile/tagged' },
  { label: 'Mentions', href: '/profile/mentions' },
  { label: 'Achievements', href: '/profile/achievements' },
  { label: 'Activity', href: '/profile/activity' },
];

export function ProfileShell({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#050507] px-4 py-6 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          {title && <h1 className="text-lg font-bold">{title}</h1>}
        </div>

        <nav className="flex gap-1.5 overflow-x-auto pb-1">
          {PROFILE_LINKS.map((item) => {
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
