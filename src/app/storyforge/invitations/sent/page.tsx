'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, RefreshCw, XCircle } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';

export default function SentInvitationsPage() {
  const { invitations } = useStoryForgeStore();
  const [cancelledIds, setCancelledIds] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  const sentInvites = invitations.filter((i) => i.direction === 'sent');

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/storyforge/invitations"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Received Invitations
          </Link>
          <span className="text-xs font-semibold text-zinc-300"> Sent Invitations ({sentInvites.length})</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-4 px-4 py-8 sm:px-6">
        {notice && (
          <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2.5 text-xs text-violet-200">
            {notice}
          </div>
        )}

        {sentInvites.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#0B0C12] p-10 text-center">
            <Mail className="mx-auto h-8 w-8 text-zinc-600" />
            <p className="mt-2 text-sm font-semibold text-white">No sent invitations yet</p>
            <p className="mt-1 text-xs text-zinc-400">Open any StoryForge project and invite collaborators.</p>
          </div>
        ) : (
          sentInvites.map((inv) => {
            const isCancelled = cancelledIds.includes(inv.id);
            return (
              <div
                key={inv.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-white">
                    {inv.recipientHandle} · <span className="text-violet-300">{inv.projectTitle}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">{inv.message}</p>
                  <p className="mt-1 text-[11px] text-zinc-500">Sent {inv.date} · Status: {isCancelled ? 'Cancelled' : inv.status}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setNotice(`Resent invitation to ${inv.recipientHandle}`)}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.08]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Resend
                  </button>
                  {!isCancelled && (
                    <button
                      type="button"
                      onClick={() => {
                        setCancelledIds((prev) => [...prev, inv.id]);
                        setNotice(`Cancelled invitation to ${inv.recipientHandle}`);
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </main>
    </div>
  );
}
