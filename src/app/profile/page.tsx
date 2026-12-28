'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';

// ---------- Inline Crisp SVG Icon Components (Lucide-style) ----------
type IconProps = { className?: string; strokeWidth?: number; fill?: string };

const Icon = ({
  d,
  className = 'w-4 h-4',
  strokeWidth = 1.9,
  fill = 'none',
  children,
}: IconProps & { d?: string; children?: React.ReactNode }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

const HomeIcon = (p: IconProps) => <Icon {...p} d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5z" />;
const FilmIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 4v16M17 4v16M3 12h18" />
  </Icon>
);
const CompassIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8" />
  </Icon>
);
const BookIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M2 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4a2 2 0 0 1-2-2V5z" />
    <path d="M22 5a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6a2 2 0 0 0 2-2V5z" />
  </Icon>
);
const PlusSquareIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M12 8v8M8 12h8" />
  </Icon>
);
const UsersIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);
const MessageIcon = (p: IconProps) => <Icon {...p} d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />;
const BellIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </Icon>
);
const UserIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
  </Icon>
);
const SettingsIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </Icon>
);
const ArrowLeftIcon = (p: IconProps) => <Icon {...p} d="M19 12H5M12 19l-7-7 7-7" />;
const SparklesIcon = (p: IconProps) => (
  <Icon {...p} d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
);
const PinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z" />
  </Icon>
);
const EditIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </Icon>
);
const ShareIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </Icon>
);
const MapPinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);
const GlobeIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Icon>
);
const CalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </Icon>
);
const PlayIcon = (p: IconProps) => <Icon {...p} d="M6 4l14 8-14 8V4z" fill="currentColor" />;
const PauseIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" />
    <rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" />
  </Icon>
);
const PlusIcon = (p: IconProps) => <Icon {...p} d="M12 5v14M5 12h14" />;
const XIcon = (p: IconProps) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />;
const VerifiedIcon = (p: IconProps) => (
  <Icon {...p}>
    <path
      d="M12 2l2.4 2.1 3.2-.3 1 3.1 2.8 1.6-1 3.1 1 3.1-2.8 1.6-1 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-1-3.1-2.8-1.6 1-3.1-1-3.1 2.8-1.6 1-3.1 3.2.3L12 2z"
      fill="currentColor"
    />
    <path d="M9 12l2 2 4-4" stroke="#050508" strokeWidth="2.2" />
  </Icon>
);
const BookmarkIcon = (p: IconProps) => <Icon {...p} d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />;
const AwardIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </Icon>
);
const ArrowUpRightIcon = (p: IconProps) => <Icon {...p} d="M7 17L17 7M7 7h10v10" />;
const CameraIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </Icon>
);
const UploadIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </Icon>
);
const RotateCcwIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
  </Icon>
);

// Custom 4-point Star-Prism Like Icon
const StarPrismIcon = ({ filled, className = 'w-4 h-4' }: { filled?: boolean; className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinejoin="round"
  >
    <path d="M12 2.2c.5 5.1 4.7 9.3 9.8 9.8-5.1.5-9.3 4.7-9.8 9.8-.5-5.1-4.7-9.3-9.8-9.8 5.1-.5 9.3-4.7 9.8-9.8z" />
  </svg>
);

// ---------- Types & Seed Data ----------
type BannerTheme = 'Aurora' | 'Cyber Nebula' | 'Emerald Flux' | 'Midnight Gold';
type FocusMode = 'Create' | 'Deep Work' | 'Collab Open' | 'Listening';
type AvatarFrame = 'None' | 'Obsidian Prism' | 'Violet Aurora' | 'Emerald Pulse' | 'Gold Verified';
type AvatarShape = 'squircle' | 'circle';
type AvatarPresetId = 'monogram' | 'cyber-orb' | 'emerald-wave' | 'prism-core';
type ProfileTab = 'Overview' | 'Posts' | 'StoryForge' | 'Reels' | 'Media' | 'Saved' | 'Achievements' | 'Activity';

interface AvatarConfig {
  mode: 'preset' | 'upload';
  presetId: AvatarPresetId;
  imageUrl: string | null;
  zoom: number;
  panX: number;
  panY: number;
  frame: AvatarFrame;
  shape: AvatarShape;
}

interface PostItem {
  id: string;
  tag: string;
  time: string;
  content: string;
  likes: number;
  liked: boolean;
  saved: boolean;
  comments: number;
  artwork?: 'obsidian-tokens' | 'prism-audio';
}

const BANNER_THEMES: Record<
  BannerTheme,
  { label: BannerTheme; bg: string; orb1: string; orb2: string; ring: string; accent: string }
> = {
  Aurora: {
    label: 'Aurora',
    bg: 'linear-gradient(125deg, #2e1065 0%, #0f172a 48%, #312e81 100%)',
    orb1: 'rgba(139, 92, 246, 0.55)',
    orb2: 'rgba(6, 182, 212, 0.38)',
    ring: 'from-violet-400 via-fuchsia-400 to-cyan-400',
    accent: 'text-violet-300',
  },
  'Cyber Nebula': {
    label: 'Cyber Nebula',
    bg: 'linear-gradient(125deg, #4a044e 0%, #111827 50%, #1e1b4b 100%)',
    orb1: 'rgba(232, 121, 249, 0.5)',
    orb2: 'rgba(99, 102, 241, 0.45)',
    ring: 'from-fuchsia-400 via-pink-400 to-indigo-400',
    accent: 'text-fuchsia-300',
  },
  'Emerald Flux': {
    label: 'Emerald Flux',
    bg: 'linear-gradient(125deg, #064e3b 0%, #090d16 52%, #134e4a 100%)',
    orb1: 'rgba(16, 185, 129, 0.5)',
    orb2: 'rgba(34, 211, 238, 0.35)',
    ring: 'from-emerald-400 via-teal-400 to-cyan-400',
    accent: 'text-emerald-300',
  },
  'Midnight Gold': {
    label: 'Midnight Gold',
    bg: 'linear-gradient(125deg, #451a03 0%, #09090d 52%, #312e81 100%)',
    orb1: 'rgba(245, 158, 11, 0.48)',
    orb2: 'rgba(139, 92, 246, 0.35)',
    ring: 'from-amber-300 via-yellow-500 to-violet-400',
    accent: 'text-amber-300',
  },
};

const AVATAR_FRAMES: Record<AvatarFrame, string> = {
  None: 'from-white/15 via-white/5 to-white/10',
  'Obsidian Prism': 'from-violet-400 via-fuchsia-400 to-cyan-400',
  'Violet Aurora': 'from-violet-500 via-purple-400 to-indigo-400',
  'Emerald Pulse': 'from-emerald-400 via-teal-300 to-cyan-400',
  'Gold Verified': 'from-amber-300 via-yellow-500 to-orange-400',
};

const DEFAULT_AVATAR: AvatarConfig = {
  mode: 'preset',
  presetId: 'monogram',
  imageUrl: null,
  zoom: 1,
  panX: 0,
  panY: 0,
  frame: 'Obsidian Prism',
  shape: 'squircle',
};

const AvatarArtwork = ({
  config,
  displayName,
  sizeClass = 'w-full h-full',
  textClass = 'text-3xl sm:text-4xl',
}: {
  config: AvatarConfig;
  displayName: string;
  sizeClass?: string;
  textClass?: string;
}) => {
  const innerRadius = config.shape === 'circle' ? 'rounded-full' : 'rounded-[22%]';
  if (config.mode === 'upload' && config.imageUrl) {
    return (
      <div className={`${sizeClass} ${innerRadius} overflow-hidden bg-[#0c0c16] relative`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={config.imageUrl}
          alt={displayName}
          className="w-full h-full object-cover select-none pointer-events-none"
          style={{
            transform: `translate(${config.panX}%, ${config.panY}%) scale(${config.zoom})`,
            transformOrigin: 'center',
          }}
        />
      </div>
    );
  }
  if (config.presetId === 'cyber-orb') {
    return (
      <div className={`${sizeClass} ${innerRadius} overflow-hidden bg-[#0b0718] flex items-center justify-center`}>
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <radialGradient id="cyberOrbGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e879f9" />
              <stop offset="45%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="#090714" />
          <circle cx="50" cy="50" r="34" fill="url(#cyberOrbGrad)" />
          <ellipse cx="50" cy="50" rx="44" ry="14" stroke="#22d3ee" strokeWidth="2.5" fill="none" transform="rotate(-22 50 50)" opacity="0.85" />
          <circle cx="38" cy="36" r="5" fill="#fff" opacity="0.65" />
        </svg>
      </div>
    );
  }
  if (config.presetId === 'emerald-wave') {
    return (
      <div className={`${sizeClass} ${innerRadius} overflow-hidden bg-[#041413] flex items-center justify-center`}>
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="emeraldWaveGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="#041517" />
          <path d="M0 62 Q25 38 50 60 T100 54 V100 H0 Z" fill="url(#emeraldWaveGrad)" opacity="0.85" />
          <path d="M0 44 Q28 24 52 46 T100 38 V100 H0 Z" fill="#2dd4bf" opacity="0.35" />
          <circle cx="70" cy="26" r="8" fill="#a7f3d0" opacity="0.7" />
        </svg>
      </div>
    );
  }
  if (config.presetId === 'prism-core') {
    return (
      <div className={`${sizeClass} ${innerRadius} overflow-hidden bg-[#0c0a18] flex items-center justify-center`}>
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="prismCoreGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="#0b0918" />
          <polygon points="50,14 84,50 50,86 16,50" fill="url(#prismCoreGrad)" opacity="0.92" />
          <polygon points="50,26 70,50 50,74 30,50" fill="#050508" opacity="0.55" />
          <circle cx="50" cy="50" r="6" fill="#fff" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`${sizeClass} ${innerRadius} bg-[#0c0c16]/95 backdrop-blur-xl flex items-center justify-center font-extrabold text-white ${textClass}`}>
      {displayName.charAt(0).toUpperCase()}
    </div>
  );
};

const NAV_ITEMS = [
  { id: 'Home', label: 'Home', href: '/home', icon: HomeIcon },
  { id: 'StoryForge', label: 'StoryForge', href: '/storyforge', icon: FilmIcon },
  { id: 'Explore', label: 'Explore', href: '/explore', icon: CompassIcon },
  { id: 'Reels', label: 'Reels', href: '/reels', icon: BookIcon },
  { id: 'Create', label: 'Create', href: '/create', icon: PlusSquareIcon },
  { id: 'Connect', label: 'Connect', href: '/connect', icon: UsersIcon },
  { id: 'Messages', label: 'Messages', href: '/messages', icon: MessageIcon },
  { id: 'Notifications', label: 'Notifications', href: '/notifications', icon: BellIcon },
  { id: 'Profile', label: 'Profile', href: '/profile', icon: UserIcon, active: true },
  { id: 'Settings', label: 'Settings', href: '/settings', icon: SettingsIcon },
];

const PROFILE_TABS: ProfileTab[] = [
  'Overview',
  'Posts',
  'StoryForge',
  'Reels',
  'Media',
  'Saved',
  'Achievements',
  'Activity',
];

const HEATMAP_LEVELS = [
  0, 1, 2, 3, 1, 2, 4, 3, 1, 0,
  2, 3, 4, 2, 1, 3, 2, 4, 3, 2,
  1, 2, 3, 4, 4, 2, 1, 3, 2, 4,
];

const INITIAL_POSTS: PostItem[] = [
  {
    id: 'p1',
    tag: 'Create Mode · UI Systems',
    time: '3h ago',
    content:
      'Refined our dark-first obsidian glass tokens for VYBE v2 — balancing AAA text contrast with subtle violet radial depth so long creative sessions stay calm.',
    likes: 184,
    liked: true,
    saved: true,
    comments: 24,
    artwork: 'obsidian-tokens',
  },
  {
    id: 'p2',
    tag: 'Open Stem · Audio',
    time: '1d ago',
    content:
      'Dropped the raw 94 BPM synth stem for "Obsidian Horizon". Consent-based remixes are live in StoryForge with CC-BY 4.0 provenance.',
    likes: 129,
    liked: false,
    saved: false,
    comments: 16,
    artwork: 'prism-audio',
  },
];

const STORYFORGE_PROJECTS = [
  {
    id: 'sf1',
    title: 'Urban Gardens: Light & Rhythm',
    role: 'Lead Creator · 60s Short',
    progress: 86,
    collaborators: ['ML', 'SV', 'OK'],
    gradient: 'from-violet-600/40 via-indigo-900/70 to-fuchsia-900/40',
    status: 'Final Color Grade',
  },
  {
    id: 'sf2',
    title: 'Late-Night Synth Sessions',
    role: 'Audio Stem Archive · CC-BY 4.0',
    progress: 64,
    collaborators: ['SV', 'VO', 'NC'],
    gradient: 'from-cyan-600/35 via-slate-900/80 to-indigo-900/45',
    status: 'Stem Mastering',
  },
];

const REELS_DATA = [
  { id: 'r1', title: 'Urban Gardens — 0:58', views: '14.2K', duration: '0:58', grad: 'from-violet-600/50 via-indigo-950 to-fuchsia-950/70' },
  { id: 'r2', title: 'Obsidian UI Micro-Motion', views: '9.8K', duration: '0:42', grad: 'from-cyan-600/45 via-slate-950 to-violet-950/70' },
  { id: 'r3', title: '35mm Morning Transit', views: '7.4K', duration: '0:34', grad: 'from-emerald-600/40 via-slate-950 to-teal-950/70' },
];

const ACHIEVEMENTS = [
  { title: 'Pioneer', desc: 'Joined during the founding December 2026 cohort.', pct: 100, color: 'text-violet-300', ring: '#8B5CF6' },
  { title: 'Consent-First Creator', desc: 'Tagged provenance & remix rules on 100% of drops.', pct: 100, color: 'text-emerald-300', ring: '#10B981' },
  { title: 'SlowMedia Curator', desc: 'Maintained mindful, chronological discovery streaks.', pct: 82, color: 'text-cyan-300', ring: '#06B6D4' },
  { title: 'Open Stem Contributor', desc: 'Shared 4 CC-BY audio stems for community remixing.', pct: 68, color: 'text-fuchsia-300', ring: '#E879F9' },
];

const ACTIVITY_TIMELINE = [
  { id: 'a1', title: 'Published "Obsidian Glass Tokens v2"', meta: 'Posts · 3h ago', accent: 'bg-violet-400' },
  { id: 'a2', title: 'Updated StoryForge: Urban Gardens rough cut', meta: 'StoryForge · 9h ago', accent: 'bg-fuchsia-400' },
  { id: 'a3', title: 'Dropped "Obsidian Horizon (Stem)" to Open Archive', meta: 'Audio · 1d ago', accent: 'bg-cyan-400' },
  { id: 'a4', title: 'Unlocked Consent-First Creator badge', meta: 'Achievements · 3d ago', accent: 'bg-emerald-400' },
];

const FOCUS_META: Record<FocusMode, string[]> = {
  Create: ['UI/UX Design', 'Photography', 'Music'],
  'Deep Work': ['Design Systems', 'Spatial Audio', 'AI Provenance'],
  'Collab Open': ['StoryForge Shorts', 'Open Stems', 'Motion Critique'],
  Listening: ['SlowMedia', 'Ambient Synth', 'Digital Wellness'],
};

export default function ProfilePage() {
  const router = useRouter();

  // Profile Editable Identity
  const [displayName, setDisplayName] = useState('Vybeofficial');
  const [handle, setHandle] = useState('@vybeofficial');
  const [roleTitle, setRoleTitle] = useState('Creative Technologist');
  const [bio, setBio] = useState('Exploring intentional discovery on VYBE.');
  const [location, setLocation] = useState('San Francisco, CA');
  const [website, setWebsite] = useState('https://vybe.social');
  const [activeFocus, setActiveFocus] = useState<FocusMode>('Create');
  const [bannerTheme, setBannerTheme] = useState<BannerTheme>('Aurora');

  // Avatar Studio State
  const [avatar, setAvatar] = useState<AvatarConfig>(DEFAULT_AVATAR);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [draftAvatar, setDraftAvatar] = useState<AvatarConfig>(DEFAULT_AVATAR);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Navigation & Tabs
  const [activeTab, setActiveTab] = useState<ProfileTab>('Overview');
  const [posts, setPosts] = useState<PostItem[]>(INITIAL_POSTS);
  const [showEmptyPosts, setShowEmptyPosts] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [popId, setPopId] = useState<string | null>(null);

  // Edit Profile Modal State
  const [showEditModal, setShowEditModal] = useState(false);
  const [draftName, setDraftName] = useState(displayName);
  const [draftHandle, setDraftHandle] = useState(handle);
  const [draftRole, setDraftRole] = useState(roleTitle);
  const [draftBio, setDraftBio] = useState(bio);
  const [draftLocation, setDraftLocation] = useState(location);
  const [draftWebsite, setDraftWebsite] = useState(website);
  const [draftFocus, setDraftFocus] = useState<FocusMode>(activeFocus);
  const [draftTheme, setDraftTheme] = useState<BannerTheme>(bannerTheme);

  // Hidden Left-Edge Auto-Reveal Pinnable Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const hideTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const notify = useCallback((msg: string) => setToast(msg), []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const openEditModal = () => {
    setDraftName(displayName);
    setDraftHandle(handle);
    setDraftRole(roleTitle);
    setDraftBio(bio);
    setDraftLocation(location);
    setDraftWebsite(website);
    setDraftFocus(activeFocus);
    setDraftTheme(bannerTheme);
    setShowEditModal(true);
  };

  const openAvatarStudio = () => {
    setDraftAvatar(avatar);
    setShowAvatarModal(true);
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify('Please select a valid image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftAvatar((prev) => ({
          ...prev,
          mode: 'upload',
          imageUrl: reader.result as string,
          zoom: 1,
          panX: 0,
          panY: 0,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAvatar = () => {
    setAvatar(draftAvatar);
    setShowAvatarModal(false);
    notify('Profile picture updated everywhere');
  };

  const handleResetAvatar = () => {
    setDraftAvatar(DEFAULT_AVATAR);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setDisplayName(draftName.trim() || 'Vybeofficial');
    setHandle(draftHandle.trim() || '@vybeofficial');
    setRoleTitle(draftRole.trim() || 'Creative Technologist');
    setBio(draftBio.trim() || 'Exploring intentional discovery on VYBE.');
    setLocation(draftLocation.trim() || 'San Francisco, CA');
    setWebsite(draftWebsite.trim() || 'https://vybe.social');
    setActiveFocus(draftFocus);
    setBannerTheme(draftTheme);
    setShowEditModal(false);
    notify('Profile updated live');
  };

  const handleShareProfile = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(website).catch(() => {});
    }
    notify('Profile link copied to clipboard');
  };

  const handleToggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextLiked = !p.liked;
        return { ...p, liked: nextLiked, likes: nextLiked ? p.likes + 1 : p.likes - 1 };
      })
    );
    setPopId(id);
    window.setTimeout(() => setPopId(null), 420);
  };

  const handleToggleSave = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const next = !p.saved;
        notify(next ? 'Saved to collections' : 'Removed from saved');
        return { ...p, saved: next };
      })
    );
  };

  // Sidebar hover handlers
  const scheduleReveal = () => {
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    if (sidebarOpen || revealTimer.current) return;
    revealTimer.current = window.setTimeout(() => {
      setSidebarOpen(true);
      revealTimer.current = null;
    }, 75);
  };
  const keepOpen = () => {
    if (revealTimer.current) window.clearTimeout(revealTimer.current);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    setSidebarOpen(true);
  };
  const scheduleHide = () => {
    if (revealTimer.current) window.clearTimeout(revealTimer.current);
    if (sidebarPinned) return;
    hideTimer.current = window.setTimeout(() => setSidebarOpen(false), 240);
  };
  const isSidebarVisible = sidebarOpen || sidebarPinned;

  const theme = BANNER_THEMES[bannerTheme];

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 overflow-x-hidden selection:bg-violet-500/30"
      style={{
        backgroundColor: '#050508',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes handlePulse {
          0%, 100% { opacity: 0.55; box-shadow: 0 0 10px rgba(124, 58, 237, 0.55); }
          50% { opacity: 1; box-shadow: 0 0 22px rgba(139, 92, 246, 0.95); }
        }
        .animate-handle { animation: handlePulse 2.5s ease-in-out infinite; }
        @keyframes prismPop {
          0% { transform: scale(1); }
          45% { transform: scale(1.42) rotate(12deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        .animate-prism-pop { animation: prismPop 0.42s cubic-bezier(0.22, 1, 0.36, 1); }
        @keyframes eqBar {
          0%, 100% { transform: scaleY(0.32); }
          50% { transform: scaleY(1); }
        }
        .eq-bar { transform-origin: bottom; animation: eqBar 1s ease-in-out infinite; }
      `}</style>

      {/* Ambient Obsidian Radial Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-44 -left-32 w-[560px] h-[560px] rounded-full blur-[130px] transition-colors duration-700"
          style={{ background: `radial-gradient(circle, ${theme.orb1} 0%, transparent 70%)` }}
        />
        <div
          className="absolute top-[30%] right-[-100px] w-[500px] h-[500px] rounded-full blur-[130px] transition-colors duration-700"
          style={{ background: `radial-gradient(circle, ${theme.orb2} 0%, transparent 70%)` }}
        />
        <div
          className="absolute bottom-[-140px] left-[32%] w-[460px] h-[460px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(232, 121, 249, 0.12) 0%, transparent 70%)' }}
        />
      </div>

      {/* Left-Edge Auto-Reveal Pinnable Navigation Sidebar */}
      <div
        onMouseEnter={scheduleReveal}
        aria-label="Hover left edge to reveal VYBE navigation"
        className="fixed left-0 top-0 h-full w-5 z-40 cursor-e-resize flex items-center"
      >
        <div
          className={`w-1.5 h-24 rounded-r-full transition-all duration-300 ${
            isSidebarVisible ? 'opacity-0 -translate-x-4' : 'animate-handle'
          }`}
          style={{ background: 'linear-gradient(180deg, transparent, #8B5CF6, transparent)' }}
        />
      </div>

      {isSidebarVisible && !sidebarPinned && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[3px]" />
      )}

      <aside
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleHide}
        className={`fixed left-0 top-0 h-screen w-[252px] z-50 flex flex-col border-r border-white/[0.09] transition-transform duration-300 ease-out shadow-[24px_0_80px_rgba(0,0,0,0.88)] ${
          isSidebarVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(12,12,20,0.95) 0%, rgba(5,5,9,0.98) 100%)',
          backdropFilter: 'blur(30px)',
        }}
      >
        <div className="p-4 border-b border-white/[0.07] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.45)]">
              <SparklesIcon className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-extrabold text-base tracking-tight text-white">VYBE</p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-violet-300/80 -mt-0.5">Studio</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarPinned((p) => !p)}
            aria-label={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar'}
            className={`p-1.5 rounded-lg border transition-colors ${
              sidebarPinned
                ? 'bg-violet-500/20 border-violet-400/40 text-violet-300'
                : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white'
            }`}
          >
            <PinIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const NavIcon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                  if (item.href !== '/profile') {
                    router.push(item.href);
                  }
                }}
                className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                  item.active
                    ? 'text-white font-semibold bg-gradient-to-r from-violet-600/25 to-violet-600/5 border border-violet-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.active && (
                  <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-violet-400 shadow-[0_0_10px_#8B5CF6]" />
                )}
                <NavIcon className={`w-4 h-4 ${item.active ? 'text-violet-300' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-white/[0.07]">
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-white/[0.03]">
            <div className={`w-8 h-8 p-[1.5px] bg-gradient-to-br ${AVATAR_FRAMES[avatar.frame]} ${avatar.shape === 'circle' ? 'rounded-full' : 'rounded-xl'} shrink-0`}>
              <AvatarArtwork config={avatar} displayName={displayName} textClass="text-[11px]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{displayName}</p>
              <p className="text-[10px] text-zinc-400 truncate">{handle}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[252px]' : 'pl-0'}`}>
        {/* Single Sleek Sticky Frosted-Glass Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#050508]/80 backdrop-blur-2xl">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => router.push('/home')}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors shrink-0"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back to Home</span>
              </button>
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  onClick={openAvatarStudio}
                  aria-label="Open Avatar Studio"
                  className={`w-8 h-8 p-[1.5px] bg-gradient-to-br ${AVATAR_FRAMES[avatar.frame]} ${avatar.shape === 'circle' ? 'rounded-full' : 'rounded-xl'} shrink-0`}
                >
                  <AvatarArtwork config={avatar} displayName={displayName} textClass="text-[11px]" />
                </button>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{displayName}</p>
                  <p className="text-[10px] text-zinc-400 truncate">Creator Identity Studio</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleShareProfile}
                aria-label="Share profile"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
              >
                <ShareIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => router.push('/settings')}
                aria-label="Settings"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
              >
                <SettingsIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setActiveTab('Posts');
                  notify('New drop composer ready');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] transition-all"
              >
                <PlusIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">New Drop</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Upgraded Creative Hero Card */}
          <section className="rounded-3xl overflow-hidden bg-white/[0.025] border border-white/[0.09] backdrop-blur-2xl shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)]">
            {/* Animated Mesh Banner */}
            <div className="relative h-44 sm:h-52 overflow-hidden transition-all duration-700" style={{ background: theme.bg }}>
              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 220" fill="none">
                <path
                  d="M0 44H800M0 88H800M0 132H800M0 176H800M80 0V220M160 0V220M240 0V220M320 0V220M400 0V220M480 0V220M560 0V220M640 0V220M720 0V220"
                  stroke="#ffffff"
                  strokeWidth="0.6"
                />
              </svg>
              <div
                className="absolute -top-10 right-16 w-72 h-72 rounded-full blur-[90px] transition-colors duration-700"
                style={{ background: theme.orb1 }}
              />
              <div
                className="absolute bottom-[-40px] left-1/3 w-64 h-64 rounded-full blur-[90px] transition-colors duration-700"
                style={{ background: theme.orb2 }}
              />

              {/* Live Banner Theme Switcher */}
              <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 p-1 rounded-full bg-black/45 border border-white/15 backdrop-blur-xl">
                {(Object.keys(BANNER_THEMES) as BannerTheme[]).map((tKey) => {
                  const active = bannerTheme === tKey;
                  return (
                    <button
                      key={tKey}
                      onClick={() => setBannerTheme(tKey)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all ${
                        active ? 'bg-white text-zinc-950 shadow' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {tKey}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Identity Details */}
            <div className="px-5 sm:px-7 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                  <button
                    type="button"
                    onClick={openAvatarStudio}
                    aria-label="Update profile picture"
                    className={`group relative w-24 h-24 sm:w-28 sm:h-28 p-[3px] bg-gradient-to-br ${AVATAR_FRAMES[avatar.frame]} ${
                      avatar.shape === 'circle' ? 'rounded-full' : 'rounded-3xl'
                    } shadow-[0_12px_40px_rgba(124,58,237,0.45)] shrink-0 focus:outline-none`}
                  >
                    <AvatarArtwork config={avatar} displayName={displayName} />
                    <div
                      className={`absolute inset-[3px] ${
                        avatar.shape === 'circle' ? 'rounded-full' : 'rounded-[22px]'
                      } bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white`}
                    >
                      <CameraIcon className="w-5 h-5" />
                      <span className="text-[10px] font-semibold">Edit Avatar</span>
                    </div>
                    <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-[3px] border-[#0c0c16]" />
                  </button>

                  <div className="space-y-1 pb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">{displayName}</h1>
                      <VerifiedIcon className={`w-5 h-5 ${theme.accent}`} />
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400">
                      {handle} • {roleTitle}
                    </p>
                  </div>
                </div>

                {/* Right Action Cluster */}
                <div className="flex items-center gap-2 self-start sm:self-end pb-1">
                  <button
                    onClick={openEditModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] transition-all"
                  >
                    <EditIcon className="w-3.5 h-3.5" />
                    <span>Edit Profile</span>
                  </button>
                  <button
                    onClick={handleShareProfile}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-zinc-200 transition-colors"
                  >
                    <ShareIcon className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </button>
                </div>
              </div>

              {/* Bio & Meta */}
              <div className="mt-5 space-y-3">
                <p className="text-sm text-zinc-200 max-w-2xl leading-relaxed">{bio}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon className="w-3.5 h-3.5 text-zinc-500" /> {location}
                  </span>
                  <a
                    href={website}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 ${theme.accent} hover:underline`}
                  >
                    <GlobeIcon className="w-3.5 h-3.5" /> {website.replace(/^https?:\/\//, '')}
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5 text-zinc-500" /> Joined December 2026
                  </span>
                </div>
              </div>

              {/* Clickable Stat Strip */}
              <div className="mt-5 pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm">
                {[
                  { label: 'Followers', value: '3', action: () => notify('Showing 3 Followers') },
                  { label: 'Following', value: '3', action: () => notify('Showing 3 Following') },
                  { label: 'Mutual Connections', value: '2', highlight: true, action: () => setActiveTab('Overview') },
                  { label: 'Posts', value: String(posts.length), action: () => setActiveTab('Posts') },
                  { label: 'StoryForge', value: String(STORYFORGE_PROJECTS.length), action: () => setActiveTab('StoryForge') },
                ].map((s, idx) => (
                  <React.Fragment key={s.label}>
                    <button onClick={s.action} className="inline-flex items-center gap-1.5 hover:opacity-85 transition-opacity">
                      <span className="font-bold text-white">{s.value}</span>
                      <span className={s.highlight ? `${theme.accent} font-medium` : 'text-zinc-400'}>{s.label}</span>
                    </button>
                    {idx < 4 && <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-white/15" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* Creative Studio Bento Strip */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 rounded-2xl p-4 sm:p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-xl flex flex-col justify-between gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SparklesIcon className={`w-4 h-4 ${theme.accent}`} />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">Active Focus</span>
                </div>
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/40 border border-white/[0.08] flex-wrap">
                  {(['Create', 'Deep Work', 'Collab Open', 'Listening'] as FocusMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setActiveFocus(mode)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                        activeFocus === mode
                          ? 'bg-violet-600 text-white shadow-[0_0_14px_rgba(124,58,237,0.5)]'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {FOCUS_META[activeFocus].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Pinned Vibe / Now Playing Mini Audio Widget */}
            <div className="lg:col-span-5 rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-violet-600/15 via-white/[0.025] to-cyan-600/10 border border-white/[0.09] backdrop-blur-xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => setIsPlayingAudio((p) => !p)}
                  aria-label={isPlayingAudio ? 'Pause stem' : 'Play stem'}
                  className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-[0_8px_24px_-6px_rgba(124,58,237,0.7)] hover:brightness-110 transition-all shrink-0"
                >
                  {isPlayingAudio ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4 ml-0.5" />}
                </button>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-violet-300">
                    {isPlayingAudio ? 'Now Playing · Open Stem' : 'Pinned Vibe'}
                  </p>
                  <p className="text-sm font-bold text-white truncate">Obsidian Horizon (Stem)</p>
                  <p className="text-[11px] text-zinc-400">94 BPM · CC-BY 4.0</p>
                </div>
              </div>
              <div className="flex items-end gap-1 h-8 shrink-0 pr-1">
                {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full bg-gradient-to-t from-violet-500 to-cyan-300 ${isPlayingAudio ? 'eq-bar' : ''}`}
                    style={{
                      height: `${h * 100}%`,
                      animationDelay: `${i * 0.12}s`,
                      animationDuration: `${0.75 + (i % 3) * 0.22}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Single Clean Horizontal Underline Tab Bar */}
          <div className="border-b border-white/[0.08] flex items-center gap-1 overflow-x-auto no-scrollbar">
            {PROFILE_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {tab}
                  {active && (
                    <span className="absolute left-3 right-3 bottom-0 h-[2px] rounded-t-full bg-gradient-to-r from-violet-400 to-cyan-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Rich Interactive Tab Content */}
          {activeTab === 'Overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 rounded-3xl p-6 bg-white/[0.03] border border-white/[0.09] backdrop-blur-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-[10px] font-bold uppercase tracking-wider text-violet-200">
                    Pinned Showcase
                  </span>
                  <button
                    onClick={() => setActiveTab('StoryForge')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    <span>Open StoryForge</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="rounded-2xl h-44 p-5 flex flex-col justify-between bg-gradient-to-br from-violet-600/35 via-[#0d0d1a] to-cyan-600/25 border border-white/[0.09]">
                  <span className="text-[11px] font-semibold text-white/80">Featured UI/UX Drop · Dec 2026</span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">VYBE Obsidian Design System v2</h3>
                    <p className="text-xs text-zinc-300 mt-1">Dark-first glass tokens, AAA contrast ramps, and consent-first media gates.</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl p-6 bg-white/[0.03] border border-white/[0.09] backdrop-blur-xl flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">30-Day Creative Consistency</h3>
                    <p className="text-[11px] text-zinc-400">24 active creative sessions this month</p>
                  </div>
                  <span className="text-xs font-bold text-violet-300">80%</span>
                </div>
                <div className="grid grid-cols-10 gap-2">
                  {HEATMAP_LEVELS.map((lvl, idx) => {
                    const cls =
                      lvl === 0
                        ? 'bg-white/[0.05]'
                        : lvl === 1
                        ? 'bg-violet-500/25'
                        : lvl === 2
                        ? 'bg-violet-500/50'
                        : lvl === 3
                        ? 'bg-violet-500/75'
                        : 'bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.75)]';
                    return <div key={idx} title={`Day ${idx + 1}: ${lvl} sessions`} className={`aspect-square rounded-md ${cls} transition-transform hover:scale-110`} />;
                  })}
                </div>
                <div className="flex items-center justify-between text-[10px] text-zinc-500">
                  <span>30 days ago</span>
                  <span className="flex items-center gap-1">
                    Less <span className="w-2.5 h-2.5 rounded-sm bg-white/[0.05]" />
                    <span className="w-2.5 h-2.5 rounded-sm bg-violet-500/50" />
                    <span className="w-2.5 h-2.5 rounded-sm bg-violet-400" /> More
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STORYFORGE_PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className={`rounded-3xl p-5 bg-gradient-to-br ${proj.gradient} border border-white/[0.09] backdrop-blur-xl space-y-4`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">{proj.status}</span>
                      <span className="text-xs font-bold text-white">{proj.progress}%</span>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">{proj.title}</h4>
                      <p className="text-xs text-zinc-300 mt-0.5">{proj.role}</p>
                    </div>
                    <div className="h-1.5 rounded-full bg-black/40 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" style={{ width: `${proj.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4 rounded-3xl p-5 bg-white/[0.03] border border-white/[0.09] backdrop-blur-xl flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-white">Mutual Connections</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Creators collaborating in your circles</p>
                </div>
                <div className="flex -space-x-2.5">
                  {['ML', 'OK', 'SV', 'NC', 'LM'].map((init, i) => (
                    <div
                      key={init}
                      className={`w-10 h-10 rounded-full border-2 border-[#0b0b13] flex items-center justify-center text-xs font-bold text-white ${
                        i % 2 === 0 ? 'bg-gradient-to-br from-violet-500 to-fuchsia-600' : 'bg-gradient-to-br from-cyan-500 to-indigo-600'
                      }`}
                    >
                      {init}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => notify('Opening mutual connections')}
                  className="w-full py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-semibold text-zinc-200 transition-colors"
                >
                  View Network
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Posts' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => setShowEmptyPosts((v) => !v)}
                  className="text-xs font-medium text-zinc-400 hover:text-violet-300 transition-colors"
                >
                  {showEmptyPosts ? 'Show sample posts' : 'Preview empty state'}
                </button>
              </div>
              {showEmptyPosts ? (
                <div className="rounded-3xl p-12 bg-white/[0.025] border border-white/[0.08] text-center space-y-2">
                  <SparklesIcon className="w-8 h-8 mx-auto text-violet-400/60" />
                  <p className="text-sm font-semibold text-white">No posts published yet</p>
                  <p className="text-xs text-zinc-400">Create your first drop from the Home Feed or click + New Drop.</p>
                </div>
              ) : (
                posts.map((post) => (
                  <article
                    key={post.id}
                    className="rounded-3xl p-5 sm:p-6 bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 p-[1.5px] bg-gradient-to-br ${AVATAR_FRAMES[avatar.frame]} ${avatar.shape === 'circle' ? 'rounded-full' : 'rounded-xl'} shrink-0`}>
                          <AvatarArtwork config={avatar} displayName={displayName} textClass="text-[11px]" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-400/30 text-[10px] font-semibold text-violet-200">
                          {post.tag}
                        </span>
                      </div>
                      <span className="text-xs text-zinc-500">{post.time}</span>
                    </div>
                    <p className="text-sm text-zinc-200 leading-relaxed">{post.content}</p>
                    <div className="flex items-center gap-4 pt-2 border-t border-white/[0.07]">
                      <button
                        onClick={() => handleToggleLike(post.id)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                          post.liked ? 'text-violet-400' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span className={popId === post.id ? 'animate-prism-pop inline-flex' : 'inline-flex'}>
                          <StarPrismIcon filled={post.liked} className="w-4 h-4" />
                        </span>
                        <span>{post.likes}</span>
                      </button>
                      <button
                        onClick={() => notify('Opening post comments')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                      >
                        <MessageIcon className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </button>
                      <button
                        onClick={() => handleToggleSave(post.id)}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                          post.saved ? 'text-cyan-300' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <BookmarkIcon className="w-4 h-4" fill={post.saved ? 'currentColor' : 'none'} />
                        <span>{post.saved ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          {activeTab === 'StoryForge' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {STORYFORGE_PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className={`rounded-3xl p-6 bg-gradient-to-br ${proj.gradient} border border-white/[0.1] backdrop-blur-xl space-y-5`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-black/40 border border-white/15 text-[10px] font-semibold text-white">
                      {proj.status}
                    </span>
                    <span className="text-sm font-bold text-white">{proj.progress}%</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                    <p className="text-xs text-zinc-300 mt-1">{proj.role}</p>
                  </div>
                  <div className="h-2 rounded-full bg-black/45 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" style={{ width: `${proj.progress}%` }} />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex -space-x-2">
                      {proj.collaborators.map((c) => (
                        <div key={c} className="w-7 h-7 rounded-full bg-zinc-900 border border-white/20 flex items-center justify-center text-[9px] font-bold text-white">
                          {c}
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => notify(`Opening preview for ${proj.title}`)}
                      className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors"
                    >
                      Open Preview
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Reels' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {REELS_DATA.map((r) => (
                <div
                  key={r.id}
                  onClick={() => notify(`Playing reel: ${r.title}`)}
                  className={`group cursor-pointer relative aspect-[9/14] rounded-3xl p-5 bg-gradient-to-br ${r.grad} border border-white/[0.1] flex flex-col justify-between overflow-hidden`}
                >
                  <div className="flex justify-end">
                    <span className="px-2 py-0.5 rounded-full bg-black/50 text-[10px] font-semibold text-white">{r.duration}</span>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white self-center group-hover:scale-110 transition-transform">
                    <PlayIcon className="w-5 h-5 ml-0.5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{r.title}</p>
                    <p className="text-xs text-zinc-300">{r.views} views</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {(activeTab === 'Media' || activeTab === 'Saved') && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { title: 'Obsidian Surface Study', tag: 'UI Tokens', g: 'from-violet-600/40 to-indigo-950' },
                { title: 'Glass Horizon Artwork', tag: 'Open Stem', g: 'from-cyan-600/40 to-slate-950' },
                { title: '35mm Transit Grid', tag: 'Photo Essay', g: 'from-fuchsia-600/35 to-zinc-950' },
                { title: 'Minimal Icon Kit', tag: 'SVG Pack', g: 'from-emerald-600/35 to-slate-950' },
                { title: 'Neon Depth Ramp', tag: 'Color Lab', g: 'from-indigo-600/40 to-violet-950' },
                { title: 'Calm Motion Curves', tag: 'Prototype', g: 'from-amber-600/30 to-zinc-950' },
              ].map((m) => (
                <div
                  key={m.title}
                  onClick={() => notify(`Opened ${m.title}`)}
                  className={`cursor-pointer rounded-3xl aspect-[4/3] p-4 bg-gradient-to-br ${m.g} border border-white/[0.09] hover:border-violet-400/40 flex flex-col justify-end transition-all hover:-translate-y-0.5`}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-white/75">{m.tag}</span>
                  <p className="text-sm font-bold text-white">{m.title}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Achievements' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.title} className="rounded-3xl p-5 bg-white/[0.03] border border-white/[0.09] backdrop-blur-xl flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <AwardIcon className={`w-4 h-4 ${a.color}`} />
                      <h3 className="text-sm font-bold text-white">{a.title}</h3>
                    </div>
                    <p className="text-xs text-zinc-400">{a.desc}</p>
                  </div>
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 40 40">
                      <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.08)" strokeWidth="3.5" fill="none" />
                      <circle
                        cx="20"
                        cy="20"
                        r="16"
                        stroke={a.ring}
                        strokeWidth="3.5"
                        fill="none"
                        strokeDasharray={`${(a.pct / 100) * 100.5} 100.5`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-[10px] font-bold text-white">{a.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Activity' && (
            <div className="rounded-3xl p-6 bg-white/[0.03] border border-white/[0.09] backdrop-blur-xl space-y-5">
              {ACTIVITY_TIMELINE.map((item) => (
                <div key={item.id} className="flex items-start gap-3.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.accent} mt-1.5 shrink-0`} />
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-zinc-400">{item.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Live Edit Profile Modal */}
      {showEditModal && (
        <div
          onClick={() => setShowEditModal(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSaveProfile}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#0b0b13]/95 border border-white/15 backdrop-blur-2xl shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Edit Profile</h2>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="p-1.5 rounded-lg bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 p-[2px] bg-gradient-to-br ${AVATAR_FRAMES[avatar.frame]} ${avatar.shape === 'circle' ? 'rounded-full' : 'rounded-2xl'} shrink-0`}>
                  <AvatarArtwork config={avatar} displayName={displayName} textClass="text-base" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Profile Picture</p>
                  <p className="text-[10px] text-zinc-400">Upload, crop, or style your frame</p>
                </div>
              </div>
              <button
                type="button"
                onClick={openAvatarStudio}
                className="px-3 py-1.5 rounded-xl bg-violet-600/20 hover:bg-violet-600/35 border border-violet-400/30 text-[11px] font-semibold text-violet-200 transition-colors"
              >
                Change Avatar
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Display Name</label>
                  <input
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Handle</label>
                  <input
                    value={draftHandle}
                    onChange={(e) => setDraftHandle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Role / Headline</label>
                <input
                  value={draftRole}
                  onChange={(e) => setDraftRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Bio</label>
                <textarea
                  rows={2}
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Location</label>
                  <input
                    value={draftLocation}
                    onChange={(e) => setDraftLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Active Focus</label>
                  <select
                    value={draftFocus}
                    onChange={(e) => setDraftFocus(e.target.value as FocusMode)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#11111b] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  >
                    <option value="Create">Create</option>
                    <option value="Deep Work">Deep Work</option>
                    <option value="Collab Open">Collab Open</option>
                    <option value="Listening">Listening</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Website</label>
                  <input
                    value={draftWebsite}
                    onChange={(e) => setDraftWebsite(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Banner Theme</label>
                  <select
                    value={draftTheme}
                    onChange={(e) => setDraftTheme(e.target.value as BannerTheme)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#11111b] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  >
                    {(Object.keys(BANNER_THEMES) as BannerTheme[]).map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:brightness-110 shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Interactive Avatar Studio Modal */}
      {showAvatarModal && (
        <div
          onClick={() => setShowAvatarModal(false)}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#0b0b14]/95 border border-white/15 backdrop-blur-2xl shadow-2xl p-6 space-y-5 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white">Avatar Studio</h2>
                <p className="text-[11px] text-zinc-400">Upload a photo, tune framing, and choose your glow ring</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAvatarModal(false)}
                className="p-1.5 rounded-lg bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col items-center gap-4 p-5 rounded-2xl bg-black/40 border border-white/[0.07]">
              <div
                className={`w-36 h-36 p-[3.5px] bg-gradient-to-br ${AVATAR_FRAMES[draftAvatar.frame]} ${
                  draftAvatar.shape === 'circle' ? 'rounded-full' : 'rounded-3xl'
                } shadow-[0_14px_40px_rgba(124,58,237,0.45)] transition-all duration-300`}
              >
                <AvatarArtwork config={draftAvatar} displayName={displayName} textClass="text-5xl" />
              </div>

              <div className="flex items-center gap-2 flex-wrap justify-center">
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarFileChange} className="hidden" />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:brightness-110 transition-all"
                >
                  <UploadIcon className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                </button>
                <div className="inline-flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  {(['squircle', 'circle'] as AvatarShape[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setDraftAvatar((p) => ({ ...p, shape: s }))}
                      className={`px-3 py-1 rounded-lg text-[11px] font-semibold capitalize transition-all ${
                        draftAvatar.shape === s ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {draftAvatar.mode === 'upload' && draftAvatar.imageUrl && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                <label className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-semibold text-zinc-300">
                    <span>Zoom</span>
                    <span>{draftAvatar.zoom.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="2.5"
                    step="0.05"
                    value={draftAvatar.zoom}
                    onChange={(e) => setDraftAvatar((p) => ({ ...p, zoom: Number(e.target.value) }))}
                    className="w-full accent-violet-500"
                  />
                </label>
                <label className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-semibold text-zinc-300">
                    <span>Pan X</span>
                    <span>{draftAvatar.panX}%</span>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="40"
                    step="1"
                    value={draftAvatar.panX}
                    onChange={(e) => setDraftAvatar((p) => ({ ...p, panX: Number(e.target.value) }))}
                    className="w-full accent-violet-500"
                  />
                </label>
                <label className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-semibold text-zinc-300">
                    <span>Pan Y</span>
                    <span>{draftAvatar.panY}%</span>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="40"
                    step="1"
                    value={draftAvatar.panY}
                    onChange={(e) => setDraftAvatar((p) => ({ ...p, panY: Number(e.target.value) }))}
                    className="w-full accent-violet-500"
                  />
                </label>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Quick Presets</p>
              <div className="grid grid-cols-4 gap-3">
                {(
                  [
                    { id: 'monogram', label: 'Monogram' },
                    { id: 'cyber-orb', label: 'Cyber Orb' },
                    { id: 'emerald-wave', label: 'Emerald' },
                    { id: 'prism-core', label: 'Prism Core' },
                  ] as { id: AvatarPresetId; label: string }[]
                ).map((preset) => {
                  const selected = draftAvatar.mode === 'preset' && draftAvatar.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setDraftAvatar((p) => ({ ...p, mode: 'preset', presetId: preset.id }))}
                      className={`p-2 rounded-2xl border flex flex-col items-center gap-1.5 transition-all ${
                        selected ? 'bg-violet-500/20 border-violet-400/50' : 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.07]'
                      }`}
                    >
                      <div className="w-11 h-11 rounded-xl overflow-hidden">
                        <AvatarArtwork
                          config={{ ...draftAvatar, mode: 'preset', presetId: preset.id }}
                          displayName={displayName}
                          textClass="text-lg"
                        />
                      </div>
                      <span className="text-[10px] font-medium text-zinc-200">{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Avatar Frame Ring</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(AVATAR_FRAMES) as AvatarFrame[]).map((frame) => {
                  const active = draftAvatar.frame === frame;
                  return (
                    <button
                      key={frame}
                      type="button"
                      onClick={() => setDraftAvatar((p) => ({ ...p, frame }))}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                        active ? 'bg-violet-600/25 border-violet-400/50 text-white' : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${AVATAR_FRAMES[frame]}`} />
                      <span>{frame}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleResetAvatar}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-300"
              >
                <RotateCcwIcon className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleSaveAvatar}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:brightness-110 shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)]"
              >
                Apply Avatar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl px-4 py-2.5 text-xs font-medium text-white shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_8px_#8B5CF6]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
