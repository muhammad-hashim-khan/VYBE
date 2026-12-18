'use client';

import React from 'react';
import { Clock, Sparkles, TrendingUp } from 'lucide-react';
import { MOCK_SUGGESTED_ACCOUNTS, MOCK_TRENDING_TOPICS } from '@vybe/business-logic';
import { useFeedStore } from '@/stores/useFeedStore';
import { Avatar, Button, Card } from '@/components/ui';

export function RightSidebar() {
  const { followedAccountIds, toggleFollow } = useFeedStore();

  return (
    <div className="sticky top-20 space-y-5">
      {/* Healthy Engagement Reminder */}
      <Card className="space-y-2 border-violet-500/20 bg-violet-950/15">
        <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
          <Clock className="h-4 w-4" />
          <span>Mindful Scroll Reminder</span>
        </div>
        <p className="text-xs leading-relaxed text-zinc-400">
          You&apos;re in control of your attention. Take a short break whenever you feel caught up.
        </p>
      </Card>

      {/* Suggested Accounts */}
      <Card className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <span>Suggested Creators</span>
        </div>
        <div className="space-y-3">
          {MOCK_SUGGESTED_ACCOUNTS.map((acc) => {
            const following = followedAccountIds.includes(acc.id);
            return (
              <div key={acc.id} className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Avatar name={acc.displayName} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-zinc-100">{acc.displayName}</p>
                    <p className="truncate text-xs text-zinc-400">@{acc.username}</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={following ? 'secondary' : 'primary'}
                  onClick={() => toggleFollow(acc.id)}
                >
                  {following ? 'Following' : 'Follow'}
                </Button>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Trending Topics */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <TrendingUp className="h-4 w-4 text-blue-400" />
          <span>Community Highlights</span>
        </div>
        <div className="space-y-2.5">
          {MOCK_TRENDING_TOPICS.map((topic) => (
            <div key={topic.id} className="flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-zinc-200">{topic.tag}</p>
                <p className="text-zinc-500">{topic.category}</p>
              </div>
              <span className="text-zinc-400">{topic.postsCount}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
