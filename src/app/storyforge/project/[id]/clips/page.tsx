'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Film, Search, Upload } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';

export default function ProjectClipsPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { clips } = useStoryForgeStore();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'Approved' | 'Pending'>('All');

  const projectClips = clips
    .filter((c) => c.projectId === projectId)
    .filter((c) => (filter === 'All' ? true : c.moderationStatus === filter))
    .filter((c) => !search.trim() || c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/storyforge/project/${projectId}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
          </Link>
          <Link
            href={`/storyforge/project/${projectId}/upload`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
          >
            <Upload className="h-3.5 w-3.5" /> Upload Clip
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="flex items-center gap-2 text-xl font-bold text-white">
            <Film className="h-5 w-5 text-violet-400" /> Media Library ({projectClips.length})
          </h1>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clips..."
                className="h-9 rounded-xl border border-white/10 bg-[#0B0C12] pl-8 pr-3 text-xs text-white"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
              className="h-9 rounded-xl border border-white/10 bg-[#0B0C12] px-3 text-xs text-zinc-200"
            >
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectClips.map((clip) => (
            <Link
              key={clip.id}
              href={`/storyforge/project/${projectId}/clips/${clip.id}`}
              className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4 transition-colors hover:border-violet-500/40"
            >
              <p className="text-sm font-semibold text-white">{clip.title}</p>
              <p className="mt-1 text-xs text-zinc-400">By {clip.contributorName} · {clip.duration}</p>
              <div className="mt-3 flex items-center gap-2 text-[10px]">
                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-zinc-300">Consent: {clip.consentStatus}</span>
                <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-violet-300">{clip.moderationStatus}</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
