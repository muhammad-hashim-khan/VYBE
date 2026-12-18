export * from './auth.types';
export * from './feed.types';

export type UserRole = 'user' | 'moderator' | 'admin';

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  bio?: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
}

export type ModerationStatus = 'pending' | 'approved' | 'flagged' | 'removed';

export interface PostSummary {
  id: string;
  authorId: string;
  caption: string;
  moderationStatus: ModerationStatus;
  allowCollab: boolean;
  createdAt: string;
}

export interface ApiError {
  code: string;
  message: string;
  requestId?: string;
}
