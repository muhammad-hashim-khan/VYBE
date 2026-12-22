'use client';

import React from 'react';
import { useExploreStore } from '@/stores/useExploreStore';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function DataHistorySettingsPage() {
  const clearSearch = useExploreStore((s) => s.clearSearch);
  const clearHistory = useNotificationStore((s) => s.clearHistory);
  const updateSettings = useSettingsStore((s) => s.updateSettings);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), platform: 'VYBE' }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vybe-demo-data.json';
    a.click();
    URL.revokeObjectURL(url);
    updateSettings({});
  };

  return (
    <SettingsShell title="Data, History & Permissions" subtitle="Export your local data or clear activity history.">
      <Card className="space-y-4 p-6 text-xs">
        <div className="flex items-center justify-between">
          <span>Download local account data (JSON)</span>
          <Button size="sm" onClick={handleExport}>Download Data</Button>
        </div>
        <div className="flex items-center justify-between">
          <span>Clear Explore search query</span>
          <Button size="sm" variant="secondary" onClick={() => { clearSearch(); updateSettings({}); }}>
            Clear Search
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <span>Clear notification history</span>
          <Button size="sm" variant="secondary" onClick={() => { clearHistory(); updateSettings({}); }}>
            Clear Notifications
          </Button>
        </div>
      </Card>
    </SettingsShell>
  );
}
