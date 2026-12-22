'use client';

import React, { useEffect, useState } from 'react';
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
  Plus,
  PlusSquare,
  Search,
  Settings,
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
  { label: 'Explore', icon: Compass, href: '/explore' },
  { label: 'Reels', icon: Film, href: '/reels' },
  { label: 'Create', icon: PlusSquare, href: '/create' },
  { label: 'Connect', icon: Users, href: '/connect' },
  { label: 'Messages', icon: MessageSquare, href: '/messages' },
  { label: 'Notifications', icon: Bell, href: '/notifications' },
  { label: 'Profile', icon: User, href: '/profile' },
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
    <div className="min-h-screen bg-[#050507] pb-20 text-zinc-100 md:pb-0">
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

      {/* Desktop Top Navigation Bar */}
      <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-white/10 bg-[#050507]/85 px-6 backdrop-blur-xl md:flex">
        <div className="relative w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search creators, audio, reels, interests..."
            className="h-10 w-full rounded-xl border border-white/10 bg-[#0B0C10] pl-10 pr-4 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <nav className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#0B0C10] p-1 text-xs">
          <Link href="/home" className="rounded-lg bg-white/10 px-3 py-1.5 font-semibold text-white">
            Feed
          </Link>
          <Link href="/explore" className="rounded-lg px-3 py-1.5 text-zinc-400 hover:text-white">
            Explore
          </Link>
          <Link href="/reels" className="rounded-lg px-3 py-1.5 text-zinc-400 hover:text-white">
            Reels
          </Link>
          <Link href="/connect" className="rounded-lg px-3 py-1.5 text-zinc-400 hover:text-white">
            Communities
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/notifications" className="rounded-xl p-2 text-zinc-400 hover:bg-white/5 hover:text-white" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Link>
          <Link href="/messages" className="rounded-xl p-2 text-zinc-400 hover:bg-white/5 hover:text-white" aria-label="Messages">
            <MessageSquare className="h-4 w-4" />
          </Link>
          <Button size="sm" onClick={() => setCreateOpen(true)}>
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

      {/* Desktop 3-Column Layout */}
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-4 md:px-6 md:py-6">
        {/* LEFT SIDEBAR (Icon-only with per-button hover reveal) */}
        <aside className="hidden w-16 shrink-0 flex-col justify-between md:flex">
          <div className="sticky top-6 flex flex-col items-center space-y-6">
            <Link
              href="/home"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 p-1.5 ring-1 ring-white/10 shadow-lg"
              title="VYBE"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/vybe-logo.png" alt="VYBE" className="h-full w-full object-contain" />
            </Link>

            <nav className="flex flex-col items-start space-y-1.5">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`group relative z-30 flex h-11 items-center overflow-hidden rounded-xl transition-all duration-200 ${
                      item.active
                        ? 'bg-violet-600/20 text-violet-300 ring-1 ring-violet-500/30'
                        : 'text-zinc-400 hover:bg-[#14161F] hover:text-zinc-100 hover:ring-1 hover:ring-white/10'
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-sm font-medium opacity-0 transition-all duration-200 group-hover:max-w-[140px] group-hover:pr-4 group-hover:opacity-100">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleLogout}
              title={`Logout (${user.username})`}
              className="group relative z-30 flex h-11 items-center overflow-hidden rounded-xl border border-white/10 bg-[#0B0C10] text-zinc-400 transition-all duration-200 hover:text-white"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center">
                <LogOut className="h-4 w-4" />
              </span>
              <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-xs font-medium opacity-0 transition-all duration-200 group-hover:max-w-[120px] group-hover:pr-4 group-hover:opacity-100">
                Logout
              </span>
            </button>
          </div>
        </aside>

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

          {/* Inline Glassmorphic Composer */}
          <Card className="border-white/10 bg-[#0B0C10]/80 p-4 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="w-full text-left text-sm text-zinc-400 hover:text-zinc-200"
            >
              What&apos;s on your mind? Share text, audio, reel, or music...
            </button>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <div className="flex items-center gap-3 text-zinc-400">
                <button type="button" onClick={() => setCreateOpen(true)} className="hover:text-violet-400" aria-label="Audio">
                  <Music className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => setCreateOpen(true)} className="hover:text-violet-400" aria-label="Image">
                  <ImageIcon className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => setCreateOpen(true)} className="hover:text-violet-400" aria-label="Video">
                  <Video className="h-4 w-4" />
                </button>
              </div>
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                Post
              </Button>
            </div>
          </Card>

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
