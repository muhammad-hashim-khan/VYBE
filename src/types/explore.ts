export const EXPLORE_CATEGORIES = [
  'All',
  'Technology',
  'Artificial Intelligence',
  'Science',
  'Education',
  'Gaming',
  'Business',
  'Design',
  'Photography',
  'Entertainment',
  'Sports',
  'Lifestyle',
  'Environment',
] as const;

export type ExploreCategory = (typeof EXPLORE_CATEGORIES)[number];

export type DiscoveryContentType =
  | 'All'
  | 'Image'
  | 'Discussion'
  | 'Educational'
  | 'Tech Update'
  | 'Video';

export interface ExploreCreator {
  id: string;
  name: string;
  handle: string;
  bio: string;
  category: Exclude<ExploreCategory, 'All'>;
  followers: string;
}

export interface ExploreCommunity {
  id: string;
  name: string;
  description: string;
  category: Exclude<ExploreCategory, 'All'>;
  members: string;
  accentFrom: string;
  accentTo: string;
}

export interface ExploreTopic {
  slug: string;
  name: string;
  category: Exclude<ExploreCategory, 'All'>;
  description: string;
  discussionCount: string;
  trendLabel: string;
}

export interface DiscoveryItem {
  id: string;
  title: string;
  summary: string;
  authorName: string;
  authorHandle: string;
  category: Exclude<ExploreCategory, 'All'>;
  contentType: Exclude<DiscoveryContentType, 'All'>;
  contextLabel: string;
  contentWarning?: string;
  isFeatured: boolean;
  timestamp: string;
  isFollowingAuthor?: boolean;
}
