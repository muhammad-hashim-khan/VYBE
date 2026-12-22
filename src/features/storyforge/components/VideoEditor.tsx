'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Music,
  Pause,
  Play,
  RotateCw,
  Scissors,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useStoryForgeStore } from '@/store/storyforgeStore';

interface TimelineClip {
  id: string;
  title: string;
  durationSec: number;
  gradient: string;
}

const SPEEDS = [0.5, 1, 1.5, 2] as const;

const VIDEO_FILTERS = [
  { id: 'none', name: 'None', css: 'none' },
  { id: 'cinematic', name: 'Cinematic', css: 'contrast(1.18) saturate(0.85) sepia(0.12)' },
  { id: 'vintage', name: 'Vintage', css: 'contrast(0.92) saturate(0.72) sepia(0.38)' },
  { id: 'warm', name: 'Warm', css: 'brightness(1.06) saturate(1.18) sepia(0.22)' },
  { id: 'cool', name: 'Cool', css: 'contrast(1.08) saturate(0.94) hue-rotate(18deg)' },
  { id: 'moody', name: 'Moody', css: 'brightness(0.84) contrast(1.28) saturate(0.76)' },
  { id: 'bw', name: 'B&W', css: 'grayscale(1) contrast(1.22)' },
];

const INITIAL_CLIPS: TimelineClip[] = [
  {
    id: 'tc_1',
    title: 'Intro Establishing Shot',
    durationSec: 6,
    gradient: 'from-violet-600/70 via-purple-900/60 to-[#111116]',
  },
  {
    id: 'tc_2',
    title: 'Alleyway Dolly B-Roll',
    durationSec: 8,
    gradient: 'from-cyan-600/60 via-indigo-900/60 to-[#111116]',
  },
  {
    id: 'tc_3',
    title: 'Rooftop Finale Cut',
    durationSec: 6,
    gradient: 'from-fuchsia-600/65 via-purple-950/60 to-[#111116]',
  },
];

function formatTime(sec: number): string {
  const clamped = Math.max(0, sec);
  const mins = Math.floor(clamped / 60);
  const s = Math.floor(clamped % 60);
  const tenths = Math.floor((clamped % 1) * 10);
  return `${mins}:${s.toString().padStart(2, '0')}.${tenths}`;
}

interface VideoEditorProps {
  forgeId: string;
  selectedAudioId?: string | null;
}

export function VideoEditor({ forgeId, selectedAudioId }: VideoEditorProps) {
  const { audioTracks, notify } = useStoryForgeStore();
  const forgeAudio = audioTracks.filter((t) => t.forgeId === forgeId);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [clips, setClips] = useState<TimelineClip[]>(INITIAL_CLIPS);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [rotation, setRotation] = useState(0);
  const [filterId, setFilterId] = useState('none');
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [attachedAudioId, setAttachedAudioId] = useState<string | null>(
    selectedAudioId ?? forgeAudio[0]?.id ?? null,
  );

  useEffect(() => {
    if (selectedAudioId) setAttachedAudioId(selectedAudioId);
  }, [selectedAudioId]);

  const totalDuration = Math.max(
    1,
    clips.reduce((sum, c) => sum + c.durationSec, 0),
  );

  const activeFilter = VIDEO_FILTERS.find((f) => f.id === filterId) ?? VIDEO_FILTERS[0]!;
  const activeAudio = forgeAudio.find((a) => a.id === attachedAudioId) ?? null;

  // Determine which clip is under the playhead
  let running = 0;
  let activeClip = clips[0];
  for (const clip of clips) {
    if (currentTime >= running && currentTime < running + clip.durationSec) {
      activeClip = clip;
      break;
    }
    running += clip.durationSec;
  }

  // Sync real HTML5 video element properties
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = speed;
    v.muted = muted;
    v.volume = volume;
  }, [speed, muted, volume, videoUrl]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !videoUrl) return;
    if (playing) {
      v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }, [playing, videoUrl]);

  // Timer loop for demo timeline canvas playback
  useEffect(() => {
    if (!playing || videoUrl) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = ((now - last) / 1000) * speed;
      last = now;
      setCurrentTime((t) => {
        const next = t + dt;
        if (next >= totalDuration) return 0;
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, totalDuration, videoUrl]);

  // Render animated preview frame on canvas when no local video uploaded
  useEffect(() => {
    if (videoUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = 960;
    const h = 540;
    canvas.width = w;
    canvas.height = h;

    const progress = currentTime / totalDuration;
    const hueShift = activeClip?.id === 'tc_2' ? 195 : activeClip?.id === 'tc_3' ? 305 : 265;

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#07070c');
    bg.addColorStop(0.5, `hsl(${hueShift}, 65%, 20%)`);
    bg.addColorStop(1, '#0b0b14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Animated light rings
    for (let i = 0; i < 4; i++) {
      const phase = currentTime * 1.4 + i * 1.5;
      const x = w * 0.5 + Math.cos(phase) * (140 + i * 35);
      const y = h * 0.5 + Math.sin(phase * 0.8) * (70 + i * 20);
      const r = 90 + i * 38;
      const grad = ctx.createRadialGradient(x, y, 5, x, y, r);
      grad.addColorStop(0, `hsla(${hueShift + i * 25}, 90%, 65%, 0.28)`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Minimalist HUD frame
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, w - 64, h - 64);

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = 'bold 34px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(activeClip?.title ?? 'StoryForge Sequence', w / 2, h / 2 - 6);

    ctx.fillStyle = 'rgba(216,180,254,0.85)';
    ctx.font = '500 16px monospace';
    ctx.fillText(
      `PLAYHEAD ${formatTime(currentTime)}  •  ${speed}x  •  ${rotation}°  •  ${Math.round(progress * 100)}%`,
      w / 2,
      h / 2 + 28,
    );
  }, [currentTime, totalDuration, videoUrl, activeClip, speed, rotation]);

  const handleUploadVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      notify('Please choose a video file (MP4, WebM, MOV).');
      return;
    }
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setCurrentTime(0);
    setPlaying(false);
    notify(`Loaded "${file.name}" into Video Editor`);
  };

  const handleSplitAtPlayhead = () => {
    let acc = 0;
    const idx = clips.findIndex((c) => {
      const start = acc;
      acc += c.durationSec;
      return currentTime > start + 0.5 && currentTime < acc - 0.5;
    });
    if (idx === -1) {
      notify('Move the playhead inside a clip to split it.');
      return;
    }
    const target = clips[idx]!;
    const offset = currentTime - (acc - target.durationSec);
    const leftDur = Math.max(1, Number(offset.toFixed(1)));
    const rightDur = Math.max(1, Number((target.durationSec - leftDur).toFixed(1)));
    const next = [
      ...clips.slice(0, idx),
      { ...target, durationSec: leftDur, title: `${target.title} (A)` },
      {
        ...target,
        id: `tc_${Date.now()}`,
        durationSec: rightDur,
        title: `${target.title} (B)`,
      },
      ...clips.slice(idx + 1),
    ];
    setClips(next);
    notify(`Split "${target.title}" at ${formatTime(currentTime)}`);
  };

  const handleMoveClip = (index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= clips.length) return;
    const copy = [...clips];
    const [item] = copy.splice(index, 1);
    if (!item) return;
    copy.splice(targetIdx, 0, item);
    setClips(copy);
  };

  const handleRemoveClip = (id: string) => {
    if (clips.length <= 1) {
      notify('At least one clip must remain on the timeline.');
      return;
    }
    setClips((prev) => prev.filter((c) => c.id !== id));
    setCurrentTime(0);
  };

  const playheadPercent = Math.min(100, (currentTime / totalDuration) * 100);

  return (
    <div className="space-y-4">
      {/* Top Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#111116] px-4 py-3">
        <div className="flex items-center gap-2 text-xs">
          <Film className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-zinc-100">
            {videoUrl ? 'Uploaded Video Clip' : 'StoryForge Preview Sequence'}
          </span>
          <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-zinc-400">
            {activeFilter.name} • {speed}x • {rotation}°
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleUploadVideo}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 text-xs font-medium text-zinc-200 hover:bg-white/10"
          >
            <Upload className="h-3.5 w-3.5" /> Load Video
          </button>
          {videoUrl && (
            <button
              type="button"
              onClick={() => {
                setVideoUrl(null);
                setPlaying(false);
                setCurrentTime(0);
              }}
              className="h-8 rounded-lg border border-white/10 bg-white/5 px-3 text-xs text-zinc-400 hover:text-white"
            >
              Use Demo Sequence
            </button>
          )}
        </div>
      </div>

      {/* Preview Stage */}
      <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050507] p-6">
        <div
          className="flex items-center justify-center transition-transform duration-300"
          style={{
            transform: `rotate(${rotation}deg)`,
            filter: activeFilter.css,
          }}
        >
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onEnded={() => setPlaying(false)}
              className="max-h-[380px] max-w-full rounded-xl shadow-2xl"
              playsInline
            />
          ) : (
            <canvas
              ref={canvasRef}
              className="max-h-[380px] w-auto max-w-full rounded-xl shadow-2xl"
            />
          )}
        </div>
      </div>

      {/* Transport & Controls */}
      <div className="grid gap-3 rounded-2xl border border-white/10 bg-[#111116] p-4 md:grid-cols-[auto_1fr_auto] md:items-center">
        {/* Play / Speed / Rotate */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#9333ea] text-white transition-colors hover:bg-purple-500"
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>

          <span className="min-w-[92px] font-mono text-xs tabular-nums text-zinc-300">
            {formatTime(currentTime)} / {formatTime(totalDuration)}
          </span>

          <div className="flex items-center rounded-lg border border-white/10 bg-[#0a0a0c] p-0.5">
            {SPEEDS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                  speed === sp ? 'bg-[#9333ea] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRotation((r) => (r + 90) % 360)}
            title="Rotate 90°"
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
          >
            <RotateCw className="h-3.5 w-3.5" /> {rotation}°
          </button>

          <button
            type="button"
            onClick={handleSplitAtPlayhead}
            title="Split clip at playhead"
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
          >
            <Scissors className="h-3.5 w-3.5" /> Split
          </button>
        </div>

        {/* Filter Presets */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          {VIDEO_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterId(f.id)}
              className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                filterId === f.id
                  ? 'border-[#9333ea] bg-[#9333ea]/20 text-purple-200'
                  : 'border-white/10 bg-[#0a0a0c] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Volume & Mute */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-4 w-4 text-rose-400" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => {
              const v = Number(e.target.value);
              setVolume(v);
              setMuted(v === 0);
            }}
            className="h-1.5 w-24 cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#9333ea]"
          />
        </div>
      </div>

      {/* Multi-Track Timeline */}
      <div className="space-y-3 rounded-2xl border border-white/10 bg-[#111116] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-zinc-300">
            Multi-Track Timeline
          </span>
          <span className="text-[11px] text-zinc-500">
            Click or scrub timeline to move playhead
          </span>
        </div>

        {/* Playhead Scrubber */}
        <div className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
            Playhead
          </span>
          <input
            type="range"
            min={0}
            max={totalDuration}
            step={0.1}
            value={Math.min(currentTime, totalDuration)}
            onChange={(e) => {
              const next = Number(e.target.value);
              setCurrentTime(next);
              if (videoRef.current && videoUrl) {
                videoRef.current.currentTime = next;
              }
            }}
            className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#9333ea]"
          />
        </div>

        {/* Video Track */}
        <div className="flex items-stretch gap-3">
          <div className="flex w-16 shrink-0 items-center gap-1 text-[11px] font-medium text-zinc-400">
            <Film className="h-3.5 w-3.5 text-purple-400" /> Video
          </div>
          <div className="relative flex flex-1 gap-1.5 overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0c] p-1.5">
            {clips.map((clip, idx) => (
              <div
                key={clip.id}
                style={{ flexGrow: clip.durationSec }}
                className={`group relative flex min-w-[90px] flex-col justify-between rounded-lg bg-gradient-to-r ${clip.gradient} border border-white/15 px-2.5 py-2`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-[11px] font-semibold text-white">
                    {clip.title}
                  </span>
                  <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => handleMoveClip(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move clip left"
                      className="rounded p-0.5 text-zinc-200 hover:bg-black/40 disabled:opacity-30"
                    >
                      <ChevronLeft className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveClip(idx, 1)}
                      disabled={idx === clips.length - 1}
                      aria-label="Move clip right"
                      className="rounded p-0.5 text-zinc-200 hover:bg-black/40 disabled:opacity-30"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveClip(clip.id)}
                      aria-label="Remove clip"
                      className="rounded p-0.5 text-zinc-200 hover:bg-rose-500/50"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-zinc-300/80">
                  {clip.durationSec}s
                </span>
              </div>
            ))}
            {/* Vertical playhead line */}
            <div
              className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-[#9333ea] shadow-[0_0_8px_#9333ea]"
              style={{ left: `${playheadPercent}%` }}
            />
          </div>
        </div>

        {/* Audio Track */}
        <div className="flex items-stretch gap-3">
          <div className="flex w-16 shrink-0 items-center gap-1 text-[11px] font-medium text-zinc-400">
            <Music className="h-3.5 w-3.5 text-cyan-400" /> Audio
          </div>
          <div className="relative flex flex-1 items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0a0a0c] px-3 py-2.5">
            {activeAudio ? (
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: activeAudio.accentColor }}
                  />
                  <span className="truncate text-xs font-medium text-zinc-200">
                    {activeAudio.title}
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    {activeAudio.artist} • {activeAudio.bpm} BPM
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedAudioId(null)}
                  className="text-[11px] text-zinc-400 hover:text-rose-400"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-between text-xs text-zinc-500">
                <span>No background track attached</span>
                {forgeAudio.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setAttachedAudioId(forgeAudio[0]!.id)}
                    className="font-medium text-purple-300 hover:text-purple-200"
                  >
                    Attach {forgeAudio[0]!.title}
                  </button>
                )}
              </div>
            )}
            <div
              className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-[#9333ea]"
              style={{ left: `${playheadPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
