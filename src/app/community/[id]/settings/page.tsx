'use client';

import React, { use } from 'react';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Card } from '@/components/ui/Card';

export default function CommunitySettingsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { communities, updateCommunity } = useCommunityStore();
  const community = communities.find((c) => c.id === id);
  if (!community) return null;

  return (
    <CommunityShell communityId={id}>
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <h2 className="text-base font-semibold text-zinc-100">Community Settings</h2>
        <label className="flex items-center justify-between">
          <span>Require membership approval</span>
          <input
            type="checkbox"
            checked={community.requireApproval}
            onChange={(e) => updateCommunity(id, { requireApproval: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Allow members to create posts</span>
          <input
            type="checkbox"
            checked={community.allowMemberPosts}
            onChange={(e) => updateCommunity(id, { allowMemberPosts: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Allow comments</span>
          <input
            type="checkbox"
            checked={community.allowComments}
            onChange={(e) => updateCommunity(id, { allowComments: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
      </Card>
    </CommunityShell>
  );
}
