'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Clapperboard, Film, Mail, Plus, Search, Users } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

type TabKey = 'All' | 'Created' | 'Collaborating' | 'Drafts' | 'Completed';

export default function StoryForgeDashboardPage() {
  const { projects, clips, invitations } = useStoryForgeStore();
  const [tab, setTab] = useState<TabKey>('All');
  const [query, setQuery] = useState('');

  const filtered = projects.filter((p) => {
    if (query.trim() && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
    if (tab === 'Created') return p.isOwnedByMe;
    if (tab === 'Collaborating') return !p.isOwnedByMe;
    if (tab === 'Drafts') return p.status === 'Draft';
    if (tab === 'Completed') return p.status === 'Published';
    return true;
  });

  const pendingInvites = invitations.filter((i) => i.direction === 'received' && i.status === 'Pending').length;
  const completedCount = projects.filter((p) => p.status === 'Published').length;

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <div className="flex items-center gap-2.5">
              <Clapperboard className="h-6 w-6 text-violet-400" />
              <h1 className="text-3xl font-bold tracking-tight">StoryForge</h1>
            </div>
            <p className="text-sm font-medium text-violet-300">
              One moment. Many perspectives. One story.
            </p>
            <p className="text-xs text-zinc-400">
              Bring people together to create meaningful videos through shared moments and collaborative storytelling.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link href="/storyforge/contributions">
              <Button variant="secondary" size="sm">My Contributions</Button>
            </Link>
            <Link href="/storyforge/invitations">
              <Button variant="secondary" size="sm">
                <Mail className="mr-1.5 h-3.5 w-3.5" />
                Invitations ({pendingInvites})
              </Button>
            </Link>
            <Link href="/storyforge/create">
              <Button size="sm">
                <Plus className="mr-1.5 h-3.5 w-3.5" />
                Create Project
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <Card className="grid items-center gap-6 border-violet-500/20 bg-gradient-to-br from-violet-950/35 via-[#0B0C10] to-blue-950/25 p-6 md:grid-cols-2">
          <div className="space-y-3">
            <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-0.5 text-xs font-medium text-violet-300">
              Consent-Based Collaborative Video
            </span>
            <h2 className="text-2xl font-bold">Multiple clips. Verified consent. One unified story.</h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              Invite contributors, collect individual clips, verify explicit permissions, review &amp; moderate, and combine them into one collaborative video.
            </p>
            <Link href="/storyforge/create" className="inline-block pt-1">
              <Button>Start Creating Together</Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#050507]/80 p-4 text-center text-xs">
            <div className="rounded-xl border border-white/10 bg-[#14161F] p-3">
              <Film className="mx-auto mb-1.5 h-5 w-5 text-violet-400" />
              Clip 1
            </div>
            <div className="rounded-xl border border-white/10 bg-[#14161F] p-3">
              <Film className="mx-auto mb-1.5 h-5 w-5 text-blue-400" />
              Clip 2
            </div>
            <div className="rounded-xl border border-violet-500/40 bg-violet-600/20 p-3 font-semibold text-violet-200">
              <Users className="mx-auto mb-1.5 h-5 w-5 text-violet-300" />
              Final Story
            </div>
          </div>
        </Card>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Total Projects</p>
            <p className="mt-1 text-2xl font-bold">{projects.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Active Collaborations</p>
            <p className="mt-1 text-2xl font-bold">{projects.length - completedCount}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Pending Invitations</p>
            <p className="mt-1 text-2xl font-bold">{pendingInvites}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-zinc-400">Completed Videos</p>
            <p className="mt-1 text-2xl font-bold">{completedCount}</p>
          </Card>
        </div>

        {/* Filter & Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Created', 'Collaborating', 'Drafts', 'Completed'] as TabKey[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                  tab === t
                    ? 'bg-violet-600 text-white'
                    : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="h-9 w-full rounded-xl border border-white/10 bg-[#0B0C10] pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500"
            />
          </div>
        </div>

        {/* Project Cards */}
        {filtered.length === 0 ? (
          <Card className="py-10 text-center text-sm text-zinc-400">
            No StoryForge projects match this filter.
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((project) => {
              const clipCount = clips.filter((c) => c.projectId === project.id).length;
              return (
                <Card key={project.id} className="flex flex-col justify-between space-y-4 p-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-violet-300">{project.category}</span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-200">
                        {project.status}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-zinc-100">{project.title}</h3>
                    <p className="text-xs text-zinc-400">{project.description}</p>
                    <div className="flex items-center justify-between pt-1 text-[11px] text-zinc-500">
                      <span>Owner: {project.ownerName}</span>
                      <span>
                        {project.contributors.length} contributors • {clipCount} clips
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-violet-500"
                        style={{ width: `${project.progressPercent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-500">Updated {project.updatedAt}</span>
                      <Link href={`/storyforge/project/${project.id}`}>
                        <Button size="sm" variant="secondary">
                          View Project
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
