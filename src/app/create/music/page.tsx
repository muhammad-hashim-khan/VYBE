'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Music } from 'lucide-react';
import type { AudioTrack } from '@/types/vybe';
import { useCreateStore } from '@/stores/useCreateStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const MOCK_TRACKS: AudioTrack[] = [
  { title: 'Midnight Transit', artist: 'Sara V.', duration: '1:24', attribution: 'CC-BY 4.0 • Local Demo' },
  { title: 'Glass Horizon', artist: 'Kofi A.', duration: '1:45', attribution: 'CC-BY 4.0 • Local Demo' },
  { title: 'Quiet Rain', artist: 'VYBE Studio', duration: '2:10', attribution: 'Royalty-Free Demo' },
];

export default function MusicPostCreatorPage() {
  const router = useRouter();
  const { composer, updateComposer } = useCreateStore();

  return (
    <CreateShell title="Music Post Creator" subtitle="Select a local demonstration track.">
      <div className="space-y-3">
        {MOCK_TRACKS.map((track) => {
          const selected = composer.audio?.title === track.title;
          return (
            <Card
              key={track.title}
              className={`flex items-center justify-between p-4 ${
                selected ? 'border-violet-500 bg-violet-600/15' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <Music className="h-5 w-5 text-violet-400" />
                <div>
                  <p className="text-sm font-semibold">{track.title}</p>
                  <p className="text-xs text-zinc-400">
                    {track.artist} • {track.duration} • {track.attribution}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant={selected ? 'secondary' : 'primary'}
                onClick={() => updateComposer({ contentType: 'music', audio: track })}
              >
                {selected ? 'Selected' : 'Select'}
              </Button>
            </Card>
          );
        })}
      </div>
      <div className="flex justify-end">
        <Button onClick={() => router.push('/create/caption')}>Next: Caption</Button>
      </div>
    </CreateShell>
  );
}
