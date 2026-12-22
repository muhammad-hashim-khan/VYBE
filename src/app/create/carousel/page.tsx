'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function CarouselCreatorPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const items = files.map((f, idx) => ({
      id: `car_${Date.now()}_${idx}`,
      type: 'image' as const,
      url: URL.createObjectURL(f),
      label: f.name,
      aspectRatio: '4/5' as const,
      position: composer.media.length + idx + 1,
    }));
    updateComposer({ contentType: 'carousel', media: [...composer.media, ...items] });
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= composer.media.length) return;
    const copy = [...composer.media];
    const tmp = copy[idx]!;
    copy[idx] = copy[target]!;
    copy[target] = tmp;
    updateComposer({ media: copy });
  };

  return (
    <CreateShell title="Carousel Creator" subtitle="Upload multiple images and reorder slides.">
      <Card className="space-y-4 p-6">
        <input type="file" multiple accept="image/*" onChange={handleFiles} className="text-xs text-zinc-400" />
        <div className="space-y-2">
          {composer.media.map((m, idx) => (
            <div key={m.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050507] p-3 text-xs">
              <span>Slide {idx + 1}: {m.label}</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => move(idx, -1)} className="p-1 hover:text-white"><ArrowUp className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => move(idx, 1)} className="p-1 hover:text-white"><ArrowDown className="h-3.5 w-3.5" /></button>
                <button
                  type="button"
                  onClick={() => updateComposer({ media: composer.media.filter((x) => x.id !== m.id) })}
                  className="p-1 text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/caption')}>Next: Caption</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
