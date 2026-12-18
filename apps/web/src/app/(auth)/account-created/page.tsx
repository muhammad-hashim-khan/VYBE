'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { Button } from '@/components/ui';

export default function AccountCreatedPage() {
  return (
    <AuthShell
      title="Account ready"
      subtitle="Your simulated VYBE account has been created."
    >
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-400">
          <Sparkles className="h-7 w-7" />
        </div>
        <p className="text-sm text-zinc-400">
          Note: This is a development-only mock session. No real user record was persisted.
        </p>
        <Link href="/design-system" className="w-full">
          <Button className="w-full">Explore VYBE</Button>
        </Link>
      </div>
    </AuthShell>
  );
}
