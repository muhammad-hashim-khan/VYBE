'use client';

import React from 'react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function SecuritySettingsPage() {
  const { twoFactorEnabled, loginAlerts, sessions, updateSettings, signOutOtherSessions } =
    useSettingsStore();

  return (
    <SettingsShell title="Security & Protection" subtitle="Two-factor authentication, login alerts, and active sessions (simulated).">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <label className="flex items-center justify-between">
          <span>Two-Factor Authentication (2FA Simulation)</span>
          <input
            type="checkbox"
            checked={twoFactorEnabled}
            onChange={(e) => updateSettings({ twoFactorEnabled: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
        <label className="flex items-center justify-between">
          <span>Unrecognized login alerts</span>
          <input
            type="checkbox"
            checked={loginAlerts}
            onChange={(e) => updateSettings({ loginAlerts: e.target.checked })}
            className="accent-violet-600"
          />
        </label>
      </Card>

      <Card className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Active Devices</h2>
          <Button size="sm" variant="secondary" onClick={signOutOtherSessions}>
            Sign Out Other Sessions
          </Button>
        </div>
        <div className="space-y-2">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050507] p-3 text-xs">
              <div>
                <p className="font-semibold text-zinc-200">{s.device}</p>
                <p className="text-zinc-500">{s.location} • {s.lastActive}</p>
              </div>
              {s.current && <span className="text-emerald-400">Current</span>}
            </div>
          ))}
        </div>
      </Card>
    </SettingsShell>
  );
}
