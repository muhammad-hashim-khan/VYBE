'use client';

import React from 'react';
import Link from 'next/link';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function SettingsNotificationsPage() {
  const { preferences, updatePreferences } = useNotificationStore();
  const { preferences: msgPrefs, updatePreferences: updateMsgPrefs } = useMessagesStore();

  return (
    <SettingsShell title="Notifications" subtitle="Unified controls synced with Notifications and Messages.">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <label className="flex items-center justify-between">
          <span>Simulated Push Notifications</span>
          <input type="checkbox" checked={preferences.pushEnabled} onChange={(e) => updatePreferences({ pushEnabled: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Simulated Email Digest</span>
          <input type="checkbox" checked={preferences.emailEnabled} onChange={(e) => updatePreferences({ emailEnabled: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Direct Message Notifications</span>
          <input type="checkbox" checked={msgPrefs.notifications} onChange={(e) => updateMsgPrefs({ notifications: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Mute All Notifications</span>
          <input type="checkbox" checked={preferences.muteAll} onChange={(e) => updatePreferences({ muteAll: e.target.checked })} className="accent-violet-600" />
        </label>
        <div className="pt-2">
          <Link href="/notifications/settings">
            <Button size="sm" variant="secondary">Open Granular Notification Controls</Button>
          </Link>
        </div>
      </Card>
    </SettingsShell>
  );
}
