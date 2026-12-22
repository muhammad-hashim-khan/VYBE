'use client';

import React from 'react';
import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { EXPLORE_TOPICS } from '@/features/explore/data/exploreMockData';
import { Card } from '@/components/ui/Card';

export function TrendingTopics() {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
        <TrendingUp className="h-4 w-4 text-blue-400" />
        <span>Trending Topics</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {EXPLORE_TOPICS.map((topic) => (
          <Link key={topic.slug} href={`/explore/topics/${topic.slug}`}>
            <Card className="h-full space-y-2 p-4 transition-colors hover:border-violet-500/40">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-violet-300">{topic.category}</span>
                <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[11px] text-blue-300">
                  {topic.trendLabel}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-zinc-100">{topic.name}</h3>
              <p className="text-xs text-zinc-400">{topic.description}</p>
              <p className="text-[11px] text-zinc-500">{topic.discussionCount}</p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
