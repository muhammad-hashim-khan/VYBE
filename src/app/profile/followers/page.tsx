'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function FollowersPage() {
  const { followers, following, toggleFollowUser, removeFollower } = useProfileStore();
  const [query, setQuery] = useState('');

  const filtered = followers.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.username.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <ProfileShell title="Followers">
      <Input placeholder="Search followers..." value={query} onChange={(e) => setQuery(e.target.value)} />
      {filtered.length === 0 ? (
        <Card className="py-8 text-center text-xs text-zinc-400">No followers found.</Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((f) => {
            const isFollowingBack = following.some((u) => u.username === f.username);
            return (
              <Card key={f.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <Link href={`/u/${f.username}`} className="hover:underline">
                  <p className="text-sm font-semibold">{f.name}</p>
                  <p className="text-xs text-zinc-400">@{f.username} • {f.bio}</p>
                </Link>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={isFollowingBack ? 'secondary' : 'primary'}
                    onClick={() => toggleFollowUser(f.username, f.name)}
                  >
                    {isFollowingBack ? 'Following' : 'Follow Back'}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => removeFollower(f.username)}>
                    Remove
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </ProfileShell>
  );
}
