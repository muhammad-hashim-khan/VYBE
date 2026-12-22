'use client';

import React, { use, useState } from 'react';
import { Pin, ThumbsUp } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function CommunityDiscussionsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const user = useAuthStore((s) => s.user);
  const { discussions, createDiscussion, toggleLikeDiscussion, togglePinDiscussion } =
    useCommunityStore();

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const list = discussions
    .filter((d) => d.communityId === id)
    .sort((a, b) => Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned)));

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createDiscussion({
      communityId: id,
      title: title.trim(),
      category: 'General',
      description: desc.trim() || 'Open community discussion.',
      authorName: user?.fullName ?? 'You',
      authorHandle: user?.username ?? 'vybe_user',
    });
    setTitle('');
    setDesc('');
  };

  return (
    <CommunityShell communityId={id}>
      <Card className="p-4">
        <form onSubmit={handleCreate} className="space-y-3">
          <Input placeholder="Discussion topic..." value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input placeholder="Brief description..." value={desc} onChange={(e) => setDesc(e.target.value)} />
          <div className="flex justify-end">
            <Button type="submit" size="sm">Start Discussion</Button>
          </div>
        </form>
      </Card>

      <div className="space-y-3">
        {list.map((d) => (
          <Card key={d.id} className="space-y-2 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-violet-300">{d.category} • {d.createdAt}</span>
              <button type="button" onClick={() => togglePinDiscussion(d.id)} className={d.isPinned ? 'text-violet-400' : 'text-zinc-500'}>
                <Pin className="h-3.5 w-3.5" />
              </button>
            </div>
            <h3 className="text-sm font-semibold">{d.title}</h3>
            <p className="text-xs text-zinc-400">{d.description}</p>
            <div className="flex items-center justify-between pt-1 text-xs text-zinc-500">
              <span>By {d.authorName} (@{d.authorHandle})</span>
              <button
                type="button"
                onClick={() => toggleLikeDiscussion(d.id)}
                className={`inline-flex items-center gap-1 ${d.isLiked ? 'text-violet-400' : 'hover:text-white'}`}
              >
                <ThumbsUp className="h-3.5 w-3.5" /> {d.likes}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </CommunityShell>
  );
}
