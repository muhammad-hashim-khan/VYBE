'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function StoryForgeApprovalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { projects, clips, updateProjectStatus } = useStoryForgeStore();

  const project = projects.find((p) => p.id === id);
  const approvedClips = clips.filter(
    (c) => c.projectId === id && c.consentStatus === 'Approved' && c.moderationStatus === 'Approved',
  );

  const handlePublish = () => {
    updateProjectStatus(id, 'Published', 100);
    router.push('/storyforge');
  };

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href={`/storyforge/project/${id}`} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
        </Link>

        <h1 className="text-2xl font-bold">Final Video Preview &amp; Approval</h1>

        <Card className="space-y-4 p-6">
          <div className="flex aspect-video items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-950/50 via-[#14161F] to-blue-950/40 text-sm text-zinc-300">
            Combined Collaborative Preview — {project?.title} ({approvedClips.length} clips)
          </div>

          <div className="space-y-2 text-xs text-zinc-300">
            <p className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              All {approvedClips.length} included clips have verified consent &amp; moderation approval.
            </p>
            <p className="text-zinc-400">
              Credits: {approvedClips.map((c) => c.contributorName).join(', ') || 'None yet'}
            </p>
          </div>

          <div className="flex justify-end gap-2">
            <Link href={`/storyforge/project/${id}/processing`}>
              <Button variant="secondary">Return to Editing</Button>
            </Link>
            <Button disabled={approvedClips.length === 0} onClick={handlePublish}>
              Approve &amp; Publish to VYBE
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
