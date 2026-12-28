'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Pause, Play, Plus, Send, Volume2, VolumeX, X } from 'lucide-react';
import { useFeedStore } from '@/stores/useFeedStore';

const STORY_SLIDES: Record<string, { caption: string; bg: string; time: string; audio?: string }[]> = {
  default: [
    {
      caption: 'Behind the scenes from today’s creative session ✨',
      bg: 'linear-gradient(155deg, #1b1035 0%, #090914 60%, #0b1930 100%)',
      time: '2h ago',
      audio: 'Midnight Glass — VYBE Soundscapes',
    },
    {
      caption: 'Consent-first storytelling & mindful pacing.',
      bg: 'linear-gradient(160deg, #0d1b2a 0%, #090910 55%, #1d1035 100%)',
      time: '1h ago',
    },
  ],
};

const QUICK_REACTIONS = ['❤️', '🔥', '😂', '😮', '👏', '✨'];

export function StoriesStrip() {
  const router = useRouter();
  const stories = useFeedStore((s) => s.stories);
  const viewableStories = stories.filter((s) => !s.isSelf);

  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [viewedIds, setViewedIds] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);

  const activeStory = activeStoryIndex !== null ? viewableStories[activeStoryIndex] : null;
  const slides = STORY_SLIDES.default!;
  const activeSlide = slides[slideIndex] ?? slides[0]!;

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const closeViewer = useCallback(() => {
    setActiveStoryIndex(null);
    setSlideIndex(0);
    setProgress(0);
    setIsPaused(false);
  }, []);

  const goNext = useCallback(() => {
    if (activeStoryIndex === null) return;
    if (slideIndex < slides.length - 1) {
      setSlideIndex((s) => s + 1);
      setProgress(0);
    } else if (activeStoryIndex < viewableStories.length - 1) {
      const nextIdx = activeStoryIndex + 1;
      const nextStory = viewableStories[nextIdx];
      if (nextStory) setViewedIds((v) => ({ ...v, [nextStory.id]: true }));
      setActiveStoryIndex(nextIdx);
      setSlideIndex(0);
      setProgress(0);
    } else {
      closeViewer();
    }
  }, [activeStoryIndex, slideIndex, slides.length, viewableStories, closeViewer]);

  const goPrev = useCallback(() => {
    if (activeStoryIndex === null) return;
    if (slideIndex > 0) {
      setSlideIndex((s) => s - 1);
      setProgress(0);
    } else if (activeStoryIndex > 0) {
      setActiveStoryIndex(activeStoryIndex - 1);
      setSlideIndex(0);
      setProgress(0);
    }
  }, [activeStoryIndex, slideIndex]);

  // Auto-progress timer
  useEffect(() => {
    if (activeStoryIndex === null || isPaused) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goNext();
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [activeStoryIndex, isPaused, goNext]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (activeStoryIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') closeViewer();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStoryIndex, closeViewer, goNext, goPrev]);

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {stories.map((story) => {
          const initials = story.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();
          const isViewed = viewedIds[story.id];

          return (
            <button
              key={story.id}
              type="button"
              onClick={() => {
                if (story.isSelf) {
                  router.push('/create/story');
                  return;
                }
                const idx = viewableStories.findIndex((s) => s.id === story.id);
                if (idx !== -1) {
                  setViewedIds((v) => ({ ...v, [story.id]: true }));
                  setActiveStoryIndex(idx);
                  setSlideIndex(0);
                  setProgress(0);
                }
              }}
              className="flex w-20 shrink-0 flex-col items-center gap-2 text-left transition-transform hover:scale-105"
            >
              <div
                className={`relative rounded-full p-0.5 ${
                  story.isSelf
                    ? 'bg-white/15'
                    : isViewed
                    ? 'bg-white/20'
                    : 'bg-gradient-to-tr from-violet-600 to-indigo-500 shadow-[0_0_12px_rgba(139,92,246,0.45)]'
                }`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B0C10] text-sm font-semibold text-zinc-200 ring-2 ring-[#050508]">
                  {initials}
                </div>
                {story.isSelf && (
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white ring-2 ring-[#050508]">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
              <span className="w-full truncate text-center text-[11px] text-zinc-300">
                {story.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Immersive Full-Screen 9:16 Story Viewer */}
      {activeStory && (
        <div
          onClick={closeViewer}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-0 backdrop-blur-2xl sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: activeSlide.bg }}
            className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-white/10 shadow-[0_32px_100px_rgba(0,0,0,0.95)] sm:h-[88vh] sm:max-h-[760px] sm:w-auto sm:aspect-[9/16] sm:rounded-3xl"
          >
            {/* Top Progress + Header */}
            <div className="relative z-20 space-y-3 bg-gradient-to-b from-black/70 to-transparent p-4">
              <div className="flex gap-1.5">
                {slides.map((_, idx) => (
                  <div key={idx} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                    <div
                      className="h-full bg-white transition-all duration-100"
                      style={{
                        width: idx < slideIndex ? '100%' : idx === slideIndex ? `${progress}%` : '0%',
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600/40 text-xs font-bold text-white ring-1 ring-white/20">
                    {activeStory.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{activeStory.name}</p>
                    <p className="text-[10px] text-zinc-300">{activeSlide.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    className="rounded-full bg-black/45 p-1.5 text-white hover:bg-black/70"
                    aria-label={isPaused ? 'Play' : 'Pause'}
                  >
                    {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    className="rounded-full bg-black/45 p-1.5 text-white hover:bg-black/70"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={closeViewer}
                    className="rounded-full bg-black/45 p-1.5 text-white hover:bg-black/70"
                    aria-label="Close story viewer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tap Left / Right Navigation */}
            <div className="absolute inset-0 z-10 flex">
              <div className="h-full w-1/3 cursor-pointer" onClick={goPrev} />
              <div className="h-full w-2/3 cursor-pointer" onClick={goNext} />
            </div>

            {/* Center Caption */}
            <div className="relative z-10 pointer-events-none px-6 text-center">
              <p className="text-base font-semibold text-white drop-shadow-lg">{activeSlide.caption}</p>
              {activeSlide.audio && (
                <p className="mt-2 text-xs text-violet-300">♪ {activeSlide.audio}</p>
              )}
            </div>

            {/* Bottom Reply & Quick Reactions */}
            <div className="relative z-20 space-y-2.5 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between px-1">
                {QUICK_REACTIONS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => notify(`Sent ${emoji} to ${activeStory.name}`)}
                    className="text-lg transition-transform hover:scale-125"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!replyText.trim()) return;
                  notify(`Reply sent to ${activeStory.name}`);
                  setReplyText('');
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${activeStory.name}...`}
                  className="flex-1 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs text-white placeholder:text-zinc-400 focus:border-violet-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-violet-600 p-2 text-white hover:bg-violet-500"
                  aria-label="Send reply"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>

          {toast && (
            <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-white/15 bg-[#10101a]/95 px-4 py-2 text-xs font-medium text-white shadow-2xl">
              {toast}
            </div>
          )}
        </div>
      )}
    </>
  );
}
