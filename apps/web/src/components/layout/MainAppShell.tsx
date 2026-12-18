'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  BookOpen,
  Compass,
  Home,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  PlusSquare,
  Settings,
  Sparkles,
  User,
  Users,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '/home', icon: Home },
  { label: 'Explore', href: '/explore', icon: Compass },
  { label: 'Learn', href: '/learn', icon: BookOpen },
  { label: 'Create', href: '/create', icon: PlusSquare },
  { label: 'Connect', href: '/connect', icon: Users },
  { label: 'Messages', href: '/messages', icon: MessageSquare },
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'Profile', href: '/profile', icon: User },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function MainAppShell({
  children,
  rightSidebar,
}: {
  children: React.ReactNode;
  rightSidebar?: React.ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#050507] text-zinc-100">
      {/* Desktop / Tablet Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-white/10 bg-[#0B0C10] transition-all duration-200 md:flex md:flex-col ${
          collapsed ? 'w-20 p-3' : 'w-64 p-4'
        }`}
      >
        <div className="mb-6 flex items-center justify-between px-2">
          <Link href="/home" className="flex items-center gap-2.5 text-lg font-bold">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500">
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            {!collapsed && <span>VYBE</span>}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-violet-600/20 text-violet-300 ring-1 ring-violet-500/30'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/70" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 flex w-64 flex-col border-r border-white/10 bg-[#0B0C10] p-4">
            <div className="mb-6 flex items-center gap-2.5 text-lg font-bold">
              <Sparkles className="h-5 w-5 text-violet-400" />
              <span>VYBE</span>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                      active ? 'bg-violet-600/20 text-violet-300' : 'text-zinc-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/10 bg-[#050507]/85 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-xs font-medium tracking-wide text-zinc-400 sm:text-sm">
              Your Feed. Your Choice. <span className="text-violet-400">Your VYBE.</span>
            </span>
          </div>
          <Link
            href="/welcome"
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 hover:bg-white/10"
          >
            Auth Preview
          </Link>
        </header>

        {/* Main Content + Right Contextual Sidebar */}
        <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-4 py-6 sm:px-6">
          <main className="min-w-0 flex-1">{children}</main>
          {rightSidebar && (
            <aside className="hidden w-80 shrink-0 xl:block">{rightSidebar}</aside>
          )}
        </div>
      </div>
    </div>
  );
}
