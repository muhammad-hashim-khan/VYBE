'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

const SUGGESTED_TAGS = ['#VYBE', '#ConsentFirst', '#DigitalWellness', '#CreativeTech', '#DarkUI', '#OpenStems'];

export default function HashtagsPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();
  const [query, setQuery] = useState('');

  const toggleTag = (tag: string) => {
    const exists = composer.hashtags.includes(tag);
    updateComposer({
      hashtags: exists ? composer.hashtags.filter((t) => t !== tag) : [...composer.hashtags, tag],
    });
  };

  const filtered = SUGGESTED_TAGS.filter((t) => t.toLowerCase().includes(query.toLowerCase()));

  return (
    <CreateShell title="Hashtags" subtitle={`Selected: ${composer.hashtags.length}`}>
      <Card className="space-y-4 p-6">
        <Input placeholder="Search hashtags..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {filtered.map((tag) => {
            const active = composer.hashtags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  active ? 'bg-violet-600 text-white' : 'border border-white/10 bg-[#050507] text-zinc-400'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/audience')}>Next: Audience</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
