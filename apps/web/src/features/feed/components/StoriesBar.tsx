'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { MOCK_STORIES } from '@vybe/business-logic';
import type { StoryItem } from '@vybe/shared-types';
import { useFeedStore } from '@/stores/useFeedStore';
import { Avatar, Badge } from '@/components/ui';

export function StoriesBar() {
  const { viewedStoryIds, markStoryViewed } = useFeedStore();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openStory = (index: number, story: StoryItem) => {
    setActiveIndex(index);
    markStoryViewed(story.id);
  };

  const activeStory = activeIndex !== null ? MOCK_STORIES[activeIndex] : null;

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {MOCK_STORIES.map((story, idx) => {
          const viewed = viewedStoryIds.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(idx, story)}
              className="flex w-20 shrink-0 flex-col items-center gap-1.5 text-center"
            >
              <div
                className={`relative rounded-full p-0.5 ${
                  story.isCurrentUser
                    ? 'bg-white/15'
                    : viewed
                      ? 'bg-zinc-700'
                      : 'bg-gradient-to-tr from-violet-600 to-blue-500'
                }`}
              >
                <div className="rounded-full bg-[#050507] p-0.5">
                  <Avatar name={story.displayName} size="md" />
                </div>
                {story.isCurrentUser && (
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-white ring-2 ring-[#050507]">
                    <Plus className="h-3 w-3" />
                  </span>
                )}
              </div>
              <span className="w-full truncate text-xs text-zinc-300">{story.displayName}</span>
            </button>
          );
        })}
      </div>

      {activeStory && activeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#0B0C10] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar name={activeStory.displayName} size="sm" />
                <div>
                  <p className="text-sm font-semibold">{activeStory.displayName}</p>
                  <p className="text-xs text-zinc-400">{activeStory.timestamp}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close story"
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-8 space-y-3 rounded-xl border border-white/10 bg-[#14161F] p-5 text-center">
              <Badge variant="accent">{activeStory.category}</Badge>
              <p className="text-base text-zinc-100">{activeStory.previewText}</p>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => {
                  const prev = activeIndex - 1;
                  const s = MOCK_STORIES[prev];
                  if (s) openStory(prev, s);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10 disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <button
                type="button"
                disabled={activeIndex === MOCK_STORIES.length - 1}
                onClick={() => {
                  const next = activeIndex + 1;
                  const s = MOCK_STORIES[next];
                  if (s) openStory(next, s);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10 disabled:opacity-30"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
