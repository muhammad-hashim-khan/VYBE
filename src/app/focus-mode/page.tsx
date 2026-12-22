'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Palette, Sparkles, Users } from 'lucide-react';
import { FOCUS_MODES, type FocusModeId } from '@/features/focus/data/focusData';
import { useFocusStore } from '@/stores/useFocusStore';
import { Button } from '@/components/ui/Button';

const MODE_ICONS: Record<FocusModeId, React.ComponentType<{ className?: string }>> = {
  explore: Compass,
  learn: BookOpen,
  create: Palette,
  connect: Users,
};

export default function FocusModePage() {
  const router = useRouter();
  const { activeMode, hasCompletedSetup, setActiveMode } = useFocusStore();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#050507] px-6 py-12 text-zinc-100">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl space-y-8">
        <div className="space-y-3 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Step 1 of 3 • Personalize Your Experience</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            What would you like to VYBE today?
          </h1>
          <p className="mx-auto max-w-lg text-sm text-zinc-400 sm:text-base">
            Choose your focus. Discover content that matters to you.
          </p>
        </div>

        {/* 4 Premium Focus Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_MODES.map((mode) => {
            const Icon = MODE_ICONS[mode.id];
            const selected = activeMode === mode.id;
            return (
              <motion.button
                key={mode.id}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveMode(mode.id)}
                className={`group relative flex flex-col justify-between rounded-2xl border bg-gradient-to-br p-6 text-left transition-all ${
                  mode.gradient
                } ${
                  selected
                    ? 'border-violet-500 ring-2 ring-violet-500/40 shadow-2xl'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-black/40 ${mode.accentText}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    {selected && (
                      <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        Selected
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-bold text-zinc-100">{mode.title}</h2>
                    <p className="text-sm font-medium text-zinc-200">{mode.description}</p>
                    <p className="text-xs leading-relaxed text-zinc-400">{mode.purpose}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {hasCompletedSetup && (
            <Link href="/home">
              <Button variant="secondary" size="lg">
                Continue to Home ({activeMode.toUpperCase()})
              </Button>
            </Link>
          )}
          <Button size="lg" onClick={() => router.push('/focus-mode/interests')}>
            Continue with {activeMode.charAt(0).toUpperCase() + activeMode.slice(1)}
          </Button>
        </div>
      </div>
    </div>
  );
}
