'use client';

import React, { use } from 'react';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function MembershipRequestsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { requests, respondRequest } = useCommunityStore();
  const list = requests.filter((r) => r.communityId === id);

  return (
    <CommunityShell communityId={id}>
      {list.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No membership requests.</Card>
      ) : (
        <div className="space-y-3">
          {list.map((r) => (
            <Card key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="text-sm font-semibold">{r.applicantName} (@{r.applicantHandle})</p>
                <p className="text-xs text-zinc-400">{r.note}</p>
                <p className="text-[11px] text-zinc-500">{r.date} • {r.status}</p>
              </div>
              {r.status === 'Pending' && (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => respondRequest(r.id, true)}>Approve</Button>
                  <Button size="sm" variant="secondary" onClick={() => respondRequest(r.id, false)}>Reject</Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </CommunityShell>
  );
}
