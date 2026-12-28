'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Search,
  Layers,
  User,
  Eye,
  Shield,
  Sparkles,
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
  Check,
  AlertTriangle,
  ChevronRight,
  X,
  Command,
  Flame,
  Smartphone,
  Laptop,
  Plus,
  Wind,
  BadgeCheck,
  SlidersHorizontal,
  LogOut,
} from 'lucide-react';

type AccentKey = 'violet' | 'cyan' | 'emerald';

interface AccentTheme {
  id: AccentKey;
  label: string;
  primary: string;
  secondary: string;
  rgb: string;
  glow: string;
  text: string;
  border: string;
  bgSoft: string;
}

interface SettingsCategory {
  id: string;
  label: string;
  group: 'Core' | 'Privacy & Safety' | 'Experience' | 'Support';
  icon: React.FC<{ className?: string }>;
  summary: string;
}

interface ActiveSession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current?: boolean;
  type: 'laptop' | 'phone';
}

interface PrivacyToggles {
  comments: boolean;
  mentions: boolean;
  tags: boolean;
  remixing: boolean;
}

const ACCENT_THEMES: Record<AccentKey, AccentTheme> = {
  violet: {
    id: 'violet',
    label: 'Obsidian Violet',
    primary: '#7C3AED',
    secondary: '#4F46E5',
    rgb: '124, 58, 237',
    glow: 'rgba(124, 58, 237, 0.32)',
    text: 'text-violet-300',
    border: 'border-violet-400/35',
    bgSoft: 'bg-violet-500/15',
  },
  cyan: {
    id: 'cyan',
    label: 'Cyber Cyan',
    primary: '#06B6D4',
    secondary: '#0284C7',
    rgb: '6, 182, 212',
    glow: 'rgba(6, 182, 212, 0.30)',
    text: 'text-cyan-300',
    border: 'border-cyan-400/35',
    bgSoft: 'bg-cyan-500/15',
  },
  emerald: {
    id: 'emerald',
    label: 'Emerald Mist',
    primary: '#10B981',
    secondary: '#059669',
    rgb: '16, 185, 129',
    glow: 'rgba(16, 185, 129, 0.28)',
    text: 'text-emerald-300',
    border: 'border-emerald-400/35',
    bgSoft: 'bg-emerald-500/15',
  },
};

const SETTINGS_CATEGORIES: SettingsCategory[] = [
  { id: 'Overview', label: 'Overview', group: 'Core', icon: Layers, summary: 'At-a-glance command centre for your VYBE identity, security, and wellbeing.' },
  { id: 'Account Centre', label: 'Account Centre', group: 'Core', icon: User, summary: 'Manage your Vybeofficial profile, handle, bio, and connected identity.' },
  { id: 'Privacy & Audience', label: 'Privacy & Audience', group: 'Privacy & Safety', icon: Eye, summary: 'Control who can comment, mention, tag, and remix your work.' },
  { id: 'Security', label: 'Security', group: 'Privacy & Safety', icon: Shield, summary: 'Two-factor authentication, passkeys, and active device sessions.' },
  { id: 'Interests', label: 'Interests', group: 'Experience', icon: Compass, summary: 'Curate the topics that shape your Explore & Discovery feeds.' },
  { id: 'StoryForge', label: 'StoryForge', group: 'Experience', icon: Film, summary: 'Consent metadata, provenance watermarks, and studio export defaults.' },
  { id: 'Notifications', label: 'Notifications', group: 'Experience', icon: Bell, summary: 'Quiet hours, digest cadence, and high-signal priority alerts.' },
  { id: 'Content & Feed', label: 'Content & Feed', group: 'Experience', icon: SlidersHorizontal, summary: 'Chronological defaults, slow-media pacing, and ranking transparency.' },
  { id: 'Accessibility', label: 'Accessibility', group: 'Experience', icon: Accessibility, summary: 'Reduced motion, contrast calibration, and keyboard focus rings.' },
  { id: 'Language & Region', label: 'Language & Region', group: 'Experience', icon: Globe, summary: 'Display language, regional date formats, and local time zone.' },
  { id: 'Contact Support', label: 'Contact Support', group: 'Support', icon: LifeBuoy, summary: 'Direct channel to VYBE Trust & Safety specialists.' },
];

const INITIAL_SESSIONS: ActiveSession[] = [
  { id: 's1', device: 'MacBook Pro 16" · Chrome', location: 'Coimbatore, IN', lastActive: 'Active now', current: true, type: 'laptop' },
  { id: 's2', device: 'iPhone 16 Pro · VYBE iOS', location: 'Bengaluru, IN', lastActive: '18m ago', type: 'phone' },
];

function SpotlightCard({
  children,
  className = '',
  accentRgb,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  accentRgb: string;
  onClick?: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-2xl transition-all duration-300 ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={{
        boxShadow: pos.active
          ? `inset 0 1px 0 0 rgba(255,255,255,0.12), 0 24px 60px -28px rgba(${accentRgb}, 0.35)`
          : 'inset 0 1px 0 0 rgba(255,255,255,0.06), 0 18px 45px -24px rgba(0,0,0,0.85)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(${accentRgb}, 0.16), transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
  accentColor,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  accentColor: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-white/10 transition-colors duration-200 focus:outline-none"
      style={{
        backgroundColor: checked ? accentColor : 'rgba(255, 255, 255, 0.08)',
        boxShadow: checked ? `0 0 16px -2px ${accentColor}` : 'none',
      }}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export default function SettingsDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('Overview');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [sidebarPinned, setSidebarPinned] = useState<boolean>(false);
  const [sidebarQuery, setSidebarQuery] = useState<string>('');
  const revealTimer = useRef<number | null>(null);
  const hideTimer = useRef<number | null>(null);

  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [cmdQuery, setCmdQuery] = useState<string>('');
  const cmdInputRef = useRef<HTMLInputElement>(null);

  const [accentKey, setAccentKey] = useState<AccentKey>('violet');
  const [displayName, setDisplayName] = useState<string>('Vybeofficial');
  const [handle, setHandle] = useState<string>('@vybeofficial');
  const [bio, setBio] = useState<string>('Building calm, ethical, high-craft digital spaces for curious minds.');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(false);
  const [sessions, setSessions] = useState<ActiveSession[]>(INITIAL_SESSIONS);
  const [dailyGoal, setDailyGoal] = useState<number>(45);
  const [focusMode, setFocusMode] = useState<'Create' | 'Learn' | 'Explore'>('Create');
  const [streakDays] = useState<number>(12);
  const [privacy, setPrivacy] = useState<PrivacyToggles>({
    comments: true,
    mentions: true,
    tags: true,
    remixing: false,
  });
  const [interests, setInterests] = useState<string[]>(['AI', 'Programming', 'Cybersecurity', 'Design']);
  const [newInterest, setNewInterest] = useState<string>('');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [dotGridEnabled, setDotGridEnabled] = useState<boolean>(true);
  const [toast, setToast] = useState<string | null>(null);

  const [breathingOpen, setBreathingOpen] = useState<boolean>(false);
  const [breathSeconds, setBreathSeconds] = useState<number>(60);

  const theme = ACCENT_THEMES[accentKey];
  const notify = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!breathingOpen) return;
    setBreathSeconds(60);
    const id = window.setInterval(() => {
      setBreathSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathingOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setBreathingOpen(false);
        if (!sidebarPinned) setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sidebarPinned]);

  useEffect(() => {
    if (cmdOpen) {
      window.setTimeout(() => cmdInputRef.current?.focus(), 40);
    } else {
      setCmdQuery('');
    }
  }, [cmdOpen]);

  const scheduleReveal = () => {
    if (hideTimer.current) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    if (sidebarOpen || revealTimer.current) return;
    revealTimer.current = window.setTimeout(() => {
      setSidebarOpen(true);
      revealTimer.current = null;
    }, 80);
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
    hideTimer.current = window.setTimeout(() => {
      setSidebarOpen(false);
    }, 260);
  };

  const isSidebarVisible = sidebarOpen || sidebarPinned;

  const securityScore = useMemo(() => {
    let score = 58;
    if (twoFactorEnabled) score += 32;
    if (sessions.length <= 2) score += 6;
    if (!privacy.remixing) score += 4;
    return Math.min(100, score);
  }, [twoFactorEnabled, sessions.length, privacy.remixing]);

  const filteredSidebarItems = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return SETTINGS_CATEGORIES;
    return SETTINGS_CATEGORIES.filter(
      (c) => c.label.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q),
    );
  }, [sidebarQuery]);

  const filteredCmdItems = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return SETTINGS_CATEGORIES;
    return SETTINGS_CATEGORIES.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q),
    );
  }, [cmdQuery]);

  const activeCategory = SETTINGS_CATEGORIES.find((c) => c.id === activeTab) || SETTINGS_CATEGORIES[0]!;

  const togglePrivacyKey = (key: keyof PrivacyToggles, label: string) => {
    setPrivacy((prev) => {
      const next = !prev[key];
      notify(`${label}: ${next ? 'Enabled' : 'Disabled'}`);
      return { ...prev, [key]: next };
    });
  };

  const adjustGoal = (delta: number) => {
    setDailyGoal((g) => Math.max(15, Math.min(180, g + delta)));
  };

  const handleAddInterest = () => {
    const val = newInterest.trim();
    if (!val) return;
    if (interests.some((i) => i.toLowerCase() === val.toLowerCase())) {
      notify('Interest already added');
      return;
    }
    setInterests((prev) => [...prev, val]);
    setNewInterest('');
    notify(`Added "${val}" to your interests`);
  };

  const handleRevokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    notify('Device session revoked');
  };

  const gaugeRadius = 46;
  const gaugeCirc = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCirc - (gaugeCirc * securityScore) / 100;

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
        @keyframes meshDrift {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.85; }
          50% { transform: translate(2%, -2%) scale(1.06); opacity: 1; }
        }
        .animate-mesh { animation: meshDrift 14s ease-in-out infinite; }
        @keyframes breatheRing {
          0%, 100% { transform: scale(0.88); }
          50% { transform: scale(1.16); }
        }
        .animate-breath { animation: breatheRing 6s ease-in-out infinite; }
        @keyframes pulseHandle {
          0%, 100% { opacity: 0.55; box-shadow: 0 0 10px rgba(${theme.rgb}, 0.55); }
          50% { opacity: 1; box-shadow: 0 0 22px rgba(${theme.rgb}, 0.95); }
        }
        .animate-handle { animation: pulseHandle 2.6s ease-in-out infinite; }
      `}</style>

      {/* Ambient Animated Mesh Background */}
      <div className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${reducedMotion ? '' : 'animate-mesh'}`}>
        <div
          className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full blur-[120px]"
          style={{ background: `radial-gradient(circle, rgba(${theme.rgb}, 0.24) 0%, transparent 70%)` }}
        />
        <div
          className="absolute top-12 right-[-120px] w-[480px] h-[480px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-160px] left-[32%] w-[520px] h-[520px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.11) 0%, transparent 70%)' }}
        />
      </div>

      {dotGridEnabled && (
        <div
          className="pointer-events-none fixed inset-0 z-0 opacity-[0.22]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
      )}

      {/* Hidden Left-Edge Trigger Zone */}
      <div
        onMouseEnter={scheduleReveal}
        aria-label="Hover left edge to reveal settings navigation"
        className="fixed left-0 top-0 h-full w-6 z-40 cursor-e-resize flex items-center"
      >
        <div
          className={`w-1.5 h-24 rounded-r-full transition-all duration-300 ${
            isSidebarVisible ? 'opacity-0 -translate-x-4' : 'animate-handle'
          }`}
          style={{
            background: `linear-gradient(180deg, transparent, ${theme.primary}, transparent)`,
          }}
        />
      </div>

      {isSidebarVisible && !sidebarPinned && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[3px] transition-opacity duration-300"
        />
      )}

      {/* Auto-Reveal Frosted Obsidian Sidebar */}
      <aside
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleHide}
        className={`fixed left-0 top-0 h-screen w-[284px] z-50 flex flex-col border-r border-white/[0.09] transition-transform duration-300 ease-out shadow-[24px_0_80px_rgba(0,0,0,0.88)] ${
          isSidebarVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(12,12,20,0.92) 0%, rgba(5,5,9,0.96) 100%)',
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
              onClick={() => {
                setSidebarPinned((p) => {
                  const next = !p;
                  if (next) setSidebarOpen(true);
                  notify(next ? 'Sidebar pinned' : 'Sidebar auto-hide enabled');
                  return next;
                });
              }}
              title={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar open'}
              className={`p-1.5 rounded-lg border transition-all ${
                sidebarPinned
                  ? `${theme.bgSoft} ${theme.border} ${theme.text}`
                  : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {sidebarPinned ? <Pin className="w-3.5 h-3.5" /> : <PinOff className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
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
            const Icon = cat.icon;
            const active = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (cat.id === 'Account Centre') {
                    router.push('/settings/account');
                  } else if (cat.id === 'Privacy & Audience') {
                    router.push('/settings/privacy');
                  } else if (cat.id === 'Security') {
                    router.push('/settings/security');
                  } else if (cat.id === 'Interests') {
                    router.push('/settings/interests');
                  } else if (cat.id === 'Notifications') {
                    router.push('/settings/notifications');
                  } else if (cat.id === 'Accessibility') {
                    router.push('/settings/accessibility');
                  } else if (cat.id === 'Contact Support') {
                    router.push('/support/contact');
                  } else {
                    setActiveTab(cat.id);
                  }
                  if (!sidebarPinned) setSidebarOpen(false);
                }}
                className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all text-left ${
                  active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                }`}
                style={
                  active
                    ? {
                        background: `linear-gradient(90deg, rgba(${theme.rgb}, 0.28) 0%, rgba(${theme.rgb}, 0.08) 100%)`,
                        boxShadow: `inset 0 0 0 1px rgba(${theme.rgb}, 0.35)`,
                      }
                    : undefined
                }
              >
                {active && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
                    style={{ backgroundColor: theme.primary, boxShadow: `0 0 12px ${theme.primary}` }}
                  />
                )}
                <Icon className={`w-4 h-4 shrink-0 ${active ? theme.text : 'text-zinc-500'}`} />
                <span className="truncate">{cat.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-white/[0.07]">
          <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-white/[0.025]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
              >
                VO
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{displayName}</p>
                <p className="text-[10px] text-zinc-400 truncate">{handle}</p>
              </div>
            </div>
            <button
              onClick={() => notify('Signed out cleanly (demo)')}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06]"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-[284px]' : 'pl-0'}`}>
        <header className="sticky top-0 z-30 px-4 sm:px-6 lg:px-10 pt-4 pb-2">
          <div className="mx-auto max-w-[1320px] rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-2xl px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={keepOpen}
                title="Open navigation drawer"
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-colors shrink-0"
              >
                <Sparkles className={`w-4 h-4 ${theme.text}`} />
              </button>
              <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
                <span className="text-zinc-500 hidden sm:inline">Settings &amp; Activity</span>
                <ChevronRight className="w-3.5 h-3.5 text-zinc-600 hidden sm:inline" />
                <span className="font-semibold text-white truncate">{activeTab}</span>
              </div>
            </div>

            <button
              onClick={() => setCmdOpen(true)}
              className="hidden md:flex items-center justify-between gap-6 w-[280px] lg:w-[340px] px-3.5 py-1.5 rounded-xl bg-white/[0.035] hover:bg-white/[0.06] border border-white/[0.08] text-xs text-zinc-400 transition-all"
            >
              <span className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-zinc-500" />
                <span>Search settings…</span>
              </span>
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[10px] font-mono text-zinc-300">
                <Command className="w-2.5 h-2.5" />K
              </span>
            </button>

            <button
              onClick={() => router.push('/settings/account')}
              className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] transition-all shrink-0"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
              >
                VO
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-[11px] font-semibold text-white leading-tight">
                  {displayName} <span className="text-zinc-400 font-normal">· {handle}</span>
                </p>
                <p className="text-[10px] text-emerald-300 flex items-center gap-1 leading-tight">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Focus Active
                </p>
              </div>
            </button>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10 py-6 pb-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-[34px] font-extrabold tracking-tight text-white">
                {activeTab === 'Overview' ? 'Settings & Activity Centre' : activeCategory.label}
              </h1>
              <p className="text-sm text-zinc-400 mt-1.5 max-w-2xl">{activeCategory.summary}</p>
            </div>
            {activeTab !== 'Overview' && (
              <button
                onClick={() => setActiveTab('Overview')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-zinc-200 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            )}
          </div>

          {activeTab === 'Overview' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <SpotlightCard accentRgb={theme.rgb} className="md:col-span-12 p-6 sm:p-7">
                <div
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    background: `radial-gradient(50% 100% at 0% 50%, rgba(${theme.rgb}, 0.28) 0%, transparent 70%), radial-gradient(40% 100% at 100% 0%, rgba(6, 182, 212, 0.16) 0%, transparent 65%)`,
                  }}
                />
                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <div
                      className="p-[2.5px] rounded-full shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, #06B6D4, ${theme.secondary})`,
                        boxShadow: `0 0 28px rgba(${theme.rgb}, 0.45)`,
                      }}
                    >
                      <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#090910] flex items-center justify-center font-extrabold text-xl text-white">
                        VO
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{displayName}</h2>
                        <BadgeCheck className={`w-5 h-5 ${theme.text}`} />
                      </div>
                      <p className="text-sm text-zinc-400 mt-0.5">{handle} · {bio}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-3">
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${theme.bgSoft} ${theme.border} ${theme.text}`}>
                          Creator Tier
                        </span>
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-200">
                          Active: {focusMode} Mode
                        </span>
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 tabular-nums">
                          {streakDays}-day mindful streak
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => router.push('/settings/account')}
                    className="self-start sm:self-center px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all hover:brightness-110 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                      boxShadow: `0 10px 28px -8px ${theme.glow}`,
                    }}
                  >
                    Manage Account
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard accentRgb={theme.rgb} className="md:col-span-5 p-6 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-zinc-300 mb-1">
                      <Shield className={`w-4 h-4 ${theme.text}`} />
                      <h3 className="font-semibold text-sm text-white">Security Posture</h3>
                    </div>
                    <p className="text-xs text-zinc-400">Live account protection score</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                      twoFactorEnabled
                        ? 'bg-emerald-500/12 border-emerald-400/30 text-emerald-300'
                        : 'bg-amber-500/12 border-amber-400/30 text-amber-300'
                    }`}
                  >
                    {twoFactorEnabled ? <Check className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                    {twoFactorEnabled ? '2FA: Active' : '2FA: Disabled'}
                  </span>
                </div>

                <div className="flex items-center gap-6 my-6">
                  <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                    <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112">
                      <circle cx="56" cy="56" r={gaugeRadius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                      <circle
                        cx="56"
                        cy="56"
                        r={gaugeRadius}
                        fill="none"
                        stroke={twoFactorEnabled ? '#10B981' : theme.primary}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={gaugeCirc}
                        strokeDashoffset={gaugeOffset}
                        style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
                      />
                    </svg>
                    <div className="absolute text-center">
                      <p className="text-2xl font-extrabold text-white font-mono tabular-nums">{securityScore}</p>
                      <p className="text-[10px] text-zinc-400 uppercase tracking-wider">Score</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <p className="text-zinc-300">
                      Active sessions: <span className="font-mono font-semibold text-white tabular-nums">{sessions.length} devices</span>
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                      {twoFactorEnabled
                        ? 'Your account is fortified with two-factor authentication.'
                        : 'Enable 2FA to boost your security score by +32 points.'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setTwoFactorEnabled((prev) => {
                      const next = !prev;
                      notify(next ? '2FA Enabled — Security Score boosted!' : '2FA Disabled');
                      return next;
                    });
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-white transition-all border border-white/10 hover:brightness-110"
                  style={{
                    background: twoFactorEnabled
                      ? 'rgba(16, 185, 129, 0.16)'
                      : `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                  }}
                >
                  {twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                </button>
              </SpotlightCard>

              <SpotlightCard accentRgb={theme.rgb} className="md:col-span-7 p-6 flex flex-col justify-between">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className={`w-4 h-4 ${theme.text}`} />
                      <h3 className="font-semibold text-sm text-white">Focus &amp; Digital Wellbeing</h3>
                    </div>
                    <p className="text-xs text-zinc-400 tabular-nums">
                      Active: <span className="text-zinc-200 font-medium">{focusMode}</span> • Goal: <span className="text-white font-semibold">{dailyGoal}m/day</span>
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300 text-xs font-semibold tabular-nums">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{streakDays}d Streak</span>
                  </div>
                </div>

                <div className="my-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2 tabular-nums">
                      <span className="text-zinc-400">Daily mindful allocation</span>
                      <span className={`font-mono font-semibold ${theme.text}`}>{Math.round((dailyGoal / 180) * 100)}% of 3h cap</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-white/[0.06] overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${(dailyGoal / 180) * 100}%`,
                          background: `linear-gradient(90deg, ${theme.primary}, #06B6D4)`,
                          boxShadow: `0 0 18px ${theme.glow}`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => adjustGoal(-15)}
                      className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-sm font-bold text-white"
                    >
                      −
                    </button>
                    <input
                      type="range"
                      min={15}
                      max={180}
                      step={5}
                      value={dailyGoal}
                      onChange={(e) => setDailyGoal(Number(e.target.value))}
                      className="flex-1 min-w-[120px] accent-violet-500 cursor-pointer"
                    />
                    <button
                      onClick={() => adjustGoal(15)}
                      className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-sm font-bold text-white"
                    >
                      +
                    </button>
                    <span className="font-mono text-sm font-bold text-white w-14 text-right tabular-nums">{dailyGoal}m</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex p-1 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                    {(['Create', 'Learn', 'Explore'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => {
                          setFocusMode(m);
                          notify(`Focus mode set to ${m}`);
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                          focusMode === m ? `${theme.bgSoft} ${theme.text} font-semibold` : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setBreathingOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all hover:brightness-110"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                    }}
                  >
                    <Wind className="w-3.5 h-3.5" />
                    <span>Start 60s Breathing Reset</span>
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard accentRgb={theme.rgb} className="md:col-span-6 p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className={`w-4 h-4 ${theme.text}`} />
                    <h3 className="font-semibold text-sm text-white">Privacy &amp; Interactions</h3>
                  </div>
                  <button
                    onClick={() => router.push('/settings/privacy')}
                    className="text-xs text-zinc-400 hover:text-white flex items-center gap-1"
                  >
                    <span>Advanced</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3.5">
                  {[
                    { key: 'comments' as const, label: 'Comments', desc: privacy.comments ? 'Allowed from community' : 'Paused on new posts' },
                    { key: 'mentions' as const, label: 'Mentions', desc: privacy.mentions ? 'Anyone can @mention you' : 'Followers only' },
                    { key: 'tags' as const, label: 'Tags', desc: privacy.tags ? 'Manual approval enabled' : 'Auto-tags blocked' },
                    { key: 'remixing' as const, label: 'Remixing', desc: privacy.remixing ? 'StoryForge remixes allowed' : 'Original posts locked' },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06]"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-[11px] text-zinc-400">{item.desc}</p>
                      </div>
                      <ToggleSwitch
                        checked={privacy[item.key]}
                        onChange={() => togglePrivacyKey(item.key, item.label)}
                        accentColor={theme.primary}
                        label={item.label}
                      />
                    </div>
                  ))}
                </div>
              </SpotlightCard>

              <div className="md:col-span-6 grid grid-cols-1 gap-4">
                <SpotlightCard accentRgb={theme.rgb} className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Palette className={`w-4 h-4 ${theme.text}`} />
                      <h3 className="font-semibold text-sm text-white">Theme Accent</h3>
                    </div>
                    <span className="text-[11px] text-zinc-400">{theme.label}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(Object.values(ACCENT_THEMES) as AccentTheme[]).map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setAccentKey(t.id);
                          notify(`Accent switched to ${t.label}`);
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                          accentKey === t.id
                            ? 'bg-white/[0.08] border-white/25 text-white'
                            : 'bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: t.primary, boxShadow: `0 0 10px ${t.primary}` }} />
                        <span className="truncate">{t.label.split(' ')[1]}</span>
                      </button>
                    ))}
                  </div>
                </SpotlightCard>

                <SpotlightCard accentRgb={theme.rgb} className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Compass className={`w-4 h-4 ${theme.text}`} />
                      <h3 className="font-semibold text-sm text-white">Active Interests</h3>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 tabular-nums">{interests.length} selected</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-zinc-200"
                      >
                        <span>{topic}</span>
                        <button
                          onClick={() => {
                            setInterests((prev) => prev.filter((i) => i !== topic));
                            notify(`Removed "${topic}"`);
                          }}
                          className="text-zinc-500 hover:text-white"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <input
                      type="text"
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddInterest()}
                      placeholder="Add interest…"
                      className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white/25"
                    />
                    <button
                      onClick={handleAddInterest}
                      className="px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </SpotlightCard>

                <SpotlightCard
                  accentRgb={theme.rgb}
                  onClick={() => setActiveTab('Connected Apps')}
                  className="p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl ${theme.bgSoft} border ${theme.border} flex items-center justify-center ${theme.text}`}>
                      <Link2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-white">Connected Apps</h3>
                      <p className="text-xs text-zinc-400">GitHub, Figma &amp; StoryForge Cloud synced</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-500" />
                </SpotlightCard>
              </div>
            </div>
          ) : (
            <SpotlightCard accentRgb={theme.rgb} className="p-6 sm:p-8">
              {activeTab === 'Account Centre' && (
                <div className="max-w-2xl space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">Display Name</label>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-white/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">Handle</label>
                      <input
                        type="text"
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-white/30"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1.5">Bio</label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white resize-none focus:outline-none focus:border-white/30"
                    />
                  </div>
                  <button
                    onClick={() => notify('Profile changes saved')}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white"
                    style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
                  >
                    Save Profile
                  </button>
                </div>
              )}

              {activeTab === 'Security' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                    <div>
                      <p className="text-sm font-semibold text-white">Two-Factor Authentication (2FA)</p>
                      <p className="text-xs text-zinc-400 mt-0.5">Score currently {securityScore}/100</p>
                    </div>
                    <ToggleSwitch
                      checked={twoFactorEnabled}
                      onChange={() => {
                        setTwoFactorEnabled((v) => !v);
                        notify(!twoFactorEnabled ? '2FA Enabled' : '2FA Disabled');
                      }}
                      accentColor={theme.primary}
                      label="Toggle 2FA"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-3">Active Sessions ({sessions.length})</h3>
                    <div className="space-y-2.5">
                      {sessions.map((s) => (
                        <div key={s.id} className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                          <div className="flex items-center gap-3">
                            {s.type === 'laptop' ? <Laptop className="w-5 h-5 text-zinc-400" /> : <Smartphone className="w-5 h-5 text-zinc-400" />}
                            <div>
                              <p className="text-sm font-medium text-white">{s.device}</p>
                              <p className="text-xs text-zinc-400">{s.location} · {s.lastActive}</p>
                            </div>
                          </div>
                          {s.current ? (
                            <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-1 rounded-full">
                              This device
                            </span>
                          ) : (
                            <button
                              onClick={() => handleRevokeSession(s.id)}
                              className="text-xs font-medium text-rose-300 hover:text-rose-200 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-400/25"
                            >
                              Revoke
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Appearance' && (
                <div className="space-y-6 max-w-xl">
                  <div>
                    <p className="text-sm font-semibold text-white mb-3">Accent Aura</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(Object.values(ACCENT_THEMES) as AccentTheme[]).map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            setAccentKey(t.id);
                            notify(`Accent switched to ${t.label}`);
                          }}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            accentKey === t.id ? 'bg-white/[0.08] border-white/25' : 'bg-white/[0.02] border-white/[0.08]'
                          }`}
                        >
                          <span className="block w-6 h-6 rounded-full mb-2.5" style={{ backgroundColor: t.primary, boxShadow: `0 0 16px ${t.primary}` }} />
                          <p className="text-xs font-semibold text-white">{t.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                    <div>
                      <p className="text-sm font-medium text-white">Dot-Grid Canvas Texture</p>
                      <p className="text-xs text-zinc-400">Subtle micro-dot overlay on obsidian background</p>
                    </div>
                    <ToggleSwitch checked={dotGridEnabled} onChange={() => setDotGridEnabled((v) => !v)} accentColor={theme.primary} />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                    <div>
                      <p className="text-sm font-medium text-white">Reduced Motion</p>
                      <p className="text-xs text-zinc-400">Pause ambient mesh breathing animations</p>
                    </div>
                    <ToggleSwitch checked={reducedMotion} onChange={() => setReducedMotion((v) => !v)} accentColor={theme.primary} />
                  </div>
                </div>
              )}

              {activeTab !== 'Account Centre' && activeTab !== 'Security' && activeTab !== 'Appearance' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">Comments</p>
                        <p className="text-xs text-zinc-400">Control interaction replies</p>
                      </div>
                      <ToggleSwitch checked={privacy.comments} onChange={() => togglePrivacyKey('comments', 'Comments')} accentColor={theme.primary} />
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">StoryForge Remixing</p>
                        <p className="text-xs text-zinc-400">Allow attributed remixes</p>
                      </div>
                      <ToggleSwitch checked={privacy.remixing} onChange={() => togglePrivacyKey('remixing', 'Remixing')} accentColor={theme.primary} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <p className="text-xs text-zinc-400">Active goal: <span className="text-white font-mono tabular-nums">{dailyGoal}m/day</span> · Focus: {focusMode}</p>
                    <button
                      onClick={() => notify(`${activeCategory.label} preferences saved`)}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-white"
                      style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
                    >
                      Save Preferences
                    </button>
                  </div>
                </div>
              )}
            </SpotlightCard>
          )}
        </main>
      </div>

      {/* Command Palette Modal (Cmd/Ctrl+K) */}
      {cmdOpen && (
        <div
          onClick={() => setCmdOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl overflow-hidden border border-white/15 bg-[#0c0c14]/95 shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                ref={cmdInputRef}
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to any setting, security, or wellbeing control…"
                className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                onClick={() => setCmdOpen(false)}
                className="text-[10px] font-mono text-zinc-400 px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/10"
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-0.5">
              {filteredCmdItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'Account Centre') {
                        router.push('/settings/account');
                      } else if (item.id === 'Privacy & Audience') {
                        router.push('/settings/privacy');
                      } else if (item.id === 'Security') {
                        router.push('/settings/security');
                      } else if (item.id === 'Interests') {
                        router.push('/settings/interests');
                      } else if (item.id === 'Notifications') {
                        router.push('/settings/notifications');
                      } else if (item.id === 'Accessibility') {
                        router.push('/settings/accessibility');
                      } else if (item.id === 'Contact Support') {
                        router.push('/support/contact');
                      } else {
                        setActiveTab(item.id);
                      }
                      setCmdOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.06] text-left transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-zinc-400" />
                      <span className="text-sm font-medium text-zinc-100">{item.label}</span>
                    </span>
                    <span className="text-[11px] text-zinc-500">{item.group}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 60s Breathing Reset Overlay */}
      {breathingOpen && (
        <div className="fixed inset-0 z-50 bg-[#050508]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center">
          <div
            className="w-40 h-40 rounded-full border border-white/20 flex items-center justify-center mb-8 animate-breath"
            style={{
              background: `radial-gradient(circle, rgba(${theme.rgb}, 0.42) 0%, rgba(${theme.rgb}, 0.08) 70%)`,
              boxShadow: `0 0 65px rgba(${theme.rgb}, 0.45)`,
            }}
          >
            <span className="text-sm font-semibold tracking-wide text-white">
              {Math.floor(breathSeconds / 3) % 2 === 0 ? 'Inhale' : 'Exhale'}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">60s Mindful Reset</h2>
          <p className="text-sm text-zinc-400 max-w-sm mb-6">
            Unclench your shoulders and breathe slowly with the pulsing ring.
          </p>
          <p className="font-mono text-4xl font-bold text-white tabular-nums mb-8">
            00:{String(breathSeconds).padStart(2, '0')}
          </p>
          <button
            onClick={() => setBreathingOpen(false)}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
          >
            Return to Settings
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primary, boxShadow: `0 0 10px ${theme.primary}` }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
