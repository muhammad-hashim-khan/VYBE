'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function MediaManagementPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();
  const [error, setError] = useState<string | null>(null);

  const handleAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      setError('File exceeds 25MB local preview limit.');
      return;
    }
    updateComposer({
      media: [
        ...composer.media,
        {
          id: `med_${Date.now()}`,
          type: file.type.startsWith('video/') ? 'video' : 'image',
          url: URL.createObjectURL(file),
          label: file.name,
        },
      ],
    });
  };

  return (
    <CreateShell title="Media Management" subtitle="Review, add, or remove attached media.">
      <Card className="space-y-4 p-6">
        <input type="file" accept="image/*,video/*" onChange={handleAdd} className="text-xs text-zinc-400" />
        {error && <p className="text-xs text-red-400">{error}</p>}
        {composer.media.length === 0 ? (
          <p className="text-xs text-zinc-500">No media attached yet.</p>
        ) : (
          <div className="space-y-2">
            {composer.media.map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050507] p-3 text-xs">
                <span>{m.type.toUpperCase()} — {m.label}</span>
                <button
                  type="button"
                  onClick={() => updateComposer({ media: composer.media.filter((x) => x.id !== m.id) })}
                  className="text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-end">
          <Button onClick={() => router.push('/create/caption')}>Next: Caption</Button>
        </div>
      </Card>
    </CreateShell>
  );
}
