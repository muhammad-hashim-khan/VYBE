'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Edit3, Globe, MapPin, Settings, Share2, Sparkles } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useFeedStore } from '@/stores/useFeedStore';
import { useFocusStore } from '@/stores/useFocusStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { ProfileShell } from '@/features/profile/components/ProfileShell';
import { PostCard } from '@/features/feed/components/PostCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function MyProfilePage() {
  const user = useAuthStore((s) => s.user);
  const { posts, savedIds, showToast } = useFeedStore();
  const { activeMode, interestsByMode } = useFocusStore();
  const { website, location, title, joinedDate, avatarUrl, coverUrl, followers, following, taggedItems } =
    useProfileStore();
  const sfProjects = useStoryForgeStore((s) => s.projects);

  const [tab, setTab] = useState<'Posts' | 'Reels' | 'Media' | 'Saved' | 'Tagged'>('Posts');

  const displayName = user?.fullName ?? 'VYBE Creator';
  const username = user?.username ?? 'vybe_user';
  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const myPosts = posts.filter((p) => p.authorHandle === username || p.authorName === displayName);
  const savedPosts = posts.filter((p) => savedIds.includes(p.id));
  const reels = posts.filter((p) => p.contentType === 'reel' || p.contentType === 'video');

  return (
    <ProfileShell>
      {/* Profile Header Card */}
      <Card className="overflow-hidden p-0">
        <div
          className="h-36 bg-gradient-to-r from-violet-900/50 via-[#14161F] to-blue-900/40 bg-cover bg-center"
          style={coverUrl ? { backgroundImage: `url(${coverUrl})` } : undefined}
        />
        <div className="space-y-4 p-6">
          <div className="-mt-14 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="h-20 w-20 rounded-2xl border-4 border-[#0B0C10] object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[#0B0C10] bg-violet-600/30 text-xl font-bold text-violet-200">
                  {initials}
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold">{displayName}</h1>
                <p className="text-xs text-zinc-400">
                  @{username} • {title}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link href="/profile/edit">
                <Button size="sm">
                  <Edit3 className="mr-1.5 h-3.5 w-3.5" /> Edit Profile
                </Button>
              </Link>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  showToast('Profile link copied.');
                }}
              >
                <Share2 className="mr-1.5 h-3.5 w-3.5" /> Share
              </Button>
              <Link href="/settings">
                <Button size="sm" variant="ghost">
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <p className="text-sm text-zinc-300">{user?.bio ?? 'Building on VYBE.'}</p>

          <div className="flex flex-wrap gap-4 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Globe className="h-3.5 w-3.5" /> {website}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" /> Joined {joinedDate}
            </span>
          </div>

          <div className="flex flex-wrap gap-6 border-t border-white/10 pt-4 text-xs">
            <Link href="/profile/followers" className="hover:underline">
              <strong className="text-zinc-100">{followers.length}</strong>{' '}
              <span className="text-zinc-400">Followers</span>
            </Link>
            <Link href="/profile/following" className="hover:underline">
              <strong className="text-zinc-100">{following.length}</strong>{' '}
              <span className="text-zinc-400">Following</span>
            </Link>
            <Link href="/profile/mutual" className="text-violet-300 hover:underline">
              Mutual Connections
            </Link>
            <span>
              <strong className="text-zinc-100">{myPosts.length}</strong>{' '}
              <span className="text-zinc-400">Posts</span>
            </span>
            <span>
              <strong className="text-zinc-100">{sfProjects.length}</strong>{' '}
              <span className="text-zinc-400">StoryForge</span>
            </span>
          </div>
        </div>
      </Card>

      {/* Active Focus Mode & Interests */}
      <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2 text-xs">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <span className="text-zinc-400">Active Focus:</span>
          <span className="font-semibold capitalize text-violet-300">{activeMode}</span>
          <span className="text-zinc-500">
            ({(interestsByMode[activeMode] ?? []).slice(0, 3).join(', ')})
          </span>
        </div>
        <Link href="/profile/achievements" className="text-xs font-medium text-violet-400 hover:underline">
          View Achievements
        </Link>
      </Card>

      {/* Content Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['Posts', 'Reels', 'Media', 'Saved', 'Tagged'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-xl px-4 py-1.5 text-xs font-semibold ${
              tab === t ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {tab === 'Posts' &&
          (myPosts.length > 0 ? (
            myPosts.map((p) => <PostCard key={p.id} post={p} />)
          ) : (
            <Card className="py-8 text-center text-xs text-zinc-400">
              No posts published yet. Create one from the Home Feed!
            </Card>
          ))}

        {tab === 'Reels' &&
          reels.map((p) => <PostCard key={p.id} post={p} />)}

        {tab === 'Media' && (
          <div className="grid gap-4 sm:grid-cols-2">
            {posts
              .filter((p) => p.media && p.media.length > 0)
              .map((p) => (
                <Card key={p.id} className="p-4 text-xs">
                  <p className="font-semibold">{p.media?.[0]?.label}</p>
                  <p className="mt-1 text-zinc-400">{p.text}</p>
                </Card>
              ))}
          </div>
        )}

        {tab === 'Saved' &&
          (savedPosts.length > 0 ? (
            savedPosts.map((p) => <PostCard key={p.id} post={p} />)
          ) : (
            <Card className="py-8 text-center text-xs text-zinc-400">
              No saved posts yet.
            </Card>
          ))}

        {tab === 'Tagged' &&
          taggedItems
            .filter((t) => !t.hidden)
            .map((t) => (
              <Card key={t.id} className="p-4 text-xs">
                <p className="font-semibold text-zinc-200">
                  {t.authorName} (@{t.authorHandle})
                </p>
                <p className="mt-1 text-zinc-400">{t.caption}</p>
              </Card>
            ))}
      </div>
    </ProfileShell>
  );
}
