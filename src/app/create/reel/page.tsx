'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ReelCreatorPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();
  const current = composer.media[0];

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    updateComposer({
      contentType: 'reel',
      media: [
        {
          id: `reel_${Date.now()}`,
          type: 'video',
          url: URL.createObjectURL(file),
          label: file.name,
          aspectRatio: '4/5',
          duration: '0:15',
        },
      ],
    });
  };

  return (
    <CreateShell title="Reel Creator" subtitle="Vertical 9:16 short video preview.">
      <Card className="space-y-4 p-6">
        <input type="file" accept="video/*" onChange={handleFile} className="text-xs text-zinc-400" />
        <div className="mx-auto flex aspect-[9/16] max-h-96 w-56 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black text-xs text-zinc-400">
          {current?.url ? (
            <video src={current.url} controls className="h-full w-full object-cover" />
          ) : (
            <span>9:16 Vertical Preview</span>
          )}
        </div>
        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/caption')}>Next: Caption</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
