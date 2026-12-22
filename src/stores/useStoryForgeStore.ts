'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ModerationStatus,
  ProjectCategory,
  ProjectStatus,
  StoryForgeActivity,
  StoryForgeClip,
  StoryForgeInvitation,
  StoryForgeProject,
} from '@/types/storyforge';

const INITIAL_PROJECTS: StoryForgeProject[] = [
  {
    id: 'sf_1',
    title: 'Urban Gardens: Many Voices',
    description: 'A collaborative short documentary featuring local community growers.',
    category: 'Community',
    visibility: 'Public',
    deadline: '2027-01-15',
    status: 'Collecting Clips',
    ownerName: 'Maya Lin',
    ownerHandle: 'maya_lin',
    isOwnedByMe: true,
    maxContributors: 8,
    maxClipsPerContributor: 2,
    maxClipDurationSec: 60,
    allowedFormats: ['MP4', 'MOV', 'WebM'],
    requireApproval: true,
    createdAt: '2026-12-10',
    updatedAt: '2h ago',
    progressPercent: 55,
    transitionStyle: 'Crossfade',
    contributors: [
      {
        id: 'c1',
        name: 'Maya Lin',
        username: 'maya_lin',
        role: 'Owner',
        invitationStatus: 'Accepted',
        submittedClipsCount: 1,
        consentStatus: 'Approved',
      },
      {
        id: 'c2',
        name: 'Omar K.',
        username: 'dev_omar',
        role: 'Contributor',
        invitationStatus: 'Accepted',
        submittedClipsCount: 1,
        consentStatus: 'Approved',
      },
      {
        id: 'c3',
        name: 'Nadia Chen',
        username: 'nadia_lens',
        role: 'Contributor',
        invitationStatus: 'Accepted',
        submittedClipsCount: 1,
        consentStatus: 'Pending',
      },
    ],
  },
  {
    id: 'sf_2',
    title: 'Late-Night Synth Sessions',
    description: 'Audio-visualizers contributed by motion designers around Sara’s stem pack.',
    category: 'Creative Projects',
    visibility: 'Public',
    deadline: '2027-01-20',
    status: 'Published',
    ownerName: 'Sara V.',
    ownerHandle: 'sara_audio',
    isOwnedByMe: false,
    maxContributors: 6,
    maxClipsPerContributor: 2,
    maxClipDurationSec: 45,
    allowedFormats: ['MP4', 'WebM'],
    requireApproval: true,
    createdAt: '2026-12-01',
    updatedAt: '1d ago',
    progressPercent: 100,
    transitionStyle: 'Violet Pulse',
    contributors: [
      {
        id: 'c4',
        name: 'Sara V.',
        username: 'sara_audio',
        role: 'Owner',
        invitationStatus: 'Accepted',
        submittedClipsCount: 1,
        consentStatus: 'Approved',
      },
      {
        id: 'c5',
        name: 'Kofi A.',
        username: 'kofi_motion',
        role: 'Contributor',
        invitationStatus: 'Accepted',
        submittedClipsCount: 1,
        consentStatus: 'Approved',
      },
    ],
  },
];

const INITIAL_CLIPS: StoryForgeClip[] = [
  {
    id: 'clip_1',
    projectId: 'sf_1',
    contributorId: 'c1',
    contributorName: 'Maya Lin',
    contributorHandle: 'maya_lin',
    title: 'Rooftop Beds Morning',
    description: 'Opening wide shot of the community garden.',
    duration: '0:22',
    uploadDate: '2026-12-18',
    consentStatus: 'Approved',
    consentDate: '2026-12-18',
    moderationStatus: 'Approved',
    order: 1,
  },
  {
    id: 'clip_2',
    projectId: 'sf_1',
    contributorId: 'c2',
    contributorName: 'Omar K.',
    contributorHandle: 'dev_omar',
    title: 'Compost & Soil Prep',
    duration: '0:18',
    uploadDate: '2026-12-19',
    consentStatus: 'Approved',
    consentDate: '2026-12-19',
    moderationStatus: 'Approved',
    order: 2,
  },
  {
    id: 'clip_3',
    projectId: 'sf_1',
    contributorId: 'c3',
    contributorName: 'Nadia Chen',
    contributorHandle: 'nadia_lens',
    title: 'Harvest Close-ups',
    duration: '0:25',
    uploadDate: '2026-12-20',
    consentStatus: 'Pending',
    moderationStatus: 'Pending',
    order: 3,
  },
];

const INITIAL_INVITATIONS: StoryForgeInvitation[] = [
  {
    id: 'inv_1',
    projectId: 'sf_2',
    projectTitle: 'Late-Night Synth Sessions',
    senderName: 'Sara V.',
    recipientHandle: 'you',
    message: 'Would love your 15s motion loop for our next collaborative reel!',
    date: '2026-12-19',
    direction: 'received',
    status: 'Pending',
  },
  {
    id: 'inv_2',
    projectId: 'sf_1',
    projectTitle: 'Urban Gardens: Many Voices',
    senderName: 'You',
    recipientHandle: 'leo_design',
    message: 'Join us to contribute title cards or garden clips.',
    date: '2026-12-18',
    direction: 'sent',
    status: 'Pending',
  },
];

const INITIAL_ACTIVITIES: StoryForgeActivity[] = [
  { id: 'a1', projectId: 'sf_1', message: 'Project created by Maya Lin', timestamp: '2026-12-10' },
  { id: 'a2', projectId: 'sf_1', message: 'Omar K. accepted invitation & uploaded clip', timestamp: '2026-12-19' },
  { id: 'a3', projectId: 'sf_1', message: 'Nadia Chen uploaded "Harvest Close-ups" (Consent Pending)', timestamp: '2026-12-20' },
];

interface StoryForgeState {
  projects: StoryForgeProject[];
  clips: StoryForgeClip[];
  invitations: StoryForgeInvitation[];
  activities: StoryForgeActivity[];
  createProject: (input: {
    title: string;
    description: string;
    category: ProjectCategory;
    visibility: 'Public' | 'Private';
    deadline: string;
    maxContributors: number;
    maxClipsPerContributor: number;
    maxClipDurationSec: number;
    allowedFormats: string[];
    requireApproval: boolean;
    ownerName: string;
    ownerHandle: string;
  }) => string;
  updateProjectStatus: (projectId: string, status: ProjectStatus, progressPercent?: number) => void;
  inviteContributor: (projectId: string, projectTitle: string, handle: string, message: string) => void;
  respondToInvitation: (invitationId: string, accept: boolean) => void;
  addClip: (clip: Omit<StoryForgeClip, 'id' | 'uploadDate' | 'order'>) => string;
  submitConsent: (clipId: string) => void;
  withdrawConsent: (clipId: string) => void;
  reviewClip: (
    clipId: string,
    moderationStatus: ModerationStatus,
    reviewNote?: string,
    rejectionReason?: string,
  ) => void;
  reorderClips: (projectId: string, orderedIds: string[]) => void;
  setTransitionStyle: (projectId: string, style: 'Crossfade' | 'Hard Cut' | 'Violet Pulse') => void;
}

export const useStoryForgeStore = create<StoryForgeState>()(
  persist(
    (set, get) => ({
      projects: INITIAL_PROJECTS,
      clips: INITIAL_CLIPS,
      invitations: INITIAL_INVITATIONS,
      activities: INITIAL_ACTIVITIES,

      createProject: (input) => {
        const id = `sf_${Date.now()}`;
        const newProject: StoryForgeProject = {
          id,
          title: input.title,
          description: input.description,
          category: input.category,
          visibility: input.visibility,
          deadline: input.deadline,
          status: 'Inviting Contributors',
          ownerName: input.ownerName,
          ownerHandle: input.ownerHandle,
          isOwnedByMe: true,
          maxContributors: input.maxContributors,
          maxClipsPerContributor: input.maxClipsPerContributor,
          maxClipDurationSec: input.maxClipDurationSec,
          allowedFormats: input.allowedFormats,
          requireApproval: input.requireApproval,
          createdAt: new Date().toISOString().slice(0, 10),
          updatedAt: 'Just now',
          progressPercent: 15,
          transitionStyle: 'Crossfade',
          contributors: [
            {
              id: `owner_${Date.now()}`,
              name: input.ownerName,
              username: input.ownerHandle,
              role: 'Owner',
              invitationStatus: 'Accepted',
              submittedClipsCount: 0,
              consentStatus: 'Approved',
            },
          ],
        };
        set((s) => ({
          projects: [newProject, ...s.projects],
          activities: [
            {
              id: `act_${Date.now()}`,
              projectId: id,
              message: `Project "${input.title}" created by ${input.ownerName}`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
        }));
        return id;
      },

      updateProjectStatus: (projectId, status, progressPercent) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  status,
                  progressPercent: progressPercent ?? p.progressPercent,
                  updatedAt: 'Just now',
                }
              : p,
          ),
        })),

      inviteContributor: (projectId, projectTitle, handle, message) =>
        set((s) => ({
          invitations: [
            {
              id: `inv_${Date.now()}`,
              projectId,
              projectTitle,
              senderName: 'You',
              recipientHandle: handle,
              message,
              date: new Date().toISOString().slice(0, 10),
              direction: 'sent',
              status: 'Pending',
            },
            ...s.invitations,
          ],
          activities: [
            {
              id: `act_${Date.now()}`,
              projectId,
              message: `Invited @${handle} to collaborate`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
        })),

      respondToInvitation: (invitationId, accept) =>
        set((s) => ({
          invitations: s.invitations.map((inv) =>
            inv.id === invitationId
              ? { ...inv, status: accept ? 'Accepted' : 'Declined' }
              : inv,
          ),
        })),

      addClip: (clipInput) => {
        const id = `clip_${Date.now()}`;
        const existingCount = get().clips.filter((c) => c.projectId === clipInput.projectId).length;
        const newClip: StoryForgeClip = {
          ...clipInput,
          id,
          uploadDate: new Date().toISOString().slice(0, 10),
          order: existingCount + 1,
        };
        set((s) => ({
          clips: [...s.clips, newClip],
          activities: [
            {
              id: `act_${Date.now()}`,
              projectId: clipInput.projectId,
              message: `${clipInput.contributorName} uploaded "${clipInput.title}"`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
        }));
        return id;
      },

      submitConsent: (clipId) =>
        set((s) => ({
          clips: s.clips.map((c) =>
            c.id === clipId
              ? {
                  ...c,
                  consentStatus: 'Approved',
                  consentDate: new Date().toISOString().slice(0, 10),
                }
              : c,
          ),
        })),

      withdrawConsent: (clipId) =>
        set((s) => ({
          clips: s.clips.map((c) =>
            c.id === clipId ? { ...c, consentStatus: 'Withdrawn' } : c,
          ),
        })),

      reviewClip: (clipId, moderationStatus, reviewNote, rejectionReason) =>
        set((s) => ({
          clips: s.clips.map((c) =>
            c.id === clipId
              ? { ...c, moderationStatus, reviewNote, rejectionReason }
              : c,
          ),
        })),

      reorderClips: (projectId, orderedIds) =>
        set((s) => ({
          clips: s.clips.map((c) => {
            if (c.projectId !== projectId) return c;
            const idx = orderedIds.indexOf(c.id);
            return idx >= 0 ? { ...c, order: idx + 1 } : c;
          }),
        })),

      setTransitionStyle: (projectId, style) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId ? { ...p, transitionStyle: style } : p,
          ),
        })),
    }),
    {
      name: 'vybe-storyforge-store',
      partialize: (state) => ({
        projects: state.projects,
        invitations: state.invitations,
        activities: state.activities,
        // Strip transient browser objectUrls before saving to localStorage
        clips: state.clips.map((c) => ({ ...c, objectUrl: undefined })),
      }),
    },
  ),
);
