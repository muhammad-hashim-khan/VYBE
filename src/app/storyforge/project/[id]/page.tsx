'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Film, ShieldCheck, Sliders, Upload, UserPlus } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const STAGES = [
  'Project Created',
  'Contributors Invited',
  'Clips Submitted',
  'Consent Verified',
  'Moderation Completed',
  'Video Processing',
  'Final Approval',
  'Published',
];

export default function StoryForgeProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { projects, clips, activities } = useStoryForgeStore();
  const [clipFilter, setClipFilter] = useState<'All' | 'PendingConsent' | 'Approved' | 'Rejected'>('All');

  const project = projects.find((p) => p.id === id);
  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] text-zinc-100">
        <p className="text-sm text-zinc-400">Project not found.</p>
        <Link href="/storyforge" className="mt-4">
          <Button>Back to StoryForge</Button>
        </Link>
      </div>
    );
  }

  const projectClips = clips.filter((c) => c.projectId === project.id);
  const filteredClips = projectClips.filter((c) => {
    if (clipFilter === 'PendingConsent') return c.consentStatus !== 'Approved';
    if (clipFilter === 'Approved') return c.moderationStatus === 'Approved' && c.consentStatus === 'Approved';
    if (clipFilter === 'Rejected') return c.moderationStatus === 'Rejected';
    return true;
  });

  const projectActivities = activities.filter((a) => a.projectId === project.id);
  const completedStages = Math.max(1, Math.round((project.progressPercent / 100) * STAGES.length));

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <Link href="/storyforge" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to StoryForge
        </Link>

        {/* Project Header */}
        <Card className="space-y-4 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-violet-300">{project.category}</span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-zinc-200">
                  {project.status}
                </span>
              </div>
              <h1 className="text-2xl font-bold">{project.title}</h1>
              <p className="text-sm text-zinc-400">{project.description}</p>
              <p className="text-xs text-zinc-500">
                Owner: {project.ownerName} (@{project.ownerHandle}) • Deadline: {project.deadline}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link href={`/storyforge/invitations`}>
                <Button size="sm" variant="secondary">
                  <UserPlus className="mr-1.5 h-3.5 w-3.5" /> Invite
                </Button>
              </Link>
              <Link href={`/storyforge/project/${project.id}/upload`}>
                <Button size="sm">
                  <Upload className="mr-1.5 h-3.5 w-3.5" /> Upload Clip
                </Button>
              </Link>
            </div>
          </div>

          {/* Workflow Navigation */}
          <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
            <Link href={`/storyforge/project/${project.id}/consent`}>
              <Button size="sm" variant="secondary">
                <ShieldCheck className="mr-1.5 h-3.5 w-3.5 text-violet-400" /> Consent &amp; Permissions
              </Button>
            </Link>
            <Link href={`/storyforge/project/${project.id}/review`}>
              <Button size="sm" variant="secondary">Review &amp; Moderation</Button>
            </Link>
            <Link href={`/storyforge/project/${project.id}/processing`}>
              <Button size="sm" variant="secondary">
                <Sliders className="mr-1.5 h-3.5 w-3.5 text-blue-400" /> Video Processing
              </Button>
            </Link>
            <Link href={`/storyforge/project/${project.id}/approval`}>
              <Button size="sm" variant="secondary">Final Approval &amp; Publish</Button>
            </Link>
          </div>
        </Card>

        {/* 8-Stage Progress Tracker */}
        <Card className="space-y-3 p-5">
          <h2 className="text-sm font-semibold">Project Progress</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {STAGES.map((stage, idx) => {
              const done = idx < completedStages;
              return (
                <div
                  key={stage}
                  className={`rounded-xl border p-2.5 text-center text-[11px] ${
                    done
                      ? 'border-violet-500/40 bg-violet-600/15 text-violet-200'
                      : 'border-white/10 bg-[#050507] text-zinc-500'
                  }`}
                >
                  <CheckCircle2
                    className={`mx-auto mb-1 h-4 w-4 ${done ? 'text-violet-400' : 'text-zinc-600'}`}
                  />
                  {stage}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Clips & Contributors */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold">Clip Collection ({projectClips.length})</h2>
              <div className="flex gap-1.5 text-xs">
                {(['All', 'PendingConsent', 'Approved', 'Rejected'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setClipFilter(f)}
                    className={`rounded-lg px-2.5 py-1 ${
                      clipFilter === f ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    {f === 'PendingConsent' ? 'Pending Consent' : f}
                  </button>
                ))}
              </div>
            </div>

            {filteredClips.length === 0 ? (
              <Card className="py-8 text-center text-xs text-zinc-400">
                No clips match this filter.
              </Card>
            ) : (
              <div className="space-y-3">
                {filteredClips.map((clip) => (
                  <Card key={clip.id} className="flex items-center justify-between gap-4 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-[#14161F] text-violet-400">
                        <Film className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{clip.title}</p>
                        <p className="text-xs text-zinc-400">
                          {clip.contributorName} • {clip.duration} • {clip.uploadDate}
                        </p>
                      </div>
                    </div>
                    <div className="text-right text-[11px]">
                      <p className="text-zinc-300">Consent: {clip.consentStatus}</p>
                      <p className="text-zinc-400">Review: {clip.moderationStatus}</p>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Contributors & Activity */}
          <div className="space-y-6">
            <Card className="space-y-3 p-4">
              <h2 className="text-sm font-semibold">Contributors ({project.contributors.length})</h2>
              <div className="space-y-2.5">
                {project.contributors.map((c) => (
                  <div key={c.id} className="flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-zinc-200">{c.name}</p>
                      <p className="text-zinc-500">@{c.username} • {c.role}</p>
                    </div>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300">
                      {c.consentStatus}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="space-y-3 p-4">
              <h2 className="text-sm font-semibold">Project Activity</h2>
              <div className="space-y-2">
                {projectActivities.map((act) => (
                  <div key={act.id} className="border-l border-violet-500/30 pl-3 text-xs">
                    <p className="text-zinc-300">{act.message}</p>
                    <p className="text-[11px] text-zinc-500">{act.timestamp}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
