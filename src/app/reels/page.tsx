'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Bookmark,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Music2,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useFeedStore } from '@/stores/useFeedStore';
import { VybeReactionButton } from '@/features/feed/components/VybeReactionButton';
import { CommentDrawer } from '@/features/feed/components/CommentDrawer';
import { Button } from '@/components/ui/Button';

export default function ReelsPage() {
  const { posts, likedIds, savedIds, toggleLike, toggleSave, showToast } = useFeedStore();
  const reels = posts.filter((p) => p.contentType === 'reel' || p.contentType === 'video');

  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [commentsOpen, setCommentsOpen] = useState(false);

  const current = reels[index];
  if (!current) return null;

  const isLiked = likedIds.includes(current.id);
  const isSaved = savedIds.includes(current.id);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] p-4 text-zinc-100">
      <div className="mb-4 flex w-full max-w-md items-center justify-between">
        <Link href="/home" className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to Feed
        </Link>
        <span className="text-xs font-semibold text-violet-300">
          VYBE Reels ({index + 1}/{reels.length})
        </span>
      </div>

      {/* Vertical Reel Frame */}
      <div className="relative flex aspect-[9/16] max-h-[80vh] w-full max-w-sm flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/60 via-[#0B0C10] to-blue-950/50 p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-black/50 px-3 py-1 text-[11px] text-zinc-200 backdrop-blur-md">
            {current.contextLabel}
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="rounded-full bg-black/50 p-2 text-white backdrop-blur-md"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>

        <div className="my-auto text-center">
          <p className="text-sm font-medium text-zinc-200">
            {current.media?.[0]?.label ?? 'Vertical Video Preview'}
          </p>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">{current.authorName}</span>
              <span className="text-xs text-zinc-400">@{current.authorHandle}</span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-200">{current.text}</p>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-violet-300">
              <Music2 className="h-3.5 w-3.5" />
              <span>Original Audio — {current.authorName}</span>
            </div>
          </div>

          {/* Floating Controls */}
          <div className="flex flex-col items-center gap-4">
            <VybeReactionButton
              active={isLiked}
              count={current.likeCount}
              onToggle={() => toggleLike(current.id)}
            />
            <button
              type="button"
              onClick={() => setCommentsOpen(true)}
              className="flex flex-col items-center gap-1 text-xs text-zinc-200"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{current.commentCount}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleSave(current.id)}
              className={isSaved ? 'text-violet-400' : 'text-zinc-200'}
            >
              <Bookmark className={`h-5 w-5 ${isSaved ? 'fill-violet-500' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => showToast('Reel link copied.')}
              className="text-zinc-200"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Prev / Next Navigation */}
      <div className="mt-4 flex gap-3">
        <Button
          size="sm"
          variant="secondary"
          disabled={index === 0}
          onClick={() => setIndex((i) => i - 1)}
        >
          <ChevronUp className="mr-1 h-4 w-4" /> Previous
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={index === reels.length - 1}
          onClick={() => setIndex((i) => i + 1)}
        >
          Next <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </div>

      <CommentDrawer
        postId={current.id}
        open={commentsOpen}
        onClose={() => setCommentsOpen(false)}
      />
    </div>
  );
}
