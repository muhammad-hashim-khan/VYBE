import { create } from 'zustand';
import type { FeedComment, FeedMode, FeedPost } from '@vybe/shared-types';
import { MOCK_COMMENTS, MOCK_POSTS } from '@vybe/business-logic';

interface MobileFeedState {
  feedMode: FeedMode;
  posts: FeedPost[];
  hiddenPostIds: string[];
  likedPostIds: string[];
  savedPostIds: string[];
  viewedStoryIds: string[];
  commentsByPostId: Record<string, FeedComment[]>;
  isLoading: boolean;
  setFeedMode: (mode: FeedMode) => void;
  toggleLike: (postId: string) => void;
  toggleSave: (postId: string) => void;
  hidePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  markStoryViewed: (storyId: string) => void;
  refreshFeed: () => void;
}

export const useFeedStore = create<MobileFeedState>((set) => ({
  feedMode: 'recommended',
  posts: MOCK_POSTS,
  hiddenPostIds: [],
  likedPostIds: [],
  savedPostIds: [],
  viewedStoryIds: [],
  commentsByPostId: MOCK_COMMENTS,
  isLoading: false,

  setFeedMode: (mode) => set({ feedMode: mode }),

  toggleLike: (postId) =>
    set((state) => {
      const liked = state.likedPostIds.includes(postId);
      return {
        likedPostIds: liked
          ? state.likedPostIds.filter((id) => id !== postId)
          : [...state.likedPostIds, postId],
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, likeCount: p.likeCount + (liked ? -1 : 1) } : p,
        ),
      };
    }),

  toggleSave: (postId) =>
    set((state) => {
      const saved = state.savedPostIds.includes(postId);
      return {
        savedPostIds: saved
          ? state.savedPostIds.filter((id) => id !== postId)
          : [...state.savedPostIds, postId],
      };
    }),

  hidePost: (postId) =>
    set((state) => ({
      hiddenPostIds: [...state.hiddenPostIds, postId],
    })),

  addComment: (postId, text) =>
    set((state) => {
      const trimmed = text.trim();
      if (!trimmed) return state;
      const newComment: FeedComment = {
        id: `mc_${Date.now()}`,
        authorName: 'You',
        authorHandle: 'vybe_member',
        text: trimmed,
        timestamp: 'Just now',
      };
      const existing = state.commentsByPostId[postId] ?? [];
      return {
        commentsByPostId: {
          ...state.commentsByPostId,
          [postId]: [...existing, newComment],
        },
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, commentCount: p.commentCount + 1 } : p,
        ),
      };
    }),

  markStoryViewed: (storyId) =>
    set((state) => ({
      viewedStoryIds: state.viewedStoryIds.includes(storyId)
        ? state.viewedStoryIds
        : [...state.viewedStoryIds, storyId],
    })),

  refreshFeed: () => {
    set({ isLoading: true });
    setTimeout(() => set({ isLoading: false }), 650);
  },
}));
