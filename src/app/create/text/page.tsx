'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function TextPostEditorPage() {
  const router = useRouter();
  const { composer, updateComposer, saveDraft } = useCreateStore();

  return (
    <CreateShell title="Text Post Editor" subtitle="Write clearly with live preview.">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4 p-5">
          <textarea
            rows={7}
            maxLength={2000}
            value={composer.text}
            onChange={(e) => updateComposer({ contentType: 'text', text: e.target.value })}
            placeholder="What would you like to share?"
            className="w-full rounded-xl border border-white/10 bg-[#050507] p-3.5 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>{composer.text.length} / 2000 characters</span>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => saveDraft()}>
                Save Draft
              </Button>
              <Button size="sm" onClick={() => router.push('/create/hashtags')}>
                Next: Hashtags
              </Button>
            </div>
          </div>
        </Card>

        <Card className="space-y-2 p-5">
          <p className="text-xs font-semibold text-violet-300">Live Preview</p>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
            {composer.text || 'Your text post preview will appear here...'}
          </p>
        </Card>
      </div>
    </CreateShell>
  );
}
