'use client';

import { create } from 'zustand';
import type { FeedComment, FeedMode, FeedPost } from '@vybe/shared-types';
import { MOCK_COMMENTS, MOCK_POSTS } from '@vybe/business-logic';

interface FeedState {
  feedMode: FeedMode;
  posts: FeedPost[];
  hiddenPostIds: string[];
  likedPostIds: string[];
  savedPostIds: string[];
  followedAccountIds: string[];
  viewedStoryIds: string[];
  commentsByPostId: Record<string, FeedComment[]>;
  isLoading: boolean;
  error: string | null;
  toastMessage: string | null;
  setFeedMode: (mode: FeedMode) => void;
  toggleLike: (postId: string) => void;
  toggleSave: (postId: string) => void;
  hidePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  toggleFollow: (accountId: string) => void;
  markStoryViewed: (storyId: string) => void;
  refreshFeed: () => void;
  simulateError: () => void;
  clearToast: () => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  feedMode: 'recommended',
  posts: MOCK_POSTS,
  hiddenPostIds: [],
  likedPostIds: [],
  savedPostIds: [],
  followedAccountIds: [],
  viewedStoryIds: [],
  commentsByPostId: MOCK_COMMENTS,
  isLoading: false,
  error: null,
  toastMessage: null,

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
        toastMessage: saved ? 'Removed from saved posts.' : 'Saved to your collection.',
      };
    }),

  hidePost: (postId) =>
    set((state) => ({
      hiddenPostIds: [...state.hiddenPostIds, postId],
      toastMessage: 'Post hidden from your feed.',
    })),

  addComment: (postId, text) =>
    set((state) => {
      const trimmed = text.trim();
      if (!trimmed) return state;
      const newComment: FeedComment = {
        id: `c_${Date.now()}`,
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
        toastMessage: 'Comment added locally.',
      };
    }),

  toggleFollow: (accountId) =>
    set((state) => {
      const following = state.followedAccountIds.includes(accountId);
      return {
        followedAccountIds: following
          ? state.followedAccountIds.filter((id) => id !== accountId)
          : [...state.followedAccountIds, accountId],
      };
    }),

  markStoryViewed: (storyId) =>
    set((state) => ({
      viewedStoryIds: state.viewedStoryIds.includes(storyId)
        ? state.viewedStoryIds
        : [...state.viewedStoryIds, storyId],
    })),

  refreshFeed: () => {
    set({ isLoading: true, error: null });
    setTimeout(() => {
      set({ isLoading: false, toastMessage: 'Feed refreshed.' });
    }, 650);
  },

  simulateError: () => set({ error: 'Unable to load feed right now. Please try again.' }),

  clearToast: () => set({ toastMessage: null }),
}));
