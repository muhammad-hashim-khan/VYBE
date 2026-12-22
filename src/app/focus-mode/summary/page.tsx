'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { useFocusStore } from '@/stores/useFocusStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function FocusSummaryPage() {
  const router = useRouter();
  const { activeMode, interestsByMode, completeSetup } = useFocusStore();
  const selectedInterests = interestsByMode[activeMode] ?? [];

  const handleConfirm = () => {
    completeSetup();
    router.push('/home');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-6 py-12 text-zinc-100">
      <div className="w-full max-w-lg space-y-6">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/20 text-violet-400">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Your VYBE is taking shape.</h1>
          <p className="text-sm text-zinc-400">Review your personalized focus preferences.</p>
        </div>

        <Card className="space-y-5 p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-xs text-zinc-400">Active Focus Mode</p>
              <p className="text-lg font-bold capitalize text-violet-300">{activeMode}</p>
            </div>
            <Link href="/focus-mode">
              <Button size="sm" variant="secondary">
                Edit Mode
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-400">Selected Interests ({selectedInterests.length})</p>
              <Link href="/focus-mode/interests">
                <Button size="sm" variant="ghost">
                  Edit Interests
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <Button size="lg" className="w-full" onClick={handleConfirm}>
          Continue to VYBE
        </Button>
      </div>
    </div>
  );
}
