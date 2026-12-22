'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function FollowingPage() {
  const { following, toggleFollowUser } = useProfileStore();
  const [query, setQuery] = useState('');

  const filtered = following.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.username.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <ProfileShell title="Following">
      <Input placeholder="Search following..." value={query} onChange={(e) => setQuery(e.target.value)} />
      {filtered.length === 0 ? (
        <Card className="py-8 text-center text-xs text-zinc-400">Not following anyone yet.</Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((f) => (
            <Card key={f.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <Link href={`/u/${f.username}`} className="hover:underline">
                <p className="text-sm font-semibold">{f.name}</p>
                <p className="text-xs text-zinc-400">@{f.username} • {f.bio}</p>
              </Link>
              <Button size="sm" variant="secondary" onClick={() => toggleFollowUser(f.username)}>
                Unfollow
              </Button>
            </Card>
          ))}
        </div>
      )}
    </ProfileShell>
  );
}
