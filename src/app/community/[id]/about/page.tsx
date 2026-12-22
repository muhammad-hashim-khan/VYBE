'use client';

import React, { use } from 'react';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Card } from '@/components/ui/Card';

export default function CommunityAboutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const community = useCommunityStore((s) => s.communities.find((c) => c.id === id));

  return (
    <CommunityShell communityId={id}>
      <Card className="space-y-4 p-6">
        <h2 className="text-base font-semibold">About {community?.name}</h2>
        <p className="text-sm text-zinc-300">{community?.description}</p>
        <div className="space-y-2 border-t border-white/10 pt-4">
          <h3 className="text-xs font-semibold uppercase text-zinc-400">Community Rules</h3>
          <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-300">
            {community?.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </Card>
    </CommunityShell>
  );
}
