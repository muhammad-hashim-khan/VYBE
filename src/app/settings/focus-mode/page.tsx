'use client';

import React from 'react';
import { FOCUS_MODES, type FocusModeId } from '@/features/focus/data/focusData';
import { useFocusStore } from '@/stores/useFocusStore';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Card } from '@/components/ui/Card';

export default function FocusWellbeingSettingsPage() {
  const { activeMode, setActiveMode } = useFocusStore();
  const { dailyScreenGoalMin, breakReminderMin, quietModeEnabled, updateSettings } =
    useSettingsStore();

  return (
    <SettingsShell title="Focus & Digital Wellbeing" subtitle="Manage your active focus mode, screen-time goals, and break reminders.">
      <Card className="space-y-4 p-6">
        <h2 className="text-sm font-semibold">Active Focus Mode</h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {FOCUS_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveMode(m.id as FocusModeId)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                activeMode === m.id
                  ? 'border-violet-500 bg-violet-600/20 text-white'
                  : 'border-white/10 bg-[#050507] text-zinc-400'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>
      </Card>

      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <div className="flex items-center justify-between">
          <span>Daily screen-time goal (minutes)</span>
          <input
            type="number"
            min={10}
            max={240}
            value={dailyScreenGoalMin}
            onChange={(e) => updateSettings({ dailyScreenGoalMin: Number(e.target.value) || 30 })}
            className="w-20 rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1 text-right"
          />
        </div>
        <div className="flex items-center justify-between">
          <span>Break reminder interval (minutes)</span>
          <input
            type="number"
            min={5}
            max={120}
            value={breakReminderMin}
            onChange={(e) => updateSettings({ breakReminderMin: Number(e.target.value) || 20 })}
            className="w-20 rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1 text-right"
          />
        </div>
        <label className="flex items-center justify-between">
          <span>Quiet Mode (pause non-urgent alerts)</span>
          <input
            type="checkbox"
            checked={quietModeEnabled}
            onChange={(e) => updateSettings({ quietModeEnabled: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
      </Card>
    </SettingsShell>
  );
}
