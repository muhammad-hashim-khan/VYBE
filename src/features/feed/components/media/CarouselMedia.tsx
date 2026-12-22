'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaItem } from '@/types/vybe';

export function CarouselMedia({ items }: { items: MediaItem[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return null;

  return (
    <div className="space-y-2.5">
      <div
        className={`relative flex aspect-[4/5] max-h-96 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${
          current.gradient ?? 'from-indigo-900/50 via-[#14161F] to-violet-900/40'
        }`}
      >
        {current.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current.url} alt={current.label} className="h-full w-full object-cover" />
        ) : (
          <span className="px-6 text-center text-xs text-zinc-200">{current.label}</span>
        )}

        <span className="absolute right-3 top-3 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
          Image {index + 1} / {items.length}
        </span>

        {index > 0 && (
          <button
            type="button"
            onClick={() => setIndex((i) => i - 1)}
            aria-label="Previous image"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-1.5 text-white hover:bg-black/85"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        {index < items.length - 1 && (
          <button
            type="button"
            onClick={() => setIndex((i) => i + 1)}
            aria-label="Next image"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-1.5 text-white hover:bg-black/85"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex justify-center gap-1.5">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to image ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-5 bg-violet-500' : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
