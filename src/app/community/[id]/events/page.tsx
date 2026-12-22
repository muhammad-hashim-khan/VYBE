'use client';

import React, { use, useState } from 'react';
import { useCommunityStore } from '@/stores/useCommunityStore';
import { CommunityShell } from '@/features/connect/components/CommunityShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function CommunityEventsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { events, createEvent, toggleJoinEvent, deleteEvent } = useCommunityStore();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2027-02-10');

  const commEvents = events.filter((e) => e.communityId === id);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createEvent({
      communityId: id,
      title: title.trim(),
      description: 'Community meetup & discussion.',
      date,
      time: '18:00 UTC',
      location: 'Online Room',
    });
    setTitle('');
  };

  return (
    <CommunityShell communityId={id}>
      <Card className="p-4">
        <form onSubmit={handleCreate} className="flex flex-wrap gap-2">
          <div className="flex-1">
            <Input placeholder="New event title..." value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-10 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs" />
          <Button type="submit" size="sm">Create Event</Button>
        </form>
      </Card>

      <div className="space-y-3">
        {commEvents.map((ev) => (
          <Card key={ev.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm font-semibold">{ev.title}</p>
              <p className="text-xs text-zinc-400">{ev.date} • {ev.time} • {ev.location} ({ev.attendeeCount} attending)</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant={ev.isJoined ? 'secondary' : 'primary'} onClick={() => toggleJoinEvent(ev.id)}>
                {ev.isJoined ? 'Leave' : 'Join'}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => deleteEvent(ev.id)}>Delete</Button>
            </div>
          </Card>
        ))}
      </div>
    </CommunityShell>
  );
}
