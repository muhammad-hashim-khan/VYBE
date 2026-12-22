'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Clapperboard,
  Crown,
  Globe,
  Layers,
  Lock,
  LogOut,
  Mail,
  Plus,
  Search,
  Shield,
  Users,
} from 'lucide-react';
import { useStoryForgeStore } from '@/store/storyforgeStore';
import type { Forge, ForgeCategory } from '@/types/forge';
import { CreateForgeModal } from '@/features/storyforge/components/CreateForgeModal';
import { LeaveForgeModal } from '@/features/storyforge/components/LeaveForgeModal';

type HubTab = 'discover' | 'mine';

const CATEGORY_FILTERS: ('All' | ForgeCategory)[] = [
  'All',
  'Filmmaking',
  'Photography',
  'Music & Audio',
  'Motion Design',
  'Documentary',
  'Mixed Media',
];

export default function StoryForgeHubPage() {
  const router = useRouter();
  const {
    forges,
    media,
    invitations,
    joinPublicForge,
    leaveForge,
    respondToInvitation,
    toast,
    clearToast,
  } = useStoryForgeStore();

  const [tab, setTab] = useState<HubTab>('mine');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | ForgeCategory>('All');
  const [createOpen, setCreateOpen] = useState(false);
  const [leaveTarget, setLeaveTarget] = useState<Forge | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 2800);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  const receivedInvites = invitations.filter(
    (i) => i.direction === 'received' && i.status === 'Pending',
  );

  const myForgesCount = forges.filter((f) => f.isJoinedByMe).length;
  const discoverCount = forges.filter((f) => !f.isJoinedByMe).length;

  const filteredForges = useMemo(() => {
    return forges.filter((forge) => {
      if (tab === 'mine' && !forge.isJoinedByMe) return false;
      if (tab === 'discover' && forge.isJoinedByMe) return false;
      if (category !== 'All' && forge.category !== category) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hit =
          forge.name.toLowerCase().includes(q) ||
          forge.description.toLowerCase().includes(q) ||
          forge.category.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [forges, tab, category, search]);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-7 px-4 py-7 md:px-6">
        {/* Header */}
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <Link
              href="/home"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to VYBE Home
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#9333ea]/40 bg-[#9333ea]/15 text-purple-300">
                <Clapperboard className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight md:text-3xl">StoryForge</h1>
                <p className="text-xs font-medium text-purple-300">
                  Create together. Edit together. Share together.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white shadow-lg shadow-purple-900/30 transition-colors hover:bg-purple-500"
            >
              <Plus className="h-4 w-4" />
              Create Forge
            </button>
          </div>
        </header>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-4">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">My Forges</p>
            <p className="mt-1 text-2xl font-bold text-zinc-100">{myForgesCount}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-4">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Discoverable</p>
            <p className="mt-1 text-2xl font-bold text-zinc-100">{discoverCount}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-4">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Shared Assets</p>
            <p className="mt-1 text-2xl font-bold text-zinc-100">{media.length}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-4">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Pending Invites</p>
            <p className="mt-1 text-2xl font-bold text-purple-300">{receivedInvites.length}</p>
          </div>
        </div>

        {/* Pending Invitations Banner */}
        {receivedInvites.length > 0 && (
          <section className="space-y-2.5 rounded-2xl border border-[#9333ea]/30 bg-[#9333ea]/10 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-200">
              <Mail className="h-4 w-4 text-purple-300" />
              <span>You have {receivedInvites.length} pending Forge invitation{receivedInvites.length > 1 ? 's' : ''}</span>
            </div>
            <div className="space-y-2">
              {receivedInvites.map((inv) => (
                <div
                  key={inv.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111116] px-4 py-3"
                >
                  <div className="text-xs">
                    <p className="font-semibold text-zinc-100">{inv.forgeName}</p>
                    <p className="text-zinc-400">
                      Invited as <span className="text-purple-300">{inv.role}</span> • Expires {inv.expiresAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => respondToInvitation(inv.id, false)}
                      className="h-8 rounded-lg border border-white/10 bg-white/5 px-3 text-xs font-medium text-zinc-300 hover:bg-white/10"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        respondToInvitation(inv.id, true);
                        setTab('mine');
                      }}
                      className="h-8 rounded-lg bg-[#9333ea] px-3 text-xs font-semibold text-white hover:bg-purple-500"
                    >
                      Accept &amp; Join
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab Switcher & Search */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="inline-flex rounded-xl border border-white/10 bg-[#111116] p-1">
            <button
              type="button"
              onClick={() => setTab('mine')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                tab === 'mine' ? 'bg-[#9333ea] text-white' : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              My Forges ({myForgesCount})
            </button>
            <button
              type="button"
              onClick={() => setTab('discover')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                tab === 'discover' ? 'bg-[#9333ea] text-white' : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Discover Forges ({discoverCount})
            </button>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Forges by name or topic..."
              className="h-10 w-full rounded-xl border border-white/10 bg-[#111116] pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? 'border-[#9333ea] bg-[#9333ea]/20 text-purple-200'
                  : 'border-white/10 bg-[#111116] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Forges Grid */}
        {filteredForges.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111116] px-6 py-14 text-center">
            <Layers className="mx-auto h-8 w-8 text-zinc-600" />
            <p className="mt-3 text-sm font-semibold text-zinc-200">No Forges match this view</p>
            <p className="mt-1 text-xs text-zinc-500">
              Try another category filter or create a new Forge workspace.
            </p>
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white hover:bg-purple-500"
            >
              <Plus className="h-3.5 w-3.5" /> Create Forge
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredForges.map((forge) => {
              const assetCount = media.filter((m) => m.forgeId === forge.id).length;
              const isPrivateLocked = forge.visibility === 'Private' && !forge.isJoinedByMe;

              return (
                <article
                  key={forge.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111116] transition-colors hover:border-[#9333ea]/50"
                >
                  {/* Cover Banner */}
                  <div className={`relative h-28 bg-gradient-to-br ${forge.coverGradient} p-4`}>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
                        {forge.visibility === 'Public' ? (
                          <Globe className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Lock className="h-3 w-3 text-amber-400" />
                        )}
                        {forge.visibility}
                      </span>

                      {forge.myRole && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#9333ea]/40 bg-[#9333ea]/25 px-2.5 py-0.5 text-[11px] font-semibold text-purple-200">
                          {forge.myRole === 'Host' && <Crown className="h-3 w-3" />}
                          {forge.myRole === 'Administrator' && <Shield className="h-3 w-3" />}
                          {forge.myRole}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-purple-300">{forge.category}</span>
                        <span className="text-zinc-500">Updated {forge.updatedAt}</span>
                      </div>
                      <h2 className="text-lg font-bold text-zinc-100">{forge.name}</h2>
                      <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
                        {forge.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-zinc-500" />
                          {forge.totalMemberCount}
                        </span>
                        <span>•</span>
                        <span>{assetCount} assets</span>
                        <span>•</span>
                        <span>Host: @{forge.hostHandle}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {forge.isJoinedByMe ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setLeaveTarget(forge)}
                              title="Leave Forge voluntarily"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-300"
                            >
                              <LogOut className="h-3.5 w-3.5" />
                            </button>
                            <Link
                              href={`/storyforge/${forge.id}`}
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#9333ea] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-purple-500"
                            >
                              Open Forge <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </>
                        ) : isPrivateLocked ? (
                          <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 text-[11px] font-medium text-amber-300">
                            <Lock className="h-3 w-3" /> Invite Only
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => joinPublicForge(forge.id)}
                              className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#9333ea] px-3.5 text-xs font-semibold text-white hover:bg-purple-500"
                            >
                              Join Forge
                            </button>
                            <Link
                              href={`/storyforge/${forge.id}`}
                              className="inline-flex h-8 items-center rounded-lg border border-white/10 bg-white/5 px-3 text-xs font-medium text-zinc-200 hover:bg-white/10"
                            >
                              Preview
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <CreateForgeModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(id) => router.push(`/storyforge/${id}`)}
      />

      <LeaveForgeModal
        forge={leaveTarget}
        open={Boolean(leaveTarget)}
        onClose={() => setLeaveTarget(null)}
        onConfirm={() => {
          if (leaveTarget) leaveForge(leaveTarget.id);
        }}
      />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-[#9333ea]/40 bg-[#111116] px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
