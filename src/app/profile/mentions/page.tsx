'use client';

import React from 'react';
import Link from 'next/link';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function MentionsPage() {
  const mentions = useProfileStore((s) => s.mentions);

  return (
    <ProfileShell title="Mentions">
      <div className="space-y-3">
        {mentions.map((m) => (
          <Card key={m.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <span className="text-[11px] font-semibold text-violet-300">{m.source}</span>
              <p className="text-sm font-semibold">@{m.authorHandle}</p>
              <p className="text-xs text-zinc-400">{m.excerpt}</p>
            </div>
            <Link href={m.href}>
              <Button size="sm" variant="secondary">View</Button>
            </Link>
          </Card>
        ))}
      </div>
    </ProfileShell>
  );
}
