'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

const STUDIO_NAV = [
  { label: 'Studio', href: '/create' },
  { label: 'Types', href: '/create/post' },
  { label: 'Media', href: '/create/media' },
  { label: 'Caption', href: '/create/caption' },
  { label: 'Hashtags', href: '/create/hashtags' },
  { label: 'Audience', href: '/create/audience' },
  { label: 'Warnings', href: '/create/warnings' },
  { label: 'Preview', href: '/create/preview' },
  { label: 'Drafts', href: '/create/drafts' },
  { label: 'Scheduled', href: '/create/scheduled' },
  { label: 'Published', href: '/create/published' },
];

export function CreateShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#050507] px-4 py-6 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="text-xs text-zinc-400">{subtitle}</p>}
          </div>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto pb-1">
          {STUDIO_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {children}
      </div>
    </div>
  );
}
