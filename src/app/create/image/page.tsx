'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ImagePostCreatorPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();
  const [ratio, setRatio] = useState<'16/9' | '4/5' | '1/1'>('16/9');
  const current = composer.media[0];

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    updateComposer({
      contentType: 'image',
      media: [
        {
          id: `img_${Date.now()}`,
          type: 'image',
          url: URL.createObjectURL(file),
          label: file.name,
          aspectRatio: ratio,
        },
      ],
    });
  };

  return (
    <CreateShell title="Image Post Creator" subtitle="Upload, preview, and choose aspect ratio.">
      <Card className="space-y-4 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <input type="file" accept="image/*" onChange={handleFile} className="text-xs text-zinc-400" />
          <select
            value={ratio}
            onChange={(e) => setRatio(e.target.value as '16/9' | '4/5' | '1/1')}
            className="h-9 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
          >
            <option value="16/9">16:9 Landscape</option>
            <option value="4/5">4:5 Portrait</option>
            <option value="1/1">1:1 Square</option>
          </select>
          {current && (
            <Button size="sm" variant="ghost" onClick={() => updateComposer({ media: [] })}>
              Remove
            </Button>
          )}
        </div>

        {current?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current.url} alt={current.label} className="max-h-80 rounded-xl object-contain" />
        )}

        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/caption')}>Next: Caption</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
