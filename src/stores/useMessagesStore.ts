'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Conversation,
  Message,
  MessageAttachment,
  MessageRequest,
  MessagingPreferences,
} from '@/types/messages';

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_1',
    isGroup: false,
    title: 'Maya Lin',
    handle: 'maya_lin',
    online: true,
    unreadCount: 2,
    isPinned: true,
    isArchived: false,
    lastMessage: 'Sent over the Urban Gardens rough cut: https://vybe.social/storyforge',
    lastTimestamp: '10m ago',
  },
  {
    id: 'conv_2',
    isGroup: false,
    title: 'Omar K.',
    handle: 'dev_omar',
    online: false,
    unreadCount: 0,
    isPinned: false,
    isArchived: false,
    lastMessage: 'Let me know what you think about the discovery weights.',
    lastTimestamp: '2h ago',
  },
  {
    id: 'grp_1',
    isGroup: true,
    title: 'Ethical Creators',
    description: 'Collaborating on consent-first video workflows.',
    members: [
      { name: 'Maya Lin', handle: 'maya_lin', role: 'Admin' },
      { name: 'Sara V.', handle: 'sara_audio', role: 'Member' },
      { name: 'You', handle: 'vybe_user', role: 'Member' },
    ],
    unreadCount: 1,
    isPinned: false,
    isArchived: false,
    lastMessage: 'Sara V.: New stem pack is ready for testing!',
    lastTimestamp: '1h ago',
  },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'm1',
    conversationId: 'conv_1',
    senderName: 'Maya Lin',
    senderHandle: 'maya_lin',
    isOwn: false,
    text: 'Hey! Sent over the Urban Gardens rough cut: https://vybe.social/storyforge',
    timestamp: '10:15 AM',
    dateGroup: 'Today',
    status: 'read',
    reactions: ['✨'],
  },
  {
    id: 'm2',
    conversationId: 'conv_1',
    senderName: 'You',
    senderHandle: 'vybe_user',
    isOwn: true,
    text: 'Awesome, reviewing it now!',
    timestamp: '10:18 AM',
    dateGroup: 'Today',
    status: 'read',
    reactions: [],
  },
  {
    id: 'm3',
    conversationId: 'grp_1',
    senderName: 'Sara V.',
    senderHandle: 'sara_audio',
    isOwn: false,
    text: 'New stem pack is ready for testing!',
    timestamp: '9:30 AM',
    dateGroup: 'Today',
    status: 'read',
    reactions: ['🎧'],
  },
];

const INITIAL_REQUESTS: MessageRequest[] = [
  {
    id: 'req_1',
    senderName: 'Nadia Chen',
    senderHandle: 'nadia_lens',
    message: 'Hi! Would love to collaborate on a 35mm photo essay.',
    timestamp: '3h ago',
    status: 'Pending',
  },
];

interface MessagesState {
  conversations: Conversation[];
  messages: Message[];
  requests: MessageRequest[];
  preferences: MessagingPreferences;
  sendMessage: (
    conversationId: string,
    text: string,
    replyToText?: string,
    attachment?: MessageAttachment,
  ) => void;
  editMessage: (messageId: string, newText: string) => void;
  deleteMessage: (messageId: string) => void;
  toggleReaction: (messageId: string, emoji: string) => void;
  markAsRead: (conversationId: string) => void;
  togglePin: (conversationId: string) => void;
  toggleArchive: (conversationId: string) => void;
  deleteConversation: (conversationId: string) => void;
  startConversation: (title: string, handle: string) => string;
  createGroup: (title: string, description: string, members: { name: string; handle: string }[]) => string;
  leaveGroup: (groupId: string) => void;
  respondRequest: (requestId: string, accept: boolean) => void;
  updatePreferences: (patch: Partial<MessagingPreferences>) => void;
}

export const useMessagesStore = create<MessagesState>()(
  persist(
    (set, get) => ({
      conversations: INITIAL_CONVERSATIONS,
      messages: INITIAL_MESSAGES,
      requests: INITIAL_REQUESTS,
      preferences: {
        notifications: true,
        readReceipts: true,
        showOnlineStatus: true,
        allowRequestsFrom: 'everyone',
        autoDownloadMedia: true,
      },

      sendMessage: (conversationId, text, replyToText, attachment) => {
        const trimmed = text.trim();
        if (!trimmed && !attachment) return;
        const msg: Message = {
          id: `msg_${Date.now()}`,
          conversationId,
          senderName: 'You',
          senderHandle: 'vybe_user',
          isOwn: true,
          text: trimmed,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          dateGroup: 'Today',
          status: 'delivered',
          replyToText,
          reactions: [],
          attachment,
        };
        set((s) => ({
          messages: [...s.messages, msg],
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? { ...c, lastMessage: trimmed || 'Shared media', lastTimestamp: 'Just now' }
              : c,
          ),
        }));
      },

      editMessage: (messageId, newText) =>
        set((s) => ({
          messages: s.messages.map((m) =>
            m.id === messageId ? { ...m, text: newText.trim() || m.text } : m,
          ),
        })),

      deleteMessage: (messageId) =>
        set((s) => ({
          messages: s.messages.filter((m) => m.id !== messageId),
        })),

      toggleReaction: (messageId, emoji) =>
        set((s) => ({
          messages: s.messages.map((m) => {
            if (m.id !== messageId) return m;
            const exists = m.reactions.includes(emoji);
            return {
              ...m,
              reactions: exists ? m.reactions.filter((r) => r !== emoji) : [...m.reactions, emoji],
            };
          }),
        })),

      markAsRead: (conversationId) =>
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId ? { ...c, unreadCount: 0 } : c,
          ),
        })),

      togglePin: (conversationId) =>
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId ? { ...c, isPinned: !c.isPinned } : c,
          ),
        })),

      toggleArchive: (conversationId) =>
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId ? { ...c, isArchived: !c.isArchived } : c,
          ),
        })),

      deleteConversation: (conversationId) =>
        set((s) => ({
          conversations: s.conversations.filter((c) => c.id !== conversationId),
          messages: s.messages.filter((m) => m.conversationId !== conversationId),
        })),

      startConversation: (title, handle) => {
        const existing = get().conversations.find((c) => !c.isGroup && c.handle === handle);
        if (existing) return existing.id;
        const id = `conv_${Date.now()}`;
        set((s) => ({
          conversations: [
            {
              id,
              isGroup: false,
              title,
              handle,
              online: true,
              unreadCount: 0,
              isPinned: false,
              isArchived: false,
              lastMessage: 'Conversation started',
              lastTimestamp: 'Just now',
            },
            ...s.conversations,
          ],
        }));
        return id;
      },

      createGroup: (title, description, members) => {
        const id = `grp_${Date.now()}`;
        set((s) => ({
          conversations: [
            {
              id,
              isGroup: true,
              title,
              description,
              members: [
                { name: 'You', handle: 'vybe_user', role: 'Admin' },
                ...members.map((m) => ({ ...m, role: 'Member' as const })),
              ],
              unreadCount: 0,
              isPinned: false,
              isArchived: false,
              lastMessage: 'Group created',
              lastTimestamp: 'Just now',
            },
            ...s.conversations,
          ],
        }));
        return id;
      },

      leaveGroup: (groupId) =>
        set((s) => ({
          conversations: s.conversations.filter((c) => c.id !== groupId),
        })),

      respondRequest: (requestId, accept) =>
        set((s) => {
          const req = s.requests.find((r) => r.id === requestId);
          const nextReqs = s.requests.map((r) =>
            r.id === requestId
              ? { ...r, status: (accept ? 'Accepted' : 'Declined') as 'Accepted' | 'Declined' }
              : r,
          );
          if (!accept || !req) return { requests: nextReqs };
          return {
            requests: nextReqs,
            conversations: [
              {
                id: `conv_${Date.now()}`,
                isGroup: false,
                title: req.senderName,
                handle: req.senderHandle,
                online: true,
                unreadCount: 1,
                isPinned: false,
                isArchived: false,
                lastMessage: req.message,
                lastTimestamp: req.timestamp,
              },
              ...s.conversations,
            ],
          };
        }),

      updatePreferences: (patch) =>
        set((s) => ({ preferences: { ...s.preferences, ...patch } })),
    }),
    {
      name: 'vybe-messages-store',
      partialize: (state) => ({
        conversations: state.conversations,
        requests: state.requests,
        preferences: state.preferences,
        messages: state.messages.map((m) =>
          m.attachment ? { ...m, attachment: { ...m.attachment, url: undefined } } : m,
        ),
      }),
    },
  ),
);
