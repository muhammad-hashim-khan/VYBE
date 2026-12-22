'use client';

import React, { useState } from 'react';
import { Calendar, FolderKanban, MessageSquare, Plus, Send } from 'lucide-react';
import { useStoryForgeStore } from '@/store/storyforgeStore';
import type { ForgeProjectStatus } from '@/types/forge';

const STATUSES: ForgeProjectStatus[] = ['Planning', 'In Progress', 'In Review', 'Completed'];

export function ProjectsTab({ forgeId }: { forgeId: string }) {
  const { projects, createProject, updateProjectStatus, addProjectComment } =
    useStoryForgeStore();

  const forgeProjects = projects.filter((p) => p.forgeId === forgeId);

  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('2027-01-20');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createProject({
      forgeId,
      title,
      description: description.trim() || 'Collaborative Forge milestone.',
      dueDate,
    });
    setTitle('');
    setDescription('');
    setCreating(false);
  };

  const handleComment = (projectId: string) => {
    const text = commentDrafts[projectId] ?? '';
    if (!text.trim()) return;
    addProjectComment(projectId, text);
    setCommentDrafts((prev) => ({ ...prev, [projectId]: '' }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Collaborative Projects</h3>
          <p className="text-xs text-zinc-400">
            Track versions, review milestones, and discuss cuts together.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating((c) => !c)}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#9333ea] px-3.5 text-xs font-semibold text-white hover:bg-purple-500"
        >
          <Plus className="h-3.5 w-3.5" /> New Project
        </button>
      </div>

      {creating && (
        <form
          onSubmit={handleCreate}
          className="space-y-3 rounded-2xl border border-[#9333ea]/35 bg-[#111116] p-4"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Project title..."
            className="h-9 w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
          />
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short brief or goal..."
            className="w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-9 rounded-xl border border-white/10 bg-[#0a0a0c] px-3 text-xs text-zinc-200 focus:border-[#9333ea] focus:outline-none"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="h-9 rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 rounded-xl bg-[#9333ea] px-4 text-xs font-semibold text-white hover:bg-purple-500"
              >
                Create Project
              </button>
            </div>
          </div>
        </form>
      )}

      {forgeProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#111116] py-12 text-center">
          <FolderKanban className="mx-auto h-7 w-7 text-zinc-600" />
          <p className="mt-2 text-xs text-zinc-400">No projects yet. Start your first Forge project above.</p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {forgeProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between space-y-4 rounded-2xl border border-white/10 bg-[#111116] p-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#9333ea]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-purple-200">
                    {project.version}
                  </span>
                  <select
                    value={project.status}
                    onChange={(e) =>
                      updateProjectStatus(project.id, e.target.value as ForgeProjectStatus)
                    }
                    className="h-7 rounded-lg border border-white/10 bg-[#0a0a0c] px-2 text-[11px] font-medium text-zinc-200 focus:border-[#9333ea] focus:outline-none"
                  >
                    {STATUSES.map((st) => (
                      <option key={st} value={st} className="bg-[#111116]">
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <h4 className="text-base font-bold text-zinc-100">{project.title}</h4>
                <p className="text-xs leading-relaxed text-zinc-400">{project.description}</p>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Progress</span>
                    <span className="font-mono">{project.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#9333ea] transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] text-zinc-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> Due {project.dueDate}
                  </span>
                  <span>Lead: {project.leadName}</span>
                </div>
              </div>

              {/* Project Comments */}
              <div className="space-y-2.5 border-t border-white/10 pt-3">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-300">
                  <MessageSquare className="h-3.5 w-3.5 text-purple-400" />
                  Discussion ({project.comments.length})
                </p>

                {project.comments.length > 0 && (
                  <div className="max-h-36 space-y-2 overflow-y-auto pr-1">
                    {project.comments.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl border border-white/5 bg-[#0a0a0c] px-3 py-2 text-xs"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-semibold text-zinc-200">{c.authorName}</span>
                          <span className="text-zinc-500">{c.createdAt}</span>
                        </div>
                        <p className="mt-0.5 text-zinc-400">{c.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentDrafts[project.id] ?? ''}
                    onChange={(e) =>
                      setCommentDrafts((prev) => ({ ...prev, [project.id]: e.target.value }))
                    }
                    onKeyDown={(e) => e.key === 'Enter' && handleComment(project.id)}
                    placeholder="Add a comment..."
                    className="h-8 flex-1 rounded-lg border border-white/10 bg-[#0a0a0c] px-2.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleComment(project.id)}
                    aria-label="Send comment"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#9333ea] text-white hover:bg-purple-500"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
