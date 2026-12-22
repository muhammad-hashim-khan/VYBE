'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Film,
  Folder,
  FolderPlus,
  Heart,
  Image as ImageIcon,
  Music,
  Search,
  SlidersHorizontal,
  Trash2,
  Upload,
} from 'lucide-react';
import { CURRENT_USER, useStoryForgeStore } from '@/store/storyforgeStore';
import type { Forge, ForgeMediaItem, MediaType } from '@/types/forge';

interface MediaLibraryTabProps {
  forge: Forge;
  onEditPhoto: (item: ForgeMediaItem) => void;
  onOpenVideo: () => void;
}

export function MediaLibraryTab({ forge, onEditPhoto, onOpenVideo }: MediaLibraryTabProps) {
  const { media, addMediaItem, deleteMediaItem, toggleLikeMedia, addFolder, notify } =
    useStoryForgeStore();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFolder, setSelectedFolder] = useState('All Assets');
  const [typeFilter, setTypeFilter] = useState<'all' | MediaType>('all');
  const [search, setSearch] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [addingFolder, setAddingFolder] = useState(false);

  const items = useMemo(() => {
    return media.filter((item) => {
      if (item.forgeId !== forge.id) return false;
      if (selectedFolder !== 'All Assets' && item.folder !== selectedFolder) return false;
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !item.title.toLowerCase().includes(q) &&
          !item.contributorName.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [media, forge.id, selectedFolder, typeFilter, search]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    let type: MediaType = 'photo';
    if (file.type.startsWith('video/')) type = 'video';
    else if (file.type.startsWith('audio/')) type = 'audio';

    const targetFolder = selectedFolder === 'All Assets' ? forge.folders[1] ?? 'Raw Uploads' : selectedFolder;
    addMediaItem({
      forgeId: forge.id,
      title: file.name.replace(/\.[^.]+$/, ''),
      type,
      folder: targetFolder,
      contributorId: CURRENT_USER.id,
      contributorName: CURRENT_USER.name,
      contributorHandle: CURRENT_USER.handle,
      sizeLabel: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      accentGradient:
        type === 'photo'
          ? 'from-purple-600/65 via-indigo-900/50 to-black'
          : type === 'video'
            ? 'from-cyan-600/60 via-violet-900/50 to-black'
            : 'from-fuchsia-600/60 via-zinc-900 to-black',
      objectUrl: url,
    });
    e.target.value = '';
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) {
      notify('Enter a folder name.');
      return;
    }
    addFolder(forge.id, newFolderName);
    setNewFolderName('');
    setAddingFolder(false);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets or contributors..."
            className="h-9 w-full rounded-xl border border-white/10 bg-[#111116] pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-white/10 bg-[#111116] p-0.5 text-[11px]">
            {(['all', 'photo', 'video', 'audio'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`rounded-lg px-2.5 py-1.5 font-medium capitalize transition-colors ${
                  typeFilter === t ? 'bg-[#9333ea] text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*,audio/*"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#9333ea] px-3.5 text-xs font-semibold text-white hover:bg-purple-500"
          >
            <Upload className="h-3.5 w-3.5" /> Upload Media
          </button>
        </div>
      </div>

      {/* Folder Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {forge.folders.map((folder) => {
          const active = selectedFolder === folder;
          return (
            <button
              key={folder}
              type="button"
              onClick={() => setSelectedFolder(folder)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#9333ea] bg-[#9333ea]/20 text-purple-200'
                  : 'border-white/10 bg-[#111116] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <Folder className="h-3 w-3" />
              {folder}
            </button>
          );
        })}

        {addingFolder ? (
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
              placeholder="Folder name..."
              className="h-8 w-36 rounded-lg border border-white/10 bg-[#111116] px-2.5 text-xs text-zinc-100 focus:border-[#9333ea] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCreateFolder}
              className="h-8 rounded-lg bg-[#9333ea] px-2.5 text-xs font-semibold text-white"
            >
              Add
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setAddingFolder(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-dashed border-white/15 px-3 py-1.5 text-xs text-zinc-400 hover:border-purple-400/50 hover:text-purple-300"
          >
            <FolderPlus className="h-3.5 w-3.5" /> New Folder
          </button>
        )}
      </div>

      {/* Media Grid */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#111116] px-6 py-14 text-center text-xs text-zinc-400">
          No media assets in this folder yet. Click <span className="text-purple-300">Upload Media</span> to add photos, videos, or audio.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const TypeIcon =
              item.type === 'photo' ? ImageIcon : item.type === 'video' ? Film : Music;
            return (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111116] transition-colors hover:border-[#9333ea]/50"
              >
                {/* Preview */}
                <div
                  className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${item.accentGradient}`}
                >
                  {item.type === 'photo' && item.objectUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.objectUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : item.type === 'video' && item.objectUrl ? (
                    <video
                      src={item.objectUrl}
                      className="h-full w-full object-cover"
                      muted
                    />
                  ) : (
                    <TypeIcon className="h-10 w-10 text-white/60" />
                  )}

                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-200 backdrop-blur-md">
                    <TypeIcon className="h-3 w-3" /> {item.type}
                  </span>

                  <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2 py-0.5 text-[10px] text-zinc-300 backdrop-blur-md">
                    {item.folder}
                  </span>
                </div>

                {/* Metadata */}
                <div className="space-y-3 p-4">
                  <div>
                    <h4 className="truncate text-sm font-semibold text-zinc-100">{item.title}</h4>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      By <span className="text-zinc-200">{item.contributorName}</span>
                      {item.contributorLeft && (
                        <span className="ml-1.5 rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-amber-300">
                          Former Member
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-[10px] text-zinc-500">
                      {item.sizeLabel}
                      {item.dimensions ? ` • ${item.dimensions}` : ''}
                      {item.durationSec ? ` • ${item.durationSec}s` : ''} • {item.createdAt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleLikeMedia(item.id)}
                      className={`inline-flex items-center gap-1 text-xs transition-colors ${
                        item.likedByMe ? 'text-rose-400' : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${item.likedByMe ? 'fill-rose-400' : ''}`} />
                      {item.likes}
                    </button>

                    <div className="flex items-center gap-1.5">
                      {item.type === 'photo' && (
                        <button
                          type="button"
                          onClick={() => onEditPhoto(item)}
                          className="inline-flex h-7 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 text-[11px] font-medium text-purple-200 hover:border-[#9333ea]/50 hover:bg-[#9333ea]/20"
                        >
                          <SlidersHorizontal className="h-3 w-3" /> Edit
                        </button>
                      )}
                      {item.type === 'video' && (
                        <button
                          type="button"
                          onClick={onOpenVideo}
                          className="inline-flex h-7 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 text-[11px] font-medium text-purple-200 hover:border-[#9333ea]/50 hover:bg-[#9333ea]/20"
                        >
                          <Film className="h-3 w-3" /> Timeline
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteMediaItem(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-300"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
