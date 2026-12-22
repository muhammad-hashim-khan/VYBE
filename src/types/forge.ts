export type ForgeRole = 'Host' | 'Administrator' | 'Member';
export type ForgeVisibility = 'Public' | 'Private';
export type ForgeCategory =
  | 'Filmmaking'
  | 'Photography'
  | 'Music & Audio'
  | 'Motion Design'
  | 'Documentary'
  | 'Mixed Media';

export type MediaType = 'photo' | 'video' | 'audio';

export type ForgeTabKey =
  | 'media'
  | 'photo-editor'
  | 'video-editor'
  | 'audio'
  | 'projects'
  | 'members'
  | 'chat';

export interface PhotoAdjustments {
  brightness: number; // 0 - 200 (default 100)
  contrast: number; // 0 - 200 (default 100)
  saturation: number; // 0 - 200 (default 100)
  hue: number; // -180 - 180 (default 0)
  blur: number; // 0 - 20 (default 0)
  sepia: number; // 0 - 100 (default 0) — Warmth/Sepia
}

export const DEFAULT_PHOTO_ADJUSTMENTS: PhotoAdjustments = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  hue: 0,
  blur: 0,
  sepia: 0,
};

export interface PhotoPreset {
  id: string;
  name: string;
  adjustments: PhotoAdjustments;
  isCustom?: boolean;
}

export interface ForgeMember {
  id: string;
  userId: string;
  name: string;
  handle: string;
  avatarInitials: string;
  role: ForgeRole;
  joinedAt: string;
  status: 'active' | 'left';
  leftAt?: string;
}

export interface ForgeInvitation {
  id: string;
  forgeId: string;
  forgeName: string;
  handle: string;
  name: string;
  role: Exclude<ForgeRole, 'Host'>;
  direction: 'sent' | 'received';
  status: 'Pending' | 'Accepted' | 'Declined' | 'Cancelled';
  createdAt: string;
  expiresAt: string;
  inviteToken: string;
}

export interface ForgeMediaItem {
  id: string;
  forgeId: string;
  title: string;
  type: MediaType;
  folder: string;
  contributorId: string;
  contributorName: string;
  contributorHandle: string;
  contributorLeft?: boolean;
  createdAt: string;
  sizeLabel: string;
  dimensions?: string;
  durationSec?: number;
  accentGradient: string;
  objectUrl?: string;
  likes: number;
  likedByMe?: boolean;
  adjustments?: PhotoAdjustments;
}

export interface ForgeAudioTrack {
  id: string;
  forgeId: string;
  title: string;
  artist: string;
  genre: string;
  bpm: number;
  durationSec: number;
  license: 'VYBE Licensed' | 'Forge Upload';
  accentColor: string;
  objectUrl?: string;
  synthFreqs?: number[];
}

export type ForgeProjectStatus = 'Planning' | 'In Progress' | 'In Review' | 'Completed';

export interface ProjectComment {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  createdAt: string;
}

export interface ForgeProject {
  id: string;
  forgeId: string;
  title: string;
  description: string;
  status: ForgeProjectStatus;
  progress: number;
  version: string;
  dueDate: string;
  leadName: string;
  updatedAt: string;
  comments: ProjectComment[];
}

export interface ForgeMessage {
  id: string;
  forgeId: string;
  authorName: string;
  authorHandle: string;
  avatarInitials: string;
  role: ForgeRole | 'System';
  text: string;
  timestamp: string;
  pinned?: boolean;
  isAnnouncement?: boolean;
}

export interface ForgeActivity {
  id: string;
  forgeId: string;
  text: string;
  timestamp: string;
}

export interface Forge {
  id: string;
  name: string;
  description: string;
  category: ForgeCategory;
  visibility: ForgeVisibility;
  coverGradient: string;
  rules: string[];
  createdAt: string;
  updatedAt: string;
  hostUserId: string;
  hostName: string;
  hostHandle: string;
  members: ForgeMember[];
  folders: string[];
  totalMemberCount: number;
  isJoinedByMe: boolean;
  myRole: ForgeRole | null;
}

export interface VYBEDirectoryUser {
  id: string;
  name: string;
  handle: string;
  role: string;
  initials: string;
}
