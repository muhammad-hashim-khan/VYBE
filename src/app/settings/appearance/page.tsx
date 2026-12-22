'use client';

import React from 'react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Card } from '@/components/ui/Card';

export default function AppearanceSettingsPage() {
  const { themeMode, accentColor, layoutDensity, updateSettings } = useSettingsStore();

  return (
    <SettingsShell title="Appearance" subtitle="Customize theme, accent color, and layout density.">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <div className="flex items-center justify-between">
          <span>Theme</span>
          <select value={themeMode} onChange={(e) => updateSettings({ themeMode: e.target.value as 'dark' | 'light' | 'system' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="dark">Dark (Default)</option>
            <option value="light">Light (Preview)</option>
            <option value="system">System</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <span>Accent Color</span>
          <select value={accentColor} onChange={(e) => updateSettings({ accentColor: e.target.value as 'violet' | 'blue' | 'cyan' | 'pink' | 'green' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="violet">Electric Violet</option>
            <option value="blue">Electric Blue</option>
            <option value="cyan">Cyan</option>
            <option value="pink">Pink</option>
            <option value="green">Green</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <span>Layout Density</span>
          <select value={layoutDensity} onChange={(e) => updateSettings({ layoutDensity: e.target.value as 'comfortable' | 'compact' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="comfortable">Comfortable</option>
            <option value="compact">Compact</option>
          </select>
        </div>
      </Card>
    </SettingsShell>
  );
}
