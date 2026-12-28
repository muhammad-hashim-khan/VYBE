'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Shield, UserPlus, Users } from 'lucide-react';
import { useStoryForgeStore } from '@/stores/useStoryForgeStore';
import { ROLE_BADGE_CLASSES, ROLE_DESCRIPTIONS, ROLE_PERMISSIONS } from '@/lib/storyforge/permissions';
import type { ContributorRole } from '@/types/storyforge';

const ROLES: ContributorRole[] = ['Owner', 'Editor', 'Contributor', 'Reviewer', 'Viewer'];

export default function ProjectContributorsPage() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const { projects } = useStoryForgeStore();
  const project = projects.find((p) => p.id === projectId);

  const [roleOverrides, setRoleOverrides] = useState<Record<string, ContributorRole>>({});
  const [notice, setNotice] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050508] text-sm text-zinc-400">
        Project not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/storyforge/project/${projectId}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Project
          </Link>
          <Link
            href={`/storyforge/project/${projectId}/invite`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
          >
            <UserPlus className="h-3.5 w-3.5" /> Invite People
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-xl font-bold text-white">
              <Users className="h-5 w-5 text-violet-400" /> Contributors & Role Governance
            </h1>
            <p className="text-xs text-zinc-400">{project.title} · {project.contributors.length} members</p>
          </div>
          {notice && (
            <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300">
              {notice}
            </span>
          )}
        </div>

        {/* Members List */}
        <section className="space-y-3">
          {project.contributors.map((member) => {
            const currentRole = roleOverrides[member.id] ?? member.role;
            return (
              <div
                key={member.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600/25 text-xs font-bold text-violet-200">
                    {member.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white">{member.name}</p>
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${ROLE_BADGE_CLASSES[currentRole]}`}>
                        {currentRole}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">@{member.username} · {member.submittedClipsCount} submissions · Consent: {member.consentStatus}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={currentRole}
                    disabled={currentRole === 'Owner'}
                    onChange={(e) => {
                      const nextRole = e.target.value as ContributorRole;
                      setRoleOverrides((prev) => ({ ...prev, [member.id]: nextRole }));
                      setNotice(`Updated ${member.name}'s role to ${nextRole}`);
                    }}
                    className="rounded-xl border border-white/10 bg-[#050508] px-3 py-1.5 text-xs text-zinc-200 disabled:opacity-50"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </section>

        {/* Visual Permission Matrix */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#0B0C12] p-6">
          <h2 className="flex items-center gap-2 text-sm font-bold text-white">
            <Shield className="h-4 w-4 text-violet-400" /> Role-Based Access Control Matrix
          </h2>
          <p className="mt-1 text-xs text-zinc-400">StoryForge enforces consent and editing boundaries across all 5 roles.</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] text-zinc-400">
                  <th className="py-2.5 pr-4">Capability</th>
                  {ROLES.map((r) => (
                    <th key={r} className="px-3 py-2.5 text-center">{r}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {(
                  [
                    ['accessEditor', 'Access Multi-track Editor'],
                    ['uploadMedia', 'Upload Own Media'],
                    ['editOthersMedia', 'Edit Other Contributors’ Clips'],
                    ['reviewMedia', 'Review & Moderate Submissions'],
                    ['manageConsent', 'Manage Project Consent'],
                    ['publishProject', 'Publish Final Story'],
                  ] as const
                ).map(([key, label]) => (
                  <tr key={key}>
                    <td className="py-2.5 pr-4 text-zinc-200">{label}</td>
                    {ROLES.map((r) => (
                      <td key={r} className="px-3 py-2.5 text-center">
                        {ROLE_PERMISSIONS[r][key] ? (
                          <span className="text-emerald-400">✓</span>
                        ) : (
                          <span className="text-zinc-600">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {ROLES.map((r) => (
              <div key={r} className="rounded-xl border border-white/[0.06] bg-[#050508] p-3">
                <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${ROLE_BADGE_CLASSES[r]}`}>{r}</span>
                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">{ROLE_DESCRIPTIONS[r]}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
