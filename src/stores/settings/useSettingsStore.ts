'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ActiveSession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current?: boolean;
}

export interface ConnectedApp {
  id: string;
  name: string;
  scope: string;
  connectedAt: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  status: 'Open' | 'Resolved';
  date: string;
}

interface SettingsState {
  // Privacy & Interactions
  whoCanComment: 'everyone' | 'followers' | 'none';
  whoCanMention: 'everyone' | 'followers' | 'none';
  whoCanTag: 'everyone' | 'followers' | 'none';
  allowRemix: boolean;
  allowDownloads: boolean;
  showActivityStatus: boolean;

  // Security
  twoFactorEnabled: boolean;
  loginAlerts: boolean;
  sessions: ActiveSession[];

  // Content & Wellbeing
  sensitiveContentFilter: 'standard' | 'strict' | 'off';
  hiddenWords: string[];
  feedRanking: 'balanced' | 'following_first' | 'chronological';
  dailyScreenGoalMin: number;
  breakReminderMin: number;
  quietModeEnabled: boolean;

  // Appearance & Accessibility
  themeMode: 'dark' | 'light' | 'system';
  accentColor: 'violet' | 'blue' | 'cyan' | 'pink' | 'green';
  layoutDensity: 'comfortable' | 'compact';
  fontScale: 'small' | 'normal' | 'large' | 'xlarge';
  highContrast: boolean;
  reducedMotion: boolean;
  alwaysShowCaptions: boolean;

  // Language & Regional
  displayLanguage: string;
  timezone: string;
  dateFormat: 'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY';
  timeFormat: '12h' | '24h';

  // Restrictions, Apps & Support
  mutedHandles: string[];
  restrictedHandles: string[];
  connectedApps: ConnectedApp[];
  tickets: SupportTicket[];
  toast: string | null;

  // StoryForge & Communities Settings
  storyForgeSettings: {
    whoCanInvite: 'everyone' | 'following' | 'mutual' | 'nobody';
    allowProjectDiscovery: boolean;
    allowMultipleClips: boolean;
    allowClipReplacement: boolean;
    requireExplicitConsent: boolean;
    requireOwnerApproval: boolean;
    defaultVisibility: 'Public' | 'Private';
    allowDownloads: boolean;
    notifyOnInvitations: boolean;
    notifyOnClipApproval: boolean;
  };
  communitiesSettings: {
    allowRecommendations: boolean;
    whoCanInvite: 'everyone' | 'following' | 'mutual' | 'nobody';
    showMembershipsOnProfile: boolean;
    showRole: boolean;
    whoCanMention: 'everyone' | 'following' | 'nobody';
    notifyOnEvents: boolean;
    notifyOnDiscussions: boolean;
    feedSortOrder: 'latest' | 'popular';
  };

  updateSettings: (patch: Partial<SettingsState>) => void;
  updateStoryForgeSettings: (patch: Partial<SettingsState['storyForgeSettings']>) => void;
  resetStoryForgeSettings: () => void;
  updateCommunitiesSettings: (patch: Partial<SettingsState['communitiesSettings']>) => void;
  resetCommunitiesSettings: () => void;
  addHiddenWord: (word: string) => void;
  removeHiddenWord: (word: string) => void;
  signOutOtherSessions: () => void;
  disconnectApp: (id: string) => void;
  unmuteHandle: (handle: string) => void;
  submitTicket: (subject: string, category: string) => void;
  clearToast: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      whoCanComment: 'everyone',
      whoCanMention: 'everyone',
      whoCanTag: 'followers',
      allowRemix: true,
      allowDownloads: false,
      showActivityStatus: true,

      twoFactorEnabled: false,
      loginAlerts: true,
      sessions: [
        { id: 's1', device: 'Chrome on Windows', location: 'San Francisco, US', lastActive: 'Active now', current: true },
        { id: 's2', device: 'VYBE Mobile (Android)', location: 'San Francisco, US', lastActive: '2h ago' },
      ],

      sensitiveContentFilter: 'standard',
      hiddenWords: ['spoilers', 'clickbait'],
      feedRanking: 'balanced',
      dailyScreenGoalMin: 45,
      breakReminderMin: 20,
      quietModeEnabled: false,

      themeMode: 'dark',
      accentColor: 'violet',
      layoutDensity: 'comfortable',
      fontScale: 'normal',
      highContrast: false,
      reducedMotion: false,
      alwaysShowCaptions: true,

      displayLanguage: 'English (US)',
      timezone: 'UTC-08:00 (Pacific Time)',
      dateFormat: 'YYYY-MM-DD',
      timeFormat: '12h',

      mutedHandles: ['noisy_bot'],
      restrictedHandles: [],
      connectedApps: [
        { id: 'app1', name: 'VYBE Studio Desktop', scope: 'Read profile & drafts', connectedAt: '2026-12-10' },
      ],
      tickets: [
        { id: 't1', subject: 'Question about StoryForge consent logs', category: 'StoryForge', status: 'Resolved', date: '2026-12-15' },
      ],
      toast: null,

      storyForgeSettings: {
        whoCanInvite: 'everyone',
        allowProjectDiscovery: true,
        allowMultipleClips: true,
        allowClipReplacement: true,
        requireExplicitConsent: true,
        requireOwnerApproval: true,
        defaultVisibility: 'Public',
        allowDownloads: false,
        notifyOnInvitations: true,
        notifyOnClipApproval: true,
      },
      communitiesSettings: {
        allowRecommendations: true,
        whoCanInvite: 'everyone',
        showMembershipsOnProfile: true,
        showRole: true,
        whoCanMention: 'everyone',
        notifyOnEvents: true,
        notifyOnDiscussions: true,
        feedSortOrder: 'latest',
      },

      updateSettings: (patch) => set((s) => ({ ...s, ...patch, toast: 'Settings saved.' })),
      updateStoryForgeSettings: (patch) =>
        set((s) => ({
          storyForgeSettings: { ...s.storyForgeSettings, ...patch },
          toast: 'StoryForge settings saved.',
        })),
      resetStoryForgeSettings: () =>
        set({
          storyForgeSettings: {
            whoCanInvite: 'everyone',
            allowProjectDiscovery: true,
            allowMultipleClips: true,
            allowClipReplacement: true,
            requireExplicitConsent: true,
            requireOwnerApproval: true,
            defaultVisibility: 'Public',
            allowDownloads: false,
            notifyOnInvitations: true,
            notifyOnClipApproval: true,
          },
          toast: 'StoryForge settings reset to defaults.',
        }),
      updateCommunitiesSettings: (patch) =>
        set((s) => ({
          communitiesSettings: { ...s.communitiesSettings, ...patch },
          toast: 'Communities settings saved.',
        })),
      resetCommunitiesSettings: () =>
        set({
          communitiesSettings: {
            allowRecommendations: true,
            whoCanInvite: 'everyone',
            showMembershipsOnProfile: true,
            showRole: true,
            whoCanMention: 'everyone',
            notifyOnEvents: true,
            notifyOnDiscussions: true,
            feedSortOrder: 'latest',
          },
          toast: 'Communities settings reset to defaults.',
        }),
      addHiddenWord: (word) =>
        set((s) => {
          const w = word.trim().toLowerCase();
          if (!w || s.hiddenWords.includes(w)) return s;
          return { hiddenWords: [...s.hiddenWords, w], toast: 'Hidden word added.' };
        }),
      removeHiddenWord: (word) =>
        set((s) => ({ hiddenWords: s.hiddenWords.filter((w) => w !== word) })),
      signOutOtherSessions: () =>
        set((s) => ({
          sessions: s.sessions.filter((x) => x.current),
          toast: 'Signed out of other sessions (simulated).',
        })),
      disconnectApp: (id) =>
        set((s) => ({
          connectedApps: s.connectedApps.filter((a) => a.id !== id),
          toast: 'Application disconnected.',
        })),
      unmuteHandle: (handle) =>
        set((s) => ({ mutedHandles: s.mutedHandles.filter((h) => h !== handle) })),
      submitTicket: (subject, category) =>
        set((s) => ({
          tickets: [
            { id: `t_${Date.now()}`, subject, category, status: 'Open', date: new Date().toISOString().slice(0, 10) },
            ...s.tickets,
          ],
          toast: 'Support ticket submitted (simulated).',
        })),
      clearToast: () => set({ toast: null }),
    }),
    { name: 'vybe-advanced-settings' },
  ),
);
