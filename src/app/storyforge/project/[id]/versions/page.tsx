'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, History, Plus } from 'lucide-react';
import { useStoryForgeEditorStore } from '@/stores/useStoryForgeEditorStore';

export default function ProjectVersionsPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { versions, saveVersion } = useStoryForgeEditorStore();
  const [name, setName] = useState('');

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
            <History className="h-4 w-4" /> Version History
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Snapshot name (e.g., v1.2 Color Graded)..."
            className="flex-1 rounded-xl border border-white/10 bg-[#0B0C12] px-3.5 py-2 text-xs text-white"
          />
          <button
            type="button"
            onClick={() => {
              saveVersion(projectId, name.trim() || `Snapshot ${versions.length + 1}`, 'Manual checkpoint');
              setName('');
            }}
            className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Save Snapshot
          </button>
        </div>

        <div className="space-y-3">
          {versions.map((v) => (
            <div key={v.id} className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white">{v.name}</p>
                <span className="text-xs text-zinc-500">{v.timestamp}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">{v.description} · {v.clipCount} clips · By {v.editorName}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
