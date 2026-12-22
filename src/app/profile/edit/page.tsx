'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function EditProfilePage() {
  const router = useRouter();
  const { user, signupDemo } = useAuthStore();
  const { website, location, title, avatarUrl, coverUrl, visibility, updateProfile } =
    useProfileStore();

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [username, setUsername] = useState(user?.username ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [nextWebsite, setNextWebsite] = useState(website);
  const [nextLocation, setNextLocation] = useState(location);
  const [nextTitle, setNextTitle] = useState(title);
  const [nextAvatar, setNextAvatar] = useState(avatarUrl);
  const [nextCover, setNextCover] = useState(coverUrl);
  const [nextVis, setNextVis] = useState<'public' | 'followers'>(visibility);
  const [error, setError] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    signupDemo({
      fullName: fullName.trim() || 'VYBE Creator',
      username: username.trim(),
      email: user?.email ?? 'creator@vybe.demo',
    });
    updateProfile({
      website: nextWebsite,
      location: nextLocation,
      title: nextTitle,
      avatarUrl: nextAvatar,
      coverUrl: nextCover,
      visibility: nextVis,
    });
    router.push('/profile');
  };

  return (
    <ProfileShell title="Edit Profile">
      <Card className="mx-auto max-w-2xl space-y-5 p-6">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Display Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Bio ({bio.length}/160)</label>
            <textarea
              rows={3}
              maxLength={160}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-sm text-zinc-100"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Professional Title" value={nextTitle} onChange={(e) => setNextTitle(e.target.value)} />
            <Input label="Location" value={nextLocation} onChange={(e) => setNextLocation(e.target.value)} />
          </div>

          <Input label="Website" value={nextWebsite} onChange={(e) => setNextWebsite(e.target.value)} />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setNextAvatar(URL.createObjectURL(f));
                }}
                className="text-xs text-zinc-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">Cover Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setNextCover(URL.createObjectURL(f));
                }}
                className="text-xs text-zinc-400"
              />
            </div>
          </div>

          <select
            value={nextVis}
            onChange={(e) => setNextVis(e.target.value as 'public' | 'followers')}
            className="h-10 w-full rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
          >
            <option value="public">Profile Visibility: Public</option>
            <option value="followers">Profile Visibility: Followers Only</option>
          </select>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => router.push('/profile')}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Card>
    </ProfileShell>
  );
}
