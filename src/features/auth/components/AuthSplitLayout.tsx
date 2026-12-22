'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, SlidersHorizontal, Sparkles, Users } from 'lucide-react';

export function AuthSplitLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen bg-[#050507] text-zinc-100">
      {/* Left Storytelling Panel (Desktop) */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-white/10 bg-[#0B0C10] p-12 lg:flex">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl" />

        <Link href="/" className="relative z-10 flex items-center gap-2.5 text-xl font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span>VYBE</span>
        </Link>

        <div className="relative z-10 max-w-md space-y-6">
          <p className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            Your Feed. Your Choice. Your VYBE.
          </p>
          <h2 className="text-4xl font-bold tracking-tight">
            Social media built for human agency.
          </h2>
          <div className="space-y-4 text-sm text-zinc-400">
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="h-4 w-4 text-violet-400" />
              <span>Transparent, user-tunable feed discovery</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              <span>Responsible moderation &amp; AI provenance labels</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="h-4 w-4 text-cyan-400" />
              <span>Consent-based collaborative video creation</span>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-zinc-500">
          Demo Mode: Frontend-only authentication for local preview.
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <Link href="/" className="mb-8 flex items-center gap-2 text-lg font-bold lg:hidden">
          <Sparkles className="h-5 w-5 text-violet-400" />
          <span>VYBE</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0B0C10] p-7 shadow-2xl"
        >
          <div className="mb-6 space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <p className="text-sm text-zinc-400">{subtitle}</p>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
