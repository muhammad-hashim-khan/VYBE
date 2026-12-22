'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ProfileConnection {
  id: string;
  name: string;
  username: string;
  bio: string;
  isFollowingBack: boolean;
  isMutual?: boolean;
}

export interface ProfileAchievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
}

export interface ProfileActivityItem {
  id: string;
  category: 'Post' | 'Reaction' | 'Comment' | 'Follow' | 'StoryForge';
  description: string;
  date: string;
}

export interface TaggedItem {
  id: string;
  authorName: string;
  authorHandle: string;
  caption: string;
  date: string;
  hidden?: boolean;
}

export interface MentionItem {
  id: string;
  source: 'Post' | 'Comment' | 'StoryForge';
  authorHandle: string;
  excerpt: string;
  href: string;
  date: string;
}

interface ProfileState {
  website: string;
  location: string;
  title: string;
  joinedDate: string;
  avatarUrl: string;
  coverUrl: string;
  visibility: 'public' | 'followers';
  followers: ProfileConnection[];
  following: ProfileConnection[];
  blockedHandles: string[];
  taggedItems: TaggedItem[];
  mentions: MentionItem[];
  achievements: ProfileAchievement[];
  activities: ProfileActivityItem[];
  updateProfile: (patch: Partial<Pick<ProfileState, 'website' | 'location' | 'title' | 'avatarUrl' | 'coverUrl' | 'visibility'>>) => void;
  toggleFollowUser: (username: string, name?: string) => void;
  removeFollower: (username: string) => void;
  blockUser: (username: string) => void;
  removeTag: (id: string) => void;
  toggleHideTag: (id: string) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      website: 'https://vybe.social',
      location: 'San Francisco, CA',
      title: 'Creative Technologist',
      joinedDate: 'December 2026',
      avatarUrl: '',
      coverUrl: '',
      visibility: 'public',
      followers: [
        { id: 'f1', name: 'Maya Lin', username: 'maya_lin', bio: 'Documentary filmmaker', isFollowingBack: true, isMutual: true },
        { id: 'f2', name: 'Omar K.', username: 'dev_omar', bio: 'Digital wellness & security', isFollowingBack: true, isMutual: true },
        { id: 'f3', name: 'Nadia Chen', username: 'nadia_lens', bio: '35mm street photography', isFollowingBack: false },
      ],
      following: [
        { id: 'fg1', name: 'Maya Lin', username: 'maya_lin', bio: 'Documentary filmmaker', isFollowingBack: true, isMutual: true },
        { id: 'fg2', name: 'Omar K.', username: 'dev_omar', bio: 'Digital wellness & security', isFollowingBack: true, isMutual: true },
        { id: 'fg3', name: 'Sara V.', username: 'sara_audio', bio: 'Open-stem sound designer', isFollowingBack: false },
      ],
      blockedHandles: [],
      taggedItems: [
        { id: 'tg1', authorName: 'Maya Lin', authorHandle: 'maya_lin', caption: 'Behind the scenes on Urban Gardens!', date: '2026-12-19' },
        { id: 'tg2', authorName: 'Sara V.', authorHandle: 'sara_audio', caption: 'Collab credit on Midnight Transit stems.', date: '2026-12-18' },
      ],
      mentions: [
        { id: 'mn1', source: 'Post', authorHandle: 'maya_lin', excerpt: 'Shoutout to @you for the garden framing!', href: '/home', date: '2026-12-19' },
        { id: 'mn2', source: 'StoryForge', authorHandle: 'sara_audio', excerpt: 'Invited you to Late-Night Synth Sessions', href: '/storyforge', date: '2026-12-18' },
      ],
      achievements: [
        { id: 'ac1', title: 'Early Creator', description: 'Joined VYBE during its foundational release.', unlocked: true, unlockedAt: '2026-12-18', progress: 100 },
        { id: 'ac2', title: 'StoryForge Collaborator', description: 'Participated in a consent-based video project.', unlocked: true, unlockedAt: '2026-12-19', progress: 100 },
        { id: 'ac3', title: 'Community Builder', description: 'Connect with 5 creators across VYBE.', unlocked: false, progress: 60 },
        { id: 'ac4', title: 'Knowledge Sharer', description: 'Publish 3 educational posts in Learn mode.', unlocked: false, progress: 33 },
      ],
      activities: [
        { id: 'act1', category: 'StoryForge', description: 'Contributed to Urban Gardens: Many Voices', date: '2026-12-20' },
        { id: 'act2', category: 'Reaction', description: 'Sent VYBE energy to @maya_lin', date: '2026-12-19' },
        { id: 'act3', category: 'Follow', description: 'Started following @sara_audio', date: '2026-12-18' },
      ],

      updateProfile: (patch) => set((s) => ({ ...s, ...patch })),

      toggleFollowUser: (username, name) =>
        set((s) => {
          const exists = s.following.some((u) => u.username === username);
          return {
            following: exists
              ? s.following.filter((u) => u.username !== username)
              : [
                  ...s.following,
                  {
                    id: `fg_${Date.now()}`,
                    name: name ?? username,
                    username,
                    bio: 'VYBE Creator',
                    isFollowingBack: true,
                  },
                ],
          };
        }),

      removeFollower: (username) =>
        set((s) => ({
          followers: s.followers.filter((f) => f.username !== username),
        })),

      blockUser: (username) =>
        set((s) => ({
          blockedHandles: s.blockedHandles.includes(username)
            ? s.blockedHandles
            : [...s.blockedHandles, username],
          following: s.following.filter((u) => u.username !== username),
          followers: s.followers.filter((u) => u.username !== username),
        })),

      removeTag: (id) =>
        set((s) => ({
          taggedItems: s.taggedItems.filter((t) => t.id !== id),
        })),

      toggleHideTag: (id) =>
        set((s) => ({
          taggedItems: s.taggedItems.map((t) => (t.id === id ? { ...t, hidden: !t.hidden } : t)),
        })),
    }),
    {
      name: 'vybe-profile-store',
    },
  ),
);
