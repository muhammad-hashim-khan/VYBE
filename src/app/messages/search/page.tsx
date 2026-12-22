'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function SearchMessagesPage() {
  const messages = useMessagesStore((s) => s.messages);
  const [query, setQuery] = useState('');

  const matches = query.trim()
    ? messages.filter((m) => m.text.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <MessagesShell title="Search Messages">
      <Input placeholder="Search message text..." value={query} onChange={(e) => setQuery(e.target.value)} />
      {query.trim() && matches.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No matching messages.</Card>
      ) : (
        <div className="space-y-3">
          {matches.map((m) => (
            <Link key={m.id} href={`/messages/${m.conversationId}`}>
              <Card className="space-y-1 p-4 hover:border-violet-500/40">
                <p className="text-xs font-semibold text-violet-300">{m.senderName}</p>
                <p className="text-xs text-zinc-200">{m.text}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </MessagesShell>
  );
}
