'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Film,
  Music,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { useStoryForgeStore } from '@/store/storyforgeStore';
import type { ForgeAudioTrack } from '@/types/forge';

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

interface AudioLibraryTabProps {
  forgeId: string;
  onAttachToVideo: (trackId: string) => void;
}

export function AudioLibraryTab({ forgeId, onAttachToVideo }: AudioLibraryTabProps) {
  const { audioTracks, addAudioTrack, deleteAudioTrack, notify } = useStoryForgeStore();
  const [search, setSearch] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.35);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const tracks = audioTracks.filter((t) => {
    if (t.forgeId !== forgeId) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.artist.toLowerCase().includes(q) ||
      t.genre.toLowerCase().includes(q)
    );
  });

  const stopPlayback = () => {
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore already stopped
      }
    });
    oscNodesRef.current = [];
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
      htmlAudioRef.current = null;
    }
    setPlayingId(null);
  };

  useEffect(() => {
    return () => {
      stopPlayback();
      audioCtxRef.current?.close().catch(() => undefined);
    };
  }, []);

  useEffect(() => {
    if (gainRef.current) {
      gainRef.current.gain.value = volume * 0.12;
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = (track: ForgeAudioTrack) => {
    if (playingId === track.id) {
      stopPlayback();
      return;
    }
    stopPlayback();

    if (track.objectUrl) {
      const audio = new Audio(track.objectUrl);
      audio.volume = volume;
      audio.onended = () => setPlayingId(null);
      audio.play().catch(() => notify('Unable to play audio file.'));
      htmlAudioRef.current = audio;
      setPlayingId(track.id);
      return;
    }

    // Real Web Audio API ambient chord synthesizer preview for licensed demo tracks
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      notify('Web Audio API unavailable in this browser.');
      return;
    }
    const ctx = audioCtxRef.current ?? new AudioCtx();
    audioCtxRef.current = ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => undefined);
    }

    const gain = ctx.createGain();
    gain.gain.value = volume * 0.12;
    gain.connect(ctx.destination);
    gainRef.current = gain;

    const freqs = track.synthFreqs ?? [220, 277.18, 329.63];
    const oscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.connect(gain);
      osc.start();
      return osc;
    });
    oscNodesRef.current = oscs;
    setPlayingId(track.id);
  };

  const handleUploadAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('audio/')) {
      notify('Please choose an audio file (MP3, WAV, M4A, OGG).');
      return;
    }
    const url = URL.createObjectURL(file);
    addAudioTrack({
      forgeId,
      title: file.name.replace(/\.[^.]+$/, ''),
      artist: 'You',
      genre: 'Custom Upload',
      bpm: 100,
      durationSec: 120,
      license: 'Forge Upload',
      accentColor: '#9333ea',
      objectUrl: url,
    });
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tracks, genres, artists..."
            className="h-9 w-full rounded-xl border border-white/10 bg-[#111116] pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 text-xs text-zinc-400 sm:flex">
            <Volume2 className="h-3.5 w-3.5" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="h-1.5 w-20 cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#9333ea]"
            />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleUploadAudio}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#9333ea] px-3.5 text-xs font-semibold text-white hover:bg-purple-500"
          >
            <Upload className="h-3.5 w-3.5" /> Upload Audio
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 text-xs text-emerald-300/90 flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 shrink-0" />
        <span>
          Only VYBE-licensed tracks and authorized Forge uploads are shown here. Preview uses live Web Audio API synthesis.
        </span>
      </div>

      {tracks.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#111116] py-12 text-center text-xs text-zinc-400">
          No audio tracks found for this Forge.
        </div>
      ) : (
        <div className="space-y-2.5">
          {tracks.map((track) => {
            const isPlaying = playingId === track.id;
            return (
              <div
                key={track.id}
                className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 transition-colors ${
                  isPlaying
                    ? 'border-[#9333ea]/60 bg-[#9333ea]/10'
                    : 'border-white/10 bg-[#111116] hover:border-white/20'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => togglePlay(track)}
                    aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9333ea] text-white transition-colors hover:bg-purple-500"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-zinc-100">{track.title}</p>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-zinc-300">
                        {track.license}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">
                      {track.artist} • {track.genre} • {track.bpm} BPM • {formatSec(track.durationSec)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback();
                      onAttachToVideo(track.id);
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 text-xs font-medium text-purple-200 hover:border-[#9333ea]/50 hover:bg-[#9333ea]/20"
                  >
                    <Film className="h-3.5 w-3.5" /> Add to Video
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isPlaying) stopPlayback();
                      deleteAudioTrack(track.id);
                    }}
                    aria-label={`Remove ${track.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-2 text-[11px] text-zinc-500">
        <Music className="h-3.5 w-3.5" />
        <span>Tracks attached here appear directly on the Audio lane in Video Editor.</span>
      </div>
    </div>
  );
}
