'use client';

import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MediaItem } from '@/types/vybe';
import { VybeEnergyIcon } from '@/features/feed/components/VybeReactionButton';

export function ImageMedia({
  item,
  onDoubleLike,
}: {
  item: MediaItem;
  onDoubleLike: () => void;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showPulse, setShowPulse] = useState(false);

  const handleDoubleClick = () => {
    onDoubleLike();
    setShowPulse(true);
    setTimeout(() => setShowPulse(false), 600);
  };

  const aspectClass =
    item.aspectRatio === '4/5'
      ? 'aspect-[4/5] max-h-96'
      : item.aspectRatio === '1/1'
        ? 'aspect-square max-h-80'
        : 'aspect-video';

  return (
    <>
      <div
        onDoubleClick={handleDoubleClick}
        className={`relative w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${
          item.gradient ?? 'from-violet-900/40 via-[#14161F] to-blue-900/30'
        } ${aspectClass} flex items-center justify-center select-none`}
      >
        {item.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.url} alt={item.label} className="h-full w-full object-cover" />
        ) : (
          <span className="px-4 text-center text-xs text-zinc-300">{item.label}</span>
        )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open image viewer"
          className="absolute bottom-2.5 right-2.5 rounded-lg bg-black/60 p-1.5 text-zinc-200 backdrop-blur-md hover:bg-black/80"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>

        <AnimatePresence>
          {showPulse && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.4, opacity: 1 }}
              exit={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute flex h-16 w-16 items-center justify-center rounded-full bg-violet-600/30 text-violet-300 backdrop-blur-sm"
            >
              <VybeEnergyIcon active />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image viewer"
            className="absolute right-5 top-5 rounded-xl bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0B0C10] p-6">
            {item.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.url} alt={item.label} className="max-h-[70vh] rounded-xl object-contain" />
            ) : (
              <div className="flex h-72 w-full items-center justify-center rounded-xl bg-[#14161F] text-sm text-zinc-300">
                {item.label}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
