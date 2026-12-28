'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ImagePlus,
  Type,
  Sparkles,
  Music,
  Globe,
  Users,
  Lock,
  Check,
  X,
  Send,
} from 'lucide-react';

type StoryAudience = 'Everyone' | 'Followers' | 'Close Friends';

const BACKGROUNDS = [
  { id: 'obsidian', label: 'Obsidian Violet', style: 'linear-gradient(135deg, #2e1065 0%, #09090f 55%, #1e1b4b 100%)' },
  { id: 'aurora', label: 'Aurora Cyan', style: 'linear-gradient(135deg, #164e63 0%, #09090f 55%, #312e81 100%)' },
  { id: 'emerald', label: 'Emerald Dusk', style: 'linear-gradient(135deg, #064e3b 0%, #09090f 55%, #1e1b4b 100%)' },
  { id: 'crimson', label: 'Velvet Rose', style: 'linear-gradient(135deg, #4c0519 0%, #09090f 55%, #2e1065 100%)' },
];

export default function AddToStoryPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
  const [caption, setCaption] = useState('');
  const [overlayText, setOverlayText] = useState('');
  const [bgIndex, setBgIndex] = useState(0);
  const [audience, setAudience] = useState<StoryAudience>('Followers');
  const [allowReplies, setAllowReplies] = useState(true);
  const [selectedAudio, setSelectedAudio] = useState<string | null>('Glass Horizon (Open Stem)');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMediaUrl(url);
    setMediaType(file.type.startsWith('video/') ? 'video' : 'image');
  };

  const handlePublish = () => {
    setToast('Story published to your VYBE feed!');
    window.setTimeout(() => {
      router.push('/home');
    }, 900);
  };

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 overflow-x-hidden selection:bg-violet-500/30"
      style={{
        backgroundColor: '#050508',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      {/* Ambient Obsidian Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-44 -left-32 w-[540px] h-[540px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-140px] right-[-80px] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
        />
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-2xl">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => router.push('/home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-bold text-white">Add to Story</span>
          </div>

          <button
            type="button"
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.65)] transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Share Story</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Live 9:16 Story Canvas Preview */}
        <div className="lg:col-span-5 flex justify-center">
          <div
            className="relative w-full max-w-[320px] aspect-[9/16] rounded-3xl border border-white/[0.12] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)] flex flex-col justify-between p-4"
            style={{ background: BACKGROUNDS[bgIndex].style }}
          >
            {mediaUrl && mediaType === 'image' && (
              <img src={mediaUrl} alt="Story preview" className="absolute inset-0 w-full h-full object-cover" />
            )}
            {mediaUrl && mediaType === 'video' && (
              <video src={mediaUrl} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/65 pointer-events-none" />

            {/* Top Story Header */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white border border-white/20">
                  VO
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Vybeofficial</p>
                  <p className="text-[10px] text-zinc-300">Just now</p>
                </div>
              </div>
              {mediaUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setMediaUrl(null);
                    setMediaType(null);
                  }}
                  aria-label="Remove media"
                  className="p-1.5 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Center Overlay Text */}
            {overlayText && (
              <div className="relative z-10 my-auto text-center px-3">
                <span className="inline-block px-4 py-2 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 text-base font-bold text-white">
                  {overlayText}
                </span>
              </div>
            )}

            {/* Bottom Caption & Audio */}
            <div className="relative z-10 space-y-2 mt-auto">
              {selectedAudio && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] text-violet-200">
                  <Music className="w-3 h-3" />
                  <span className="truncate max-w-[200px]">{selectedAudio}</span>
                </div>
              )}
              {caption && <p className="text-xs text-white/95 leading-snug drop-shadow">{caption}</p>}
            </div>
          </div>
        </div>

        {/* Right: Story Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Upload Media */}
          <section className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-4">
            <h2 className="text-sm font-bold text-white">Media &amp; Canvas</h2>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-6 rounded-2xl border border-dashed border-white/[0.15] hover:border-violet-400/50 bg-white/[0.02] hover:bg-violet-500/[0.05] flex flex-col items-center justify-center gap-2 transition-all"
            >
              <ImagePlus className="w-6 h-6 text-violet-400" />
              <span className="text-xs font-semibold text-white">
                {mediaUrl ? 'Replace photo or video' : 'Upload photo or video'}
              </span>
              <span className="text-[11px] text-zinc-400">PNG, JPG, MP4 or WebM</span>
            </button>

            {/* Background Gradient Picker */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-300">Backdrop Theme</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BACKGROUNDS.map((bg, idx) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => setBgIndex(idx)}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      bgIndex === idx
                        ? 'border-violet-400/60 bg-violet-500/15'
                        : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="h-6 rounded-lg mb-1.5" style={{ background: bg.style }} />
                    <p className="text-[11px] font-medium text-zinc-200 truncate">{bg.label}</p>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Text & Caption */}
          <section className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-violet-400" />
              <h2 className="text-sm font-bold text-white">Text &amp; Caption</h2>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">Center Overlay Text</label>
              <input
                type="text"
                value={overlayText}
                onChange={(e) => setOverlayText(e.target.value)}
                placeholder="Add a headline or mood..."
                maxLength={60}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">Story Caption</label>
              <textarea
                rows={2}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a short caption..."
                maxLength={140}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 resize-none"
              />
            </div>
          </section>

          {/* Audience & Replies */}
          <section className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-4">
            <h2 className="text-sm font-bold text-white">Audience &amp; Interactions</h2>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'Everyone', icon: Globe },
                  { id: 'Followers', icon: Users },
                  { id: 'Close Friends', icon: Lock },
                ] as { id: StoryAudience; icon: React.FC<{ className?: string }> }[]
              ).map((opt) => {
                const OptIcon = opt.icon;
                const active = audience === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAudience(opt.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      active
                        ? 'bg-violet-600/20 border-violet-400/50 text-white'
                        : 'bg-white/[0.02] border-white/[0.08] text-zinc-400 hover:text-white'
                    }`}
                  >
                    <OptIcon className="w-3.5 h-3.5" />
                    <span>{opt.id}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
              <div>
                <p className="text-xs font-semibold text-white">Allow Story Replies</p>
                <p className="text-[11px] text-zinc-400">Let viewers send direct replies to this story</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={allowReplies}
                onClick={() => setAllowReplies((v) => !v)}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                  allowReplies ? 'bg-violet-600' : 'bg-white/[0.14]'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    allowReplies ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </section>
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl px-4 py-2.5 text-xs font-medium text-white shadow-2xl flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
