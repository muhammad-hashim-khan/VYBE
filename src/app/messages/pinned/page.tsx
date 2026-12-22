'use client';

import React from 'react';
import Link from 'next/link';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function PinnedConversationsPage() {
  const { conversations, togglePin } = useMessagesStore();
  const pinned = conversations.filter((c) => c.isPinned);

  return (
    <MessagesShell title="Pinned Conversations">
      {pinned.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No pinned conversations.</Card>
      ) : (
        <div className="space-y-3">
          {pinned.map((c) => (
            <Card key={c.id} className="flex items-center justify-between p-4">
              <Link href={c.isGroup ? `/messages/group/${c.id}` : `/messages/${c.id}`} className="flex-1">
                <p className="text-sm font-semibold">{c.title}</p>
                <p className="text-xs text-zinc-400">{c.lastMessage}</p>
              </Link>
              <Button size="sm" variant="secondary" onClick={() => togglePin(c.id)}>Unpin</Button>
            </Card>
          ))}
        </div>
      )}
    </MessagesShell>
  );
}
