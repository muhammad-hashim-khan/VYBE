'use client';

import React from 'react';
import { useProfileStore } from '@/stores/useProfileStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Card } from '@/components/ui/Card';

export default function BlockedUsersPage() {
  const blockedHandles = useProfileStore((s) => s.blockedHandles);

  return (
    <MessagesShell title="Blocked Users">
      {blockedHandles.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">
          You have not blocked any users.
        </Card>
      ) : (
        <div className="space-y-3">
          {blockedHandles.map((handle) => (
            <Card key={handle} className="flex items-center justify-between p-4 text-xs">
              <span>@{handle}</span>
              <span className="text-zinc-500">Blocked</span>
            </Card>
          ))}
        </div>
      )}
    </MessagesShell>
  );
}
