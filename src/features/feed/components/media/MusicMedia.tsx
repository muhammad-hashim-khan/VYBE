'use client';

import React, { useEffect, useState } from 'react';
import { Disc3, Pause, Play } from 'lucide-react';
import type { AudioTrack } from '@/types/vybe';

export function MusicMedia({ track }: { track: AudioTrack }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 3));
    }, 400);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-gradient-to-r from-violet-950/35 via-[#14161F] to-blue-950/30 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-500/40">
            <Disc3 className={`h-6 w-6 ${playing ? 'animate-spin' : ''}`} />
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-100">{track.title}</p>
            <p className="text-xs text-zinc-400">
              {track.artist} • {track.duration}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause track' : 'Play track'}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white hover:bg-violet-500"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>
      </div>

      {/* Waveform + Progress */}
      <div className="space-y-1.5">
        <div className="flex h-6 items-end gap-1">
          {[40, 70, 55, 90, 65, 80, 45, 75, 60, 85, 50, 70, 65, 45, 80, 55].map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-full transition-colors ${
                (i / 16) * 100 <= progress ? 'bg-violet-500' : 'bg-white/15'
              }`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <p className="text-[11px] text-zinc-500">{track.attribution}</p>
      </div>
    </div>
  );
}
