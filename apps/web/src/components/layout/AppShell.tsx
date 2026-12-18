'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Home, Layers, ShieldCheck, Sparkles } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Design System', href: '/design-system', icon: Layers },
  { label: 'Discovery', href: '/design-system#discovery', icon: Compass },
  { label: 'Trust & Safety', href: '/design-system#trust', icon: ShieldCheck },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#050507] text-zinc-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0B0C10] p-5 lg:flex lg:flex-col">
        <Link href="/" className="mb-8 flex items-center gap-2.5 text-lg font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span>VYBE</span>
        </Link>
        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Top Navigation */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/10 bg-[#050507]/80 px-6 backdrop-blur-xl">
          <span className="text-sm font-semibold text-zinc-200 lg:hidden">VYBE</span>
          <div className="ml-auto flex items-center gap-3 text-xs text-zinc-400">
            <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-violet-300">
              Phase 1: Design System
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
