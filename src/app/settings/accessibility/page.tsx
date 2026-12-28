'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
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

// ---------- Crisp Inline SVG Icons (Lucide-style) ----------
type IconProps = { className?: string };

const Icon = ({ d, className = 'w-4 h-4', children }: IconProps & { d?: string; children?: React.ReactNode }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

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
const ArrowLeftIcon = (p: IconProps) => <Icon {...p} d="M19 12H5M12 19l-7-7 7-7" />;
const EyeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);
const TypeIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" y1="20" x2="15" y2="20" />
    <line x1="12" y1="4" x2="12" y2="20" />
  </Icon>
);
const ActivityIcon = (p: IconProps) => <Icon {...p} d="M22 12h-4l-3 9L9 3l-3 9H2" />;
const KeyboardIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10" />
  </Icon>
);
const VolumeIcon = (p: IconProps) => (
  <Icon {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </Icon>
);
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const RotateCcwIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
  </Icon>
);
const SunIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </Icon>
);
const MoonIcon = (p: IconProps) => <Icon {...p} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />;

// ---------- Reusable Toggle Switch ----------
function Toggle({
  checked,
  onChange,
  label,
  highContrast,
  focusRing,
  isDark = true,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  highContrast: boolean;
  focusRing: boolean;
  isDark?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 ${
        checked
          ? 'bg-violet-600'
          : highContrast
          ? isDark
            ? 'bg-zinc-600'
            : 'bg-zinc-400'
          : isDark
          ? 'bg-white/[0.12]'
          : 'bg-zinc-300'
      } ${
        focusRing
          ? `focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 ${
              isDark ? 'focus:ring-offset-[#0b0b12]' : 'focus:ring-offset-white'
            }`
          : 'focus:outline-none'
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

// ---------- Types & Defaults ----------
type TextSize = 'small' | 'default' | 'large' | 'xlarge';
type ColorFilter = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';

interface AccessibilitySettings {
  darkMode: boolean;
  textSize: TextSize;
  boldText: boolean;
  relaxedSpacing: boolean;
  highContrast: boolean;
  colorFilter: ColorFilter;
  reducedMotion: boolean;
  pauseAutoPlay: boolean;
  focusRings: boolean;
  keyboardShortcuts: boolean;
  alwaysCaptions: boolean;
  altTextHints: boolean;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  darkMode: true,
  textSize: 'default',
  boldText: false,
  relaxedSpacing: false,
  highContrast: false,
  colorFilter: 'none',
  reducedMotion: false,
  pauseAutoPlay: true,
  focusRings: true,
  keyboardShortcuts: true,
  alwaysCaptions: true,
  altTextHints: false,
};

const TEXT_SIZE_MAP: Record<TextSize, { label: string; previewClass: string; px: string }> = {
  small: { label: 'Small', previewClass: 'text-xs', px: '13px' },
  default: { label: 'Default', previewClass: 'text-sm', px: '15px' },
  large: { label: 'Large', previewClass: 'text-base', px: '17px' },
  xlarge: { label: 'Extra Large', previewClass: 'text-lg', px: '19px' },
};

const COLOR_FILTERS: { id: ColorFilter; label: string; desc: string }[] = [
  { id: 'none', label: 'Standard', desc: 'Original obsidian violet palette' },
  { id: 'protanopia', label: 'Red-Weak', desc: 'High-clarity blue & gold accents' },
  { id: 'deuteranopia', label: 'Green-Weak', desc: 'Enhanced amber & cyan contrast' },
  { id: 'tritanopia', label: 'Blue-Weak', desc: 'Distinct teal & rose highlights' },
];

export default function AccessibilitySettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [savedSnapshot, setSavedSnapshot] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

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

  const isDirty = JSON.stringify(settings) !== JSON.stringify(savedSnapshot);

  // Cmd/Ctrl + K shortcut for search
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

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const update = <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setSavedSnapshot(settings);
    setToast('Accessibility preferences saved');
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setToast('Reset to recommended defaults');
  };

  // Search filter helper
  const q = searchQuery.trim().toLowerCase();
  const matches = (keywords: string) => !q || keywords.toLowerCase().includes(q);

  // Accent class for preview card based on color filter
  const previewAccent =
    settings.colorFilter === 'protanopia'
      ? 'from-sky-500 to-amber-500'
      : settings.colorFilter === 'deuteranopia'
      ? 'from-cyan-500 to-amber-500'
      : settings.colorFilter === 'tritanopia'
      ? 'from-teal-500 to-rose-500'
      : 'from-violet-600 to-indigo-600';

  const isDark = settings.darkMode;

  const cardSurface = isDark
    ? settings.highContrast
      ? 'bg-[#0d0d14] border-white/25'
      : 'bg-white/[0.025] border-white/[0.08]'
    : settings.highContrast
    ? 'bg-white border-zinc-400 shadow-sm'
    : 'bg-white/90 border-zinc-200 shadow-sm';

  const headingText = isDark ? 'text-white' : 'text-zinc-900';
  const bodyText = isDark ? 'text-zinc-200' : 'text-zinc-800';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';
  const dividerClass = isDark ? 'border-white/[0.06] divide-white/[0.06]' : 'border-zinc-200 divide-zinc-200';

  const focusClass = settings.focusRings
    ? `focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 ${
        isDark ? 'focus:ring-offset-[#050508]' : 'focus:ring-offset-[#f4f4f8]'
      }`
    : 'focus:outline-none';

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-300 selection:bg-violet-500/30 ${
        isDark ? 'text-zinc-100' : 'text-zinc-900'
      }`}
      style={{
        backgroundColor: isDark ? '#050508' : '#f4f4f8',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <style>{`
        .dot-grid-dark {
          background-image: radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .dot-grid-light {
          background-image: radial-gradient(rgba(24, 24, 37, 0.08) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        @keyframes softFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-soft-float {
          animation: softFloat 3.6s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Dot Grid & Ambient Glows */}
      <div className={`pointer-events-none fixed inset-0 z-0 ${isDark ? 'dot-grid-dark' : 'dot-grid-light'}`} />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-44 -left-32 w-[520px] h-[520px] rounded-full blur-[130px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(124, 58, 237, 0.2) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-120px] right-[-80px] w-[460px] h-[460px] rounded-full blur-[130px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(79, 70, 229, 0.14) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(79, 70, 229, 0.08) 0%, transparent 70%)',
          }}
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
            const active = cat.id === 'Accessibility';
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                  if (cat.id === 'Account Centre') router.push('/settings/account');
                  else if (cat.id === 'Privacy & Audience') router.push('/settings/privacy');
                  else if (cat.id === 'Security') router.push('/settings/security');
                  else if (cat.id === 'Interests') router.push('/settings/interests');
                  else if (cat.id === 'Notifications') router.push('/settings/notifications');
                  else if (cat.id !== 'Accessibility') router.push('/settings');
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

      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-72' : 'pl-0'}`}>
        {/* Top Sticky Settings Header */}
        <header
          className={`sticky top-0 z-30 border-b backdrop-blur-2xl transition-colors ${
            isDark ? 'border-white/[0.07] bg-[#050508]/80' : 'border-zinc-200 bg-white/80'
          }`}
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            {/* Brand & Breadcrumb */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={keepOpen}
                aria-label="Open VYBE navigation"
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600/30 to-indigo-600/20 border border-violet-500/30 flex items-center justify-center shrink-0 hover:bg-violet-600/40 transition-colors"
              >
                <SparklesIcon className="w-4 h-4 text-violet-400" />
              </button>
              <div className="hidden sm:flex items-center gap-2 text-xs truncate">
                <span className={mutedText}>Settings &amp; Activity</span>
                <span className="text-zinc-500">›</span>
                <span className={`font-semibold ${headingText}`}>Accessibility</span>
              </div>
            </div>

            {/* Centered Search Bar */}
            <div className="flex-1 max-w-md relative">
              <SearchIcon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search settings..."
                className={`w-full pl-10 pr-12 py-2 rounded-xl border text-xs placeholder-zinc-500 transition-colors ${focusClass} ${
                  isDark
                    ? 'bg-white/[0.04] border-white/[0.09] text-white'
                    : 'bg-zinc-100 border-zinc-200 text-zinc-900'
                }`}
              />
              <span
                className={`hidden sm:inline-flex absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded border text-[10px] ${
                  isDark
                    ? 'bg-white/[0.06] border-white/[0.08] text-zinc-400'
                    : 'bg-white border-zinc-200 text-zinc-500'
                }`}
              >
                ⌘K
              </span>
            </div>

            {/* Quick Theme Switch + Profile Pill */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => update('darkMode', !isDark)}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className={`p-2 rounded-xl border transition-colors ${focusClass} ${
                  isDark
                    ? 'bg-white/[0.04] border-white/[0.08] text-amber-300 hover:bg-white/[0.08]'
                    : 'bg-zinc-100 border-zinc-200 text-violet-600 hover:bg-zinc-200'
                }`}
              >
                {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
              </button>

              <div
                className={`hidden md:flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full border ${
                  isDark ? 'bg-white/[0.04] border-white/[0.08]' : 'bg-zinc-100 border-zinc-200'
                }`}
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                  VO
                </div>
                <div className="leading-tight">
                  <p className={`text-[11px] font-semibold ${headingText}`}>Vybeofficial</p>
                  <p className="text-[10px] text-emerald-500">● Focus Active</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 py-8 pb-24">
          {/* Page Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${headingText}`}>
                Accessibility
              </h1>
              <p className={`text-sm mt-1.5 ${mutedText}`}>
                Customize appearance, text readability, contrast, motion, keyboard focus, and captions.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${focusClass} ${
                  isDark
                    ? 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.08] text-zinc-300'
                    : 'bg-white hover:bg-zinc-100 border-zinc-200 text-zinc-700'
                }`}
              >
                <RotateCcwIcon className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => router.push('/settings')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-medium transition-colors ${focusClass} ${
                  isDark
                    ? 'bg-white/[0.04] hover:bg-white/[0.09] border-white/[0.09] text-zinc-200'
                    : 'bg-white hover:bg-zinc-100 border-zinc-200 text-zinc-800'
                }`}
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                Back to Overview
              </button>
            </div>
          </div>

          {/* Two-Column Layout: Settings Controls + Live Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Clean Grouped Settings */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-5">
              {/* 1. Text & Readability */}
              {matches('text size readability font bold spacing dyslexia') && (
                <section className={`rounded-2xl border backdrop-blur-xl p-5 space-y-5 ${cardSurface}`}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-violet-400">
                      <TypeIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className={`text-sm font-semibold ${headingText}`}>Text &amp; Readability</h2>
                      <p className={`text-xs ${mutedText}`}>Adjust font size, weight, and line spacing.</p>
                    </div>
                  </div>

                  {/* Size Selector Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(Object.keys(TEXT_SIZE_MAP) as TextSize[]).map((sizeKey) => {
                      const active = settings.textSize === sizeKey;
                      return (
                        <button
                          key={sizeKey}
                          type="button"
                          onClick={() => update('textSize', sizeKey)}
                          className={`px-3 py-2.5 rounded-xl border text-center transition-all ${focusClass} ${
                            active
                              ? 'bg-violet-600/20 border-violet-400/60 text-violet-600 dark:text-white shadow-[0_0_16px_rgba(124,58,237,0.18)]'
                              : isDark
                              ? 'bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                              : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                          }`}
                        >
                          <p className={`text-xs font-semibold ${active && isDark ? 'text-white' : ''}`}>
                            {TEXT_SIZE_MAP[sizeKey].label}
                          </p>
                          <p className="text-[10px] opacity-70 mt-0.5">{TEXT_SIZE_MAP[sizeKey].px}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className={`divide-y border-t ${dividerClass}`}>
                    <div className="pt-4 pb-3 flex items-center justify-between gap-4">
                      <div>
                        <p className={`text-sm font-medium ${headingText}`}>Bold text</p>
                        <p className={`text-xs mt-0.5 ${mutedText}`}>
                          Make labels and body text slightly heavier for easier scanning.
                        </p>
                      </div>
                      <Toggle
                        checked={settings.boldText}
                        onChange={(v) => update('boldText', v)}
                        label="Bold text"
                        highContrast={settings.highContrast}
                        focusRing={settings.focusRings}
                        isDark={isDark}
                      />
                    </div>
                    <div className="pt-3 flex items-center justify-between gap-4">
                      <div>
                        <p className={`text-sm font-medium ${headingText}`}>Relaxed letter &amp; line spacing</p>
                        <p className={`text-xs mt-0.5 ${mutedText}`}>
                          Add extra breathing room between characters and lines.
                        </p>
                      </div>
                      <Toggle
                        checked={settings.relaxedSpacing}
                        onChange={(v) => update('relaxedSpacing', v)}
                        label="Relaxed spacing"
                        highContrast={settings.highContrast}
                        focusRing={settings.focusRings}
                        isDark={isDark}
                      />
                    </div>
                  </div>
                </section>
              )}

              {/* 2. Display & Contrast */}
              {matches('display contrast color blind vision filter high contrast dark light mode theme appearance') && (
                <section className={`rounded-2xl border backdrop-blur-xl p-5 space-y-5 ${cardSurface}`}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                      <EyeIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className={`text-sm font-semibold ${headingText}`}>Display &amp; Contrast</h2>
                      <p className={`text-xs ${mutedText}`}>
                        Switch between dark and light mode, borders, and color accents.
                      </p>
                    </div>
                  </div>

                  {/* Dark / Light Mode Toggle */}
                  <div className={`flex items-center justify-between gap-4 pb-4 border-b ${dividerClass}`}>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                          isDark
                            ? 'bg-violet-500/15 border-violet-500/25 text-violet-300'
                            : 'bg-amber-500/15 border-amber-500/25 text-amber-600'
                        }`}
                      >
                        {isDark ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${headingText}`}>Dark mode</p>
                        <p className={`text-xs mt-0.5 ${mutedText}`}>
                          {isDark
                            ? 'Using obsidian dark theme. Turn off for light mode.'
                            : 'Using clean light theme. Turn on for dark mode.'}
                        </p>
                      </div>
                    </div>
                    <Toggle
                      checked={settings.darkMode}
                      onChange={(v) => update('darkMode', v)}
                      label="Dark mode"
                      highContrast={settings.highContrast}
                      focusRing={settings.focusRings}
                      isDark={isDark}
                    />
                  </div>

                  <div className={`flex items-center justify-between gap-4 pb-4 border-b ${dividerClass}`}>
                    <div>
                      <p className={`text-sm font-medium ${headingText}`}>High contrast borders</p>
                      <p className={`text-xs mt-0.5 ${mutedText}`}>Strengthen card outlines and toggle backgrounds.</p>
                    </div>
                    <Toggle
                      checked={settings.highContrast}
                      onChange={(v) => update('highContrast', v)}
                      label="High contrast borders"
                      highContrast={settings.highContrast}
                      focusRing={settings.focusRings}
                      isDark={isDark}
                    />
                  </div>

                  <div>
                    <p className={`text-xs font-medium mb-2.5 ${bodyText}`}>Color Vision Accent Mode</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {COLOR_FILTERS.map((f) => {
                        const active = settings.colorFilter === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => update('colorFilter', f.id)}
                            className={`p-3 rounded-xl border text-left flex items-start justify-between gap-3 transition-all ${focusClass} ${
                              active
                                ? 'bg-violet-600/15 border-violet-400/50'
                                : isDark
                                ? 'bg-white/[0.02] border-white/[0.07] hover:bg-white/[0.05]'
                                : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100'
                            }`}
                          >
                            <div>
                              <p className={`text-xs font-semibold ${headingText}`}>{f.label}</p>
                              <p className={`text-[11px] mt-0.5 ${mutedText}`}>{f.desc}</p>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full border shrink-0 mt-0.5 flex items-center justify-center ${
                                active ? 'bg-violet-600 border-violet-400 text-white' : 'border-zinc-500'
                              }`}
                            >
                              {active && <CheckIcon className="w-2.5 h-2.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>
              )}

              {/* 3. Motion & Animation */}
              {matches('motion reduced animation autoplay video calm') && (
                <section className={`rounded-2xl border backdrop-blur-xl p-5 space-y-4 ${cardSurface}`}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-500">
                      <ActivityIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className={`text-sm font-semibold ${headingText}`}>Motion &amp; Animation</h2>
                      <p className={`text-xs ${mutedText}`}>Keep navigation calm and reduce visual movement.</p>
                    </div>
                  </div>

                  <div className={`divide-y ${dividerClass}`}>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className={`text-sm font-medium ${headingText}`}>Reduced motion</p>
                        <p className={`text-xs mt-0.5 ${mutedText}`}>
                          Minimize floating effects, parallax, and bouncy transitions.
                        </p>
                      </div>
                      <Toggle
                        checked={settings.reducedMotion}
                        onChange={(v) => update('reducedMotion', v)}
                        label="Reduced motion"
                        highContrast={settings.highContrast}
                        focusRing={settings.focusRings}
                        isDark={isDark}
                      />
                    </div>
                    <div className="pt-3 flex items-center justify-between gap-4">
                      <div>
                        <p className={`text-sm font-medium ${headingText}`}>Pause auto-playing videos</p>
                        <p className={`text-xs mt-0.5 ${mutedText}`}>
                          Require a click before Reels and Stories start moving.
                        </p>
                      </div>
                      <Toggle
                        checked={settings.pauseAutoPlay}
                        onChange={(v) => update('pauseAutoPlay', v)}
                        label="Pause auto-playing videos"
                        highContrast={settings.highContrast}
                        focusRing={settings.focusRings}
                        isDark={isDark}
                      />
                    </div>
                  </div>
                </section>
              )}

              {/* 4. Keyboard & Navigation + Captions */}
              {matches('keyboard focus ring shortcuts captions subtitles alt text screen reader') && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <section className={`rounded-2xl border backdrop-blur-xl p-5 space-y-4 ${cardSurface}`}>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-500">
                        <KeyboardIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className={`text-sm font-semibold ${headingText}`}>Keyboard Navigation</h2>
                        <p className={`text-xs ${mutedText}`}>Clear outlines and shortcuts.</p>
                      </div>
                    </div>
                    <div className="space-y-3.5 pt-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className={`text-xs font-medium ${bodyText}`}>Show focus rings</span>
                        <Toggle
                          checked={settings.focusRings}
                          onChange={(v) => update('focusRings', v)}
                          label="Show focus rings"
                          highContrast={settings.highContrast}
                          focusRing={settings.focusRings}
                          isDark={isDark}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className={`text-xs font-medium ${bodyText}`}>Keyboard shortcuts (⌘K)</span>
                        <Toggle
                          checked={settings.keyboardShortcuts}
                          onChange={(v) => update('keyboardShortcuts', v)}
                          label="Keyboard shortcuts"
                          highContrast={settings.highContrast}
                          focusRing={settings.focusRings}
                          isDark={isDark}
                        />
                      </div>
                    </div>
                  </section>

                  <section className={`rounded-2xl border backdrop-blur-xl p-5 space-y-4 ${cardSurface}`}>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-500">
                        <VolumeIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className={`text-sm font-semibold ${headingText}`}>Captions &amp; Media</h2>
                        <p className={`text-xs ${mutedText}`}>Support for audio &amp; images.</p>
                      </div>
                    </div>
                    <div className="space-y-3.5 pt-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className={`text-xs font-medium ${bodyText}`}>Always show captions</span>
                        <Toggle
                          checked={settings.alwaysCaptions}
                          onChange={(v) => update('alwaysCaptions', v)}
                          label="Always show captions"
                          highContrast={settings.highContrast}
                          focusRing={settings.focusRings}
                          isDark={isDark}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className={`text-xs font-medium ${bodyText}`}>Show alt-text badges</span>
                        <Toggle
                          checked={settings.altTextHints}
                          onChange={(v) => update('altTextHints', v)}
                          label="Show alt-text badges"
                          highContrast={settings.highContrast}
                          focusRing={settings.focusRings}
                          isDark={isDark}
                        />
                      </div>
                    </div>
                  </section>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Sticky Live Preview Card */}
            <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className={`rounded-2xl border backdrop-blur-xl p-5 space-y-4 ${cardSurface}`}>
                <div className="flex items-center justify-between">
                  <p className={`text-xs font-semibold uppercase tracking-wider ${mutedText}`}>Live Preview</p>
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[10px] ${
                      isDark
                        ? 'bg-white/[0.06] border-white/[0.08] text-zinc-300'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                    }`}
                  >
                    {isDark ? 'Dark' : 'Light'} · {settings.reducedMotion ? 'Calm' : 'Smooth'}
                  </span>
                </div>

                {/* Sample Post Card reflecting every setting */}
                <div
                  className={`rounded-xl border p-4 space-y-3 transition-colors ${
                    isDark
                      ? `bg-[#08080e] ${settings.highContrast ? 'border-white/30' : 'border-white/[0.08]'}`
                      : `bg-zinc-50 ${settings.highContrast ? 'border-zinc-400' : 'border-zinc-200'}`
                  } ${settings.reducedMotion ? '' : 'animate-soft-float'}`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-full bg-gradient-to-br ${previewAccent} flex items-center justify-center text-xs font-bold text-white`}
                    >
                      ML
                    </div>
                    <div className="leading-tight">
                      <p className={`${headingText} ${settings.boldText ? 'font-bold' : 'font-semibold'} text-sm`}>
                        Maya Lin
                      </p>
                      <p className={`text-[11px] ${mutedText}`}>@maya_creative · 12m ago</p>
                    </div>
                  </div>

                  <p
                    className={`${bodyText} ${TEXT_SIZE_MAP[settings.textSize].previewClass} ${
                      settings.boldText ? 'font-semibold' : 'font-normal'
                    } ${settings.relaxedSpacing ? 'tracking-wide leading-relaxed' : 'leading-snug'}`}
                  >
                    Good design feels calm, readable, and effortless for everyone who visits your feed.
                  </p>

                  {/* Simulated Video/Media Block */}
                  <div
                    className={`relative h-28 rounded-lg bg-gradient-to-br ${previewAccent} overflow-hidden flex items-end p-2.5`}
                  >
                    <div className="absolute inset-0 bg-black/35" />
                    {settings.altTextHints && (
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/75 border border-white/20 text-[9px] font-bold text-white">
                        ALT
                      </span>
                    )}
                    {settings.alwaysCaptions && (
                      <span className="relative z-10 px-2 py-1 rounded bg-black/75 text-[11px] text-white">
                        [Captions: Soft ambient synth plays...]
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setToast('Focus ring preview clicked!')}
                    className={`w-full py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r ${previewAccent} hover:brightness-110 transition-all ${focusClass}`}
                  >
                    Sample Interactive Button
                  </button>
                </div>

                {/* Quick Summary */}
                <div className={`flex items-center justify-between text-[11px] pt-1 ${mutedText}`}>
                  <span>Active goal: 45m/day · Focus: Create</span>
                  <span>{isDirty ? 'Unsaved changes' : 'All saved'}</span>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* Floating Save Bar */}
      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
          isDirty ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl shadow-2xl">
          <span className="text-xs font-medium text-zinc-200 whitespace-nowrap">Unsaved accessibility changes</span>
          <button
            type="button"
            onClick={() => setSettings(savedSnapshot)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 shadow-[0_6px_18px_-4px_rgba(124,58,237,0.65)] transition-all"
          >
            Save Preferences
          </button>
        </div>
      </div>

      {/* Toast Notification */}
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
