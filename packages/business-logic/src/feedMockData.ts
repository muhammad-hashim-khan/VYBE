import type {
  FeedComment,
  FeedPost,
  StoryItem,
  SuggestedAccount,
  TrendingTopic,
} from '@vybe/shared-types';

export const MOCK_STORIES: StoryItem[] = [
  {
    id: 'story_self',
    username: 'you',
    displayName: 'Add Story',
    isCurrentUser: true,
    previewText: 'Share a mindful moment with your circle.',
    category: 'Personal',
    timestamp: 'Just now',
  },
  {
    id: 'story_1',
    username: 'maya_lin',
    displayName: 'Maya Lin',
    previewText: 'Behind the scenes: building a consent-first short film.',
    category: 'Filmmaking',
    timestamp: '2h ago',
  },
  {
    id: 'story_2',
    username: 'dev_omar',
    displayName: 'Omar K.',
    previewText: 'Why I switched to chronological + topic-weighted feeds.',
    category: 'Digital Wellness',
    timestamp: '4h ago',
  },
  {
    id: 'story_3',
    username: 'sara_audio',
    displayName: 'Sara V.',
    previewText: '30-second ambient synth loop — open for approved remixes.',
    category: 'Music',
    timestamp: '5h ago',
  },
  {
    id: 'story_4',
    username: 'leo_design',
    displayName: 'Leo M.',
    previewText: 'Dark-first UI contrast checklist for mobile creators.',
    category: 'Design',
    timestamp: '7h ago',
  },
];

export const MOCK_POSTS: FeedPost[] = [
  {
    id: 'post_1',
    authorName: 'Maya Lin',
    authorHandle: 'maya_lin',
    isFollowing: true,
    timestamp: '18m ago',
    category: 'Creative',
    contextLabel: 'Original Creator • Collab Enabled',
    text: 'Just wrapped a 60-second documentary on urban community gardens. Enabled consent-based duet requests so local growers can add their own clips.',
    mediaLabel: '16:9 Video Preview — Urban Gardens (0:58)',
    likeCount: 142,
    commentCount: 2,
  },
  {
    id: 'post_2',
    authorName: 'Omar K.',
    authorHandle: 'dev_omar',
    isFollowing: true,
    timestamp: '1h ago',
    category: 'Digital Wellness',
    contextLabel: 'Recommended by your "Tech Ethics" weight',
    text: 'Notice how much calmer your morning feels when your feed shows why a post is there instead of optimizing for outrage. Small UX choices change everything.',
    likeCount: 89,
    commentCount: 1,
  },
  {
    id: 'post_3',
    authorName: 'Sara V.',
    authorHandle: 'sara_audio',
    isFollowing: false,
    timestamp: '3h ago',
    category: 'Music',
    contextLabel: 'AI-Assisted Mastering Disclosed',
    contentWarning: 'Contains flashing stage lights in preview',
    text: 'Dropped an open stem pack for anyone experimenting with late-night lo-fi visuals. Tag me if you request a remix!',
    mediaLabel: 'Audio Waveform — Midnight Transit (1:24)',
    likeCount: 214,
    commentCount: 1,
  },
  {
    id: 'post_4',
    authorName: 'Leo M.',
    authorHandle: 'leo_design',
    isFollowing: false,
    timestamp: '5h ago',
    category: 'Design',
    contextLabel: 'Community Highlight',
    text: 'Typography tip: on dark charcoal surfaces, slightly muted secondary text (#A1A6B8) reduces eye strain far better than pure gray.',
    likeCount: 64,
    commentCount: 0,
  },
];

export const MOCK_COMMENTS: Record<string, FeedComment[]> = {
  post_1: [
    {
      id: 'c_1',
      authorName: 'Omar K.',
      authorHandle: 'dev_omar',
      text: 'Love the consent-first remix approach here!',
      timestamp: '12m ago',
    },
    {
      id: 'c_2',
      authorName: 'Leo M.',
      authorHandle: 'leo_design',
      text: 'The color grading on those garden shots is super clean.',
      timestamp: '5m ago',
    },
  ],
  post_2: [
    {
      id: 'c_3',
      authorName: 'Maya Lin',
      authorHandle: 'maya_lin',
      text: '100% agree. Context labels make discovery feel intentional.',
      timestamp: '40m ago',
    },
  ],
  post_3: [
    {
      id: 'c_4',
      authorName: 'Leo M.',
      authorHandle: 'leo_design',
      text: 'Sent a collab request for a visualizer!',
      timestamp: '2h ago',
    },
  ],
};

export const MOCK_SUGGESTED_ACCOUNTS: SuggestedAccount[] = [
  {
    id: 'acc_1',
    displayName: 'Sara V.',
    username: 'sara_audio',
    bio: 'Sound designer & open-stem creator',
  },
  {
    id: 'acc_2',
    displayName: 'Leo M.',
    username: 'leo_design',
    bio: 'Accessible dark-first product design',
  },
  {
    id: 'acc_3',
    displayName: 'Nadia Chen',
    username: 'nadia_lens',
    bio: 'Street photography & visual essays',
  },
];

export const MOCK_TRENDING_TOPICS: TrendingTopic[] = [
  { id: 't_1', tag: '#ConsentFirst', postsCount: '1.8K posts', category: 'Creators' },
  { id: 't_2', tag: '#DigitalWellness', postsCount: '1.2K posts', category: 'Mindfulness' },
  { id: 't_3', tag: '#OpenStems', postsCount: '940 posts', category: 'Music' },
];
