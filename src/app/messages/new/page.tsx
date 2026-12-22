'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProfileStore } from '@/stores/useProfileStore';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function NewConversationPage() {
  const router = useRouter();
  const followers = useProfileStore((s) => s.followers);
  const startConversation = useMessagesStore((s) => s.startConversation);
  const [query, setQuery] = useState('');

  const contacts = followers.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.username.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <MessagesShell title="Start New Conversation">
      <Input placeholder="Search contacts..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="space-y-3">
        {contacts.map((c) => (
          <Card key={c.id} className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm font-semibold">{c.name}</p>
              <p className="text-xs text-zinc-400">@{c.username} • {c.bio}</p>
            </div>
            <Button
              size="sm"
              onClick={() => {
                const id = startConversation(c.name, c.username);
                router.push(`/messages/${id}`);
              }}
            >
              Message
            </Button>
          </Card>
        ))}
      </div>
    </MessagesShell>
  );
}
