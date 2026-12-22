'use client';

import React from 'react';
import { EXPLORE_CATEGORIES } from '@/types/explore';
import { useExploreStore } from '@/stores/useExploreStore';

export function CategorySelector() {
  const { selectedCategory, setSelectedCategory } = useExploreStore();

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
      {EXPLORE_CATEGORIES.map((category) => {
        const active = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              active
                ? 'bg-violet-600 text-white'
                : 'border border-white/10 bg-[#0B0C10] text-zinc-400 hover:border-white/20 hover:text-zinc-100'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
