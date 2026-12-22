'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Archive, Pin, Trash2 } from 'lucide-react';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function MessagesInboxPage() {
  const { conversations, togglePin, toggleArchive, deleteConversation } = useMessagesStore();
  const [query, setQuery] = useState('');

  const active = conversations
    .filter((c) => !c.isArchived)
    .filter(
      (c) =>
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.lastMessage.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

  return (
    <MessagesShell title="Messages">
      <Input
        placeholder="Search conversations..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {active.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          No conversations found.
        </Card>
      ) : (
        <div className="space-y-3">
          {active.map((conv) => (
            <Card key={conv.id} className="flex items-center justify-between gap-4 p-4">
              <Link
                href={conv.isGroup ? `/messages/group/${conv.id}` : `/messages/${conv.id}`}
                className="min-w-0 flex-1"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-zinc-100">{conv.title}</span>
                  {conv.online && (
                    <span className="h-2 w-2 rounded-full bg-emerald-400" title="Online" />
                  )}
                  {conv.isPinned && <Pin className="h-3 w-3 text-violet-400" />}
                  {conv.unreadCount > 0 && (
                    <span className="rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-zinc-400">{conv.lastMessage}</p>
              </Link>

              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span>{conv.lastTimestamp}</span>
                <button type="button" onClick={() => togglePin(conv.id)} title="Pin" className="p-1 hover:text-white">
                  <Pin className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => toggleArchive(conv.id)} title="Archive" className="p-1 hover:text-white">
                  <Archive className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => deleteConversation(conv.id)} title="Delete" className="p-1 text-red-400">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </MessagesShell>
  );
}
