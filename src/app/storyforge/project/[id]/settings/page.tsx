'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Settings } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';

export default function ProjectSettingsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const projectId = params.id;
  const { projects } = useStoryForgeStore();
  const project = projects.find((p) => p.id === projectId);
  const [title, setTitle] = useState(project?.title ?? '');
  const [saved, setSaved] = useState(false);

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
            <Settings className="h-4 w-4" /> Project Settings
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-6 space-y-4">
          <h1 className="text-lg font-bold text-white">General Settings</h1>
          <div>
            <label className="mb-1.5 block text-xs text-zinc-400">Project Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#050508] px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
          >
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>

        <div className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-6 space-y-3">
          <h2 className="text-sm font-bold text-rose-300">Danger Zone</h2>
          <p className="text-xs text-zinc-400">Archiving or deleting a project preserves contributor consent audit logs.</p>
          <button
            type="button"
            onClick={() => router.push('/storyforge')}
            className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
          >
            Archive Project
          </button>
        </div>
      </main>
    </div>
  );
}
