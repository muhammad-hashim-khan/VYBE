'use client';

import React, { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function EditCommunityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { communities, updateCommunity } = useCommunityStore();
  const community = communities.find((c) => c.id === id);

  const [name, setName] = useState(community?.name ?? '');
  const [description, setDescription] = useState(community?.description ?? '');
  const [category, setCategory] = useState(community?.category ?? 'Technology');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCommunity(id, { name, description, category });
    router.push(`/community/${id}`);
  };

  return (
    <CommunityShell communityId={id}>
      <Card className="mx-auto max-w-xl space-y-4 p-6">
        <h2 className="text-base font-semibold">Edit Community</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Community Name" value={name} onChange={(e) => setName(e.target.value)} />
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-sm text-zinc-100"
          />
          <Input label="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
          <Button type="submit" className="w-full">Save Changes</Button>
        </form>
      </Card>
    </CommunityShell>
  );
}
