'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { ConnectShell } from '@/features/connect/components/ConnectShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function CreateCommunityPage() {
  const router = useRouter();
  const createCommunity = useCommunityStore((s) => s.createCommunity);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Technology');
  const [segment, setSegment] = useState<'general' | 'professional' | 'student'>('general');
  const [visibility, setVisibility] = useState<'Public' | 'Private'>('Public');
  const [requireApproval, setRequireApproval] = useState(false);
  const [rulesText, setRulesText] = useState('Be respectful\nNo spam');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const id = createCommunity({
      name: name.trim(),
      description: description.trim() || 'A VYBE community.',
      category,
      segment,
      visibility,
      requireApproval,
      rules: rulesText.split('\n').map((r) => r.trim()).filter(Boolean),
    });
    router.push(`/community/${id}`);
  };

  return (
    <ConnectShell title="Create Community" subtitle="Launch a new space for shared interests.">
      <Card className="mx-auto max-w-2xl space-y-4 p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Community Name" placeholder="e.g. Open Source Creators" value={name} onChange={(e) => setName(e.target.value)} />
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-sm text-zinc-100"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs">
              <option value="Technology">Technology</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Design">Design</option>
              <option value="Education">Education</option>
            </select>
            <select value={segment} onChange={(e) => setSegment(e.target.value as 'general' | 'professional' | 'student')} className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs">
              <option value="general">General</option>
              <option value="professional">Professional</option>
              <option value="student">Student</option>
            </select>
            <select value={visibility} onChange={(e) => setVisibility(e.target.value as 'Public' | 'Private')} className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs">
              <option value="Public">Public</option>
              <option value="Private">Private</option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs text-zinc-300">
            <input type="checkbox" checked={requireApproval} onChange={(e) => setRequireApproval(e.target.checked)} className="accent-violet-600" />
            Require membership approval
          </label>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Community Rules (one per line)</label>
            <textarea rows={3} value={rulesText} onChange={(e) => setRulesText(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-xs text-zinc-100" />
          </div>
          <Button type="submit" className="w-full">Create Community</Button>
        </form>
      </Card>
    </ConnectShell>
  );
}
