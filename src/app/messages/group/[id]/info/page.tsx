'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function GroupInfoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { conversations, leaveGroup } = useMessagesStore();
  const group = conversations.find((c) => c.id === id && c.isGroup);

  if (!group) {
    return (
      <MessagesShell title="Group Info">
        <Card className="py-10 text-center text-xs text-zinc-400">Group not found.</Card>
      </MessagesShell>
    );
  }

  return (
    <MessagesShell title={group.title}>
      <Card className="space-y-4 p-6">
        <p className="text-sm text-zinc-300">{group.description || 'VYBE Group Conversation'}</p>
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase text-zinc-400">
            Members ({group.members?.length ?? 0})
          </h2>
          {group.members?.map((m) => (
            <div key={m.handle} className="flex items-center justify-between text-xs">
              <Link href={`/u/${m.handle}`} className="text-zinc-200 hover:underline">
                {m.name} (@{m.handle})
              </Link>
              <span className="text-violet-300">{m.role}</span>
            </div>
          ))}
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            leaveGroup(group.id);
            router.push('/messages');
          }}
        >
          Leave Group
        </Button>
      </Card>
    </MessagesShell>
  );
}
