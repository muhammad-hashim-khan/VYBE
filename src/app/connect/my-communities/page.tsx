'use client';

import React from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { ConnectShell } from '@/features/connect/components/ConnectShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function MyCommunitiesPage() {
  const { communities, toggleJoin } = useCommunityStore();
  const joined = communities.filter((c) => c.isJoined);

  return (
    <ConnectShell title="My Communities" subtitle="Communities you belong to or manage.">
      {joined.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          You have not joined any communities yet.
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {joined.map((c) => (
            <Card key={c.id} className="flex items-center justify-between gap-4 p-5">
              <div>
                <Link href={`/community/${c.id}`} className="text-base font-bold hover:underline">{c.name}</Link>
                <p className="text-xs text-zinc-400">{c.category} • {c.memberCount.toLocaleString()} members</p>
              </div>
              <div className="flex gap-2">
                <Link href={`/community/${c.id}`}>
                  <Button size="sm" variant="secondary">Open</Button>
                </Link>
                <Button size="sm" variant="ghost" onClick={() => toggleJoin(c.id)}>Leave</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </ConnectShell>
  );
}
