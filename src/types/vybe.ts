export interface DemoUser {
  id: string;
  fullName: string;
  username: string;
  email: string;
  bio: string;
}

export interface Story {
  id: string;
  name: string;
  handle: string;
  isSelf?: boolean;
  viewed?: boolean;
}

export type PostContentType =
  | 'text'
  | 'image'
  | 'video'
  | 'reel'
  | 'carousel'
  | 'music'
  | 'mixed';

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url?: string;
  gradient?: string;
  label: string;
  aspectRatio?: '16/9' | '4/5' | '1/1';
  duration?: string;
  position?: number;
}

export interface AudioTrack {
  title: string;
  artist: string;
  duration: string;
  attribution: string;
}

export interface CommentReply {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
  isOwn?: boolean;
}

export interface CommentItem {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
  isOwn?: boolean;
  replies: CommentReply[];
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorHandle: string;
  timestamp: string;
  category: 'For You' | 'Following' | 'Creative' | 'Wellness';
  contentType: PostContentType;
  contextLabel: string;
  contentWarning?: string;
  visibility?: 'public' | 'followers' | 'circle';
  text: string;
  media?: MediaItem[];
  audio?: AudioTrack;
  likeCount: number;
  commentCount: number;
}

export interface SuggestedPerson {
  id: string;
  name: string;
  handle: string;
  role: string;
}

export interface CommunityItem {
  id: string;
  name: string;
  members: string;
  topic: string;
}
