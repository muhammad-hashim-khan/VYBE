'use client';

import React from 'react';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ScheduledPostsPage() {
  const { scheduled, cancelScheduled } = useCreateStore();

  return (
    <CreateShell title="Scheduled Posts" subtitle="Simulated local schedule queue.">
      {scheduled.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No scheduled posts.</Card>
      ) : (
        <div className="space-y-3">
          {scheduled.map((s) => (
            <Card key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <span className="text-[11px] uppercase text-violet-300">{s.contentType}</span>
                <p className="text-sm font-semibold">{s.caption || s.text || 'Scheduled Post'}</p>
                <p className="text-xs text-zinc-400">Scheduled for: {s.scheduledFor}</p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => cancelScheduled(s.id)}>
                Cancel
              </Button>
            </Card>
          ))}
        </div>
      )}
    </CreateShell>
  );
}
