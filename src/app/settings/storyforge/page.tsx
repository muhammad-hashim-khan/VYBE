'use client';

import React from 'react';
import Link from 'next/link';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function StoryForgeSettingsPage() {
  const { projects, clips, invitations } = useStoryForgeStore();
  const { storyForgeSettings: sf, updateStoryForgeSettings, resetStoryForgeSettings } =
    useSettingsStore();

  return (
    <SettingsShell
      title="StoryForge Settings"
      subtitle="Manage consent-based collaborative video permissions, defaults, and notifications."
    >
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Active Projects</p>
          <p className="mt-1 text-2xl font-bold">{projects.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Submitted Clips</p>
          <p className="mt-1 text-2xl font-bold">{clips.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Invitations</p>
          <p className="mt-1 text-2xl font-bold">{invitations.length}</p>
        </Card>
      </div>

      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <h2 className="text-sm font-semibold text-zinc-100">Collaboration &amp; Contributor Defaults</h2>
        <div className="flex items-center justify-between">
          <span>Who can invite me to projects</span>
          <select
            value={sf.whoCanInvite}
            onChange={(e) =>
              updateStoryForgeSettings({
                whoCanInvite: e.target.value as 'everyone' | 'following' | 'mutual' | 'nobody',
              })
            }
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="everyone">Everyone</option>
            <option value="following">People I follow</option>
            <option value="mutual">Mutual followers</option>
            <option value="nobody">Nobody</option>
          </select>
        </div>
        <label className="flex items-center justify-between">
          <span>Allow project discovery</span>
          <input type="checkbox" checked={sf.allowProjectDiscovery} onChange={(e) => updateStoryForgeSettings({ allowProjectDiscovery: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Allow multiple clip submissions per contributor</span>
          <input type="checkbox" checked={sf.allowMultipleClips} onChange={(e) => updateStoryForgeSettings({ allowMultipleClips: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Allow clip replacement before approval</span>
          <input type="checkbox" checked={sf.allowClipReplacement} onChange={(e) => updateStoryForgeSettings({ allowClipReplacement: e.target.checked })} className="accent-violet-600" />
        </label>
      </Card>

      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <h2 className="text-sm font-semibold text-zinc-100">Consent, Privacy &amp; Notifications</h2>
        <label className="flex items-center justify-between">
          <span>Require explicit consent before using submitted clips</span>
          <input type="checkbox" checked={sf.requireExplicitConsent} onChange={(e) => updateStoryForgeSettings({ requireExplicitConsent: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Require owner approval before publication</span>
          <input type="checkbox" checked={sf.requireOwnerApproval} onChange={(e) => updateStoryForgeSettings({ requireOwnerApproval: e.target.checked })} className="accent-violet-600" />
        </label>
        <div className="flex items-center justify-between">
          <span>Default project visibility</span>
          <select
            value={sf.defaultVisibility}
            onChange={(e) => updateStoryForgeSettings({ defaultVisibility: e.target.value as 'Public' | 'Private' })}
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="Public">Public</option>
            <option value="Private">Private</option>
          </select>
        </div>
        <label className="flex items-center justify-between">
          <span>Notify on new project invitations</span>
          <input type="checkbox" checked={sf.notifyOnInvitations} onChange={(e) => updateStoryForgeSettings({ notifyOnInvitations: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Notify when clips are approved</span>
          <input type="checkbox" checked={sf.notifyOnClipApproval} onChange={(e) => updateStoryForgeSettings({ notifyOnClipApproval: e.target.checked })} className="accent-violet-600" />
        </label>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Link href="/storyforge"><Button size="sm" variant="secondary">StoryForge Dashboard</Button></Link>
          <Link href="/storyforge/contributions"><Button size="sm" variant="secondary">My Contributions</Button></Link>
        </div>
        <Button size="sm" variant="ghost" onClick={resetStoryForgeSettings}>
          Reset to Defaults
        </Button>
      </div>
    </SettingsShell>
  );
}
