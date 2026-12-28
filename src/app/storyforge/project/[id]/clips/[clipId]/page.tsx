'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Film } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';

export default function ClipDetailPage() {
  const params = useParams<{ id: string; clipId: string }>();
  const { clips } = useStoryForgeStore();
  const clip = clips.find((c) => c.id === params.clipId);

  if (!clip) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050508] text-sm text-zinc-400">
        Clip not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/storyforge/project/${params.id}/clips`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Media Library
          </Link>
          <Link
            href={`/storyforge/project/${params.id}/editor`}
            className="rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            Open in Editor
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-6 space-y-4">
          <div className="flex items-center gap-2 text-violet-300 text-xs font-semibold">
            <Film className="h-4 w-4" /> Clip Asset Details
          </div>
          <h1 className="text-xl font-bold text-white">{clip.title}</h1>
          <p className="text-xs text-zinc-400">{clip.description || 'Contributor media asset.'}</p>
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/[0.06] bg-[#050508] p-4 text-xs sm:grid-cols-3">
            <div><span className="text-zinc-500">Contributor:</span> <span className="text-white">{clip.contributorName}</span></div>
            <div><span className="text-zinc-500">Duration:</span> <span className="text-white">{clip.duration}</span></div>
            <div><span className="text-zinc-500">Uploaded:</span> <span className="text-white">{clip.uploadDate}</span></div>
            <div><span className="text-zinc-500">Consent:</span> <span className="text-emerald-300">{clip.consentStatus}</span></div>
            <div><span className="text-zinc-500">Moderation:</span> <span className="text-violet-300">{clip.moderationStatus}</span></div>
          </div>
        </div>
      </main>
    </div>
  );
}
