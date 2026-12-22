'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function StoryForgeConsentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { clips, submitConsent, withdrawConsent } = useStoryForgeStore();
  const projectClips = clips.filter((c) => c.projectId === id);

  const [c1, setC1] = useState(false);
  const [c2, setC2] = useState(false);
  const [c3, setC3] = useState(false);

  const allChecked = c1 && c2 && c3;

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href={`/storyforge/project/${id}`} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
        </Link>

        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-6 w-6 text-violet-400" />
          <h1 className="text-2xl font-bold">Consent &amp; Permissions</h1>
        </div>

        <Card className="space-y-3 border-violet-500/20 bg-violet-950/10 p-5 text-xs text-zinc-300">
          <p className="font-semibold text-violet-300">Explicit Creator Consent (Frontend Simulation)</p>
          <label className="flex items-start gap-2.5">
            <input type="checkbox" checked={c1} onChange={(e) => setC1(e.target.checked)} className="mt-0.5 accent-violet-600" />
            <span>I grant permission to use my submitted clip in this collaborative project.</span>
          </label>
          <label className="flex items-start gap-2.5">
            <input type="checkbox" checked={c2} onChange={(e) => setC2(e.target.checked)} className="mt-0.5 accent-violet-600" />
            <span>I grant permission to edit, trim, and merge the clip into the final video.</span>
          </label>
          <label className="flex items-start gap-2.5">
            <input type="checkbox" checked={c3} onChange={(e) => setC3(e.target.checked)} className="mt-0.5 accent-violet-600" />
            <span>I agree to the project&apos;s publication and attribution terms.</span>
          </label>
        </Card>

        <div className="space-y-3">
          {projectClips.map((clip) => (
            <Card key={clip.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-semibold">{clip.title}</p>
                <p className="text-xs text-zinc-400">
                  {clip.contributorName} • Consent: <span className="text-violet-300">{clip.consentStatus}</span>
                </p>
              </div>
              <div className="flex gap-2">
                {clip.consentStatus !== 'Approved' ? (
                  <Button size="sm" disabled={!allChecked} onClick={() => submitConsent(clip.id)}>
                    Confirm Consent
                  </Button>
                ) : (
                  <Button size="sm" variant="secondary" onClick={() => withdrawConsent(clip.id)}>
                    Withdraw Consent
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
