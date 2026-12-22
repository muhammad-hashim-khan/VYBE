'use client';

import React, { use } from 'react';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Card } from '@/components/ui/Card';

export default function SharedMediaPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = use(params);
  const messages = useMessagesStore((s) => s.messages);
  const mediaMsgs = messages.filter((m) => m.conversationId === conversationId && m.attachment);

  return (
    <MessagesShell title="Shared Media">
      {mediaMsgs.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          No shared media in this conversation yet.
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {mediaMsgs.map((m) => (
            <Card key={m.id} className="space-y-2 p-4 text-xs">
              <p className="font-semibold">{m.attachment?.label}</p>
              <p className="text-zinc-500">Shared by {m.senderName} • {m.dateGroup}</p>
            </Card>
          ))}
        </div>
      )}
    </MessagesShell>
  );
}
