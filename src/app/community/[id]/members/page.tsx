'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function CommunityMembersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const communities = useCommunityStore((s) => s.communities);
  const { following, toggleFollowUser } = useProfileStore();
  const [query, setQuery] = useState('');

  const community = communities.find((c) => c.id === id);
  const members = (community?.members ?? []).filter(
    (m) =>
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.handle.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <CommunityShell communityId={id}>
      <Input placeholder="Search members..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="space-y-3">
        {members.map((m) => {
          const isFollowing = following.some((u) => u.username === m.handle);
          return (
            <Card key={m.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <Link href={`/u/${m.handle}`} className="hover:underline">
                <p className="text-sm font-semibold">{m.name} (@{m.handle})</p>
                <p className="text-xs text-violet-300">{m.role} • Joined {m.joinedAt}</p>
              </Link>
              <Button
                size="sm"
                variant={isFollowing ? 'secondary' : 'primary'}
                onClick={() => toggleFollowUser(m.handle, m.name)}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            </Card>
          );
        })}
      </div>
    </CommunityShell>
  );
}
