'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Clapperboard,
  Copy,
  Download,
  Eye,
  EyeOff,
  Film,
  Image as ImageIcon,
  Keyboard,
  Layers,
  Lock,
  Mic,
  Music,
  Pause,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  Save,
  Scissors,
  Sliders,
  Sparkles,
  Square,
  Trash2,
  Type,
  Undo2,
  Unlock,
  Upload,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { DEFAULT_ADJUSTMENTS, DEFAULT_TRANSFORM, useStoryForgeEditorStore } from '@/stores/useStoryForgeEditorStore';
import type { AspectRatioOption, TransitionType, VideoAdjustments } from '@/types/storyforge';

type LeftToolTab = 'Media' | 'Audio' | 'Text' | 'Filters' | 'Effects' | 'Transitions' | 'Layers';

const FILTER_PRESETS = [
  { id: 'original', name: 'Original', css: 'none' },
  { id: 'cinematic', name: 'Cinematic', css: 'contrast(1.15) saturate(1.1) brightness(0.95)' },
  { id: 'vintage', name: 'Vintage', css: 'sepia(0.35) contrast(1.08) brightness(0.96)' },
  { id: 'warm', name: 'Warm', css: 'sepia(0.22) saturate(1.25)' },
  { id: 'cool', name: 'Cool', css: 'hue-rotate(15deg) saturate(0.95) brightness(1.02)' },
  { id: 'golden-hour', name: 'Golden Hour', css: 'sepia(0.28) saturate(1.35) brightness(1.05)' },
  { id: 'noir', name: 'Noir B&W', css: 'grayscale(1) contrast(1.3)' },
  { id: 'dreamy', name: 'Dreamy', css: 'brightness(1.08) saturate(1.15) blur(0.4px)' },
];

const TRANSITION_TYPES: TransitionType[] = [
  'Cut',
  'Fade',
  'Cross Dissolve',
  'Zoom',
  'Slide',
  'Wipe',
  'Push',
  'Blur',
  'Spin',
  'Flash',
  'Glitch',
  'Film Burn',
  'Light Leak',
  'Dip to Black',
  'Dip to White',
];

const VIDEO_EFFECTS = [
  'Cinematic Bars',
  'Vignette',
  'Film Grain',
  'Glow',
  'Chromatic Aberration',
  'Light Leak',
  'Glitch',
  'Motion Blur Preview',
];

const ADJUSTMENT_KEYS: { key: keyof VideoAdjustments; label: string; min: number; max: number }[] = [
  { key: 'brightness', label: 'Brightness', min: -100, max: 100 },
  { key: 'contrast', label: 'Contrast', min: -100, max: 100 },
  { key: 'exposure', label: 'Exposure', min: -100, max: 100 },
  { key: 'highlights', label: 'Highlights', min: -100, max: 100 },
  { key: 'shadows', label: 'Shadows', min: -100, max: 100 },
  { key: 'whites', label: 'Whites', min: -100, max: 100 },
  { key: 'blacks', label: 'Blacks', min: -100, max: 100 },
  { key: 'saturation', label: 'Saturation', min: -100, max: 100 },
  { key: 'vibrance', label: 'Vibrance', min: -100, max: 100 },
  { key: 'hue', label: 'Hue', min: -180, max: 180 },
  { key: 'temperature', label: 'Temperature', min: -100, max: 100 },
  { key: 'tint', label: 'Tint', min: -100, max: 100 },
  { key: 'sharpness', label: 'Sharpness', min: 0, max: 100 },
  { key: 'clarity', label: 'Clarity', min: -100, max: 100 },
  { key: 'blur', label: 'Blur', min: 0, max: 20 },
  { key: 'vignette', label: 'Vignette', min: 0, max: 100 },
  { key: 'fade', label: 'Fade', min: 0, max: 100 },
  { key: 'grain', label: 'Grain', min: 0, max: 100 },
];

export default function StoryForgeEditorPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { projects, clips: projectAssets } = useStoryForgeStore();
  const project = projects.find((p) => p.id === projectId);

  const {
    tracks,
    clips,
    textOverlays,
    selectedClipId,
    selectedTextId,
    currentTime,
    isPlaying,
    zoom,
    snapToGrid,
    aspectRatio,
    past,
    future,
    exportConfig,
    setCurrentTime,
    setIsPlaying,
    setZoom,
    setSnapToGrid,
    setAspectRatio,
    selectClip,
    selectText,
    addTrack,
    toggleTrackProp,
    addClip,
    updateClip,
    splitClipAtPlayhead,
    duplicateClip,
    deleteClip,
    addTextOverlay,
    updateTextOverlay,
    deleteTextOverlay,
    undo,
    redo,
    saveVersion,
    updateExportConfig,
  } = useStoryForgeEditorStore();

  const [leftTab, setLeftTab] = useState<LeftToolTab>('Media');
  const [showExportModal, setShowExportModal] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [recordingMic, setRecordingMic] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const selectedClip = clips.find((c) => c.id === selectedClipId) ?? null;
  const selectedText = textOverlays.find((t) => t.id === selectedTextId) ?? null;
  const totalDuration = useMemo(
    () => Math.max(24, ...clips.map((c) => c.startTime + c.duration)),
    [clips]
  );

  // Playback loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime(currentTime + 0.1 >= totalDuration ? 0 : Number((currentTime + 0.1).toFixed(1)));
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying, currentTime, totalDuration, setCurrentTime]);

  // Keyboard shortcuts (ignored when typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveVersion(projectId, `Manual Save (${new Date().toLocaleTimeString()})`, 'Saved from editor');
        notify('Project snapshot saved');
      } else if (e.key.toLowerCase() === 's' && selectedClipId) {
        splitClipAtPlayhead(selectedClipId);
        notify('Clip split at playhead');
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd' && selectedClipId) {
        e.preventDefault();
        duplicateClip(selectedClipId);
        notify('Clip duplicated');
      } else if (e.key === 'Delete' && selectedClipId) {
        deleteClip(selectedClipId);
        notify('Clip removed');
      } else if (e.key === 'ArrowLeft') {
        setCurrentTime(Math.max(0, currentTime - 0.5));
      } else if (e.key === 'ArrowRight') {
        setCurrentTime(Math.min(totalDuration, currentTime + 0.5));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlaying, currentTime, totalDuration, selectedClipId, projectId, setIsPlaying, undo, redo, saveVersion, splitClipAtPlayhead, duplicateClip, deleteClip, setCurrentTime]);

  const handleLocalUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const mediaType = file.type.startsWith('audio/') ? 'audio' : file.type.startsWith('image/') ? 'image' : 'video';
      const targetTrack = mediaType === 'audio' ? 'tr_a1' : 'tr_v1';
      addClip({
        trackId: targetTrack,
        title: file.name,
        mediaType,
        startTime: currentTime,
        duration: 6,
        sourceStart: 0,
        sourceEnd: 6,
        speed: 1,
        volume: 85,
        fadeIn: 0.2,
        fadeOut: 0.2,
        filterId: 'original',
        filterIntensity: 50,
        effects: [],
        adjustments: { ...DEFAULT_ADJUSTMENTS },
        transform: { ...DEFAULT_TRANSFORM },
        transitionIn: { type: 'Fade', duration: 0.4, direction: 'in', intensity: 60 },
        previewUrl: URL.createObjectURL(file),
        contributorName: 'You',
        colorTag: '#8B5CF6',
      });
    });
    notify(`Added ${files.length} local file(s) to timeline`);
  };

  const handleVoiceRecord = async () => {
    if (recordingMic) {
      setRecordingMic(false);
      addClip({
        trackId: 'tr_a2',
        title: `Voiceover (${new Date().toLocaleTimeString()})`,
        mediaType: 'audio',
        startTime: currentTime,
        duration: 5,
        sourceStart: 0,
        sourceEnd: 5,
        speed: 1,
        volume: 95,
        fadeIn: 0.1,
        fadeOut: 0.2,
        filterId: 'original',
        filterIntensity: 0,
        effects: ['Voice Enhancement'],
        adjustments: { ...DEFAULT_ADJUSTMENTS },
        transform: { ...DEFAULT_TRANSFORM },
        transitionIn: { type: 'None', duration: 0, direction: 'in', intensity: 0 },
        contributorName: 'You',
        colorTag: '#06B6D4',
      });
      notify('Voiceover added to Voice & SFX track');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setRecordingMic(true);
      notify('Recording voiceover... click Stop to place on timeline');
    } catch {
      notify('Microphone permission denied or unavailable');
    }
  };

  const activeFilterCss = useMemo(() => {
    if (!selectedClip) return 'none';
    const preset = FILTER_PRESETS.find((f) => f.id === selectedClip.filterId)?.css ?? 'none';
    const b = 1 + selectedClip.adjustments.brightness / 100;
    const c = 1 + selectedClip.adjustments.contrast / 100;
    const s = 1 + selectedClip.adjustments.saturation / 100;
    return `${preset === 'none' ? '' : preset} brightness(${b}) contrast(${c}) saturate(${s}) blur(${selectedClip.adjustments.blur}px)`.trim();
  }, [selectedClip]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#050508] text-zinc-100">
      {/* A. TOP TOOLBAR */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#08090E] px-3 sm:px-4">
        <div className="flex items-center gap-2.5">
          <Link
            href={`/storyforge/project/${projectId}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Project</span>
          </Link>
          <div className="flex items-center gap-2">
            <Clapperboard className="h-4 w-4 text-violet-400" />
            <span className="max-w-[160px] truncate text-xs font-bold text-white sm:max-w-xs sm:text-sm">
              {project?.title ?? 'StoryForge Editor'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={past.length === 0}
            onClick={undo}
            title="Undo (Ctrl/Cmd+Z)"
            className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-zinc-300 hover:text-white disabled:opacity-35"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={future.length === 0}
            onClick={redo}
            title="Redo (Ctrl/Cmd+Shift+Z)"
            className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-zinc-300 hover:text-white disabled:opacity-35"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              saveVersion(projectId, `Snapshot ${new Date().toLocaleTimeString()}`, 'Manual editor checkpoint');
              notify('Version snapshot saved');
            }}
            className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-white/[0.08] sm:inline-flex"
          >
            <Save className="h-3.5 w-3.5 text-violet-400" /> Save
          </button>
          <button
            type="button"
            onClick={() => setShowShortcuts(true)}
            title="Keyboard Shortcuts"
            className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-zinc-300 hover:text-white"
          >
            <Keyboard className="h-3.5 w-3.5" />
          </button>
          <Link
            href={`/storyforge/project/${projectId}/preview`}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.08]"
          >
            Preview
          </Link>
          <button
            type="button"
            onClick={() => setShowExportModal(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export</span>
          </button>
        </div>
      </header>

      {/* MIDDLE WORKSPACE: Left Tool Panel + Center Canvas + Right Inspector */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* B. LEFT TOOL PANEL */}
        <aside className="flex w-full shrink-0 flex-col border-b border-white/[0.08] bg-[#090A0F] lg:w-72 lg:border-b-0 lg:border-r">
          <div className="flex gap-1 overflow-x-auto border-b border-white/[0.07] p-2">
            {(
              [
                { id: 'Media', icon: Film },
                { id: 'Audio', icon: Music },
                { id: 'Text', icon: Type },
                { id: 'Filters', icon: Sparkles },
                { id: 'Effects', icon: Wand2 },
                { id: 'Transitions', icon: Sliders },
                { id: 'Layers', icon: Layers },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLeftTab(t.id)}
                  className={`flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
                    leftTab === t.id ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.id}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-xs">
            {leftTab === 'Media' && (
              <>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-violet-500/40 bg-violet-500/10 py-3 text-xs font-semibold text-violet-200 hover:bg-violet-500/20"
                >
                  <Upload className="h-4 w-4" /> Import Local Video / Image
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="video/*,image/*,audio/*"
                  onChange={(e) => handleLocalUpload(e.target.files)}
                  className="hidden"
                />
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Project Contributions</p>
                {projectAssets
                  .filter((a) => a.projectId === projectId)
                  .map((asset) => (
                    <div key={asset.id} className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0D0E14] p-2.5">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-white">{asset.title}</p>
                        <p className="text-[10px] text-zinc-400">{asset.contributorName} · {asset.duration}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addClip({
                            assetId: asset.id,
                            trackId: 'tr_v1',
                            title: asset.title,
                            mediaType: asset.mediaType ?? 'video',
                            startTime: currentTime,
                            duration: 6,
                            sourceStart: 0,
                            sourceEnd: 6,
                            speed: 1,
                            volume: 85,
                            fadeIn: 0.2,
                            fadeOut: 0.2,
                            filterId: 'original',
                            filterIntensity: 50,
                            effects: [],
                            adjustments: { ...DEFAULT_ADJUSTMENTS },
                            transform: { ...DEFAULT_TRANSFORM },
                            transitionIn: { type: 'Fade', duration: 0.4, direction: 'in', intensity: 60 },
                            consentBlocked: asset.consentStatus !== 'Approved' && asset.consentStatus !== 'Granted',
                            contributorName: asset.contributorName,
                            colorTag: '#8B5CF6',
                          })
                        }
                        className="rounded-lg bg-violet-600/25 px-2 py-1 text-[10px] font-semibold text-violet-200 hover:bg-violet-600/40"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
              </>
            )}

            {leftTab === 'Audio' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleVoiceRecord}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold ${
                    recordingMic ? 'bg-rose-600 text-white' : 'border border-white/10 bg-white/[0.05] text-zinc-200 hover:bg-white/[0.09]'
                  }`}
                >
                  <Mic className="h-4 w-4" />
                  <span>{recordingMic ? 'Stop Recording' : 'Record Voiceover'}</span>
                </button>
                {[
                  { title: 'Midnight Glass (Ambient)', dur: 24, mood: 'Chill · 92 BPM' },
                  { title: 'Deep Focus Pulse', dur: 18, mood: 'Lo-fi · 84 BPM' },
                  { title: 'Whoosh Transition SFX', dur: 2, mood: 'SFX' },
                ].map((track) => (
                  <div key={track.title} className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0D0E14] p-2.5">
                    <div>
                      <p className="font-medium text-white">{track.title}</p>
                      <p className="text-[10px] text-zinc-400">{track.mood} · {track.dur}s</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addClip({
                          trackId: 'tr_a1',
                          title: track.title,
                          mediaType: 'audio',
                          startTime: currentTime,
                          duration: track.dur,
                          sourceStart: 0,
                          sourceEnd: track.dur,
                          speed: 1,
                          volume: 75,
                          fadeIn: 0.5,
                          fadeOut: 0.5,
                          filterId: 'original',
                          filterIntensity: 0,
                          effects: [],
                          adjustments: { ...DEFAULT_ADJUSTMENTS },
                          transform: { ...DEFAULT_TRANSFORM },
                          transitionIn: { type: 'None', duration: 0, direction: 'in', intensity: 0 },
                          colorTag: '#10B981',
                        })
                      }
                      className="rounded-lg bg-emerald-600/20 px-2 py-1 text-[10px] font-semibold text-emerald-300"
                    >
                      + Track
                    </button>
                  </div>
                ))}
              </div>
            )}

            {leftTab === 'Text' && (
              <div className="space-y-2">
                {(['heading', 'subtitle', 'opening', 'closing', 'credits', 'caption'] as const).map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() =>
                      addTextOverlay({
                        trackId: 'tr_t1',
                        content: `New ${variant.toUpperCase()}`,
                        variant,
                        fontFamily: 'Plus Jakarta Sans',
                        fontSize: variant === 'heading' || variant === 'opening' ? 28 : 16,
                        bold: variant !== 'caption',
                        italic: false,
                        underline: false,
                        color: '#FFFFFF',
                        backgroundColor: 'rgba(0,0,0,0.45)',
                        align: 'center',
                        letterSpacing: 0.5,
                        lineHeight: 1.3,
                        opacity: 100,
                        rotation: 0,
                        x: 50,
                        y: variant === 'caption' ? 84 : 50,
                        animation: 'Fade In',
                        startTime: currentTime,
                        duration: 4,
                      })
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-white/[0.07] bg-[#0D0E14] px-3 py-2.5 text-left capitalize text-zinc-200 hover:border-violet-500/40"
                  >
                    <span>Add {variant}</span>
                    <Plus className="h-3.5 w-3.5 text-violet-400" />
                  </button>
                ))}
              </div>
            )}

            {leftTab === 'Filters' && (
              <div className="grid grid-cols-2 gap-2">
                {FILTER_PRESETS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    disabled={!selectedClip}
                    onClick={() => selectedClip && updateClip(selectedClip.id, { filterId: f.id })}
                    className={`rounded-xl border p-2.5 text-left text-xs ${
                      selectedClip?.filterId === f.id
                        ? 'border-violet-500 bg-violet-600/20 text-white'
                        : 'border-white/[0.07] bg-[#0D0E14] text-zinc-300 hover:border-white/20'
                    } disabled:opacity-40`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            )}

            {leftTab === 'Effects' && (
              <div className="space-y-1.5">
                {VIDEO_EFFECTS.map((eff) => {
                  const active = selectedClip?.effects.includes(eff);
                  return (
                    <button
                      key={eff}
                      type="button"
                      disabled={!selectedClip}
                      onClick={() => {
                        if (!selectedClip) return;
                        const next = active
                          ? selectedClip.effects.filter((e) => e !== eff)
                          : [...selectedClip.effects, eff];
                        updateClip(selectedClip.id, { effects: next });
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left ${
                        active ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200' : 'border-white/[0.07] bg-[#0D0E14] text-zinc-300'
                      } disabled:opacity-40`}
                    >
                      <span>{eff}</span>
                      <span className="text-[10px]">{active ? 'Active' : '+ Apply'}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {leftTab === 'Transitions' && (
              <div className="grid grid-cols-2 gap-1.5">
                {TRANSITION_TYPES.map((tr) => (
                  <button
                    key={tr}
                    type="button"
                    disabled={!selectedClip}
                    onClick={() =>
                      selectedClip &&
                      updateClip(selectedClip.id, {
                        transitionIn: { ...selectedClip.transitionIn, type: tr },
                      })
                    }
                    className={`rounded-xl border px-2.5 py-2 text-left text-[11px] ${
                      selectedClip?.transitionIn.type === tr
                        ? 'border-violet-500 bg-violet-600/20 text-white'
                        : 'border-white/[0.07] bg-[#0D0E14] text-zinc-300'
                    } disabled:opacity-40`}
                  >
                    {tr}
                  </button>
                ))}
              </div>
            )}

            {leftTab === 'Layers' && (
              <div className="space-y-1.5">
                {textOverlays.map((txt) => (
                  <div
                    key={txt.id}
                    onClick={() => selectText(txt.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 ${
                      selectedTextId === txt.id ? 'border-violet-500 bg-violet-600/20' : 'border-white/[0.07] bg-[#0D0E14]'
                    }`}
                  >
                    <span className="truncate text-white">{txt.content}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTextOverlay(txt.id);
                      }}
                      className="text-zinc-500 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* C. CENTER PREVIEW CANVAS */}
        <section className="flex min-w-0 flex-1 flex-col items-center justify-between bg-[#040407] p-4">
          <div className="flex w-full items-center justify-between text-xs text-zinc-400">
            <span className="font-mono">
              {currentTime.toFixed(1)}s / {totalDuration.toFixed(1)}s
            </span>
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B0C12] p-0.5">
              {(['16:9', '9:16', '1:1', '4:5'] as AspectRatioOption[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setAspectRatio(r)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] ${
                    aspectRatio === r ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="relative my-3 flex w-full max-w-2xl flex-1 items-center justify-center">
            <div
              className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0E0F18] via-[#090910] to-[#17112B] ${
                aspectRatio === '9:16' ? 'aspect-[9/16] max-h-[340px] w-auto' : aspectRatio === '1:1' ? 'aspect-square max-h-[340px] w-auto' : 'aspect-video'
              }`}
            >
              {selectedClip?.previewUrl && selectedClip.mediaType === 'image' ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selectedClip.previewUrl}
                  alt={selectedClip.title}
                  className="h-full w-full object-cover"
                  style={{
                    filter: activeFilterCss,
                    opacity: selectedClip.transform.opacity / 100,
                    transform: `scale(${selectedClip.transform.scale}) rotate(${selectedClip.transform.rotation}deg)`,
                  }}
                />
              ) : (
                <div className="p-6 text-center" style={{ filter: activeFilterCss }}>
                  <p className="text-[11px] uppercase tracking-widest text-violet-300">
                    {selectedClip ? `${selectedClip.mediaType.toUpperCase()} · ${selectedClip.filterId}` : 'StoryForge Canvas'}
                  </p>
                  <p className="mt-1.5 text-base font-bold text-white">
                    {selectedClip?.title ?? 'Select a clip on the timeline'}
                  </p>
                  {selectedClip?.consentBlocked && (
                    <span className="mt-2 inline-block rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-0.5 text-[10px] font-semibold text-amber-300">
                      Consent Pending — Blocked from Final Export
                    </span>
                  )}
                </div>
              )}

              {/* Active Text Overlays */}
              {textOverlays
                .filter((t) => currentTime >= t.startTime && currentTime <= t.startTime + t.duration)
                .map((txt) => (
                  <div
                    key={txt.id}
                    onClick={() => selectText(txt.id)}
                    style={{
                      left: `${txt.x}%`,
                      top: `${txt.y}%`,
                      color: txt.color,
                      backgroundColor: txt.backgroundColor,
                      fontSize: `${Math.max(12, txt.fontSize * 0.7)}px`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-3 py-1 font-bold"
                  >
                    {txt.content}
                  </div>
                ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-white hover:bg-violet-500"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setCurrentTime(0);
              }}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-zinc-300 hover:text-white"
              aria-label="Stop"
            >
              <Square className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* D. RIGHT PROPERTIES INSPECTOR */}
        <aside className="w-full shrink-0 overflow-y-auto border-t border-white/[0.08] bg-[#090A0F] p-4 lg:w-80 lg:border-l lg:border-t-0">
          {selectedText ? (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-white">Text Properties</h2>
                <button
                  type="button"
                  onClick={() => deleteTextOverlay(selectedText.id)}
                  className="text-rose-400 hover:text-rose-300"
                >
                  Delete
                </button>
              </div>
              <div>
                <label className="mb-1 block text-zinc-400">Content</label>
                <input
                  type="text"
                  value={selectedText.content}
                  onChange={(e) => updateTextOverlay(selectedText.id, { content: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-[#050508] px-3 py-2 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-zinc-400">Font Size</label>
                  <input
                    type="number"
                    value={selectedText.fontSize}
                    onChange={(e) => updateTextOverlay(selectedText.id, { fontSize: Number(e.target.value) })}
                    className="w-full rounded-lg border border-white/10 bg-[#050508] px-2.5 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-zinc-400">Animation</label>
                  <select
                    value={selectedText.animation}
                    onChange={(e) => updateTextOverlay(selectedText.id, { animation: e.target.value as typeof selectedText.animation })}
                    className="w-full rounded-lg border border-white/10 bg-[#050508] px-2 py-1.5 text-white"
                  >
                    {['None', 'Fade In', 'Slide In', 'Typewriter', 'Pop', 'Zoom', 'Bounce'].map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ) : selectedClip ? (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <h2 className="truncate font-bold text-white">{selectedClip.title}</h2>
                <button
                  type="button"
                  onClick={() => updateClip(selectedClip.id, { adjustments: { ...DEFAULT_ADJUSTMENTS } })}
                  title="Reset adjustments"
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-zinc-400">Speed ({selectedClip.speed}x)</label>
                  <select
                    value={selectedClip.speed}
                    onChange={(e) => updateClip(selectedClip.id, { speed: Number(e.target.value) })}
                    className="w-full rounded-lg border border-white/10 bg-[#050508] px-2 py-1.5 text-white"
                  >
                    {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((sp) => (
                      <option key={sp} value={sp}>{sp}x</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-zinc-400">Volume ({selectedClip.volume}%)</label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selectedClip.volume}
                    onChange={(e) => updateClip(selectedClip.id, { volume: Number(e.target.value) })}
                    className="w-full accent-violet-500"
                  />
                </div>
              </div>

              <div className="space-y-2 border-t border-white/[0.07] pt-3">
                <p className="font-semibold text-zinc-300">Color & Light Adjustments</p>
                {ADJUSTMENT_KEYS.map((adj) => (
                  <div key={adj.key} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-zinc-400">{adj.label}</span>
                      <span className="font-mono text-zinc-300">{selectedClip.adjustments[adj.key]}</span>
                    </div>
                    <input
                      type="range"
                      min={adj.min}
                      max={adj.max}
                      value={selectedClip.adjustments[adj.key]}
                      onChange={(e) =>
                        updateClip(selectedClip.id, {
                          adjustments: { ...selectedClip.adjustments, [adj.key]: Number(e.target.value) },
                        })
                      }
                      className="w-full accent-violet-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-zinc-500">
              Select a clip or text layer to inspect properties.
            </div>
          )}
        </aside>
      </div>

      {/* E. BOTTOM MULTI-TRACK TIMELINE */}
      <section className="h-60 shrink-0 border-t border-white/[0.08] bg-[#07080D] flex flex-col">
        {/* Timeline Toolbar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-1.5 text-xs">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!selectedClipId}
              onClick={() => selectedClipId && splitClipAtPlayhead(selectedClipId)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/[0.08] disabled:opacity-40"
            >
              <Scissors className="h-3 w-3" /> Split (S)
            </button>
            <button
              type="button"
              disabled={!selectedClipId}
              onClick={() => selectedClipId && duplicateClip(selectedClipId)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/[0.08] disabled:opacity-40"
            >
              <Copy className="h-3 w-3" /> Duplicate
            </button>
            <button
              type="button"
              disabled={!selectedClipId}
              onClick={() => selectedClipId && deleteClip(selectedClipId)}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-500/20 bg-rose-500/10 px-2.5 py-1 text-[11px] text-rose-300 hover:bg-rose-500/20 disabled:opacity-40"
            >
              <Trash2 className="h-3 w-3" /> Delete
            </button>
            <button
              type="button"
              onClick={() => addTrack('secondary-video', `Track ${tracks.length + 1}`)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/[0.08]"
            >
              <Plus className="h-3 w-3" /> Add Track
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-[11px] text-zinc-400">
              <input
                type="checkbox"
                checked={snapToGrid}
                onChange={(e) => setSnapToGrid(e.target.checked)}
                className="accent-violet-500"
              />
              Snap
            </label>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-zinc-400">Zoom</span>
              <input
                type="range"
                min={12}
                max={72}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-20 accent-violet-500"
              />
            </div>
          </div>
        </div>

        {/* Tracks & Clips */}
        <div className="flex-1 overflow-auto">
          <div className="relative min-w-[900px]">
            {tracks.map((track) => {
              const trackClips = clips.filter((c) => c.trackId === track.id);
              return (
                <div key={track.id} className="flex h-10 border-b border-white/[0.05]">
                  <div className="sticky left-0 z-10 flex w-44 shrink-0 items-center justify-between border-r border-white/[0.08] bg-[#0B0C12] px-2.5 text-[11px]">
                    <span className="truncate font-medium text-zinc-200">{track.name}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleTrackProp(track.id, 'muted')}
                        className={`p-1 ${track.muted ? 'text-rose-400' : 'text-zinc-500 hover:text-white'}`}
                        title="Mute"
                      >
                        {track.muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleTrackProp(track.id, 'hidden')}
                        className={`p-1 ${track.hidden ? 'text-amber-400' : 'text-zinc-500 hover:text-white'}`}
                        title="Hide"
                      >
                        {track.hidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleTrackProp(track.id, 'locked')}
                        className={`p-1 ${track.locked ? 'text-violet-400' : 'text-zinc-500 hover:text-white'}`}
                        title="Lock"
                      >
                        {track.locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>

                  <div
                    className="relative flex-1 bg-[#050508]"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      setCurrentTime(Number((clickX / zoom).toFixed(1)));
                    }}
                  >
                    {trackClips.map((clip) => (
                      <div
                        key={clip.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          selectClip(clip.id);
                        }}
                        style={{
                          left: `${clip.startTime * zoom}px`,
                          width: `${Math.max(40, clip.duration * zoom)}px`,
                        }}
                        className={`absolute top-1.5 flex h-7 cursor-pointer items-center justify-between rounded-lg border px-2 text-[10px] font-medium transition-all ${
                          selectedClipId === clip.id
                            ? 'border-white bg-violet-600/45 text-white shadow-[0_0_12px_rgba(124,58,237,0.5)]'
                            : clip.consentBlocked
                            ? 'border-amber-500/50 bg-amber-500/15 text-amber-200'
                            : 'border-white/15 bg-white/[0.08] text-zinc-200 hover:border-violet-400/50'
                        }`}
                      >
                        <span className="truncate">{clip.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Playhead Line */}
            <div
              style={{ left: `${176 + currentTime * zoom}px` }}
              className="pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-violet-400 shadow-[0_0_8px_#8B5CF6]"
            />
          </div>
        </div>
      </section>

      {/* Export Settings Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0B0C12] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Export Configuration</h2>
              <button type="button" onClick={() => setShowExportModal(false)} className="text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="mb-1 block text-zinc-400">Resolution</label>
                <select
                  value={exportConfig.resolution}
                  onChange={(e) => updateExportConfig({ resolution: e.target.value as typeof exportConfig.resolution })}
                  className="w-full rounded-lg border border-white/10 bg-[#050508] px-2.5 py-2 text-white"
                >
                  {['480p', '720p', '1080p', '4K'].map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-zinc-400">Frame Rate</label>
                <select
                  value={exportConfig.fps}
                  onChange={(e) => updateExportConfig({ fps: Number(e.target.value) as 24 | 30 | 60 })}
                  className="w-full rounded-lg border border-white/10 bg-[#050508] px-2.5 py-2 text-white"
                >
                  {[24, 30, 60].map((f) => (
                    <option key={f} value={f}>{f} FPS</option>
                  ))}
                </select>
              </div>
            </div>
            <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] text-amber-200">
              Frontend-only preview mode: Final multi-track MP4 rendering requires the future media-processing backend.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowExportModal(false);
                notify('Export configuration saved');
              }}
              className="w-full rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              Save Export Settings
            </button>
          </div>
        </div>
      )}

      {/* Shortcuts Modal */}
      {showShortcuts && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#0B0C12] p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-white">Keyboard Shortcuts</h2>
              <button type="button" onClick={() => setShowShortcuts(false)} className="text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1.5 text-zinc-300">
              <div className="flex justify-between"><span>Play / Pause</span><kbd className="rounded bg-white/10 px-1.5">Space</kbd></div>
              <div className="flex justify-between"><span>Split at Playhead</span><kbd className="rounded bg-white/10 px-1.5">S</kbd></div>
              <div className="flex justify-between"><span>Undo / Redo</span><kbd className="rounded bg-white/10 px-1.5">Ctrl+Z / Shift+Z</kbd></div>
              <div className="flex justify-between"><span>Duplicate Clip</span><kbd className="rounded bg-white/10 px-1.5">Ctrl+D</kbd></div>
              <div className="flex justify-between"><span>Delete Clip</span><kbd className="rounded bg-white/10 px-1.5">Delete</kbd></div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-64 right-6 z-50 rounded-xl border border-white/15 bg-[#10101a]/95 px-4 py-2 text-xs font-medium text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
