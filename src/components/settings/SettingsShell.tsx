'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, Search } from 'lucide-react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';

export const SETTINGS_NAV = [
  { label: 'Overview', href: '/settings' },
  { label: 'Account Centre', href: '/settings/account' },
  { label: 'Privacy & Audience', href: '/settings/privacy' },
  { label: 'Security', href: '/settings/security' },
  { label: 'Focus & Wellbeing', href: '/settings/focus-mode' },
  { label: 'Interests', href: '/settings/interests' },
  { label: 'StoryForge', href: '/settings/storyforge' },
  { label: 'Communities', href: '/settings/communities' },
  { label: 'Notifications', href: '/settings/notifications' },
  { label: 'Content & Feed', href: '/settings/content' },
  { label: 'Appearance', href: '/settings/appearance' },
  { label: 'Accessibility', href: '/settings/accessibility' },
  { label: 'Language & Region', href: '/settings/language' },
  { label: 'Restrictions & Safety', href: '/settings/restrictions' },
  { label: 'Connected Apps', href: '/settings/apps' },
  { label: 'Data & History', href: '/settings/data' },
  { label: 'Help Centre', href: '/help' },
  { label: 'Contact Support', href: '/support/contact' },
];

export function SettingsShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { toast, clearToast } = useSettingsStore();
  const [navSearch, setNavSearch] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 2200);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  const filteredNav = SETTINGS_NAV.filter((item) =>
    item.label.toLowerCase().includes(navSearch.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row md:px-6">
        {/* Left Settings Sidebar */}
        <aside className="w-full shrink-0 space-y-4 md:w-64">
          <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Search settings..."
              className="h-9 w-full rounded-xl border border-white/10 bg-[#0B0C10] pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500"
            />
          </div>

          <nav className="flex gap-1.5 overflow-x-auto pb-1 md:flex-col md:overflow-visible">
            {filteredNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-violet-600/20 text-violet-300 ring-1 ring-violet-500/30'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Settings Panel */}
        <main className="min-w-0 flex-1 space-y-6">
          <div>
            <p className="text-[11px] text-zinc-500">Settings &amp; Activity / {title}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="text-xs text-zinc-400">{subtitle}</p>}
          </div>
          {children}
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-violet-500/30 bg-[#14161F] px-4 py-2.5 text-xs text-zinc-100 shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
