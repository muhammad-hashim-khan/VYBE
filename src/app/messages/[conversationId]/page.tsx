'use client';

import React, { use } from 'react';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { ChatThread } from '@/features/messages/components/ChatThread';

export default function IndividualConversationPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = use(params);
  return (
    <MessagesShell title="Conversation">
      <ChatThread conversationId={conversationId} />
    </MessagesShell>
  );
}
