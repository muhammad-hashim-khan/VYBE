'use client';

import React from 'react';
import Link from 'next/link';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function CommunitiesSettingsPage() {
  const { communities, invitations } = useCommunityStore();
  const { communitiesSettings: cs, updateCommunitiesSettings, resetCommunitiesSettings } =
    useSettingsStore();

  const joinedCount = communities.filter((c) => c.isJoined).length;

  return (
    <SettingsShell
      title="Communities Settings"
      subtitle="Manage community discovery, invitations, membership privacy, and feed sorting."
    >
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Joined Communities</p>
          <p className="mt-1 text-2xl font-bold">{joinedCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Total Available</p>
          <p className="mt-1 text-2xl font-bold">{communities.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-zinc-400">Invitations</p>
          <p className="mt-1 text-2xl font-bold">{invitations.length}</p>
        </Card>
      </div>

      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <h2 className="text-sm font-semibold text-zinc-100">Discovery &amp; Invitations</h2>
        <label className="flex items-center justify-between">
          <span>Allow community recommendations</span>
          <input type="checkbox" checked={cs.allowRecommendations} onChange={(e) => updateCommunitiesSettings({ allowRecommendations: e.target.checked })} className="accent-violet-600" />
        </label>
        <div className="flex items-center justify-between">
          <span>Who can invite me to communities</span>
          <select
            value={cs.whoCanInvite}
            onChange={(e) =>
              updateCommunitiesSettings({
                whoCanInvite: e.target.value as 'everyone' | 'following' | 'mutual' | 'nobody',
              })
            }
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="everyone">Everyone</option>
            <option value="following">People I follow</option>
            <option value="mutual">Mutual connections</option>
            <option value="nobody">Nobody</option>
          </select>
        </div>
      </Card>

      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <h2 className="text-sm font-semibold text-zinc-100">Membership Privacy &amp; Feed</h2>
        <label className="flex items-center justify-between">
          <span>Show my community memberships on profile</span>
          <input type="checkbox" checked={cs.showMembershipsOnProfile} onChange={(e) => updateCommunitiesSettings({ showMembershipsOnProfile: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Show my community role (Admin / Moderator)</span>
          <input type="checkbox" checked={cs.showRole} onChange={(e) => updateCommunitiesSettings({ showRole: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Event notifications</span>
          <input type="checkbox" checked={cs.notifyOnEvents} onChange={(e) => updateCommunitiesSettings({ notifyOnEvents: e.target.checked })} className="accent-violet-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Discussion notifications</span>
          <input type="checkbox" checked={cs.notifyOnDiscussions} onChange={(e) => updateCommunitiesSettings({ notifyOnDiscussions: e.target.checked })} className="accent-violet-600" />
        </label>
        <div className="flex items-center justify-between">
          <span>Community feed sort order</span>
          <select
            value={cs.feedSortOrder}
            onChange={(e) => updateCommunitiesSettings({ feedSortOrder: e.target.value as 'latest' | 'popular' })}
            className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1"
          >
            <option value="latest">Latest</option>
            <option value="popular">Popular</option>
          </select>
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Link href="/connect/my-communities"><Button size="sm" variant="secondary">My Communities</Button></Link>
          <Link href="/connect/invitations"><Button size="sm" variant="secondary">Invitations</Button></Link>
        </div>
        <Button size="sm" variant="ghost" onClick={resetCommunitiesSettings}>
          Reset to Defaults
        </Button>
      </div>
    </SettingsShell>
  );
}
