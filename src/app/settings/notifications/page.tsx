'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Search as SidebarSearchIcon,
  Layers,
  User as SidebarUserIcon,
  Eye,
  Shield,
  Compass,
  Film,
  Users,
  Bell,
  Accessibility,
  Globe,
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

// ---------- Crisp Minimal Inline SVG Icons ----------
type IconProps = { className?: string };

const Icon = ({ d, className = 'w-5 h-5', children }: IconProps & { d?: string; children?: React.ReactNode }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

const ArrowLeftIcon = (p: IconProps) => <Icon {...p} d="M19 12H5M12 19l-7-7 7-7" />;
const ChevronRightIcon = (p: IconProps) => <Icon {...p} d="M9 18l6-6-6-6" />;
const BellOffIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    <path d="M18.63 13A17.89 17.89 0 0 1 18 8" />
    <path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14" />
    <path d="M18 8a6 6 0 0 0-9.33-5" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </Icon>
);
const MoonIcon = (p: IconProps) => <Icon {...p} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />;
const HeartIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
  />
);
const MessageIcon = (p: IconProps) => <Icon {...p} d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />;
const UsersIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);
const FilmIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 4v16M17 4v16M3 12h18" />
  </Icon>
);
const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </Icon>
);
const VolumeIcon = (p: IconProps) => (
  <Icon {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
  </Icon>
);
const VibrateIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="8" y="4" width="8" height="16" rx="2" />
    <path d="M4 8l-2 2 2 2-2 2 2 2M20 8l2 2-2 2 2 2-2 2" />
  </Icon>
);
const PlayIcon = (p: IconProps) => (
  <Icon {...p}>
    <polygon points="6 4 20 12 6 20 6 4" />
  </Icon>
);
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const SparklesIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"
  />
);

// ---------- Synthesized Tone Preview (no external audio needed) ----------
function playTone(tone: string) {
  if (tone === 'Silent') return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const beep = (freq: number, start: number, dur: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.02);
    };
    if (tone === 'Soft Chime') {
      beep(523.25, 0, 0.22);
      beep(659.25, 0.08, 0.28);
    } else if (tone === 'Glass Drop') {
      beep(880, 0, 0.16);
      beep(1174.66, 0.06, 0.22);
    } else if (tone === 'Aurora Ping') {
      beep(587.33, 0, 0.18);
      beep(880, 0.08, 0.28);
    } else {
      beep(440, 0, 0.18);
    }
  } catch {
    // ignore autoplay blocks
  }
}

// ---------- Reusable Toggle ----------
function Switch({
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
      <span
        className={`block w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

// ---------- Types ----------
type PageView = 'main' | 'posts' | 'messages' | 'followers' | 'reels' | 'email' | 'sleep' | 'sound' | 'vibration';
type RadioOption = 'off' | 'following' | 'everyone';

const TONE_OPTIONS = ['Soft Chime', 'Glass Drop', 'Aurora Ping', 'Classic Pop', 'Silent'];
const VIBRATION_OPTIONS = ['Default', 'Short', 'Double Tap', 'Long', 'Off'];

export default function NotificationsSettingsPage() {
  const router = useRouter();
  const [view, setView] = useState<PageView>('main');
  const [toast, setToast] = useState<string | null>(null);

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

  // Master & Quiet controls
  const [pauseAll, setPauseAll] = useState(false);
  const [sleepEnabled, setSleepEnabled] = useState(false);
  const [sleepStart, setSleepStart] = useState('22:30');
  const [sleepEnd, setSleepEnd] = useState('07:00');

  // Posts, Stories & Comments
  const [likes, setLikes] = useState<RadioOption>('everyone');
  const [comments, setComments] = useState<RadioOption>('everyone');
  const [storyReplies, setStoryReplies] = useState<RadioOption>('following');

  // Messages & Calls
  const [dmRequests, setDmRequests] = useState(true);
  const [dmMessages, setDmMessages] = useState(true);
  const [groupMentionsOnly, setGroupMentionsOnly] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  // Following & Followers
  const [newFollowers, setNewFollowers] = useState(true);
  const [acceptedFollows, setAcceptedFollows] = useState(true);

  // Live & Reels
  const [liveVideos, setLiveVideos] = useState(true);
  const [reelRemixes, setReelRemixes] = useState(false);

  // Email
  const [emailProduct, setEmailProduct] = useState(true);
  const [emailSecurity, setEmailSecurity] = useState(true);

  // Custom Sound & Vibration
  const [selectedTone, setSelectedTone] = useState('Soft Chime');
  const [selectedVibration, setSelectedVibration] = useState('Default');

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const titles: Record<PageView, string> = {
    main: 'Notifications',
    posts: 'Posts, Stories & Comments',
    messages: 'Messages & Calls',
    followers: 'Following & Followers',
    reels: 'Live & Reels',
    email: 'Email Notifications',
    sleep: 'Sleep Mode',
    sound: 'Custom Sound',
    vibration: 'Vibration',
  };

  // Helper for simple radio group rows
  const renderRadioSection = (title: string, value: RadioOption, onChange: (v: RadioOption) => void) => (
    <div className="py-3 border-b border-white/[0.06] last:border-b-0">
      <p className="px-5 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">{title}</p>
      {(
        [
          { id: 'off', label: 'Off' },
          { id: 'following', label: 'From people I follow' },
          { id: 'everyone', label: 'From everyone' },
        ] as { id: RadioOption; label: string }[]
      ).map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => {
            onChange(opt.id);
            showToast(`${title}: ${opt.label}`);
          }}
          className="w-full px-5 py-3 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
        >
          <span className="text-sm text-zinc-100">{opt.label}</span>
          <span
            className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
              value === opt.id ? 'bg-violet-600 border-violet-500 text-white' : 'border-zinc-600'
            }`}
          >
            {value === opt.id && <CheckIcon className="w-3 h-3" />}
          </span>
        </button>
      ))}
    </div>
  );

  // Reusable navigation row
  const NavRow = ({
    icon,
    label,
    subtitle,
    onClick,
  }: {
    icon: React.ReactNode;
    label: string;
    subtitle?: string;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] transition-colors"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span className="text-zinc-400 shrink-0">{icon}</span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-white truncate">{label}</p>
          {subtitle && <p className="text-xs text-zinc-400 truncate mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <ChevronRightIcon className="w-4 h-4 text-zinc-500 shrink-0" />
    </button>
  );

  // Reusable toggle row
  const ToggleRow = ({
    label,
    subtitle,
    checked,
    onChange,
  }: {
    label: string;
    subtitle?: string;
    checked: boolean;
    onChange: (next: boolean) => void;
  }) => (
    <div className="px-5 py-4 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-white">{label}</p>
        {subtitle && <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>}
      </div>
      <Switch
        checked={checked}
        onChange={(v) => {
          onChange(v);
          showToast(`${label} ${v ? 'enabled' : 'disabled'}`);
        }}
        label={label}
      />
    </div>
  );

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 overflow-x-hidden selection:bg-violet-500/30"
      style={{
        backgroundColor: '#050508',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      {/* Ambient Obsidian Radial Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-44 -left-32 w-[540px] h-[540px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-140px] right-[-80px] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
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
            isSidebarVisible ? 'opacity-0 -translate-x-4' : 'opacity-70'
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
            const active = cat.id === 'Notifications';
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                  if (cat.id === 'Account Centre') router.push('/settings/account');
                  else if (cat.id === 'Privacy & Audience') router.push('/settings/privacy');
                  else if (cat.id === 'Security') router.push('/settings/security');
                  else if (cat.id === 'Interests') router.push('/settings/interests');
                  else if (cat.id !== 'Notifications') router.push('/settings');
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
          <div className="mx-auto max-w-5xl rounded-2xl bg-[#090910]/80 border border-white/[0.08] backdrop-blur-2xl px-3.5 sm:px-5 h-16 flex items-center justify-between gap-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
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
                <span className="font-semibold text-white truncate">{titles[view]}</span>
              </div>
              <span className="sm:hidden text-xs font-semibold text-white truncate">{titles[view]}</span>
            </div>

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

        {/* Desktop Workspace */}
        <main className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-8 pb-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">{titles[view]}</h1>
              <p className="text-xs sm:text-sm text-zinc-400">
                Quiet hours, digest cadence, and high-signal priority alerts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => (view === 'main' ? router.push('/settings') : setView('main'))}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>{view === 'main' ? 'Back to Overview' : 'Back to Notifications'}</span>
            </button>
          </div>

          <div className="rounded-3xl bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl overflow-hidden">
            {/* ---------- MAIN VIEW ---------- */}
            {view === 'main' && (
              <div className="divide-y divide-white/[0.06]">
                {/* Section 1: Push Controls */}
                <section className="py-2">
                  <div className="px-5 py-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="text-zinc-400 shrink-0">
                        <BellOffIcon className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">Pause all</p>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {pauseAll ? 'All push notifications are paused' : 'Temporarily pause notifications'}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={pauseAll}
                      onChange={(v) => {
                        setPauseAll(v);
                        showToast(v ? 'All notifications paused' : 'Notifications resumed');
                      }}
                      label="Pause all notifications"
                    />
                  </div>

                  <NavRow
                    icon={<MoonIcon className="w-5 h-5" />}
                    label="Sleep mode"
                    subtitle={sleepEnabled ? `On · ${sleepStart} – ${sleepEnd}` : 'Off'}
                    onClick={() => setView('sleep')}
                  />
                </section>

                {/* Section 2: Categories (dimmed if paused) */}
                <section className={`py-2 transition-opacity ${pauseAll ? 'opacity-45 pointer-events-none' : 'opacity-100'}`}>
                  <p className="px-5 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Preferences
                  </p>
                  <NavRow
                    icon={<HeartIcon className="w-5 h-5" />}
                    label="Posts, stories and comments"
                    onClick={() => setView('posts')}
                  />
                  <NavRow
                    icon={<MessageIcon className="w-5 h-5" />}
                    label="Messages and calls"
                    onClick={() => setView('messages')}
                  />
                  <NavRow
                    icon={<UsersIcon className="w-5 h-5" />}
                    label="Following and followers"
                    onClick={() => setView('followers')}
                  />
                  <NavRow
                    icon={<FilmIcon className="w-5 h-5" />}
                    label="Live and reels"
                    onClick={() => setView('reels')}
                  />
                </section>

                {/* Section 3: Customise */}
                <section className="py-2">
                  <p className="px-5 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Customise
                  </p>
                  <NavRow
                    icon={<VolumeIcon className="w-5 h-5" />}
                    label="Custom sound"
                    subtitle={selectedTone}
                    onClick={() => setView('sound')}
                  />
                  <NavRow
                    icon={<VibrateIcon className="w-5 h-5" />}
                    label="Vibration"
                    subtitle={selectedVibration}
                    onClick={() => setView('vibration')}
                  />
                </section>

                {/* Section 4: Other */}
                <section className="py-2">
                  <p className="px-5 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Other
                  </p>
                  <NavRow
                    icon={<MailIcon className="w-5 h-5" />}
                    label="Email notifications"
                    onClick={() => setView('email')}
                  />
                </section>
              </div>
            )}

            {/* ---------- SUBVIEW: POSTS, STORIES & COMMENTS ---------- */}
            {view === 'posts' && (
              <div>
                {renderRadioSection('Likes', likes, setLikes)}
                {renderRadioSection('Comments', comments, setComments)}
                {renderRadioSection('Story replies', storyReplies, setStoryReplies)}
              </div>
            )}

            {/* ---------- SUBVIEW: MESSAGES & CALLS ---------- */}
            {view === 'messages' && (
              <div className="divide-y divide-white/[0.06]">
                <ToggleRow
                  label="Message requests"
                  subtitle="New requests from people you don't follow"
                  checked={dmRequests}
                  onChange={setDmRequests}
                />
                <ToggleRow
                  label="Direct messages"
                  subtitle="Notifications for new chats"
                  checked={dmMessages}
                  onChange={setDmMessages}
                />
                <ToggleRow
                  label="Group mentions only"
                  subtitle="Mute group chats unless someone @mentions you"
                  checked={groupMentionsOnly}
                  onChange={setGroupMentionsOnly}
                />
                <ToggleRow
                  label="Show message preview"
                  subtitle="Display sender and message text on banners"
                  checked={showPreview}
                  onChange={setShowPreview}
                />
              </div>
            )}

            {/* ---------- SUBVIEW: FOLLOWING & FOLLOWERS ---------- */}
            {view === 'followers' && (
              <div className="divide-y divide-white/[0.06]">
                <ToggleRow
                  label="New followers"
                  subtitle="Get notified when someone follows you"
                  checked={newFollowers}
                  onChange={setNewFollowers}
                />
                <ToggleRow
                  label="Accepted follow requests"
                  subtitle="When someone accepts your request"
                  checked={acceptedFollows}
                  onChange={setAcceptedFollows}
                />
              </div>
            )}

            {/* ---------- SUBVIEW: LIVE & REELS ---------- */}
            {view === 'reels' && (
              <div className="divide-y divide-white/[0.06]">
                <ToggleRow
                  label="Live videos"
                  subtitle="When creators you follow go live"
                  checked={liveVideos}
                  onChange={setLiveVideos}
                />
                <ToggleRow
                  label="Reel remixes"
                  subtitle="When someone remixes your reel"
                  checked={reelRemixes}
                  onChange={setReelRemixes}
                />
              </div>
            )}

            {/* ---------- SUBVIEW: EMAIL ---------- */}
            {view === 'email' && (
              <div className="divide-y divide-white/[0.06]">
                <ToggleRow
                  label="Product updates"
                  subtitle="News and new features from VYBE"
                  checked={emailProduct}
                  onChange={setEmailProduct}
                />
                <ToggleRow
                  label="Security & login alerts"
                  subtitle="Important account activity notices"
                  checked={emailSecurity}
                  onChange={setEmailSecurity}
                />
              </div>
            )}

            {/* ---------- SUBVIEW: SLEEP MODE ---------- */}
            {view === 'sleep' && (
              <div className="divide-y divide-white/[0.06]">
                <ToggleRow
                  label="Sleep mode"
                  subtitle="Automatically mute notifications at night"
                  checked={sleepEnabled}
                  onChange={setSleepEnabled}
                />
                <div className="px-5 py-4 space-y-4">
                  <label className="flex items-center justify-between gap-4">
                    <span className="text-sm text-zinc-200">Start time</span>
                    <input
                      type="time"
                      value={sleepStart}
                      onChange={(e) => setSleepStart(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-violet-500"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-4">
                    <span className="text-sm text-zinc-200">End time</span>
                    <input
                      type="time"
                      value={sleepEnd}
                      onChange={(e) => setSleepEnd(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-violet-500"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* ---------- SUBVIEW: CUSTOM SOUND ---------- */}
            {view === 'sound' && (
              <div className="divide-y divide-white/[0.06]">
                {TONE_OPTIONS.map((tone) => (
                  <div
                    key={tone}
                    className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTone(tone);
                        playTone(tone);
                        showToast(`Sound set to ${tone}`);
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <span
                        className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                          selectedTone === tone ? 'bg-violet-600 border-violet-500 text-white' : 'border-zinc-600'
                        }`}
                      >
                        {selectedTone === tone && <CheckIcon className="w-3 h-3" />}
                      </span>
                      <span className="text-sm text-zinc-100">{tone}</span>
                    </button>

                    {tone !== 'Silent' && (
                      <button
                        type="button"
                        onClick={() => playTone(tone)}
                        aria-label={`Preview ${tone}`}
                        className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 transition-colors"
                      >
                        <PlayIcon className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ---------- SUBVIEW: VIBRATION ---------- */}
            {view === 'vibration' && (
              <div className="divide-y divide-white/[0.06]">
                {VIBRATION_OPTIONS.map((pat) => (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => {
                      setSelectedVibration(pat);
                      if (pat !== 'Off' && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                        navigator.vibrate(pat === 'Long' ? 240 : pat === 'Double Tap' ? [60, 60, 60] : 90);
                      }
                      showToast(`Vibration set to ${pat}`);
                    }}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
                  >
                    <span className="text-sm text-zinc-100">{pat}</span>
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                        selectedVibration === pat ? 'bg-violet-600 border-violet-500 text-white' : 'border-zinc-600'
                      }`}
                    >
                      {selectedVibration === pat && <CheckIcon className="w-3 h-3" />}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Minimal Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl px-4 py-2.5 text-xs font-medium text-white shadow-2xl flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_8px_#8B5CF6]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
