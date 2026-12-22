'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function StoryForgeInvitationsPage() {
  const { projects, invitations, inviteContributor, respondToInvitation } = useStoryForgeStore();
  const [tab, setTab] = useState<'received' | 'sent'>('received');
  const [handle, setHandle] = useState('');
  const [message, setMessage] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id ?? '');

  const filtered = invitations.filter((i) => i.direction === tab);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const proj = projects.find((p) => p.id === selectedProjectId);
    if (!handle.trim() || !proj) return;
    inviteContributor(proj.id, proj.title, handle.trim(), message.trim() || 'Join our StoryForge project!');
    setHandle('');
    setMessage('');
    setTab('sent');
  };

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href="/storyforge" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to StoryForge
        </Link>

        <h1 className="text-2xl font-bold">Invitations</h1>

        <Card className="space-y-4 p-5">
          <h2 className="text-sm font-semibold">Invite a Contributor</h2>
          <form onSubmit={handleSend} className="grid gap-3 sm:grid-cols-3">
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
            <Input
              placeholder="Username (e.g. leo_design)"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
            />
            <div className="flex gap-2">
              <Input
                placeholder="Personal message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button type="submit" size="sm">
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </form>
        </Card>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('received')}
            className={`rounded-xl px-4 py-1.5 text-xs font-semibold ${
              tab === 'received' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'
            }`}
          >
            Received
          </button>
          <button
            type="button"
            onClick={() => setTab('sent')}
            className={`rounded-xl px-4 py-1.5 text-xs font-semibold ${
              tab === 'sent' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'
            }`}
          >
            Sent
          </button>
        </div>

        <div className="space-y-3">
          {filtered.map((inv) => (
            <Card key={inv.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold">{inv.projectTitle}</p>
                <p className="text-xs text-zinc-400">
                  {inv.direction === 'received' ? `From ${inv.senderName}` : `To @${inv.recipientHandle}`} • {inv.date}
                </p>
                <p className="text-xs text-zinc-300">&quot;{inv.message}&quot;</p>
              </div>
              {inv.direction === 'received' && inv.status === 'Pending' ? (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => respondToInvitation(inv.id, true)}>Accept</Button>
                  <Button size="sm" variant="secondary" onClick={() => respondToInvitation(inv.id, false)}>Decline</Button>
                </div>
              ) : (
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-300">
                  {inv.status}
                </span>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
