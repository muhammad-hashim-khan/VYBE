'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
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
const SearchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);
const SparklesIcon = (p: IconProps) => (
  <Icon {...p} d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
);
const PinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z" />
  </Icon>
);
const PlusIcon = (p: IconProps) => <Icon {...p} d="M12 5v14M5 12h14" />;
const CalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </Icon>
);
const GlobeIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Icon>
);
const LockIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </Icon>
);
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const XIcon = (p: IconProps) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />;
const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </Icon>
);
const HashIcon = (p: IconProps) => (
  <Icon {...p}>
    <line x1="4" y1="9" x2="20" y2="9" />
    <line x1="4" y1="15" x2="20" y2="15" />
    <line x1="10" y1="3" x2="8" y2="21" />
    <line x1="16" y1="3" x2="14" y2="21" />
  </Icon>
);
const ShieldCheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </Icon>
);
const ActivityIcon = (p: IconProps) => <Icon {...p} d="M22 12h-4l-3 9L9 3l-3 9H2" />;
const ArrowUpRightIcon = (p: IconProps) => <Icon {...p} d="M7 17L17 7M7 7h10v10" />;

// ---------- Types & Seed Data ----------
type PageTab = 'Dashboard' | 'Discover' | 'Professional' | 'Students' | 'My Communities' | 'Invitations';
type CategoryFilter = 'All' | 'AI & ML' | 'Design' | 'Education' | 'Audio & Media' | 'Open Source';
type SortOption = 'Featured' | 'Most Active' | 'Newest';
type ThemeKey = 'violet' | 'emerald' | 'fuchsia' | 'cyan' | 'amber' | 'blue';

interface Community {
  id: string;
  name: string;
  categoryLabel: string;
  filterCategory: Exclude<CategoryFilter, 'All'>;
  audience: 'Professional' | 'Students' | 'Both';
  privacy: 'Public' | 'Private';
  members: number;
  activeNow: number;
  description: string;
  joined: boolean;
  tags: string[];
  theme: ThemeKey;
  artwork: 'nodes' | 'grid' | 'wireframe' | 'waveform' | 'orbit' | 'circuit';
  avatarInitials: string[];
  channels: { name: string; active: number }[];
  rules: string[];
  featured: boolean;
  createdRank: number;
  upcomingEvent?: string;
}

interface CommunityEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  format: string;
  community: string;
  going: boolean;
  attendees: number;
}

interface Invitation {
  id: string;
  fromName: string;
  fromInitials: string;
  fromGradient: string;
  communityName: string;
  categoryLabel: string;
  filterCategory: Exclude<CategoryFilter, 'All'>;
  privacy: 'Public' | 'Private';
  message: string;
  timeAgo: string;
  theme: ThemeKey;
}

interface Builder {
  id: string;
  name: string;
  handle: string;
  role: string;
  initials: string;
  gradient: string;
  mutuals: number;
  connected: boolean;
}

const THEME_STYLES: Record<ThemeKey, { banner: string; pill: string; accent: string }> = {
  violet: {
    banner: 'linear-gradient(135deg, rgba(124,58,237,0.45) 0%, rgba(30,27,75,0.85) 60%, rgba(79,70,229,0.35) 100%)',
    pill: 'bg-violet-500/20 text-violet-200 border-violet-400/35',
    accent: 'text-violet-300',
  },
  emerald: {
    banner: 'linear-gradient(135deg, rgba(16,185,129,0.4) 0%, rgba(6,44,40,0.88) 60%, rgba(20,184,166,0.3) 100%)',
    pill: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    accent: 'text-emerald-300',
  },
  fuchsia: {
    banner: 'linear-gradient(135deg, rgba(192,38,211,0.4) 0%, rgba(46,16,66,0.9) 60%, rgba(124,58,237,0.3) 100%)',
    pill: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/35',
    accent: 'text-fuchsia-300',
  },
  cyan: {
    banner: 'linear-gradient(135deg, rgba(6,182,212,0.4) 0%, rgba(12,30,52,0.9) 60%, rgba(99,102,241,0.32) 100%)',
    pill: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
    accent: 'text-cyan-300',
  },
  amber: {
    banner: 'linear-gradient(135deg, rgba(245,158,11,0.36) 0%, rgba(42,24,62,0.88) 60%, rgba(139,92,246,0.3) 100%)',
    pill: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
    accent: 'text-amber-300',
  },
  blue: {
    banner: 'linear-gradient(135deg, rgba(59,130,246,0.4) 0%, rgba(15,28,54,0.9) 60%, rgba(16,185,129,0.28) 100%)',
    pill: 'bg-blue-500/20 text-blue-200 border-blue-400/35',
    accent: 'text-blue-300',
  },
};

const INITIAL_COMMUNITIES: Community[] = [
  {
    id: 'ethical-ai',
    name: 'Ethical AI Builders',
    categoryLabel: 'Artificial Intelligence',
    filterCategory: 'AI & ML',
    audience: 'Professional',
    privacy: 'Public',
    members: 6420,
    activeNow: 148,
    description: 'Transparent models, provenance tracking, and human-centered AI engineering with open benchmarks.',
    joined: true,
    tags: ['#Provenance', '#Safety', '#OpenWeights'],
    theme: 'violet',
    artwork: 'nodes',
    avatarInitials: ['AP', 'OK', 'ML', 'SV'],
    channels: [
      { name: 'general', active: 62 },
      { name: 'show-and-tell', active: 41 },
      { name: 'resources', active: 28 },
    ],
    rules: [
      'Always cite training sources and provenance.',
      'Constructive, evidence-backed critique only.',
      'No hype-driven benchmark cherry-picking.',
    ],
    featured: true,
    createdRank: 5,
    upcomingEvent: 'Ethical AI Demo Day · Dec 26',
  },
  {
    id: 'campus-makers',
    name: 'Campus Makers & Founders',
    categoryLabel: 'Education',
    filterCategory: 'Education',
    audience: 'Students',
    privacy: 'Public',
    members: 2890,
    activeNow: 64,
    description: 'Student builders shipping open-source tools, design systems, and peer-reviewed research projects.',
    joined: false,
    tags: ['#OpenSource', '#Startups', '#Students'],
    theme: 'emerald',
    artwork: 'grid',
    avatarInitials: ['LM', 'NC', 'RK', 'DJ'],
    channels: [
      { name: 'general', active: 29 },
      { name: 'ship-log', active: 24 },
      { name: 'study-rooms', active: 15 },
    ],
    rules: [
      'Share demos with reproducible repos when possible.',
      'Support first-time contributors kindly.',
      'No unsolicited recruiting spam.',
    ],
    featured: true,
    createdRank: 4,
    upcomingEvent: 'Campus Makers Winter Showcase · Dec 30',
  },
  {
    id: 'dark-ui-guild',
    name: 'Dark UI Craft Guild',
    categoryLabel: 'Design',
    filterCategory: 'Design',
    audience: 'Professional',
    privacy: 'Private',
    members: 940,
    activeNow: 32,
    description: 'Private critique group dedicated to obsidian surfaces, AAA contrast ratios, and calm motion design.',
    joined: true,
    tags: ['#A11y', '#Motion', '#ObsidianUI'],
    theme: 'fuchsia',
    artwork: 'wireframe',
    avatarInitials: ['LM', 'ML', 'VO', 'EC'],
    channels: [
      { name: 'critiques', active: 18 },
      { name: 'tokens', active: 9 },
      { name: 'a11y-audits', active: 5 },
    ],
    rules: [
      'Include contrast ratios when posting dark UI shots.',
      'Respect consent before remixing member Figma files.',
      'Keep feedback actionable and specific.',
    ],
    featured: true,
    createdRank: 3,
    upcomingEvent: 'Dark UI Accessibility Teardown · Dec 28',
  },
  {
    id: 'spatial-audio',
    name: 'Spatial Audio Collective',
    categoryLabel: 'Audio & Media',
    filterCategory: 'Audio & Media',
    audience: 'Both',
    privacy: 'Public',
    members: 1720,
    activeNow: 51,
    description: 'Binaural sound designers, indie composers, and storytellers sharing CC-BY 4.0 ambient stem packs.',
    joined: false,
    tags: ['#SpatialAudio', '#OpenStems', '#Synth'],
    theme: 'cyan',
    artwork: 'waveform',
    avatarInitials: ['SV', 'MV', 'AP', 'OK'],
    channels: [
      { name: 'stem-drops', active: 22 },
      { name: 'mixing-lab', active: 17 },
      { name: 'collabs', active: 12 },
    ],
    rules: [
      'Attach license & provenance tags to every stem drop.',
      'Credit collaborators in StoryForge remixes.',
    ],
    featured: false,
    createdRank: 2,
  },
  {
    id: 'slowtech-wellness',
    name: 'SlowTech & Digital Wellness',
    categoryLabel: 'Philosophy',
    filterCategory: 'Education',
    audience: 'Both',
    privacy: 'Public',
    members: 3110,
    activeNow: 44,
    description: 'Researchers and designers building humane interfaces free from infinite scroll and engagement traps.',
    joined: false,
    tags: ['#CalmTech', '#SlowMedia', '#Focus'],
    theme: 'amber',
    artwork: 'orbit',
    avatarInitials: ['NC', 'AP', 'LM', 'SV'],
    channels: [
      { name: 'reading-club', active: 19 },
      { name: 'experiments', active: 15 },
      { name: 'daily-logs', active: 10 },
    ],
    rules: [
      'Prioritize depth over rapid posting.',
      'Respect mindful quiet hours on Sundays.',
    ],
    featured: false,
    createdRank: 1,
  },
  {
    id: 'edge-systems',
    name: 'Local Systems & Edge Lab',
    categoryLabel: 'Engineering',
    filterCategory: 'Open Source',
    audience: 'Professional',
    privacy: 'Private',
    members: 810,
    activeNow: 29,
    description: 'On-device inference, local-first databases, and privacy-preserving sync protocols built in the open.',
    joined: false,
    tags: ['#LocalFirst', '#EdgeAI', '#Rust'],
    theme: 'blue',
    artwork: 'circuit',
    avatarInitials: ['OK', 'TD', 'LM', 'AP'],
    channels: [
      { name: 'benchmarks', active: 12 },
      { name: 'protocols', active: 11 },
      { name: 'releases', active: 6 },
    ],
    rules: [
      'Share hardware specs alongside latency benchmarks.',
      'Open PR reviews remain respectful and thorough.',
    ],
    featured: false,
    createdRank: 6,
  },
];

const INITIAL_EVENTS: CommunityEvent[] = [
  {
    id: 'ev-1',
    title: 'Ethical AI Demo Day',
    date: 'Dec 26',
    time: '6:00 PM IST',
    format: 'Virtual',
    community: 'Ethical AI Builders',
    going: true,
    attendees: 184,
  },
  {
    id: 'ev-2',
    title: 'Dark UI Accessibility Teardown',
    date: 'Dec 28',
    time: '4:30 PM IST',
    format: 'Voice Stage',
    community: 'Dark UI Craft Guild',
    going: false,
    attendees: 76,
  },
  {
    id: 'ev-3',
    title: 'Campus Makers Winter Showcase',
    date: 'Dec 30',
    time: '5:00 PM IST',
    format: 'Hybrid',
    community: 'Campus Makers & Founders',
    going: false,
    attendees: 142,
  },
];

const INITIAL_INVITES: Invitation[] = [
  {
    id: 'inv-1',
    fromName: 'Sara V.',
    fromInitials: 'SV',
    fromGradient: 'from-cyan-500 to-indigo-600',
    communityName: 'StoryForge: Late-Night Synth Sessions',
    categoryLabel: 'Audio & Media',
    filterCategory: 'Audio & Media',
    privacy: 'Private',
    message: 'Invited you to collaborate on our ambient synth stem archive for upcoming StoryForge shorts.',
    timeAgo: '2h ago',
    theme: 'cyan',
  },
  {
    id: 'inv-2',
    fromName: 'Leo M.',
    fromInitials: 'LM',
    fromGradient: 'from-fuchsia-500 to-violet-600',
    communityName: 'Design Systems Critique',
    categoryLabel: 'Design',
    filterCategory: 'Design',
    privacy: 'Private',
    message: 'We are reviewing dark-first glass token architectures this weekend—would love your feedback!',
    timeAgo: '6h ago',
    theme: 'fuchsia',
  },
];

const INITIAL_BUILDERS: Builder[] = [
  {
    id: 'b-1',
    name: 'Maya Lin',
    handle: '@maya_creative',
    role: 'Visual Storyteller',
    initials: 'ML',
    gradient: 'from-violet-500 to-fuchsia-600',
    mutuals: 12,
    connected: false,
  },
  {
    id: 'b-2',
    name: 'Omar K.',
    handle: '@dev_omar',
    role: 'Systems Engineer',
    initials: 'OK',
    gradient: 'from-cyan-500 to-indigo-600',
    mutuals: 8,
    connected: true,
  },
  {
    id: 'b-3',
    name: 'Nadia Chen',
    handle: '@nadia_lens',
    role: '35mm Photographer',
    initials: 'NC',
    gradient: 'from-amber-500 to-violet-600',
    mutuals: 15,
    connected: false,
  },
];

const NAV_ITEMS = [
  { id: 'Home', label: 'Home', href: '/home', icon: HomeIcon },
  { id: 'StoryForge', label: 'StoryForge', href: '/storyforge', icon: FilmIcon },
  { id: 'Explore', label: 'Explore', href: '/explore', icon: CompassIcon },
  { id: 'Reels', label: 'Reels', href: '/reels', icon: BookIcon },
  { id: 'Create', label: 'Create', href: '/create', icon: PlusSquareIcon },
  { id: 'Connect', label: 'Connect', href: '/connect', icon: UsersIcon, active: true },
  { id: 'Messages', label: 'Messages', href: '/messages', icon: MessageIcon },
  { id: 'Notifications', label: 'Notifications', href: '/notifications', icon: BellIcon },
  { id: 'Profile', label: 'Profile', href: '/profile', icon: UserIcon },
  { id: 'Settings', label: 'Settings', href: '/settings', icon: SettingsIcon },
];

const PAGE_TABS: PageTab[] = ['Dashboard', 'Discover', 'Professional', 'Students', 'My Communities', 'Invitations'];
const CATEGORY_CHIPS: CategoryFilter[] = ['All', 'AI & ML', 'Design', 'Education', 'Audio & Media', 'Open Source'];

export default function ConnectPage() {
  const router = useRouter();
  const [communities, setCommunities] = useState<Community[]>(INITIAL_COMMUNITIES);
  const [events, setEvents] = useState<CommunityEvent[]>(INITIAL_EVENTS);
  const [invitations, setInvitations] = useState<Invitation[]>(INITIAL_INVITES);
  const [builders, setBuilders] = useState<Builder[]>(INITIAL_BUILDERS);
  const [activeTab, setActiveTab] = useState<PageTab>('Dashboard');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('Featured');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [previewCommunityId, setPreviewCommunityId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Community Form State
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<CategoryFilter, 'All'>>('AI & ML');
  const [newPrivacy, setNewPrivacy] = useState<'Public' | 'Private'>('Public');
  const [newDesc, setNewDesc] = useState('');
  const [newTheme, setNewTheme] = useState<ThemeKey>('violet');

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewCommunityId(null);
        setShowCreateModal(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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

  // Derived Metrics
  const joinedCount = useMemo(() => communities.filter((c) => c.joined).length, [communities]);
  const totalCount = communities.length;
  const upcomingCount = events.length;
  const pendingInvitesCount = invitations.length;

  // Filtered Communities
  const visibleCommunities = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return communities
      .filter((c) => {
        if (activeTab === 'My Communities' && !c.joined) return false;
        if (activeTab === 'Professional' && c.audience !== 'Professional' && c.audience !== 'Both') return false;
        if (activeTab === 'Students' && c.audience !== 'Students' && c.audience !== 'Both') return false;
        if (selectedCategory !== 'All' && c.filterCategory !== selectedCategory) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.categoryLabel.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'Most Active') return b.activeNow - a.activeNow;
        if (sortBy === 'Newest') return b.createdRank - a.createdRank;
        return Number(b.featured) - Number(a.featured) || b.members - a.members;
      });
  }, [communities, activeTab, selectedCategory, searchQuery, sortBy]);

  const previewCommunity = useMemo(
    () => communities.find((c) => c.id === previewCommunityId) || null,
    [communities, previewCommunityId]
  );

  // Actions
  const handleToggleJoin = (e: React.MouseEvent | null, id: string) => {
    e?.stopPropagation();
    setCommunities((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextJoined = !c.joined;
        notify(nextJoined ? `Joined ${c.name}` : `Left ${c.name}`);
        return { ...c, joined: nextJoined, members: nextJoined ? c.members + 1 : Math.max(0, c.members - 1) };
      })
    );
  };

  const handleToggleRsvp = (id: string) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        const next = !ev.going;
        notify(next ? `RSVP confirmed for ${ev.title}` : `RSVP removed for ${ev.title}`);
        return { ...ev, going: next, attendees: next ? ev.attendees + 1 : Math.max(0, ev.attendees - 1) };
      })
    );
  };

  const handleToggleConnect = (id: string) => {
    setBuilders((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const next = !b.connected;
        notify(next ? `Connected with ${b.name}` : `Removed connection with ${b.name}`);
        return { ...b, connected: next };
      })
    );
  };

  const handleAcceptInvite = (inv: Invitation) => {
    setInvitations((prev) => prev.filter((i) => i.id !== inv.id));
    const newComm: Community = {
      id: `inv-comm-${Date.now()}`,
      name: inv.communityName,
      categoryLabel: inv.categoryLabel,
      filterCategory: inv.filterCategory,
      audience: 'Both',
      privacy: inv.privacy,
      members: 48,
      activeNow: 9,
      description: inv.message,
      joined: true,
      tags: ['#Invited', '#Collab'],
      theme: inv.theme,
      artwork: 'waveform',
      avatarInitials: [inv.fromInitials, 'VO', 'ML'],
      channels: [
        { name: 'general', active: 6 },
        { name: 'sessions', active: 3 },
      ],
      rules: ['Respect member privacy and creative consent.'],
      featured: false,
      createdRank: communities.length + 1,
    };
    setCommunities((prev) => [newComm, ...prev]);
    notify(`Accepted invite & joined ${inv.communityName}`);
  };

  const handleDeclineInvite = (inv: Invitation) => {
    setInvitations((prev) => prev.filter((i) => i.id !== inv.id));
    notify(`Declined invitation to ${inv.communityName}`);
  };

  const handleCreateCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      notify('Please enter a community name');
      return;
    }
    const created: Community = {
      id: `comm-${Date.now()}`,
      name: trimmed,
      categoryLabel: newCategory,
      filterCategory: newCategory,
      audience: 'Both',
      privacy: newPrivacy,
      members: 1,
      activeNow: 1,
      description: newDesc.trim() || 'A brand new intentional space built on VYBE for focused collaboration.',
      joined: true,
      tags: [`#${newCategory.replace(/[^a-zA-Z]/g, '')}`, newPrivacy === 'Public' ? '#Open' : '#Curated'],
      theme: newTheme,
      artwork: newTheme === 'emerald' ? 'grid' : newTheme === 'cyan' ? 'waveform' : newTheme === 'fuchsia' ? 'wireframe' : 'nodes',
      avatarInitials: ['VO'],
      channels: [
        { name: 'general', active: 1 },
        { name: 'introductions', active: 1 },
      ],
      rules: ['Be respectful and constructive.', 'Share work with clear context and provenance.'],
      featured: true,
      createdRank: communities.length + 10,
    };
    setCommunities((prev) => [created, ...prev]);
    setNewName('');
    setNewDesc('');
    setShowCreateModal(false);
    setActiveTab('Dashboard');
    notify(`Created "${created.name}"`);
  };

  // Custom Mesh Banner Artwork SVG
  const renderBannerArtwork = (artwork: Community['artwork']) => {
    if (artwork === 'nodes') {
      return (
        <svg className="absolute right-3 top-2 h-24 w-40 opacity-35" viewBox="0 0 160 96" fill="none">
          <circle cx="30" cy="48" r="4" fill="#c4b5fd" />
          <circle cx="78" cy="24" r="5" fill="#a78bfa" />
          <circle cx="90" cy="70" r="4" fill="#818cf8" />
          <circle cx="132" cy="40" r="6" fill="#e9d5ff" />
          <path d="M30 48L78 24L132 40L90 70L30 48Z" stroke="#c4b5fd" strokeWidth="1.2" />
          <path d="M78 24L90 70" stroke="#a78bfa" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );
    }
    if (artwork === 'grid') {
      return (
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 320 120" fill="none">
          <path
            d="M0 30H320M0 60H320M0 90H320M40 0V120M80 0V120M120 0V120M160 0V120M200 0V120M240 0V120M280 0V120"
            stroke="#6ee7b7"
            strokeWidth="0.8"
          />
        </svg>
      );
    }
    if (artwork === 'wireframe') {
      return (
        <div className="absolute right-4 top-4 opacity-45 flex flex-col gap-1.5">
          <div className="w-24 h-7 rounded-lg border border-fuchsia-300/50 bg-white/10 backdrop-blur-sm" />
          <div className="w-24 h-7 rounded-lg border border-violet-300/40 bg-white/5 translate-x-3" />
        </div>
      );
    }
    if (artwork === 'waveform') {
      return (
        <div className="absolute right-4 bottom-3 flex items-end gap-1 h-12 opacity-60">
          {[35, 70, 50, 90, 60, 40, 80, 55, 75, 45].map((h, i) => (
            <span key={i} className="w-1.5 rounded-full bg-cyan-300/80" style={{ height: `${h}%` }} />
          ))}
        </div>
      );
    }
    if (artwork === 'orbit') {
      return (
        <svg className="absolute right-2 top-1 h-28 w-36 opacity-35" viewBox="0 0 140 100" fill="none">
          <ellipse cx="70" cy="50" rx="52" ry="18" stroke="#fcd34d" strokeWidth="1.2" transform="rotate(-18 70 50)" />
          <ellipse cx="70" cy="50" rx="34" ry="12" stroke="#c4b5fd" strokeWidth="1.2" transform="rotate(24 70 50)" />
          <circle cx="70" cy="50" r="6" fill="#fde68a" />
        </svg>
      );
    }
    return (
      <svg className="absolute right-3 top-2 h-24 w-40 opacity-35" viewBox="0 0 160 96" fill="none">
        <path d="M10 72H50L68 48H110L128 24H154" stroke="#60a5fa" strokeWidth="1.5" />
        <path d="M10 40H42L60 64H96L114 82H150" stroke="#34d399" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="68" cy="48" r="3.5" fill="#93c5fd" />
        <circle cx="110" cy="48" r="3.5" fill="#6ee7b7" />
      </svg>
    );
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
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes handlePulse {
          0%, 100% { opacity: 0.55; box-shadow: 0 0 10px rgba(124, 58, 237, 0.55); }
          50% { opacity: 1; box-shadow: 0 0 22px rgba(139, 92, 246, 0.95); }
        }
        .animate-handle { animation: handlePulse 2.5s ease-in-out infinite; }
      `}</style>

      {/* Ambient Obsidian Radial Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-44 -left-32 w-[560px] h-[560px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-[25%] right-[-100px] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-120px] left-[32%] w-[460px] h-[460px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)' }}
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
              <p className="text-[10px] uppercase tracking-[0.14em] text-violet-300/80 -mt-0.5">Connect</p>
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
                  if (item.href !== '/connect') {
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

      {/* Main Layout */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[252px]' : 'pl-0'}`}>
        {/* Sticky Frosted-Glass Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#050508]/80 backdrop-blur-2xl">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <button
              onClick={() => router.push('/home')}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors shrink-0"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Home</span>
            </button>

            {/* Centered Live Search */}
            <div className="relative flex-1 max-w-lg hidden md:block">
              <SearchIcon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search communities, builders, topics, events..."
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white"
                >
                  <XIcon className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] transition-all shrink-0"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>Create Community</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 py-7 space-y-6">
          {/* Mobile Search */}
          <div className="relative md:hidden">
            <SearchIcon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search communities, builders, topics, events..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
            />
          </div>

          {/* Hero Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Connect & Communities</h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Build meaningful connections, collaborate on open projects, and grow together.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-medium text-zinc-300 self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>368 builders active across circles</span>
            </div>
          </div>

          {/* 3+1 Smart Stats Bento Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Joined Communities',
                value: joinedCount,
                sub: '+1 this week',
                icon: UsersIcon,
                glow: 'from-violet-600/20 to-indigo-600/5',
                iconColor: 'text-violet-300',
                onClick: () => setActiveTab('My Communities'),
              },
              {
                label: 'Total Communities',
                value: totalCount,
                sub: 'Curated circles',
                icon: CompassIcon,
                glow: 'from-indigo-600/20 to-blue-600/5',
                iconColor: 'text-indigo-300',
                onClick: () => setActiveTab('Discover'),
              },
              {
                label: 'Upcoming Events',
                value: upcomingCount,
                sub: 'Next: Dec 26',
                icon: CalendarIcon,
                glow: 'from-emerald-600/20 to-teal-600/5',
                iconColor: 'text-emerald-300',
                onClick: () => notify('Viewing upcoming events on the right rail'),
              },
              {
                label: 'Pending Invites',
                value: pendingInvitesCount,
                sub: pendingInvitesCount > 0 ? 'Tap to review' : 'All caught up',
                icon: MailIcon,
                glow: 'from-fuchsia-600/20 to-violet-600/5',
                iconColor: 'text-fuchsia-300',
                onClick: () => setActiveTab('Invitations'),
              },
            ].map((stat) => {
              const StatIcon = stat.icon;
              return (
                <button
                  key={stat.label}
                  onClick={stat.onClick}
                  className={`text-left rounded-2xl p-4 sm:p-5 bg-gradient-to-br ${stat.glow} bg-white/[0.025] border border-white/[0.08] hover:border-violet-400/35 backdrop-blur-xl transition-all group`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-zinc-400">{stat.label}</span>
                    <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
                      <StatIcon className={`w-4 h-4 ${stat.iconColor}`} />
                    </div>
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{stat.value}</span>
                    <span className="text-[10px] font-semibold text-zinc-400 group-hover:text-violet-300 transition-colors">
                      {stat.sub}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Unified Underline Tab Bar */}
          <div className="border-b border-white/[0.08] flex items-center gap-1 overflow-x-auto no-scrollbar">
            {PAGE_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                    active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <span>{tab}</span>
                  {tab === 'Invitations' && pendingInvitesCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-violet-600 text-[10px] font-bold text-white leading-none">
                      {pendingInvitesCount}
                    </span>
                  )}
                  {active && (
                    <span className="absolute left-3 right-3 bottom-0 h-[2px] rounded-t-full bg-gradient-to-r from-violet-400 to-indigo-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Two-Column Responsive Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* MAIN COLUMN */}
            <div className="lg:col-span-8 space-y-5">
              {activeTab === 'Invitations' ? (
                <div className="space-y-4">
                  {invitations.length === 0 ? (
                    <div className="rounded-3xl p-12 bg-white/[0.025] border border-white/[0.08] text-center space-y-2">
                      <MailIcon className="w-8 h-8 mx-auto text-violet-400/60" />
                      <p className="text-sm font-semibold text-white">No pending invitations</p>
                      <p className="text-xs text-zinc-400">You&apos;re all caught up. Explore open communities in Discover.</p>
                    </div>
                  ) : (
                    invitations.map((inv) => {
                      const style = THEME_STYLES[inv.theme];
                      return (
                        <div
                          key={inv.id}
                          className="rounded-3xl p-5 bg-white/[0.03] border border-white/[0.09] backdrop-blur-xl space-y-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${inv.fromGradient} flex items-center justify-center text-xs font-bold text-white shrink-0`}>
                                {inv.fromInitials}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-white">{inv.communityName}</p>
                                <p className="text-xs text-zinc-400">
                                  Invited by <span className="text-zinc-200 font-medium">{inv.fromName}</span> · {inv.timeAgo}
                                </p>
                              </div>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${style.pill}`}>
                              {inv.privacy}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed bg-white/[0.025] border border-white/[0.06] rounded-2xl p-3.5">
                            &ldquo;{inv.message}&rdquo;
                          </p>
                          <div className="flex items-center gap-2.5">
                            <button
                              onClick={() => handleAcceptInvite(inv)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white transition-all"
                            >
                              <CheckIcon className="w-3.5 h-3.5" />
                              <span>Accept Invite</span>
                            </button>
                            <button
                              onClick={() => handleDeclineInvite(inv)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-rose-500/15 border border-white/[0.09] hover:border-rose-400/35 text-xs font-semibold text-zinc-300 hover:text-rose-300 transition-all"
                            >
                              <XIcon className="w-3.5 h-3.5" />
                              <span>Decline</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <>
                  {/* Category Filter Chips + Sort */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                      {CATEGORY_CHIPS.map((chip) => {
                        const active = selectedCategory === chip;
                        return (
                          <button
                            key={chip}
                            onClick={() => setSelectedCategory(chip)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
                              active
                                ? 'bg-violet-600 text-white shadow-[0_0_14px_rgba(124,58,237,0.5)]'
                                : 'bg-white/[0.03] border border-white/[0.07] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="px-3 py-1.5 rounded-xl bg-[#0b0b13] border border-white/[0.1] text-xs font-medium text-zinc-200 focus:outline-none focus:border-violet-400/50 cursor-pointer self-start sm:self-auto"
                    >
                      <option value="Featured">Sort: Featured</option>
                      <option value="Most Active">Sort: Most Active</option>
                      <option value="Newest">Sort: Newest</option>
                    </select>
                  </div>

                  {/* Rich Community Bento Grid */}
                  {visibleCommunities.length === 0 ? (
                    <div className="rounded-3xl p-12 bg-white/[0.025] border border-white/[0.08] text-center space-y-2">
                      <UsersIcon className="w-8 h-8 mx-auto text-violet-400/60" />
                      <p className="text-sm font-semibold text-white">No communities match your filter</p>
                      <p className="text-xs text-zinc-400">Clear your search or switch category pills to see more.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {visibleCommunities.map((comm) => {
                        const style = THEME_STYLES[comm.theme];
                        return (
                          <article
                            key={comm.id}
                            onClick={() => setPreviewCommunityId(comm.id)}
                            className="group cursor-pointer rounded-3xl overflow-hidden bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] hover:border-violet-500/35 backdrop-blur-2xl shadow-[0_20px_50px_-28px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-0.5 flex flex-col"
                          >
                            {/* Mesh Banner with SVG artwork */}
                            <div className="relative h-28 p-4 flex flex-col justify-between overflow-hidden" style={{ background: style.banner }}>
                              {renderBannerArtwork(comm.artwork)}
                              <div className="relative z-10 flex items-center justify-between gap-2">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-md ${style.pill}`}>
                                  {comm.categoryLabel}
                                </span>
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/45 border border-white/15 text-[10px] font-medium text-zinc-200 backdrop-blur-md">
                                  {comm.privacy === 'Public' ? <GlobeIcon className="w-2.5 h-2.5" /> : <LockIcon className="w-2.5 h-2.5" />}
                                  <span>{comm.privacy}</span>
                                </span>
                              </div>
                              <div className="relative z-10 flex items-center gap-1.5 text-[10px] font-medium text-white/90">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span>{comm.activeNow} active now</span>
                              </div>
                            </div>

                            {/* Body */}
                            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                              <div className="space-y-2">
                                <h3 className="text-base font-bold text-white group-hover:text-violet-200 transition-colors">
                                  {comm.name}
                                </h3>
                                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">{comm.description}</p>
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {comm.tags.map((tag) => (
                                    <span key={tag} className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-[10px] text-zinc-300">
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Footer: Avatars + Actions */}
                              <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.07]">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="flex -space-x-2 shrink-0">
                                    {comm.avatarInitials.slice(0, 3).map((init, i) => (
                                      <div
                                        key={i}
                                        className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500/80 to-indigo-600/80 border-2 border-[#0c0c14] flex items-center justify-center text-[8px] font-bold text-white"
                                      >
                                        {init}
                                      </div>
                                    ))}
                                  </div>
                                  <span className="text-[11px] font-medium text-zinc-400 truncate">
                                    {comm.members.toLocaleString()} members
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={(e) => handleToggleJoin(e, comm.id)}
                                    className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all ${
                                      comm.joined
                                        ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/25'
                                        : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:brightness-110'
                                    }`}
                                  >
                                    {comm.joined ? 'Joined' : 'Join'}
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setPreviewCommunityId(comm.id);
                                    }}
                                    className="px-2.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.09] text-[11px] font-semibold text-zinc-200 transition-colors"
                                  >
                                    Open
                                  </button>
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* RIGHT SIDEBAR RAIL */}
            <aside className="lg:col-span-4 space-y-5">
              {/* Upcoming Community Events */}
              <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-violet-400" />
                    <h2 className="text-sm font-bold text-white">Upcoming Events</h2>
                  </div>
                  <span className="text-[10px] font-semibold text-zinc-400">{upcomingCount} scheduled</span>
                </div>
                <div className="space-y-3">
                  {events.map((ev) => (
                    <div
                      key={ev.id}
                      className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-violet-500/30 transition-colors space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white leading-snug">{ev.title}</p>
                          <p className="text-[10px] text-zinc-400 mt-0.5 truncate">{ev.community}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded-lg bg-violet-500/15 border border-violet-400/30 text-[10px] font-bold text-violet-200 shrink-0">
                          {ev.date}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-[10px] text-zinc-500">
                          {ev.time} · {ev.format} · {ev.attendees} going
                        </span>
                        <button
                          onClick={() => handleToggleRsvp(ev.id)}
                          className={`px-3 py-1 rounded-lg text-[10px] font-semibold transition-all ${
                            ev.going
                              ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-300'
                              : 'bg-white/[0.06] hover:bg-violet-600 border border-white/[0.1] text-white'
                          }`}
                        >
                          {ev.going ? 'Going' : 'RSVP'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Builders */}
              <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4 text-indigo-400" />
                    <h2 className="text-sm font-bold text-white">Featured Builders</h2>
                  </div>
                </div>
                <div className="space-y-3">
                  {builders.map((b) => (
                    <div key={b.id} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${b.gradient} flex items-center justify-center text-[11px] font-bold text-white shrink-0`}>
                          {b.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white truncate">{b.name}</p>
                          <p className="text-[10px] text-zinc-400 truncate">
                            {b.role} · {b.mutuals} mutuals
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleConnect(b.id)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 transition-all ${
                          b.connected
                            ? 'bg-white/[0.05] border border-white/[0.1] text-zinc-300'
                            : 'bg-violet-600 hover:bg-violet-500 text-white'
                        }`}
                      >
                        {b.connected ? 'Connected' : 'Connect'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Circles Pulse */}
              <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-xl space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ActivityIcon className="w-4 h-4 text-emerald-400" />
                    <h2 className="text-sm font-bold text-white">Active Circles Pulse</h2>
                  </div>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 text-zinc-500" />
                </div>
                <div className="space-y-2.5">
                  {[
                    { name: 'Ethical AI Builders', pct: 86, count: '148 online', bar: 'from-violet-500 to-indigo-400' },
                    { name: 'Campus Makers', pct: 62, count: '64 online', bar: 'from-emerald-500 to-teal-400' },
                    { name: 'Spatial Audio', pct: 54, count: '51 online', bar: 'from-cyan-500 to-indigo-400' },
                    { name: 'Dark UI Craft', pct: 38, count: '32 online', bar: 'from-fuchsia-500 to-violet-400' },
                  ].map((item) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-zinc-300 font-medium">{item.name}</span>
                        <span className="text-zinc-500">{item.count}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${item.bar}`} style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* Community Preview Modal */}
      {previewCommunity && (
        <div
          onClick={() => setPreviewCommunityId(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b0b13]/95 border border-white/15 backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            <div className="relative h-36 p-5 flex flex-col justify-between" style={{ background: THEME_STYLES[previewCommunity.theme].banner }}>
              {renderBannerArtwork(previewCommunity.artwork)}
              <div className="relative z-10 flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-md ${THEME_STYLES[previewCommunity.theme].pill}`}>
                  {previewCommunity.categoryLabel} · {previewCommunity.privacy}
                </span>
                <button
                  onClick={() => setPreviewCommunityId(null)}
                  aria-label="Close community preview"
                  className="p-1.5 rounded-xl bg-black/50 hover:bg-black/80 border border-white/15 text-white"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              </div>
              <div className="relative z-10">
                <h2 className="text-xl font-bold text-white">{previewCommunity.name}</h2>
                <p className="text-xs text-white/80">
                  {previewCommunity.members.toLocaleString()} members · {previewCommunity.activeNow} active now
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm text-zinc-300 leading-relaxed">{previewCommunity.description}</p>

              {/* Active Channels */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300">Active Channels</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {previewCommunity.channels.map((ch) => (
                    <button
                      key={ch.name}
                      onClick={() => notify(`Opening #${ch.name} in ${previewCommunity.name}`)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-violet-500/20 border border-white/[0.08] text-xs text-zinc-200 transition-colors"
                    >
                      <span className="inline-flex items-center gap-1 font-medium">
                        <HashIcon className="w-3 h-3 text-violet-400" />
                        {ch.name}
                      </span>
                      <span className="text-[10px] text-zinc-500">{ch.active}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Rules & Provenance */}
              <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.07] space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <ShieldCheckIcon className="w-3.5 h-3.5" />
                  <span>Community Guidelines & Provenance</span>
                </div>
                <ul className="space-y-1.5">
                  {previewCommunity.rules.map((r, i) => (
                    <li key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
                <button
                  onClick={() => handleToggleJoin(null, previewCommunity.id)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    previewCommunity.joined
                      ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-300'
                      : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:brightness-110'
                  }`}
                >
                  {previewCommunity.joined ? 'Joined · Leave Circle' : 'Join Community'}
                </button>
                <button
                  onClick={() => setPreviewCommunityId(null)}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Community Modal */}
      {showCreateModal && (
        <div
          onClick={() => setShowCreateModal(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleCreateCommunity}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#0b0b13]/95 border border-white/15 backdrop-blur-2xl shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Create Community</h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Community Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., Creative Coders Lab"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as Exclude<CategoryFilter, 'All'>)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#11111b] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  >
                    {CATEGORY_CHIPS.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">Privacy</label>
                  <select
                    value={newPrivacy}
                    onChange={(e) => setNewPrivacy(e.target.value as 'Public' | 'Private')}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#11111b] border border-white/[0.1] text-xs text-white focus:outline-none focus:border-violet-400/50"
                  >
                    <option value="Public">Public</option>
                    <option value="Private">Private</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="What brings builders together in this circle?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 resize-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">Banner Theme</label>
                <div className="flex items-center gap-2">
                  {(['violet', 'emerald', 'fuchsia', 'cyan'] as ThemeKey[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewTheme(t)}
                      className={`flex-1 py-2 rounded-xl text-[11px] font-semibold capitalize border transition-all ${
                        newTheme === t
                          ? `${THEME_STYLES[t].pill} ring-2 ring-white/30`
                          : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:brightness-110 shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)]"
              >
                Create Circle
              </button>
            </div>
          </form>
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
