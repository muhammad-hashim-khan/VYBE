'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function StoryForgeReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { clips, reviewClip } = useStoryForgeStore();
  const projectClips = clips.filter((c) => c.projectId === id);
  const [note, setNote] = useState('');

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href={`/storyforge/project/${id}`} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
        </Link>

        <h1 className="text-2xl font-bold">Clip Review &amp; Moderation</h1>

        <div className="space-y-4">
          {projectClips.map((clip) => (
            <Card key={clip.id} className="space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold">{clip.title}</h2>
                  <p className="text-xs text-zinc-400">
                    {clip.contributorName} • Consent: {clip.consentStatus} • Moderation: {clip.moderationStatus}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    disabled={clip.consentStatus !== 'Approved'}
                    onClick={() => reviewClip(clip.id, 'Approved', note || 'Approved by reviewer')}
                  >
                    Approve Clip
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => reviewClip(clip.id, 'Rejected', note, 'Quality or guideline issue')}
                  >
                    Reject
                  </Button>
                </div>
              </div>
              <input
                type="text"
                placeholder="Optional review note..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="h-9 w-full rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-100"
              />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
