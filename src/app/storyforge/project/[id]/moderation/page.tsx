'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, CheckCircle, Flag, ShieldAlert, XCircle } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import type { ModerationStatus } from '@/types/storyforge';

const REASONS = ['Quality Issue', 'Inappropriate Content', 'Copyright Concern', 'Missing Consent', 'Incorrect Format', 'Other'];

export default function ProjectModerationPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { clips } = useStoryForgeStore();
  const updateClipModeration = (clipId: string, moderationStatus: ModerationStatus, reviewNote: string) => {
    useStoryForgeStore.setState((s) => ({
      clips: s.clips.map((c) => (c.id === clipId ? { ...c, moderationStatus, reviewNote } : c)),
    }));
  };
  const [filter, setFilter] = useState<ModerationStatus | 'All'>('All');
  const [reason, setReason] = useState(REASONS[0]!);

  const projectClips = clips.filter((c) => c.projectId === projectId);
  const filtered = filter === 'All' ? projectClips : projectClips.filter((c) => c.moderationStatus === filter);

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
          <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
            <ShieldAlert className="h-4 w-4" /> Moderation Queue
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Pending', 'Approved', 'Flagged', 'Rejected'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium ${
                  filter === tab ? 'bg-violet-600 text-white' : 'bg-[#0B0C12] text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#0B0C12] px-3 py-1.5 text-xs text-zinc-200"
          >
            {REASONS.map((r) => (
              <option key={r} value={r}>Reason: {r}</option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          {filtered.map((clip) => (
            <div
              key={clip.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-white">{clip.title}</p>
                <p className="text-xs text-zinc-400">
                  By {clip.contributorName} · Consent: {clip.consentStatus} · Moderation: {clip.moderationStatus}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateClipModeration(clip.id, 'Approved', 'Approved in moderation queue')}
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600/20 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-600/30"
                >
                  <CheckCircle className="h-3.5 w-3.5" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => updateClipModeration(clip.id, 'Flagged', reason)}
                  className="inline-flex items-center gap-1 rounded-xl bg-amber-600/20 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-600/30"
                >
                  <Flag className="h-3.5 w-3.5" /> Flag
                </button>
                <button
                  type="button"
                  onClick={() => updateClipModeration(clip.id, 'Rejected', reason)}
                  className="inline-flex items-center gap-1 rounded-xl bg-rose-600/20 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-600/30"
                >
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
