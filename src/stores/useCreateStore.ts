'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AudioTrack, MediaItem, PostContentType } from '@/types/vybe';

export interface ComposerState {
  contentType: PostContentType;
  text: string;
  caption: string;
  hashtags: string[];
  media: MediaItem[];
  audio?: AudioTrack;
  visibility: 'public' | 'followers' | 'circle';
  allowComments: boolean;
  allowSharing: boolean;
  contentWarning: string;
  scheduledFor?: string;
}

export interface DraftItem extends ComposerState {
  id: string;
  updatedAt: string;
}

export interface ScheduledItem extends ComposerState {
  id: string;
  scheduledFor: string;
}

const INITIAL_COMPOSER: ComposerState = {
  contentType: 'text',
  text: '',
  caption: '',
  hashtags: ['#VYBE'],
  media: [],
  visibility: 'public',
  allowComments: true,
  allowSharing: true,
  contentWarning: '',
};

interface CreateStudioState {
  composer: ComposerState;
  drafts: DraftItem[];
  scheduled: ScheduledItem[];
  publishedPostIds: string[];
  updateComposer: (patch: Partial<ComposerState>) => void;
  resetComposer: () => void;
  saveDraft: () => string;
  loadDraft: (id: string) => void;
  deleteDraft: (id: string) => void;
  schedulePost: (dateTime: string) => string;
  cancelScheduled: (id: string) => void;
  recordPublished: (postId: string) => void;
}

export const useCreateStore = create<CreateStudioState>()(
  persist(
    (set, get) => ({
      composer: INITIAL_COMPOSER,
      drafts: [
        {
          ...INITIAL_COMPOSER,
          id: 'draft_1',
          contentType: 'text',
          text: 'Draft: Thoughts on intentional discovery and calm feeds.',
          updatedAt: '2026-12-20',
        },
      ],
      scheduled: [],
      publishedPostIds: [],

      updateComposer: (patch) =>
        set((s) => ({ composer: { ...s.composer, ...patch } })),

      resetComposer: () => set({ composer: INITIAL_COMPOSER }),

      saveDraft: () => {
        const id = `draft_${Date.now()}`;
        const draft: DraftItem = {
          ...get().composer,
          id,
          updatedAt: new Date().toISOString().slice(0, 10),
        };
        set((s) => ({ drafts: [draft, ...s.drafts] }));
        return id;
      },

      loadDraft: (id) => {
        const found = get().drafts.find((d) => d.id === id);
        if (!found) return;
        const { id: _id, updatedAt: _u, ...rest } = found;
        set({ composer: rest });
      },

      deleteDraft: (id) =>
        set((s) => ({ drafts: s.drafts.filter((d) => d.id !== id) })),

      schedulePost: (dateTime) => {
        const id = `sched_${Date.now()}`;
        const item: ScheduledItem = {
          ...get().composer,
          id,
          scheduledFor: dateTime,
        };
        set((s) => ({ scheduled: [item, ...s.scheduled] }));
        return id;
      },

      cancelScheduled: (id) =>
        set((s) => ({ scheduled: s.scheduled.filter((x) => x.id !== id) })),

      recordPublished: (postId) =>
        set((s) => ({ publishedPostIds: [postId, ...s.publishedPostIds] })),
    }),
    {
      name: 'vybe-create-studio',
      partialize: (state) => ({
        drafts: state.drafts.map((d) => ({
          ...d,
          media: d.media.map((m) => ({ ...m, url: undefined })),
        })),
        scheduled: state.scheduled.map((s) => ({
          ...s,
          media: s.media.map((m) => ({ ...m, url: undefined })),
        })),
        publishedPostIds: state.publishedPostIds,
      }),
    },
  ),
);
