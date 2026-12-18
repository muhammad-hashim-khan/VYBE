'use client';

import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { Button } from '@/components/ui';

export default function AuthErrorPage() {
  return (
    <AuthShell
      title="Authentication Error"
      subtitle="We could not complete your authentication request."
    >
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <p className="text-sm text-zinc-400">
          The session may have expired or the provider is not configured in this environment.
        </p>
        <Link href="/login" className="w-full">
          <Button className="w-full">Return to Sign In</Button>
        </Link>
      </div>
    </AuthShell>
  );
}
