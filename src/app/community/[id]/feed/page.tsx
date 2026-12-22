'use client';

import React, { use, useState } from 'react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { PostCard } from '@/features/feed/components/PostCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function CommunityFeedPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const user = useAuthStore((s) => s.user);
  const { posts, addCommunityPost } = useCommunityStore();
  const [text, setText] = useState('');

  const commPosts = posts.filter((p) => p.communityId === id);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addCommunityPost(id, user?.fullName ?? 'You', user?.username ?? 'vybe_user', text.trim());
    setText('');
  };

  return (
    <CommunityShell communityId={id}>
      <Card className="p-4">
        <form onSubmit={handlePost} className="space-y-3">
          <textarea
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share something with this community..."
            className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-sm text-zinc-100"
          />
          <div className="flex justify-end">
            <Button type="submit" size="sm">Post to Community</Button>
          </div>
        </form>
      </Card>

      {commPosts.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No posts yet.</Card>
      ) : (
        <div className="space-y-4">
          {commPosts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </CommunityShell>
  );
}
