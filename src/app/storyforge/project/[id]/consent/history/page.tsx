'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Shield } from 'lucide-react';
import { useStoryForgeCollaborationStore } from '@/stores/useStoryForgeCollaborationStore';

export default function ConsentHistoryPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { consentHistory } = useStoryForgeCollaborationStore();
  const entries = consentHistory.filter((e) => e.projectId === projectId);

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/storyforge/project/${projectId}/consent`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Consent
          </Link>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-violet-300">
            <Shield className="h-4 w-4" /> Consent Audit History
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-3 px-4 py-8 sm:px-6">
        {entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#0B0C12] p-10 text-center text-xs text-zinc-400">
            No consent events recorded for this project yet.
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white">
                  {entry.contributorName} · <span className="text-violet-300">{entry.action}</span>
                </p>
                <span className="font-mono text-[11px] text-zinc-500">{entry.timestamp}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-300">Asset: {entry.clipTitle}</p>
              {entry.note && <p className="mt-1 text-xs text-zinc-400">{entry.note}</p>}
            </div>
          ))
        )}
      </main>
    </div>
  );
}
