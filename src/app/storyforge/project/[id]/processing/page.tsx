'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowLeft, ArrowUp, Play } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const STAGES = [
  'Validating approved clips',
  'Preparing media',
  'Arranging clip sequence',
  'Combining videos',
  'Generating final preview',
  'Processing completed',
];

export default function StoryForgeProcessingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { projects, clips, reorderClips, setTransitionStyle, updateProjectStatus } =
    useStoryForgeStore();

  const project = projects.find((p) => p.id === id);
  const eligibleClips = clips
    .filter((c) => c.projectId === id && c.consentStatus === 'Approved' && c.moderationStatus === 'Approved')
    .sort((a, b) => a.order - b.order);

  const [stageIndex, setStageIndex] = useState<number>(-1);

  const moveClip = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= eligibleClips.length) return;
    const ids = eligibleClips.map((c) => c.id);
    const temp = ids[idx]!;
    ids[idx] = ids[target]!;
    ids[target] = temp;
    reorderClips(id, ids);
  };

  const startProcessing = () => {
    setStageIndex(0);
    let step = 0;
    const timer = setInterval(() => {
      step++;
      if (step >= STAGES.length) {
        clearInterval(timer);
        updateProjectStatus(id, 'Awaiting Approval', 85);
      } else {
        setStageIndex(step);
      }
    }, 550);
  };

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href={`/storyforge/project/${id}`} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
        </Link>

        <h1 className="text-2xl font-bold">Video Processing Workspace</h1>

        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-zinc-300">
              Approved Clips: <span className="font-bold text-violet-300">{eligibleClips.length}</span>
            </p>
            <select
              value={project?.transitionStyle ?? 'Crossfade'}
              onChange={(e) =>
                setTransitionStyle(id, e.target.value as 'Crossfade' | 'Hard Cut' | 'Violet Pulse')
              }
              className="h-9 rounded-xl border border-white/10 bg-[#050507] px-3 text-xs text-zinc-200"
            >
              <option value="Crossfade">Transition: Crossfade</option>
              <option value="Hard Cut">Transition: Hard Cut</option>
              <option value="Violet Pulse">Transition: Violet Pulse</option>
            </select>
          </div>

          <div className="space-y-2">
            {eligibleClips.map((clip, idx) => (
              <div key={clip.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050507] p-3 text-xs">
                <span>
                  {idx + 1}. <strong>{clip.title}</strong> ({clip.contributorName})
                </span>
                <div className="flex gap-1">
                  <button type="button" onClick={() => moveClip(idx, -1)} className="rounded p-1 hover:bg-white/10">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => moveClip(idx, 1)} className="rounded p-1 hover:bg-white/10">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {stageIndex >= 0 && (
            <div className="space-y-2 rounded-xl border border-violet-500/30 bg-violet-950/20 p-4 text-xs">
              <p className="font-semibold text-violet-300">{STAGES[stageIndex]}</p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-violet-500 transition-all"
                  style={{ width: `${((stageIndex + 1) / STAGES.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <Button disabled={eligibleClips.length === 0} onClick={startProcessing}>
              <Play className="mr-1.5 h-3.5 w-3.5" /> Simulate Processing
            </Button>
            {stageIndex === STAGES.length - 1 && (
              <Button variant="secondary" onClick={() => router.push(`/storyforge/project/${id}/approval`)}>
                Proceed to Final Approval
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
