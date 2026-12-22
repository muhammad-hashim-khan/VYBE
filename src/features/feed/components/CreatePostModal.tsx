'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { MediaItem, PostContentType } from '@/types/vybe';
import { useAuthStore } from '@/stores/useAuthStore';
import { useFeedStore } from '@/stores/useFeedStore';
import { Button } from '@/components/ui/Button';

const FORMATS: { id: PostContentType; label: string }[] = [
  { id: 'text', label: 'Text' },
  { id: 'image', label: 'Image' },
  { id: 'video', label: 'Video' },
  { id: 'reel', label: 'Reel' },
  { id: 'carousel', label: 'Carousel' },
  { id: 'music', label: 'Music' },
];

export function CreatePostModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const user = useAuthStore((s) => s.user);
  const createPost = useFeedStore((s) => s.createPost);

  const [format, setFormat] = useState<PostContentType>('text');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<'For You' | 'Creative' | 'Wellness'>('For You');
  const [visibility, setVisibility] = useState<'public' | 'followers' | 'circle'>('public');
  const [contentWarning, setContentWarning] = useState('');
  const [localMedia, setLocalMedia] = useState<MediaItem[]>([]);
  const [trackTitle, setTrackTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const oversized = files.find((f) => f.size > 20 * 1024 * 1024);
    if (oversized) {
      setError('File size must be under 20MB for local preview.');
      return;
    }

    const mapped: MediaItem[] = files.map((file, idx) => ({
      id: `local_${Date.now()}_${idx}`,
      type: file.type.startsWith('video/') ? 'video' : 'image',
      url: URL.createObjectURL(file),
      label: file.name,
      aspectRatio: format === 'reel' ? '4/5' : '16/9',
      position: idx + 1,
    }));
    setLocalMedia(mapped);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) {
      setError('Please add a caption or text.');
      return;
    }

    createPost({
      authorName: user?.fullName ?? 'You',
      authorHandle: user?.username ?? 'vybe_user',
      category,
      contentType: format,
      visibility,
      contentWarning: contentWarning.trim() || undefined,
      contextLabel: `Your ${format.toUpperCase()} Post • ${visibility}`,
      text: caption.trim(),
      media: localMedia.length > 0 ? localMedia : undefined,
      audio:
        format === 'music'
          ? {
              title: trackTitle.trim() || 'Untitled Local Track',
              artist: user?.fullName ?? 'You',
              duration: '1:00',
              attribution: 'Local Demo Audio',
            }
          : undefined,
    });

    setCaption('');
    setLocalMedia([]);
    setContentWarning('');
    setTrackTitle('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg space-y-4 rounded-2xl border border-white/10 bg-[#0B0C10] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Create Post</h2>
          <button onClick={onClose} aria-label="Close" className="text-zinc-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handlePublish} className="space-y-4">
          {/* Format Selector */}
          <div className="flex flex-wrap gap-1.5">
            {FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFormat(f.id);
                  setLocalMedia([]);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  format === f.id
                    ? 'bg-violet-600 text-white'
                    : 'border border-white/10 bg-[#050507] text-zinc-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Share something meaningful..."
            className="w-full rounded-xl border border-white/10 bg-[#050507] p-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />

          {(format === 'image' || format === 'video' || format === 'reel' || format === 'carousel') && (
            <div className="space-y-2">
              <input
                type="file"
                multiple={format === 'carousel'}
                accept={format === 'video' || format === 'reel' ? 'video/*' : 'image/*'}
                onChange={handleFileChange}
                className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-lg file:border-0 file:bg-violet-600/20 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-violet-300"
              />
              {localMedia.length > 0 && (
                <p className="text-xs text-emerald-400">
                  {localMedia.length} local file(s) ready for preview.
                </p>
              )}
            </div>
          )}

          {format === 'music' && (
            <input
              type="text"
              value={trackTitle}
              onChange={(e) => setTrackTitle(e.target.value)}
              placeholder="Track title (e.g. Midnight Synth)"
              className="h-10 w-full rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-100"
            />
          )}

          <div className="grid grid-cols-2 gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as 'For You' | 'Creative' | 'Wellness')}
              className="h-9 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
            >
              <option value="For You">Category: For You</option>
              <option value="Creative">Category: Creative</option>
              <option value="Wellness">Category: Wellness</option>
            </select>

            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as 'public' | 'followers' | 'circle')}
              className="h-9 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
            >
              <option value="public">Audience: Public</option>
              <option value="followers">Audience: Followers</option>
              <option value="circle">Audience: Circle</option>
            </select>
          </div>

          <input
            type="text"
            value={contentWarning}
            onChange={(e) => setContentWarning(e.target.value)}
            placeholder="Optional content warning (e.g. Flashing lights)"
            className="h-9 w-full rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-100"
          />

          {error && <p className="text-xs text-red-400">{error}</p>}

          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Publish Locally</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
