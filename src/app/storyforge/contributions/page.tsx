'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function StoryForgeContributionsPage() {
  const { projects, clips } = useStoryForgeStore();

  const pendingConsent = clips.filter((c) => c.consentStatus === 'Pending').length;
  const approvedClips = clips.filter((c) => c.moderationStatus === 'Approved').length;

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link href="/storyforge" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to StoryForge
        </Link>

        <h1 className="text-2xl font-bold">My Contributions</h1>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Projects Joined</p>
            <p className="mt-1 text-2xl font-bold">{projects.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Clips Submitted</p>
            <p className="mt-1 text-2xl font-bold">{clips.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Pending Consent</p>
            <p className="mt-1 text-2xl font-bold">{pendingConsent}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Approved</p>
            <p className="mt-1 text-2xl font-bold">{approvedClips}</p>
          </Card>
        </div>

        <div className="space-y-3">
          {clips.map((clip) => (
            <Card key={clip.id} className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-semibold">{clip.title}</p>
                <p className="text-xs text-zinc-400">
                  Consent: {clip.consentStatus} • Review: {clip.moderationStatus}
                </p>
              </div>
              <Link href={`/storyforge/project/${clip.projectId}`}>
                <Button size="sm" variant="secondary">Open Project</Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
