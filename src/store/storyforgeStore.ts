'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Forge,
  ForgeActivity,
  ForgeAudioTrack,
  ForgeCategory,
  ForgeInvitation,
  ForgeMediaItem,
  ForgeMessage,
  ForgeProject,
  ForgeProjectStatus,
  ForgeRole,
  ForgeVisibility,
  PhotoAdjustments,
  PhotoPreset,
  VYBEDirectoryUser,
} from '@/types/forge';

export const CURRENT_USER = {
  id: 'usr_me',
  name: 'You',
  handle: 'vybe_creator',
  avatarInitials: 'VY',
};

export const VYBE_DIRECTORY: VYBEDirectoryUser[] = [
  { id: 'usr_maya', name: 'Maya Lin', handle: 'maya_lin', role: 'Director', initials: 'ML' },
  { id: 'usr_omar', name: 'Omar K.', handle: 'dev_omar', role: 'Colorist', initials: 'OK' },
  { id: 'usr_nadia', name: 'Nadia Chen', handle: 'nadia_lens', role: 'Cinematographer', initials: 'NC' },
  { id: 'usr_sara', name: 'Sara V.', handle: 'sara_audio', role: 'Sound Designer', initials: 'SV' },
  { id: 'usr_kofi', name: 'Kofi A.', handle: 'kofi_motion', role: 'Motion Artist', initials: 'KA' },
  { id: 'usr_leo', name: 'Leo Park', handle: 'leo_design', role: 'Visual Designer', initials: 'LP' },
  { id: 'usr_aria', name: 'Aria Patel', handle: 'aria_frames', role: 'Photographer', initials: 'AP' },
];

export const BUILTIN_PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: 'preset_original',
    name: 'Original',
    adjustments: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0 },
  },
  {
    id: 'preset_cinematic',
    name: 'Cinematic',
    adjustments: { brightness: 96, contrast: 122, saturation: 88, hue: -8, blur: 0, sepia: 14 },
  },
  {
    id: 'preset_vintage',
    name: 'Vintage',
    adjustments: { brightness: 104, contrast: 92, saturation: 74, hue: 8, blur: 0, sepia: 42 },
  },
  {
    id: 'preset_warm',
    name: 'Warm',
    adjustments: { brightness: 105, contrast: 106, saturation: 118, hue: -6, blur: 0, sepia: 28 },
  },
  {
    id: 'preset_cool',
    name: 'Cool',
    adjustments: { brightness: 100, contrast: 110, saturation: 96, hue: 22, blur: 0, sepia: 0 },
  },
  {
    id: 'preset_moody',
    name: 'Moody',
    adjustments: { brightness: 86, contrast: 132, saturation: 78, hue: -12, blur: 0, sepia: 10 },
  },
  {
    id: 'preset_film',
    name: 'Film',
    adjustments: { brightness: 102, contrast: 112, saturation: 85, hue: 4, blur: 0.4, sepia: 22 },
  },
  {
    id: 'preset_bw',
    name: 'B&W',
    adjustments: { brightness: 102, contrast: 128, saturation: 0, hue: 0, blur: 0, sepia: 0 },
  },
];

export const FORGE_COVER_GRADIENTS = [
  'from-purple-600/45 via-violet-900/40 to-[#111116]',
  'from-fuchsia-600/35 via-indigo-900/40 to-[#111116]',
  'from-cyan-600/30 via-blue-900/40 to-[#111116]',
  'from-emerald-600/30 via-teal-900/35 to-[#111116]',
  'from-amber-500/30 via-rose-900/35 to-[#111116]',
];

const INITIAL_FORGES: Forge[] = [
  {
    id: 'forge_neon_nights',
    name: 'Neon Nights Short Film',
    description:
      'A collaborative cyber-noir visual essay shot across 3 cities. Edit color grades, sync ambient synth stems, and sequence scenes together.',
    category: 'Filmmaking',
    visibility: 'Public',
    coverGradient: FORGE_COVER_GRADIENTS[0]!,
    rules: [
      'Credit every contributor in project exports.',
      'Preserve original RAW uploads in the Media Library.',
      'Leave feedback constructively in Group Chat.',
    ],
    createdAt: '2026-12-08',
    updatedAt: '12m ago',
    hostUserId: CURRENT_USER.id,
    hostName: CURRENT_USER.name,
    hostHandle: CURRENT_USER.handle,
    isJoinedByMe: true,
    myRole: 'Host',
    totalMemberCount: 4,
    folders: ['All Assets', 'Raw Stills', 'B-Roll', 'Final Grades', 'Audio Stems'],
    members: [
      {
        id: 'm1',
        userId: CURRENT_USER.id,
        name: CURRENT_USER.name,
        handle: CURRENT_USER.handle,
        avatarInitials: 'VY',
        role: 'Host',
        joinedAt: '2026-12-08',
        status: 'active',
      },
      {
        id: 'm2',
        userId: 'usr_maya',
        name: 'Maya Lin',
        handle: 'maya_lin',
        avatarInitials: 'ML',
        role: 'Administrator',
        joinedAt: '2026-12-09',
        status: 'active',
      },
      {
        id: 'm3',
        userId: 'usr_omar',
        name: 'Omar K.',
        handle: 'dev_omar',
        avatarInitials: 'OK',
        role: 'Member',
        joinedAt: '2026-12-10',
        status: 'active',
      },
      {
        id: 'm4',
        userId: 'usr_sara',
        name: 'Sara V.',
        handle: 'sara_audio',
        avatarInitials: 'SV',
        role: 'Member',
        joinedAt: '2026-12-12',
        status: 'active',
      },
    ],
  },
  {
    id: 'forge_secret_score',
    name: 'Midnight Analog Vault',
    description:
      'Invite-only creative sanctuary for experimental tape photography, dark ambient loops, and private rough cuts.',
    category: 'Music & Audio',
    visibility: 'Private',
    coverGradient: FORGE_COVER_GRADIENTS[1]!,
    rules: [
      'Private Forge — do not repost rough stems externally.',
      'Tag all uploads with BPM and key signature.',
    ],
    createdAt: '2026-12-03',
    updatedAt: '1h ago',
    hostUserId: 'usr_sara',
    hostName: 'Sara V.',
    hostHandle: 'sara_audio',
    isJoinedByMe: true,
    myRole: 'Member',
    totalMemberCount: 3,
    folders: ['All Assets', 'Cover Art', 'Tape Loops', 'Draft Mixes'],
    members: [
      {
        id: 'm5',
        userId: 'usr_sara',
        name: 'Sara V.',
        handle: 'sara_audio',
        avatarInitials: 'SV',
        role: 'Host',
        joinedAt: '2026-12-03',
        status: 'active',
      },
      {
        id: 'm6',
        userId: 'usr_kofi',
        name: 'Kofi A.',
        handle: 'kofi_motion',
        avatarInitials: 'KA',
        role: 'Administrator',
        joinedAt: '2026-12-05',
        status: 'active',
      },
      {
        id: 'm7',
        userId: CURRENT_USER.id,
        name: CURRENT_USER.name,
        handle: CURRENT_USER.handle,
        avatarInitials: 'VY',
        role: 'Member',
        joinedAt: '2026-12-07',
        status: 'active',
      },
    ],
  },
  {
    id: 'forge_street_frames',
    name: 'Rain & Glass Collective',
    description:
      'Minimalist street photography Forge exploring reflections, tungsten lighting, and moody monochrome edits.',
    category: 'Photography',
    visibility: 'Public',
    coverGradient: FORGE_COVER_GRADIENTS[2]!,
    rules: [
      'High-resolution JPEGs or PNGs only.',
      'Share preset settings when posting final grades.',
    ],
    createdAt: '2026-11-28',
    updatedAt: '3h ago',
    hostUserId: 'usr_nadia',
    hostName: 'Nadia Chen',
    hostHandle: 'nadia_lens',
    isJoinedByMe: false,
    myRole: null,
    totalMemberCount: 2,
    folders: ['All Assets', 'Reflections', 'Monochrome'],
    members: [
      {
        id: 'm8',
        userId: 'usr_nadia',
        name: 'Nadia Chen',
        handle: 'nadia_lens',
        avatarInitials: 'NC',
        role: 'Host',
        joinedAt: '2026-11-28',
        status: 'active',
      },
      {
        id: 'm9',
        userId: 'usr_aria',
        name: 'Aria Patel',
        handle: 'aria_frames',
        avatarInitials: 'AP',
        role: 'Member',
        joinedAt: '2026-12-01',
        status: 'active',
      },
    ],
  },
  {
    id: 'forge_motion_lab',
    name: 'Kinetic Type & Loops',
    description:
      'Private motion design collective building seamless loop visualizers, title sequences, and typography studies.',
    category: 'Motion Design',
    visibility: 'Private',
    coverGradient: FORGE_COVER_GRADIENTS[3]!,
    rules: ['Keep loops under 15 seconds for review.', 'Export at 60fps when possible.'],
    createdAt: '2026-12-05',
    updatedAt: '6h ago',
    hostUserId: 'usr_kofi',
    hostName: 'Kofi A.',
    hostHandle: 'kofi_motion',
    isJoinedByMe: false,
    myRole: null,
    totalMemberCount: 2,
    folders: ['All Assets', 'Loops', 'Storyboards'],
    members: [
      {
        id: 'm10',
        userId: 'usr_kofi',
        name: 'Kofi A.',
        handle: 'kofi_motion',
        avatarInitials: 'KA',
        role: 'Host',
        joinedAt: '2026-12-05',
        status: 'active',
      },
      {
        id: 'm11',
        userId: 'usr_leo',
        name: 'Leo Park',
        handle: 'leo_design',
        avatarInitials: 'LP',
        role: 'Administrator',
        joinedAt: '2026-12-06',
        status: 'active',
      },
    ],
  },
];

const INITIAL_MEDIA: ForgeMediaItem[] = [
  {
    id: 'med_1',
    forgeId: 'forge_neon_nights',
    title: 'Subway Rain Reflection',
    type: 'photo',
    folder: 'Raw Stills',
    contributorId: 'usr_maya',
    contributorName: 'Maya Lin',
    contributorHandle: 'maya_lin',
    createdAt: '2026-12-19',
    sizeLabel: '4.8 MB',
    dimensions: '3840 × 2160',
    accentGradient: 'from-violet-600/70 via-fuchsia-800/50 to-indigo-950',
    likes: 12,
  },
  {
    id: 'med_2',
    forgeId: 'forge_neon_nights',
    title: 'Rooftop Skyline Plate',
    type: 'photo',
    folder: 'Final Grades',
    contributorId: CURRENT_USER.id,
    contributorName: CURRENT_USER.name,
    contributorHandle: CURRENT_USER.handle,
    createdAt: '2026-12-20',
    sizeLabel: '6.1 MB',
    dimensions: '4096 × 2304',
    accentGradient: 'from-indigo-600/70 via-purple-900/50 to-slate-950',
    likes: 19,
  },
  {
    id: 'med_3',
    forgeId: 'forge_neon_nights',
    title: 'Alleyway Dolly Shot',
    type: 'video',
    folder: 'B-Roll',
    contributorId: 'usr_omar',
    contributorName: 'Omar K.',
    contributorHandle: 'dev_omar',
    createdAt: '2026-12-20',
    sizeLabel: '48.2 MB',
    durationSec: 28,
    accentGradient: 'from-cyan-700/60 via-violet-900/50 to-zinc-950',
    likes: 8,
  },
  {
    id: 'med_4',
    forgeId: 'forge_neon_nights',
    title: 'Pulse Synth Stem 01',
    type: 'audio',
    folder: 'Audio Stems',
    contributorId: 'usr_sara',
    contributorName: 'Sara V.',
    contributorHandle: 'sara_audio',
    createdAt: '2026-12-21',
    sizeLabel: '11.4 MB',
    durationSec: 94,
    accentGradient: 'from-purple-700/60 via-slate-900 to-black',
    likes: 14,
  },
  {
    id: 'med_5',
    forgeId: 'forge_secret_score',
    title: 'Cassette Grain Cover',
    type: 'photo',
    folder: 'Cover Art',
    contributorId: CURRENT_USER.id,
    contributorName: CURRENT_USER.name,
    contributorHandle: CURRENT_USER.handle,
    createdAt: '2026-12-18',
    sizeLabel: '3.2 MB',
    dimensions: '2048 × 2048',
    accentGradient: 'from-fuchsia-700/65 via-purple-950 to-black',
    likes: 7,
  },
  {
    id: 'med_6',
    forgeId: 'forge_secret_score',
    title: 'Analog Drone Draft',
    type: 'audio',
    folder: 'Tape Loops',
    contributorId: 'usr_sara',
    contributorName: 'Sara V.',
    contributorHandle: 'sara_audio',
    createdAt: '2026-12-19',
    sizeLabel: '18.6 MB',
    durationSec: 126,
    accentGradient: 'from-emerald-700/40 via-indigo-950 to-black',
    likes: 11,
  },
];

const INITIAL_AUDIO: ForgeAudioTrack[] = [
  {
    id: 'aud_1',
    forgeId: 'forge_neon_nights',
    title: 'Obsidian Horizon',
    artist: 'VYBE Sound Lab',
    genre: 'Ambient Synth',
    bpm: 88,
    durationSec: 124,
    license: 'VYBE Licensed',
    accentColor: '#9333ea',
    synthFreqs: [220, 277.18, 329.63, 440],
  },
  {
    id: 'aud_2',
    forgeId: 'forge_neon_nights',
    title: 'Night Drive Pulse',
    artist: 'Sara V.',
    genre: 'Downtempo',
    bpm: 102,
    durationSec: 96,
    license: 'Forge Upload',
    accentColor: '#7c3aed',
    synthFreqs: [196, 246.94, 293.66, 392],
  },
  {
    id: 'aud_3',
    forgeId: 'forge_neon_nights',
    title: 'Glass Rain Lo-Fi',
    artist: 'VYBE Sound Lab',
    genre: 'Lo-Fi Chill',
    bpm: 76,
    durationSec: 142,
    license: 'VYBE Licensed',
    accentColor: '#06b6d4',
    synthFreqs: [174.61, 220, 261.63, 349.23],
  },
  {
    id: 'aud_4',
    forgeId: 'forge_secret_score',
    title: 'Velvet Tape Drift',
    artist: 'VYBE Sound Lab',
    genre: 'Minimalist',
    bpm: 70,
    durationSec: 165,
    license: 'VYBE Licensed',
    accentColor: '#a855f7',
    synthFreqs: [164.81, 207.65, 246.94, 329.63],
  },
];

const INITIAL_PROJECTS: ForgeProject[] = [
  {
    id: 'prj_1',
    forgeId: 'forge_neon_nights',
    title: 'Act I — Rainy Arrival Cut',
    description: 'First 90-second opening sequence combining Maya’s subway stills with Omar’s dolly shot.',
    status: 'In Progress',
    progress: 65,
    version: 'v1.4',
    dueDate: '2027-01-12',
    leadName: 'Maya Lin',
    updatedAt: '24m ago',
    comments: [
      {
        id: 'pc_1',
        authorName: 'Omar K.',
        authorHandle: 'dev_omar',
        text: 'Pushed color pass v1.4 with slightly lifted shadows on the alley shot.',
        createdAt: '2h ago',
      },
      {
        id: 'pc_2',
        authorName: 'Sara V.',
        authorHandle: 'sara_audio',
        text: 'Obsidian Horizon fits the 0:18 cut nicely. Testing a gentle fade-in.',
        createdAt: '40m ago',
      },
    ],
  },
  {
    id: 'prj_2',
    forgeId: 'forge_neon_nights',
    title: 'Poster & Key Art Pack',
    description: 'Final high-contrast promotional stills graded in the StoryForge Photo Editor.',
    status: 'In Review',
    progress: 85,
    version: 'v2.1',
    dueDate: '2027-01-05',
    leadName: 'You',
    updatedAt: '3h ago',
    comments: [],
  },
];

const INITIAL_INVITATIONS: ForgeInvitation[] = [
  {
    id: 'inv_1',
    forgeId: 'forge_neon_nights',
    forgeName: 'Neon Nights Short Film',
    handle: 'nadia_lens',
    name: 'Nadia Chen',
    role: 'Member',
    direction: 'sent',
    status: 'Pending',
    createdAt: '2026-12-20',
    expiresAt: '2026-12-27',
    inviteToken: 'vybe-sf-892a-neon',
  },
  {
    id: 'inv_2',
    forgeId: 'forge_motion_lab',
    forgeName: 'Kinetic Type & Loops',
    handle: 'vybe_creator',
    name: 'You',
    role: 'Member',
    direction: 'received',
    status: 'Pending',
    createdAt: '2026-12-21',
    expiresAt: '2026-12-28',
    inviteToken: 'vybe-sf-441k-loop',
  },
];

const INITIAL_MESSAGES: ForgeMessage[] = [
  {
    id: 'msg_1',
    forgeId: 'forge_neon_nights',
    authorName: 'Maya Lin',
    authorHandle: 'maya_lin',
    avatarInitials: 'ML',
    role: 'Administrator',
    text: 'Announcement: Please lock your Act I photo grades by Friday so we can assemble the final cut.',
    timestamp: '10:15 AM',
    pinned: true,
    isAnnouncement: true,
  },
  {
    id: 'msg_2',
    forgeId: 'forge_neon_nights',
    authorName: 'Omar K.',
    authorHandle: 'dev_omar',
    avatarInitials: 'OK',
    role: 'Member',
    text: 'Uploaded the alleyway dolly B-roll into the B-Roll folder. Looks crisp at 1x and 0.5x!',
    timestamp: '10:42 AM',
  },
  {
    id: 'msg_3',
    forgeId: 'forge_neon_nights',
    authorName: 'Sara V.',
    authorHandle: 'sara_audio',
    avatarInitials: 'SV',
    role: 'Member',
    text: 'Added two VYBE-licensed ambient beds in Music & Audio. Ready to test in the video timeline.',
    timestamp: '11:04 AM',
  },
  {
    id: 'msg_4',
    forgeId: 'forge_secret_score',
    authorName: 'Sara V.',
    authorHandle: 'sara_audio',
    avatarInitials: 'SV',
    role: 'Host',
    text: 'Welcome to the vault. Drop your late-night textures whenever inspiration hits.',
    timestamp: 'Yesterday',
    pinned: true,
    isAnnouncement: true,
  },
];

const INITIAL_ACTIVITIES: ForgeActivity[] = [
  {
    id: 'act_1',
    forgeId: 'forge_neon_nights',
    text: 'Sara V. uploaded "Pulse Synth Stem 01" to Audio Stems',
    timestamp: '12m ago',
  },
  {
    id: 'act_2',
    forgeId: 'forge_neon_nights',
    text: 'You created "Rooftop Skyline Plate" in Final Grades',
    timestamp: '2h ago',
  },
  {
    id: 'act_3',
    forgeId: 'forge_neon_nights',
    text: 'Invited @nadia_lens as Member',
    timestamp: 'Yesterday',
  },
];

interface CreateForgeInput {
  name: string;
  description: string;
  category: ForgeCategory;
  visibility: ForgeVisibility;
  coverGradient: string;
  rules: string[];
}

interface StoryForgeState {
  forges: Forge[];
  media: ForgeMediaItem[];
  audioTracks: ForgeAudioTrack[];
  projects: ForgeProject[];
  invitations: ForgeInvitation[];
  messages: ForgeMessage[];
  activities: ForgeActivity[];
  customPresets: PhotoPreset[];
  toast: string | null;

  notify: (message: string) => void;
  clearToast: () => void;

  createForge: (input: CreateForgeInput) => string;
  joinPublicForge: (forgeId: string) => void;
  leaveForge: (forgeId: string) => void;

  addFolder: (forgeId: string, folderName: string) => void;
  addMediaItem: (item: Omit<ForgeMediaItem, 'id' | 'createdAt' | 'likes'>) => string;
  deleteMediaItem: (mediaId: string) => void;
  toggleLikeMedia: (mediaId: string) => void;

  savePhotoPreset: (name: string, adjustments: PhotoAdjustments) => void;
  deletePhotoPreset: (presetId: string) => void;

  addAudioTrack: (track: Omit<ForgeAudioTrack, 'id'>) => void;
  deleteAudioTrack: (trackId: string) => void;

  createProject: (input: {
    forgeId: string;
    title: string;
    description: string;
    dueDate: string;
  }) => void;
  updateProjectStatus: (projectId: string, status: ForgeProjectStatus, progress?: number) => void;
  addProjectComment: (projectId: string, text: string) => void;

  sendInvitation: (forgeId: string, user: VYBEDirectoryUser, role: Exclude<ForgeRole, 'Host'>) => void;
  respondToInvitation: (invitationId: string, accept: boolean) => void;
  cancelInvitation: (invitationId: string) => void;
  updateMemberRole: (forgeId: string, memberId: string, role: Exclude<ForgeRole, 'Host'>) => void;
  removeMember: (forgeId: string, memberId: string) => void;
  transferHost: (forgeId: string, memberId: string) => void;

  sendChatMessage: (forgeId: string, text: string, isAnnouncement?: boolean) => void;
  togglePinMessage: (messageId: string) => void;
}

const uid = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

export const useStoryForgeStore = create<StoryForgeState>()(
  persist(
    (set, get) => ({
      forges: INITIAL_FORGES,
      media: INITIAL_MEDIA,
      audioTracks: INITIAL_AUDIO,
      projects: INITIAL_PROJECTS,
      invitations: INITIAL_INVITATIONS,
      messages: INITIAL_MESSAGES,
      activities: INITIAL_ACTIVITIES,
      customPresets: [],
      toast: null,

      notify: (message) => set({ toast: message }),
      clearToast: () => set({ toast: null }),

      createForge: (input) => {
        const id = uid('forge');
        const today = new Date().toISOString().slice(0, 10);
        const newForge: Forge = {
          id,
          name: input.name.trim(),
          description: input.description.trim(),
          category: input.category,
          visibility: input.visibility,
          coverGradient: input.coverGradient,
          rules: input.rules.filter((r) => r.trim().length > 0),
          createdAt: today,
          updatedAt: 'Just now',
          hostUserId: CURRENT_USER.id,
          hostName: CURRENT_USER.name,
          hostHandle: CURRENT_USER.handle,
          isJoinedByMe: true,
          myRole: 'Host',
          totalMemberCount: 1,
          folders: ['All Assets', 'Raw Uploads', 'Edits', 'Exports'],
          members: [
            {
              id: uid('mem'),
              userId: CURRENT_USER.id,
              name: CURRENT_USER.name,
              handle: CURRENT_USER.handle,
              avatarInitials: CURRENT_USER.avatarInitials,
              role: 'Host',
              joinedAt: today,
              status: 'active',
            },
          ],
        };
        set((s) => ({
          forges: [newForge, ...s.forges],
          activities: [
            {
              id: uid('act'),
              forgeId: id,
              text: `${CURRENT_USER.name} created the Forge "${newForge.name}"`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
          messages: [
            {
              id: uid('msg'),
              forgeId: id,
              authorName: 'StoryForge',
              authorHandle: 'system',
              avatarInitials: 'SF',
              role: 'System',
              text: `Welcome to ${newForge.name}. Create together. Edit together. Share together.`,
              timestamp: 'Just now',
              isAnnouncement: true,
              pinned: true,
            },
            ...s.messages,
          ],
          toast: `Created "${newForge.name}"`,
        }));
        return id;
      },

      joinPublicForge: (forgeId) => {
        const forge = get().forges.find((f) => f.id === forgeId);
        if (!forge || forge.visibility !== 'Public' || forge.isJoinedByMe) return;
        const today = new Date().toISOString().slice(0, 10);
        set((s) => ({
          forges: s.forges.map((f) => {
            if (f.id !== forgeId) return f;
            const existing = f.members.find((m) => m.userId === CURRENT_USER.id);
            const updatedMembers = existing
              ? f.members.map((m) =>
                  m.userId === CURRENT_USER.id ? { ...m, status: 'active' as const, leftAt: undefined } : m,
                )
              : [
                  ...f.members,
                  {
                    id: uid('mem'),
                    userId: CURRENT_USER.id,
                    name: CURRENT_USER.name,
                    handle: CURRENT_USER.handle,
                    avatarInitials: CURRENT_USER.avatarInitials,
                    role: 'Member' as const,
                    joinedAt: today,
                    status: 'active' as const,
                  },
                ];
            return {
              ...f,
              isJoinedByMe: true,
              myRole: 'Member',
              members: updatedMembers,
              totalMemberCount: updatedMembers.filter((m) => m.status === 'active').length,
              updatedAt: 'Just now',
            };
          }),
          activities: [
            {
              id: uid('act'),
              forgeId,
              text: `${CURRENT_USER.name} joined the Forge`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
          toast: `Joined "${forge.name}"`,
        }));
      },

      // Voluntary leaving: NO host approval required.
      // Immediately revokes active membership & private access locally while preserving contribution attribution.
      leaveForge: (forgeId) => {
        const forge = get().forges.find((f) => f.id === forgeId);
        if (!forge || !forge.isJoinedByMe) return;
        const today = new Date().toISOString().slice(0, 10);

        set((s) => ({
          forges: s.forges.map((f) => {
            if (f.id !== forgeId) return f;
            const updatedMembers = f.members.map((m) =>
              m.userId === CURRENT_USER.id
                ? { ...m, status: 'left' as const, leftAt: today }
                : m,
            );
            const activeRemaining = updatedMembers.filter((m) => m.status === 'active');
            let nextHost = {
              hostUserId: f.hostUserId,
              hostName: f.hostName,
              hostHandle: f.hostHandle,
            };
            // If the Host leaves voluntarily and active members remain, promote Admin first then Member
            if (f.hostUserId === CURRENT_USER.id && activeRemaining.length > 0) {
              const successor =
                activeRemaining.find((m) => m.role === 'Administrator') ?? activeRemaining[0]!;
              nextHost = {
                hostUserId: successor.userId,
                hostName: successor.name,
                hostHandle: successor.handle,
              };
              const promoted = updatedMembers.map((m) =>
                m.id === successor.id ? { ...m, role: 'Host' as const } : m,
              );
              return {
                ...f,
                ...nextHost,
                members: promoted,
                totalMemberCount: activeRemaining.length,
                isJoinedByMe: false,
                myRole: null,
                updatedAt: 'Just now',
              };
            }
            return {
              ...f,
              members: updatedMembers,
              totalMemberCount: activeRemaining.length,
              isJoinedByMe: false,
              myRole: null,
              updatedAt: 'Just now',
            };
          }),
          // Preserve all contributed media items and mark contributor attribution as former member
          media: s.media.map((item) =>
            item.forgeId === forgeId && item.contributorId === CURRENT_USER.id
              ? { ...item, contributorLeft: true }
              : item,
          ),
          activities: [
            {
              id: uid('act'),
              forgeId,
              text: `${CURRENT_USER.name} left the Forge voluntarily (contributions preserved)`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
          messages: [
            {
              id: uid('msg'),
              forgeId,
              authorName: 'StoryForge',
              authorHandle: 'system',
              avatarInitials: 'SF',
              role: 'System',
              text: `${CURRENT_USER.name} left the Forge. Their previous contributions remain attributed.`,
              timestamp: 'Just now',
            },
            ...s.messages,
          ],
          toast:
            forge.visibility === 'Private'
              ? `Left "${forge.name}". Private access revoked immediately.`
              : `Left "${forge.name}". Your contributions remain attributed.`,
        }));
      },

      addFolder: (forgeId, folderName) => {
        const clean = folderName.trim();
        if (!clean) return;
        set((s) => ({
          forges: s.forges.map((f) =>
            f.id === forgeId && !f.folders.includes(clean)
              ? { ...f, folders: [...f.folders, clean] }
              : f,
          ),
          toast: `Folder "${clean}" created`,
        }));
      },

      addMediaItem: (item) => {
        const id = uid('med');
        const createdAt = new Date().toISOString().slice(0, 10);
        set((s) => ({
          media: [{ ...item, id, createdAt, likes: 0 }, ...s.media],
          activities: [
            {
              id: uid('act'),
              forgeId: item.forgeId,
              text: `${item.contributorName} added "${item.title}" to ${item.folder}`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
          toast: `Saved "${item.title}" to Media Library`,
        }));
        return id;
      },

      deleteMediaItem: (mediaId) =>
        set((s) => ({
          media: s.media.filter((m) => m.id !== mediaId),
          toast: 'Media item removed',
        })),

      toggleLikeMedia: (mediaId) =>
        set((s) => ({
          media: s.media.map((m) =>
            m.id === mediaId
              ? {
                  ...m,
                  likedByMe: !m.likedByMe,
                  likes: m.likedByMe ? Math.max(0, m.likes - 1) : m.likes + 1,
                }
              : m,
          ),
        })),

      savePhotoPreset: (name, adjustments) => {
        const clean = name.trim();
        if (!clean) return;
        set((s) => ({
          customPresets: [
            { id: uid('preset'), name: clean, adjustments: { ...adjustments }, isCustom: true },
            ...s.customPresets,
          ],
          toast: `Preset "${clean}" saved`,
        }));
      },

      deletePhotoPreset: (presetId) =>
        set((s) => ({
          customPresets: s.customPresets.filter((p) => p.id !== presetId),
          toast: 'Custom preset removed',
        })),

      addAudioTrack: (track) =>
        set((s) => ({
          audioTracks: [{ ...track, id: uid('aud') }, ...s.audioTracks],
          activities: [
            {
              id: uid('act'),
              forgeId: track.forgeId,
              text: `Uploaded audio track "${track.title}"`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
          toast: `Added "${track.title}" to Audio Library`,
        })),

      deleteAudioTrack: (trackId) =>
        set((s) => ({
          audioTracks: s.audioTracks.filter((t) => t.id !== trackId),
          toast: 'Audio track removed',
        })),

      createProject: ({ forgeId, title, description, dueDate }) =>
        set((s) => ({
          projects: [
            {
              id: uid('prj'),
              forgeId,
              title: title.trim(),
              description: description.trim(),
              status: 'Planning',
              progress: 10,
              version: 'v0.1',
              dueDate,
              leadName: CURRENT_USER.name,
              updatedAt: 'Just now',
              comments: [],
            },
            ...s.projects,
          ],
          activities: [
            {
              id: uid('act'),
              forgeId,
              text: `Created project "${title.trim()}"`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
          toast: `Project "${title.trim()}" created`,
        })),

      updateProjectStatus: (projectId, status, progress) =>
        set((s) => ({
          projects: s.projects.map((p) => {
            if (p.id !== projectId) return p;
            const autoProgress =
              progress ??
              (status === 'Completed' ? 100 : status === 'In Review' ? 85 : status === 'In Progress' ? 50 : 15);
            return { ...p, status, progress: autoProgress, updatedAt: 'Just now' };
          }),
          toast: `Project moved to ${status}`,
        })),

      addProjectComment: (projectId, text) => {
        const clean = text.trim();
        if (!clean) return;
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  updatedAt: 'Just now',
                  comments: [
                    ...p.comments,
                    {
                      id: uid('pc'),
                      authorName: CURRENT_USER.name,
                      authorHandle: CURRENT_USER.handle,
                      text: clean,
                      createdAt: 'Just now',
                    },
                  ],
                }
              : p,
          ),
        }));
      },

      sendInvitation: (forgeId, user, role) => {
        const forge = get().forges.find((f) => f.id === forgeId);
        if (!forge) return;
        const duplicate = get().invitations.some(
          (i) => i.forgeId === forgeId && i.handle === user.handle && i.status === 'Pending',
        );
        if (duplicate) {
          set({ toast: `@${user.handle} already has a pending invitation.` });
          return;
        }
        const alreadyMember = forge.members.some(
          (m) => m.handle === user.handle && m.status === 'active',
        );
        if (alreadyMember) {
          set({ toast: `@${user.handle} is already an active member.` });
          return;
        }
        const today = new Date();
        const expiry = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        set((s) => ({
          invitations: [
            {
              id: uid('inv'),
              forgeId,
              forgeName: forge.name,
              handle: user.handle,
              name: user.name,
              role,
              direction: 'sent',
              status: 'Pending',
              createdAt: today.toISOString().slice(0, 10),
              expiresAt: expiry.toISOString().slice(0, 10),
              inviteToken: `vybe-sf-${Math.random().toString(36).slice(2, 10)}`,
            },
            ...s.invitations,
          ],
          activities: [
            {
              id: uid('act'),
              forgeId,
              text: `Sent ${role} invitation to @${user.handle}`,
              timestamp: 'Just now',
            },
            ...s.activities,
          ],
          toast: `Invitation sent to @${user.handle}`,
        }));
      },

      respondToInvitation: (invitationId, accept) => {
        const inv = get().invitations.find((i) => i.id === invitationId);
        if (!inv) return;
        const today = new Date().toISOString().slice(0, 10);
        set((s) => ({
          invitations: s.invitations.map((i) =>
            i.id === invitationId ? { ...i, status: accept ? 'Accepted' : 'Declined' } : i,
          ),
          forges:
            accept && inv.direction === 'received'
              ? s.forges.map((f) => {
                  if (f.id !== inv.forgeId) return f;
                  const exists = f.members.some((m) => m.userId === CURRENT_USER.id);
                  const nextMembers = exists
                    ? f.members.map((m) =>
                        m.userId === CURRENT_USER.id
                          ? { ...m, status: 'active' as const, role: inv.role, leftAt: undefined }
                          : m,
                      )
                    : [
                        ...f.members,
                        {
                          id: uid('mem'),
                          userId: CURRENT_USER.id,
                          name: CURRENT_USER.name,
                          handle: CURRENT_USER.handle,
                          avatarInitials: CURRENT_USER.avatarInitials,
                          role: inv.role,
                          joinedAt: today,
                          status: 'active' as const,
                        },
                      ];
                  return {
                    ...f,
                    isJoinedByMe: true,
                    myRole: inv.role,
                    members: nextMembers,
                    totalMemberCount: nextMembers.filter((m) => m.status === 'active').length,
                  };
                })
              : s.forges,
          toast: accept ? `Accepted invite to "${inv.forgeName}"` : `Declined invite`,
        }));
      },

      cancelInvitation: (invitationId) =>
        set((s) => ({
          invitations: s.invitations.map((i) =>
            i.id === invitationId ? { ...i, status: 'Cancelled' } : i,
          ),
          toast: 'Invitation cancelled',
        })),

      updateMemberRole: (forgeId, memberId, role) =>
        set((s) => ({
          forges: s.forges.map((f) =>
            f.id === forgeId
              ? {
                  ...f,
                  members: f.members.map((m) => (m.id === memberId ? { ...m, role } : m)),
                }
              : f,
          ),
          toast: `Member role updated to ${role}`,
        })),

      removeMember: (forgeId, memberId) =>
        set((s) => ({
          forges: s.forges.map((f) => {
            if (f.id !== forgeId) return f;
            const nextMembers = f.members.map((m) =>
              m.id === memberId
                ? { ...m, status: 'left' as const, leftAt: new Date().toISOString().slice(0, 10) }
                : m,
            );
            return {
              ...f,
              members: nextMembers,
              totalMemberCount: nextMembers.filter((m) => m.status === 'active').length,
            };
          }),
          toast: 'Member removed from Forge',
        })),

      transferHost: (forgeId, memberId) =>
        set((s) => ({
          forges: s.forges.map((f) => {
            if (f.id !== forgeId) return f;
            const target = f.members.find((m) => m.id === memberId);
            if (!target) return f;
            return {
              ...f,
              hostUserId: target.userId,
              hostName: target.name,
              hostHandle: target.handle,
              myRole: target.userId === CURRENT_USER.id ? 'Host' : 'Administrator',
              members: f.members.map((m) => {
                if (m.id === memberId) return { ...m, role: 'Host' as const };
                if (m.role === 'Host') return { ...m, role: 'Administrator' as const };
                return m;
              }),
            };
          }),
          toast: 'Host ownership transferred',
        })),

      sendChatMessage: (forgeId, text, isAnnouncement = false) => {
        const clean = text.trim();
        if (!clean) return;
        const forge = get().forges.find((f) => f.id === forgeId);
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        set((s) => ({
          messages: [
            ...s.messages,
            {
              id: uid('msg'),
              forgeId,
              authorName: CURRENT_USER.name,
              authorHandle: CURRENT_USER.handle,
              avatarInitials: CURRENT_USER.avatarInitials,
              role: forge?.myRole ?? 'Member',
              text: clean,
              timestamp: time,
              isAnnouncement,
            },
          ],
        }));
      },

      togglePinMessage: (messageId) =>
        set((s) => ({
          messages: s.messages.map((m) => (m.id === messageId ? { ...m, pinned: !m.pinned } : m)),
        })),
    }),
    {
      name: 'vybe-storyforge-forges-v1',
      partialize: (state) => ({
        forges: state.forges,
        media: state.media.map((m) => ({ ...m, objectUrl: undefined })),
        audioTracks: state.audioTracks.map((t) => ({ ...t, objectUrl: undefined })),
        projects: state.projects,
        invitations: state.invitations,
        messages: state.messages,
        activities: state.activities,
        customPresets: state.customPresets,
      }),
    },
  ),
);
