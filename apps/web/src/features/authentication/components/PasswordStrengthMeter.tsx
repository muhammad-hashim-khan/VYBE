'use client';

import React from 'react';
import { getPasswordStrength } from '@vybe/validation';

export function PasswordStrengthMeter({ password }: { password: string }) {
  if (!password) return null;
  const { score, label } = getPasswordStrength(password);

  const barColors = [
    'bg-red-500',
    'bg-red-500',
    'bg-amber-500',
    'bg-blue-500',
    'bg-emerald-500',
  ];

  return (
    <div className="space-y-1">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              score >= step ? barColors[score] : 'bg-white/10'
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-zinc-400">
        Strength: <span className="font-medium text-zinc-200">{label}</span>
      </p>
    </div>
  );
}
