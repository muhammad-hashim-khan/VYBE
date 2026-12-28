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

const FilmIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 4v16M17 4v16M3 12h18" />
  </Icon>
);
const ArrowLeftIcon = (p: IconProps) => <Icon {...p} d="M19 12H5M12 19l-7-7 7-7" />;
const ChevronRightIcon = (p: IconProps) => <Icon {...p} d="M9 18l6-6-6-6" />;
const SparklesIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"
  />
);
const SearchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);
const ShieldIcon = (p: IconProps) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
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
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const XIcon = (p: IconProps) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />;
const GlobeIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Icon>
);
const ShieldOffIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M19.69 14a6.9 6.9 0 0 0 .31-2V5l-8-3-3.16 1.18" />
    <path d="M4.73 4.73L4 5v7c0 6 8 10 8 10a20.29 20.29 0 0 0 5.62-4.38" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </Icon>
);
const MusicIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </Icon>
);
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
const BanIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
  </Icon>
);
const RotateCcwIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
  </Icon>
);
const VerifiedIcon = (p: IconProps) => (
  <Icon {...p}>
    <path
      d="M12 2l2.4 2.1 3.2-.3 1 3.1 2.8 1.6-1 3.1 1 3.1-2.8 1.6-1 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-1-3.1-2.8-1.6 1-3.1-1-3.1 2.8-1.6 1-3.1 3.2.3L12 2z"
      fill="currentColor"
    />
    <path d="M9 12l2 2 4-4" stroke="#050508" strokeWidth="2.2" />
  </Icon>
);

// ---------- Types & Defaults ----------
type PrivacyPreset = 'public' | 'balanced' | 'sanctuary';
type CommentScope = 'Everyone' | 'Followers' | 'Mutuals' | 'No one';
type MentionScope = 'Everyone' | 'Followers' | 'No one';
type RemixScope = 'Everyone' | 'Verified Creators' | 'Mutuals Only';
type MessageScope = 'Everyone' | 'Followers' | 'Off';
type PreviewPerspective = 'Visitor' | 'Follower';

interface PrivacySettings {
  privateAccount: boolean;
  showOnlineStatus: boolean;
  readReceipts: boolean;
  searchIndexing: boolean;
  commentScope: CommentScope;
  mentionScope: MentionScope;
  approveTagsManually: boolean;
  hiddenWords: string[];
  storyForgeRemixing: boolean;
  remixScope: RemixScope;
  requireAttribution: boolean;
  allowStemDownloads: boolean;
  disableAiTraining: boolean;
  messageScope: MessageScope;
  safeMediaFilter: boolean;
}

interface RestrictedUser {
  id: string;
  handle: string;
  reason: string;
  type: 'blocked' | 'muted';
  initials: string;
}

const PRESET_CONFIGS: Record<PrivacyPreset, Omit<PrivacySettings, 'hiddenWords'>> = {
  public: {
    privateAccount: false,
    showOnlineStatus: true,
    readReceipts: true,
    searchIndexing: true,
    commentScope: 'Everyone',
    mentionScope: 'Everyone',
    approveTagsManually: false,
    storyForgeRemixing: true,
    remixScope: 'Everyone',
    requireAttribution: true,
    allowStemDownloads: true,
    disableAiTraining: false,
    messageScope: 'Everyone',
    safeMediaFilter: true,
  },
  balanced: {
    privateAccount: false,
    showOnlineStatus: true,
    readReceipts: false,
    searchIndexing: false,
    commentScope: 'Followers',
    mentionScope: 'Followers',
    approveTagsManually: true,
    storyForgeRemixing: true,
    remixScope: 'Verified Creators',
    requireAttribution: true,
    allowStemDownloads: false,
    disableAiTraining: true,
    messageScope: 'Followers',
    safeMediaFilter: true,
  },
  sanctuary: {
    privateAccount: true,
    showOnlineStatus: false,
    readReceipts: false,
    searchIndexing: false,
    commentScope: 'Mutuals',
    mentionScope: 'No one',
    approveTagsManually: true,
    storyForgeRemixing: false,
    remixScope: 'Mutuals Only',
    requireAttribution: true,
    allowStemDownloads: false,
    disableAiTraining: true,
    messageScope: 'Off',
    safeMediaFilter: true,
  },
};

const DEFAULT_SETTINGS: PrivacySettings = {
  ...PRESET_CONFIGS.balanced,
  hiddenWords: ['spam', 'promo', 'giveaway'],
};

const INITIAL_RESTRICTED: RestrictedUser[] = [
  { id: 'u1', handle: '@spam_bot_99', reason: 'Repeated automated links', type: 'blocked', initials: 'SB' },
  { id: 'u2', handle: '@noisy_promo', reason: 'Excessive mention blasts', type: 'muted', initials: 'NP' },
  { id: 'u3', handle: '@auto_scraper', reason: 'Unauthorized remix attempt', type: 'blocked', initials: 'AS' },
];

// ---------- Reusable Toggle Switch Component ----------
function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full p-0.5 transition-all duration-200 shrink-0 ${
        checked
          ? 'bg-gradient-to-r from-violet-600 to-indigo-500 shadow-[0_0_16px_rgba(124,58,237,0.45)]'
          : 'bg-white/[0.14] hover:bg-white/[0.2]'
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function PrivacySettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<PrivacySettings>(DEFAULT_SETTINGS);
  const [savedSnapshot, setSavedSnapshot] = useState<PrivacySettings>(DEFAULT_SETTINGS);
  const [activePreset, setActivePreset] = useState<PrivacyPreset | 'custom'>('balanced');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [wordDraft, setWordDraft] = useState('');
  const [previewMode, setPreviewMode] = useState<PreviewPerspective>('Visitor');
  const [showRestrictedModal, setShowRestrictedModal] = useState(false);
  const [restrictedUsers, setRestrictedUsers] = useState<RestrictedUser[]>(INITIAL_RESTRICTED);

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

  // ⌘K / Ctrl+K shortcut to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setShowRestrictedModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(settings) !== JSON.stringify(savedSnapshot),
    [settings, savedSnapshot]
  );

  const updateSetting = <K extends keyof PrivacySettings>(key: K, value: PrivacySettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setActivePreset('custom');
  };

  const applyPreset = (preset: PrivacyPreset) => {
    setSettings((prev) => ({ ...PRESET_CONFIGS[preset], hiddenWords: prev.hiddenWords }));
    setActivePreset(preset);
    const names: Record<PrivacyPreset, string> = {
      public: 'Public Creator',
      balanced: 'Balanced',
      sanctuary: 'Private Sanctuary',
    };
    notify(`Applied "${names[preset]}" preset`);
  };

  const handleSave = () => {
    setSavedSnapshot(settings);
    notify('Privacy & Audience preferences saved');
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setActivePreset('balanced');
    notify('Reset to Balanced defaults');
  };

  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wordDraft.trim().toLowerCase();
    if (!cleaned) return;
    if (settings.hiddenWords.includes(cleaned)) {
      notify(`"${cleaned}" is already muted`);
      return;
    }
    updateSetting('hiddenWords', [...settings.hiddenWords, cleaned]);
    setWordDraft('');
  };

  const handleRemoveWord = (word: string) => {
    updateSetting(
      'hiddenWords',
      settings.hiddenWords.filter((w) => w !== word)
    );
  };

  const handleRestoreUser = (id: string, handle: string, type: 'blocked' | 'muted') => {
    setRestrictedUsers((prev) => prev.filter((u) => u.id !== id));
    notify(`${type === 'blocked' ? 'Unblocked' : 'Unmuted'} ${handle}`);
  };

  // Dynamic Privacy Shield Score (0–100%)
  const shieldScore = useMemo(() => {
    let score = 20;
    if (settings.privateAccount) score += 16;
    if (!settings.showOnlineStatus) score += 6;
    if (!settings.readReceipts) score += 5;
    if (!settings.searchIndexing) score += 8;
    if (settings.commentScope === 'Followers') score += 5;
    if (settings.commentScope === 'Mutuals') score += 8;
    if (settings.commentScope === 'No one') score += 10;
    if (settings.mentionScope === 'Followers') score += 4;
    if (settings.mentionScope === 'No one') score += 7;
    if (settings.approveTagsManually) score += 5;
    if (settings.hiddenWords.length >= 2) score += 4;
    if (!settings.storyForgeRemixing) score += 6;
    else if (settings.requireAttribution) score += 4;
    if (!settings.allowStemDownloads) score += 3;
    if (settings.disableAiTraining) score += 7;
    if (settings.messageScope === 'Followers') score += 4;
    if (settings.messageScope === 'Off') score += 8;
    if (settings.safeMediaFilter) score += 5;
    return Math.min(100, score);
  }, [settings]);

  const shieldLabel = shieldScore >= 82 ? 'Fortified' : shieldScore >= 58 ? 'Balanced' : 'Open';
  const ringCircumference = 2 * Math.PI * 26;
  const ringOffset = ringCircumference - (shieldScore / 100) * ringCircumference;

  // Live search filter helper
  const q = searchQuery.trim().toLowerCase();
  const matches = (...terms: string[]) => !q || terms.some((t) => t.toLowerCase().includes(q));
  const showVisibilitySection = matches(
    'audience',
    'visibility',
    'private account',
    'online status',
    'activity',
    'read receipts',
    'search engine',
    'indexing'
  );
  const showInteractionsSection = matches(
    'interactions',
    'replies',
    'comment',
    'mention',
    'tag',
    'approve tags',
    'hidden words',
    'phrase',
    'filter',
    'mute'
  );
  const showStoryForgeSection = matches(
    'storyforge',
    'creative',
    'provenance',
    'remix',
    'attribution',
    'cc-by',
    'audio stem',
    'download',
    'ai training',
    'scraping'
  );
  const showMessagesSection = matches(
    'direct messages',
    'dm',
    'safety',
    'message requests',
    'safe media',
    'blur',
    'blocked',
    'muted'
  );

  // Computed "How Others See You" simulation values
  const canViewPosts = previewMode === 'Follower' || !settings.privateAccount;
  const canComment =
    settings.commentScope === 'Everyone' ||
    (previewMode === 'Follower' && settings.commentScope === 'Followers');
  const canMention =
    settings.mentionScope === 'Everyone' ||
    (previewMode === 'Follower' && settings.mentionScope === 'Followers');
  const canRemix =
    settings.storyForgeRemixing &&
    (settings.remixScope === 'Everyone' ||
      (previewMode === 'Follower' && settings.remixScope !== 'Mutuals Only'));
  const canMessage =
    settings.messageScope === 'Everyone' ||
    (previewMode === 'Follower' && settings.messageScope === 'Followers');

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
          className="absolute top-[28%] right-[-100px] w-[480px] h-[480px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.18) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-120px] left-[32%] w-[440px] h-[440px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)' }}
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
            const active = cat.id === 'Privacy & Audience';
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                  if (cat.id === 'Account Centre') {
                    router.push('/settings/account');
                  } else if (cat.id === 'Security') {
                    router.push('/settings/security');
                  } else if (cat.id === 'Interests') {
                    router.push('/settings/interests');
                  } else if (cat.id === 'Notifications') {
                    router.push('/settings/notifications');
                  } else if (cat.id !== 'Privacy & Audience') {
                    router.push('/settings');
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
              VO
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">Vybeofficial</p>
              <p className="text-[10px] text-zinc-400 truncate">@vybeofficial</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-72' : 'pl-0'}`}>
        {/* Sticky Frosted Top Bar */}
        <header className="sticky top-0 z-30 pt-3 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-2xl bg-[#090910]/80 border border-white/[0.08] backdrop-blur-2xl px-3.5 sm:px-5 h-16 flex items-center justify-between gap-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
            {/* Left: VYBE Icon + Breadcrumb */}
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
                <span className="font-semibold text-white truncate">Privacy &amp; Audience</span>
              </div>
              <span className="sm:hidden text-xs font-semibold text-white truncate">Privacy &amp; Audience</span>
            </div>

            {/* Center: Search Bar with ⌘K */}
            <div className="flex-1 max-w-md relative hidden md:block">
              <SearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search privacy settings..."
                className="w-full pl-9 pr-12 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.1] text-[10px] font-medium text-zinc-400">
                ⌘K
              </kbd>
            </div>

            {/* Right: User Pill */}
            <div className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white shadow-inner">
                VO
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-[11px] font-semibold text-white">
                  Vybeofficial <span className="text-zinc-500 font-normal">· @vybeofficial</span>
                </p>
                <p className="text-[10px] flex items-center gap-1.5 font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span>Focus Active</span>
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-7 pb-28 space-y-6">
          {/* Page Heading + Back Button + Quick Preset Strip */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Privacy &amp; Audience</h1>
              <p className="text-xs sm:text-sm text-zinc-400">
                Control who can comment, mention, tag, and remix your work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Quick Privacy Mode Preset Strip */}
              <div className="inline-flex items-center p-1 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl">
                {(
                  [
                    { id: 'public', label: 'Public Creator' },
                    { id: 'balanced', label: 'Balanced' },
                    { id: 'sanctuary', label: 'Private Sanctuary' },
                  ] as { id: PrivacyPreset; label: string }[]
                ).map((preset) => {
                  const active = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => applyPreset(preset.id)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-all whitespace-nowrap ${
                        active
                          ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => router.push('/settings')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="relative md:hidden">
            <SearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search privacy settings..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
            />
          </div>

          {/* Two-Column Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT / MAIN INTERACTIVE COLUMN */}
            <div className="lg:col-span-8 space-y-5">
              {/* Live Privacy Shield Score Bento */}
              <div className="rounded-3xl p-5 bg-gradient-to-br from-violet-600/15 via-white/[0.025] to-emerald-500/10 border border-white/[0.09] backdrop-blur-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 60 60">
                      <circle cx="30" cy="30" r="26" stroke="rgba(255,255,255,0.08)" strokeWidth="5" fill="none" />
                      <circle
                        cx="30"
                        cy="30"
                        r="26"
                        stroke={shieldScore >= 80 ? '#34d399' : shieldScore >= 55 ? '#a78bfa' : '#38bdf8'}
                        strokeWidth="5"
                        fill="none"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <span className="absolute text-sm font-extrabold text-white">{shieldScore}%</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm sm:text-base font-bold text-white">Privacy Shield Score</h2>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          shieldScore >= 80
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                            : shieldScore >= 55
                            ? 'bg-violet-500/20 text-violet-200 border border-violet-400/30'
                            : 'bg-sky-500/15 text-sky-300 border border-sky-400/25'
                        }`}
                      >
                        {shieldLabel}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Active goal: <span className="text-zinc-200 font-semibold">45m/day</span> · Focus:{' '}
                      <span className="text-emerald-300 font-semibold">Create</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                  <ShieldIcon className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>
                    Preset: <span className="capitalize font-semibold text-white">{activePreset}</span>
                  </span>
                </div>
              </div>

              {/* 1. AUDIENCE & VISIBILITY */}
              {showVisibilitySection && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-1">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.07]">
                    <div className="w-8 h-8 rounded-xl bg-violet-500/15 text-violet-300 flex items-center justify-center">
                      <EyeIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">Audience &amp; Visibility</h3>
                      <p className="text-[11px] text-zinc-400">
                        Control account reach, presence indicators, and web discovery.
                      </p>
                    </div>
                  </div>
                  <div className="divide-y divide-white/[0.06]">
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">Private Account</p>
                        <p className="text-xs text-zinc-400">
                          Only approved followers can see your posts, reels, and stories.
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={settings.privateAccount}
                        onChange={(v) => updateSetting('privateAccount', v)}
                        label="Private Account"
                      />
                    </div>
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">Show Online Status</p>
                        <p className="text-xs text-zinc-400">Display your live activity dot in Messages &amp; Connect.</p>
                      </div>
                      <ToggleSwitch
                        checked={settings.showOnlineStatus}
                        onChange={(v) => updateSetting('showOnlineStatus', v)}
                        label="Show Online Status"
                      />
                    </div>
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">Read Receipts</p>
                        <p className="text-xs text-zinc-400">
                          Let people know when you&apos;ve viewed their direct messages.
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={settings.readReceipts}
                        onChange={(v) => updateSetting('readReceipts', v)}
                        label="Read Receipts"
                      />
                    </div>
                    <div className="pt-4 pb-1 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">Search Engine &amp; External Indexing</p>
                        <p className="text-xs text-zinc-400">
                          Allow external search engines to link to your public profile.
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={settings.searchIndexing}
                        onChange={(v) => updateSetting('searchIndexing', v)}
                        label="Search Engine Indexing"
                      />
                    </div>
                  </div>
                </section>
              )}

              {/* 2. INTERACTIONS & REPLIES */}
              {showInteractionsSection && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-5">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.07]">
                    <div className="w-8 h-8 rounded-xl bg-indigo-500/15 text-indigo-300 flex items-center justify-center">
                      <SlidersIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">Interactions &amp; Replies</h3>
                      <p className="text-[11px] text-zinc-400">
                        Shape healthy discussions with granular reply and keyword filters.
                      </p>
                    </div>
                  </div>

                  {/* Who can comment */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-zinc-200">Who can comment</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/[0.08]">
                      {(['Everyone', 'Followers', 'Mutuals', 'No one'] as CommentScope[]).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => updateSetting('commentScope', opt)}
                          className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                            settings.commentScope === opt
                              ? 'bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Who can mention & tag me */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-zinc-200">Who can mention &amp; tag me</p>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/[0.08]">
                      {(['Everyone', 'Followers', 'No one'] as MentionScope[]).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => updateSetting('mentionScope', opt)}
                          className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                            settings.mentionScope === opt
                              ? 'bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Approve Tags Manually */}
                  <div className="py-3 border-y border-white/[0.06] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">Approve Tags Manually</p>
                      <p className="text-xs text-zinc-400">
                        Review tagged posts before they appear on your profile grid.
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={settings.approveTagsManually}
                      onChange={(v) => updateSetting('approveTagsManually', v)}
                      label="Approve Tags Manually"
                    />
                  </div>

                  {/* Hidden Words & Phrase Filter */}
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-zinc-200">Hidden Words &amp; Phrase Filter</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Comments and replies containing these words are automatically hidden from view.
                      </p>
                    </div>
                    <form onSubmit={handleAddWord} className="flex gap-2">
                      <input
                        type="text"
                        value={wordDraft}
                        onChange={(e) => setWordDraft(e.target.value)}
                        placeholder="Type a word or phrase and press Enter..."
                        className="flex-1 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-white/[0.07] hover:bg-violet-600 text-xs font-semibold text-white border border-white/[0.1] hover:border-transparent transition-all"
                      >
                        Add
                      </button>
                    </form>
                    <div className="flex flex-wrap gap-2">
                      {settings.hiddenWords.length === 0 ? (
                        <span className="text-[11px] text-zinc-500 italic">No muted words added yet.</span>
                      ) : (
                        settings.hiddenWords.map((word) => (
                          <span
                            key={word}
                            className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-violet-500/15 border border-violet-400/25 text-xs font-medium text-violet-200"
                          >
                            {word}
                            <button
                              type="button"
                              onClick={() => handleRemoveWord(word)}
                              aria-label={`Remove ${word}`}
                              className="p-0.5 rounded-full hover:bg-white/15 text-violet-300 hover:text-white transition-colors"
                            >
                              <XIcon className="w-3 h-3" />
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </section>
              )}

              {/* 3. STORYFORGE & CREATIVE PROVENANCE */}
              {showStoryForgeSection && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-4">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.07]">
                    <div className="w-8 h-8 rounded-xl bg-fuchsia-500/15 text-fuchsia-300 flex items-center justify-center">
                      <FilmIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">StoryForge &amp; Creative Provenance</h3>
                      <p className="text-[11px] text-zinc-400">
                        Consent-first remixing, attribution badges, and AI scraping protection.
                      </p>
                    </div>
                  </div>

                  {/* Master Remix Toggle */}
                  <div className="py-2 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">StoryForge Remixing</p>
                      <p className="text-xs text-zinc-400">
                        Allow attributed remixes and collaborative duets on your reels.
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={settings.storyForgeRemixing}
                      onChange={(v) => updateSetting('storyForgeRemixing', v)}
                      label="StoryForge Remixing"
                    />
                  </div>

                  {/* Conditional Remix Permissions */}
                  {settings.storyForgeRemixing && (
                    <div className="p-4 rounded-2xl bg-violet-500/[0.06] border border-violet-500/20 space-y-2.5">
                      <p className="text-xs font-semibold text-violet-200">Remix Permissions</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/40 border border-white/[0.08]">
                        {(['Everyone', 'Verified Creators', 'Mutuals Only'] as RemixScope[]).map((opt) => (
                          <button
                            key={opt}
                            onClick={() => updateSetting('remixScope', opt)}
                            className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                              settings.remixScope === opt
                                ? 'bg-violet-600 text-white shadow-[0_0_14px_rgba(124,58,237,0.45)]'
                                : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-white/[0.06]">
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">Require Attribution Badge</p>
                        <p className="text-xs text-zinc-400">
                          Attach CC-BY 4.0 style provenance credits to every remix.
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={settings.requireAttribution}
                        onChange={(v) => updateSetting('requireAttribution', v)}
                        label="Require Attribution Badge"
                      />
                    </div>
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <MusicIcon className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-white">Allow Audio Stem Downloads</p>
                          <p className="text-xs text-zinc-400">
                            Let creators download open stem packs attached to your posts.
                          </p>
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={settings.allowStemDownloads}
                        onChange={(v) => updateSetting('allowStemDownloads', v)}
                        label="Allow Audio Stem Downloads"
                      />
                    </div>
                    <div className="pt-4 pb-1 flex items-center justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <ShieldOffIcon className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-white">Disable AI Training / Scraping</p>
                          <p className="text-xs text-zinc-400">
                            Embed consent-first opt-out headers across your media assets.
                          </p>
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={settings.disableAiTraining}
                        onChange={(v) => updateSetting('disableAiTraining', v)}
                        label="Disable AI Training"
                      />
                    </div>
                  </div>
                </section>
              )}

              {/* 4. DIRECT MESSAGES & SAFETY */}
              {showMessagesSection && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-5">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.07]">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center">
                      <LockIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">Direct Messages &amp; Safety</h3>
                      <p className="text-[11px] text-zinc-400">
                        Manage message requests, safe media blurring, and restricted accounts.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-zinc-200">Message Requests</p>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/[0.08]">
                      {(['Everyone', 'Followers', 'Off'] as MessageScope[]).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => updateSetting('messageScope', opt)}
                          className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                            settings.messageScope === opt
                              ? 'bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="py-3 border-y border-white/[0.06] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">Safe Media Filter</p>
                      <p className="text-xs text-zinc-400">
                        Automatically blur sensitive images and videos in incoming DMs.
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={settings.safeMediaFilter}
                      onChange={(v) => updateSetting('safeMediaFilter', v)}
                      label="Safe Media Filter"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl p-4 bg-white/[0.03] border border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center shrink-0">
                        <BanIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Blocked &amp; Muted Lists</p>
                        <p className="text-xs text-zinc-400">
                          {restrictedUsers.length} account{restrictedUsers.length === 1 ? '' : 's'} currently
                          restricted
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowRestrictedModal(true)}
                      className="self-start sm:self-center px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-semibold text-white transition-colors"
                    >
                      Manage List
                    </button>
                  </div>
                </section>
              )}

              {!showVisibilitySection && !showInteractionsSection && !showStoryForgeSection && !showMessagesSection && (
                <div className="rounded-3xl p-12 bg-white/[0.025] border border-white/[0.08] text-center space-y-2">
                  <SearchIcon className="w-8 h-8 text-zinc-600 mx-auto" />
                  <p className="text-sm font-semibold text-white">No privacy settings match &ldquo;{searchQuery}&rdquo;</p>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-violet-400 hover:text-violet-300 font-medium"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT STICKY COLUMN: "How Others See You" Live Preview */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="rounded-3xl overflow-hidden bg-white/[0.025] border border-white/[0.09] backdrop-blur-2xl shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)]">
                {/* Preview Header */}
                <div className="p-4 border-b border-white/[0.07] flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">How Others See You</h3>
                    <p className="text-[11px] text-zinc-500">Live audience simulator</p>
                  </div>
                  <div className="inline-flex p-0.5 rounded-xl bg-black/45 border border-white/[0.08]">
                    {(['Visitor', 'Follower'] as PreviewPerspective[]).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setPreviewMode(mode)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                          previewMode === mode ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mini Profile Simulation */}
                <div
                  className="h-16 relative overflow-hidden"
                  style={{ background: 'linear-gradient(125deg, #2e1065 0%, #0f172a 55%, #312e81 100%)' }}
                >
                  {settings.privateAccount && (
                    <span className="absolute top-2.5 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/55 border border-white/15 text-[10px] font-semibold text-amber-300">
                      <LockIcon className="w-2.5 h-2.5" />
                      Private
                    </span>
                  )}
                </div>

                <div className="px-4 pb-5 -mt-7 relative z-10 space-y-4">
                  <div className="flex items-end gap-3">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 border-2 border-[#0a0a12] flex items-center justify-center text-base font-extrabold text-white shadow-lg">
                        VO
                      </div>
                      {settings.showOnlineStatus && (
                        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0a0a12]" />
                      )}
                    </div>
                    <div className="pb-0.5 min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="text-sm font-bold text-white truncate">Vybeofficial</p>
                        <VerifiedIcon className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                      </div>
                      <p className="text-[11px] text-zinc-400 truncate">@vybeofficial</p>
                    </div>
                  </div>

                  {/* Dynamic Permission Matrix */}
                  <div className="space-y-2 pt-1">
                    {[
                      {
                        label: 'View posts & reels',
                        allowed: canViewPosts,
                        note: canViewPosts ? 'Visible' : 'Approval required',
                      },
                      { label: 'Comment on posts', allowed: canComment, note: settings.commentScope },
                      { label: 'Mention & tag you', allowed: canMention, note: settings.mentionScope },
                      {
                        label: 'StoryForge remix',
                        allowed: canRemix,
                        note: settings.storyForgeRemixing ? settings.remixScope : 'Disabled',
                      },
                      { label: 'Send message request', allowed: canMessage, note: settings.messageScope },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                      >
                        <span className="text-[11px] font-medium text-zinc-300">{row.label}</span>
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                            row.allowed ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {row.allowed ? <CheckIcon className="w-3 h-3" /> : <LockIcon className="w-3 h-3" />}
                          {row.note}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Provenance Footnote */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {settings.disableAiTraining && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/20 text-[10px] font-semibold text-emerald-300">
                        <ShieldOffIcon className="w-3 h-3" />
                        No AI Training
                      </span>
                    )}
                    {settings.searchIndexing && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-500/10 border border-sky-400/20 text-[10px] font-semibold text-sky-300">
                        <GlobeIcon className="w-3 h-3" />
                        Indexed
                      </span>
                    )}
                    {settings.requireAttribution && settings.storyForgeRemixing && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-violet-500/15 border border-violet-400/25 text-[10px] font-semibold text-violet-200">
                        CC-BY 4.0
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* Floating Unsaved Changes / Save Preferences Bar */}
      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-xl rounded-2xl px-4 py-3 backdrop-blur-2xl border shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex items-center justify-between gap-3 transition-all duration-300 ${
          hasUnsavedChanges
            ? 'bg-[#121220]/95 border-violet-500/45 translate-y-0 opacity-100'
            : 'bg-[#0b0b12]/85 border-white/[0.08] translate-y-0 opacity-95'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              hasUnsavedChanges ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' : 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
            }`}
          />
          <p className="text-xs font-medium text-zinc-200 truncate">
            {hasUnsavedChanges ? 'You have unsaved privacy changes' : 'All preferences are up to date'}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
          >
            <RotateCcwIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.7)] transition-all"
          >
            Save Preferences
          </button>
        </div>
      </div>

      {/* Blocked & Muted Lists Modal */}
      {showRestrictedModal && (
        <div
          onClick={() => setShowRestrictedModal(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#0d0d16] border border-white/[0.12] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Blocked &amp; Muted Accounts</h3>
                <p className="text-[11px] text-zinc-400">Manage restricted accounts across VYBE.</p>
              </div>
              <button
                onClick={() => setShowRestrictedModal(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-2.5 max-h-80 overflow-y-auto">
              {restrictedUsers.length === 0 ? (
                <p className="py-8 text-center text-xs text-zinc-500">Your restricted list is empty.</p>
              ) : (
                restrictedUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-white/[0.07] flex items-center justify-center text-xs font-bold text-zinc-200 shrink-0">
                        {user.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-semibold text-white truncate">{user.handle}</p>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                              user.type === 'blocked'
                                ? 'bg-rose-500/15 text-rose-300'
                                : 'bg-amber-500/15 text-amber-300'
                            }`}
                          >
                            {user.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500 truncate">{user.reason}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRestoreUser(user.id, user.handle, user.type)}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-violet-600 text-[11px] font-semibold text-zinc-200 hover:text-white border border-white/[0.1] hover:border-transparent transition-all shrink-0"
                    >
                      {user.type === 'blocked' ? 'Unblock' : 'Unmute'}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 right-6 z-50 rounded-xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl px-4 py-2.5 text-xs font-medium text-white shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_8px_#8B5CF6]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
