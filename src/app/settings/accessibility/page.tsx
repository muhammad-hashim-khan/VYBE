'use client';

import React from 'react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Card } from '@/components/ui/Card';

export default function AccessibilitySettingsPage() {
  const { fontScale, highContrast, reducedMotion, alwaysShowCaptions, updateSettings } =
    useSettingsStore();

  return (
    <SettingsShell title="Accessibility" subtitle="Font scaling, contrast, motion, and media captions.">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <div className="flex items-center justify-between">
          <span>Font Scaling</span>
          <select value={fontScale} onChange={(e) => updateSettings({ fontScale: e.target.value as 'small' | 'normal' | 'large' | 'xlarge' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="small">Small</option>
            <option value="normal">Default</option>
            <option value="large">Large</option>
            <option value="xlarge">Extra Large</option>
          </select>
        </div>
        <label className="flex items-center justify-between">
          <span>High Contrast Mode</span>
          <input type="checkbox" checked={highContrast} onChange={(e) => updateSettings({ highContrast: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Reduced Motion</span>
          <input type="checkbox" checked={reducedMotion} onChange={(e) => updateSettings({ reducedMotion: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Always Show Video Captions</span>
          <input type="checkbox" checked={alwaysShowCaptions} onChange={(e) => updateSettings({ alwaysShowCaptions: e.target.checked })} className="accent-violet-600" />
        </label>
      </Card>
    </SettingsShell>
  );
}
