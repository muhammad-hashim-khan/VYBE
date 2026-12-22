'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Card } from '@/components/ui/Card';

export default function CommunityMainPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { communities, events, discussions } = useCommunityStore();
  const community = communities.find((c) => c.id === id);
  const upcoming = events.filter((e) => e.communityId === id && !e.isPast);
  const featuredDisc = discussions.filter((d) => d.communityId === id);

  return (
    <CommunityShell communityId={id}>
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="space-y-3 p-5">
          <h2 className="text-sm font-semibold">About</h2>
          <p className="text-xs leading-relaxed text-zinc-300">{community?.description}</p>
          <h3 className="pt-2 text-xs font-semibold text-zinc-400">Rules</h3>
          <ul className="list-disc space-y-1 pl-4 text-xs text-zinc-400">
            {community?.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Card>

        <div className="space-y-4">
          <Card className="space-y-2 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Upcoming Events</h2>
              <Link href={`/community/${id}/events`} className="text-xs text-violet-400 hover:underline">View all</Link>
            </div>
            {upcoming.length === 0 ? (
              <p className="text-xs text-zinc-500">No upcoming events.</p>
            ) : (
              upcoming.map((ev) => (
                <div key={ev.id} className="text-xs">
                  <p className="font-semibold text-zinc-200">{ev.title}</p>
                  <p className="text-zinc-500">{ev.date} • {ev.time}</p>
                </div>
              ))
            )}
          </Card>

          <Card className="space-y-2 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Featured Discussions</h2>
              <Link href={`/community/${id}/discussions`} className="text-xs text-violet-400 hover:underline">View all</Link>
            </div>
            {featuredDisc.map((d) => (
              <div key={d.id} className="text-xs">
                <p className="font-semibold text-zinc-200">{d.title}</p>
                <p className="text-zinc-500">{d.repliesCount} replies • {d.likes} likes</p>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </CommunityShell>
  );
}
