'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Check, Mail, Search, Send, UserPlus, Users } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import type { ContributorRole } from '@/types/storyforge';

const SUGGESTED_PEOPLE = [
  { id: 'u1', name: 'Aarav Patel', handle: '@aarav_lens', bio: 'Street & documentary filmmaker', mutuals: 12, relation: 'Mutual' },
  { id: 'u2', name: 'Zoya Khan', handle: '@zoya_edits', bio: 'Colorist & motion designer', mutuals: 8, relation: 'Follower' },
  { id: 'u3', name: 'Leo Martinez', handle: '@leo_design', bio: 'Product designer & soundscapes', mutuals: 5, relation: 'Community' },
  { id: 'u4', name: 'Sara V.', handle: '@sara_audio', bio: 'Ambient stems & spatial audio', mutuals: 15, relation: 'Mutual' },
  { id: 'u5', name: 'Kofi Boateng', handle: '@kofi_motion', bio: '3D & title sequence artist', mutuals: 4, relation: 'Following' },
];

export default function ProjectInvitePage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { projects } = useStoryForgeStore();
  const project = projects.find((p) => p.id === projectId);

  const [query, setQuery] = useState('');
  const [selectedHandles, setSelectedHandles] = useState<string[]>([]);
  const [role, setRole] = useState<ContributorRole>('Contributor');
  const [message, setMessage] = useState('Would love your clips and perspective on this StoryForge project!');
  const [expiryDays, setExpiryDays] = useState('7');
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  const filtered = SUGGESTED_PEOPLE.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.handle.toLowerCase().includes(query.toLowerCase())
  );

  const toggleSelect = (handle: string) => {
    setSelectedHandles((prev) => (prev.includes(handle) ? prev.filter((h) => h !== handle) : [...prev, handle]));
  };

  const handleSend = () => {
    if (selectedHandles.length === 0) return;
    useStoryForgeStore.setState((s) => ({
      invitations: [
        ...selectedHandles.map((handle) => ({
          id: `inv_${Date.now()}_${handle}`,
          projectId,
          projectTitle: project?.title ?? 'StoryForge Project',
          senderName: 'Vybeofficial',
          recipientHandle: handle,
          role,
          message: `${message} (Role: ${role}, Expires in ${expiryDays}d)`,
          date: 'Just now',
          direction: 'sent' as const,
          status: 'Pending' as const,
        })),
        ...s.invitations,
      ],
    }));
    setSentNotice(`Sent ${selectedHandles.length} invitation(s) as ${role}.`);
    setSelectedHandles([]);
  };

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
          <div className="flex items-center gap-2">
            <Link
              href="/storyforge/invitations/sent"
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
            >
              Sent Invitations
            </Link>
            <Link
              href={`/storyforge/project/${projectId}/contributors`}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
            >
              Contributors
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7">
          <div>
            <h1 className="text-xl font-bold text-white">Invite People to {project?.title ?? 'Project'}</h1>
            <p className="text-xs text-zinc-400">Search creators, followers, or mutuals and assign their collaboration role.</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or @username..."
                className="h-10 w-full rounded-xl border border-white/10 bg-[#0B0C12] pl-9 pr-3 text-xs text-white focus:border-violet-500 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setSelectedHandles(filtered.map((p) => p.handle))}
              className="rounded-xl border border-white/10 bg-[#0B0C12] px-3 py-2.5 text-xs font-medium text-zinc-300 hover:text-white"
            >
              Select All
            </button>
          </div>

          <div className="space-y-2.5">
            {filtered.map((person) => {
              const selected = selectedHandles.includes(person.handle);
              return (
                <div
                  key={person.id}
                  onClick={() => toggleSelect(person.handle)}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all ${
                    selected ? 'border-violet-500/50 bg-violet-600/15' : 'border-white/[0.08] bg-[#0B0C12] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600/30 text-xs font-bold text-violet-200">
                      {person.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{person.name} <span className="text-xs font-normal text-zinc-400">{person.handle}</span></p>
                      <p className="text-xs text-zinc-400">{person.bio} · {person.mutuals} mutuals ({person.relation})</p>
                    </div>
                  </div>
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full border ${selected ? 'border-violet-400 bg-violet-600 text-white' : 'border-white/20'}`}>
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-4 rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <UserPlus className="h-4 w-4 text-violet-400" /> Invitation Details
            </h2>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">Assign Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as ContributorRole)}
                className="w-full rounded-xl border border-white/10 bg-[#050508] px-3 py-2 text-xs text-white"
              >
                <option value="Contributor">Contributor (Upload & manage own clips)</option>
                <option value="Editor">Editor (Timeline, video, image & audio editing)</option>
                <option value="Reviewer">Reviewer (Approve, reject & moderate)</option>
                <option value="Viewer">Viewer (Read-only preview access)</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">Personal Message</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#050508] p-3 text-xs text-white focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">Invitation Expiration</label>
              <select
                value={expiryDays}
                onChange={(e) => setExpiryDays(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#050508] px-3 py-2 text-xs text-white"
              >
                <option value="3">3 days</option>
                <option value="7">7 days</option>
                <option value="14">14 days</option>
                <option value="30">30 days</option>
              </select>
            </div>

            {sentNotice && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                {sentNotice}
              </div>
            )}

            <button
              type="button"
              disabled={selectedHandles.length === 0}
              onClick={handleSend}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-xs font-semibold text-white disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send {selectedHandles.length || ''} Invitation{selectedHandles.length === 1 ? '' : 's'}</span>
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
