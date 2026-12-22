'use client';

import React, { useState } from 'react';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Card } from '@/components/ui/Card';

export default function ActivityHistoryPage() {
  const activities = useProfileStore((s) => s.activities);
  const [filter, setFilter] = useState<string>('All');

  const filtered = filter === 'All' ? activities : activities.filter((a) => a.category === filter);

  return (
    <ProfileShell title="Activity History">
      <div className="flex flex-wrap gap-2">
        {['All', 'StoryForge', 'Reaction', 'Follow', 'Post', 'Comment'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-lg px-3 py-1 text-xs ${
              filter === cat ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map((act) => (
          <Card key={act.id} className="flex items-center justify-between p-4 text-xs">
            <div>
              <span className="font-semibold text-violet-300">{act.category}</span>
              <p className="mt-0.5 text-zinc-200">{act.description}</p>
            </div>
            <span className="text-zinc-500">{act.date}</span>
          </Card>
        ))}
      </div>
    </ProfileShell>
  );
}
