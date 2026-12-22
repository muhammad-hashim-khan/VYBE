'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { useFeedStore } from '@/stores/useFeedStore';

export function StoriesStrip() {
  const stories = useFeedStore((s) => s.stories);

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {stories.map((story) => {
        const initials = story.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();

        return (
          <div key={story.id} className="flex w-16 shrink-0 flex-col items-center gap-1.5">
            <div
              className={`relative rounded-full p-0.5 ${
                story.isSelf
                  ? 'bg-white/15'
                  : 'bg-gradient-to-tr from-violet-600 to-blue-500'
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B0C10] text-xs font-semibold text-zinc-200 ring-2 ring-[#050507]">
                {initials}
              </div>
              {story.isSelf && (
                <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-white ring-2 ring-[#050507]">
                  <Plus className="h-3 w-3" />
                </span>
              )}
            </div>
            <span className="w-full truncate text-center text-[11px] text-zinc-300">
              {story.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
