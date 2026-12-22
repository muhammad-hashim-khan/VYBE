'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const WARNINGS = ['', 'Sensitive topic', 'Spoiler warning', 'Flashing lights / motion'];

export default function ContentWarningsPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();

  return (
    <CreateShell title="Content Warnings" subtitle="Add optional viewer discretion labels.">
      <Card className="space-y-4 p-6">
        <div className="flex flex-wrap gap-2">
          {WARNINGS.map((w) => (
            <button
              key={w || 'none'}
              type="button"
              onClick={() => updateComposer({ contentWarning: w })}
              className={`rounded-xl border px-3 py-2 text-xs ${
                composer.contentWarning === w
                  ? 'border-amber-500 bg-amber-500/15 text-amber-200'
                  : 'border-white/10 bg-[#050507] text-zinc-400'
              }`}
            >
              {w || 'No Warning'}
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/preview')}>Next: Final Preview</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
