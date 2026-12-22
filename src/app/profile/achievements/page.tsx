'use client';

import React from 'react';
import { Award } from 'lucide-react';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Card } from '@/components/ui/Card';

export default function ProfileAchievementsPage() {
  const achievements = useProfileStore((s) => s.achievements);

  return (
    <ProfileShell title="Profile Achievements">
      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((ach) => (
          <Card key={ach.id} className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Award className={`h-5 w-5 ${ach.unlocked ? 'text-violet-400' : 'text-zinc-600'}`} />
                <h2 className="text-sm font-semibold">{ach.title}</h2>
              </div>
              <span className="text-[11px] text-zinc-400">
                {ach.unlocked ? `Unlocked ${ach.unlockedAt}` : `${ach.progress}%`}
              </span>
            </div>
            <p className="text-xs text-zinc-400">{ach.description}</p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-violet-500" style={{ width: `${ach.progress}%` }} />
            </div>
          </Card>
        ))}
      </div>
    </ProfileShell>
  );
}
