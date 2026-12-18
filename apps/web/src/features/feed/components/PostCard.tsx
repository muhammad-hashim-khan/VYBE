'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Bookmark,
  EyeOff,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Share2,
} from 'lucide-react';
import type { FeedPost } from '@vybe/shared-types';
import { useFeedStore } from '@/stores/useFeedStore';
import { Avatar, Badge, Button, Card, Input, Modal } from '@/components/ui';

export function PostCard({ post }: { post: FeedPost }) {
  const {
    likedPostIds,
    savedPostIds,
    commentsByPostId,
    toggleLike,
    toggleSave,
    hidePost,
    addComment,
  } = useFeedStore();

  const [menuOpen, setMenuOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [revealWarning, setRevealWarning] = useState(false);
  const [commentText, setCommentText] = useState('');

  const isLiked = likedPostIds.includes(post.id);
  const isSaved = savedPostIds.includes(post.id);
  const comments = commentsByPostId[post.id] ?? [];

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <>
      <Card className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar name={post.authorName} size="md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-zinc-100">{post.authorName}</span>
                <span className="text-xs text-zinc-400">@{post.authorHandle}</span>
              </div>
              <p className="text-xs text-zinc-500">{post.timestamp}</p>
            </div>
          </div>

          <div className="relative flex items-center gap-2">
            <Badge variant="accent">{post.category}</Badge>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Post options"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-white/10 bg-[#14161F] p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    hidePost(post.id);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-200 hover:bg-white/10"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                  Hide from feed
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Context Label */}
        {post.contextLabel && (
          <p className="text-xs text-violet-300/90">{post.contextLabel}</p>
        )}

        {/* Content Warning */}
        {post.contentWarning && !revealWarning ? (
          <div className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{post.contentWarning}</span>
            </div>
            <Button size="sm" variant="secondary" onClick={() => setRevealWarning(true)}>
              Show
            </Button>
          </div>
        ) : (
          <>
            <p className="text-sm leading-relaxed text-zinc-200">{post.text}</p>
            {post.mediaLabel && (
              <div className="flex h-44 items-center justify-center rounded-xl border border-white/10 bg-[#14161F] px-4 text-center text-xs text-zinc-400">
                {post.mediaLabel}
              </div>
            )}
          </>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <div className="flex items-center gap-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => toggleLike(post.id)}
              className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                isLiked ? 'text-violet-400' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-violet-500' : ''}`} />
              <span>{post.likeCount}</span>
            </motion.button>

            <button
              type="button"
              onClick={() => setCommentsOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{post.commentCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleSave(post.id)}
            aria-label="Save post"
            className={`rounded-lg p-1.5 transition-colors ${
              isSaved ? 'text-violet-400' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-violet-500' : ''}`} />
          </button>
        </div>
      </Card>

      {/* Comments Modal */}
      <Modal open={commentsOpen} onClose={() => setCommentsOpen(false)} title="Comments">
        <div className="space-y-4">
          <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
            {comments.length === 0 ? (
              <p className="text-xs text-zinc-400">No comments yet. Start the conversation.</p>
            ) : (
              comments.map((c) => (
                <div key={c.id} className="rounded-xl border border-white/10 bg-[#0B0C10] p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-zinc-200">{c.authorName}</span>
                    <span className="text-zinc-500">{c.timestamp}</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-300">{c.text}</p>
                </div>
              ))
            )}
          </div>
          <form onSubmit={handleAddComment} className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Add a thoughtful comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
            </div>
            <Button type="submit" size="md">
              Post
            </Button>
          </form>
        </div>
      </Modal>

      {/* Share Modal */}
      <Modal open={shareOpen} onClose={() => setShareOpen(false)} title="Share Post">
        <p className="text-sm text-zinc-400">
          Copy link or share this post with your circle (local preview).
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setShareOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </>
  );
}
