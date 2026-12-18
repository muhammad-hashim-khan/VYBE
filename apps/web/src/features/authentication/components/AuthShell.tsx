'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050507] px-4 py-10 text-zinc-100">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/15 blur-3xl" />

      <Link href="/welcome" className="mb-6 flex items-center gap-2.5 text-lg font-bold">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500">
          <Sparkles className="h-4 w-4 text-white" />
        </span>
        <span>VYBE</span>
      </Link>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0B0C10]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
      >
        <div className="mb-6 space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="text-sm text-zinc-400">{subtitle}</p>}
        </div>
        {children as never}
      </motion.div>

      <p className="mt-6 text-center text-xs text-zinc-500">
        Development Mode: Simulated authentication only (no real database).
      </p>
    </div>
  );
}
