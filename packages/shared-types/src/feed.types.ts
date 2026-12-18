export type FeedMode = 'recommended' | 'following';

export interface StoryItem {
  id: string;
  username: string;
  displayName: string;
  isCurrentUser?: boolean;
  previewText: string;
  category: string;
  timestamp: string;
}

export interface FeedComment {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  timestamp: string;
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorHandle: string;
  isFollowing: boolean;
  timestamp: string;
  category: string;
  contextLabel?: string;
  contentWarning?: string;
  text: string;
  mediaLabel?: string;
  likeCount: number;
  commentCount: number;
}

export interface SuggestedAccount {
  id: string;
  displayName: string;
  username: string;
  bio: string;
}

export interface TrendingTopic {
  id: string;
  tag: string;
  postsCount: string;
  category: string;
}
