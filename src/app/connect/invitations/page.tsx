'use client';

import React, { useState } from 'react';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { ConnectShell } from '@/features/connect/components/ConnectShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function CommunityInvitationsPage() {
  const { invitations, respondInvitation, cancelInvitation } = useCommunityStore();
  const [tab, setTab] = useState<'received' | 'sent'>('received');

  const list = invitations.filter((i) => i.direction === tab);

  return (
    <ConnectShell title="Community Invitations">
      <div className="flex gap-2">
        <button type="button" onClick={() => setTab('received')} className={`rounded-xl px-4 py-1.5 text-xs font-semibold ${tab === 'received' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'}`}>Received</button>
        <button type="button" onClick={() => setTab('sent')} className={`rounded-xl px-4 py-1.5 text-xs font-semibold ${tab === 'sent' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'}`}>Sent</button>
      </div>

      {list.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No {tab} invitations.</Card>
      ) : (
        <div className="space-y-3">
          {list.map((inv) => (
            <Card key={inv.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="text-sm font-semibold">{inv.communityName}</p>
                <p className="text-xs text-zinc-400">From {inv.senderName} • {inv.date} • {inv.status}</p>
              </div>
              {inv.direction === 'received' && inv.status === 'Pending' ? (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => respondInvitation(inv.id, true)}>Accept</Button>
                  <Button size="sm" variant="secondary" onClick={() => respondInvitation(inv.id, false)}>Decline</Button>
                </div>
              ) : inv.direction === 'sent' ? (
                <Button size="sm" variant="ghost" onClick={() => cancelInvitation(inv.id)}>Cancel</Button>
              ) : null}
            </Card>
          ))}
        </div>
      )}
    </ConnectShell>
  );
}
