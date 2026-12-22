'use client';

import React from 'react';
import { useProfileStore } from '@/stores/useProfileStore';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Card } from '@/components/ui/Card';

export default function PrivacySettingsPage() {
  const { visibility, updateProfile } = useProfileStore();
  const {
    whoCanComment,
    whoCanMention,
    whoCanTag,
    allowRemix,
    allowDownloads,
    showActivityStatus,
    updateSettings,
  } = useSettingsStore();

  return (
    <SettingsShell title="Privacy & Audience" subtitle="Control profile visibility, interactions, and content permissions.">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <div className="flex items-center justify-between">
          <span>Profile visibility</span>
          <select
            value={visibility}
            onChange={(e) => updateProfile({ visibility: e.target.value as 'public' | 'followers' })}
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="public">Public</option>
            <option value="followers">Followers Only</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          <span>Who can comment</span>
          <select
            value={whoCanComment}
            onChange={(e) => updateSettings({ whoCanComment: e.target.value as 'everyone' | 'followers' | 'none' })}
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="everyone">Everyone</option>
            <option value="followers">Followers</option>
            <option value="none">No One</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          <span>Who can mention you</span>
          <select
            value={whoCanMention}
            onChange={(e) => updateSettings({ whoCanMention: e.target.value as 'everyone' | 'followers' | 'none' })}
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="everyone">Everyone</option>
            <option value="followers">Followers</option>
            <option value="none">No One</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          <span>Who can tag you</span>
          <select
            value={whoCanTag}
            onChange={(e) => updateSettings({ whoCanTag: e.target.value as 'everyone' | 'followers' | 'none' })}
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="everyone">Everyone</option>
            <option value="followers">Followers</option>
            <option value="none">No One</option>
          </select>
        </div>

        <label className="flex items-center justify-between">
          <span>Allow consent-based StoryForge remixes</span>
          <input type="checkbox" checked={allowRemix} onChange={(e) => updateSettings({ allowRemix: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Allow media downloads</span>
          <input type="checkbox" checked={allowDownloads} onChange={(e) => updateSettings({ allowDownloads: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Show activity &amp; online status</span>
          <input type="checkbox" checked={showActivityStatus} onChange={(e) => updateSettings({ showActivityStatus: e.target.checked })} className="accent-violet-600" />
        </label>
      </Card>
    </SettingsShell>
  );
}
