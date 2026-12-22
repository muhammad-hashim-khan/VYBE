'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { ConnectShell } from '@/features/connect/components/ConnectShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function ConnectDashboardPage() {
  const { communities, events, toggleJoin } = useCommunityStore();
  const [query, setQuery] = useState('');

  const filtered = communities.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );
  const joinedCount = communities.filter((c) => c.isJoined).length;

  return (
    <ConnectShell title="Connect & Communities" subtitle="Build meaningful connections and communities.">
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Joined Communities</p>
          <p className="mt-1 text-2xl font-bold">{joinedCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Total Communities</p>
          <p className="mt-1 text-2xl font-bold">{communities.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Upcoming Events</p>
          <p className="mt-1 text-2xl font-bold">{events.filter((e) => !e.isPast).length}</p>
        </Card>
      </div>

      <Input placeholder="Search communities..." value={query} onChange={(e) => setQuery(e.target.value)} />

      <div className="grid gap-4 md:grid-cols-3">
        {filtered.map((c) => (
          <Card key={c.id} className="flex flex-col justify-between overflow-hidden p-0">
            <div>
              <div className={`h-16 bg-gradient-to-r ${c.accentFrom} ${c.accentTo}`} />
              <div className="space-y-1.5 p-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-violet-300">{c.category}</span>
                  <span className="text-zinc-500">{c.visibility}</span>
                </div>
                <Link href={`/community/${c.id}`} className="block text-base font-bold hover:underline">
                  {c.name}
                </Link>
                <p className="text-xs text-zinc-400">{c.description}</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 p-4 text-xs">
              <span className="text-zinc-500">{c.memberCount.toLocaleString()} members</span>
              <Button size="sm" variant={c.isJoined ? 'secondary' : 'primary'} onClick={() => toggleJoin(c.id)}>
                {c.isJoined ? 'Joined' : 'Join'}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </ConnectShell>
  );
}
