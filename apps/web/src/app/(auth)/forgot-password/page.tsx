'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { forgotPasswordSchema } from '@vybe/validation';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { authService } from '@/features/authentication/services/webAuthClient';
import { Button, Input } from '@/components/ui';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);
    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.flatten().fieldErrors.email?.[0]);
      return;
    }

    setLoading(true);
    const res = await authService.requestPasswordReset(parsed.data.email);
    setLoading(false);
    setSentMessage(res.message);
  };

  return (
    <AuthShell title="Forgot password?" subtitle="Enter your email to receive a reset link.">
      {sentMessage ? (
        <div className="space-y-4">
          <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300">
            {sentMessage}
          </p>
          <Link href="/reset-password" className="block w-full">
            <Button className="w-full">Proceed to Reset Password</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />
          <Button type="submit" loading={loading} className="w-full">
            Send Reset Link
          </Button>
          <Link href="/login" className="block text-center text-xs text-zinc-400 hover:text-zinc-200">
            Back to Sign In
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
