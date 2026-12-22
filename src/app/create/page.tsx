'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

// ---------- Inline Crisp SVG Icon Components (Lucide-style) ----------
type IconProps = { className?: string; strokeWidth?: number };

const Icon = ({
  d,
  className = 'w-4 h-4',
  strokeWidth = 1.9,
  children,
}: IconProps & { d?: string; children?: React.ReactNode }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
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
const ChevronLeftIcon = (p: IconProps) => <Icon {...p} d="M15 18l-6-6 6-6" />;
const ChevronRightIcon = (p: IconProps) => <Icon {...p} d="M9 18l6-6-6-6" />;
const ChevronDownIcon = (p: IconProps) => <Icon {...p} d="M6 9l6 6 6-6" />;
const SparklesIcon = (p: IconProps) => (
  <Icon {...p} d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
);
const PinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z" />
  </Icon>
);
const UploadIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </Icon>
);
const MusicIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </Icon>
);
const MapPinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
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
const ShieldIcon = (p: IconProps) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const EyeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);
const XIcon = (p: IconProps) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />;
const PlusIcon = (p: IconProps) => <Icon {...p} d="M12 5v14M5 12h14" />;
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const SlidersIcon = (p: IconProps) => (
  <Icon {...p}>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </Icon>
);
const TrashIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
  </Icon>
);

// ---------- Types & Constants ----------
type PostMode = 'Image' | 'Carousel' | 'Reel' | 'Text';
type AspectRatioKey = '1:1' | '4:5' | '16:9' | '9:16';
type AudienceOption = 'Public' | 'Followers' | 'Close Circle';

interface SlideItem {
  id: string;
  url: string;
  label: string;
  gradient?: string;
}

interface FilterPreset {
  id: string;
  name: string;
  css: string;
}

interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
}

const ASPECT_CLASSES: Record<AspectRatioKey, string> = {
  '1:1': 'aspect-square',
  '4:5': 'aspect-[4/5]',
  '16:9': 'aspect-video',
  '9:16': 'aspect-[9/16] max-h-[540px]',
};

const FILTERS: FilterPreset[] = [
  { id: 'original', name: 'Original', css: 'none' },
  { id: 'obsidian', name: 'Obsidian', css: 'contrast(1.16) brightness(0.92) saturate(0.85)' },
  { id: 'moody', name: 'Moody', css: 'contrast(1.22) brightness(0.85) hue-rotate(-10deg) saturate(1.1)' },
  { id: 'vivid', name: 'Vivid', css: 'contrast(1.12) saturate(1.42) brightness(1.04)' },
  { id: 'noir', name: 'Noir', css: 'grayscale(1) contrast(1.28) brightness(0.94)' },
  { id: 'warm', name: 'Warm', css: 'sepia(0.28) saturate(1.24) brightness(1.02)' },
];

const CURATED_MEDIA: SlideItem[] = [
  {
    id: 'demo-1',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1080&q=80',
    label: 'Abstract Violet Glass',
  },
  {
    id: 'demo-2',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1080&q=80',
    label: 'Dark Tech Macro',
  },
  {
    id: 'demo-3',
    url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1080&q=80',
    label: 'Neon Gradient Wave',
  },
];

const TRENDING_TAGS = ['#VYBE', '#DarkUI', '#Minimalist', '#DesignCraft', '#SlowMedia', '#DigitalWellness'];
const QUICK_EMOJIS = ['✨', '💜', '🔥', '🚀', '🎨', '🧠', '🌙', '⚡'];
const LOCATION_PRESETS = ['Coimbatore, IN', 'Bengaluru, IN', 'Studio Zero', 'Remote Workspace'];
const COLLAB_SUGGESTIONS = ['@aria_ai', '@maya_creative', '@dev_omar', '@sara_audio', '@leo_design'];

const MUSIC_TRACKS: MusicTrack[] = [
  { id: 'none', title: 'No audio', artist: 'Silent visual post', duration: '—' },
  { id: 't1', title: 'Midnight Glass', artist: 'VYBE Soundscapes', duration: '2:14' },
  { id: 't2', title: 'Deep Focus Pulse', artist: 'Aria Synth', duration: '3:08' },
  { id: 't3', title: 'Velvet Horizon', artist: 'SlowWave', duration: '1:56' },
];

const NAV_ITEMS = [
  { id: 'Home', label: 'Home', href: '/home', icon: HomeIcon },
  { id: 'StoryForge', label: 'StoryForge', href: '/storyforge', icon: FilmIcon },
  { id: 'Explore', label: 'Explore', href: '/explore', icon: CompassIcon },
  { id: 'Reels', label: 'Reels', href: '/reels', icon: BookIcon },
  { id: 'Create', label: 'Create', href: '/create', icon: PlusSquareIcon, active: true },
  { id: 'Connect', label: 'Connect', href: '/connect', icon: UsersIcon },
  { id: 'Messages', label: 'Messages', href: '/messages', icon: MessageIcon },
  { id: 'Notifications', label: 'Notifications', href: '/notifications', icon: BellIcon },
  { id: 'Profile', label: 'Profile', href: '/profile', icon: UserIcon },
  { id: 'Settings', label: 'Settings', href: '/settings', icon: SettingsIcon },
];

// ---------- Tactile Switch ----------
function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-5.5 w-10 shrink-0 items-center rounded-full border border-white/10 transition-colors duration-200 ${
        checked ? 'bg-violet-600 shadow-[0_0_14px_rgba(124,58,237,0.65)]' : 'bg-white/[0.08]'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

// ---------- Main Create Post Page ----------
export default function CreatePostPage() {
  const router = useRouter();

  // Hidden Auto-Reveal Sidebar State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const hideTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);

  // Post Composer State
  const [postMode, setPostMode] = useState<PostMode>('Carousel');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioKey>('4:5');
  const [slides, setSlides] = useState<SlideItem[]>([CURATED_MEDIA[0]!]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState<FilterPreset>(FILTERS[0]!);
  const [showAltOverlay, setShowAltOverlay] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Right Pane Details State
  const [audience, setAudience] = useState<AudienceOption>('Public');
  const [caption, setCaption] = useState(
    'Crafting calm, obsidian-glass interfaces that put focus back in the creator’s hands. Designing for clarity over noise.'
  );
  const [hashtags, setHashtags] = useState<string[]>(['#VYBE', '#DarkUI', '#DesignCraft']);
  const [tagInput, setTagInput] = useState('');
  const [location, setLocation] = useState('Coimbatore, IN');
  const [collaborators, setCollaborators] = useState<string[]>(['@maya_creative']);
  const [collabInput, setCollabInput] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<MusicTrack>(MUSIC_TRACKS[1]!);

  // Scheduling, Safety & Advanced
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleDateTime, setScheduleDateTime] = useState('2026-12-22T18:30');
  const [aiDisclosure, setAiDisclosure] = useState(false);
  const [contentWarning, setContentWarning] = useState(false);
  const [altText, setAltText] = useState('Abstract purple and obsidian glass ribbons with soft ambient lighting.');
  const [hideLikes, setHideLikes] = useState(false);
  const [disableComments, setDisableComments] = useState(false);
  const [allowRemixing, setAllowRemixing] = useState(true);
  const [advancedOpen, setAdvancedOpen] = useState(true);

  // UI Feedback State
  const [draftSaved, setDraftSaved] = useState(false);
  const [publishedModalOpen, setPublishedModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notify = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Escape key closes sidebar & modals
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPublishedModalOpen(false);
        if (!sidebarPinned) setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sidebarPinned]);

  // Sidebar Hover Logic
  const scheduleReveal = () => {
    if (hideTimer.current) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    if (sidebarOpen || revealTimer.current) return;
    revealTimer.current = window.setTimeout(() => {
      setSidebarOpen(true);
      revealTimer.current = null;
    }, 75);
  };

  const keepOpen = () => {
    if (revealTimer.current) {
      window.clearTimeout(revealTimer.current);
      revealTimer.current = null;
    }
    if (hideTimer.current) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    setSidebarOpen(true);
  };

  const scheduleHide = () => {
    if (revealTimer.current) {
      window.clearTimeout(revealTimer.current);
      revealTimer.current = null;
    }
    if (sidebarPinned) return;
    hideTimer.current = window.setTimeout(() => setSidebarOpen(false), 240);
  };

  const isSidebarVisible = sidebarOpen || sidebarPinned;
  const activeSlide = (slides[activeSlideIndex] ?? slides[0] ?? CURATED_MEDIA[0])!;

  // Media Upload Handlers
  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const newSlides: SlideItem[] = Array.from(files)
      .filter((f) => f.type.startsWith('image/') || f.type.startsWith('video/'))
      .map((file) => ({
        id: `upload-${Date.now()}-${Math.random()}`,
        url: URL.createObjectURL(file),
        label: file.name,
      }));
    if (newSlides.length === 0) {
      notify('Please upload an image or video file');
      return;
    }
    setSlides((prev) => {
      const next = postMode === 'Carousel' ? [...prev, ...newSlides] : [newSlides[0]!];
      setActiveSlideIndex(next.length - 1);
      return next;
    });
    notify(`Added ${newSlides.length} media item${newSlides.length > 1 ? 's' : ''}`);
  };

  const handleAddDemoSlide = (item: SlideItem) => {
    if (postMode === 'Carousel') {
      setSlides((prev) => {
        const exists = prev.findIndex((s) => s.id === item.id);
        if (exists !== -1) {
          setActiveSlideIndex(exists);
          return prev;
        }
        const next = [...prev, item];
        setActiveSlideIndex(next.length - 1);
        return next;
      });
    } else {
      setSlides([item]);
      setActiveSlideIndex(0);
    }
  };

  const handleRemoveSlide = (index: number) => {
    if (slides.length <= 1) {
      notify('At least one slide is required');
      return;
    }
    setSlides((prev) => prev.filter((_, i) => i !== index));
    setActiveSlideIndex((prev) => (prev >= slides.length - 1 ? Math.max(0, prev - 1) : prev));
  };

  // Hashtag Helpers
  const addHashtag = (raw: string) => {
    const cleaned = raw.trim().replace(/[^a-zA-Z0-9_#]/g, '');
    if (!cleaned) return;
    const formatted = cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
    if (hashtags.some((h) => h.toLowerCase() === formatted.toLowerCase())) return;
    setHashtags((prev) => [...prev, formatted]);
    setTagInput('');
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === ',') {
      e.preventDefault();
      addHashtag(tagInput);
    } else if (e.key === 'Backspace' && !tagInput && hashtags.length > 0) {
      setHashtags((prev) => prev.slice(0, -1));
    }
  };

  // Collaborator Helpers
  const addCollaborator = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;
    const formatted = cleaned.startsWith('@') ? cleaned : `@${cleaned}`;
    if (collaborators.includes(formatted)) return;
    setCollaborators((prev) => [...prev, formatted]);
    setCollabInput('');
  };

  // AI Tone Polish Helpers
  const polishCaption = (tone: 'Clean' | 'Aesthetic' | 'Punchy') => {
    const base = caption.trim() || 'Creating with intention on VYBE.';
    if (tone === 'Clean') {
      setCaption(base.replace(/\s+/g, ' ').replace(/[!]{2,}/g, '.'));
    } else if (tone === 'Aesthetic') {
      setCaption(`Quiet luxury in pixels. ${base.replace(/\.$/, '')} — crafted slowly for mindful feeds.`);
    } else {
      setCaption(`Stop scrolling. Look closer. ${base.replace(/\.$/, '')}. Built to stand out.`);
    }
    notify(`Caption polished (${tone} tone)`);
  };

  const handleSaveDraft = () => {
    setDraftSaved(true);
    notify('Draft saved locally');
    window.setTimeout(() => setDraftSaved(false), 3000);
  };

  const handleSharePost = () => {
    setPublishedModalOpen(true);
    notify(scheduleEnabled ? 'Post scheduled successfully!' : 'Post published to VYBE!');
  };

  const handleCreateAnother = () => {
    setPublishedModalOpen(false);
    setCaption('');
    setHashtags(['#VYBE']);
    setSlides([CURATED_MEDIA[0]!]);
    setActiveSlideIndex(0);
    setSelectedFilter(FILTERS[0]!);
    setScheduleEnabled(false);
    notify('Ready for your next post');
  };

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 overflow-x-hidden selection:bg-violet-500/30"
      style={{
        backgroundColor: '#050508',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <style>{`
        .tabular-nums { font-variant-numeric: tabular-nums; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes handlePulse {
          0%, 100% { opacity: 0.55; box-shadow: 0 0 10px rgba(124, 58, 237, 0.55); }
          50% { opacity: 1; box-shadow: 0 0 22px rgba(139, 92, 246, 0.95); }
        }
        .animate-handle { animation: handlePulse 2.5s ease-in-out infinite; }
        @keyframes waveBar {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
        .wave-bar { animation: waveBar 1.1s ease-in-out infinite; transform-origin: bottom; }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.96) translateY(8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-pop-in { animation: popIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      {/* Ambient Obsidian Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 w-[540px] h-[540px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 right-[-120px] w-[460px] h-[460px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
      </div>

      {/* ============================================================
          1. HIDDEN LEFT-EDGE HOVER TRIGGER & AUTO-REVEAL SIDEBAR
      ============================================================= */}
      <div
        onMouseEnter={scheduleReveal}
        aria-label="Hover left edge to reveal VYBE navigation"
        className="fixed left-0 top-0 h-full w-6 z-40 cursor-e-resize flex items-center"
      >
        <div
          className={`w-1.5 h-24 rounded-r-full transition-all duration-300 ${
            isSidebarVisible ? 'opacity-0 -translate-x-4' : 'animate-handle'
          }`}
          style={{ background: 'linear-gradient(180deg, transparent, #8B5CF6, transparent)' }}
        />
      </div>

      {isSidebarVisible && !sidebarPinned && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[3px]"
        />
      )}

      <aside
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleHide}
        className={`fixed left-0 top-0 h-screen w-[256px] z-50 flex flex-col border-r border-white/[0.09] transition-transform duration-300 ease-out shadow-[24px_0_80px_rgba(0,0,0,0.88)] ${
          isSidebarVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(12,12,20,0.94) 0%, rgba(5,5,9,0.97) 100%)',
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
            onClick={() => {
              setSidebarPinned((p) => {
                const next = !p;
                if (next) setSidebarOpen(true);
                notify(next ? 'Sidebar pinned' : 'Auto-hide enabled');
                return next;
              });
            }}
            title={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar open'}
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
                  if (item.href !== '/create') {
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
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white">
              VO
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">Vybeofficial</p>
              <p className="text-[10px] text-zinc-400 truncate">@vybeofficial</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ============================================================
          2. MAIN WORKSPACE WRAPPER
      ============================================================= */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[256px]' : 'pl-0'}`}>
        {/* Minimal Unified Top Header Bar */}
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#050508]/75 backdrop-blur-2xl">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => router.push('/home')}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors shrink-0"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back to Home</span>
              </button>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold text-white truncate">Create New Post</h1>
                <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${draftSaved ? 'bg-emerald-400' : 'bg-violet-400 animate-pulse'}`} />
                  <span>{draftSaved ? 'Draft saved' : 'Editing single-stretch studio'}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={handleSaveDraft}
                className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-semibold text-zinc-200 transition-all"
              >
                Save Draft
              </button>
              <button
                onClick={handleSharePost}
                className="px-4 sm:px-5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] transition-all"
              >
                {scheduleEnabled ? 'Schedule Post' : 'Share Post'}
              </button>
            </div>
          </div>
        </header>

        {/* ============================================================
            3. SINGLE-STRETCH SPLIT-SCREEN INSTAGRAM-STYLE COMPOSER
        ============================================================= */}
        <main className="flex-1 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 pb-14">
          <div className="rounded-3xl overflow-hidden bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)] grid grid-cols-1 lg:grid-cols-12">
            {/* ---------------- LEFT PANE: Live Media Canvas (~55%) ---------------- */}
            <section className="lg:col-span-7 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/[0.07] flex flex-col gap-4 bg-[#07070C]/60">
              {/* Compact Top Controls: Mode Pill + Aspect Ratio Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="inline-flex p-1 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  {(['Image', 'Carousel', 'Reel', 'Text'] as PostMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        setPostMode(mode);
                        if (mode === 'Reel') setAspectRatio('9:16');
                        if (mode === 'Image' && aspectRatio === '9:16') setAspectRatio('4:5');
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                        postMode === mode
                          ? 'bg-violet-600/30 text-violet-200 border border-violet-400/35 font-semibold'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  {(['1:1', '4:5', '16:9', '9:16'] as AspectRatioKey[]).map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium transition-all ${
                        aspectRatio === ratio
                          ? 'bg-white/[0.12] text-white'
                          : 'text-zinc-500 hover:text-zinc-200'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              {/* Media Stage with Drag & Drop */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  handleFiles(e.dataTransfer.files);
                }}
                className={`relative w-full mx-auto rounded-2xl overflow-hidden border transition-all flex items-center justify-center bg-[#090910] ${
                  ASPECT_CLASSES[aspectRatio]
                } ${dragActive ? 'border-violet-400 ring-2 ring-violet-500/40' : 'border-white/[0.08]'}`}
              >
                {postMode === 'Text' ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-violet-950/80 via-[#0d0d18] to-indigo-950/80">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-violet-300 mb-3 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/25">
                      Text Post Card
                    </span>
                    <p className="text-lg sm:text-2xl font-bold text-white leading-snug max-w-md">
                      {caption || 'Start typing your thoughts in the right pane to preview your card live…'}
                    </p>
                  </div>
                ) : (
                  <>
                    <img
                      src={activeSlide.url}
                      alt={altText || activeSlide.label}
                      className="w-full h-full object-cover transition-all duration-300"
                      style={{ filter: selectedFilter.css }}
                    />

                    {/* Subtle Overlay Actions */}
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <button
                        onClick={() => setShowAltOverlay((v) => !v)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium backdrop-blur-md border transition-all flex items-center gap-1.5 ${
                          showAltOverlay
                            ? 'bg-violet-600/80 border-violet-400/50 text-white'
                            : 'bg-black/55 border-white/15 text-zinc-200 hover:bg-black/75'
                        }`}
                      >
                        <EyeIcon className="w-3.5 h-3.5" />
                        <span>ALT</span>
                      </button>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium backdrop-blur-md bg-black/55 hover:bg-black/75 border border-white/15 text-zinc-200 flex items-center gap-1.5"
                      >
                        <UploadIcon className="w-3.5 h-3.5" />
                        <span>Replace</span>
                      </button>
                    </div>

                    {/* Alt Text Overlay Preview */}
                    {showAltOverlay && (
                      <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 text-xs text-zinc-200">
                        <span className="font-semibold text-violet-300 mr-1.5">Alt Text:</span>
                        {altText || 'No alt text added yet.'}
                      </div>
                    )}

                    {/* Carousel Prev / Next Arrows */}
                    {postMode === 'Carousel' && slides.length > 1 && (
                      <>
                        <button
                          onClick={() => setActiveSlideIndex((i) => (i > 0 ? i - 1 : slides.length - 1))}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white"
                        >
                          <ChevronLeftIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setActiveSlideIndex((i) => (i < slides.length - 1 ? i + 1 : 0))}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white"
                        >
                          <ChevronRightIcon className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md">
                          {slides.map((_, idx) => (
                            <span
                              key={idx}
                              className={`h-1.5 rounded-full transition-all ${
                                idx === activeSlideIndex ? 'w-4 bg-violet-400' : 'w-1.5 bg-white/40'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple={postMode === 'Carousel'}
                  onChange={(e) => handleFiles(e.target.files)}
                  className="hidden"
                />
              </div>

              {/* Carousel Slide Strip + Quick Curated Picker */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {slides.map((s, idx) => (
                    <div key={s.id} className="relative group shrink-0">
                      <button
                        onClick={() => setActiveSlideIndex(idx)}
                        className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                          idx === activeSlideIndex
                            ? 'border-violet-500 shadow-[0_0_12px_rgba(124,58,237,0.5)]'
                            : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={s.url} alt={s.label} className="w-full h-full object-cover" />
                      </button>
                      {slides.length > 1 && (
                        <button
                          onClick={() => handleRemoveSlide(idx)}
                          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove slide"
                        >
                          <TrashIcon className="w-2.5 h-2.5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-12 h-12 rounded-xl border border-dashed border-white/20 hover:border-violet-400/60 bg-white/[0.02] hover:bg-violet-500/10 flex items-center justify-center text-zinc-400 hover:text-violet-300 transition-all shrink-0"
                    title="Upload media"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>

                {/* Curated Demo Photos Quick Pick */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-zinc-500 mr-1 hidden sm:inline">Quick pick:</span>
                  {CURATED_MEDIA.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleAddDemoSlide(item)}
                      className="w-8 h-8 rounded-lg overflow-hidden border border-white/15 hover:border-violet-400 transition-all"
                      title={item.label}
                    >
                      <img src={item.url} alt={item.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Live CSS Filter Bar */}
              {postMode !== 'Text' && (
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 mb-2">
                    <SlidersIcon className="w-3.5 h-3.5 text-violet-400" />
                    <span>Filters</span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {FILTERS.map((f) => {
                      const active = selectedFilter.id === f.id;
                      return (
                        <button
                          key={f.id}
                          onClick={() => setSelectedFilter(f)}
                          className={`flex flex-col items-center gap-1.5 p-1.5 rounded-xl border transition-all ${
                            active
                              ? 'bg-violet-500/15 border-violet-400/50 text-white'
                              : 'bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:text-white hover:border-white/15'
                          }`}
                        >
                          <div className="w-full aspect-square rounded-lg overflow-hidden">
                            <img
                              src={activeSlide.url}
                              alt={f.name}
                              className="w-full h-full object-cover"
                              style={{ filter: f.css }}
                            />
                          </div>
                          <span className="text-[10px] font-medium">{f.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            {/* ---------------- RIGHT PANE: All Post Details (~45%) ---------------- */}
            <section className="lg:col-span-5 flex flex-col lg:max-h-[780px] overflow-y-auto divide-y divide-white/[0.07]">
              {/* Creator Header + Audience Pill */}
              <div className="p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white ring-2 ring-violet-400/30 shrink-0">
                    VO
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">Vybeofficial</p>
                    <p className="text-xs text-zinc-400 truncate">@vybeofficial</p>
                  </div>
                </div>

                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value as AudienceOption)}
                  className="bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-semibold rounded-full px-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="Public" className="bg-[#12121A] text-white">Public</option>
                  <option value="Followers" className="bg-[#12121A] text-white">Followers</option>
                  <option value="Close Circle" className="bg-[#12121A] text-white">Close Circle</option>
                </select>
              </div>

              {/* Caption Editor + Emoji Bar + AI Polish */}
              <div className="p-5 space-y-3">
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value.slice(0, 2200))}
                  rows={4}
                  placeholder="Write a thoughtful caption…"
                  className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 resize-none focus:outline-none leading-relaxed"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1">
                    {QUICK_EMOJIS.map((em) => (
                      <button
                        key={em}
                        onClick={() => setCaption((c) => `${c}${em}`)}
                        className="w-7 h-7 rounded-lg hover:bg-white/[0.08] text-sm transition-colors"
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 tabular-nums">
                    {caption.length} / 2,200
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-zinc-500 inline-flex items-center gap-1 mr-1">
                    <SparklesIcon className="w-3 h-3 text-violet-400" /> AI Polish:
                  </span>
                  {(['Clean', 'Aesthetic', 'Punchy'] as const).map((tone) => (
                    <button
                      key={tone}
                      onClick={() => polishCaption(tone)}
                      className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-violet-500/20 border border-white/[0.08] hover:border-violet-400/35 text-[11px] font-medium text-zinc-300 hover:text-violet-200 transition-all"
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hashtags Input & Smart Suggestions */}
              <div className="p-5 space-y-3">
                <label className="text-xs font-semibold text-zinc-200">Hashtags</label>
                <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  {hashtags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-xs font-medium text-violet-200"
                    >
                      {tag}
                      <button
                        onClick={() => setHashtags((prev) => prev.filter((t) => t !== tag))}
                        className="hover:text-white"
                      >
                        <XIcon className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    placeholder="Type tag & press Enter…"
                    className="flex-1 min-w-[120px] bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none px-1.5 py-1"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TRENDING_TAGS.filter((t) => !hashtags.includes(t)).map((tag) => (
                    <button
                      key={tag}
                      onClick={() => addHashtag(tag)}
                      className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] text-[11px] text-zinc-400 hover:text-zinc-100 transition-colors"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Input */}
              <div className="p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                  <MapPinIcon className="w-3.5 h-3.5 text-violet-400" />
                  <span>Location</span>
                </div>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Add location…"
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
                />
                <div className="flex flex-wrap gap-1.5">
                  {LOCATION_PRESETS.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setLocation(loc)}
                      className="px-2 py-0.5 rounded-md bg-white/[0.03] hover:bg-white/[0.08] text-[11px] text-zinc-400 hover:text-white transition-colors"
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Collaborators / Tag People */}
              <div className="p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                  <UsersIcon className="w-3.5 h-3.5 text-violet-400" />
                  <span>Tag Collaborators</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {collaborators.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-zinc-200"
                    >
                      {c}
                      <button onClick={() => setCollaborators((prev) => prev.filter((x) => x !== c))}>
                        <XIcon className="w-3 h-3 text-zinc-400 hover:text-white" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={collabInput}
                    onChange={(e) => setCollabInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addCollaborator(collabInput)}
                    placeholder="Add @handle…"
                    className="flex-1 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                  <button
                    onClick={() => addCollaborator(collabInput)}
                    className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-white"
                  >
                    Tag
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {COLLAB_SUGGESTIONS.filter((c) => !collaborators.includes(c)).map((c) => (
                    <button
                      key={c}
                      onClick={() => addCollaborator(c)}
                      className="text-[11px] text-zinc-400 hover:text-violet-300"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Music / Audio Track Selector with Animated Mini Waveform */}
              <div className="p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                    <MusicIcon className="w-3.5 h-3.5 text-violet-400" />
                    <span>Audio Track</span>
                  </div>
                  {selectedTrack.id !== 'none' && (
                    <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                      <span className="w-0.5 h-3 bg-violet-400 rounded-full wave-bar" style={{ animationDelay: '0ms' }} />
                      <span className="w-0.5 h-3 bg-violet-300 rounded-full wave-bar" style={{ animationDelay: '180ms' }} />
                      <span className="w-0.5 h-3 bg-indigo-400 rounded-full wave-bar" style={{ animationDelay: '320ms' }} />
                      <span className="w-0.5 h-3 bg-violet-400 rounded-full wave-bar" style={{ animationDelay: '120ms' }} />
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {MUSIC_TRACKS.map((track) => {
                    const active = selectedTrack.id === track.id;
                    return (
                      <button
                        key={track.id}
                        onClick={() => setSelectedTrack(track)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl border text-left transition-all ${
                          active
                            ? 'bg-violet-500/15 border-violet-400/40 text-white'
                            : 'bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:text-white'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold">{track.title}</p>
                          <p className="text-[10px] text-zinc-400">{track.artist}</p>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500">{track.duration}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Schedule Post + Content Warnings + Alt Text */}
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                    <CalendarIcon className="w-3.5 h-3.5 text-violet-400" />
                    <span>Schedule Post</span>
                  </div>
                  <Switch checked={scheduleEnabled} onChange={() => setScheduleEnabled((v) => !v)} label="Schedule post" />
                </div>
                {scheduleEnabled && (
                  <input
                    type="datetime-local"
                    value={scheduleDateTime}
                    onChange={(e) => setScheduleDateTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white focus:outline-none focus:border-violet-400/50"
                  />
                )}

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
                    <ShieldIcon className="w-3.5 h-3.5 text-violet-400" />
                    <span>AI-Generated disclosure</span>
                  </div>
                  <Switch checked={aiDisclosure} onChange={() => setAiDisclosure((v) => !v)} label="AI disclosure" />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-zinc-200">Sensitive content warning</span>
                  <Switch checked={contentWarning} onChange={() => setContentWarning((v) => !v)} label="Content warning" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-200">Accessibility (Alt Text)</label>
                  <input
                    type="text"
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    placeholder="Describe this visual for screen readers…"
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Advanced Toggles */}
              <div className="p-5">
                <button
                  onClick={() => setAdvancedOpen((v) => !v)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-zinc-200"
                >
                  <span>Advanced Settings</span>
                  <ChevronDownIcon className={`w-4 h-4 text-zinc-400 transition-transform ${advancedOpen ? 'rotate-180' : ''}`} />
                </button>
                {advancedOpen && (
                  <div className="mt-3.5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-zinc-300">
                      <span>Hide like counts</span>
                      <Switch checked={hideLikes} onChange={() => setHideLikes((v) => !v)} label="Hide likes" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-zinc-300">
                      <span>Turn off commenting</span>
                      <Switch checked={disableComments} onChange={() => setDisableComments((v) => !v)} label="Disable comments" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-zinc-300">
                      <span>Allow StoryForge remixing</span>
                      <Switch checked={allowRemixing} onChange={() => setAllowRemixing((v) => !v)} label="Allow remixing" />
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* ============================================================
          4. CELEBRATORY PUBLISHED POST PREVIEW MODAL
      ============================================================= */}
      {publishedModalOpen && (
        <div
          onClick={() => setPublishedModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl overflow-hidden bg-[#0e0e16] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)] animate-pop-in"
          >
            <div className="p-4 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckIcon className="w-3 h-3" />
                </span>
                <span>{scheduleEnabled ? 'Post Scheduled!' : 'Published to VYBE!'}</span>
              </div>
              <button onClick={() => setPublishedModalOpen(false)} className="text-zinc-400 hover:text-white">
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                  VO
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Vybeofficial <span className="text-zinc-400 font-normal">· {audience}</span>
                  </p>
                  <p className="text-[10px] text-zinc-400">{location || 'Global'}</p>
                </div>
              </div>

              {postMode !== 'Text' && (
                <div className="relative rounded-2xl overflow-hidden mb-3 aspect-square bg-[#090910]">
                  <img
                    src={activeSlide.url}
                    alt={altText}
                    className="w-full h-full object-cover"
                    style={{ filter: selectedFilter.css }}
                  />
                  {selectedTrack.id !== 'none' && (
                    <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-medium text-white border border-white/15">
                      <MusicIcon className="w-3 h-3 text-violet-400" />
                      {selectedTrack.title}
                    </span>
                  )}
                </div>
              )}

              <p className="text-xs text-zinc-200 leading-relaxed mb-2">{caption}</p>
              <p className="text-xs text-violet-300 font-medium">{hashtags.join(' ')}</p>
            </div>

            <div className="p-4 pt-2 flex items-center gap-2.5">
              <button
                onClick={handleCreateAnother}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:brightness-110"
              >
                Create Another Post
              </button>
              <button
                onClick={() => setPublishedModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-zinc-200 hover:bg-white/[0.1]"
              >
                Close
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
