'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Pause, Play, Shield, Users } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { useStoryForgeEditorStore } from '@/stores/useStoryForgeEditorStore';

export default function ProjectPreviewPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { projects } = useStoryForgeStore();
  const { clips, aspectRatio, setAspectRatio } = useStoryForgeEditorStore();
  const project = projects.find((p) => p.id === projectId);
  const [playing, setPlaying] = useState(false);

  const blockedClips = clips.filter((c) => c.consentBlocked);

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/storyforge/project/${projectId}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href={`/storyforge/project/${projectId}/editor`}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.08]"
            >
              Open Editor
            </Link>
            <Link
              href={`/storyforge/project/${projectId}/approval`}
              className="rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              Final Approval
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-white">{project?.title ?? 'StoryForge Preview'}</h1>
            <div className="flex gap-1 rounded-xl border border-white/10 bg-[#0B0C12] p-1">
              {(['16:9', '9:16', '1:1', '4:5'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setAspectRatio(r)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] ${
                    aspectRatio === r ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#0e0e18] via-[#090910] to-[#130f24] p-8 text-center">
            <p className="text-xs uppercase tracking-widest text-violet-300">Composition Preview ({aspectRatio})</p>
            <h2 className="mt-2 text-2xl font-bold text-white">{project?.title ?? 'StoryForge Cut'}</h2>
            <p className="mt-2 max-w-md text-xs text-zinc-400">
              {clips.length} timeline clips · Simulated browser composition preview
            </p>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{playing ? 'Pause Preview' : 'Play Preview'}</span>
            </button>
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-5 space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <Shield className="h-4 w-4 text-violet-400" /> Consent Summary
            </h2>
            {blockedClips.length > 0 ? (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
                {blockedClips.length} clip(s) awaiting consent confirmation before final publication.
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> All timeline clips have granted consent.
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-5 space-y-2.5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <Users className="h-4 w-4 text-cyan-400" /> Contributor Credits
            </h2>
            {project?.contributors.map((c) => (
              <div key={c.id} className="flex items-center justify-between text-xs text-zinc-300">
                <span>{c.name} (@{c.username})</span>
                <span className="text-zinc-500">{c.role}</span>
              </div>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
