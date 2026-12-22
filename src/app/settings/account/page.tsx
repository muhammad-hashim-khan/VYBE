'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function AccountCentrePage() {
  const router = useRouter();
  const { user, signupDemo, logout } = useAuthStore();
  const updateSettings = useSettingsStore((s) => s.updateSettings);

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [username, setUsername] = useState(user?.username ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    signupDemo({
      fullName: fullName.trim() || 'VYBE Creator',
      username: username.trim() || 'vybe_user',
      email: email.trim() || 'creator@vybe.demo',
    });
    updateSettings({});
  };

  return (
    <SettingsShell title="Account Centre" subtitle="Personal details, account status, and data export.">
      <Card className="space-y-4 p-6">
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit">Save Account Details</Button>
        </form>
      </Card>

      <Card className="space-y-3 p-6">
        <h2 className="text-sm font-semibold text-red-400">Account Ownership &amp; Deactivation</h2>
        <p className="text-xs text-zinc-400">
          Deactivating or deleting your demo session clears local authentication state.
        </p>
        {!confirmDelete ? (
          <Button size="sm" variant="secondary" onClick={() => setConfirmDelete(true)}>
            Deactivate Demo Account
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => {
                logout();
                router.push('/login');
              }}
            >
              Confirm Deactivate
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
          </div>
        )}
      </Card>
    </SettingsShell>
  );
}
