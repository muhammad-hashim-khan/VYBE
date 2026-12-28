'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ConsentHistoryEntry, ProjectComment } from '@/types/storyforge';

export interface StoryForgeTemplate {
  id: string;
  title: string;
  category: string;
  duration: string;
  aspectRatio: '16:9' | '9:16' | '1:1' | '4:5';
  description: string;
  tracks: number;
  suggestedTransition: 'Crossfade' | 'Hard Cut' | 'Violet Pulse';
}

export const STORYFORGE_TEMPLATES: StoryForgeTemplate[] = [
  {
    id: 'tpl_college',
    title: 'Our College Memories',
    category: 'College Memories',
    duration: '1:30',
    aspectRatio: '16:9',
    description: 'Multi-contributor montage with opening title, 4 video tracks, and ambient synth bed.',
    tracks: 5,
    suggestedTransition: 'Crossfade',
  },
  {
    id: 'tpl_travel',
    title: 'Horizon Travelogue',
    category: 'Travel',
    duration: '1:00',
    aspectRatio: '9:16',
    description: 'Vertical reel template for group trips with quick-cut rhythm and location captions.',
    tracks: 4,
    suggestedTransition: 'Violet Pulse',
  },
  {
    id: 'tpl_event',
    title: 'Event Highlights',
    category: 'Events',
    duration: '2:00',
    aspectRatio: '16:9',
    description: 'Structured keynote + crowd reactions + speaker lower-thirds.',
    tracks: 5,
    suggestedTransition: 'Hard Cut',
  },
  {
    id: 'tpl_photo',
    title: 'Photo Story & Voiceover',
    category: 'Photo Stories',
    duration: '0:45',
    aspectRatio: '4:5',
    description: 'Curated still photography with subtle pan/zoom and contributor voice narration.',
    tracks: 3,
    suggestedTransition: 'Crossfade',
  },
];

const INITIAL_COMMENTS: ProjectComment[] = [
  {
    id: 'cm_1',
    projectId: 'sf_1',
    authorName: 'Maya Lin',
    authorHandle: '@maya_lin',
    message: '@dev_omar your composting walkthrough clip looks super crisp! Ready for color grading.',
    timestamp: '1h ago',
    replies: [
      {
        id: 'rep_1',
        authorName: 'Omar K.',
        authorHandle: '@dev_omar',
        message: 'Thanks! Feel free to trim the first 2 seconds if needed.',
        timestamp: '45m ago',
      },
    ],
  },
  {
    id: 'cm_2',
    projectId: 'sf_1',
    authorName: 'Nadia Chen',
    authorHandle: '@nadia_lens',
    message: 'Just uploaded the harvest basket close-up. Reviewing the consent terms now.',
    timestamp: '20m ago',
    replies: [],
  },
];

const INITIAL_CONSENT_HISTORY: ConsentHistoryEntry[] = [
  {
    id: 'ch_1',
    projectId: 'sf_1',
    clipId: 'clip_1',
    clipTitle: 'Sunrise Seedling Time-lapse',
    contributorName: 'Maya Lin',
    action: 'Granted',
    timestamp: '2026-12-11 09:30',
    note: 'Editing, attribution, and publication approved.',
  },
  {
    id: 'ch_2',
    projectId: 'sf_1',
    clipId: 'clip_2',
    clipTitle: 'Community Composting Walkthrough',
    contributorName: 'Omar K.',
    action: 'Granted',
    timestamp: '2026-12-12 14:15',
    note: 'Approved for collaborative cut.',
  },
  {
    id: 'ch_3',
    projectId: 'sf_1',
    clipId: 'clip_3',
    clipTitle: 'Harvest Basket Close-up',
    contributorName: 'Nadia Chen',
    action: 'Requested',
    timestamp: '2026-12-14 11:00',
    note: 'Awaiting contributor consent confirmation.',
  },
];

interface CollaborationState {
  comments: ProjectComment[];
  consentHistory: ConsentHistoryEntry[];
  addComment: (projectId: string, message: string, clipId?: string) => void;
  addReply: (commentId: string, message: string) => void;
  logConsentEvent: (entry: Omit<ConsentHistoryEntry, 'id' | 'timestamp'>) => void;
}

export const useStoryForgeCollaborationStore = create<CollaborationState>()(
  persist(
    (set) => ({
      comments: INITIAL_COMMENTS,
      consentHistory: INITIAL_CONSENT_HISTORY,
      addComment: (projectId, message, clipId) =>
        set((s) => ({
          comments: [
            {
              id: `cm_${Date.now()}`,
              projectId,
              clipId,
              authorName: 'Vybeofficial',
              authorHandle: '@vybeofficial',
              message,
              timestamp: 'Just now',
              replies: [],
            },
            ...s.comments,
          ],
        })),
      addReply: (commentId, message) =>
        set((s) => ({
          comments: s.comments.map((c) =>
            c.id === commentId
              ? {
                  ...c,
                  replies: [
                    ...c.replies,
                    {
                      id: `rep_${Date.now()}`,
                      authorName: 'Vybeofficial',
                      authorHandle: '@vybeofficial',
                      message,
                      timestamp: 'Just now',
                    },
                  ],
                }
              : c
          ),
        })),
      logConsentEvent: (entry) =>
        set((s) => ({
          consentHistory: [
            {
              ...entry,
              id: `ch_${Date.now()}`,
              timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
            },
            ...s.consentHistory,
          ],
        })),
    }),
    { name: 'vybe-storyforge-collab' }
  )
);
