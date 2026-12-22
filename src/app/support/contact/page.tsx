'use client';

import React, { useState } from 'react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function ContactSupportPage() {
  const { tickets, submitTicket } = useSettingsStore();
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('General');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    submitTicket(subject.trim(), category);
    setSubject('');
  };

  return (
    <SettingsShell title="Contact Support" subtitle="Submit a support request or view ticket history (simulated).">
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Subject" placeholder="Describe your issue..." value={subject} onChange={(e) => setSubject(e.target.value)} />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-10 w-full rounded-xl border border-white/10 bg-[#050507] px-3 text-xs">
            <option value="General">General</option>
            <option value="StoryForge">StoryForge</option>
            <option value="Privacy & Safety">Privacy &amp; Safety</option>
          </select>
          <Button type="submit">Submit Ticket</Button>
        </form>
      </Card>

      <div className="space-y-2.5">
        <h2 className="text-xs font-semibold uppercase text-zinc-400">Ticket History</h2>
        {tickets.map((t) => (
          <Card key={t.id} className="flex items-center justify-between p-4 text-xs">
            <div>
              <p className="font-semibold text-zinc-200">{t.subject}</p>
              <p className="text-zinc-500">{t.category} • {t.date}</p>
            </div>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px]">{t.status}</span>
          </Card>
        ))}
      </div>
    </SettingsShell>
  );
}
