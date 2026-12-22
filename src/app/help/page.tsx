'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

const FAQS = [
  { q: 'How does Focus Mode work?', a: 'Focus Mode lets you switch between Explore, Learn, Create, and Connect while keeping separate saved interests for each mode.' },
  { q: 'What is StoryForge?', a: 'StoryForge is VYBE’s consent-based collaborative video creation system where every clip requires explicit contributor approval.' },
  { q: 'Are my settings saved?', a: 'In this frontend preview, all preferences are persisted locally in your browser via localStorage.' },
];

export default function HelpCentrePage() {
  const [query, setQuery] = useState('');
  const filtered = FAQS.filter((f) => f.q.toLowerCase().includes(query.toLowerCase()));

  return (
    <SettingsShell title="Help Centre" subtitle="Searchable knowledge base and community guidelines.">
      <Input placeholder="Search help topics..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="space-y-3">
        {filtered.map((f) => (
          <Card key={f.q} className="space-y-1.5 p-4">
            <h2 className="text-sm font-semibold">{f.q}</h2>
            <p className="text-xs text-zinc-400">{f.a}</p>
          </Card>
        ))}
      </div>
      <Link href="/support/contact">
        <Button variant="secondary">Contact Support</Button>
      </Link>
    </SettingsShell>
  );
}
