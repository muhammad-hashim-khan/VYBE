'use client';

import React from 'react';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { NotificationsShell } from '@/features/notifications/components/NotificationsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function NotificationSettingsPage() {
  const { preferences, updatePreferences, resetPreferences } = useNotificationStore();

  const toggleInApp = (key: keyof typeof preferences.inApp) => {
    updatePreferences({
      inApp: { ...preferences.inApp, [key]: !preferences.inApp[key] },
    });
  };

  return (
    <NotificationsShell title="Notification Settings">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <h2 className="text-sm font-semibold text-zinc-100">In-App Notifications</h2>
        {(
          [
            ['reactions', 'Reactions & VYBE Energy Pulses'],
            ['comments', 'Comments & Replies'],
            ['mentions', 'Mentions'],
            ['followers', 'New Followers'],
            ['communityActivity', 'Community Activity & Events'],
            ['storyForgeActivity', 'StoryForge Collaboration Updates'],
            ['messages', 'Direct Messages'],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="flex items-center justify-between">
            <span>{label}</span>
            <input
              type="checkbox"
              checked={preferences.inApp[key]}
              onChange={() => toggleInApp(key)}
              className="accent-violet-600"
            />
          </label>
        ))}
      </Card>

      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <h2 className="text-sm font-semibold text-zinc-100">Delivery &amp; Quiet Hours</h2>
        <label className="flex items-center justify-between">
          <span>Simulated Push Notifications</span>
          <input
            type="checkbox"
            checked={preferences.pushEnabled}
            onChange={(e) => updatePreferences({ pushEnabled: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Simulated Email Digest</span>
          <input
            type="checkbox"
            checked={preferences.emailEnabled}
            onChange={(e) => updatePreferences({ emailEnabled: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Mute All Notifications</span>
          <input
            type="checkbox"
            checked={preferences.muteAll}
            onChange={(e) => updatePreferences({ muteAll: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Hide Preview Text for Privacy</span>
          <input
            type="checkbox"
            checked={preferences.hidePreviewText}
            onChange={(e) => updatePreferences({ hidePreviewText: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <span>Quiet Hours</span>
          <div className="flex items-center gap-2">
            <input
              type="time"
              value={preferences.quietHoursStart}
              onChange={(e) => updatePreferences({ quietHoursStart: e.target.value })}
              className="rounded-lg border border-white/10 bg-[#050507] px-2 py-1"
            />
            <span>to</span>
            <input
              type="time"
              value={preferences.quietHoursEnd}
              onChange={(e) => updatePreferences({ quietHoursEnd: e.target.value })}
              className="rounded-lg border border-white/10 bg-[#050507] px-2 py-1"
            />
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <Button size="sm" variant="secondary" onClick={resetPreferences}>
            Reset to Defaults
          </Button>
        </div>
      </Card>
    </NotificationsShell>
  );
}
