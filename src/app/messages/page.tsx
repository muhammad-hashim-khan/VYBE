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
const ArchiveIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="21 8 21 21 3 21 3 8" />
    <rect x="1" y="3" width="22" height="5" />
    <line x1="10" y1="12" x2="14" y2="12" />
  </Icon>
);
const TrashIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
  </Icon>
);
const SendIcon = (p: IconProps) => (
  <Icon {...p}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </Icon>
);
const PlusIcon = (p: IconProps) => <Icon {...p} d="M12 5v14M5 12h14" />;
const MoreHorizontalIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </Icon>
);
const PaperclipIcon = (p: IconProps) => (
  <Icon {...p} d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
);
const SmileIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </Icon>
);
const PhoneIcon = (p: IconProps) => (
  <Icon {...p} d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
);
const VideoIcon = (p: IconProps) => (
  <Icon {...p}>
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" />
  </Icon>
);
const CheckCheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M18 6L7 17l-5-5" />
    <path d="M22 10l-7.5 7.5L13 16" />
  </Icon>
);
const ShieldIcon = (p: IconProps) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;

// ---------- Types & Seed Data ----------
type FilterTab = 'All' | 'Unread' | 'Groups' | 'Requests' | 'Archived';

interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  authorName?: string;
  text: string;
  time: string;
  isLink?: boolean;
}

interface Conversation {
  id: string;
  name: string;
  handle: string;
  initials: string;
  gradient: string;
  online: boolean;
  pinned: boolean;
  archived: boolean;
  isGroup?: boolean;
  isRequest?: boolean;
  unread: number;
  lastTime: string;
  preview: string;
  messages: ChatMessage[];
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'maya',
    name: 'Maya Lin',
    handle: '@maya_creative',
    initials: 'ML',
    gradient: 'from-violet-500 to-fuchsia-600',
    online: true,
    pinned: true,
    archived: false,
    unread: 0,
    lastTime: '10m ago',
    preview: 'Sent over the Urban Gardens rough cut: https://vybe.social/storyforge',
    messages: [
      { id: 'm1', sender: 'them', text: 'Hey! Just finished grading the Urban Gardens sequence.', time: '10:12 AM' },
      { id: 'm2', sender: 'me', text: 'Awesome, excited to see the obsidian tones on that cut.', time: '10:15 AM' },
      {
        id: 'm3',
        sender: 'them',
        text: 'Sent over the Urban Gardens rough cut: https://vybe.social/storyforge',
        time: '10:21 AM',
        isLink: true,
      },
    ],
  },
  {
    id: 'vybe',
    name: 'vybe',
    handle: '@vybeofficial',
    initials: 'V',
    gradient: 'from-indigo-500 to-violet-600',
    online: true,
    pinned: false,
    archived: false,
    unread: 0,
    lastTime: 'Just now',
    preview: '🔥🔥🔥🔥',
    messages: [
      { id: 'v1', sender: 'me', text: 'New feed redesign is live for testing!', time: '10:30 AM' },
      { id: 'v2', sender: 'them', text: '🔥🔥🔥🔥', time: 'Just now' },
    ],
  },
  {
    id: 'omar',
    name: 'Omar K.',
    handle: '@dev_omar',
    initials: 'OK',
    gradient: 'from-cyan-500 to-indigo-600',
    online: false,
    pinned: false,
    archived: false,
    unread: 0,
    lastTime: '2h ago',
    preview: 'Let me know what you think about the discovery weights.',
    messages: [
      {
        id: 'o1',
        sender: 'them',
        text: 'Pushed the updated chronological ranking logic for SlowMedia mode.',
        time: '8:14 AM',
      },
      {
        id: 'o2',
        sender: 'them',
        text: 'Let me know what you think about the discovery weights.',
        time: '8:20 AM',
      },
    ],
  },
  {
    id: 'ethical',
    name: 'Ethical Creators',
    handle: '4.2K members · Group',
    initials: 'EC',
    gradient: 'from-emerald-500 to-teal-600',
    online: true,
    pinned: false,
    archived: false,
    isGroup: true,
    unread: 1,
    lastTime: '1h ago',
    preview: 'Sara V.: New stem pack is ready for testing!',
    messages: [
      {
        id: 'e1',
        sender: 'them',
        authorName: 'Leo M.',
        text: 'Love how clean the CC-BY 4.0 provenance badges look now.',
        time: '9:10 AM',
      },
      {
        id: 'e2',
        sender: 'them',
        authorName: 'Sara V.',
        text: 'New stem pack is ready for testing!',
        time: '9:42 AM',
      },
    ],
  },
];

const NAV_ITEMS = [
  { id: 'Home', label: 'Home', href: '/home', icon: HomeIcon },
  { id: 'StoryForge', label: 'StoryForge', href: '/storyforge', icon: FilmIcon },
  { id: 'Explore', label: 'Explore', href: '/explore', icon: CompassIcon },
  { id: 'Reels', label: 'Reels', href: '/reels', icon: BookIcon },
  { id: 'Create', label: 'Create', href: '/create', icon: PlusSquareIcon },
  { id: 'Connect', label: 'Connect', href: '/connect', icon: UsersIcon },
  { id: 'Messages', label: 'Messages', href: '/messages', icon: MessageIcon, active: true },
  { id: 'Notifications', label: 'Notifications', href: '/notifications', icon: BellIcon },
  { id: 'Profile', label: 'Profile', href: '/profile', icon: UserIcon },
  { id: 'Settings', label: 'Settings', href: '/settings', icon: SettingsIcon },
];

const QUICK_EMOJIS = ['✨', '💜', '🔥', '👏', '🎧', '🚀'];

export default function MessagesPage() {
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState<string>('maya');
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [draftMessage, setDraftMessage] = useState('');
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Hidden Auto-Reveal Sidebar State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const hideTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const notify = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeId, conversations]);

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

  // Filtering & Sorting Conversations
  const filteredConversations = conversations
    .filter((c) => {
      if (activeTab === 'Archived') return c.archived;
      if (c.archived) return false;
      if (activeTab === 'Unread') return c.unread > 0;
      if (activeTab === 'Groups') return Boolean(c.isGroup);
      if (activeTab === 'Requests') return Boolean(c.isRequest);
      return true;
    })
    .filter((c) => {
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q) || c.handle.toLowerCase().includes(q);
    })
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));

  const activeChat = conversations.find((c) => c.id === activeId) || filteredConversations[0] || conversations[0];

  const handleSelectChat = (id: string) => {
    setActiveId(id);
    setMobileShowChat(true);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const handleTogglePin = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)));
    notify('Updated pinned status');
  };

  const handleToggleArchive = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, archived: !c.archived } : c)));
    notify('Conversation moved');
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setConversations((prev) => prev.filter((c) => c.id !== id));
    notify('Conversation deleted');
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = draftMessage.trim();
    if (!text || !activeChat) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text,
      time: 'Just now',
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? { ...c, preview: text, lastTime: 'Just now', messages: [...c.messages, newMsg] }
          : c
      )
    );
    setDraftMessage('');
    setShowEmojiBar(false);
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

      {/* Ambient Obsidian Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-120px] right-[-80px] w-[460px] h-[460px] rounded-full blur-[120px]"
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
              <p className="text-[10px] uppercase tracking-[0.14em] text-violet-300/80 -mt-0.5">Messages</p>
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
                  if (item.href !== '/messages') {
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

      {/* Main Workspace */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[252px]' : 'pl-0'}`}>
        {/* Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#050508]/75 backdrop-blur-2xl">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/home')}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back to Home</span>
              </button>
              <div>
                <h1 className="text-sm sm:text-base font-bold text-white leading-tight">Messages</h1>
                <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                  <ShieldIcon className="w-3 h-3 text-violet-400" />
                  <span>Consent-first private inbox</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 relative">
              <button
                onClick={() => router.push('/messages/new')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] transition-all"
              >
                <PlusIcon className="w-3.5 h-3.5" />
                <span>New Chat</span>
              </button>

              <button
                onClick={() => setShowMoreMenu((v) => !v)}
                aria-label="More messaging options"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
              >
                <MoreHorizontalIcon className="w-4 h-4" />
              </button>

              {showMoreMenu && (
                <div
                  onMouseLeave={() => setShowMoreMenu(false)}
                  className="absolute right-0 top-12 w-44 rounded-2xl bg-[#10101a]/95 border border-white/10 backdrop-blur-xl shadow-2xl p-1.5 z-40"
                >
                  {[
                    { label: 'New Group', action: () => router.push('/messages/create-group') },
                    { label: 'Archived Chats', action: () => setActiveTab('Archived') },
                    { label: 'Blocked Users', action: () => router.push('/messages/blocked') },
                    { label: 'Message Settings', action: () => router.push('/messages/settings') },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => {
                        opt.action();
                        setShowMoreMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-zinc-200 hover:bg-violet-500/20 hover:text-white transition-colors"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Split-Pane Messages Container */}
        <main className="flex-1 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 py-5 flex">
          <div className="w-full rounded-3xl overflow-hidden bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)] grid grid-cols-1 lg:grid-cols-12 min-h-[640px] max-h-[calc(100vh-120px)]">
            {/* LEFT PANE: Conversations List */}
            <aside
              className={`lg:col-span-5 xl:col-span-4 border-r border-white/[0.07] flex flex-col bg-[#07070C]/65 ${
                mobileShowChat ? 'hidden lg:flex' : 'flex'
              }`}
            >
              {/* Search + Compact Filter Tabs */}
              <div className="p-4 space-y-3 border-b border-white/[0.07]">
                <div className="relative">
                  <SearchIcon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search conversations..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {(['All', 'Unread', 'Groups', 'Requests', 'Archived'] as FilterTab[]).map((tab) => {
                    const active = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
                          active
                            ? 'bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]'
                            : 'bg-white/[0.03] border border-white/[0.07] text-zinc-400 hover:text-white hover:bg-white/[0.07]'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conversation Rows */}
              <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
                {filteredConversations.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 text-zinc-500">
                    <MessageIcon className="w-8 h-8 mb-2 opacity-40" />
                    <p className="text-xs font-medium text-zinc-300">No conversations found</p>
                    <p className="text-[11px] mt-0.5">Try another filter or search term.</p>
                  </div>
                ) : (
                  filteredConversations.map((chat) => {
                    const isActive = activeChat?.id === chat.id;
                    return (
                      <div
                        key={chat.id}
                        onClick={() => handleSelectChat(chat.id)}
                        className={`group relative flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all border ${
                          isActive
                            ? 'bg-gradient-to-r from-violet-600/20 to-indigo-600/10 border-violet-500/35 shadow-[0_4px_20px_rgba(124,58,237,0.12)]'
                            : 'bg-white/[0.015] hover:bg-white/[0.045] border-transparent hover:border-white/[0.07]'
                        }`}
                      >
                        {/* Avatar + Online Ring */}
                        <div className="relative shrink-0">
                          <div
                            className={`w-11 h-11 rounded-full bg-gradient-to-br ${chat.gradient} flex items-center justify-center text-xs font-bold text-white shadow-lg`}
                          >
                            {chat.initials}
                          </div>
                          {chat.online && (
                            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#090910]" />
                          )}
                        </div>

                        {/* Name & Preview */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <p className="text-sm font-semibold text-white truncate">{chat.name}</p>
                              {chat.pinned && <PinIcon className="w-3 h-3 text-violet-400 shrink-0" />}
                            </div>
                            <span className="text-[10px] text-zinc-500 shrink-0 group-hover:opacity-0 transition-opacity">
                              {chat.lastTime}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 mt-0.5">
                            <p className={`text-xs truncate ${chat.unread > 0 ? 'text-zinc-200 font-medium' : 'text-zinc-400'}`}>
                              {chat.preview}
                            </p>
                            {chat.unread > 0 && (
                              <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-violet-600 text-[10px] font-bold text-white flex items-center justify-center shrink-0">
                                {chat.unread}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Hover-only Row Actions (Pin, Archive, Delete) */}
                        <div className="absolute right-2.5 top-2.5 hidden group-hover:flex items-center gap-1 bg-[#11111b]/95 border border-white/10 rounded-lg p-1 backdrop-blur-md">
                          <button
                            onClick={(e) => handleTogglePin(e, chat.id)}
                            title={chat.pinned ? 'Unpin' : 'Pin'}
                            className={`p-1 rounded hover:bg-white/10 transition-colors ${
                              chat.pinned ? 'text-violet-400' : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            <PinIcon className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleToggleArchive(e, chat.id)}
                            title={chat.archived ? 'Unarchive' : 'Archive'}
                            className="p-1 rounded hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                          >
                            <ArchiveIcon className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(e, chat.id)}
                            title="Delete"
                            className="p-1 rounded hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 transition-colors"
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </aside>

            {/* RIGHT PANE: Active Conversation Thread */}
            <section
              className={`lg:col-span-7 xl:col-span-8 flex flex-col bg-[#050509]/50 ${
                mobileShowChat ? 'flex' : 'hidden lg:flex'
              }`}
            >
              {activeChat ? (
                <>
                  {/* Thread Header */}
                  <div className="px-5 py-3.5 border-b border-white/[0.07] flex items-center justify-between gap-3 bg-white/[0.015]">
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        onClick={() => setMobileShowChat(false)}
                        className="lg:hidden p-1.5 rounded-lg bg-white/[0.05] text-zinc-300"
                        aria-label="Back to conversations"
                      >
                        <ArrowLeftIcon className="w-4 h-4" />
                      </button>
                      <div className="relative shrink-0">
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${activeChat.gradient} flex items-center justify-center text-xs font-bold text-white`}
                        >
                          {activeChat.initials}
                        </div>
                        {activeChat.online && (
                          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#090910]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{activeChat.name}</p>
                        <p className="text-[11px] text-zinc-400 truncate">
                          {activeChat.online ? 'Active now' : activeChat.handle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => notify(`Starting audio call with ${activeChat.name}`)}
                        aria-label="Audio call"
                        className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] text-zinc-400 hover:text-white transition-colors"
                      >
                        <PhoneIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => notify(`Starting video call with ${activeChat.name}`)}
                        aria-label="Video call"
                        className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] text-zinc-400 hover:text-white transition-colors"
                      >
                        <VideoIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Messages Feed */}
                  <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    <div className="flex justify-center">
                      <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.07] text-[10px] font-medium text-zinc-400">
                        Today · End-to-end private thread
                      </span>
                    </div>

                    {activeChat.messages.map((msg) => {
                      const isMe = msg.sender === 'me';
                      return (
                        <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                          {!isMe && msg.authorName && (
                            <span className="text-[10px] font-medium text-violet-300 mb-1 ml-1">{msg.authorName}</span>
                          )}
                          <div
                            className={`max-w-[78%] sm:max-w-[68%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                              isMe
                                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-br-md shadow-[0_6px_20px_-6px_rgba(124,58,237,0.5)]'
                                : 'bg-white/[0.05] border border-white/[0.08] text-zinc-100 rounded-bl-md'
                            }`}
                          >
                            {msg.text}
                          </div>
                          <div className="flex items-center gap-1 mt-1 px-1 text-[10px] text-zinc-500">
                            <span>{msg.time}</span>
                            {isMe && <CheckCheckIcon className="w-3 h-3 text-violet-400" />}
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Composer Bar */}
                  <div className="p-4 border-t border-white/[0.07] bg-white/[0.015] relative">
                    {showEmojiBar && (
                      <div className="absolute bottom-20 left-4 flex items-center gap-1 p-1.5 rounded-xl bg-[#11111b] border border-white/15 shadow-2xl">
                        {QUICK_EMOJIS.map((em) => (
                          <button
                            key={em}
                            type="button"
                            onClick={() => setDraftMessage((prev) => `${prev}${em}`)}
                            className="w-8 h-8 rounded-lg hover:bg-white/10 text-base transition-colors"
                          >
                            {em}
                          </button>
                        ))}
                      </div>
                    )}

                    <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => notify('Attach media or StoryForge link')}
                        aria-label="Attach file"
                        className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] text-zinc-400 hover:text-white transition-colors"
                      >
                        <PaperclipIcon className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowEmojiBar((v) => !v)}
                        aria-label="Add emoji"
                        className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] text-zinc-400 hover:text-white transition-colors"
                      >
                        <SmileIcon className="w-4 h-4" />
                      </button>

                      <input
                        type="text"
                        value={draftMessage}
                        onChange={(e) => setDraftMessage(e.target.value)}
                        placeholder={`Message ${activeChat.name}...`}
                        className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
                      />

                      <button
                        type="submit"
                        disabled={!draftMessage.trim()}
                        aria-label="Send message"
                        className="p-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_6px_18px_-4px_rgba(124,58,237,0.6)] transition-all"
                      >
                        <SendIcon className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-400">
                  <MessageIcon className="w-10 h-10 mb-3 text-violet-400/60" />
                  <p className="text-sm font-semibold text-white">Select a conversation</p>
                  <p className="text-xs mt-1 max-w-xs">Choose a chat on the left or start a new private thread.</p>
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
