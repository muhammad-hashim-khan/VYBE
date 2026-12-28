'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bell,
  Clapperboard,
  Compass,
  Film,
  Home,
  Image as ImageIcon,
  LogOut,
  MessageSquare,
  Music,
  Pin,
  Plus,
  PlusSquare,
  Search,
  Settings,
  Sparkles,
  User,
  Users,
  Video,
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useFeedStore } from '@/stores/useFeedStore';
import { useFocusStore } from '@/stores/useFocusStore';
import { FOCUS_MODE_POSTS } from '@/features/focus/data/focusData';
import { StoriesStrip } from '@/features/feed/components/StoriesStrip';
import { PostCard } from '@/features/feed/components/PostCard';
import { RightSidebar } from '@/features/feed/components/RightSidebar';
import { CreatePostModal } from '@/features/feed/components/CreatePostModal';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const SIDEBAR_ITEMS = [
  { label: 'Home', icon: Home, href: '/home', active: true },
  { label: 'StoryForge', icon: Clapperboard, href: '/storyforge' },
  { label: 'Reels', icon: Film, href: '/reels' },
  { label: 'Connect', icon: Users, href: '/connect' },
  { label: 'Settings', icon: Settings, href: '/settings' },
];

const CATEGORIES = ['For You', 'Following', 'Creative', 'Wellness'] as const;

export default function HomePage() {
  const router = useRouter();
  const { user, isAuthenticated, hasHydrated, logout } = useAuthStore();
  const { posts, toast, clearToast } = useFeedStore();
  const { activeMode, interestsByMode } = useFocusStore();

  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('For You');
  const [createOpen, setCreateOpen] = useState(false);

  // Hidden Auto-Reveal Sidebar State (matching /create)
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vybe-home-sidebar-pinned') === 'true';
    }
    return false;
  });
  const hideTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);

  const scheduleReveal = () => {
    if (hideTimer.current) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    if (sidebarOpen || revealTimer.current) return;
    revealTimer.current = window.setTimeout(() => {
      setSidebarOpen(true);
      revealTimer.current = null;
    }, 75);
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
    hideTimer.current = window.setTimeout(() => setSidebarOpen(false), 240);
  };

  const isSidebarVisible = sidebarOpen || sidebarPinned;

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.replace('/login');
    }
  }, [hasHydrated, isAuthenticated, router]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 2500);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  if (!hasHydrated || !isAuthenticated || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050507] text-sm text-zinc-400">
        Loading your VYBE feed...
      </div>
    );
  }

  const modePosts = FOCUS_MODE_POSTS[activeMode] ?? [];
  const combinedPosts = [...modePosts, ...posts];
  const filteredPosts =
    activeCategory === 'For You'
      ? combinedPosts
      : combinedPosts.filter((p) => p.category === activeCategory);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className={`relative min-h-screen bg-[#050508] pb-20 text-zinc-100 transition-[padding] duration-300 md:pb-0 ${sidebarPinned ? 'lg:pl-[256px]' : 'pl-0'}`}>
      {/* Ambient Obsidian Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden motion-reduce:hidden">
        <div
          className="absolute -left-32 -top-40 h-[520px] w-[520px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.18) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.14) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-140px] left-1/2 h-[420px] w-[520px] -translate-x-1/2 rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(167, 139, 250, 0.10) 0%, transparent 70%)' }}
        />
      </div>
      {/* Hidden Left-Edge Hover Trigger & Auto-Reveal Sidebar (matching /create) */}
      <div
        onMouseEnter={scheduleReveal}
        aria-label="Hover left edge to reveal VYBE navigation"
        className="fixed left-0 top-0 z-40 hidden h-full w-6 cursor-e-resize items-center md:flex"
      >
        <div
          className={`h-24 w-1.5 rounded-r-full transition-all duration-300 ${
            isSidebarVisible ? '-translate-x-4 opacity-0' : 'opacity-80 shadow-[0_0_16px_rgba(139,92,246,0.75)]'
          }`}
          style={{ background: 'linear-gradient(180deg, transparent, #8B5CF6, transparent)' }}
        />
      </div>

      {isSidebarVisible && !sidebarPinned && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 hidden bg-black/50 backdrop-blur-[3px] md:block"
        />
      )}

      <aside
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleHide}
        className={`fixed left-0 top-0 z-50 hidden h-screen w-[256px] flex-col border-r border-white/[0.09] shadow-[24px_0_80px_rgba(0,0,0,0.88)] transition-transform duration-300 ease-out md:flex ${
          isSidebarVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(12,12,20,0.94) 0%, rgba(5,5,9,0.97) 100%)',
          backdropFilter: 'blur(30px)',
        }}
      >
        <div className="flex items-center justify-between border-b border-white/[0.07] p-4">
          <Link href="/home" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-[0_0_20px_rgba(124,58,237,0.45)]">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-base font-extrabold tracking-tight text-white">VYBE</p>
              <p className="-mt-0.5 text-[10px] uppercase tracking-[0.14em] text-violet-300/80">Feed</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => {
              setSidebarPinned((p) => {
                const next = !p;
                if (next) setSidebarOpen(true);
                if (typeof window !== 'undefined') {
                  localStorage.setItem('vybe-home-sidebar-pinned', String(next));
                }
                return next;
              });
            }}
            title={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar open'}
            className={`rounded-lg border p-1.5 transition-colors ${
              sidebarPinned
                ? 'border-violet-400/40 bg-violet-500/20 text-violet-300'
                : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
            }`}
          >
            <Pin className="h-3.5 w-3.5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {SIDEBAR_ITEMS.map((item) => {
            const NavIcon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                }}
                className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                  item.active
                    ? 'border border-violet-500/30 bg-gradient-to-r from-violet-600/25 to-violet-600/5 font-semibold text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {item.active && (
                  <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-violet-400 shadow-[0_0_10px_#8B5CF6]" />
                )}
                <NavIcon className={`h-4 w-4 ${item.active ? 'text-violet-300' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/[0.07] p-3.5">
          <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] px-2.5 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-[11px] font-bold text-white">
              {user.fullName.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">{user.fullName}</p>
              <p className="truncate text-[10px] text-zinc-400">@{user.username}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5 text-zinc-400" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      {/* Mobile Top Navigation */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#050507]/90 px-4 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-2 font-bold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/vybe-logo.png" alt="VYBE" className="h-7 w-7 object-contain" />
          <span>VYBE</span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-zinc-300"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </button>
      </header>

      {/* Desktop Top Navigation Bar (3-column with mathematically centered search) */}
      <header className="sticky top-0 z-30 hidden h-16 grid-cols-[1fr_minmax(0,32rem)_1fr] items-center border-b border-white/[0.07] bg-[#050508]/80 px-6 backdrop-blur-2xl md:grid">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={keepOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] p-1.5 transition-colors hover:bg-white/[0.07]"
            title="Open navigation"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/vybe-logo.png" alt="VYBE" className="h-full w-full object-contain" />
          </button>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search creators, audio, reels, interests..."
            className="h-10 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pl-10 pr-4 text-xs text-zinc-100 placeholder:text-zinc-500 transition-all focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link href="/notifications" className="rounded-xl p-2 text-zinc-400 hover:bg-white/5 hover:text-white" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Link>
          <Link href="/messages" className="rounded-xl p-2 text-zinc-400 hover:bg-white/5 hover:text-white" aria-label="Messages">
            <MessageSquare className="h-4 w-4" />
          </Link>
          <Button size="sm" onClick={() => router.push('/create')}>
            <Plus className="mr-1 h-3.5 w-3.5" /> Create
          </Button>
          <Link
            href="/profile"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600/30 text-xs font-bold text-violet-200 ring-1 ring-violet-500/40"
            title={user.fullName}
          >
            {user.fullName.slice(0, 2).toUpperCase()}
          </Link>
        </div>
      </header>

      {/* Desktop Layout */}
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-4 md:px-6 md:py-6">

        {/* CENTER FEED */}
        <main className="min-w-0 flex-1 space-y-5">
          <div>
            <h1 className="text-xl font-bold tracking-tight capitalize">
              {activeMode} Feed
            </h1>
            {/* <p className="text-xs text-zinc-400">
              Active interests: {(interestsByMode[activeMode] ?? []).slice(0, 3).join(', ')}
            </p> */}
          </div>

          <StoriesStrip />

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-violet-600 text-white'
                    : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </main>

        {/* RIGHT SIDEBAR (Desktop) */}
        <aside className="hidden w-80 shrink-0 lg:block">
          <RightSidebar />
        </aside>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex h-16 items-center justify-around border-t border-white/10 bg-[#0B0C10]/95 backdrop-blur-xl md:hidden">
        {[
          { label: 'Home', icon: Home, active: true },
          { label: 'Explore', icon: Compass },
          { label: 'Create', icon: PlusSquare },
          { label: 'Messages', icon: MessageSquare },
          { label: 'Profile', icon: User },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.label}
              type="button"
              className={`flex flex-col items-center gap-1 text-[11px] ${
                tab.active ? 'text-violet-400' : 'text-zinc-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <CreatePostModal open={createOpen} onClose={() => setCreateOpen(false)} />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 right-4 z-50 rounded-xl border border-violet-500/30 bg-[#14161F] px-4 py-2.5 text-xs text-zinc-100 shadow-xl md:bottom-6 md:right-6">
          {toast}
        </div>
      )}
    </div>
  );
}
