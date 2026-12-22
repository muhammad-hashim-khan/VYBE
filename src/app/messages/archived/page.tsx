'use client';

import React from 'react';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ArchivedConversationsPage() {
  const { conversations, toggleArchive, deleteConversation } = useMessagesStore();
  const archived = conversations.filter((c) => c.isArchived);

  return (
    <MessagesShell title="Archived Conversations">
      {archived.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No archived conversations.</Card>
      ) : (
        <div className="space-y-3">
          {archived.map((c) => (
            <Card key={c.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-semibold">{c.title}</p>
                <p className="text-xs text-zinc-400">{c.lastMessage}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => toggleArchive(c.id)}>Restore</Button>
                <Button size="sm" variant="ghost" onClick={() => deleteConversation(c.id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </MessagesShell>
  );
}
