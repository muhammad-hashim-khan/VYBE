'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthSplitLayout } from '@/features/auth/components/AuthSplitLayout';
import { PasswordField } from '@/features/auth/components/PasswordField';
import { useAuthStore } from '@/stores/useAuthStore';
import { useFocusStore } from '@/stores/useFocusStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
  const router = useRouter();
  const loginDemo = useAuthStore((s) => s.loginDemo);
  const hasCompletedSetup = useFocusStore((s) => s.hasCompletedSetup);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleNotice, setGoogleNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!identifier.trim()) {
      setError('Please enter your email or username.');
      return;
    }
    if (password.length < 4) {
      setError('Please enter your password (at least 4 characters for demo).');
      return;
    }
    loginDemo(identifier);
    router.push(hasCompletedSetup ? '/home' : '/focus-mode');
  };

  return (
    <AuthSplitLayout title="Welcome back" subtitle="Sign in to your VYBE account.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email or Username"
          placeholder="you@example.com or alex_creates"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
        />
        <PasswordField
          label="Password"
          placeholder="••••••••"
          value={password}
          onChange={setPassword}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex cursor-pointer items-center gap-2 text-zinc-300">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-white/20 bg-[#050507] accent-violet-600"
            />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-medium text-violet-400 hover:underline">
            Forgot password?
          </Link>
        </div>

        {error && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full">
          Sign In
        </Button>

        <Button
          type="button"
          variant="secondary"
          className="w-full"
          onClick={() => setGoogleNotice(true)}
        >
          Continue with Google
        </Button>
        {googleNotice && (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
            Google OAuth is not configured in this frontend-only demo.
          </p>
        )}

        <p className="text-center text-xs text-zinc-400">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-medium text-violet-400 hover:underline">
            Create an account
          </Link>
        </p>

        <p className="text-center text-[11px] text-zinc-500">
          By continuing, you agree to VYBE&apos;s Terms of Service &amp; Privacy Policy.
        </p>
      </form>
    </AuthSplitLayout>
  );
}
