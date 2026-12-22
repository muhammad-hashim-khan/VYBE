'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function DraftsPage() {
  const router = useRouter();
  const { drafts, loadDraft, deleteDraft } = useCreateStore();

  return (
    <CreateShell title="Saved Drafts" subtitle="Resume or manage your unfinished posts.">
      {drafts.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No saved drafts.</Card>
      ) : (
        <div className="space-y-3">
          {drafts.map((d) => (
            <Card key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <span className="text-[11px] uppercase text-violet-300">{d.contentType}</span>
                <p className="text-sm font-semibold">{d.caption || d.text || 'Untitled Draft'}</p>
                <p className="text-xs text-zinc-500">Updated {d.updatedAt}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    loadDraft(d.id);
                    router.push('/create/preview');
                  }}
                >
                  Restore
                </Button>
                <Button size="sm" variant="ghost" onClick={() => deleteDraft(d.id)}>
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </CreateShell>
  );
}
