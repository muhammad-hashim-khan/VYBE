'use client';

import React, { use } from 'react';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { ChatThread } from '@/features/messages/components/ChatThread';

export default function GroupConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return (
    <MessagesShell title="Group Conversation">
      <ChatThread conversationId={id} />
    </MessagesShell>
  );
}
