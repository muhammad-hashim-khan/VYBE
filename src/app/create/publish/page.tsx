'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCreateStore } from '@/stores/useCreateStore';
import { useFeedStore } from '@/stores/useFeedStore';
import { CreateShell } from '@/features/create/components/CreateShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function PublishPage() {
  const user = useAuthStore((s) => s.user);
  const { composer, resetComposer, schedulePost } = useCreateStore();
  const createPost = useFeedStore((s) => s.createPost);

  const [published, setPublished] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');

  const handlePublishNow = () => {
    createPost({
      authorName: user?.fullName ?? 'You',
      authorHandle: user?.username ?? 'vybe_user',
      category: 'For You',
      contentType: composer.contentType,
      visibility: composer.visibility,
      contentWarning: composer.contentWarning || undefined,
      contextLabel: `Published via Create Studio • ${composer.visibility}`,
      text: `${composer.caption || composer.text || 'New VYBE post'} ${composer.hashtags.join(' ')}`.trim(),
      media: composer.media.length > 0 ? composer.media : undefined,
      audio: composer.audio,
    });
    resetComposer();
    setPublished(true);
  };

  const handleSchedule = () => {
    if (!scheduleDate) return;
    schedulePost(scheduleDate);
    resetComposer();
    setPublished(true);
  };

  return (
    <CreateShell title="Publish" subtitle="Publish immediately to your local feed or schedule for later.">
      <Card className="mx-auto max-w-lg space-y-5 p-6">
        {published ? (
          <div className="space-y-4 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <h2 className="text-lg font-bold">Content Ready!</h2>
            <p className="text-xs text-zinc-400">
              Your post has been added to your local VYBE feed / schedule.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/home"><Button>View in Home Feed</Button></Link>
              <Link href="/create"><Button variant="secondary">Back to Studio</Button></Link>
            </div>
          </div>
        ) : (
          <>
            <Button className="w-full" onClick={handlePublishNow}>
              Publish Now to VYBE Feed
            </Button>
            <div className="space-y-2 border-t border-white/10 pt-4">
              <label className="block text-xs font-semibold text-zinc-300">Or Schedule (Simulated)</label>
              <div className="flex gap-2">
                <input
                  type="datetime-local"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="h-9 flex-1 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
                />
                <Button size="sm" variant="secondary" disabled={!scheduleDate} onClick={handleSchedule}>
                  Schedule
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </CreateShell>
  );
}
