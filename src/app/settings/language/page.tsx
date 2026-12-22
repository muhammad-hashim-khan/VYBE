'use client';

import React from 'react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Card } from '@/components/ui/Card';

export default function LanguageSettingsPage() {
  const { displayLanguage, timezone, dateFormat, timeFormat, updateSettings } = useSettingsStore();

  return (
    <SettingsShell title="Language & Regional" subtitle="Display language, timezone, and date/time formats.">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <div className="flex items-center justify-between">
          <span>Display Language</span>
          <select value={displayLanguage} onChange={(e) => updateSettings({ displayLanguage: e.target.value })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="English (US)">English (US)</option>
            <option value="English (UK)">English (UK)</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <span>Time Zone</span>
          <select value={timezone} onChange={(e) => updateSettings({ timezone: e.target.value })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="UTC-08:00 (Pacific Time)">UTC-08:00 (Pacific Time)</option>
            <option value="UTC+00:00 (UTC)">UTC+00:00 (UTC)</option>
            <option value="UTC+05:30 (IST)">UTC+05:30 (IST)</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <span>Date Format</span>
          <select value={dateFormat} onChange={(e) => updateSettings({ dateFormat: e.target.value as 'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <span>Time Format</span>
          <select value={timeFormat} onChange={(e) => updateSettings({ timeFormat: e.target.value as '12h' | '24h' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="12h">12-hour</option>
            <option value="24h">24-hour</option>
          </select>
        </div>
      </Card>
    </SettingsShell>
  );
}
