'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import type { ProjectCategory } from '@/types/storyforge';
import { useAuthStore } from '@/stores/useAuthStore';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

const CATEGORIES: ProjectCategory[] = [
  'Events',
  'Travel',
  'College Life',
  'Celebrations',
  'Memories',
  'Education',
  'Community',
  'Creative Projects',
  'Other',
];

export default function CreateStoryForgeProjectPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const createProject = useStoryForgeStore((s) => s.createProject);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Creative Projects');
  const [visibility, setVisibility] = useState<'Public' | 'Private'>('Public');
  const [deadline, setDeadline] = useState('2027-02-01');
  const [maxContributors, setMaxContributors] = useState(8);
  const [maxClipsPerContributor, setMaxClipsPerContributor] = useState(2);
  const [maxClipDurationSec, setMaxClipDurationSec] = useState(60);
  const [requireApproval, setRequireApproval] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleNextStep1 = () => {
    if (title.trim().length < 3) {
      setError('Project title must be at least 3 characters.');
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleCreate = () => {
    const id = createProject({
      title: title.trim(),
      description: description.trim() || 'Collaborative StoryForge video project.',
      category,
      visibility,
      deadline,
      maxContributors,
      maxClipsPerContributor,
      maxClipDurationSec,
      allowedFormats: ['MP4', 'MOV', 'WebM'],
      requireApproval,
      ownerName: user?.fullName ?? 'You',
      ownerHandle: user?.username ?? 'vybe_user',
    });
    router.push(`/storyforge/project/${id}`);
  };

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-10 text-zinc-100">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link href="/storyforge" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to StoryForge
        </Link>

        <div>
          <h1 className="text-2xl font-bold">Create Collaborative Project</h1>
          <p className="text-xs text-zinc-400">Step {step} of 3</p>
        </div>

        <Card className="space-y-5 p-6">
          {step === 1 && (
            <>
              <Input
                label="Project Title"
                placeholder="e.g. Campus Makers Showcase"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the story you want to build together..."
                  className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-sm text-zinc-100"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                  className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value as 'Public' | 'Private')}
                  className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
                >
                  <option value="Public">Public</option>
                  <option value="Private">Private</option>
                </select>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
                />
              </div>
              {error && <p className="text-xs text-red-400">{error}</p>}
              <div className="flex justify-end">
                <Button onClick={handleNextStep1}>Next: Collaboration Settings</Button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <Input
                  label="Max Contributors"
                  type="number"
                  min={2}
                  max={25}
                  value={String(maxContributors)}
                  onChange={(e) => setMaxContributors(Number(e.target.value) || 2)}
                />
                <Input
                  label="Max Clips / User"
                  type="number"
                  min={1}
                  max={5}
                  value={String(maxClipsPerContributor)}
                  onChange={(e) => setMaxClipsPerContributor(Number(e.target.value) || 1)}
                />
                <Input
                  label="Max Duration (sec)"
                  type="number"
                  min={10}
                  max={120}
                  value={String(maxClipDurationSec)}
                  onChange={(e) => setMaxClipDurationSec(Number(e.target.value) || 30)}
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={requireApproval}
                  onChange={(e) => setRequireApproval(e.target.checked)}
                  className="accent-violet-600"
                />
                Require owner approval before clips enter processing
              </label>
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={() => setStep(3)}>Next: Review</Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="space-y-2 text-sm">
                <p><span className="text-zinc-400">Title:</span> {title}</p>
                <p><span className="text-zinc-400">Category:</span> {category} ({visibility})</p>
                <p><span className="text-zinc-400">Deadline:</span> {deadline}</p>
                <p><span className="text-zinc-400">Limits:</span> Up to {maxContributors} contributors, {maxClipsPerContributor} clips each ({maxClipDurationSec}s max)</p>
              </div>
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button onClick={handleCreate}>Create Collaborative Project</Button>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
