'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const SUGGESTIONS = [
  'Behind the scenes of building something intentional.',
  'Sharing this with the VYBE community — thoughts welcome!',
  'Created with consent-first collaboration in mind.',
];

export default function CaptionEditorPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();

  return (
    <CreateShell title="Caption Editor" subtitle="Write or refine your post caption.">
      <Card className="space-y-4 p-6">
        <textarea
          rows={4}
          maxLength={500}
          value={composer.caption}
          onChange={(e) => updateComposer({ caption: e.target.value })}
          placeholder="Add a caption..."
          className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-sm text-zinc-100"
        />
        <p className="text-xs text-zinc-500">{composer.caption.length} / 500</p>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-zinc-400">Suggestions</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => updateComposer({ caption: s })}
                className="rounded-lg border border-white/10 bg-[#050507] px-3 py-1.5 text-xs text-zinc-300 hover:border-violet-500/40"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/hashtags')}>Next: Hashtags</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
