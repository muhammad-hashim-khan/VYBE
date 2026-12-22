'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { INTERESTS_BY_MODE } from '@/features/focus/data/focusData';
import { useFocusStore } from '@/stores/useFocusStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Card } from '@/components/ui/Card';

export default function InterestsSettingsPage() {
  const { activeMode, interestsByMode, toggleInterestForMode } = useFocusStore();
  const activeInterests = interestsByMode[activeMode] ?? [];

  return (
    <SettingsShell title="Interests" subtitle={`Manage saved interests for ${activeMode} mode.`}>
      <Card className="space-y-4 p-6">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {INTERESTS_BY_MODE[activeMode].map((interest) => {
            const selected = activeInterests.includes(interest);
            return (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterestForMode(activeMode, interest)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-medium ${
                  selected
                    ? 'border-violet-500 bg-violet-600/20 text-white'
                    : 'border-white/10 bg-[#050507] text-zinc-400 hover:text-white'
                }`}
              >
                <span>{interest}</span>
                {selected && <Check className="h-3.5 w-3.5 text-violet-400" />}
              </button>
            );
          })}
        </div>
      </Card>
    </SettingsShell>
  );
}
