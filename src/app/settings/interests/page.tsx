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

// ---------- Minimal Inline SVG Icons ----------
const ArrowLeftIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const SearchIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CheckIcon = ({ className = 'w-3.5 h-3.5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const PlusIcon = ({ className = 'w-3.5 h-3.5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

// ---------- Seed Topics ----------
const INITIAL_TOPICS: string[] = [
  'UI/UX Design',
  'AI & Ethics',
  'Photography',
  'Ambient Music',
  'Indie Dev',
  'Digital Wellness',
  'Film & Color',
  'Architecture',
  'Game Audio',
  'Open Source',
  'Minimalism',
  'Typography',
  'Storytelling',
  'Hardware & IoT',
  'Sustainability',
  'Creative Coding',
];

const DEFAULT_SELECTED: string[] = [
  'UI/UX Design',
  'AI & Ethics',
  'Ambient Music',
  'Digital Wellness',
  'Open Source',
  'Creative Coding',
];

// ---------- Simple Toggle Switch ----------
function Toggle({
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
      className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 ${
        checked ? 'bg-violet-600' : 'bg-white/[0.12] hover:bg-white/[0.18]'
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

export default function InterestsSettingsPage() {
  const router = useRouter();
  const [topics, setTopics] = useState<string[]>(INITIAL_TOPICS);
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTED);
  const [query, setQuery] = useState('');
  const [commentsEnabled, setCommentsEnabled] = useState(true);
  const [storyForgeRemixing, setStoryForgeRemixing] = useState(false);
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

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const trimmedQuery = query.trim();

  // Filter visible topic chips by search query
  const visibleTopics = useMemo(() => {
    if (!trimmedQuery) return topics;
    const q = trimmedQuery.toLowerCase();
    return topics.filter((t) => t.toLowerCase().includes(q));
  }, [topics, trimmedQuery]);

  // Show "+ Add" action when query doesn't match an existing topic exactly
  const canAddCustom =
    trimmedQuery.length > 0 &&
    !topics.some((t) => t.toLowerCase() === trimmedQuery.toLowerCase());

  const toggleTopic = (topic: string) => {
    setSelected((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleAddCustom = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!canAddCustom) return;
    setTopics((prev) => [trimmedQuery, ...prev]);
    setSelected((prev) => [...prev, trimmedQuery]);
    setQuery('');
    setToast(`Added "${trimmedQuery}"`);
  };

  const handleReset = () => {
    setTopics(INITIAL_TOPICS);
    setSelected(DEFAULT_SELECTED);
    setCommentsEnabled(true);
    setStoryForgeRemixing(false);
    setQuery('');
    setToast('Reset to default interests');
  };

  const handleSave = () => {
    setToast(`Saved ${selected.length} interests and preferences`);
  };

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 selection:bg-violet-500/30"
      style={{
        backgroundColor: '#050508',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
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
            const active = cat.id === 'Interests';
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                  if (cat.id === 'Account Centre') {
                    router.push('/settings/account');
                  } else if (cat.id === 'Privacy & Audience') {
                    router.push('/settings/privacy');
                  } else if (cat.id === 'Security') {
                    router.push('/settings/security');
                  } else if (cat.id !== 'Interests') {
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

      <div className={`transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-72' : 'pl-0'}`}>
        <main className="max-w-2xl mx-auto px-5 py-10 space-y-8">
          {/* 1. Header */}
          <header className="space-y-5">
            <button
              type="button"
              onClick={() => router.push('/settings')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>

            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Interests
                </h1>
                <p className="text-sm text-zinc-400">
                  Choose the topics you want to see in your Explore feed.
                </p>
              </div>

              <span className="shrink-0 mt-1 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/25 text-xs font-medium text-violet-300">
                {selected.length} selected
              </span>
            </div>
          </header>

          {/* 2. Search & Add Custom Topic */}
          <form onSubmit={handleAddCustom} className="relative flex items-center gap-2">
            <div className="relative flex-1">
              <SearchIcon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search or add a topic..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 transition-colors"
              />
            </div>

            {canAddCustom && (
              <button
                type="submit"
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-violet-600/20 hover:bg-violet-600/30 border border-violet-400/35 text-xs font-medium text-violet-200 transition-colors"
              >
                <PlusIcon className="w-3.5 h-3.5" />
                <span>Add &ldquo;{trimmedQuery}&rdquo;</span>
              </button>
            )}
          </form>

          {/* 3. Topic Chips Grid */}
          <section aria-label="Topic selection" className="space-y-3">
            {visibleTopics.length === 0 ? (
              <p className="text-sm text-zinc-500 py-4 text-center">
                No matching topics. Press <span className="text-zinc-300">Add</span> to create &ldquo;{trimmedQuery}&rdquo;.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {visibleTopics.map((topic) => {
                  const isSelected = selected.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleTopic(topic)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-150 ${
                        isSelected
                          ? 'bg-violet-600/20 border-violet-500/50 text-violet-100'
                          : 'bg-white/[0.03] border-white/[0.08] text-zinc-300 hover:bg-white/[0.06] hover:border-white/[0.14] hover:text-white'
                      }`}
                    >
                      {isSelected && <CheckIcon className="w-3.5 h-3.5 text-violet-300" />}
                      <span>{topic}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* 4. Minimal Preferences Card */}
          <section className="rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden">
            <div className="divide-y divide-white/[0.07]">
              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">Comments</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Allow interaction replies</p>
                </div>
                <Toggle
                  checked={commentsEnabled}
                  onChange={setCommentsEnabled}
                  label="Comments"
                />
              </div>

              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">StoryForge Remixing</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Allow attributed remixes</p>
                </div>
                <Toggle
                  checked={storyForgeRemixing}
                  onChange={setStoryForgeRemixing}
                  label="StoryForge Remixing"
                />
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="px-5 py-3.5 bg-white/[0.02] border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-zinc-400">
                Active goal: <span className="text-zinc-200 font-medium">45m/day</span> · Focus:{' '}
                <span className="text-zinc-200 font-medium">Create</span>
              </p>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white transition-colors"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 5. Lightweight Bottom-Center Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#12121a] border border-white/[0.12] text-xs font-medium text-zinc-100 shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
