'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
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

// ---------- Crisp Inline SVG Icons ----------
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

const ArrowLeftIcon = (p: IconProps) => <Icon {...p} d="M19 12H5M12 19l-7-7 7-7" />;
const ChevronRightIcon = (p: IconProps) => <Icon {...p} d="M9 18l6-6-6-6" />;
const FlagIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </Icon>
);
const HelpCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </Icon>
);
const ShieldIcon = (p: IconProps) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const InboxIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </Icon>
);
const SmartphoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </Icon>
);
const XIcon = (p: IconProps) => (
  <Icon {...p}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Icon>
);
const CheckCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </Icon>
);
const SearchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);
const SparklesIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"
  />
);

// ---------- Types & Seed Data ----------
type ReportCategory = 'App is freezing / hanging' | 'Bug or glitch' | 'Abuse or spam' | 'Account & login' | 'Other';

interface SupportRequest {
  id: string;
  category: string;
  note: string;
  status: 'Pending' | 'Reviewed';
  date: string;
}

const REPORT_CATEGORIES: ReportCategory[] = [
  'App is freezing / hanging',
  'Bug or glitch',
  'Abuse or spam',
  'Account & login',
  'Other',
];

const HELP_ARTICLES = [
  { title: 'Why is the app hanging or freezing?', desc: 'Shake your phone to report instantly and include safe logs.' },
  { title: 'Manage login, passkeys, and 2FA', desc: 'Protect your @vybeofficial account across devices.' },
  { title: 'Report harassment or fake accounts', desc: 'How our Trust & Safety team reviews reports.' },
  { title: 'Privacy & StoryForge remix permissions', desc: 'Control who can comment, mention, or remix your work.' },
];

export default function ContactSupportPage() {
  const router = useRouter();
  const [shakeEnabled, setShakeEnabled] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showRequestsModal, setShowRequestsModal] = useState(false);
  const [triggeredByShake, setTriggeredByShake] = useState(false);

  const [category, setCategory] = useState<ReportCategory>('App is freezing / hanging');
  const [details, setDetails] = useState('');
  const [includeLogs, setIncludeLogs] = useState(true);
  const [helpQuery, setHelpQuery] = useState('');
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

  const [requests, setRequests] = useState<SupportRequest[]>([
    {
      id: 'RPT-2041',
      category: 'App is freezing / hanging',
      note: 'Feed took a few seconds to scroll after opening a reel.',
      status: 'Reviewed',
      date: '2d ago',
    },
  ]);

  const openReportPopup = useCallback((fromShake = false) => {
    setTriggeredByShake(fromShake);
    setCategory(fromShake ? 'App is freezing / hanging' : 'Bug or glitch');
    setShowReportModal(true);
  }, []);

  // Listen for real phone shake via DeviceMotion API
  useEffect(() => {
    if (!shakeEnabled || typeof window === 'undefined' || !('DeviceMotionEvent' in window)) return;

    let lastShake = 0;
    const threshold = 18;

    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc || acc.x == null || acc.y == null || acc.z == null) return;

      const total = Math.abs(acc.x) + Math.abs(acc.y) + Math.abs(acc.z);
      const now = Date.now();
      if (total > threshold && now - lastShake > 1500) {
        lastShake = now;
        openReportPopup(true);
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [shakeEnabled, openReportPopup]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) {
      setToast('Please briefly describe what happened.');
      return;
    }
    const newReq: SupportRequest = {
      id: `RPT-${Math.floor(2100 + Math.random() * 800)}`,
      category,
      note: details.trim(),
      status: 'Pending',
      date: 'Just now',
    };
    setRequests((prev) => [newReq, ...prev]);
    setDetails('');
    setShowReportModal(false);
    setToast(`Report ${newReq.id} sent. Thank you!`);
  };

  const filteredHelp = HELP_ARTICLES.filter(
    (a) =>
      !helpQuery.trim() ||
      a.title.toLowerCase().includes(helpQuery.toLowerCase()) ||
      a.desc.toLowerCase().includes(helpQuery.toLowerCase())
  );

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 flex flex-col overflow-x-hidden selection:bg-violet-500/30"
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
            const active = cat.id === 'Contact Support';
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
                  else if (cat.id === 'Accessibility') router.push('/settings/accessibility');
                  else if (cat.id !== 'Contact Support') router.push('/settings');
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
        {/* Sticky Frosted Top Bar */}
        <header className="sticky top-0 z-30 pt-3 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-2xl bg-[#090910]/80 border border-white/[0.08] backdrop-blur-2xl px-3.5 sm:px-5 h-16 flex items-center justify-between gap-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={keepOpen}
                aria-label="Open VYBE navigation"
                className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 hover:bg-violet-500/25 transition-colors shrink-0"
              >
                <SparklesIcon className="w-4 h-4" />
              </button>
              <div className="hidden sm:flex items-center gap-1.5 text-xs min-w-0">
                <span className="text-zinc-400 truncate">Settings &amp; Activity</span>
                <ChevronRightIcon className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                <span className="font-semibold text-white truncate">Help &amp; Support</span>
              </div>
              <span className="sm:hidden text-xs font-semibold text-white truncate">Help &amp; Support</span>
            </div>

            <button
              type="button"
              onClick={() => router.push('/settings')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>
          </div>
        </header>

        {/* Main Support Content */}
        <main className="mx-auto w-full max-w-2xl px-4 py-8 space-y-6 flex-1">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Help &amp; Support</h1>
            <p className="text-xs sm:text-sm text-zinc-400">Direct channel to VYBE Trust &amp; Safety specialists.</p>
          </div>

          {/* Core Actions */}
          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-2xl divide-y divide-white/[0.06] overflow-hidden">
            <button
              type="button"
              onClick={() => openReportPopup(false)}
              className="w-full px-5 py-4 flex items-center gap-3.5 hover:bg-white/[0.04] transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
                <FlagIcon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">Report a problem</p>
                <p className="text-xs text-zinc-400">Send feedback about bugs, hangs, or abuse</p>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-zinc-500 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="w-full px-5 py-4 flex items-center gap-3.5 hover:bg-white/[0.04] transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full bg-violet-500/15 text-violet-400 flex items-center justify-center shrink-0">
                <HelpCircleIcon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">Help Centre</p>
                <p className="text-xs text-zinc-400">Browse quick guides and answers</p>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-zinc-500 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setShowRequestsModal(true)}
              className="w-full px-5 py-4 flex items-center gap-3.5 hover:bg-white/[0.04] transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                <InboxIcon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">Support requests</p>
                <p className="text-xs text-zinc-400">
                  {requests.length} report{requests.length === 1 ? '' : 's'} submitted
                </p>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-zinc-500 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setToast('Your account is in good standing')}
              className="w-full px-5 py-4 flex items-center gap-3.5 hover:bg-white/[0.04] transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
                <ShieldIcon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">Account status</p>
                <p className="text-xs text-zinc-400">No violations or restrictions</p>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-zinc-500 shrink-0" />
            </button>
          </section>

          {/* Shake Phone to Report Setting */}
          <section className="space-y-2">
            <p className="px-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">Quick Report</p>
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-violet-500/15 text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                    <SmartphoneIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Shake phone to report</p>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                      Go back to the screen where the app is hanging and shake your phone to pop up the report window
                      instantly.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={shakeEnabled}
                  onClick={() => {
                    const next = !shakeEnabled;
                    setShakeEnabled(next);
                    setToast(next ? 'Shake to report enabled' : 'Shake to report turned off');
                  }}
                  className={`relative w-11 h-6 rounded-full shrink-0 transition-colors ${
                    shakeEnabled ? 'bg-violet-600' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      shakeEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {shakeEnabled && (
                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  <span className="text-[11px] text-zinc-500">Testing on desktop?</span>
                  <button
                    type="button"
                    onClick={() => openReportPopup(true)}
                    className="px-3 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/30 text-xs font-medium text-violet-200 transition-colors"
                  >
                    Simulate Shake
                  </button>
                </div>
              )}
            </div>
          </section>

          <p className="text-center text-[11px] text-zinc-500 pt-2">
            VYBE Trust &amp; Safety · Private &amp; encrypted reports
          </p>
        </main>
      </div>

      {/* ---------- Report a Problem Modal (also triggered by Shake) ---------- */}
      {showReportModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setShowReportModal(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl border border-white/[0.1] bg-[#0e0e14] p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-white">Report a problem</h2>
                {triggeredByShake && (
                  <p className="text-[11px] text-violet-400 font-medium mt-0.5">Opened by shaking your phone</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="p-1.5 rounded-full hover:bg-white/[0.08] text-zinc-400"
                aria-label="Close"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReport} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">What went wrong?</label>
                <div className="flex flex-wrap gap-1.5">
                  {REPORT_CATEGORIES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        category === item
                          ? 'bg-violet-600/25 border-violet-400/50 text-white'
                          : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">Briefly explain what happened</label>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us what you were doing before the issue occurred..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/60 resize-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs text-zinc-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeLogs}
                  onChange={(e) => setIncludeLogs(e.target.checked)}
                  className="accent-violet-600 rounded"
                />
                <span>Include complete logs &amp; diagnostics to help fix hangs faster</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition-colors"
              >
                Send Report
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ---------- Help Centre Modal ---------- */}
      {showHelpModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setShowHelpModal(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl border border-white/[0.1] bg-[#0e0e14] p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Help Centre</h2>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="p-1.5 rounded-full hover:bg-white/[0.08] text-zinc-400"
                aria-label="Close"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <SearchIcon className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={helpQuery}
                onChange={(e) => setHelpQuery(e.target.value)}
                placeholder="Search help articles..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
              />
            </div>

            <div className="divide-y divide-white/[0.06]">
              {filteredHelp.map((article) => (
                <button
                  key={article.title}
                  type="button"
                  onClick={() => {
                    setShowHelpModal(false);
                    setToast(`Opened guide: ${article.title}`);
                  }}
                  className="w-full py-3 text-left flex items-center justify-between gap-3 hover:opacity-90"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{article.title}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{article.desc}</p>
                  </div>
                  <ChevronRightIcon className="w-4 h-4 text-zinc-500 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ---------- Support Requests Modal ---------- */}
      {showRequestsModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setShowRequestsModal(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl border border-white/[0.1] bg-[#0e0e14] p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Support requests</h2>
              <button
                type="button"
                onClick={() => setShowRequestsModal(false)}
                className="p-1.5 rounded-full hover:bg-white/[0.08] text-zinc-400"
                aria-label="Close"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto">
              {requests.map((r) => (
                <div key={r.id} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{r.category}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        r.status === 'Reviewed' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-violet-500/20 text-violet-300'
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400">{r.note}</p>
                  <p className="text-[10px] text-zinc-500">
                    {r.id} · {r.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl px-4 py-2.5 text-xs font-medium text-white shadow-2xl flex items-center gap-2 whitespace-nowrap"
        >
          <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
