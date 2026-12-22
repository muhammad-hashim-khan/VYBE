'use client';

import React from 'react';
import Link from 'next/link';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function MessageRequestsPage() {
  const { requests, respondRequest } = useMessagesStore();

  return (
    <MessagesShell title="Message Requests">
      {requests.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No incoming requests.</Card>
      ) : (
        <div className="space-y-3">
          {requests.map((req) => (
            <Card key={req.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <Link href={`/u/${req.senderHandle}`} className="text-sm font-semibold hover:underline">
                  {req.senderName} (@{req.senderHandle})
                </Link>
                <p className="text-xs text-zinc-400">{req.message}</p>
                <p className="text-[11px] text-zinc-500">{req.timestamp} • {req.status}</p>
              </div>
              {req.status === 'Pending' && (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => respondRequest(req.id, true)}>Accept</Button>
                  <Button size="sm" variant="secondary" onClick={() => respondRequest(req.id, false)}>Decline</Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </MessagesShell>
  );
}
