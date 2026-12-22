'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { ExploreCreator } from '@/types/explore';
import { useExploreStore } from '@/stores/useExploreStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function CreatorCard({ creator }: { creator: ExploreCreator }) {
  const { followedCreatorIds, toggleFollowCreator } = useExploreStore();
  const [profileOpen, setProfileOpen] = useState(false);

  const following = followedCreatorIds.includes(creator.id);
  const initials = creator.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <Card className="flex flex-col justify-between space-y-4 p-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600/25 text-xs font-semibold text-violet-200 ring-1 ring-violet-500/40">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-zinc-100">{creator.name}</p>
              <p className="truncate text-xs text-zinc-400">@{creator.handle}</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-zinc-400">{creator.bio}</p>
          <div className="flex items-center justify-between text-[11px] text-zinc-500">
            <span className="text-violet-300">{creator.category}</span>
            <span>{creator.followers} followers</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant={following ? 'secondary' : 'primary'}
            className="flex-1"
            onClick={() => toggleFollowCreator(creator.id)}
          >
            {following ? 'Following' : 'Follow'}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setProfileOpen(true)}>
            Profile
          </Button>
        </div>
      </Card>

      {profileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm space-y-3 rounded-2xl border border-white/10 bg-[#14161F] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{creator.name}</h3>
              <button onClick={() => setProfileOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-violet-300">
              @{creator.handle} • {creator.category}
            </p>
            <p className="text-sm text-zinc-300">{creator.bio}</p>
            <p className="text-xs text-zinc-500">{creator.followers} followers (mock profile preview)</p>
          </div>
        </div>
      )}
    </>
  );
}
