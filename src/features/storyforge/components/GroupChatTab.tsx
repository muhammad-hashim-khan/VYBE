'use client';

import React, { useState } from 'react';
import { Activity, Megaphone, Pin, Send } from 'lucide-react';
import { useStoryForgeStore } from '@/store/storyforgeStore';
import type { Forge } from '@/types/forge';

export function GroupChatTab({ forge }: { forge: Forge }) {
  const { messages, activities, sendChatMessage, togglePinMessage } = useStoryForgeStore();
  const [text, setText] = useState('');
  const [announcement, setAnnouncement] = useState(false);

  const forgeMessages = messages.filter((m) => m.forgeId === forge.id);
  const pinnedMessages = forgeMessages.filter((m) => m.pinned);
  const forgeActivities = activities.filter((a) => a.forgeId === forge.id).slice(0, 8);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendChatMessage(forge.id, text, announcement);
    setText('');
    setAnnouncement(false);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      {/* Main Chat Pane */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111116]">
        {pinnedMessages.length > 0 && (
          <div className="border-b border-white/10 bg-[#9333ea]/10 px-4 py-2.5">
            {pinnedMessages.slice(0, 2).map((pm) => (
              <div key={pm.id} className="flex items-start gap-2 text-xs text-purple-200">
                <Pin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-300" />
                <p>
                  <span className="font-semibold">{pm.authorName}:</span> {pm.text}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="max-h-[430px] min-h-[300px] flex-1 space-y-3 overflow-y-auto p-4">
          {forgeMessages.length === 0 ? (
            <p className="py-12 text-center text-xs text-zinc-500">
              Start the conversation inside {forge.name}.
            </p>
          ) : (
            forgeMessages.map((msg) => (
              <div
                key={msg.id}
                className={`group flex items-start gap-3 rounded-xl border p-3 ${
                  msg.isAnnouncement
                    ? 'border-[#9333ea]/35 bg-[#9333ea]/10'
                    : 'border-white/5 bg-[#0a0a0c]'
                }`}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] font-bold text-purple-200">
                  {msg.avatarInitials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-zinc-100">{msg.authorName}</span>
                      <span className="rounded bg-white/5 px-1.5 py-0.5 text-[9px] text-zinc-400">
                        {msg.role}
                      </span>
                      {msg.isAnnouncement && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-purple-300">
                          <Megaphone className="h-3 w-3" /> Announcement
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-500">{msg.timestamp}</span>
                      <button
                        type="button"
                        onClick={() => togglePinMessage(msg.id)}
                        title={msg.pinned ? 'Unpin' : 'Pin message'}
                        className={`opacity-0 transition-opacity group-hover:opacity-100 ${
                          msg.pinned ? 'text-purple-300 opacity-100' : 'text-zinc-500 hover:text-zinc-200'
                        }`}
                      >
                        <Pin className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">{msg.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSend} className="space-y-2 border-t border-white/10 p-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Message #${forge.name.toLowerCase().replace(/\s+/g, '-')}...`}
              className="h-10 flex-1 rounded-xl border border-white/10 bg-[#0a0a0c] px-3.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setAnnouncement((a) => !a)}
              title="Toggle announcement"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                announcement
                  ? 'border-[#9333ea] bg-[#9333ea]/25 text-purple-200'
                  : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              <Megaphone className="h-4 w-4" />
            </button>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white hover:bg-purple-500"
            >
              <Send className="h-3.5 w-3.5" /> Send
            </button>
          </div>
        </form>
      </div>

      {/* Activity Sidebar */}
      <aside className="rounded-2xl border border-white/10 bg-[#111116] p-4 space-y-3">
        <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300">
          <Activity className="h-3.5 w-3.5 text-purple-400" /> Forge Activity
        </h3>
        {forgeActivities.length === 0 ? (
          <p className="text-xs text-zinc-500">No recent activity.</p>
        ) : (
          <div className="space-y-2.5">
            {forgeActivities.map((act) => (
              <div
                key={act.id}
                className="rounded-xl border border-white/5 bg-[#0a0a0c] px-3 py-2 text-xs"
              >
                <p className="text-zinc-300">{act.text}</p>
                <p className="mt-0.5 text-[10px] text-zinc-500">{act.timestamp}</p>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
