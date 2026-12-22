'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { ExploreCommunity } from '@/types/explore';
import { useExploreStore } from '@/stores/useExploreStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function CommunityCard({ community }: { community: ExploreCommunity }) {
  const { joinedCommunityIds, toggleJoinCommunity } = useExploreStore();
  const [open, setOpen] = useState(false);

  const joined = joinedCommunityIds.includes(community.id);

  return (
    <>
      <Card className="overflow-hidden p-0">
        <div className={`h-20 bg-gradient-to-r ${community.accentFrom} ${community.accentTo}`} />
        <div className="space-y-3 p-4">
          <div>
            <span className="text-[11px] font-medium text-violet-300">{community.category}</span>
            <h3 className="text-sm font-semibold text-zinc-100">{community.name}</h3>
            <p className="mt-1 text-xs text-zinc-400">{community.description}</p>
          </div>
          <p className="text-[11px] text-zinc-500">{community.members}</p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={joined ? 'secondary' : 'primary'}
              className="flex-1"
              onClick={() => toggleJoinCommunity(community.id)}
            >
              {joined ? 'Joined' : 'Join'}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setOpen(true)}>
              View
            </Button>
          </div>
        </div>
      </Card>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm space-y-3 rounded-2xl border border-white/10 bg-[#14161F] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{community.name}</h3>
              <button onClick={() => setOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-violet-300">
              {community.category} • {community.members}
            </p>
            <p className="text-sm text-zinc-300">{community.description}</p>
          </div>
        </div>
      )}
    </>
  );
}
