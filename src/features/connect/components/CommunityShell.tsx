'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function CommunityShell({
  communityId,
  children,
}: {
  communityId: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { communities, toggleJoin } = useCommunityStore();
  const community = communities.find((c) => c.id === communityId);

  if (!community) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] text-zinc-100">
        <p className="text-sm text-zinc-400">Community not found.</p>
        <Link href="/connect" className="mt-4"><Button>Back to Connect</Button></Link>
      </div>
    );
  }

  const tabs = [
    { label: 'Overview', href: `/community/${communityId}` },
    { label: 'Feed', href: `/community/${communityId}/feed` },
    { label: 'Members', href: `/community/${communityId}/members` },
    { label: 'Events', href: `/community/${communityId}/events` },
    { label: 'Discussions', href: `/community/${communityId}/discussions` },
    { label: 'About', href: `/community/${communityId}/about` },
    ...(community.isAdmin
      ? [
          { label: 'Requests', href: `/community/${communityId}/requests` },
          { label: 'Edit', href: `/community/${communityId}/edit` },
          { label: 'Settings', href: `/community/${communityId}/settings` },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#050507] px-4 py-6 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link href="/connect" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Connect
        </Link>

        <Card className="overflow-hidden p-0">
          <div className={`h-24 bg-gradient-to-r ${community.accentFrom} ${community.accentTo}`} />
          <div className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <span className="text-xs font-medium text-violet-300">
                {community.category} • {community.visibility}
              </span>
              <h1 className="text-2xl font-bold">{community.name}</h1>
              <p className="text-xs text-zinc-400">
                {community.memberCount.toLocaleString()} members
              </p>
            </div>
            <Button
              size="sm"
              variant={community.isJoined ? 'secondary' : 'primary'}
              onClick={() => toggleJoin(community.id)}
            >
              {community.isJoined ? 'Joined' : 'Join Community'}
            </Button>
          </div>
        </Card>

        <nav className="flex gap-1.5 overflow-x-auto pb-1">
          {tabs.map((t) => {
            const active = pathname === t.href;
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-white'
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>

        {children}
      </div>
    </div>
  );
}
