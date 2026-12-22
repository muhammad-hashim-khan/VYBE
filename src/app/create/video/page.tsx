'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function VideoPostCreatorPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();
  const current = composer.media[0];

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    updateComposer({
      contentType: 'video',
      media: [
        {
          id: `vid_${Date.now()}`,
          type: 'video',
          url: URL.createObjectURL(file),
          label: `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)`,
          aspectRatio: '16/9',
          duration: '0:30',
        },
      ],
    });
  };

  return (
    <CreateShell title="Video Post Creator" subtitle="Upload and preview local video files.">
      <Card className="space-y-4 p-6">
        <div className="flex items-center gap-3">
          <input type="file" accept="video/*" onChange={handleFile} className="text-xs text-zinc-400" />
          {current && (
            <Button size="sm" variant="ghost" onClick={() => updateComposer({ media: [] })}>
              Remove
            </Button>
          )}
        </div>
        {current?.url && (
          <video src={current.url} controls className="aspect-video max-h-80 w-full rounded-xl bg-black" />
        )}
        {current && <p className="text-xs text-zinc-400">File: {current.label}</p>}
        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/caption')}>Next: Caption</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
