'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Search as SidebarSearchIcon,
  Layers,
  User as SidebarUserIcon,
  Eye,
  Shield,
  Sparkles as SidebarSparklesIcon,
  Compass,
  Film,
  Users,
  Bell,
  Palette,
  Accessibility,
  Globe,
  Lock,
  Link2,
  Database,
  HelpCircle,
  LifeBuoy,
  Pin,
  PinOff,
  SlidersHorizontal,
} from 'lucide-react';

const SETTINGS_SIDEBAR_CATEGORIES = [
  { id: 'Overview', label: 'Overview', icon: Layers },
  { id: 'Account Centre', label: 'Account Centre', icon: SidebarUserIcon },
  { id: 'Privacy & Audience', label: 'Privacy & Audience', icon: Eye },
  { id: 'Security', label: 'Security', icon: Shield },
  { id: 'Interests', label: 'Interests', icon: Compass },
  { id: 'StoryForge', label: 'StoryForge', icon: Film },
  { id: 'Notifications', label: 'Notifications', icon: Bell },
  { id: 'Content & Feed', label: 'Content & Feed', icon: SlidersHorizontal },
  { id: 'Accessibility', label: 'Accessibility', icon: Accessibility },
  { id: 'Language & Region', label: 'Language & Region', icon: Globe },
  { id: 'Contact Support', label: 'Contact Support', icon: LifeBuoy },
];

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
const ChevronRightIcon = (p: IconProps) => <Icon {...p} d="M9 18l6-6-6-6" />;
const SparklesIcon = (p: IconProps) => (
  <Icon {...p} d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
);
const PinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z" />
  </Icon>
);
const SearchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);
const ShieldIcon = (p: IconProps) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const LinkIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </Icon>
);
const LockIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </Icon>
);
const EyeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);
const DownloadIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </Icon>
);
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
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
const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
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
const MonitorIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </Icon>
);
const SmartphoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </Icon>
);
const LaptopIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
  </Icon>
);
const AlertTriangleIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </Icon>
);
const KeyIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </Icon>
);
const VerifiedIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 2l2.4 2.1 3.2-.3 1 3.1 2.8 1.6-1 3.1 1 3.1-2.8 1.6-1 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-1-3.1-2.8-1.6 1-3.1-1-3.1 2.8-1.6 1-3.1 3.2.3L12 2z" fill="currentColor" />
    <path d="M9 12l2 2 4-4" stroke="#050508" strokeWidth="2.2" />
  </Icon>
);

// ---------- Types & Seed Data ----------
type SectionId = 'identity' | 'connected' | 'security' | 'privacy' | 'focus';
type VisibilityMode = 'Public' | 'Followers Only' | 'Private';
type FocusMode = 'Create' | 'Deep Work' | 'Learn' | 'Rest';

interface ConnectedAccount {
  id: string;
  name: string;
  handle: string;
  connected: boolean;
  permission: string;
  gradient: string;
  initials: string;
}

interface ActiveSession {
  id: string;
  device: string;
  client: string;
  location: string;
  lastActive: string;
  current?: boolean;
  icon: 'windows' | 'iphone' | 'mac';
}

const NAV_ITEMS = [
  { id: 'Home', label: 'Home', href: '/home', icon: HomeIcon },
  { id: 'StoryForge', label: 'StoryForge', href: '/storyforge', icon: FilmIcon },
  { id: 'Explore', label: 'Explore', href: '/explore', icon: CompassIcon },
  { id: 'Reels', label: 'Reels', href: '/reels', icon: BookIcon },
  { id: 'Create', label: 'Create', href: '/create', icon: PlusSquareIcon },
  { id: 'Connect', label: 'Connect', href: '/connect', icon: UsersIcon },
  { id: 'Messages', label: 'Messages', href: '/messages', icon: MessageIcon },
  { id: 'Notifications', label: 'Notifications', href: '/notifications', icon: BellIcon },
  { id: 'Profile', label: 'Profile', href: '/profile', icon: UserIcon },
  { id: 'Settings', label: 'Settings', href: '/settings', icon: SettingsIcon, active: true },
];

const SECTIONS: { id: SectionId; label: string; desc: string; icon: React.FC<IconProps>; keywords: string[] }[] = [
  {
    id: 'identity',
    label: 'Identity & Profile',
    desc: 'Display name, handle, bio & public card',
    icon: UserIcon,
    keywords: ['name', 'handle', 'bio', 'pronouns', 'location', 'website', 'email', 'profile', 'avatar'],
  },
  {
    id: 'connected',
    label: 'Connected Accounts',
    desc: 'Google, GitHub, Instagram & Apple sync',
    icon: LinkIcon,
    keywords: ['google', 'github', 'instagram', 'apple', 'youtube', 'oauth', 'sync', 'connect'],
  },
  {
    id: 'security',
    label: 'Security & Devices',
    desc: 'Password, 2FA & active sessions',
    icon: ShieldIcon,
    keywords: ['password', '2fa', 'two factor', 'authenticator', 'recovery', 'devices', 'session', 'sign out'],
  },
  {
    id: 'privacy',
    label: 'Data & Privacy',
    desc: 'Visibility, indexing, export & danger zone',
    icon: LockIcon,
    keywords: ['visibility', 'public', 'private', 'activity', 'indexing', 'download', 'json', 'export', 'deactivate', 'delete'],
  },
  {
    id: 'focus',
    label: 'Active Focus',
    desc: 'Live presence & notification rhythm',
    icon: SparklesIcon,
    keywords: ['focus', 'create', 'deep work', 'learn', 'rest', 'status', 'presence'],
  },
];

const INITIAL_ACCOUNTS: ConnectedAccount[] = [
  {
    id: 'google',
    name: 'Google',
    handle: 'vybeofficial@gmail.com',
    connected: true,
    permission: 'Single sign-on & calendar focus sync',
    gradient: 'from-blue-500 to-cyan-500',
    initials: 'G',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@vybe-studio',
    connected: true,
    permission: 'Open-source provenance & repo badges',
    gradient: 'from-zinc-600 to-slate-800',
    initials: 'GH',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@vybeofficial',
    connected: false,
    permission: 'Cross-post StoryForge teasers (opt-in)',
    gradient: 'from-fuchsia-500 to-orange-500',
    initials: 'IG',
  },
  {
    id: 'apple',
    name: 'Apple ID',
    handle: 'Hide My Email · Active',
    connected: true,
    permission: 'Passkey sign-in across Apple devices',
    gradient: 'from-zinc-300 to-zinc-600',
    initials: 'A',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: 'Not linked',
    connected: false,
    permission: 'Import chapters & audio stem credits',
    gradient: 'from-rose-500 to-red-600',
    initials: 'YT',
  },
];

const INITIAL_SESSIONS: ActiveSession[] = [
  {
    id: 's1',
    device: 'Windows',
    client: 'Chrome 132 (Current Device)',
    location: 'Coimbatore, India',
    lastActive: 'Active now',
    current: true,
    icon: 'windows',
  },
  {
    id: 's2',
    device: 'iPhone 16 Pro',
    client: 'VYBE iOS App',
    location: 'Bengaluru, India',
    lastActive: '18 minutes ago',
    icon: 'iphone',
  },
  {
    id: 's3',
    device: 'MacBook Air',
    client: 'Safari 18',
    location: 'San Francisco, USA',
    lastActive: '2 days ago',
    icon: 'mac',
  },
];

const FOCUS_OPTIONS: {
  id: FocusMode;
  label: string;
  tagline: string;
  dotClass: string;
  badgeClass: string;
  perks: string[];
}[] = [
  {
    id: 'Create',
    label: 'Create',
    tagline: 'Open for StoryForge collabs & live feedback',
    dotClass: 'bg-emerald-400 shadow-[0_0_8px_#34d399]',
    badgeClass: 'text-emerald-300',
    perks: ['Direct messages enabled', 'Collab requests highlighted', 'Low-distraction feed'],
  },
  {
    id: 'Deep Work',
    label: 'Deep Work',
    tagline: 'Batch non-urgent notifications silently',
    dotClass: 'bg-violet-400 shadow-[0_0_8px_#a78bfa]',
    badgeClass: 'text-violet-300',
    perks: ['Digest every 3 hours', 'Auto-mute group pings', 'Calm reading mode'],
  },
  {
    id: 'Learn',
    label: 'Learn',
    tagline: 'Prioritize tutorials, stems & essays',
    dotClass: 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]',
    badgeClass: 'text-cyan-300',
    perks: ['SlowMedia essays first', 'Hide short-form autoplay', 'Bookmark reminders'],
  },
  {
    id: 'Rest',
    label: 'Rest',
    tagline: 'Pause social signals & protect your evening',
    dotClass: 'bg-amber-400 shadow-[0_0_8px_#fbbf24]',
    badgeClass: 'text-amber-300',
    perks: ['All push alerts paused', 'Gentle auto-reply', 'Mindful return banner'],
  },
];

export default function AccountCentrePage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<SectionId>('identity');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Identity & Profile form state
  const [displayName, setDisplayName] = useState('Vybeofficial');
  const [handle, setHandle] = useState('vybeofficial');
  const [bio, setBio] = useState('Building calm, ethical, high-craft digital spaces for curious minds.');
  const [location, setLocation] = useState('San Francisco, CA');
  const [website, setWebsite] = useState('https://vybe.social');
  const [pronouns, setPronouns] = useState('they/them');

  // Connected Accounts state
  const [accounts, setAccounts] = useState<ConnectedAccount[]>(INITIAL_ACCOUNTS);

  // Security & Devices state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [sessions, setSessions] = useState<ActiveSession[]>(INITIAL_SESSIONS);

  // Data & Privacy state
  const [visibility, setVisibility] = useState<VisibilityMode>('Public');
  const [activityStatus, setActivityStatus] = useState(true);
  const [searchIndexing, setSearchIndexing] = useState(false);

  // Active Focus state
  const [focusMode, setFocusMode] = useState<FocusMode>('Create');

  // Hidden Left-Edge Auto-Reveal Pinnable Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const [sidebarQuery, setSidebarQuery] = useState('');
  const filteredSidebarItems = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return SETTINGS_SIDEBAR_CATEGORIES;
    return SETTINGS_SIDEBAR_CATEGORIES.filter((c) => c.label.toLowerCase().includes(q));
  }, [sidebarQuery]);
  const hideTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);

  // Toast Notification
  const [toast, setToast] = useState<string | null>(null);
  const notify = useCallback((msg: string) => setToast(msg), []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Cmd/Ctrl+K shortcut to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Filtered sections via top search bar
  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.filter(
      (s) =>
        s.label.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.keywords.some((k) => k.includes(q))
    );
  }, [searchQuery]);

  // Auto-select first matching section when searching
  useEffect(() => {
    if (searchQuery.trim() && filteredSections.length > 0 && !filteredSections.some((s) => s.id === activeSection)) {
      setActiveSection(filteredSections[0]!.id);
    }
  }, [searchQuery, filteredSections, activeSection]);

  // Dynamic Account Health Score
  const healthScore = useMemo(() => {
    let score = 68;
    if (twoFactorEnabled) score += 16;
    if (accounts.filter((a) => a.connected).length >= 2) score += 8;
    if (!searchIndexing) score += 4;
    if (displayName.trim() && bio.trim()) score += 4;
    return Math.min(100, score);
  }, [twoFactorEnabled, accounts, searchIndexing, displayName, bio]);

  const cleanHandle = handle.replace(/^@+/, '').trim() || 'vybeofficial';
  const handleAvailable = cleanHandle.length >= 3 && !['admin', 'vybe', 'root'].includes(cleanHandle.toLowerCase());
  const currentFocus = FOCUS_OPTIONS.find((f) => f.id === focusMode) || FOCUS_OPTIONS[0]!;
  const avatarInitials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'VO';

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    notify('Profile saved & synced across VYBE');
  };

  const toggleAccount = (id: string) => {
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id !== id) return acc;
        const next = !acc.connected;
        notify(next ? `${acc.name} connected` : `${acc.name} disconnected`);
        return {
          ...acc,
          connected: next,
          handle: next ? (acc.handle === 'Not linked' ? `@${cleanHandle}` : acc.handle) : 'Not linked',
        };
      })
    );
  };

  const revokeSession = (id: string, device: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    notify(`Signed out of ${device}`);
  };

  const handleDownloadData = () => {
    const payload = {
      profile: { displayName, handle: `@${cleanHandle}`, bio, location, website, pronouns },
      focusMode,
      privacy: { visibility, activityStatus, searchIndexing },
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vybe-data-${cleanHandle}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported your VYBE data archive (JSON)');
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

  const ringCircumference = 2 * Math.PI * 19;
  const ringOffset = ringCircumference - (healthScore / 100) * ringCircumference;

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
          className="absolute -top-44 -left-32 w-[540px] h-[540px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.24) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-[25%] right-[-100px] w-[480px] h-[480px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.18) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-120px] left-[35%] w-[440px] h-[440px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)' }}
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
        className={`fixed left-0 top-0 h-screen w-72 z-50 flex flex-col border-r border-white/[0.08] transition-transform duration-300 ease-out shadow-[24px_0_80px_rgba(0,0,0,0.9)] ${
          isSidebarVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(13,13,22,0.94) 0%, rgba(5,5,9,0.97) 100%)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
        }}
      >
        <div className="p-4 border-b border-white/[0.07]">
          <div className="flex items-center justify-between mb-3.5">
            <button
              onClick={() => router.push('/home')}
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>

            <button
              onClick={() => setSidebarPinned((p) => !p)}
              title={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar open'}
              aria-label={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar'}
              className={`p-1.5 rounded-lg border transition-all ${
                sidebarPinned
                  ? 'bg-violet-500/15 border-violet-400/35 text-violet-300'
                  : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {sidebarPinned ? <Pin className="w-3.5 h-3.5" /> : <PinOff className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="relative">
            <SidebarSearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={sidebarQuery}
              onChange={(e) => setSidebarQuery(e.target.value)}
              placeholder="Search settings…"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white/25"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {filteredSidebarItems.map((cat) => {
            const CatIcon = cat.icon;
            const active = cat.id === 'Account Centre';
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                  if (cat.id !== 'Account Centre') {
                    if (cat.id === 'Privacy & Audience') router.push('/settings/privacy');
                    else if (cat.id === 'Security') router.push('/settings/security');
                    else if (cat.id === 'Interests') router.push('/settings/interests');
                    else if (cat.id === 'Notifications') router.push('/settings/notifications');
                    else router.push('/settings');
                  }
                }}
                className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all text-left ${
                  active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                }`}
                style={
                  active
                    ? {
                        background: 'linear-gradient(90deg, rgba(124, 58, 237, 0.28) 0%, rgba(124, 58, 237, 0.08) 100%)',
                        boxShadow: 'inset 0 0 0 1px rgba(124, 58, 237, 0.35)',
                      }
                    : undefined
                }
              >
                {active && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
                    style={{ backgroundColor: '#7C3AED', boxShadow: '0 0 12px #7C3AED' }}
                  />
                )}
                <CatIcon className={`w-4 h-4 shrink-0 ${active ? 'text-violet-300' : 'text-zinc-500'}`} />
                <span className="truncate">{cat.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-white/[0.07]">
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-white/[0.03]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white shrink-0">
              {avatarInitials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{displayName}</p>
              <p className="text-[10px] text-zinc-400 truncate">@{cleanHandle}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[252px]' : 'pl-0'}`}>
        {/* Sticky Frosted Top Bar */}
        <header className="sticky top-0 z-30 pt-3 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-2xl bg-[#090910]/80 border border-white/[0.08] backdrop-blur-2xl px-3.5 sm:px-5 h-16 flex items-center justify-between gap-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                onClick={keepOpen}
                aria-label="Open VYBE navigation"
                className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 hover:bg-violet-500/25 transition-colors shrink-0"
              >
                <SparklesIcon className="w-4 h-4" />
              </button>
              <div className="hidden sm:flex items-center gap-1.5 text-xs min-w-0">
                <span className="text-zinc-400 truncate">Settings &amp; Activity</span>
                <ChevronRightIcon className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                <span className="font-semibold text-white truncate">Account Centre</span>
              </div>
              <span className="sm:hidden text-xs font-semibold text-white truncate">Account Centre</span>
            </div>

            <div className="flex-1 max-w-md relative hidden md:block">
              <SearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search settings..."
                className="w-full pl-9 pr-12 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.1] text-[10px] font-medium text-zinc-400">
                ⌘K
              </kbd>
            </div>

            <button
              onClick={() => setActiveSection('focus')}
              className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors shrink-0"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white shadow-inner">
                {avatarInitials}
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-[11px] font-semibold text-white">
                  {displayName} <span className="text-zinc-500 font-normal">· @{cleanHandle}</span>
                </p>
                <p className={`text-[10px] flex items-center gap-1.5 font-medium ${currentFocus.badgeClass}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${currentFocus.dotClass}`} />
                  <span>Focus: {focusMode}</span>
                </p>
              </div>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Account Centre</h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Manage your {displayName} identity, connected platforms, security, and privacy controls.
              </p>
            </div>
            <button
              onClick={() => router.push('/settings')}
              className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>
          </div>

          <div className="relative md:hidden">
            <SearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search settings..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Inner Sub-Navigation Rail */}
            <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
              <div className="rounded-3xl p-2.5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-1">
                {filteredSections.length === 0 ? (
                  <p className="px-3 py-6 text-center text-xs text-zinc-500">No settings match &ldquo;{searchQuery}&rdquo;</p>
                ) : (
                  filteredSections.map((sec) => {
                    const SecIcon = sec.icon;
                    const active = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => setActiveSection(sec.id)}
                        className={`w-full flex items-start gap-3 p-3 rounded-2xl text-left transition-all border ${
                          active
                            ? 'bg-gradient-to-r from-violet-600/20 to-indigo-600/10 border-violet-500/35 text-white shadow-[0_6px_24px_-8px_rgba(124,58,237,0.35)]'
                            : 'bg-transparent border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                        }`}
                      >
                        <div
                          className={`mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            active ? 'bg-violet-500/25 text-violet-300' : 'bg-white/[0.04] text-zinc-500'
                          }`}
                        >
                          <SecIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold truncate">{sec.label}</p>
                          <p className="text-[11px] text-zinc-400 leading-snug mt-0.5">{sec.desc}</p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="rounded-3xl p-4 bg-gradient-to-br from-emerald-500/10 via-white/[0.025] to-violet-600/10 border border-white/[0.08] backdrop-blur-2xl flex items-center gap-3.5">
                <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                  <svg className="w-12 h-12 -rotate-90" viewBox="0 0 46 46">
                    <circle cx="23" cy="23" r="19" stroke="rgba(255,255,255,0.08)" strokeWidth="4" fill="none" />
                    <circle
                      cx="23"
                      cy="23"
                      r="19"
                      stroke={healthScore >= 90 ? '#34d399' : '#a78bfa'}
                      strokeWidth="4"
                      fill="none"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />
                  </svg>
                  <span className="absolute text-[11px] font-bold text-white">{healthScore}%</span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white">Account Health</p>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    {healthScore >= 90 ? 'Protected · Strong posture' : 'Review 2FA & privacy'}
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Main Section Panel */}
            <section className="lg:col-span-8 xl:col-span-9 space-y-5">
              {activeSection === 'identity' && (
                <>
                  <div className="rounded-3xl overflow-hidden bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)]">
                    <div
                      className="h-24 relative overflow-hidden"
                      style={{ background: 'linear-gradient(125deg, #2e1065 0%, #0f172a 55%, #312e81 100%)' }}
                    >
                      <div className="absolute -top-8 right-12 w-52 h-52 rounded-full blur-[70px]" style={{ background: 'rgba(139, 92, 246, 0.55)' }} />
                      <span className="absolute top-3 right-4 px-2.5 py-1 rounded-full bg-black/45 border border-white/15 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-violet-200">
                        Live Preview
                      </span>
                    </div>
                    <div className="px-5 sm:px-6 pb-5 -mt-9 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div className="flex items-end gap-4 min-w-0">
                        <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl p-[2.5px] bg-gradient-to-br from-violet-400 via-fuchsia-400 to-cyan-400 shadow-[0_10px_30px_rgba(124,58,237,0.45)] shrink-0">
                          <div className="w-full h-full rounded-[13px] bg-[#0c0c16] flex items-center justify-center text-xl font-extrabold text-white">
                            {avatarInitials}
                          </div>
                        </div>
                        <div className="min-w-0 pb-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h2 className="text-lg font-extrabold text-white truncate">{displayName || 'Your Name'}</h2>
                            <VerifiedIcon className="w-4 h-4 text-violet-400 shrink-0" />
                            {pronouns && (
                              <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-medium text-zinc-300">
                                {pronouns}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-400 truncate">@{cleanHandle}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-zinc-400 pb-0.5">
                        {location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPinIcon className="w-3.5 h-3.5 text-zinc-500" /> {location}
                          </span>
                        )}
                        {website && (
                          <span className="inline-flex items-center gap-1 text-violet-300">
                            <GlobeIcon className="w-3.5 h-3.5" /> {website.replace(/^https?:\/\//, '')}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="px-5 sm:px-6 pb-5">
                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed max-w-2xl">
                        {bio || 'Tell people what you are crafting on VYBE.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.08] flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-violet-500/15 text-violet-300 flex items-center justify-center shrink-0">
                        <VerifiedIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">Creator Status</p>
                        <p className="text-xs font-semibold text-white truncate">Verified Creator</p>
                      </div>
                    </div>
                    <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.08] flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center shrink-0">
                        <CalendarIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">Member Since</p>
                        <p className="text-xs font-semibold text-white truncate">December 2026</p>
                      </div>
                    </div>
                    <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.08] flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0">
                        <MailIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">Primary Email</p>
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-semibold text-white truncate">hi@vybe.social</p>
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-[9px] font-bold text-emerald-300 shrink-0">
                            Verified
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <form
                    onSubmit={handleSaveProfile}
                    className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-white">Identity Details</h3>
                        <p className="text-xs text-zinc-400">Changes reflect immediately in the live preview above.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">Display Name</label>
                        <input
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-[11px] font-medium text-zinc-400">Handle</label>
                          <span
                            className={`text-[10px] font-semibold inline-flex items-center gap-1 ${
                              handleAvailable ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            <CheckIcon className="w-3 h-3" /> {handleAvailable ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-zinc-500">@</span>
                          <input
                            value={cleanHandle}
                            onChange={(e) => setHandle(e.target.value.replace(/^@+/, ''))}
                            className="w-full pl-8 pr-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-[11px] font-medium text-zinc-400">Bio</label>
                        <span className={`text-[10px] font-medium ${bio.length > 150 ? 'text-amber-400' : 'text-zinc-500'}`}>
                          {bio.length} / 160
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        maxLength={160}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">Location</label>
                        <input
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-sm text-white focus:outline-none focus:border-violet-400/50"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">Website URL</label>
                        <input
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-sm text-white focus:outline-none focus:border-violet-400/50"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">Pronouns</label>
                        <input
                          value={pronouns}
                          onChange={(e) => setPronouns(e.target.value)}
                          placeholder="e.g. she/her"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-sm text-white focus:outline-none focus:border-violet-400/50"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/[0.07]">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(124,58,237,0.7)] transition-all"
                      >
                        Save Profile
                      </button>
                    </div>
                  </form>
                </>
              )}

              {activeSection === 'connected' && (
                <div className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-5">
                  <div>
                    <h2 className="text-base font-bold text-white">Connected Accounts</h2>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Control cross-platform sign-in, creator provenance, and optional sync permissions.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {accounts.map((acc) => (
                      <div
                        key={acc.id}
                        className="rounded-2xl p-4 bg-white/[0.025] hover:bg-white/[0.045] border border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${acc.gradient} flex items-center justify-center text-xs font-extrabold text-white shadow-lg shrink-0`}
                          >
                            {acc.initials}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-white">{acc.name}</p>
                              {acc.connected && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-semibold text-emerald-300">
                                  Connected
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-300 truncate">{acc.handle}</p>
                            <p className="text-[11px] text-zinc-500 truncate mt-0.5">{acc.permission}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleAccount(acc.id)}
                          className={`self-start sm:self-center px-4 py-2 rounded-xl text-xs font-semibold transition-all border shrink-0 ${
                            acc.connected
                              ? 'bg-white/[0.04] hover:bg-rose-500/15 border-white/[0.1] hover:border-rose-400/30 text-zinc-300 hover:text-rose-300'
                              : 'bg-gradient-to-r from-violet-600 to-indigo-600 border-transparent text-white hover:brightness-110 shadow-[0_6px_18px_-4px_rgba(124,58,237,0.6)]'
                          }`}
                        >
                          {acc.connected ? 'Disconnect' : 'Connect'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'security' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl flex flex-col justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/15 text-violet-300 flex items-center justify-center shrink-0">
                          <KeyIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white">Password</h3>
                          <p className="text-xs text-zinc-400 mt-0.5">Last updated 42 days ago · Strong entropy</p>
                        </div>
                      </div>
                      <button
                        onClick={() => notify('Password update flow opened')}
                        className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-white transition-colors"
                      >
                        Change Password
                      </button>
                    </div>

                    <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl flex flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0">
                            <ShieldIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-white">Two-Factor Auth (2FA)</h3>
                            <p className="text-xs text-zinc-400 mt-0.5">
                              {twoFactorEnabled ? 'Protected by Authenticator App' : 'Recommended for creator accounts'}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setTwoFactorEnabled((v) => !v);
                            notify(!twoFactorEnabled ? '2FA enabled' : '2FA disabled');
                          }}
                          aria-label="Toggle 2FA"
                          className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                            twoFactorEnabled ? 'bg-violet-600' : 'bg-white/15'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                              twoFactorEnabled ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                      <button
                        onClick={() => notify('8 recovery codes copied securely')}
                        className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-zinc-200 transition-colors"
                      >
                        View Recovery Codes
                      </button>
                    </div>
                  </div>

                  <div className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-bold text-white">Active Sessions</h3>
                        <p className="text-xs text-zinc-400">Devices currently signed in to @{cleanHandle}</p>
                      </div>
                      <span className="text-xs font-semibold text-violet-300">{sessions.length} active</span>
                    </div>
                    <div className="space-y-3">
                      {sessions.map((s) => (
                        <div
                          key={s.id}
                          className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3.5">
                            <div className="w-10 h-10 rounded-xl bg-white/[0.05] text-zinc-300 flex items-center justify-center shrink-0">
                              {s.icon === 'windows' ? (
                                <MonitorIcon className="w-4 h-4" />
                              ) : s.icon === 'iphone' ? (
                                <SmartphoneIcon className="w-4 h-4" />
                              ) : (
                                <LaptopIcon className="w-4 h-4" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-semibold text-white">
                                  {s.device} · {s.client}
                                </p>
                                {s.current && (
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-[10px] font-semibold text-emerald-300">
                                    This device
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-zinc-400">
                                {s.location} · {s.lastActive}
                              </p>
                            </div>
                          </div>
                          {!s.current && (
                            <button
                              onClick={() => revokeSession(s.id, s.device)}
                              className="self-start sm:self-center px-3.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-rose-500/15 border border-white/[0.1] hover:border-rose-400/30 text-xs font-semibold text-zinc-300 hover:text-rose-300 transition-colors"
                            >
                              Sign Out
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'privacy' && (
                <div className="space-y-5">
                  <div className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-5">
                    <div>
                      <h2 className="text-base font-bold text-white">Consent-First Privacy</h2>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Decide how your profile, presence, and archive are discovered across the web.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                        <EyeIcon className="w-4 h-4 text-violet-400" />
                        <span>Profile Visibility</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-black/40 border border-white/[0.08]">
                        {(['Public', 'Followers Only', 'Private'] as VisibilityMode[]).map((mode) => (
                          <button
                            key={mode}
                            onClick={() => {
                              setVisibility(mode);
                              notify(`Visibility set to ${mode}`);
                            }}
                            className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                              visibility === mode
                                ? 'bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]'
                                : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="divide-y divide-white/[0.07]">
                      <div className="py-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">Activity Status</p>
                          <p className="text-xs text-zinc-400">Let mutual connections see when you are online in Messages.</p>
                        </div>
                        <button
                          onClick={() => setActivityStatus((v) => !v)}
                          aria-label="Toggle activity status"
                          className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                            activityStatus ? 'bg-violet-600' : 'bg-white/15'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                              activityStatus ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>

                      <div className="py-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">Search Engine Indexing</p>
                          <p className="text-xs text-zinc-400">Allow external search engines to link to your public profile.</p>
                        </div>
                        <button
                          onClick={() => setSearchIndexing((v) => !v)}
                          aria-label="Toggle search engine indexing"
                          className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                            searchIndexing ? 'bg-violet-600' : 'bg-white/15'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                              searchIndexing ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl p-4 bg-white/[0.03] border border-white/[0.08]">
                      <div>
                        <p className="text-sm font-semibold text-white">Export Your Data</p>
                        <p className="text-xs text-zinc-400">Download a portable JSON copy of your profile &amp; preferences.</p>
                      </div>
                      <button
                        onClick={handleDownloadData}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-semibold text-white transition-colors shrink-0"
                      >
                        <DownloadIcon className="w-3.5 h-3.5" />
                        <span>Download My Data (JSON)</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-3xl p-5 bg-rose-500/[0.04] border border-rose-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
                        <AlertTriangleIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-rose-200">Danger Zone</h3>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Temporarily deactivate your account. Your posts stay hidden until you return.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => notify('Deactivation confirmation step opened')}
                      className="self-start sm:self-center px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-semibold text-rose-200 transition-colors shrink-0"
                    >
                      Deactivate Account
                    </button>
                  </div>
                </div>
              )}

              {activeSection === 'focus' && (
                <div className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-white">Active Focus Mode</h2>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Updates your live presence chip in the top bar and tunes notification cadence.
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${currentFocus.badgeClass}`}>
                      <span className={`w-2 h-2 rounded-full ${currentFocus.dotClass}`} /> Currently: {focusMode}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {FOCUS_OPTIONS.map((opt) => {
                      const active = focusMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setFocusMode(opt.id);
                            notify(`Focus mode switched to ${opt.label}`);
                          }}
                          className={`rounded-2xl p-5 text-left transition-all border space-y-3 ${
                            active
                              ? 'bg-gradient-to-br from-violet-600/20 via-white/[0.04] to-indigo-600/15 border-violet-500/45 shadow-[0_12px_30px_-10px_rgba(124,58,237,0.4)]'
                              : 'bg-white/[0.02] hover:bg-white/[0.045] border-white/[0.07]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                              <span className={`w-2.5 h-2.5 rounded-full ${opt.dotClass}`} />
                              {opt.label}
                            </span>
                            {active && (
                              <span className="px-2 py-0.5 rounded-full bg-violet-500/25 text-[10px] font-semibold text-violet-200">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed">{opt.tagline}</p>
                          <ul className="space-y-1 pt-1">
                            {opt.perks.map((perk) => (
                              <li key={perk} className="text-[11px] text-zinc-300 flex items-center gap-1.5">
                                <CheckIcon className="w-3 h-3 text-violet-400 shrink-0" />
                                <span>{perk}</span>
                              </li>
                            ))}
                          </ul>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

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
