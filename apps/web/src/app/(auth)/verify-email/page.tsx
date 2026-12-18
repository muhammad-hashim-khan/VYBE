'use client';

import Link from 'next/link';
import { MailCheck } from 'lucide-react';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { Button } from '@/components/ui';

export default function VerifyEmailPage() {
  return (
    <AuthShell
      title="Check your email"
      subtitle="We prepared a simulated verification link for your email address."
    >
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-400">
          <MailCheck className="h-7 w-7" />
        </div>
        <p className="text-sm text-zinc-400">
          In production, Supabase Auth will send a confirmation link to activate your account.
        </p>
        <Link href="/account-created" className="w-full">
          <Button className="w-full">Continue (Simulated Verification)</Button>
        </Link>
        <Link href="/login" className="text-xs text-zinc-400 hover:text-zinc-200">
          Back to Sign In
        </Link>
      </div>
    </AuthShell>
  );
}
