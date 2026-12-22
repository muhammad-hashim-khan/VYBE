'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { ConnectShell } from '@/features/connect/components/ConnectShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

const CATEGORIES = ['All', 'Artificial Intelligence', 'Design', 'Education', 'Technology'];

export default function DiscoverCommunitiesPage() {
  const { communities, toggleJoin } = useCommunityStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = communities.filter((c) => {
    if (category !== 'All' && c.category !== category) return false;
    if (query.trim() && !c.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <ConnectShell title="Discover Communities" subtitle="Find communities aligned with your interests.">
      <div className="flex flex-wrap gap-3">
        <div className="flex-1">
          <Input placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 rounded-xl border border-white/10 bg-[#0B0C10] px-3 text-xs text-zinc-200"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((c) => (
          <Card key={c.id} className="flex items-center justify-between gap-4 p-5">
            <div>
              <span className="text-[11px] text-violet-300">{c.category} • {c.visibility}</span>
              <Link href={`/community/${c.id}`} className="block text-base font-bold hover:underline">
                {c.name}
              </Link>
              <p className="text-xs text-zinc-400">{c.description}</p>
            </div>
            <Button size="sm" variant={c.isJoined ? 'secondary' : 'primary'} onClick={() => toggleJoin(c.id)}>
              {c.isJoined ? 'Leave' : 'Join'}
            </Button>
          </Card>
        ))}
      </div>
    </ConnectShell>
  );
}
