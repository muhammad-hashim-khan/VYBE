'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function AudienceSettingsPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();

  return (
    <CreateShell title="Audience & Permissions" subtitle="Control who can view and interact with this post.">
      <Card className="space-y-4 p-6">
        <div className="grid grid-cols-3 gap-3">
          {(['public', 'followers', 'circle'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => updateComposer({ visibility: v })}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold capitalize ${
                composer.visibility === v
                  ? 'border-violet-500 bg-violet-600/20 text-white'
                  : 'border-white/10 bg-[#050507] text-zinc-400'
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-zinc-300">
          <input
            type="checkbox"
            checked={composer.allowComments}
            onChange={(e) => updateComposer({ allowComments: e.target.checked })}
            className="accent-violet-600"
          />
          Allow comments
        </label>
        <label className="flex items-center gap-2 text-xs text-zinc-300">
          <input
            type="checkbox"
            checked={composer.allowSharing}
            onChange={(e) => updateComposer({ allowSharing: e.target.checked })}
            className="accent-violet-600"
          />
          Allow sharing
        </label>

        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/warnings')}>Next: Content Warnings</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
