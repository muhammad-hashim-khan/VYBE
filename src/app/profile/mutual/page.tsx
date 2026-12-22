'use client';

import React from 'react';
import Link from 'next/link';
import { useProfileStore } from '@/stores/useProfileStore';
import { useFocusStore } from '@/stores/useFocusStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Card } from '@/components/ui/Card';

export default function MutualConnectionsPage() {
  const { followers, following } = useProfileStore();
  const { activeMode, interestsByMode } = useFocusStore();

  const mutuals = followers.filter((f) => following.some((u) => u.username === f.username));

  return (
    <ProfileShell title="Mutual Connections">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <p className="text-xs text-zinc-400">Mutual Followers</p>
          <p className="mt-1 text-2xl font-bold">{mutuals.length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-zinc-400">Shared Focus Interests ({activeMode})</p>
          <p className="mt-1 text-sm font-semibold text-violet-300">
            {(interestsByMode[activeMode] ?? []).slice(0, 3).join(', ')}
          </p>
        </Card>
      </div>

      <div className="space-y-3">
        {mutuals.map((m) => (
          <Card key={m.id} className="flex items-center justify-between p-4">
            <Link href={`/u/${m.username}`} className="hover:underline">
              <p className="text-sm font-semibold">{m.name}</p>
              <p className="text-xs text-zinc-400">@{m.username} • {m.bio}</p>
            </Link>
            <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs text-violet-300">
              Mutual
            </span>
          </Card>
        ))}
      </div>
    </ProfileShell>
  );
}
