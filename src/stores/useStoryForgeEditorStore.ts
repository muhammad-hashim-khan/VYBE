'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AspectRatioOption,
  ClipTransform,
  ExportConfig,
  ProjectVersion,
  TextOverlay,
  TimelineClip,
  TimelineTrack,
  TrackType,
  VideoAdjustments,
} from '@/types/storyforge';

export const DEFAULT_ADJUSTMENTS: VideoAdjustments = {
  brightness: 0,
  contrast: 0,
  whites: 0,
  blacks: 0,
  saturation: 0,
  hue: 0,
  blur: 0,
  vignette: 0,
  exposure: 0,
  brilliance: 0,
  highlights: 0,
  shadows: 0,
  vibrance: 0,
  temperature: 0,
  tint: 0,
  tone: 0,
  sharpness: 0,
  definition: 0,
  noiseReduction: 0,
  clarity: 0,
  fade: 0,
  grain: 0,
};

export const DEFAULT_TRANSFORM: ClipTransform = {
  x: 0,
  y: 0,
  scale: 1,
  rotation: 0,
  opacity: 100,
  flipH: false,
  flipV: false,
  fitMode: 'fit',
  cropTop: 0,
  cropRight: 0,
  cropBottom: 0,
  cropLeft: 0,
};

const INITIAL_TRACKS: TimelineTrack[] = [
  { id: 'tr_v1', type: 'main-video', name: 'Main Video', order: 0, muted: false, solo: false, hidden: false, locked: false },
  { id: 'tr_v2', type: 'secondary-video', name: 'Overlay / B-Roll', order: 1, muted: false, solo: false, hidden: false, locked: false },
  { id: 'tr_t1', type: 'text', name: 'Titles & Text', order: 2, muted: false, solo: false, hidden: false, locked: false },
  { id: 'tr_a1', type: 'main-music', name: 'Main Music', order: 3, muted: false, solo: false, hidden: false, locked: false },
  { id: 'tr_a2', type: 'voice', name: 'Voice & SFX', order: 4, muted: false, solo: false, hidden: false, locked: false },
];

const INITIAL_CLIPS: TimelineClip[] = [
  {
    id: 'tl_1',
    assetId: 'clip_1',
    trackId: 'tr_v1',
    title: 'Sunrise Seedling Time-lapse',
    mediaType: 'video',
    startTime: 0,
    duration: 8,
    sourceStart: 0,
    sourceEnd: 8,
    speed: 1,
    volume: 85,
    fadeIn: 0.4,
    fadeOut: 0.4,
    filterId: 'cinematic',
    filterIntensity: 60,
    effects: ['Cinematic Bars'],
    adjustments: { ...DEFAULT_ADJUSTMENTS, contrast: 12, vibrance: 15 },
    transform: { ...DEFAULT_TRANSFORM },
    transitionIn: { type: 'Fade', duration: 0.6, direction: 'in', intensity: 80 },
    contributorName: 'Maya Lin',
    colorTag: '#8B5CF6',
  },
  {
    id: 'tl_2',
    assetId: 'clip_2',
    trackId: 'tr_v1',
    title: 'Community Composting Walkthrough',
    mediaType: 'video',
    startTime: 8,
    duration: 10,
    sourceStart: 0,
    sourceEnd: 10,
    speed: 1,
    volume: 90,
    fadeIn: 0.2,
    fadeOut: 0.3,
    filterId: 'warm',
    filterIntensity: 45,
    effects: [],
    adjustments: { ...DEFAULT_ADJUSTMENTS, warmth: 10 } as VideoAdjustments,
    transform: { ...DEFAULT_TRANSFORM },
    transitionIn: { type: 'Cross Dissolve', duration: 0.8, direction: 'left', intensity: 75 },
    contributorName: 'Omar K.',
    colorTag: '#06B6D4',
  },
  {
    id: 'tl_3',
    assetId: 'clip_3',
    trackId: 'tr_v1',
    title: 'Harvest Basket Close-up',
    mediaType: 'image',
    startTime: 18,
    duration: 6,
    sourceStart: 0,
    sourceEnd: 6,
    speed: 1,
    volume: 0,
    fadeIn: 0,
    fadeOut: 0,
    filterId: 'golden-hour',
    filterIntensity: 70,
    effects: ['Vignette'],
    adjustments: { ...DEFAULT_ADJUSTMENTS, vignette: 24 },
    transform: { ...DEFAULT_TRANSFORM },
    transitionIn: { type: 'Slide', duration: 0.5, direction: 'right', intensity: 70 },
    consentBlocked: true,
    contributorName: 'Nadia Chen',
    colorTag: '#F59E0B',
  },
  {
    id: 'tl_a1',
    trackId: 'tr_a1',
    title: 'Midnight Glass (CC-BY 4.0)',
    mediaType: 'audio',
    startTime: 0,
    duration: 24,
    sourceStart: 0,
    sourceEnd: 24,
    speed: 1,
    volume: 72,
    fadeIn: 1.0,
    fadeOut: 1.5,
    filterId: 'original',
    filterIntensity: 0,
    effects: ['Warm EQ'],
    adjustments: { ...DEFAULT_ADJUSTMENTS },
    transform: { ...DEFAULT_TRANSFORM },
    transitionIn: { type: 'None', duration: 0, direction: 'in', intensity: 0 },
    contributorName: 'VYBE Soundscapes',
    colorTag: '#10B981',
  },
];

const INITIAL_TEXT_OVERLAYS: TextOverlay[] = [
  {
    id: 'txt_1',
    trackId: 'tr_t1',
    content: 'URBAN GARDENS: MANY VOICES',
    variant: 'opening',
    fontFamily: 'Plus Jakarta Sans',
    fontSize: 28,
    bold: true,
    italic: false,
    underline: false,
    color: '#FFFFFF',
    backgroundColor: 'rgba(124,58,237,0.28)',
    align: 'center',
    letterSpacing: 1.5,
    lineHeight: 1.2,
    opacity: 100,
    rotation: 0,
    x: 50,
    y: 50,
    animation: 'Fade In',
    startTime: 0.5,
    duration: 4.5,
  },
];

interface EditorSnapshot {
  tracks: TimelineTrack[];
  clips: TimelineClip[];
  textOverlays: TextOverlay[];
}

interface StoryForgeEditorState {
  tracks: TimelineTrack[];
  clips: TimelineClip[];
  textOverlays: TextOverlay[];
  selectedClipId: string | null;
  selectedTextId: string | null;
  currentTime: number;
  isPlaying: boolean;
  zoom: number;
  snapToGrid: boolean;
  aspectRatio: AspectRatioOption;
  previewResolution: '720p' | '1080p' | '480p';
  past: EditorSnapshot[];
  future: EditorSnapshot[];
  versions: ProjectVersion[];
  exportConfig: ExportConfig;

  setCurrentTime: (t: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setZoom: (zoom: number) => void;
  setSnapToGrid: (snap: boolean) => void;
  setAspectRatio: (ratio: AspectRatioOption) => void;
  setPreviewResolution: (res: '720p' | '1080p' | '480p') => void;
  selectClip: (id: string | null) => void;
  selectText: (id: string | null) => void;

  addTrack: (type: TrackType, name: string) => void;
  removeTrack: (trackId: string) => void;
  toggleTrackProp: (trackId: string, prop: 'muted' | 'solo' | 'hidden' | 'locked') => void;

  addClip: (clip: Omit<TimelineClip, 'id'>) => void;
  updateClip: (id: string, patch: Partial<TimelineClip>) => void;
  splitClipAtPlayhead: (id: string) => void;
  duplicateClip: (id: string) => void;
  deleteClip: (id: string) => void;

  addTextOverlay: (overlay: Omit<TextOverlay, 'id'>) => void;
  updateTextOverlay: (id: string, patch: Partial<TextOverlay>) => void;
  deleteTextOverlay: (id: string) => void;

  undo: () => void;
  redo: () => void;
  saveVersion: (projectId: string, name: string, description: string, isAutoSave?: boolean) => void;
  updateExportConfig: (patch: Partial<ExportConfig>) => void;
}

const pushHistory = (state: StoryForgeEditorState): Pick<StoryForgeEditorState, 'past' | 'future'> => ({
  past: [...state.past.slice(-19), { tracks: state.tracks, clips: state.clips, textOverlays: state.textOverlays }],
  future: [],
});

export const useStoryForgeEditorStore = create<StoryForgeEditorState>()(
  persist(
    (set, get) => ({
      tracks: INITIAL_TRACKS,
      clips: INITIAL_CLIPS,
      textOverlays: INITIAL_TEXT_OVERLAYS,
      selectedClipId: 'tl_1',
      selectedTextId: null,
      currentTime: 0,
      isPlaying: false,
      zoom: 28, // px per second
      snapToGrid: true,
      aspectRatio: '16:9',
      previewResolution: '1080p',
      past: [],
      future: [],
      versions: [
        {
          id: 'ver_1',
          projectId: 'sf_1',
          name: 'v1.0 — Initial Assembly',
          description: 'Added opening title, 3 contributor clips, and CC-BY ambient stem.',
          editorName: 'Maya Lin',
          timestamp: '2h ago',
          isAutoSave: false,
          clipCount: 4,
        },
      ],
      exportConfig: {
        resolution: '1080p',
        aspectRatio: '16:9',
        fps: 30,
        quality: 'High',
        format: 'MP4',
        includeCaptions: true,
        includeCredits: true,
        includeWatermark: false,
        includeMusicAttribution: true,
        includeContributorNames: true,
      },

      setCurrentTime: (t) => set({ currentTime: Math.max(0, t) }),
      setIsPlaying: (isPlaying) => set({ isPlaying }),
      setZoom: (zoom) => set({ zoom: Math.min(80, Math.max(12, zoom)) }),
      setSnapToGrid: (snapToGrid) => set({ snapToGrid }),
      setAspectRatio: (aspectRatio) => set({ aspectRatio }),
      setPreviewResolution: (previewResolution) => set({ previewResolution }),
      selectClip: (selectedClipId) => set({ selectedClipId, selectedTextId: null }),
      selectText: (selectedTextId) => set({ selectedTextId, selectedClipId: null }),

      addTrack: (type, name) =>
        set((s) => ({
          ...pushHistory(s),
          tracks: [
            ...s.tracks,
            { id: `tr_${Date.now()}`, type, name, order: s.tracks.length, muted: false, solo: false, hidden: false, locked: false },
          ],
        })),

      removeTrack: (trackId) =>
        set((s) => ({
          ...pushHistory(s),
          tracks: s.tracks.filter((t) => t.id !== trackId),
          clips: s.clips.filter((c) => c.trackId !== trackId),
        })),

      toggleTrackProp: (trackId, prop) =>
        set((s) => ({
          tracks: s.tracks.map((t) => (t.id === trackId ? { ...t, [prop]: !t[prop] } : t)),
        })),

      addClip: (clip) =>
        set((s) => {
          const id = `tl_${Date.now()}`;
          return {
            ...pushHistory(s),
            clips: [...s.clips, { ...clip, id }],
            selectedClipId: id,
          };
        }),

      updateClip: (id, patch) =>
        set((s) => ({
          ...pushHistory(s),
          clips: s.clips.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),

      splitClipAtPlayhead: (id) =>
        set((s) => {
          const target = s.clips.find((c) => c.id === id);
          if (!target) return s;
          const t = s.currentTime;
          if (t <= target.startTime + 0.2 || t >= target.startTime + target.duration - 0.2) return s;
          const leftDur = Number((t - target.startTime).toFixed(2));
          const rightDur = Number((target.duration - leftDur).toFixed(2));
          const leftClip: TimelineClip = { ...target, duration: leftDur, sourceEnd: target.sourceStart + leftDur };
          const rightClip: TimelineClip = {
            ...target,
            id: `tl_${Date.now()}`,
            title: `${target.title} (Part 2)`,
            startTime: t,
            duration: rightDur,
            sourceStart: target.sourceStart + leftDur,
          };
          return {
            ...pushHistory(s),
            clips: s.clips.flatMap((c) => (c.id === id ? [leftClip, rightClip] : [c])),
            selectedClipId: rightClip.id,
          };
        }),

      duplicateClip: (id) =>
        set((s) => {
          const target = s.clips.find((c) => c.id === id);
          if (!target) return s;
          const copy: TimelineClip = {
            ...target,
            id: `tl_${Date.now()}`,
            title: `${target.title} (Copy)`,
            startTime: target.startTime + target.duration,
          };
          return {
            ...pushHistory(s),
            clips: [...s.clips, copy],
            selectedClipId: copy.id,
          };
        }),

      deleteClip: (id) =>
        set((s) => ({
          ...pushHistory(s),
          clips: s.clips.filter((c) => c.id !== id),
          selectedClipId: s.selectedClipId === id ? null : s.selectedClipId,
        })),

      addTextOverlay: (overlay) =>
        set((s) => {
          const id = `txt_${Date.now()}`;
          return {
            ...pushHistory(s),
            textOverlays: [...s.textOverlays, { ...overlay, id }],
            selectedTextId: id,
          };
        }),

      updateTextOverlay: (id, patch) =>
        set((s) => ({
          ...pushHistory(s),
          textOverlays: s.textOverlays.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),

      deleteTextOverlay: (id) =>
        set((s) => ({
          ...pushHistory(s),
          textOverlays: s.textOverlays.filter((t) => t.id !== id),
          selectedTextId: s.selectedTextId === id ? null : s.selectedTextId,
        })),

      undo: () =>
        set((s) => {
          const prev = s.past[s.past.length - 1];
          if (!prev) return s;
          return {
            ...prev,
            past: s.past.slice(0, -1),
            future: [{ tracks: s.tracks, clips: s.clips, textOverlays: s.textOverlays }, ...s.future],
          };
        }),

      redo: () =>
        set((s) => {
          const next = s.future[0];
          if (!next) return s;
          return {
            ...next,
            past: [...s.past, { tracks: s.tracks, clips: s.clips, textOverlays: s.textOverlays }],
            future: s.future.slice(1),
          };
        }),

      saveVersion: (projectId, name, description, isAutoSave = false) =>
        set((s) => ({
          versions: [
            {
              id: `ver_${Date.now()}`,
              projectId,
              name,
              description,
              editorName: 'You',
              timestamp: 'Just now',
              isAutoSave,
              clipCount: s.clips.length,
            },
            ...s.versions,
          ],
        })),

      updateExportConfig: (patch) => set((s) => ({ exportConfig: { ...s.exportConfig, ...patch } })),
    }),
    {
      name: 'vybe-storyforge-editor',
      partialize: (state) => ({
        tracks: state.tracks,
        clips: state.clips.map((c) => ({ ...c, previewUrl: undefined })),
        textOverlays: state.textOverlays,
        aspectRatio: state.aspectRatio,
        versions: state.versions,
        exportConfig: state.exportConfig,
      }),
    }
  )
);
