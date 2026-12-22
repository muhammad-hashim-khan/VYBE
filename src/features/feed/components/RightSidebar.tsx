'use client';

import React from 'react';
import { Clock, Sparkles, TrendingUp, Users } from 'lucide-react';
import {
  RECOMMENDED_COMMUNITIES,
  SUGGESTED_PEOPLE,
  TRENDING_TOPICS,
  useFeedStore,
} from '@/stores/useFeedStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function RightSidebar() {
  const { followedIds, toggleFollow } = useFeedStore();

  return (
    <div className="sticky top-6 space-y-5">
      <Card className="space-y-2 border-violet-500/25 bg-violet-950/15 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
          <Clock className="h-4 w-4" />
          <span>Responsible Use Reminder</span>
        </div>
        <p className="text-xs leading-relaxed text-zinc-400">
          Your Feed. Your Choice. Your VYBE. Take a mindful break whenever you feel caught up.
        </p>
      </Card>

      <Card className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <span>Suggested People</span>
        </div>
        <div className="space-y-3">
          {SUGGESTED_PEOPLE.map((person) => {
            const following = followedIds.includes(person.id);
            return (
              <div key={person.id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-zinc-100">{person.name}</p>
                  <p className="truncate text-[11px] text-zinc-400">
                    @{person.handle} • {person.role}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={following ? 'secondary' : 'primary'}
                  onClick={() => toggleFollow(person.id)}
                >
                  {following ? 'Following' : 'Follow'}
                </Button>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <TrendingUp className="h-4 w-4 text-blue-400" />
          <span>Trending Topics</span>
        </div>
        <div className="space-y-2">
          {TRENDING_TOPICS.map((t) => (
            <div key={t.id} className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-200">{t.tag}</span>
              <span className="text-zinc-500">{t.count}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Users className="h-4 w-4 text-cyan-400" />
          <span>Recommended Communities</span>
        </div>
        <div className="space-y-2.5">
          {RECOMMENDED_COMMUNITIES.map((c) => (
            <div key={c.id} className="text-xs">
              <p className="font-semibold text-zinc-200">{c.name}</p>
              <p className="text-zinc-500">
                {c.topic} • {c.members}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
