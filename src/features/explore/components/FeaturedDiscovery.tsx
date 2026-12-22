'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { DISCOVERY_ITEMS } from '@/features/explore/data/exploreMockData';
import { Card } from '@/components/ui/Card';

export function FeaturedDiscovery() {
  const featured = DISCOVERY_ITEMS.filter((item) => item.isFeatured);

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
        <Sparkles className="h-4 w-4 text-violet-400" />
        <span>Featured Discovery</span>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {featured.map((item) => (
          <motion.div key={item.id} whileHover={{ y: -2 }} transition={{ duration: 0.15 }}>
            <Card className="flex h-full flex-col justify-between space-y-3 border-white/10 bg-gradient-to-br from-[#14161F] to-[#0B0C10] p-4">
              <div className="space-y-2">
                <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                  {item.contentType}
                </span>
                <h3 className="text-sm font-semibold text-zinc-100">{item.title}</h3>
                <p className="text-xs leading-relaxed text-zinc-400">{item.summary}</p>
              </div>
              <p className="text-[11px] text-zinc-500">
                By {item.authorName} (@{item.authorHandle})
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
