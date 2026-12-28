'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Layers } from 'lucide-react';
import { useStoryForgeEditorStore } from '@/stores/useStoryForgeEditorStore';

export default function ProjectSequencePage() {
  const params = useParams<{ id: string }>();
  const { tracks, clips } = useStoryForgeEditorStore();

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/storyforge/project/${params.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
          </Link>
          <Link
            href={`/storyforge/project/${params.id}/editor`}
            className="rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            Edit Timeline
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-8 sm:px-6">
        <h1 className="flex items-center gap-2 text-xl font-bold text-white">
          <Layers className="h-5 w-5 text-violet-400" /> Timeline Sequence Overview
        </h1>
        <div className="space-y-3">
          {tracks.map((track) => {
            const trackClips = clips.filter((c) => c.trackId === track.id);
            return (
              <div key={track.id} className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">{track.name}</p>
                  <span className="text-xs text-zinc-400">{trackClips.length} clip(s)</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {trackClips.map((c) => (
                    <span key={c.id} className="rounded-lg border border-white/10 bg-[#050508] px-2.5 py-1 text-xs text-zinc-300">
                      {c.title} ({c.startTime}s – {(c.startTime + c.duration).toFixed(1)}s)
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
