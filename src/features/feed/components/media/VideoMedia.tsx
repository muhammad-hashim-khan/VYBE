'use client';

import React, { useEffect, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { MediaItem } from '@/types/vybe';

export function VideoMedia({ item }: { item: MediaItem }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(18);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 4));
    }, 500);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${
        item.gradient ?? 'from-violet-900/50 via-[#14161F] to-blue-900/40'
      } ${fullscreen ? 'fixed inset-4 z-50 flex flex-col justify-between' : 'aspect-video flex flex-col justify-between'}`}
    >
      {item.url ? (
        <video src={item.url} muted={muted} controls className="h-full w-full object-cover" />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 p-4 text-center">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause video' : 'Play video'}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600/90 text-white shadow-lg hover:bg-violet-500"
          >
            {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
          </button>
          <span className="text-xs text-zinc-300">{item.label}</span>
        </div>
      )}

      {/* Controls Bar */}
      <div className="space-y-2 bg-black/65 px-3.5 py-2.5 backdrop-blur-md">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full bg-violet-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-zinc-300">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label="Toggle play">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button type="button" onClick={() => setMuted((m) => !m)} aria-label="Toggle mute">
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <span className="text-[11px] text-zinc-400">{item.duration ?? '0:30'}</span>
          </div>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label="Toggle fullscreen"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
