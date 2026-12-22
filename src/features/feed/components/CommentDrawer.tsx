'use client';

import React, { useState } from 'react';
import { Copy, Flag, Heart, Pencil, Send, Trash2, X } from 'lucide-react';
import type { CommentItem } from '@/types/vybe';
import { useAuthStore } from '@/stores/useAuthStore';
import { useFeedStore } from '@/stores/useFeedStore';
import { Button } from '@/components/ui/Button';

const EMOJIS = ['✨', '🔥', '👏', '💜', '🎧', '🌱'];

export function CommentDrawer({
  postId,
  open,
  onClose,
}: {
  postId: string;
  open: boolean;
  onClose: () => void;
}) {
  const user = useAuthStore((s) => s.user);
  const {
    commentsByPost,
    addComment,
    toggleCommentLike,
    editComment,
    deleteComment,
    showToast,
  } = useFeedStore();

  const [sort, setSort] = useState<'relevant' | 'newest' | 'oldest'>('relevant');
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState<{ id: string; handle: string } | null>(null);
  const [expandedReplies, setExpandedReplies] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  if (!open) return null;

  const rawComments = commentsByPost[postId] ?? [];
  const sorted = [...rawComments].sort((a, b) => {
    if (sort === 'relevant') return b.likes - a.likes;
    if (sort === 'newest') return b.id.localeCompare(a.id);
    return a.id.localeCompare(b.id);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addComment(
      postId,
      user?.fullName ?? 'You',
      user?.username ?? 'vybe_user',
      text,
      replyTo?.id,
    );
    setText('');
    if (replyTo && !expandedReplies.includes(replyTo.id)) {
      setExpandedReplies((prev) => [...prev, replyTo.id]);
    }
    setReplyTo(null);
  };

  const toggleExpand = (id: string) => {
    setExpandedReplies((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm md:items-center md:p-4">
      <div className="flex max-h-[85vh] w-full flex-col rounded-t-3xl border border-white/10 bg-[#0B0C10] shadow-2xl md:max-w-lg md:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-semibold">Comments</h3>
            <select
              aria-label="Sort comments"
              value={sort}
              onChange={(e) => setSort(e.target.value as 'relevant' | 'newest' | 'oldest')}
              className="rounded-lg border border-white/10 bg-[#050507] px-2 py-1 text-xs text-zinc-300"
            >
              <option value="relevant">Most Relevant</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
          <button onClick={onClose} aria-label="Close comments" className="text-zinc-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {sorted.length === 0 ? (
            <p className="py-8 text-center text-xs text-zinc-500">
              No comments yet. Start a thoughtful conversation.
            </p>
          ) : (
            sorted.map((c: CommentItem) => {
              const isExpanded = expandedReplies.includes(c.id);
              return (
                <div key={c.id} className="space-y-2.5">
                  <div className="rounded-xl border border-white/10 bg-[#14161F]/60 p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-zinc-100">
                        {c.authorName}{' '}
                        <span className="font-normal text-zinc-500">@{c.authorHandle}</span>
                      </span>
                      <span className="text-zinc-500">{c.timestamp}</span>
                    </div>

                    {editingId === c.id ? (
                      <div className="mt-2 flex gap-2">
                        <input
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="flex-1 rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1 text-xs text-zinc-100"
                        />
                        <Button
                          size="sm"
                          onClick={() => {
                            editComment(postId, c.id, editText);
                            setEditingId(null);
                          }}
                        >
                          Save
                        </Button>
                      </div>
                    ) : (
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{c.text}</p>
                    )}

                    <div className="mt-2.5 flex items-center gap-4 text-[11px] text-zinc-400">
                      <button
                        type="button"
                        onClick={() => toggleCommentLike(postId, c.id)}
                        className={`inline-flex items-center gap-1 ${c.isLiked ? 'text-violet-400' : 'hover:text-white'}`}
                      >
                        <Heart className={`h-3 w-3 ${c.isLiked ? 'fill-violet-500' : ''}`} />
                        {c.likes}
                      </button>
                      <button
                        type="button"
                        onClick={() => setReplyTo({ id: c.id, handle: c.authorHandle })}
                        className="hover:text-white"
                      >
                        Reply
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(c.text);
                          showToast('Comment copied.');
                        }}
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        <Copy className="h-3 w-3" /> Copy
                      </button>
                      {c.isOwn ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(c.id);
                              setEditText(c.text);
                            }}
                            className="inline-flex items-center gap-1 hover:text-white"
                          >
                            <Pencil className="h-3 w-3" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteComment(postId, c.id)}
                            className="inline-flex items-center gap-1 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="h-3 w-3" /> Delete
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => showToast('Comment reported (UI preview).')}
                          className="inline-flex items-center gap-1 hover:text-amber-300"
                        >
                          <Flag className="h-3 w-3" /> Report
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Nested Replies */}
                  {c.replies.length > 0 && (
                    <div className="ml-5 space-y-2 border-l border-white/10 pl-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(c.id)}
                        className="text-[11px] font-medium text-violet-400 hover:underline"
                      >
                        {isExpanded
                          ? 'Hide replies'
                          : `View ${c.replies.length} ${c.replies.length === 1 ? 'reply' : 'replies'}`}
                      </button>

                      {isExpanded &&
                        c.replies.map((r) => (
                          <div key={r.id} className="rounded-xl border border-white/10 bg-[#050507] p-3">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-zinc-200">
                                {r.authorName}{' '}
                                <span className="font-normal text-zinc-500">@{r.authorHandle}</span>
                              </span>
                              <span className="text-zinc-500">{r.timestamp}</span>
                            </div>
                            <p className="mt-1 text-xs text-zinc-300">{r.text}</p>
                            <button
                              type="button"
                              onClick={() => toggleCommentLike(postId, c.id, r.id)}
                              className={`mt-1.5 inline-flex items-center gap-1 text-[11px] ${
                                r.isLiked ? 'text-violet-400' : 'text-zinc-400 hover:text-white'
                              }`}
                            >
                              <Heart className={`h-3 w-3 ${r.isLiked ? 'fill-violet-500' : ''}`} />
                              {r.likes}
                            </button>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Composer */}
        <form onSubmit={handleSubmit} className="space-y-2 border-t border-white/10 p-4">
          {replyTo && (
            <div className="flex items-center justify-between rounded-lg bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
              <span>Replying to @{replyTo.handle}</span>
              <button type="button" onClick={() => setReplyTo(null)} className="hover:text-white">
                Cancel
              </button>
            </div>
          )}

          <div className="flex gap-1.5">
            {EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => setText((t) => t + em)}
                className="rounded-md px-1.5 py-0.5 text-sm hover:bg-white/10"
              >
                {em}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              maxLength={300}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a thoughtful comment..."
              className="h-10 flex-1 rounded-xl border border-white/10 bg-[#050507] px-3.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <Button type="submit" size="sm">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </div>
          <p className="text-right text-[10px] text-zinc-500">{text.length}/300</p>
        </form>
      </div>
    </div>
  );
}
