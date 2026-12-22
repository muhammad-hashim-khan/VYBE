'use client';

import React from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { NotificationsShell } from '@/features/notifications/components/NotificationsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function InvitationNotificationsPage() {
  const { invitations: commInvites, respondInvitation: respondComm } = useCommunityStore();
  const { invitations: sfInvites, respondToInvitation: respondSf } = useStoryForgeStore();

  const receivedComm = commInvites.filter((i) => i.direction === 'received');
  const receivedSf = sfInvites.filter((i) => i.direction === 'received');

  return (
    <NotificationsShell title="Invitations">
      <div className="space-y-6">
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Community Invitations
          </h2>
          {receivedComm.map((inv) => (
            <Card key={inv.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <Link href={`/community/${inv.communityId}`} className="text-sm font-semibold hover:underline">
                  {inv.communityName}
                </Link>
                <p className="text-xs text-zinc-400">From {inv.senderName} • {inv.date} • {inv.status}</p>
              </div>
              {inv.status === 'Pending' && (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => respondComm(inv.id, true)}>Accept</Button>
                  <Button size="sm" variant="secondary" onClick={() => respondComm(inv.id, false)}>Decline</Button>
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            StoryForge Collaboration Invitations
          </h2>
          {receivedSf.map((inv) => (
            <Card key={inv.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <Link href={`/storyforge/project/${inv.projectId}`} className="text-sm font-semibold hover:underline">
                  {inv.projectTitle}
                </Link>
                <p className="text-xs text-zinc-400">From {inv.senderName} • {inv.date} • {inv.status}</p>
                <p className="text-xs text-zinc-300">&quot;{inv.message}&quot;</p>
              </div>
              {inv.status === 'Pending' && (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => respondSf(inv.id, true)}>Accept</Button>
                  <Button size="sm" variant="secondary" onClick={() => respondSf(inv.id, false)}>Decline</Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </NotificationsShell>
  );
}
