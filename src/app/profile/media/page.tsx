'use client';

import React, { useState } from 'react';
import { useFeedStore } from '@/stores/useFeedStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Card } from '@/components/ui/Card';

export default function ProfileMediaPage() {
  const posts = useFeedStore((s) => s.posts);
  const [filter, setFilter] = useState<'All' | 'image' | 'video' | 'carousel'>('All');

  const mediaPosts = posts.filter((p) => {
    if (!p.media || p.media.length === 0) return false;
    if (filter === 'All') return true;
    return p.contentType === filter;
  });

  return (
    <ProfileShell title="Profile Media">
      <div className="flex gap-2">
        {(['All', 'image', 'video', 'carousel'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3 py-1 text-xs capitalize ${
              filter === f ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {mediaPosts.map((p) => (
          <Card key={p.id} className="space-y-2 p-4">
            <span className="text-[11px] uppercase text-violet-300">{p.contentType}</span>
            <p className="text-sm font-semibold">{p.media?.[0]?.label}</p>
            <p className="text-xs text-zinc-400">{p.text}</p>
          </Card>
        ))}
      </div>
    </ProfileShell>
  );
}
