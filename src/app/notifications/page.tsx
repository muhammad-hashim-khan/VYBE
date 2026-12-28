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

const StarPrismIcon = ({ className = 'w-4 h-4', filled = true }: { className?: string; filled?: boolean }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="notifPrismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c4b5fd" />
        <stop offset="50%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <path
      d="M12 2.2C12.7 7.6 16.4 11.3 21.8 12C16.4 12.7 12.7 16.4 12 21.8C11.3 16.4 7.6 12.7 2.2 12C7.6 11.3 11.3 7.6 12 2.2Z"
      fill={filled ? 'url(#notifPrismGrad)' : 'none'}
      stroke={filled ? 'url(#notifPrismGrad)' : 'currentColor'}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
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
const UserPlusIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <line x1="20" y1="8" x2="20" y2="14" />
    <line x1="23" y1="11" x2="17" y2="11" />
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
const CheckCheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M18 6L7 17l-5-5" />
    <path d="M22 10l-7.5 7.5L13 16" />
  </Icon>
);
const TrashIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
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
const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 6l-10 7L2 6" />
  </Icon>
);
const ShieldIcon = (p: IconProps) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const SendIcon = (p: IconProps) => (
  <Icon {...p}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </Icon>
);
const XIcon = (p: IconProps) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />;
const MoonIcon = (p: IconProps) => <Icon {...p} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />;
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
const BookmarkIcon = (p: IconProps) => <Icon {...p} d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />;
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;

// ---------- Types & Seed Data ----------
type FilterTab = 'All' | 'Unread' | 'Reactions' | 'Comments' | 'Followers' | 'Invitations' | 'System';
type TimeGroup = 'TODAY' | 'YESTERDAY' | 'EARLIER';

interface NotificationItem {
  id: string;
  group: TimeGroup;
  type: 'reaction' | 'comment' | 'follower' | 'invitation' | 'system';
  actor: string;
  handle: string;
  initials: string;
  avatarGradient: string;
  actionText: string;
  snippet?: string;
  time: string;
  unread: boolean;
  thumbnailGradient?: string;
  thumbnailLabel?: string;
  inviteStatus?: 'pending' | 'accepted' | 'declined';
  following?: boolean;
  repliedText?: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    group: 'TODAY',
    type: 'reaction',
    actor: 'Maya Lin',
    handle: '@maya_creative',
    initials: 'ML',
    avatarGradient: 'from-violet-500 to-fuchsia-600',
    actionText: 'sent a VYBE Energy Pulse to your post',
    snippet: '"Wrapped a 60-second short on urban community gardens..."',
    time: '10m ago',
    unread: true,
    thumbnailGradient: 'linear-gradient(135deg, rgba(139,92,246,0.7) 0%, rgba(236,72,153,0.4) 100%)',
    thumbnailLabel: '0:58',
  },
  {
    id: 'n2',
    group: 'TODAY',
    type: 'comment',
    actor: 'Omar K.',
    handle: '@dev_omar',
    initials: 'OK',
    avatarGradient: 'from-cyan-500 to-indigo-600',
    actionText: 'commented on your post',
    snippet: '"Love the consent-first remix approach here!"',
    time: '28m ago',
    unread: true,
  },
  {
    id: 'n3',
    group: 'TODAY',
    type: 'follower',
    actor: 'Nadia Chen',
    handle: '@nadia_lens',
    initials: 'NC',
    avatarGradient: 'from-emerald-500 to-teal-600',
    actionText: 'started following you',
    snippet: 'Creative Photographer • 1.2K followers',
    time: '1h ago',
    unread: true,
    following: false,
  },
  {
    id: 'n4',
    group: 'YESTERDAY',
    type: 'invitation',
    actor: 'Sara V.',
    handle: '@sara_audio',
    initials: 'SV',
    avatarGradient: 'from-amber-500 to-orange-600',
    actionText: 'invited you to collaborate on',
    snippet: 'StoryForge: Late-Night Synth Sessions',
    time: '1d ago',
    unread: false,
    inviteStatus: 'pending',
  },
  {
    id: 'n5',
    group: 'EARLIER',
    type: 'reaction',
    actor: 'Leo M.',
    handle: '@leo_design',
    initials: 'LM',
    avatarGradient: 'from-indigo-500 to-violet-600',
    actionText: 'bookmarked your post to Inspiration',
    snippet: '"Obsidian glass depth study — Series 04"',
    time: '3d ago',
    unread: false,
  },
  {
    id: 'n6',
    group: 'EARLIER',
    type: 'system',
    actor: 'VYBE Wellness',
    handle: '@vybe_system',
    initials: 'VW',
    avatarGradient: 'from-slate-600 to-violet-700',
    actionText: 'Weekly Mindful Screen-Time Summary',
    snippet: 'You spent 24% less time scrolling this week. Keep up the intentional flow!',
    time: '5d ago',
    unread: false,
  },
];

const NAV_ITEMS = [
  { id: 'Home', label: 'Home', href: '/home', icon: HomeIcon },
  { id: 'StoryForge', label: 'StoryForge', href: '/storyforge', icon: FilmIcon },
  { id: 'Explore', label: 'Explore', href: '/explore', icon: CompassIcon },
  { id: 'Reels', label: 'Reels', href: '/reels', icon: BookIcon },
  { id: 'Create', label: 'Create', href: '/create', icon: PlusSquareIcon },
  { id: 'Connect', label: 'Connect', href: '/connect', icon: UsersIcon },
  { id: 'Messages', label: 'Messages', href: '/messages', icon: MessageIcon },
  { id: 'Notifications', label: 'Notifications', href: '/notifications', icon: BellIcon, active: true },
  { id: 'Profile', label: 'Profile', href: '/profile', icon: UserIcon },
  { id: 'Settings', label: 'Settings', href: '/settings', icon: SettingsIcon },
];

const FILTER_TABS: FilterTab[] = ['All', 'Unread', 'Reactions', 'Comments', 'Followers', 'Invitations', 'System'];

const TYPE_META: Record<
  NotificationItem['type'],
  { bar: string; badgeBg: string; iconColor: string; label: string }
> = {
  reaction: {
    bar: 'bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.85)]',
    badgeBg: 'bg-violet-600 border-violet-400/50',
    iconColor: 'text-violet-300',
    label: 'Energy Pulse',
  },
  comment: {
    bar: 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]',
    badgeBg: 'bg-cyan-600 border-cyan-300/50',
    iconColor: 'text-cyan-300',
    label: 'Comment',
  },
  follower: {
    bar: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]',
    badgeBg: 'bg-emerald-600 border-emerald-300/50',
    iconColor: 'text-emerald-300',
    label: 'Follower',
  },
  invitation: {
    bar: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]',
    badgeBg: 'bg-amber-600 border-amber-300/50',
    iconColor: 'text-amber-300',
    label: 'Collab Invite',
  },
  system: {
    bar: 'bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.8)]',
    badgeBg: 'bg-indigo-600 border-indigo-300/50',
    iconColor: 'text-indigo-300',
    label: 'System',
  },
};

export default function NotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [quietMode, setQuietMode] = useState(false);
  const [consentFilter, setConsentFilter] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);

  // Inline reply state
  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  // Notification Preferences
  const [prefs, setPrefs] = useState({
    energyPulses: true,
    comments: true,
    followers: true,
    collabInvites: true,
    wellnessDigest: true,
    quietHours: false,
  });

  // Hidden Auto-Reveal Sidebar State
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

  // Sidebar Hover Logic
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

  // Dynamic Counts
  const unreadCount = notifications.filter((n) => n.unread).length;
  const energyTodayCount = notifications.filter((n) => n.group === 'TODAY' && n.type === 'reaction').length;
  const newFollowersCount = notifications.filter((n) => n.type === 'follower').length;
  const pendingInvitesCount = notifications.filter((n) => n.type === 'invitation' && n.inviteStatus === 'pending').length;

  const getTabUnread = (tab: FilterTab) => {
    if (tab === 'All' || tab === 'Unread') return unreadCount;
    const map: Record<string, NotificationItem['type']> = {
      Reactions: 'reaction',
      Comments: 'comment',
      Followers: 'follower',
      Invitations: 'invitation',
      System: 'system',
    };
    return notifications.filter((n) => n.unread && n.type === map[tab]).length;
  };

  // Filtered List
  const filtered = notifications.filter((n) => {
    if (consentFilter && n.type !== 'comment' && n.type !== 'invitation') return false;
    if (activeTab === 'Unread' && !n.unread) return false;
    if (activeTab === 'Reactions' && n.type !== 'reaction') return false;
    if (activeTab === 'Comments' && n.type !== 'comment') return false;
    if (activeTab === 'Followers' && n.type !== 'follower') return false;
    if (activeTab === 'Invitations' && n.type !== 'invitation') return false;
    if (activeTab === 'System' && n.type !== 'system') return false;

    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      n.actor.toLowerCase().includes(q) ||
      n.actionText.toLowerCase().includes(q) ||
      (n.snippet && n.snippet.toLowerCase().includes(q))
    );
  });

  // Actions
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    notify('All notifications marked as read');
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    notify('Notification removed');
  };

  const toggleFollowBack = (id: string, actor: string) => {
    setNotifications((prev) =>
      prev.map((n) => {
        if (n.id !== id) return n;
        const next = !n.following;
        notify(next ? `Now following ${actor}` : `Unfollowed ${actor}`);
        return { ...n, following: next, unread: false };
      })
    );
  };

  const handleInviteDecision = (id: string, status: 'accepted' | 'declined', project: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, inviteStatus: status, unread: false } : n))
    );
    notify(status === 'accepted' ? `Accepted invite to ${project}` : `Declined invite to ${project}`);
  };

  const handleSendReply = (e: React.FormEvent, id: string, actor: string) => {
    e.preventDefault();
    const text = replyDraft.trim();
    if (!text) return;
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, repliedText: text, unread: false } : n))
    );
    setReplyDraft('');
    setReplyOpenId(null);
    notify(`Reply sent to ${actor}`);
  };

  const renderTypeBadgeIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'reaction':
        return <StarPrismIcon className="w-2.5 h-2.5" filled />;
      case 'comment':
        return <MessageIcon className="w-2.5 h-2.5 text-white" />;
      case 'follower':
        return <UserPlusIcon className="w-2.5 h-2.5 text-white" />;
      case 'invitation':
        return <MailIcon className="w-2.5 h-2.5 text-white" />;
      case 'system':
        return <ShieldIcon className="w-2.5 h-2.5 text-white" />;
    }
  };

  const groups: TimeGroup[] = ['TODAY', 'YESTERDAY', 'EARLIER'];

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

      {/* Ambient Obsidian Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 w-[540px] h-[540px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-140px] right-[-80px] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
        />
      </div>

      {/* Left-Edge Auto-Reveal Pinnable Sidebar */}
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
              <p className="text-[10px] uppercase tracking-[0.14em] text-violet-300/80 -mt-0.5">Activity Hub</p>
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
                  if (item.href !== '/notifications') {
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
                {item.active && unreadCount > 0 && (
                  <span className="ml-auto px-2 py-0.5 rounded-full bg-violet-600 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[252px]' : 'pl-0'}`}>
        {/* Sticky Top Header & Single Clean Filter Bar */}
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/80 backdrop-blur-2xl">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-4 pb-0 space-y-4">
            {/* Row 1: Title & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push('/home')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Back to Home</span>
                </button>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">Notifications</h1>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all ${
                      unreadCount > 0
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.6)]'
                        : 'bg-white/[0.06] text-zinc-400 border border-white/10'
                    }`}
                  >
                    {unreadCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                    {unreadCount} unread
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 sm:flex-none sm:w-56">
                  <SearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search notifications..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
                  />
                </div>

                <button
                  onClick={markAllRead}
                  disabled={unreadCount === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-xs font-medium text-zinc-200 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <CheckCheckIcon className="w-3.5 h-3.5 text-violet-400" />
                  <span>Mark all read</span>
                </button>

                <button
                  onClick={() => setShowPrefs(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-violet-500/20 border border-white/[0.09] hover:border-violet-400/40 text-xs font-medium text-zinc-200 hover:text-white transition-all"
                >
                  <SlidersIcon className="w-3.5 h-3.5" />
                  <span>Preferences</span>
                </button>
              </div>
            </div>

            {/* Row 2: Single Clean Filter Bar */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar -mb-px">
              {FILTER_TABS.map((tab) => {
                const active = activeTab === tab;
                const count = getTabUnread(tab);
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span>{tab}</span>
                    {count > 0 && tab !== 'All' && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                          active ? 'bg-violet-500/30 text-violet-200' : 'bg-white/[0.07] text-zinc-400'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                    {active && (
                      <span className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-violet-400 to-indigo-400 shadow-[0_0_10px_#8B5CF6]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Two-Column Command Center Workspace */}
        <main className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Activity Feed */}
          <section className="lg:col-span-8 space-y-6">
            {quietMode && (
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-violet-950/40 border border-violet-500/30 text-xs text-violet-200">
                <div className="flex items-center gap-2">
                  <MoonIcon className="w-4 h-4 text-violet-400" />
                  <span><strong>Quiet Mode is active.</strong> Non-urgent alerts are paused for deep focus.</span>
                </div>
                <button
                  onClick={() => setQuietMode(false)}
                  className="text-[11px] font-semibold underline hover:text-white"
                >
                  Turn off
                </button>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="rounded-3xl p-12 bg-white/[0.025] border border-white/[0.08] text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center text-violet-300">
                  <BellIcon className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-white">You’re all caught up</p>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  No notifications match this filter right now. Try switching tabs or clearing your search.
                </p>
              </div>
            ) : (
              groups.map((group) => {
                const items = filtered.filter((n) => n.group === group);
                if (items.length === 0) return null;

                return (
                  <div key={group} className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                      <span className="text-[11px] font-bold tracking-[0.14em] text-zinc-500">{group}</span>
                      <span className="flex-1 h-px bg-white/[0.06]" />
                    </div>

                    <div className="space-y-2.5">
                      {items.map((item) => {
                        const meta = TYPE_META[item.type];
                        const isReplyOpen = replyOpenId === item.id;

                        return (
                          <article
                            key={item.id}
                            className={`group relative overflow-hidden rounded-2xl p-4 sm:p-5 border backdrop-blur-2xl transition-all ${
                              item.unread
                                ? 'bg-white/[0.04] border-white/[0.12] shadow-[0_12px_40px_-20px_rgba(124,58,237,0.3)]'
                                : 'bg-white/[0.018] border-white/[0.07] hover:bg-white/[0.03]'
                            }`}
                          >
                            {item.unread && (
                              <span className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full ${meta.bar}`} />
                            )}

                            <div className="flex items-start gap-3.5">
                              {/* Avatar + Type Badge */}
                              <div className="relative shrink-0">
                                <div
                                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${item.avatarGradient} flex items-center justify-center text-xs font-bold text-white shadow-lg ring-2 ring-white/10`}
                                >
                                  {item.initials}
                                </div>
                                <span
                                  className={`absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full border-2 border-[#090910] flex items-center justify-center ${meta.badgeBg}`}
                                >
                                  {renderTypeBadgeIcon(item.type)}
                                </span>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0 space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-sm text-zinc-200 leading-snug">
                                    <span className="font-bold text-white">{item.actor}</span>{' '}
                                    <span className="text-zinc-300">{item.actionText}</span>
                                  </p>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <span className="text-[11px] text-zinc-500">{item.time}</span>
                                    <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                      <button
                                        onClick={() => toggleRead(item.id)}
                                        title={item.unread ? 'Mark as read' : 'Mark as unread'}
                                        className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                                      >
                                        <span
                                          className={`block w-2 h-2 rounded-full ${
                                            item.unread ? 'bg-violet-400 shadow-[0_0_8px_#8B5CF6]' : 'bg-zinc-600'
                                          }`}
                                        />
                                      </button>
                                      <button
                                        onClick={() => deleteNotification(item.id)}
                                        title="Delete notification"
                                        className="p-1 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/15 transition-colors"
                                      >
                                        <TrashIcon className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                {item.snippet && (
                                  <p className="text-xs text-zinc-400 leading-relaxed">{item.snippet}</p>
                                )}

                                {item.repliedText && (
                                  <div className="px-3 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-xs text-cyan-200">
                                    <span className="font-semibold text-cyan-300">You replied:</span> {item.repliedText}
                                  </div>
                                )}

                                <div className="flex flex-wrap items-center gap-2 pt-1">
                                  {item.type === 'reaction' && item.thumbnailGradient && (
                                    <button
                                      onClick={() => notify('Opening Urban Gardens post')}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/30 text-xs font-semibold text-violet-200 transition-colors"
                                    >
                                      <BookmarkIcon className="w-3.5 h-3.5" />
                                      <span>View Post</span>
                                    </button>
                                  )}

                                  {item.type === 'comment' && (
                                    <button
                                      onClick={() => {
                                        setReplyOpenId(isReplyOpen ? null : item.id);
                                        setReplyDraft('');
                                      }}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-semibold text-cyan-200 transition-colors"
                                    >
                                      <MessageIcon className="w-3.5 h-3.5" />
                                      <span>{isReplyOpen ? 'Cancel' : 'Reply'}</span>
                                    </button>
                                  )}

                                  {item.type === 'follower' && (
                                    <button
                                      onClick={() => toggleFollowBack(item.id, item.actor)}
                                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                                        item.following
                                          ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-300'
                                          : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.6)] hover:brightness-110'
                                      }`}
                                    >
                                      {item.following ? (
                                        <>
                                          <CheckIcon className="w-3.5 h-3.5" />
                                          <span>Following</span>
                                        </>
                                      ) : (
                                        <>
                                          <UserPlusIcon className="w-3.5 h-3.5" />
                                          <span>Follow Back</span>
                                        </>
                                      )}
                                    </button>
                                  )}

                                  {item.type === 'invitation' && (
                                    <>
                                      {item.inviteStatus === 'pending' ? (
                                        <>
                                          <button
                                            onClick={() =>
                                              handleInviteDecision(item.id, 'accepted', item.snippet || 'project')
                                            }
                                            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:brightness-110 shadow-[0_6px_16px_-4px_rgba(124,58,237,0.6)] transition-all"
                                          >
                                            Accept Invite
                                          </button>
                                          <button
                                            onClick={() =>
                                              handleInviteDecision(item.id, 'declined', item.snippet || 'project')
                                            }
                                            className="px-3.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/40 text-xs font-semibold text-zinc-300 hover:text-rose-200 transition-colors"
                                          >
                                            Decline
                                          </button>
                                        </>
                                      ) : (
                                        <span
                                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
                                            item.inviteStatus === 'accepted'
                                              ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                                              : 'bg-white/[0.05] border-white/10 text-zinc-400'
                                          }`}
                                        >
                                          {item.inviteStatus === 'accepted' ? 'Accepted' : 'Declined'}
                                        </span>
                                      )}
                                    </>
                                  )}
                                </div>

                                {isReplyOpen && (
                                  <form
                                    onSubmit={(e) => handleSendReply(e, item.id, item.actor)}
                                    className="flex items-center gap-2 pt-2"
                                  >
                                    <input
                                      type="text"
                                      autoFocus
                                      value={replyDraft}
                                      onChange={(e) => setReplyDraft(e.target.value)}
                                      placeholder={`Reply to ${item.actor}...`}
                                      className="flex-1 px-3.5 py-2 rounded-xl bg-black/40 border border-cyan-500/35 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400"
                                    />
                                    <button
                                      type="submit"
                                      disabled={!replyDraft.trim()}
                                      className="p-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white disabled:opacity-40 transition-colors"
                                      aria-label="Send reply"
                                    >
                                      <SendIcon className="w-3.5 h-3.5" />
                                    </button>
                                  </form>
                                )}
                              </div>

                              {item.thumbnailGradient && (
                                <button
                                  onClick={() => notify('Opening post preview')}
                                  className="hidden sm:flex relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-white/15 items-end justify-end p-1 hover:scale-105 transition-transform"
                                  style={{ background: item.thumbnailGradient }}
                                >
                                  <span className="px-1 py-0.5 rounded bg-black/60 text-[9px] font-semibold text-white">
                                    {item.thumbnailLabel}
                                  </span>
                                </button>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </section>

          {/* RIGHT: Summary & Controls Rail */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.09] backdrop-blur-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SparklesIcon className="w-4 h-4 text-violet-400" />
                  <h2 className="text-sm font-bold text-white">Activity Pulse</h2>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Live</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-violet-500/10 border border-violet-500/25">
                  <p className="text-2xl font-bold text-white">{unreadCount}</p>
                  <p className="text-[11px] font-medium text-violet-300 mt-0.5">Unread Alerts</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/25">
                  <p className="text-2xl font-bold text-white">{energyTodayCount}</p>
                  <p className="text-[11px] font-medium text-fuchsia-300 mt-0.5">Pulses Today</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
                  <p className="text-2xl font-bold text-white">{newFollowersCount}</p>
                  <p className="text-[11px] font-medium text-emerald-300 mt-0.5">New Followers</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25">
                  <p className="text-2xl font-bold text-white">{pendingInvitesCount}</p>
                  <p className="text-[11px] font-medium text-amber-300 mt-0.5">Pending Invites</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.09] backdrop-blur-2xl space-y-3.5">
              <h2 className="text-sm font-bold text-white">Focus Controls</h2>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Quiet Mode</p>
                  <p className="text-[11px] text-zinc-500">Pause non-urgent alerts</p>
                </div>
                <button
                  onClick={() => {
                    setQuietMode((v) => !v);
                    notify(!quietMode ? 'Quiet Mode enabled' : 'Quiet Mode disabled');
                  }}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                    quietMode ? 'bg-violet-600' : 'bg-white/10'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      quietMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="h-px bg-white/[0.06]" />

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Consent-First Filter</p>
                  <p className="text-[11px] text-zinc-500">Only direct replies & invites</p>
                </div>
                <button
                  onClick={() => {
                    setConsentFilter((v) => !v);
                    notify(!consentFilter ? 'Showing direct replies & invites only' : 'Showing all notification types');
                  }}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                    consentFilter ? 'bg-cyan-500' : 'bg-white/10'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      consentFilter ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.09] backdrop-blur-2xl space-y-2.5">
              <h2 className="text-sm font-bold text-white">Quick Jump</h2>
              <button
                onClick={() => setActiveTab('Unread')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-violet-500/15 border border-white/[0.07] hover:border-violet-400/35 text-xs font-medium text-zinc-200 hover:text-white transition-all"
              >
                <span>View Unread Only</span>
                <span className="px-2 py-0.5 rounded-full bg-violet-600/30 text-violet-200 text-[10px] font-bold">
                  {unreadCount}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('Invitations')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-amber-500/15 border border-white/[0.07] hover:border-amber-400/35 text-xs font-medium text-zinc-200 hover:text-white transition-all"
              >
                <span>Pending Collaborations</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/25 text-amber-200 text-[10px] font-bold">
                  {pendingInvitesCount}
                </span>
              </button>
            </div>
          </aside>
        </main>
      </div>

      {/* Slide-Over Preferences Drawer */}
      {showPrefs && (
        <div
          onClick={() => setShowPrefs(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm h-full bg-[#0b0b13]/95 border-l border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col"
          >
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <SlidersIcon className="w-4 h-4 text-violet-400" />
                <h2 className="text-sm font-bold text-white">Notification Preferences</h2>
              </div>
              <button
                onClick={() => setShowPrefs(false)}
                className="p-1.5 rounded-lg bg-white/[0.05] text-zinc-400 hover:text-white"
                aria-label="Close preferences"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {[
                { key: 'energyPulses' as const, label: 'VYBE Energy Pulses', desc: 'Get alerted when someone pulses your work' },
                { key: 'comments' as const, label: 'Comments & Replies', desc: 'Direct conversations and thread replies' },
                { key: 'followers' as const, label: 'New Followers', desc: 'When creators connect with your profile' },
                { key: 'collabInvites' as const, label: 'StoryForge Collab Invites', desc: 'Consent-first remix & session invites' },
                { key: 'wellnessDigest' as const, label: 'Weekly Wellness Digest', desc: 'Mindful screen-time summary every Sunday' },
                { key: 'quietHours' as const, label: 'Quiet Hours (10 PM – 7 AM)', desc: 'Silence push alerts while you recharge' },
              ].map((setting) => {
                const enabled = prefs[setting.key];
                return (
                  <div
                    key={setting.key}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                  >
                    <div>
                      <p className="text-xs font-semibold text-white">{setting.label}</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5">{setting.desc}</p>
                    </div>
                    <button
                      onClick={() => {
                        setPrefs((prev) => ({ ...prev, [setting.key]: !prev[setting.key] }));
                        notify(`${setting.label} ${!enabled ? 'enabled' : 'disabled'}`);
                      }}
                      className={`w-11 h-6 rounded-full p-0.5 shrink-0 transition-colors ${
                        enabled ? 'bg-violet-600' : 'bg-white/10'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                          enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t border-white/[0.08]">
              <button
                onClick={() => {
                  setShowPrefs(false);
                  notify('Preferences saved');
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:brightness-110 shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] transition-all"
              >
                Save Preferences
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
