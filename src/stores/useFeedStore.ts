'use client';

import { create } from 'zustand';
import type {
  CommentItem,
  CommunityItem,
  FeedPost,
  Story,
  SuggestedPerson,
} from '@/types/vybe';

const INITIAL_STORIES: Story[] = [
  { id: 's0', name: 'Add Story', handle: 'you', isSelf: true },
  { id: 's1', name: 'Maya Lin', handle: 'maya_lin' },
  { id: 's2', name: 'Omar K.', handle: 'dev_omar' },
  { id: 's3', name: 'Sara V.', handle: 'sara_audio' },
  { id: 's4', name: 'Leo M.', handle: 'leo_design' },
  { id: 's5', name: 'Nadia C.', handle: 'nadia_lens' },
];

const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'p1',
    authorName: 'Maya Lin',
    authorHandle: 'maya_lin',
    timestamp: '12m ago',
    category: 'Creative',
    contentType: 'video',
    contextLabel: 'Original Creator • Collab Enabled',
    text: 'Wrapped a 60-second short on urban community gardens. Enabled consent-based duet requests so local growers can add their own perspective.',
    media: [
      {
        id: 'm1',
        type: 'video',
        label: 'Urban Gardens — 0:58',
        aspectRatio: '16/9',
        duration: '0:58',
        gradient: 'from-violet-900/50 via-[#14161F] to-blue-900/40',
      },
    ],
    likeCount: 142,
    commentCount: 2,
  },
  {
    id: 'p2',
    authorName: 'Nadia Chen',
    authorHandle: 'nadia_lens',
    timestamp: '35m ago',
    category: 'Following',
    contentType: 'carousel',
    contextLabel: 'Photo Essay • 3 Frames',
    text: 'Morning light across three quiet transit stations. Swipe or use Next/Previous to browse.',
    media: [
      {
        id: 'm2_1',
        type: 'image',
        label: 'Frame 1 — Platform 4 Dawn',
        aspectRatio: '4/5',
        gradient: 'from-indigo-900/60 via-[#14161F] to-cyan-900/40',
        position: 1,
      },
      {
        id: 'm2_2',
        type: 'image',
        label: 'Frame 2 — Concrete Shadows',
        aspectRatio: '4/5',
        gradient: 'from-purple-900/60 via-[#14161F] to-violet-900/40',
        position: 2,
      },
      {
        id: 'm2_3',
        type: 'image',
        label: 'Frame 3 — First Train',
        aspectRatio: '4/5',
        gradient: 'from-blue-900/60 via-[#14161F] to-emerald-900/30',
        position: 3,
      },
    ],
    likeCount: 189,
    commentCount: 1,
  },
  {
    id: 'p3',
    authorName: 'Sara V.',
    authorHandle: 'sara_audio',
    timestamp: '1h ago',
    category: 'Creative',
    contentType: 'music',
    contextLabel: 'AI-Assisted Mastering Disclosed',
    text: 'Dropped an open stem pack for late-night lo-fi visualizers. Request a remix anytime.',
    audio: {
      title: 'Midnight Transit (Open Stem)',
      artist: 'Sara V.',
      duration: '1:24',
      attribution: 'CC-BY 4.0 • Local Demo Audio',
    },
    likeCount: 214,
    commentCount: 1,
  },
  {
    id: 'p4',
    authorName: 'Leo M.',
    authorHandle: 'leo_design',
    timestamp: '2h ago',
    category: 'For You',
    contentType: 'image',
    contextLabel: 'Community Highlight • Double-click image to VYBE',
    text: 'Dark-first UI study: pairing #050507 surfaces with muted silver (#A1A6B8) cuts eye strain.',
    media: [
      {
        id: 'm4',
        type: 'image',
        label: 'Dark-First Contrast Study (1:1)',
        aspectRatio: '1/1',
        gradient: 'from-violet-800/40 via-[#0B0C10] to-blue-900/40',
      },
    ],
    likeCount: 96,
    commentCount: 0,
  },
  {
    id: 'p5',
    authorName: 'Omar K.',
    authorHandle: 'dev_omar',
    timestamp: '3h ago',
    category: 'Wellness',
    contentType: 'text',
    contextLabel: 'Recommended by your "Digital Wellness" weight',
    text: 'Notice how much calmer your morning feels when your feed explains why a post is shown instead of optimizing for outrage.',
    likeCount: 98,
    commentCount: 1,
  },
  {
    id: 'p6',
    authorName: 'Kofi A.',
    authorHandle: 'kofi_motion',
    timestamp: '5h ago',
    category: 'Creative',
    contentType: 'reel',
    contextLabel: 'VYBE Reel • Vertical Short',
    text: 'Subtle spring physics for micro-interactions — smoothness without visual noise.',
    media: [
      {
        id: 'm6',
        type: 'video',
        label: 'Violet Glass Motion Study (0:15)',
        aspectRatio: '4/5',
        duration: '0:15',
        gradient: 'from-fuchsia-900/40 via-[#14161F] to-violet-900/50',
      },
    ],
    likeCount: 155,
    commentCount: 0,
  },
];

export const SUGGESTED_PEOPLE: SuggestedPerson[] = [
  { id: 'sp1', name: 'Sara V.', handle: 'sara_audio', role: 'Sound Designer' },
  { id: 'sp2', name: 'Leo M.', handle: 'leo_design', role: 'Product Designer' },
  { id: 'sp3', name: 'Nadia Chen', handle: 'nadia_lens', role: 'Photographer' },
];

export const TRENDING_TOPICS = [
  { id: 't1', tag: '#ConsentFirst', count: '1.8K posts' },
  { id: 't2', tag: '#DigitalWellness', count: '1.2K posts' },
  { id: 't3', tag: '#SlowMedia', count: '940 posts' },
];

export const RECOMMENDED_COMMUNITIES: CommunityItem[] = [
  { id: 'c1', name: 'Ethical Creators', members: '4.2K members', topic: 'Consent & Provenance' },
  { id: 'c2', name: 'Dark UI Craft', members: '2.9K members', topic: 'Design & Accessibility' },
];

interface FeedState {
  stories: Story[];
  posts: FeedPost[];
  likedIds: string[];
  savedIds: string[];
  followedIds: string[];
  commentsByPost: Record<string, CommentItem[]>;
  toast: string | null;
  toggleLike: (postId: string) => void;
  likeOnly: (postId: string) => void;
  toggleSave: (postId: string) => void;
  toggleFollow: (personId: string) => void;
  addComment: (
    postId: string,
    authorName: string,
    authorHandle: string,
    text: string,
    parentCommentId?: string,
  ) => void;
  toggleCommentLike: (postId: string, commentId: string, replyId?: string) => void;
  editComment: (postId: string, commentId: string, newText: string) => void;
  deleteComment: (postId: string, commentId: string) => void;
  createPost: (post: Omit<FeedPost, 'id' | 'timestamp' | 'likeCount' | 'commentCount'>) => void;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  stories: INITIAL_STORIES,
  posts: INITIAL_POSTS,
  likedIds: [],
  savedIds: [],
  followedIds: [],
  commentsByPost: {
    p1: [
      {
        id: 'cm1',
        authorName: 'Omar K.',
        authorHandle: 'dev_omar',
        text: 'Love the consent-first remix approach here!',
        timestamp: '8m ago',
        likes: 5,
        replies: [
          {
            id: 'r1',
            authorName: 'Maya Lin',
            authorHandle: 'maya_lin',
            text: '@dev_omar Thank you! Excited to see what growers add.',
            timestamp: '4m ago',
            likes: 2,
          },
        ],
      },
      {
        id: 'cm2',
        authorName: 'Leo M.',
        authorHandle: 'leo_design',
        text: 'Clean grading and framing.',
        timestamp: '3m ago',
        likes: 2,
        replies: [],
      },
    ],
    p2: [
      {
        id: 'cm3',
        authorName: 'Sara V.',
        authorHandle: 'sara_audio',
        text: 'Frame 2 lighting is gorgeous.',
        timestamp: '20m ago',
        likes: 3,
        replies: [],
      },
    ],
    p3: [
      {
        id: 'cm4',
        authorName: 'Kofi A.',
        authorHandle: 'kofi_motion',
        text: 'Requested a remix for a motion study!',
        timestamp: '1h ago',
        likes: 4,
        replies: [],
      },
    ],
    p5: [
      {
        id: 'cm5',
        authorName: 'Maya Lin',
        authorHandle: 'maya_lin',
        text: 'Context labels make discovery feel intentional.',
        timestamp: '2h ago',
        likes: 6,
        replies: [],
      },
    ],
  },
  toast: null,

  toggleLike: (postId) =>
    set((state) => {
      const liked = state.likedIds.includes(postId);
      return {
        likedIds: liked
          ? state.likedIds.filter((id) => id !== postId)
          : [...state.likedIds, postId],
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, likeCount: p.likeCount + (liked ? -1 : 1) } : p,
        ),
      };
    }),

  likeOnly: (postId) =>
    set((state) => {
      if (state.likedIds.includes(postId)) return state;
      return {
        likedIds: [...state.likedIds, postId],
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, likeCount: p.likeCount + 1 } : p,
        ),
      };
    }),

  toggleSave: (postId) =>
    set((state) => {
      const saved = state.savedIds.includes(postId);
      return {
        savedIds: saved
          ? state.savedIds.filter((id) => id !== postId)
          : [...state.savedIds, postId],
        toast: saved ? 'Removed from saved posts.' : 'Saved to your collection.',
      };
    }),

  toggleFollow: (personId) =>
    set((state) => {
      const following = state.followedIds.includes(personId);
      return {
        followedIds: following
          ? state.followedIds.filter((id) => id !== personId)
          : [...state.followedIds, personId],
        toast: following ? 'Unfollowed creator.' : 'Following creator.',
      };
    }),

  addComment: (postId, authorName, authorHandle, text, parentCommentId) =>
    set((state) => {
      const trimmed = text.trim();
      if (!trimmed) return state;
      const existing = state.commentsByPost[postId] ?? [];

      if (parentCommentId) {
        return {
          commentsByPost: {
            ...state.commentsByPost,
            [postId]: existing.map((c) =>
              c.id === parentCommentId
                ? {
                    ...c,
                    replies: [
                      ...c.replies,
                      {
                        id: `r_${Date.now()}`,
                        authorName,
                        authorHandle,
                        text: trimmed,
                        timestamp: 'Just now',
                        likes: 0,
                        isOwn: true,
                      },
                    ],
                  }
                : c,
            ),
          },
          posts: state.posts.map((p) =>
            p.id === postId ? { ...p, commentCount: p.commentCount + 1 } : p,
          ),
          toast: 'Reply added.',
        };
      }

      return {
        commentsByPost: {
          ...state.commentsByPost,
          [postId]: [
            ...existing,
            {
              id: `cm_${Date.now()}`,
              authorName,
              authorHandle,
              text: trimmed,
              timestamp: 'Just now',
              likes: 0,
              isOwn: true,
              replies: [],
            },
          ],
        },
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, commentCount: p.commentCount + 1 } : p,
        ),
        toast: 'Comment added.',
      };
    }),

  toggleCommentLike: (postId, commentId, replyId) =>
    set((state) => {
      const existing = state.commentsByPost[postId] ?? [];
      return {
        commentsByPost: {
          ...state.commentsByPost,
          [postId]: existing.map((c) => {
            if (c.id !== commentId) return c;
            if (replyId) {
              return {
                ...c,
                replies: c.replies.map((r) =>
                  r.id === replyId
                    ? { ...r, isLiked: !r.isLiked, likes: r.likes + (r.isLiked ? -1 : 1) }
                    : r,
                ),
              };
            }
            return { ...c, isLiked: !c.isLiked, likes: c.likes + (c.isLiked ? -1 : 1) };
          }),
        },
      };
    }),

  editComment: (postId, commentId, newText) =>
    set((state) => ({
      commentsByPost: {
        ...state.commentsByPost,
        [postId]: (state.commentsByPost[postId] ?? []).map((c) =>
          c.id === commentId ? { ...c, text: newText.trim() || c.text } : c,
        ),
      },
      toast: 'Comment updated.',
    })),

  deleteComment: (postId, commentId) =>
    set((state) => ({
      commentsByPost: {
        ...state.commentsByPost,
        [postId]: (state.commentsByPost[postId] ?? []).filter((c) => c.id !== commentId),
      },
      posts: state.posts.map((p) =>
        p.id === postId ? { ...p, commentCount: Math.max(0, p.commentCount - 1) } : p,
      ),
      toast: 'Comment deleted.',
    })),

  createPost: (postData) =>
    set((state) => ({
      posts: [
        {
          ...postData,
          id: `p_${Date.now()}`,
          timestamp: 'Just now',
          likeCount: 0,
          commentCount: 0,
        },
        ...state.posts,
      ],
      toast: 'Published to your local VYBE feed.',
    })),

  showToast: (msg) => set({ toast: msg }),
  clearToast: () => set({ toast: null }),
}));
