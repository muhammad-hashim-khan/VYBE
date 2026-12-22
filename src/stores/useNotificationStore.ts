'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { NotificationItem, NotificationPreferences } from '@/types/notification';

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    category: 'reactions',
    actorName: 'Maya Lin',
    actorHandle: 'maya_lin',
    message: 'sent a VYBE Energy Pulse to your post',
    preview: '"Wrapped a 60-second short on urban community gardens..."',
    targetHref: '/home',
    dateGroup: 'Today',
    timestamp: '10m ago',
    isRead: false,
  },
  {
    id: 'n2',
    category: 'comments',
    actorName: 'Omar K.',
    actorHandle: 'dev_omar',
    message: 'commented on your post',
    preview: '"Love the consent-first remix approach here!"',
    targetHref: '/home',
    dateGroup: 'Today',
    timestamp: '28m ago',
    isRead: false,
  },
  {
    id: 'n3',
    category: 'followers',
    actorName: 'Nadia Chen',
    actorHandle: 'nadia_lens',
    message: 'started following you',
    targetHref: '/u/nadia_lens',
    dateGroup: 'Today',
    timestamp: '1h ago',
    isRead: false,
  },
  {
    id: 'n4',
    category: 'invitations',
    actorName: 'Sara V.',
    actorHandle: 'sara_audio',
    message: 'invited you to collaborate on StoryForge: Late-Night Synth Sessions',
    targetHref: '/notifications/invitations',
    dateGroup: 'Yesterday',
    timestamp: '1d ago',
    isRead: true,
  },
  {
    id: 'n5',
    category: 'system',
    actorName: 'StoryForge',
    actorHandle: 'vybe_system',
    message: 'Your clip "Rooftop Beds Morning" was approved for processing.',
    targetHref: '/storyforge',
    dateGroup: 'Earlier',
    timestamp: '3d ago',
    isRead: true,
  },
];

const DEFAULT_PREFERENCES: NotificationPreferences = {
  inApp: {
    reactions: true,
    comments: true,
    mentions: true,
    followers: true,
    communityActivity: true,
    storyForgeActivity: true,
    messages: true,
  },
  pushEnabled: true,
  emailEnabled: false,
  muteAll: false,
  quietHoursStart: '22:00',
  quietHoursEnd: '07:00',
  hidePreviewText: false,
};

interface NotificationState {
  notifications: NotificationItem[];
  preferences: NotificationPreferences;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  dismissNotification: (id: string) => void;
  clearHistory: () => void;
  updatePreferences: (patch: Partial<NotificationPreferences>) => void;
  resetPreferences: () => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: INITIAL_NOTIFICATIONS,
      preferences: DEFAULT_PREFERENCES,

      markAsRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
        })),

      markAllAsRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, isRead: true })),
        })),

      dismissNotification: (id) =>
        set((s) => ({
          notifications: s.notifications.filter((n) => n.id !== id),
        })),

      clearHistory: () => set({ notifications: [] }),

      updatePreferences: (patch) =>
        set((s) => ({
          preferences: { ...s.preferences, ...patch },
        })),

      resetPreferences: () => set({ preferences: DEFAULT_PREFERENCES }),
    }),
    { name: 'vybe-notifications-store' },
  ),
);
