'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProfileStore } from '@/stores/useProfileStore';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function CreateGroupPage() {
  const router = useRouter();
  const followers = useProfileStore((s) => s.followers);
  const createGroup = useMessagesStore((s) => s.createGroup);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedHandles, setSelectedHandles] = useState<string[]>([]);

  const toggleMember = (handle: string) => {
    setSelectedHandles((prev) =>
      prev.includes(handle) ? prev.filter((h) => h !== handle) : [...prev, handle],
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const members = followers
      .filter((f) => selectedHandles.includes(f.username))
      .map((f) => ({ name: f.name, handle: f.username }));
    const id = createGroup(title.trim(), description.trim(), members);
    router.push(`/messages/group/${id}`);
  };

  return (
    <MessagesShell title="Create Group">
      <Card className="mx-auto max-w-xl space-y-4 p-6">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input label="Group Name" placeholder="e.g. Ethical Creators" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input label="Description" placeholder="What is this group about?" value={description} onChange={(e) => setDescription(e.target.value)} />
          <div className="space-y-2">
            <p className="text-xs font-semibold text-zinc-300">Select Members</p>
            {followers.map((f) => (
              <label key={f.id} className="flex items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={selectedHandles.includes(f.username)}
                  onChange={() => toggleMember(f.username)}
                  className="accent-violet-600"
                />
                {f.name} (@{f.username})
              </label>
            ))}
          </div>
          <Button type="submit" className="w-full">Create Group</Button>
        </form>
      </Card>
    </MessagesShell>
  );
}
