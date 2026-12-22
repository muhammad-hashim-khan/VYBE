'use client';

import React from 'react';
import { useProfileStore } from '@/stores/useProfileStore';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function RestrictionsSettingsPage() {
  const blockedHandles = useProfileStore((s) => s.blockedHandles);
  const { mutedHandles, unmuteHandle } = useSettingsStore();

  return (
    <SettingsShell title="Restrictions & Safety" subtitle="Manage blocked and muted accounts.">
      <Card className="space-y-3 p-6">
        <h2 className="text-sm font-semibold">Blocked Accounts ({blockedHandles.length})</h2>
        {blockedHandles.length === 0 ? (
          <p className="text-xs text-zinc-500">No blocked accounts.</p>
        ) : (
          blockedHandles.map((h) => (
            <div key={h} className="text-xs text-zinc-300">@{h}</div>
          ))
        )}
      </Card>

      <Card className="space-y-3 p-6">
        <h2 className="text-sm font-semibold">Muted Accounts ({mutedHandles.length})</h2>
        {mutedHandles.length === 0 ? (
          <p className="text-xs text-zinc-500">No muted accounts.</p>
        ) : (
          mutedHandles.map((h) => (
            <div key={h} className="flex items-center justify-between text-xs">
              <span>@{h}</span>
              <Button size="sm" variant="secondary" onClick={() => unmuteHandle(h)}>Unmute</Button>
            </div>
          ))
        )}
      </Card>
    </SettingsShell>
  );
}
