'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { Button } from '@/components/ui';

export default function PasswordChangedPage() {
  return (
    <AuthShell title="Password updated" subtitle="Your password has been changed (simulated).">
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="text-sm text-zinc-400">
          You can now sign in with your new password.
        </p>
        <Link href="/login" className="w-full">
          <Button className="w-full">Back to Sign In</Button>
        </Link>
      </div>
    </AuthShell>
  );
}
