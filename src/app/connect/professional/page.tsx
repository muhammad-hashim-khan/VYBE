'use client';

import React from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { ConnectShell } from '@/features/connect/components/ConnectShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ProfessionalCommunitiesPage() {
  const { communities, toggleJoin } = useCommunityStore();
  const list = communities.filter((c) => c.segment === 'professional');

  return (
    <ConnectShell title="Professional Communities" subtitle="Career networking, engineering, and design guilds.">
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((c) => (
          <Card key={c.id} className="flex items-center justify-between gap-4 p-5">
            <div>
              <Link href={`/community/${c.id}`} className="text-base font-bold hover:underline">{c.name}</Link>
              <p className="text-xs text-zinc-400">{c.description}</p>
              <p className="mt-1 text-[11px] text-zinc-500">{c.memberCount.toLocaleString()} members</p>
            </div>
            <Button size="sm" variant={c.isJoined ? 'secondary' : 'primary'} onClick={() => toggleJoin(c.id)}>
              {c.isJoined ? 'Joined' : 'Join'}
            </Button>
          </Card>
        ))}
      </div>
    </ConnectShell>
  );
}
