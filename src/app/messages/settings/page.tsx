'use client';

import React from 'react';
import { useMessagesStore } from '@/stores/useMessagesStore';
import { MessagesShell } from '@/features/messages/components/MessagesShell';
import { Card } from '@/components/ui/Card';

export default function MessagingSettingsPage() {
  const { preferences, updatePreferences } = useMessagesStore();

  return (
    <MessagesShell title="Messaging Settings">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <label className="flex items-center justify-between">
          <span>Message notifications</span>
          <input
            type="checkbox"
            checked={preferences.notifications}
            onChange={(e) => updatePreferences({ notifications: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Send read receipts</span>
          <input
            type="checkbox"
            checked={preferences.readReceipts}
            onChange={(e) => updatePreferences({ readReceipts: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Show online status</span>
          <input
            type="checkbox"
            checked={preferences.showOnlineStatus}
            onChange={(e) => updatePreferences({ showOnlineStatus: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Auto-download media</span>
          <input
            type="checkbox"
            checked={preferences.autoDownloadMedia}
            onChange={(e) => updatePreferences({ autoDownloadMedia: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <div className="flex items-center justify-between">
          <span>Allow message requests from</span>
          <select
            value={preferences.allowRequestsFrom}
            onChange={(e) =>
              updatePreferences({
                allowRequestsFrom: e.target.value as 'everyone' | 'followers' | 'none',
              })
            }
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1 text-xs"
          >
            <option value="everyone">Everyone</option>
            <option value="followers">Followers Only</option>
            <option value="none">No One</option>
          </select>
        </div>
      </Card>
    </MessagesShell>
  );
}
