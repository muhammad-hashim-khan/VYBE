import React from 'react';
import { cn } from '@/utils/cn';

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-[#0B0C10] p-6 shadow-lg',
        className,
      )}
    >
      {children}
    </div>
  );
}
