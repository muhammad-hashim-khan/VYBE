'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Download,
  Eye,
  FolderPlus,
  Image as ImageIcon,
  Redo2,
  RotateCcw,
  Trash2,
  Undo2,
  Upload,
} from 'lucide-react';
import {
  BUILTIN_PHOTO_PRESETS,
  CURRENT_USER,
  useStoryForgeStore,
} from '@/store/storyforgeStore';
import { DEFAULT_PHOTO_ADJUSTMENTS, type PhotoAdjustments } from '@/types/forge';

interface SliderDef {
  key: keyof PhotoAdjustments;
  label: string;
  min: number;
  max: number;
  step?: number;
  unit: string;
  defaultVal: number;
}

const SLIDERS: SliderDef[] = [
  { key: 'brightness', label: 'Brightness', min: 0, max: 200, unit: '%', defaultVal: 100 },
  { key: 'contrast', label: 'Contrast', min: 0, max: 200, unit: '%', defaultVal: 100 },
  { key: 'saturation', label: 'Saturation', min: 0, max: 200, unit: '%', defaultVal: 100 },
  { key: 'hue', label: 'Hue Rotate', min: -180, max: 180, unit: '°', defaultVal: 0 },
  { key: 'blur', label: 'Blur', min: 0, max: 20, step: 0.5, unit: 'px', defaultVal: 0 },
  { key: 'sepia', label: 'Warmth / Sepia', min: 0, max: 100, unit: '%', defaultVal: 0 },
];

function buildFilterString(a: PhotoAdjustments): string {
  return `brightness(${a.brightness}%) contrast(${a.contrast}%) saturate(${a.saturation}%) hue-rotate(${a.hue}deg) blur(${a.blur}px) sepia(${a.sepia}%)`;
}

function drawProceduralSampleCanvas(canvas: HTMLCanvasElement) {
  const w = 1280;
  const h = 720;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep obsidian cyber-noir sky gradient
  const sky = ctx.createLinearGradient(0, 0, w, h);
  sky.addColorStop(0, '#0f0a1f');
  sky.addColorStop(0.45, '#2e1065');
  sky.addColorStop(0.75, '#7e22ce');
  sky.addColorStop(1, '#111827');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Glowing horizon sun/orb
  const sun = ctx.createRadialGradient(w * 0.52, h * 0.56, 20, w * 0.52, h * 0.56, 280);
  sun.addColorStop(0, 'rgba(244, 114, 182, 0.95)');
  sun.addColorStop(0.35, 'rgba(168, 85, 247, 0.55)');
  sun.addColorStop(1, 'rgba(168, 85, 247, 0)');
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(w * 0.52, h * 0.56, 280, 0, Math.PI * 2);
  ctx.fill();

  // Sharp neon horizon orb
  const orb = ctx.createLinearGradient(0, h * 0.34, 0, h * 0.62);
  orb.addColorStop(0, '#fde68a');
  orb.addColorStop(0.5, '#f472b6');
  orb.addColorStop(1, '#9333ea');
  ctx.fillStyle = orb;
  ctx.beginPath();
  ctx.arc(w * 0.52, h * 0.48, 96, 0, Math.PI * 2);
  ctx.fill();

  // Distant mountain / skyline silhouettes
  ctx.fillStyle = '#09090f';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h * 0.62);
  ctx.lineTo(w * 0.14, h * 0.52);
  ctx.lineTo(w * 0.28, h * 0.61);
  ctx.lineTo(w * 0.43, h * 0.55);
  ctx.lineTo(w * 0.58, h * 0.64);
  ctx.lineTo(w * 0.72, h * 0.49);
  ctx.lineTo(w * 0.88, h * 0.59);
  ctx.lineTo(w, h * 0.51);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Foreground water reflection streaks
  const water = ctx.createLinearGradient(0, h * 0.66, 0, h);
  water.addColorStop(0, '#1e1b4b');
  water.addColorStop(1, '#050508');
  ctx.fillStyle = water;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  for (let i = 0; i < 26; i++) {
    const y = h * 0.68 + i * 9;
    const barW = 240 - i * 5 + Math.sin(i * 1.4) * 32;
    ctx.fillStyle = `rgba(216, 180, 254, ${Math.max(0.05, 0.36 - i * 0.012)})`;
    ctx.fillRect(w * 0.52 - barW / 2, y, barW, 2.5);
  }

  // Subtle corner bokeh accents
  const bokeh = [
    { x: 180, y: 150, r: 42, c: 'rgba(56, 189, 248, 0.14)' },
    { x: 1090, y: 190, r: 65, c: 'rgba(232, 121, 249, 0.14)' },
    { x: 310, y: 240, r: 22, c: 'rgba(255, 255, 255, 0.09)' },
    { x: 930, y: 120, r: 28, c: 'rgba(167, 139, 250, 0.14)' },
  ];
  for (const b of bokeh) {
    ctx.fillStyle = b.c;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

interface PhotoEditorProps {
  forgeId: string;
  initialImageUrl?: string | null;
  initialTitle?: string;
}

export function PhotoEditor({ forgeId, initialImageUrl, initialTitle }: PhotoEditorProps) {
  const {
    media,
    customPresets,
    savePhotoPreset,
    deletePhotoPreset,
    addMediaItem,
    notify,
  } = useStoryForgeStore();

  const forgePhotos = media.filter((m) => m.forgeId === forgeId && m.type === 'photo');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [imageLabel, setImageLabel] = useState<string>(initialTitle || 'Neon Horizon Sample');
  const [sourceUrl, setSourceUrl] = useState<string | null>(initialImageUrl ?? null);
  const [hasLoadedSource, setHasLoadedSource] = useState(false);

  const [adjustments, setAdjustments] = useState<PhotoAdjustments>(DEFAULT_PHOTO_ADJUSTMENTS);
  const [history, setHistory] = useState<PhotoAdjustments[]>([DEFAULT_PHOTO_ADJUSTMENTS]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [comparingOriginal, setComparingOriginal] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string>('preset_original');
  const [newPresetName, setNewPresetName] = useState('');
  const [savingPreset, setSavingPreset] = useState(false);

  useEffect(() => {
    if (initialImageUrl) {
      setSourceUrl(initialImageUrl);
      if (initialTitle) setImageLabel(initialTitle);
    }
  }, [initialImageUrl, initialTitle]);

  // Prepare offscreen source canvas
  useEffect(() => {
    if (!sourceCanvasRef.current) {
      sourceCanvasRef.current = document.createElement('canvas');
    }
    const srcCanvas = sourceCanvasRef.current;

    if (!sourceUrl) {
      drawProceduralSampleCanvas(srcCanvas);
      setHasLoadedSource(true);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const maxDim = 1600;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      srcCanvas.width = Math.round(img.width * scale);
      srcCanvas.height = Math.round(img.height * scale);
      const ctx = srcCanvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, srcCanvas.width, srcCanvas.height);
      setHasLoadedSource(true);
    };
    img.onerror = () => {
      drawProceduralSampleCanvas(srcCanvas);
      setHasLoadedSource(true);
    };
    img.src = sourceUrl;
  }, [sourceUrl]);

  // Render preview canvas whenever adjustments or source change
  const renderCanvas = useCallback(() => {
    const out = canvasRef.current;
    const src = sourceCanvasRef.current;
    if (!out || !src || src.width === 0 || src.height === 0) return;
    out.width = src.width;
    out.height = src.height;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.clearRect(0, 0, out.width, out.height);
    ctx.filter = comparingOriginal ? 'none' : buildFilterString(adjustments);
    ctx.drawImage(src, 0, 0);
    ctx.restore();
  }, [adjustments, comparingOriginal]);

  useEffect(() => {
    if (hasLoadedSource) renderCanvas();
  }, [hasLoadedSource, renderCanvas, sourceUrl]);

  const commitAdjustments = (next: PhotoAdjustments, presetId = '') => {
    setAdjustments(next);
    setActivePresetId(presetId);
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIdx + 1);
      return [...sliced, { ...next }].slice(-30);
    });
    setHistoryIdx((prev) => Math.min(prev + 1, 29));
  };

  const handleSliderChange = (key: keyof PhotoAdjustments, val: number) => {
    setAdjustments((prev) => ({ ...prev, [key]: val }));
    setActivePresetId('');
  };

  const handleSliderCommit = () => {
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIdx + 1);
      return [...sliced, { ...adjustments }].slice(-30);
    });
    setHistoryIdx((prev) => Math.min(prev + 1, 29));
  };

  const handleUndo = () => {
    if (historyIdx <= 0) return;
    const nextIdx = historyIdx - 1;
    const state = history[nextIdx];
    if (state) {
      setHistoryIdx(nextIdx);
      setAdjustments({ ...state });
      setActivePresetId('');
    }
  };

  const handleRedo = () => {
    if (historyIdx >= history.length - 1) return;
    const nextIdx = historyIdx + 1;
    const state = history[nextIdx];
    if (state) {
      setHistoryIdx(nextIdx);
      setAdjustments({ ...state });
      setActivePresetId('');
    }
  };

  const handleResetAll = () => {
    commitAdjustments(DEFAULT_PHOTO_ADJUSTMENTS, 'preset_original');
    notify('All adjustments reset');
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify('Please select an image file (PNG, JPG, WebP).');
      return;
    }
    const url = URL.createObjectURL(file);
    setHasLoadedSource(false);
    setSourceUrl(url);
    setImageLabel(file.name.replace(/\.[^.]+$/, ''));
    commitAdjustments(DEFAULT_PHOTO_ADJUSTMENTS, 'preset_original');
  };

  const handleExportPng = () => {
    const out = canvasRef.current;
    if (!out) return;
    const link = document.createElement('a');
    link.download = `${imageLabel.toLowerCase().replace(/\s+/g, '-')}-storyforge.png`;
    link.href = out.toDataURL('image/png');
    link.click();
    notify('Exported PNG from Canvas');
  };

  const handleSaveToLibrary = () => {
    const out = canvasRef.current;
    const dataUrl = out ? out.toDataURL('image/png') : undefined;
    addMediaItem({
      forgeId,
      title: `${imageLabel} (Edited)`,
      type: 'photo',
      folder: 'Edits',
      contributorId: CURRENT_USER.id,
      contributorName: CURRENT_USER.name,
      contributorHandle: CURRENT_USER.handle,
      sizeLabel: 'Canvas PNG',
      dimensions: out ? `${out.width} × ${out.height}` : '1280 × 720',
      accentGradient: 'from-purple-600/70 via-violet-900/50 to-black',
      objectUrl: dataUrl,
      adjustments: { ...adjustments },
    });
  };

  const handleSavePreset = () => {
    if (!newPresetName.trim()) return;
    savePhotoPreset(newPresetName, adjustments);
    setNewPresetName('');
    setSavingPreset(false);
  };

  const allPresets = [...BUILTIN_PHOTO_PRESETS, ...customPresets];

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
      {/* Left: Canvas Stage */}
      <div className="flex flex-col space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#111116] px-4 py-3">
          <div className="flex items-center gap-2 text-xs">
            <ImageIcon className="h-4 w-4 text-purple-400" />
            <span className="font-semibold text-zinc-100">{imageLabel}</span>
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-zinc-400">
              Non-Destructive Canvas
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleUploadFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
            >
              <Upload className="h-3.5 w-3.5" /> Open Image
            </button>
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyIdx <= 0}
              title="Undo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 disabled:opacity-35"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyIdx >= history.length - 1}
              title="Redo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 disabled:opacity-35"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onPointerDown={() => setComparingOriginal(true)}
              onPointerUp={() => setComparingOriginal(false)}
              onPointerLeave={() => setComparingOriginal(false)}
              onPointerCancel={() => setComparingOriginal(false)}
              className={`inline-flex h-8 select-none items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                comparingOriginal
                  ? 'border-[#9333ea] bg-[#9333ea]/25 text-purple-200'
                  : 'border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {comparingOriginal ? 'Original' : 'Hold to Compare'}
            </button>
            <button
              type="button"
              onClick={handleResetAll}
              title="Reset All"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 text-xs font-medium text-zinc-300 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Canvas Preview Box */}
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050507] p-4">
          <canvas
            ref={canvasRef}
            className="max-h-[520px] w-auto max-w-full rounded-xl shadow-2xl"
          />
          {comparingOriginal && (
            <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-100 backdrop-blur-md">
              Viewing Original
            </span>
          )}
        </div>

        {/* Export Bar & Quick Media Picker */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111116] p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-zinc-500">Quick load:</span>
            <button
              type="button"
              onClick={() => {
                setHasLoadedSource(false);
                setSourceUrl(null);
                setImageLabel('Neon Horizon Sample');
              }}
              className={`rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                !sourceUrl
                  ? 'border-[#9333ea] bg-[#9333ea]/20 text-purple-200'
                  : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              Sample Scene
            </button>
            {forgePhotos.slice(0, 3).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setHasLoadedSource(false);
                  setSourceUrl(p.objectUrl ?? null);
                  setImageLabel(p.title);
                  if (p.adjustments) commitAdjustments(p.adjustments, '');
                }}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300 hover:border-[#9333ea]/50 hover:text-white"
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveToLibrary}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 text-xs font-semibold text-zinc-200 hover:bg-white/10"
            >
              <FolderPlus className="h-3.5 w-3.5" /> Save to Library
            </button>
            <button
              type="button"
              onClick={handleExportPng}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white hover:bg-purple-500"
            >
              <Download className="h-3.5 w-3.5" /> Export PNG
            </button>
          </div>
        </div>
      </div>

      {/* Right: Sliders & Presets Inspector */}
      <aside className="space-y-4">
        <div className="rounded-2xl border border-white/10 bg-[#111116] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Adjustments
            </h3>
            <span className="text-[11px] text-zinc-500">
              Step {historyIdx + 1}/{history.length}
            </span>
          </div>

          <div className="space-y-4">
            {SLIDERS.map((s) => {
              const value = adjustments[s.key];
              const isModified = value !== s.defaultVal;
              return (
                <div key={s.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        commitAdjustments({ ...adjustments, [s.key]: s.defaultVal }, '')
                      }
                      title="Click to reset slider"
                      className={`font-medium transition-colors ${
                        isModified ? 'text-purple-300 hover:text-purple-200' : 'text-zinc-300'
                      }`}
                    >
                      {s.label}
                    </button>
                    <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                      {value}
                      {s.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step ?? 1}
                    value={value}
                    onChange={(e) => handleSliderChange(s.key, Number(e.target.value))}
                    onMouseUp={handleSliderCommit}
                    onTouchEnd={handleSliderCommit}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#9333ea]"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Presets */}
        <div className="rounded-2xl border border-white/10 bg-[#111116] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Filter Presets
            </h3>
            <button
              type="button"
              onClick={() => setSavingPreset((p) => !p)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-purple-300 hover:text-purple-200"
            >
              <BookmarkPlus className="h-3.5 w-3.5" /> Save Preset
            </button>
          </div>

          {savingPreset && (
            <div className="mb-3 flex gap-2">
              <input
                type="text"
                value={newPresetName}
                onChange={(e) => setNewPresetName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSavePreset()}
                placeholder="Preset name..."
                className="h-8 flex-1 rounded-lg border border-white/10 bg-[#0a0a0c] px-2.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSavePreset}
                className="h-8 rounded-lg bg-[#9333ea] px-3 text-xs font-semibold text-white hover:bg-purple-500"
              >
                Save
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            {allPresets.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <div
                  key={preset.id}
                  className={`group flex items-center justify-between rounded-xl border px-2.5 py-2 text-xs transition-colors ${
                    active
                      ? 'border-[#9333ea] bg-[#9333ea]/20 text-purple-100'
                      : 'border-white/10 bg-[#0a0a0c] text-zinc-300 hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => commitAdjustments(preset.adjustments, preset.id)}
                    className="flex-1 truncate text-left font-medium"
                  >
                    {preset.name}
                  </button>
                  {preset.isCustom && (
                    <button
                      type="button"
                      onClick={() => deletePhotoPreset(preset.id)}
                      aria-label={`Delete ${preset.name}`}
                      className="ml-1 text-zinc-500 opacity-0 transition-opacity hover:text-rose-400 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
