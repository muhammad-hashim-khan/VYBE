'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Copy, Paperclip, Reply, Send, Smile, Trash2 } from 'lucide-react';
import type { MessageAttachment } from '@/types/messages';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const EMOJIS = ['✨', '👏', '💜', '🔥', '🎧'];

export function ChatThread({ conversationId }: { conversationId: string }) {
  const {
    conversations,
    messages,
    sendMessage,
    deleteMessage,
    toggleReaction,
    markAsRead,
  } = useMessagesStore();

  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState<string | undefined>();
  const [attachment, setAttachment] = useState<MessageAttachment | undefined>();
  const [showEmojis, setShowEmojis] = useState(false);

  const conv = conversations.find((c) => c.id === conversationId);
  const thread = messages.filter((m) => m.conversationId === conversationId);

  useEffect(() => {
    markAsRead(conversationId);
  }, [conversationId, markAsRead]);

  if (!conv) {
    return (
      <Card className="py-10 text-center text-xs text-zinc-400">
        Conversation not found.
      </Card>
    );
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !attachment) return;
    sendMessage(conversationId, text, replyTo, attachment);
    setText('');
    setReplyTo(undefined);
    setAttachment(undefined);
  };

  return (
    <Card className="flex h-[70vh] flex-col justify-between p-0">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <div>
          <h2 className="text-sm font-bold">{conv.title}</h2>
          <p className="text-[11px] text-zinc-400">
            {conv.isGroup
              ? `${conv.members?.length ?? 0} members`
              : conv.online
                ? 'Online'
                : 'Offline'}
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <Link href={`/messages/${conversationId}/media`}>
            <Button size="sm" variant="ghost">Media</Button>
          </Link>
          <Link href={`/messages/${conversationId}/links`}>
            <Button size="sm" variant="ghost">Links</Button>
          </Link>
          {conv.isGroup && (
            <Link href={`/messages/group/${conversationId}/info`}>
              <Button size="sm" variant="secondary">Group Info</Button>
            </Link>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {thread.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.isOwn ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-md space-y-1.5 rounded-2xl px-4 py-2.5 text-xs ${
                m.isOwn
                  ? 'bg-violet-600 text-white'
                  : 'border border-white/10 bg-[#14161F] text-zinc-200'
              }`}
            >
              {conv.isGroup && !m.isOwn && (
                <p className="text-[10px] font-semibold text-violet-300">{m.senderName}</p>
              )}
              {m.replyToText && (
                <p className="rounded-lg bg-black/25 px-2 py-1 text-[11px] opacity-80">
                  Replying to: {m.replyToText}
                </p>
              )}
              {m.attachment && (
                <div className="rounded-lg bg-black/30 p-2 text-[11px]">
                  {m.attachment.url && m.attachment.type === 'image' ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.attachment.url} alt={m.attachment.label} className="max-h-40 rounded" />
                  ) : (
                    <span>Attachment: {m.attachment.label}</span>
                  )}
                </div>
              )}
              <p className="leading-relaxed">{m.text}</p>
              <div className="flex items-center justify-end gap-2 text-[10px] opacity-75">
                <span>{m.timestamp}</span>
                {m.isOwn && <span>{m.status}</span>}
              </div>
            </div>

            <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-500">
              {m.reactions.length > 0 && <span>{m.reactions.join(' ')}</span>}
              <button type="button" onClick={() => toggleReaction(m.id, '✨')} className="hover:text-white">
                React
              </button>
              <button type="button" onClick={() => setReplyTo(m.text)} className="hover:text-white">
                <Reply className="inline h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(m.text)}
                className="hover:text-white"
              >
                <Copy className="inline h-3 w-3" />
              </button>
              {m.isOwn && (
                <button type="button" onClick={() => deleteMessage(m.id)} className="text-red-400">
                  <Trash2 className="inline h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Composer */}
      <form onSubmit={handleSend} className="space-y-2 border-t border-white/10 p-4">
        {replyTo && (
          <div className="flex items-center justify-between rounded-lg bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
            <span className="truncate">Replying to: {replyTo}</span>
            <button type="button" onClick={() => setReplyTo(undefined)}>Cancel</button>
          </div>
        )}
        {showEmojis && (
          <div className="flex gap-2">
            {EMOJIS.map((em) => (
              <button key={em} type="button" onClick={() => setText((t) => t + em)} className="text-sm">
                {em}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <label className="cursor-pointer rounded-lg p-2 text-zinc-400 hover:bg-white/5">
            <Paperclip className="h-4 w-4" />
            <input
              type="file"
              accept="image/*,video/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setAttachment({
                    id: `att_${Date.now()}`,
                    type: f.type.startsWith('video/') ? 'video' : 'image',
                    url: URL.createObjectURL(f),
                    label: f.name,
                  });
                }
              }}
            />
          </label>
          <button
            type="button"
            onClick={() => setShowEmojis((s) => !s)}
            className="rounded-lg p-2 text-zinc-400 hover:bg-white/5"
          >
            <Smile className="h-4 w-4" />
          </button>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a message..."
            className="h-10 flex-1 rounded-xl border border-white/10 bg-[#050507] px-3.5 text-xs text-zinc-100"
          />
          <Button type="submit" size="sm">
            <Send className="h-3.5 w-3.5" />
          </Button>
        </div>
      </form>
    </Card>
  );
}
