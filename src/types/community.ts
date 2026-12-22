import type { FeedPost } from '@/types/vybe';

export type CommunityRole = 'Admin' | 'Moderator' | 'Member';

export interface CommunityMember {
  id: string;
  name: string;
  handle: string;
  role: CommunityRole;
  joinedAt: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  category: string;
  segment: 'general' | 'professional' | 'student';
  visibility: 'Public' | 'Private';
  requireApproval: boolean;
  allowMemberPosts: boolean;
  allowComments: boolean;
  rules: string[];
  memberCount: number;
  isJoined: boolean;
  isAdmin: boolean;
  accentFrom: string;
  accentTo: string;
  members: CommunityMember[];
}

export interface CommunityInvitation {
  id: string;
  communityId: string;
  communityName: string;
  senderName: string;
  recipientHandle: string;
  direction: 'received' | 'sent';
  status: 'Pending' | 'Accepted' | 'Declined';
  date: string;
}

export interface MembershipRequest {
  id: string;
  communityId: string;
  applicantName: string;
  applicantHandle: string;
  note: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
}

export interface CommunityEvent {
  id: string;
  communityId: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  isPast?: boolean;
  isJoined: boolean;
  attendeeCount: number;
}

export interface CommunityDiscussion {
  id: string;
  communityId: string;
  title: string;
  category: string;
  description: string;
  authorName: string;
  authorHandle: string;
  likes: number;
  isLiked?: boolean;
  isPinned?: boolean;
  repliesCount: number;
  createdAt: string;
}

export interface CommunityPost extends FeedPost {
  communityId: string;
}
