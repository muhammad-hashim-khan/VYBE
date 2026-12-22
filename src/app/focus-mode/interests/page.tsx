'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { INTERESTS_BY_MODE } from '@/features/focus/data/focusData';
import { useFocusStore } from '@/stores/useFocusStore';
import { Button } from '@/components/ui/Button';

export default function FocusInterestsPage() {
  const router = useRouter();
  const { activeMode, interestsByMode, toggleInterestForMode, clearInterestsForMode } =
    useFocusStore();
  const [error, setError] = useState<string | null>(null);

  const available = INTERESTS_BY_MODE[activeMode];
  const selected = interestsByMode[activeMode] ?? [];

  const handleContinue = () => {
    if (selected.length < 3) {
      setError('Please select at least 3 interests to personalize your feed.');
      return;
    }
    setError(null);
    router.push('/focus-mode/summary');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-6 py-12 text-zinc-100">
      <div className="w-full max-w-3xl space-y-8">
        <div className="space-y-3 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              Step 2 of 3 • {activeMode.charAt(0).toUpperCase() + activeMode.slice(1)} Mode
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Select your interests</h1>
          <p className="text-sm text-zinc-400">
            Choose at least 3 topics for{' '}
            <span className="font-semibold text-zinc-200">{activeMode}</span> mode. Selected:{' '}
            <span className="font-semibold text-violet-400">{selected.length}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {available.map((interest) => {
            const isSelected = selected.includes(interest);
            return (
              <motion.button
                key={interest}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setError(null);
                  toggleInterestForMode(activeMode, interest);
                }}
                className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                  isSelected
                    ? 'border-violet-500 bg-violet-600/20 text-white'
                    : 'border-white/10 bg-[#0B0C10] text-zinc-300 hover:border-white/25'
                }`}
              >
                <span>{interest}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0 text-violet-400" />}
              </motion.button>
            );
          })}
        </div>

        {error && (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-center text-xs text-amber-300">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Button variant="ghost" onClick={() => router.push('/focus-mode')}>
            <ArrowLeft className="mr-1.5 h-4 w-4" /> Back
          </Button>

          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={() => clearInterestsForMode(activeMode)}>
              Clear
            </Button>
            <Button onClick={handleContinue}>Continue</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
