'use client';

import React from 'react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ConnectedAppsPage() {
  const { connectedApps, disconnectApp } = useSettingsStore();

  return (
    <SettingsShell title="Connected Applications" subtitle="Review mock app permissions and revoke access.">
      {connectedApps.length === 0 ? (
        <Card className="py-10 text-center text-xs text-zinc-400">No connected applications.</Card>
      ) : (
        <div className="space-y-3">
          {connectedApps.map((app) => (
            <Card key={app.id} className="flex items-center justify-between p-4 text-xs">
              <div>
                <p className="text-sm font-semibold text-zinc-100">{app.name}</p>
                <p className="text-zinc-400">{app.scope} • Connected {app.connectedAt}</p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => disconnectApp(app.id)}>
                Disconnect
              </Button>
            </Card>
          ))}
        </div>
      )}
    </SettingsShell>
  );
}
