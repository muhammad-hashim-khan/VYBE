'use client';

import React from 'react';

export interface TabItem {
  id: string;
  label: string;
}

export function Tabs({
  items,
  activeId,
  onChange,
}: {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="inline-flex rounded-xl border border-white/10 bg-[#0B0C10] p-1">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              active ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <span>/</span>}
          <span className={idx === items.length - 1 ? 'text-zinc-100 font-medium' : ''}>
            {item.label}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}
