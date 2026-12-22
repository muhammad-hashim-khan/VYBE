'use client';

import React, { useState } from 'react';
import { Globe, Lock, Plus, Trash2, X } from 'lucide-react';
import { FORGE_COVER_GRADIENTS, useStoryForgeStore } from '@/store/storyforgeStore';
import type { ForgeCategory, ForgeVisibility } from '@/types/forge';

const CATEGORIES: ForgeCategory[] = [
  'Filmmaking',
  'Photography',
  'Music & Audio',
  'Motion Design',
  'Documentary',
  'Mixed Media',
];

interface CreateForgeModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (forgeId: string) => void;
}

export function CreateForgeModal({ open, onClose, onCreated }: CreateForgeModalProps) {
  const createForge = useStoryForgeStore((s) => s.createForge);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ForgeCategory>('Filmmaking');
  const [visibility, setVisibility] = useState<ForgeVisibility>('Public');
  const [coverGradient, setCoverGradient] = useState(FORGE_COVER_GRADIENTS[0]!);
  const [rules, setRules] = useState<string[]>([
    'Credit all contributors when exporting or publishing.',
    'Keep original media untouched in the shared library.',
  ]);
  const [newRule, setNewRule] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleAddRule = () => {
    const clean = newRule.trim();
    if (!clean) return;
    setRules((prev) => [...prev, clean]);
    setNewRule('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError('Forge name must be at least 3 characters.');
      return;
    }
    if (description.trim().length < 10) {
      setError('Add a short description (at least 10 characters).');
      return;
    }
    const id = createForge({
      name,
      description,
      category,
      visibility,
      coverGradient,
      rules,
    });
    setName('');
    setDescription('');
    setError('');
    onClose();
    onCreated?.(id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111116] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-lg font-bold text-zinc-100">Create a New Forge</h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Start a collaborative workspace inside StoryForge. You will be the Host.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Forge Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="e.g., Tokyo Midnight Frames"
              className="h-10 w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none focus:ring-1 focus:ring-[#9333ea]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError('');
              }}
              placeholder="What will your Forge create, edit, and share together?"
              className="w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none focus:ring-1 focus:ring-[#9333ea]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ForgeCategory)}
                className="h-10 w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-3 text-xs text-zinc-100 focus:border-[#9333ea] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="bg-[#111116]">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">Visibility</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Public', 'Private'] as ForgeVisibility[]).map((v) => {
                  const active = visibility === v;
                  const Icon = v === 'Public' ? Globe : Lock;
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVisibility(v)}
                      className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#9333ea] bg-[#9333ea]/20 text-purple-200'
                          : 'border-white/10 bg-[#0a0a0c] text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {v}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Cover Style</label>
            <div className="grid grid-cols-5 gap-2">
              {FORGE_COVER_GRADIENTS.map((grad, idx) => (
                <button
                  key={grad}
                  type="button"
                  onClick={() => setCoverGradient(grad)}
                  aria-label={`Select cover style ${idx + 1}`}
                  className={`h-10 rounded-xl bg-gradient-to-br ${grad} border transition-all ${
                    coverGradient === grad
                      ? 'border-[#9333ea] ring-2 ring-[#9333ea]/50'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Forge Rules</label>
            <div className="space-y-2">
              {rules.map((rule, idx) => (
                <div
                  key={`${rule}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0a0a0c] px-3 py-2 text-xs text-zinc-300"
                >
                  <span>{rule}</span>
                  <button
                    type="button"
                    onClick={() => setRules((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove rule"
                    className="text-zinc-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newRule}
                  onChange={(e) => setNewRule(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddRule();
                    }
                  }}
                  placeholder="Add a rule..."
                  className="h-9 flex-1 rounded-xl border border-white/10 bg-[#0a0a0c] px-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddRule}
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-medium text-zinc-200 hover:bg-white/10"
                >
                  <Plus className="h-3.5 w-3.5" /> Add
                </button>
              </div>
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold text-zinc-300 hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 rounded-xl bg-[#9333ea] px-5 text-xs font-semibold text-white transition-colors hover:bg-purple-500"
            >
              Create Forge
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
