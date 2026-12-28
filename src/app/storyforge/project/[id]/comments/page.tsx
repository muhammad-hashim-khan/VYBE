'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, MessageSquare, Send } from 'lucide-react';
import { useStoryForgeCollaborationStore } from '@/stores/useStoryForgeCollaborationStore';

export default function ProjectCommentsPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { comments, addComment } = useStoryForgeCollaborationStore();
  const [text, setText] = useState('');

  const projectComments = comments.filter((c) => c.projectId === projectId);

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/storyforge/project/${projectId}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
          </Link>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-violet-300">
            <MessageSquare className="h-4 w-4" /> Project Comments
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            addComment(projectId, text.trim());
            setText('');
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment or @mention a contributor..."
            className="flex-1 rounded-xl border border-white/10 bg-[#0B0C12] px-4 py-2.5 text-xs text-white"
          />
          <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white">
            <Send className="h-3.5 w-3.5" /> Post
          </button>
        </form>

        <div className="space-y-3">
          {projectComments.map((c) => (
            <div key={c.id} className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">{c.authorName} <span className="text-zinc-500">{c.authorHandle}</span></span>
                <span className="text-zinc-500">{c.timestamp}</span>
              </div>
              <p className="text-xs text-zinc-200">{c.message}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
