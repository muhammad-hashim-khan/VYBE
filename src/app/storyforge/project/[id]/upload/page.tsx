'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function StoryForgeUploadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const addClip = useStoryForgeStore((s) => s.addClip);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [objectUrl, setObjectUrl] = useState<string | undefined>();
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['video/mp4', 'video/quicktime', 'video/webm'].includes(file.type)) {
      setError('Unsupported format. Please select MP4, MOV, or WebM.');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError('File size must be under 50MB for local preview.');
      return;
    }
    setObjectUrl(URL.createObjectURL(file));
    if (!title) setTitle(file.name.replace(/\.[^.]+$/, ''));
    setProgress(100);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a clip title.');
      return;
    }
    addClip({
      projectId: id,
      contributorId: 'local_user',
      contributorName: user?.fullName ?? 'You',
      contributorHandle: user?.username ?? 'vybe_user',
      title: title.trim(),
      description: description.trim() || undefined,
      duration: '0:20',
      objectUrl,
      consentStatus: 'Pending',
      moderationStatus: 'Pending',
    });
    router.push(`/storyforge/project/${id}/consent`);
  };

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link href={`/storyforge/project/${id}`} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
        </Link>

        <h1 className="text-2xl font-bold">Upload Contributor Clip</h1>

        <Card className="space-y-4 p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-[#050507] p-8 text-center hover:border-violet-500/50">
              <Upload className="mb-2 h-6 w-6 text-violet-400" />
              <span className="text-sm font-medium">Select MP4, MOV, or WebM clip</span>
              <span className="mt-1 text-xs text-zinc-500">Local browser preview only (no server upload)</span>
              <input type="file" accept="video/mp4,video/quicktime,video/webm" onChange={handleFile} className="hidden" />
            </label>

            {objectUrl && (
              <video src={objectUrl} controls className="aspect-video w-full rounded-xl border border-white/10 bg-black" />
            )}

            {progress > 0 && (
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
              </div>
            )}

            <Input label="Clip Title" placeholder="e.g. Sunset Rooftop Shot" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Input label="Description (optional)" placeholder="Context for the editor..." value={description} onChange={(e) => setDescription(e.target.value)} />

            {error && <p className="text-xs text-red-400">{error}</p>}

            <Button type="submit" className="w-full">
              Submit Clip &amp; Proceed to Consent
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
