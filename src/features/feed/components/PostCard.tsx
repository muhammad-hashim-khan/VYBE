'use client';

import React, { useState } from 'react';
import { AlertTriangle, Bookmark, MessageCircle, MoreHorizontal, Share2 } from 'lucide-react';
import type { FeedPost } from '@/types/vybe';
import { useFeedStore } from '@/stores/useFeedStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { VybeReactionButton } from '@/features/feed/components/VybeReactionButton';
import { ImageMedia } from '@/features/feed/components/media/ImageMedia';
import { VideoMedia } from '@/features/feed/components/media/VideoMedia';
import { CarouselMedia } from '@/features/feed/components/media/CarouselMedia';
import { MusicMedia } from '@/features/feed/components/media/MusicMedia';
import { CommentDrawer } from '@/features/feed/components/CommentDrawer';

export function PostCard({ post }: { post: FeedPost }) {
  const { likedIds, savedIds, toggleLike, likeOnly, toggleSave, showToast } = useFeedStore();

  const [commentsOpen, setCommentsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [revealWarning, setRevealWarning] = useState(false);

  const isLiked = likedIds.includes(post.id);
  const isSaved = savedIds.includes(post.id);
  const initials = post.authorName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <Card className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600/25 text-xs font-semibold text-violet-200 ring-1 ring-violet-500/40">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-zinc-100">{post.authorName}</span>
                <span className="text-xs text-zinc-400">@{post.authorHandle}</span>
              </div>
              <p className="text-xs text-zinc-500">{post.timestamp}</p>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="More options"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-8 z-20 w-40 rounded-xl border border-white/10 bg-[#14161F] p-1.5 text-xs shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    toggleSave(post.id);
                    setMenuOpen(false);
                  }}
                  className="w-full rounded-lg px-3 py-2 text-left text-zinc-200 hover:bg-white/10"
                >
                  {isSaved ? 'Unsave post' : 'Save post'}
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="text-xs font-medium text-violet-300/90">{post.contextLabel}</p>

        {post.contentWarning && !revealWarning ? (
          <div className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
            <span className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              {post.contentWarning}
            </span>
            <Button size="sm" variant="secondary" onClick={() => setRevealWarning(true)}>
              Show
            </Button>
          </div>
        ) : (
          <>
            <p className="text-sm leading-relaxed text-zinc-200">{post.text}</p>

            {post.contentType === 'image' && post.media?.[0] && (
              <ImageMedia item={post.media[0]} onDoubleLike={() => likeOnly(post.id)} />
            )}

            {(post.contentType === 'video' || post.contentType === 'reel') && post.media?.[0] && (
              <VideoMedia item={post.media[0]} />
            )}

            {post.contentType === 'carousel' && post.media && post.media.length > 0 && (
              <CarouselMedia items={post.media} />
            )}

            {post.contentType === 'music' && post.audio && <MusicMedia track={post.audio} />}
          </>
        )}

        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <div className="flex items-center gap-4">
            <VybeReactionButton
              active={isLiked}
              count={post.likeCount}
              onToggle={() => toggleLike(post.id)}
            />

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
              onClick={() => showToast('Link copied for sharing (local preview).')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleSave(post.id)}
            aria-label="Bookmark post"
            className={`p-1 ${isSaved ? 'text-violet-400' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-violet-500' : ''}`} />
          </button>
        </div>
      </Card>

      <CommentDrawer
        postId={post.id}
        open={commentsOpen}
        onClose={() => setCommentsOpen(false)}
      />
    </>
  );
}
