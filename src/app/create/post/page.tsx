'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import type { PostContentType } from '@/types/vybe';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Card } from '@/components/ui/Card';

const TYPES: { type: PostContentType; label: string; route: string; desc: string }[] = [
  { type: 'text', label: 'Text Post', route: '/create/text', desc: 'Clean typography & thoughts' },
  { type: 'image', label: 'Image Post', route: '/create/image', desc: 'Single image with crop/ratio' },
  { type: 'video', label: 'Video Post', route: '/create/video', desc: 'Standard video with controls' },
  { type: 'carousel', label: 'Carousel Post', route: '/create/carousel', desc: 'Multi-image slides' },
  { type: 'reel', label: 'VYBE Reel', route: '/create/reel', desc: '9:16 vertical short video' },
  { type: 'music', label: 'Music Post', route: '/create/music', desc: 'Track + waveform preview' },
];

export default function ContentTypeSelectionPage() {
  const router = useRouter();
  const updateComposer = useCreateStore((s) => s.updateComposer);

  return (
    <CreateShell title="Select Content Type" subtitle="Choose the format that best fits your story.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TYPES.map((t) => (
          <button
            key={t.type}
            type="button"
            onClick={() => {
              updateComposer({ contentType: t.type });
              router.push(t.route);
            }}
            className="text-left"
          >
            <Card className="h-full space-y-1.5 p-5 hover:border-violet-500/50">
              <h2 className="text-base font-semibold">{t.label}</h2>
              <p className="text-xs text-zinc-400">{t.desc}</p>
            </Card>
          </button>
        ))}
      </div>
    </CreateShell>
  );
}
