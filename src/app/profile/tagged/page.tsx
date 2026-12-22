'use client';

import React from 'react';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function TaggedContentPage() {
  const { taggedItems, removeTag, toggleHideTag } = useProfileStore();

  return (
    <ProfileShell title="Tagged Content">
      {taggedItems.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No tagged posts.</Card>
      ) : (
        <div className="space-y-3">
          {taggedItems.map((item) => (
            <Card key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="text-sm font-semibold">
                  {item.authorName} (@{item.authorHandle})
                </p>
                <p className="text-xs text-zinc-400">{item.caption}</p>
                <p className="mt-1 text-[11px] text-zinc-500">{item.date}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => toggleHideTag(item.id)}>
                  {item.hidden ? 'Show on Profile' : 'Hide from Profile'}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => removeTag(item.id)}>
                  Remove Tag
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </ProfileShell>
  );
}
