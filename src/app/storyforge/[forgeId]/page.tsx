'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Crown,
  Film,
  FolderKanban,
  Globe,
  Images,
  Lock,
  LogOut,
  MessageSquare,
  Music,
  Shield,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { useStoryForgeStore } from '@/store/storyforgeStore';
import type { ForgeMediaItem, ForgeTabKey } from '@/types/forge';
import { MediaLibraryTab } from '@/features/storyforge/components/MediaLibraryTab';
import { PhotoEditor } from '@/features/storyforge/components/PhotoEditor';
import { VideoEditor } from '@/features/storyforge/components/VideoEditor';
import { AudioLibraryTab } from '@/features/storyforge/components/AudioLibraryTab';
import { ProjectsTab } from '@/features/storyforge/components/ProjectsTab';
import { MembersInvitesTab } from '@/features/storyforge/components/MembersInvitesTab';
import { GroupChatTab } from '@/features/storyforge/components/GroupChatTab';
import { LeaveForgeModal } from '@/features/storyforge/components/LeaveForgeModal';

const WORKSPACE_TABS: { key: ForgeTabKey; label: string; icon: React.FC<{ className?: string }> }[] = [
  { key: 'media', label: 'Media Library', icon: Images },
  { key: 'photo-editor', label: 'Photo Editor', icon: SlidersHorizontal },
  { key: 'video-editor', label: 'Video Editor', icon: Film },
  { key: 'audio', label: 'Music & Audio', icon: Music },
  { key: 'projects', label: 'Projects', icon: FolderKanban },
  { key: 'members', label: 'Members & Invites', icon: Users },
  { key: 'chat', label: 'Group Chat', icon: MessageSquare },
];

export default function ForgeWorkspacePage() {
  const params = useParams<{ forgeId: string }>();
  const router = useRouter();
  const { forges, media, joinPublicForge, leaveForge, toast, clearToast } =
    useStoryForgeStore();

  const [activeTab, setActiveTab] = useState<ForgeTabKey>('media');
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [editorPhoto, setEditorPhoto] = useState<{ url: string | null; title: string }>({
    url: null,
    title: 'Neon Horizon Sample',
  });
  const [selectedAudioId, setSelectedAudioId] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 2800);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  const forge = forges.find((f) => f.id === params.forgeId);

  if (!forge) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0c] px-4 text-center text-zinc-100">
        <h1 className="text-xl font-bold">Forge not found</h1>
        <p className="mt-1 text-xs text-zinc-400">
          This Forge may have been removed or the link is invalid.
        </p>
        <Link
          href="/storyforge"
          className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white hover:bg-purple-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to StoryForge
        </Link>
      </div>
    );
  }

  const isPrivateRevoked = forge.visibility === 'Private' && !forge.isJoinedByMe;
  const assetCount = media.filter((m) => m.forgeId === forge.id).length;

  const handleEditPhoto = (item: ForgeMediaItem) => {
    setEditorPhoto({ url: item.objectUrl ?? null, title: item.title });
    setActiveTab('photo-editor');
  };

  const handleAttachAudio = (trackId: string) => {
    setSelectedAudioId(trackId);
    setActiveTab('video-editor');
  };

  const handleConfirmLeave = () => {
    leaveForge(forge.id);
    if (forge.visibility === 'Private') {
      router.push('/storyforge');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-6">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/storyforge"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to StoryForge Hub
          </Link>

          <span className="text-[11px] text-zinc-500">
            {forge.category} • {forge.visibility} Forge
          </span>
        </div>

        {/* Forge Header Banner */}
        <section
          className={`overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${forge.coverGradient}`}
        >
          <div className="flex flex-wrap items-end justify-between gap-4 bg-black/35 p-6 backdrop-blur-sm">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                  {forge.visibility === 'Public' ? (
                    <Globe className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Lock className="h-3 w-3 text-amber-400" />
                  )}
                  {forge.visibility}
                </span>
                <span className="rounded-full border border-[#9333ea]/40 bg-[#9333ea]/20 px-2.5 py-0.5 text-[11px] font-semibold text-purple-200">
                  {forge.category}
                </span>
                {forge.myRole && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    {forge.myRole === 'Host' && <Crown className="h-3 w-3 text-amber-300" />}
                    {forge.myRole === 'Administrator' && <Shield className="h-3 w-3 text-purple-300" />}
                    {forge.myRole}
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                {forge.name}
              </h1>
              <p className="text-xs leading-relaxed text-zinc-300 md:text-sm">
                {forge.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-zinc-300">
                <span>
                  <strong className="text-white">{forge.totalMemberCount}</strong> Active Members
                </span>
                <span>•</span>
                <span>
                  <strong className="text-white">{assetCount}</strong> Media Assets
                </span>
                <span>•</span>
                <span>Host: @{forge.hostHandle}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {forge.isJoinedByMe ? (
                <button
                  type="button"
                  onClick={() => setLeaveOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/15 px-3.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/25"
                >
                  <LogOut className="h-3.5 w-3.5" /> Leave Forge
                </button>
              ) : forge.visibility === 'Public' ? (
                <button
                  type="button"
                  onClick={() => joinPublicForge(forge.id)}
                  className="inline-flex h-9 items-center rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white hover:bg-purple-500"
                >
                  Join Forge
                </button>
              ) : null}
            </div>
          </div>
        </section>

        {/* Private Access Revoked Gate */}
        {isPrivateRevoked ? (
          <div className="rounded-2xl border border-amber-500/25 bg-[#111116] px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-300">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-zinc-100">Private Forge Access Restricted</h2>
            <p className="mx-auto mt-1 max-w-md text-xs text-zinc-400">
              You are not currently an active member of this Private Forge. Access to private media,
              projects, and chat requires an active invitation.
            </p>
            <Link
              href="/storyforge"
              className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white hover:bg-purple-500"
            >
              Return to StoryForge Hub
            </Link>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <nav className="flex gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-[#111116] p-1.5">
              {WORKSPACE_TABS.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#9333ea] text-white shadow-md shadow-purple-900/30'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </nav>

            {/* Active Tab Panel */}
            <section>
              {activeTab === 'media' && (
                <MediaLibraryTab
                  forge={forge}
                  onEditPhoto={handleEditPhoto}
                  onOpenVideo={() => setActiveTab('video-editor')}
                />
              )}
              {activeTab === 'photo-editor' && (
                <PhotoEditor
                  forgeId={forge.id}
                  initialImageUrl={editorPhoto.url}
                  initialTitle={editorPhoto.title}
                />
              )}
              {activeTab === 'video-editor' && (
                <VideoEditor forgeId={forge.id} selectedAudioId={selectedAudioId} />
              )}
              {activeTab === 'audio' && (
                <AudioLibraryTab forgeId={forge.id} onAttachToVideo={handleAttachAudio} />
              )}
              {activeTab === 'projects' && <ProjectsTab forgeId={forge.id} />}
              {activeTab === 'members' && <MembersInvitesTab forge={forge} />}
              {activeTab === 'chat' && <GroupChatTab forge={forge} />}
            </section>
          </>
        )}
      </div>

      <LeaveForgeModal
        forge={forge}
        open={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        onConfirm={handleConfirmLeave}
      />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-[#9333ea]/40 bg-[#111116] px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
