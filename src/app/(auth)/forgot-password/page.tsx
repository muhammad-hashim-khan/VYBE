'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AuthSplitLayout } from '@/features/auth/components/AuthSplitLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setSent(true);
  };

  return (
    <AuthSplitLayout title="Reset password" subtitle="Enter your email to request a reset link.">
      {sent ? (
        <div className="space-y-4">
          <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300">
            Demo confirmation: if an account exists for {email}, a reset link would be sent.
          </p>
          <Link href="/login" className="block">
            <Button className="w-full">Back to Login</Button>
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
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <Button type="submit" className="w-full">
            Request Password Reset
          </Button>
          <Link href="/login" className="block text-center text-xs text-zinc-400 hover:text-zinc-200">
            Back to Login
          </Link>
        </form>
      )}
    </AuthSplitLayout>
  );
}
