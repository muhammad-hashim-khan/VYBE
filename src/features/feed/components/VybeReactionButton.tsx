'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function VybeEnergyIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="transition-colors"
    >
      <path
        d="M12 2.5L15.8 9.2L22 12L15.8 14.8L12 21.5L8.2 14.8L2 12L8.2 9.2L12 2.5Z"
        stroke={active ? '#A855F7' : 'currentColor'}
        strokeWidth="1.75"
        fill={active ? '#7C3AED' : 'none'}
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.2" fill={active ? '#F5F6FA' : 'currentColor'} />
    </svg>
  );
}

export function VybeReactionButton({
  active,
  count,
  onToggle,
}: {
  active: boolean;
  count: number;
  onToggle: () => void;
}) {
  const [pulseKey, setPulseKey] = useState(0);

  const handleClick = () => {
    if (!active) setPulseKey((k) => k + 1);
    onToggle();
  };

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove VYBE reaction (${count})` : `Send VYBE reaction (${count})`}
      className={`relative inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${
        active
          ? 'bg-violet-500/15 text-violet-300'
          : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
      }`}
    >
      <span className="relative flex items-center justify-center">
        <VybeEnergyIcon active={active} />
        <AnimatePresence>
          {active && pulseKey > 0 && (
            <motion.span
              key={pulseKey}
              initial={{ scale: 0.6, opacity: 0.7 }}
              animate={{ scale: 2.1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute inset-0 rounded-full border border-violet-400"
            />
          )}
        </AnimatePresence>
      </span>
      <span>{count}</span>
    </motion.button>
  );
}
