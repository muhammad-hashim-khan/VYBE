'use client';

import { MainAppShell } from '@/components/layout/MainAppShell';
import { Card } from '@/components/ui';

export function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <MainAppShell>
      <Card className="space-y-2 py-10 text-center">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mx-auto max-w-md text-sm text-zinc-400">{description}</p>
      </Card>
    </MainAppShell>
  );
}
