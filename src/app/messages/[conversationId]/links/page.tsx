'use client';

import React, { use } from 'react';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function SharedLinksPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = use(params);
  const messages = useMessagesStore((s) => s.messages);
  const linkMsgs = messages.filter(
    (m) => m.conversationId === conversationId && /https?:\/\/\S+/.test(m.text),
  );

  return (
    <MessagesShell title="Shared Links">
      {linkMsgs.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          No shared links in this conversation.
        </Card>
      ) : (
        <div className="space-y-3">
          {linkMsgs.map((m) => {
            const url = m.text.match(/https?:\/\/\S+/)?.[0] ?? '';
            return (
              <Card key={m.id} className="flex items-center justify-between gap-3 p-4 text-xs">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-violet-300">{url}</p>
                  <p className="text-zinc-500">Shared by {m.senderName}</p>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => navigator.clipboard?.writeText(url)}
                >
                  Copy
                </Button>
              </Card>
            );
          })}
        </div>
      )}
    </MessagesShell>
  );
}
