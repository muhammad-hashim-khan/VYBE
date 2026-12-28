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

// Custom VYBE 4-Point Star / Spark-Prism Like Icon
const StarPrismIcon = ({
  className = 'w-5 h-5',
  filled = false,
  idSuffix = 'rail',
}: {
  className?: string;
  filled?: boolean;
  idSuffix?: string;
}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id={`vybePrismGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c4b5fd" />
        <stop offset="50%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <path
      d="M12 2.2C12.7 7.6 16.4 11.3 21.8 12C16.4 12.7 12.7 16.4 12 21.8C11.3 16.4 7.6 12.7 2.2 12C7.6 11.3 11.3 7.6 12 2.2Z"
      fill={filled ? `url(#vybePrismGrad-${idSuffix})` : 'none'}
      stroke={filled ? `url(#vybePrismGrad-${idSuffix})` : 'currentColor'}
      strokeWidth={filled ? 1.2 : 1.75}
      strokeLinejoin="round"
    />
    {filled && <circle cx="12" cy="12" r="2.2" fill="#ffffff" fillOpacity="0.9" />}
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
const ChevronUpIcon = (p: IconProps) => <Icon {...p} d="M18 15l-6-6-6 6" />;
const ChevronDownIcon = (p: IconProps) => <Icon {...p} d="M6 9l6 6 6-6" />;
const PinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z" />
  </Icon>
);
const BookmarkIcon = ({ className = 'w-5 h-5', filled = false }: { className?: string; filled?: boolean }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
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
const MoreHorizontalIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </Icon>
);
const VolumeOnIcon = (p: IconProps) => (
  <Icon {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </Icon>
);
const VolumeOffIcon = (p: IconProps) => (
  <Icon {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </Icon>
);
const MusicIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </Icon>
);
const PlayIcon = (p: IconProps) => (
  <Icon {...p} fill="currentColor">
    <polygon points="6 4 20 12 6 20 6 4" />
  </Icon>
);
const SendIcon = (p: IconProps) => (
  <Icon {...p}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </Icon>
);
const XIcon = (p: IconProps) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />;
const CopyIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Icon>
);
const SparklesIcon = (p: IconProps) => (
  <Icon {...p} d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
);
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const FlagIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </Icon>
);
const EyeOffIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </Icon>
);

// ---------- Types & Seed Data ----------
interface CommentReply {
  id: string;
  author: string;
  handle: string;
  initials: string;
  gradient: string;
  text: string;
  time: string;
  likes: number;
  liked: boolean;
}

interface CommentItem {
  id: string;
  author: string;
  handle: string;
  initials: string;
  gradient: string;
  text: string;
  time: string;
  likes: number;
  liked: boolean;
  replies: CommentReply[];
}

interface Reel {
  id: string;
  title: string;
  duration: string;
  durationSec: number;
  badge: string;
  creator: string;
  handle: string;
  initials: string;
  avatarGradient: string;
  caption: string;
  audio: string;
  likes: number;
  liked: boolean;
  saved: boolean;
  following: boolean;
  bgStyle: React.CSSProperties;
  accentGlow: string;
  comments: CommentItem[];
}

const INITIAL_REELS: Reel[] = [
  {
    id: 'r1',
    title: 'Urban Gardens — 0:58',
    duration: '0:58',
    durationSec: 58,
    badge: 'Original Creator • Collab Enabled',
    creator: 'Maya Lin',
    handle: '@maya_lin',
    initials: 'ML',
    avatarGradient: 'from-violet-500 to-fuchsia-600',
    caption:
      'Wrapped a 60-second short on urban community gardens. Enabled consent-based duet requests so local growers can add their own perspective.',
    audio: 'Original Audio — Maya Lin',
    likes: 142,
    liked: false,
    saved: false,
    following: false,
    bgStyle: {
      background:
        'radial-gradient(ellipse 90% 70% at 15% 15%, rgba(124, 58, 237, 0.55) 0%, transparent 55%), radial-gradient(ellipse 80% 75% at 85% 85%, rgba(30, 58, 138, 0.55) 0%, transparent 60%), linear-gradient(160deg, #160c29 0%, #090814 55%, #060918 100%)',
    },
    accentGlow: 'rgba(139, 92, 246, 0.55)',
    comments: [
      {
        id: 'c1',
        author: 'Omar K.',
        handle: '@dev_omar',
        initials: 'OK',
        gradient: 'from-cyan-500 to-indigo-600',
        text: 'The color grading on those rooftop planters is unreal! Love how clean this cut feels.',
        time: '12m',
        likes: 18,
        liked: false,
        replies: [
          {
            id: 'rep1',
            author: 'Maya Lin',
            handle: '@maya_lin',
            initials: 'ML',
            gradient: 'from-violet-500 to-fuchsia-600',
            text: 'Thank you Omar! Shot right at blue hour with minimal lut tweaking.',
            time: '8m',
            likes: 6,
            liked: true,
          },
        ],
      },
      {
        id: 'c2',
        author: 'Sara V.',
        handle: '@sara_v',
        initials: 'SV',
        gradient: 'from-emerald-500 to-teal-600',
        text: 'Just sent a duet request with footage from our neighborhood greenhouse 🌱',
        time: '24m',
        likes: 9,
        liked: false,
        replies: [],
      },
    ],
  },
  {
    id: 'r2',
    title: 'Neon Soundscapes — 0:42',
    duration: '0:42',
    durationSec: 42,
    badge: 'Spatial Audio • CC-BY 4.0',
    creator: 'Omar K.',
    handle: '@dev_omar',
    initials: 'OK',
    avatarGradient: 'from-cyan-500 to-indigo-600',
    caption:
      'Layering analog synth arpeggios with rain recordings from downtown. Free stem pack linked in my StoryForge profile for anyone who wants to remix.',
    audio: 'Rain & Synth Loop — Omar K.',
    likes: 289,
    liked: true,
    saved: true,
    following: true,
    bgStyle: {
      background:
        'radial-gradient(ellipse 85% 65% at 80% 20%, rgba(56, 189, 248, 0.42) 0%, transparent 55%), radial-gradient(ellipse 85% 75% at 20% 80%, rgba(99, 102, 241, 0.5) 0%, transparent 60%), linear-gradient(155deg, #071525 0%, #090b1a 55%, #0c0618 100%)',
    },
    accentGlow: 'rgba(56, 189, 248, 0.5)',
    comments: [
      {
        id: 'c3',
        author: 'Vybeofficial',
        handle: '@vybeofficial',
        initials: 'V',
        gradient: 'from-indigo-500 to-violet-600',
        text: 'That sub-bass drop with the rain texture is pure obsidian vibes.',
        time: '1h',
        likes: 34,
        liked: true,
        replies: [],
      },
    ],
  },
  {
    id: 'r3',
    title: 'Zero-Trust Design — 1:05',
    duration: '1:05',
    durationSec: 65,
    badge: 'Original Creator • Collab Enabled',
    creator: 'Sara V.',
    handle: '@sara_v',
    initials: 'SV',
    avatarGradient: 'from-emerald-500 to-teal-600',
    caption:
      'Why consent-first UI patterns matter more than ever. Breaking down how we designed transparent attribution cards without cluttering the screen.',
    audio: 'Ambient Focus — Sara V.',
    likes: 416,
    liked: false,
    saved: false,
    following: false,
    bgStyle: {
      background:
        'radial-gradient(ellipse 80% 70% at 25% 25%, rgba(16, 185, 129, 0.35) 0%, transparent 55%), radial-gradient(ellipse 85% 75% at 80% 75%, rgba(124, 58, 237, 0.45) 0%, transparent 60%), linear-gradient(150deg, #071916 0%, #080b14 55%, #120920 100%)',
    },
    accentGlow: 'rgba(16, 185, 129, 0.45)',
    comments: [
      {
        id: 'c4',
        author: 'Maya Lin',
        handle: '@maya_lin',
        initials: 'ML',
        gradient: 'from-violet-500 to-fuchsia-600',
        text: 'Every product team needs to watch this 65 seconds.',
        time: '3h',
        likes: 21,
        liked: false,
        replies: [],
      },
    ],
  },
];

const NAV_ITEMS = [
  { id: 'Home', label: 'Home', href: '/home', icon: HomeIcon },
  { id: 'StoryForge', label: 'StoryForge', href: '/storyforge', icon: FilmIcon },
  { id: 'Explore', label: 'Explore', href: '/explore', icon: CompassIcon },
  { id: 'Reels', label: 'Reels', href: '/reels', icon: BookIcon, active: true },
  { id: 'Create', label: 'Create', href: '/create', icon: PlusSquareIcon },
  { id: 'Connect', label: 'Connect', href: '/connect', icon: UsersIcon },
  { id: 'Messages', label: 'Messages', href: '/messages', icon: MessageIcon },
  { id: 'Notifications', label: 'Notifications', href: '/notifications', icon: BellIcon },
  { id: 'Profile', label: 'Profile', href: '/profile', icon: UserIcon },
  { id: 'Settings', label: 'Settings', href: '/settings', icon: SettingsIcon },
];

const DM_CONTACTS = [
  { id: 'omar', name: 'Omar K.', handle: '@dev_omar', initials: 'OK', gradient: 'from-cyan-500 to-indigo-600' },
  { id: 'ethical', name: 'Ethical Creators', handle: 'Group · 4.2K', initials: 'EC', gradient: 'from-emerald-500 to-teal-600' },
  { id: 'vybe', name: 'vybe', handle: '@vybeofficial', initials: 'V', gradient: 'from-indigo-500 to-violet-600' },
];

const QUICK_EMOJIS = ['🔥', '✨', '💜', '👏', '🎬', '🙌'];
const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export default function ReelsPage() {
  const router = useRouter();
  const [reels, setReels] = useState<Reel[]>(INITIAL_REELS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.5 | 2>(1);
  const [captionExpanded, setCaptionExpanded] = useState(false);

  // Like Video Animation Burst State
  const [burstKey, setBurstKey] = useState(0);
  const [showBurst, setShowBurst] = useState(false);
  const [likePop, setLikePop] = useState(false);
  const clickTimeoutRef = useRef<number | null>(null);
  const burstTimeoutRef = useRef<number | null>(null);

  // Drawers & Modals
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showCollabModal, setShowCollabModal] = useState(false);

  // Comment & Nested Reply State
  const [commentText, setCommentText] = useState('');
  const [replyingTo, setReplyingTo] = useState<{ commentId: string; handle: string } | null>(null);
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({ c1: true });
  const commentInputRef = useRef<HTMLInputElement>(null);

  // Sidebar State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const hideTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);

  // Toast State
  const [toast, setToast] = useState<string | null>(null);
  const notify = useCallback((msg: string) => setToast(msg), []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const currentReel = reels[activeIndex] ?? reels[0]!;

  // Progress Bar Simulation
  useEffect(() => {
    setProgress(0);
    setCaptionExpanded(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = 100;
    const step = (100 / (currentReel.durationSec * 1000)) * intervalMs * playbackSpeed;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev + step >= 100 ? 0 : prev + step));
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentReel.durationSec, playbackSpeed]);

  // Keyboard Navigation (Up / Down arrows)
  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : reels.length - 1));
  }, [reels.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev < reels.length - 1 ? prev + 1 : 0));
  }, [reels.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext]);

  // Trigger dramatic Star-Prism video burst animation
  const triggerVideoBurst = useCallback(() => {
    if (burstTimeoutRef.current) window.clearTimeout(burstTimeoutRef.current);
    setBurstKey((k) => k + 1);
    setShowBurst(true);
    setLikePop(true);
    window.setTimeout(() => setLikePop(false), 380);
    burstTimeoutRef.current = window.setTimeout(() => {
      setShowBurst(false);
    }, 950);
  }, []);

  const handleToggleLike = (forceLike = false) => {
    setReels((prev) =>
      prev.map((r, i) => {
        if (i !== activeIndex) return r;
        const willLike = forceLike ? true : !r.liked;
        if (willLike && !r.liked) {
          triggerVideoBurst();
          return { ...r, liked: true, likes: r.likes + 1 };
        }
        if (forceLike && r.liked) {
          triggerVideoBurst();
          return r;
        }
        return { ...r, liked: false, likes: Math.max(0, r.likes - 1) };
      })
    );
  };

  // Distinguish single click (play/pause) vs double click (like burst)
  const handleStageClick = () => {
    if (clickTimeoutRef.current) {
      window.clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
      handleToggleLike(true);
    } else {
      clickTimeoutRef.current = window.setTimeout(() => {
        setIsPlaying((p) => !p);
        clickTimeoutRef.current = null;
      }, 220);
    }
  };

  const handleToggleSave = () => {
    setReels((prev) =>
      prev.map((r, i) => {
        if (i !== activeIndex) return r;
        const nextSaved = !r.saved;
        notify(nextSaved ? 'Saved to collection' : 'Removed from saved');
        return { ...r, saved: nextSaved };
      })
    );
  };

  const handleToggleFollow = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReels((prev) =>
      prev.map((r, i) => {
        if (i !== activeIndex) return r;
        const nextFollow = !r.following;
        notify(nextFollow ? `Following ${r.creator}` : `Unfollowed ${r.creator}`);
        return { ...r, following: nextFollow };
      })
    );
  };

  // Comment & Reply Handlers
  const handleToggleCommentLike = (commentId: string) => {
    setReels((prev) =>
      prev.map((r, i) => {
        if (i !== activeIndex) return r;
        return {
          ...r,
          comments: r.comments.map((c) =>
            c.id === commentId
              ? { ...c, liked: !c.liked, likes: c.liked ? Math.max(0, c.likes - 1) : c.likes + 1 }
              : c
          ),
        };
      })
    );
  };

  const handleToggleReplyLike = (commentId: string, replyId: string) => {
    setReels((prev) =>
      prev.map((r, i) => {
        if (i !== activeIndex) return r;
        return {
          ...r,
          comments: r.comments.map((c) =>
            c.id === commentId
              ? {
                  ...c,
                  replies: c.replies.map((rep) =>
                    rep.id === replyId
                      ? { ...rep, liked: !rep.liked, likes: rep.liked ? Math.max(0, rep.likes - 1) : rep.likes + 1 }
                      : rep
                  ),
                }
              : c
          ),
        };
      })
    );
  };

  const handleStartReply = (commentId: string, handle: string) => {
    setReplyingTo({ commentId, handle });
    setShowComments(true);
    setTimeout(() => commentInputRef.current?.focus(), 60);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;

    if (replyingTo) {
      const newReply: CommentReply = {
        id: `rep-${Date.now()}`,
        author: 'Vybeofficial',
        handle: '@vybeofficial',
        initials: 'V',
        gradient: 'from-violet-600 to-indigo-600',
        text,
        time: 'Just now',
        likes: 0,
        liked: false,
      };
      setReels((prev) =>
        prev.map((r, i) => {
          if (i !== activeIndex) return r;
          return {
            ...r,
            comments: r.comments.map((c) =>
              c.id === replyingTo.commentId ? { ...c, replies: [...c.replies, newReply] } : c
            ),
          };
        })
      );
      setExpandedReplies((prev) => ({ ...prev, [replyingTo.commentId]: true }));
      setReplyingTo(null);
      notify('Reply posted');
    } else {
      const newComment: CommentItem = {
        id: `c-${Date.now()}`,
        author: 'Vybeofficial',
        handle: '@vybeofficial',
        initials: 'V',
        gradient: 'from-violet-600 to-indigo-600',
        text,
        time: 'Just now',
        likes: 0,
        liked: false,
        replies: [],
      };
      setReels((prev) =>
        prev.map((r, i) => (i === activeIndex ? { ...r, comments: [newComment, ...r.comments] } : r))
      );
      notify('Comment added');
    }
    setCommentText('');
  };

  // Sidebar hover logic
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

  const totalCommentsCount = currentReel.comments.reduce((acc, c) => acc + 1 + c.replies.length, 0);

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 overflow-x-hidden selection:bg-violet-500/30 flex flex-col"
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

        @keyframes ambientDrift {
          0%, 100% { transform: scale(1) translate(0%, 0%); }
          50% { transform: scale(1.07) translate(-2%, 2%); }
        }
        .animate-reel-bg { animation: ambientDrift 14s ease-in-out infinite; }

        @keyframes prismBurstMain {
          0% { transform: scale(0.2) rotate(-25deg); opacity: 0; filter: drop-shadow(0 0 0 rgba(167,139,250,0)); }
          25% { transform: scale(1.22) rotate(8deg); opacity: 1; filter: drop-shadow(0 0 38px rgba(167,139,250,0.95)); }
          48% { transform: scale(0.95) rotate(-3deg); opacity: 1; filter: drop-shadow(0 0 26px rgba(236,72,153,0.8)); }
          75% { transform: scale(1.08) rotate(2deg); opacity: 0.95; }
          100% { transform: scale(1.45) rotate(16deg); opacity: 0; filter: drop-shadow(0 0 60px rgba(139,92,246,0)); }
        }
        .animate-prism-burst { animation: prismBurstMain 0.92s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        @keyframes shockwaveRing {
          0% { transform: scale(0.25); opacity: 0.95; border-width: 4px; }
          100% { transform: scale(2.8); opacity: 0; border-width: 1px; }
        }
        .animate-shockwave { animation: shockwaveRing 0.78s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        @keyframes sparkFly {
          0% { transform: rotate(var(--ang)) translateY(0px) scale(1); opacity: 1; }
          100% { transform: rotate(var(--ang)) translateY(-88px) scale(0.15); opacity: 0; }
        }
        .animate-spark { animation: sparkFly 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        @keyframes popBounce {
          0% { transform: scale(1); }
          35% { transform: scale(1.42) rotate(-8deg); }
          70% { transform: scale(0.92) rotate(4deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        .animate-like-pop { animation: popBounce 0.38s cubic-bezier(0.22, 1, 0.36, 1); }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spinSlow 6s linear infinite; }

        @keyframes slideInRight {
          from { transform: translateX(24px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-drawer-in { animation: slideInRight 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      `}</style>

      {/* Ambient Obsidian Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 w-[540px] h-[540px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-120px] right-[-80px] w-[480px] h-[480px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
        />
      </div>

      {/* Left-Edge Auto-Reveal Sidebar */}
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
              <p className="text-[10px] uppercase tracking-[0.14em] text-violet-300/80 -mt-0.5">Reels</p>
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
                  if (item.href !== '/reels') {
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

      {/* Main Content */}
      <div className={`relative z-10 flex-1 flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[252px]' : 'pl-0'}`}>
        {/* Top Minimal Header */}
        <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#050508]/75 backdrop-blur-2xl">
          <div className="mx-auto max-w-[960px] px-4 sm:px-6 h-14 flex items-center justify-between">
            <button
              onClick={() => router.push('/home')}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Back to Feed</span>
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-violet-300">
              <span>VYBE Reels</span>
              <span className="px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-[11px] text-violet-200">
                {activeIndex + 1}/{reels.length}
              </span>
            </div>
          </div>
        </header>

        {/* Stage + Optional Comments Drawer */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 gap-5">
          <div className="w-full max-w-[880px] flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-5">
            {/* Vertical 9:16 Reel Video Stage */}
            <div
              onClick={handleStageClick}
              className="relative w-full max-w-[400px] h-[640px] sm:h-[680px] rounded-[28px] overflow-hidden border border-white/[0.11] shadow-[0_32px_100px_-24px_rgba(0,0,0,0.95)] select-none cursor-pointer group shrink-0"
              style={{ backgroundColor: '#07070d' }}
            >
              {/* Animated Ambient Video Simulation Layer */}
              <div
                className={`absolute inset-[-10%] ${isPlaying ? 'animate-reel-bg' : ''}`}
                style={currentReel.bgStyle}
              />

              {/* Subtle Vignette for Readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80 pointer-events-none" />

              {/* Center Reel Title */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
                <p className="text-base sm:text-lg font-semibold tracking-tight text-white/95 drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]">
                  {currentReel.title}
                </p>
                {!isPlaying && (
                  <div className="mt-4 w-14 h-14 rounded-full bg-black/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-2xl">
                    <PlayIcon className="w-6 h-6 ml-0.5" />
                  </div>
                )}
              </div>

              {/* DRAMATIC CENTER-SCREEN STAR-PRISM LIKE BURST ANIMATION */}
              {showBurst && (
                <div
                  key={burstKey}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
                >
                  <div
                    className="absolute w-28 h-28 rounded-full border-violet-400/90 animate-shockwave"
                    style={{ boxShadow: `0 0 36px ${currentReel.accentGlow}` }}
                  />
                  {SPARK_ANGLES.map((angle) => (
                    <span
                      key={angle}
                      className="absolute w-2 h-2 rounded-full bg-gradient-to-br from-violet-300 to-fuchsia-400 animate-spark"
                      style={{ '--ang': `${angle}deg` } as React.CSSProperties}
                    />
                  ))}
                  <div className="animate-prism-burst">
                    <StarPrismIcon className="w-28 h-28" filled idSuffix={`burst-${burstKey}`} />
                  </div>
                </div>
              )}

              {/* Top Overlay Inside Reel */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-20"
              >
                <button
                  onClick={() => setShowCollabModal(true)}
                  className="px-3.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 border border-white/15 backdrop-blur-md text-[11px] font-medium text-zinc-100 transition-colors"
                >
                  {currentReel.badge}
                </button>
                <button
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 border border-white/15 backdrop-blur-md flex items-center justify-center text-white transition-colors"
                >
                  {isMuted ? <VolumeOffIcon className="w-4 h-4" /> : <VolumeOnIcon className="w-4 h-4" />}
                </button>
              </div>

              {/* Right-Side Vertical Action Rail */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-3 bottom-20 flex flex-col items-center gap-4 z-20"
              >
                {/* Like (Custom VYBE 4-Point Star-Prism) */}
                <button
                  onClick={() => handleToggleLike(false)}
                  aria-label="Like reel"
                  className="flex flex-col items-center gap-1 group/btn"
                >
                  <div
                    className={`w-11 h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all ${
                      currentReel.liked
                        ? 'bg-violet-500/25 border-violet-400/50 shadow-[0_0_22px_rgba(139,92,246,0.55)]'
                        : 'bg-black/40 border-white/15 hover:bg-white/10'
                    } ${likePop ? 'animate-like-pop' : ''}`}
                  >
                    <StarPrismIcon
                      className={`w-5 h-5 ${currentReel.liked ? 'text-violet-300' : 'text-white'}`}
                      filled={currentReel.liked}
                      idSuffix={`rail-${currentReel.id}`}
                    />
                  </div>
                  <span className={`text-[11px] font-semibold ${currentReel.liked ? 'text-violet-300' : 'text-zinc-200'}`}>
                    {currentReel.likes}
                  </span>
                </button>

                {/* Comment */}
                <button
                  onClick={() => {
                    setShowShare(false);
                    setShowComments((v) => !v);
                  }}
                  aria-label="Open comments"
                  className="flex flex-col items-center gap-1"
                >
                  <div
                    className={`w-11 h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all ${
                      showComments
                        ? 'bg-violet-500/25 border-violet-400/50 text-violet-200'
                        : 'bg-black/40 border-white/15 hover:bg-white/10 text-white'
                    }`}
                  >
                    <MessageIcon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-zinc-200">{totalCommentsCount}</span>
                </button>

                {/* Save / Bookmark */}
                <button
                  onClick={handleToggleSave}
                  aria-label="Save reel"
                  className="flex flex-col items-center gap-1"
                >
                  <div
                    className={`w-11 h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all ${
                      currentReel.saved
                        ? 'bg-violet-500/25 border-violet-400/50 text-violet-300 shadow-[0_0_18px_rgba(139,92,246,0.45)]'
                        : 'bg-black/40 border-white/15 hover:bg-white/10 text-white'
                    }`}
                  >
                    <BookmarkIcon className="w-5 h-5" filled={currentReel.saved} />
                  </div>
                </button>

                {/* Share */}
                <button
                  onClick={() => {
                    setShowComments(false);
                    setShowShare(true);
                  }}
                  aria-label="Share reel"
                  className="flex flex-col items-center gap-1"
                >
                  <div className="w-11 h-11 rounded-full bg-black/40 border border-white/15 hover:bg-white/10 backdrop-blur-md flex items-center justify-center text-white transition-all">
                    <ShareIcon className="w-5 h-5" />
                  </div>
                </button>

                {/* More (...) */}
                <div className="relative">
                  <button
                    onClick={() => setShowMoreMenu((v) => !v)}
                    aria-label="More options"
                    className="w-10 h-10 rounded-full bg-black/40 border border-white/15 hover:bg-white/10 backdrop-blur-md flex items-center justify-center text-zinc-200 transition-all"
                  >
                    <MoreHorizontalIcon className="w-4 h-4" />
                  </button>

                  {showMoreMenu && (
                    <div
                      onMouseLeave={() => setShowMoreMenu(false)}
                      className="absolute right-12 bottom-0 w-44 rounded-2xl bg-[#10101b]/95 border border-white/12 backdrop-blur-xl shadow-2xl p-1.5 z-40"
                    >
                      <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                        Speed
                      </div>
                      <div className="flex items-center gap-1 px-2 pb-1.5">
                        {([1, 1.5, 2] as const).map((sp) => (
                          <button
                            key={sp}
                            onClick={() => {
                              setPlaybackSpeed(sp);
                              notify(`Playback speed: ${sp}x`);
                            }}
                            className={`flex-1 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                              playbackSpeed === sp
                                ? 'bg-violet-600 text-white'
                                : 'bg-white/[0.05] text-zinc-300 hover:bg-white/10'
                            }`}
                          >
                            {sp}x
                          </button>
                        ))}
                      </div>
                      <div className="h-px bg-white/[0.08] my-1" />
                      <button
                        onClick={() => {
                          setShowMoreMenu(false);
                          notify('Audio details copied');
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/[0.07]"
                      >
                        <MusicIcon className="w-3.5 h-3.5 text-violet-400" />
                        <span>Audio Details</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowMoreMenu(false);
                          notify('We will show fewer reels like this');
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-white/[0.07]"
                      >
                        <EyeOffIcon className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Not Interested</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowMoreMenu(false);
                          notify('Report submitted for review');
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-300 hover:bg-rose-500/15"
                      >
                        <FlagIcon className="w-3.5 h-3.5" />
                        <span>Report</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom-Left Creator Info Overlay */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute left-4 right-16 bottom-6 z-20 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${currentReel.avatarGradient} flex items-center justify-center text-xs font-bold text-white border border-white/25 shadow-lg`}
                  >
                    {currentReel.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white truncate">{currentReel.creator}</span>
                      <span className="text-xs text-zinc-300/80 truncate">{currentReel.handle}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleToggleFollow}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all border ${
                      currentReel.following
                        ? 'bg-white/10 border-white/20 text-zinc-200'
                        : 'bg-violet-600 hover:bg-violet-500 border-violet-400/50 text-white shadow-[0_0_14px_rgba(124,58,237,0.5)]'
                    }`}
                  >
                    {currentReel.following ? 'Following' : 'Follow'}
                  </button>
                </div>

                <p className="text-xs text-zinc-100/90 leading-relaxed">
                  {captionExpanded || currentReel.caption.length <= 105
                    ? currentReel.caption
                    : `${currentReel.caption.slice(0, 105)}... `}
                  {currentReel.caption.length > 105 && (
                    <button
                      onClick={() => setCaptionExpanded((v) => !v)}
                      className="text-violet-300 font-semibold hover:underline"
                    >
                      {captionExpanded ? 'less' : 'more'}
                    </button>
                  )}
                </p>

                <div className="flex items-center gap-2 text-xs text-violet-300">
                  <div
                    className={`w-5 h-5 rounded-full bg-violet-500/20 border border-violet-400/40 flex items-center justify-center ${
                      isPlaying ? 'animate-spin-slow' : ''
                    }`}
                  >
                    <MusicIcon className="w-3 h-3 text-violet-300" />
                  </div>
                  <span className="truncate font-medium">{currentReel.audio}</span>
                </div>
              </div>

              {/* Thin Animated Progress Bar along Bottom Edge */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15 z-20">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-indigo-400 transition-[width] duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* INTERACTIVE COMMENTS & NESTED REPLIES DRAWER */}
            {showComments && (
              <aside className="animate-drawer-in w-full lg:w-[390px] h-[520px] lg:h-[680px] rounded-[28px] bg-[#0a0a13]/92 border border-white/[0.1] backdrop-blur-2xl shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden">
                <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-white">Comments</h2>
                    <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-[11px] font-semibold text-zinc-300">
                      {totalCommentsCount}
                    </span>
                  </div>
                  <button
                    onClick={() => setShowComments(false)}
                    aria-label="Close comments"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    <XIcon className="w-4 h-4" />
                  </button>
                </div>

                {/* Comment List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                  {currentReel.comments.map((comment) => {
                    const hasReplies = comment.replies.length > 0;
                    const isExpanded = Boolean(expandedReplies[comment.id]);
                    return (
                      <div key={comment.id} className="space-y-2.5">
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`w-8 h-8 rounded-full bg-gradient-to-br ${comment.gradient} flex items-center justify-center text-[10px] font-bold text-white shrink-0`}
                          >
                            {comment.initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-semibold text-white">{comment.author}</span>
                              <span className="text-[11px] text-zinc-500">{comment.time}</span>
                            </div>
                            <p className="text-xs text-zinc-200 leading-relaxed mt-0.5">{comment.text}</p>
                            <div className="flex items-center gap-4 mt-1.5">
                              <button
                                onClick={() => handleStartReply(comment.id, comment.handle)}
                                className="text-[11px] font-semibold text-zinc-400 hover:text-violet-300 transition-colors"
                              >
                                Reply
                              </button>
                              {hasReplies && (
                                <button
                                  onClick={() =>
                                    setExpandedReplies((prev) => ({
                                      ...prev,
                                      [comment.id]: !prev[comment.id],
                                    }))
                                  }
                                  className="text-[11px] font-medium text-violet-300/90 hover:text-violet-200"
                                >
                                  {isExpanded
                                    ? 'Hide replies'
                                    : `View ${comment.replies.length} ${comment.replies.length === 1 ? 'reply' : 'replies'}`}
                                </button>
                              )}
                            </div>
                          </div>
                          <button
                            onClick={() => handleToggleCommentLike(comment.id)}
                            className="flex flex-col items-center gap-0.5 pt-0.5 text-zinc-400 hover:text-violet-300 transition-colors shrink-0"
                          >
                            <StarPrismIcon
                              className="w-3.5 h-3.5"
                              filled={comment.liked}
                              idSuffix={`cm-${comment.id}`}
                            />
                            <span className="text-[10px]">{comment.likes}</span>
                          </button>
                        </div>

                        {/* Nested Replies */}
                        {hasReplies && isExpanded && (
                          <div className="pl-9 space-y-2.5 border-l border-white/[0.08] ml-4">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex items-start gap-2.5 pl-2">
                                <div
                                  className={`w-6 h-6 rounded-full bg-gradient-to-br ${reply.gradient} flex items-center justify-center text-[9px] font-bold text-white shrink-0`}
                                >
                                  {reply.initials}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[11px] font-semibold text-white">{reply.author}</span>
                                    <span className="text-[10px] text-zinc-500">{reply.time}</span>
                                  </div>
                                  <p className="text-[11px] text-zinc-300 leading-relaxed mt-0.5">{reply.text}</p>
                                </div>
                                <button
                                  onClick={() => handleToggleReplyLike(comment.id, reply.id)}
                                  className="flex flex-col items-center gap-0.5 text-zinc-400 hover:text-violet-300 shrink-0"
                                >
                                  <StarPrismIcon
                                    className="w-3 h-3"
                                    filled={reply.liked}
                                    idSuffix={`rep-${reply.id}`}
                                  />
                                  <span className="text-[9px]">{reply.likes}</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Quick Emoji Bar + Composer */}
                <div className="p-3.5 border-t border-white/[0.07] bg-white/[0.015] space-y-2.5">
                  {replyingTo && (
                    <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/30 text-[11px] text-violet-200">
                      <span>
                        Replying to <strong className="font-semibold">{replyingTo.handle}</strong>
                      </span>
                      <button
                        onClick={() => setReplyingTo(null)}
                        className="text-violet-300 hover:text-white"
                        aria-label="Cancel reply"
                      >
                        <XIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between px-1">
                    {QUICK_EMOJIS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setCommentText((prev) => `${prev}${em}`)}
                        className="w-8 h-8 rounded-lg hover:bg-white/[0.08] text-base transition-transform hover:scale-110"
                      >
                        {em}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmitComment} className="flex items-center gap-2">
                    <input
                      ref={commentInputRef}
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder={replyingTo ? `Reply to ${replyingTo.handle}...` : 'Add a comment...'}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/60"
                    />
                    <button
                      type="submit"
                      disabled={!commentText.trim()}
                      aria-label="Post comment"
                      className="p-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_6px_18px_-4px_rgba(124,58,237,0.6)] transition-all"
                    >
                      <SendIcon className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </aside>
            )}
          </div>

          {/* Previous / Next Navigation Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ChevronUpIcon className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              onClick={goNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-violet-600/30 border border-white/[0.12] hover:border-violet-400/40 text-xs font-semibold text-white transition-all"
            >
              <span>Next</span>
              <ChevronDownIcon className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] text-zinc-500 hidden sm:block">
            Double-click the video to burst-like • Press <span className="text-zinc-300">↑</span> /{' '}
            <span className="text-zinc-300">↓</span> to switch reels
          </p>
        </main>
      </div>

      {/* Share Sheet Modal */}
      {showShare && (
        <div
          onClick={() => setShowShare(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[#0e0e18]/95 border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.95)] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">Share Reel</h2>
              <button
                onClick={() => setShowShare(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06]"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-medium text-zinc-400">Send via Direct Message</p>
              {DM_CONTACTS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    notify(`Sent reel to ${c.name}`);
                    setShowShare(false);
                  }}
                  className="w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-white/[0.03] hover:bg-violet-500/15 border border-white/[0.07] hover:border-violet-400/35 transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-full bg-gradient-to-br ${c.gradient} flex items-center justify-center text-[11px] font-bold text-white`}
                    >
                      {c.initials}
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-white">{c.name}</p>
                      <p className="text-[10px] text-zinc-400">{c.handle}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-violet-600/20 text-[11px] font-semibold text-violet-300">
                    Send
                  </span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => {
                  try {
                    navigator.clipboard.writeText(`https://vybe.social/reels/${currentReel.id}`);
                  } catch {
                    // ignore in sandbox
                  }
                  notify('Link copied to clipboard');
                  setShowShare(false);
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-semibold text-white transition-colors"
              >
                <CopyIcon className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </button>
              <button
                onClick={() => {
                  notify('Collab / Duet request sent');
                  setShowShare(false);
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white transition-all"
              >
                <SparklesIcon className="w-3.5 h-3.5" />
                <span>Duet / Collab</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Collab / Duet Info Modal */}
      {showCollabModal && (
        <div
          onClick={() => setShowCollabModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[#0e0e18]/95 border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.95)] p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">Creator Collab & Attribution</h2>
              <button
                onClick={() => setShowCollabModal(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06]"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              <strong className="text-white">{currentReel.creator}</strong> has enabled consent-based duets and remixes
              for this reel. Your attribution stays linked automatically.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2">
              <CheckIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Verified Original Creator • Collab Ready</span>
            </div>
            <button
              onClick={() => {
                setShowCollabModal(false);
                notify(`Collab request sent to ${currentReel.creator}`);
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white transition-all"
            >
              Request Collab / Duet
            </button>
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
