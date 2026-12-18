'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginSchema } from '@vybe/validation';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { PasswordInput } from '@/features/authentication/components/PasswordInput';
import { SocialAuthButtons } from '@/features/authentication/components/SocialAuthButtons';
import { authService } from '@/features/authentication/services/webAuthClient';
import { Button, Checkbox, Divider, Input } from '@/components/ui';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);
    setSuccessMsg(null);

    const parsed = loginSchema.safeParse({ email, password, rememberMe });
    if (!parsed.success) {
      const errs = parsed.error.flatten().fieldErrors;
      setFieldErrors({ email: errs.email?.[0], password: errs.password?.[0] });
      return;
    }

    setLoading(true);
    const result = await authService.login(parsed.data);
    setLoading(false);

    if (!result.success) {
      setFormError(result.message);
      return;
    }
    setSuccessMsg(result.message);
    setTimeout(() => router.push('/design-system'), 700);
  };

  return (
    <AuthShell title="Sign in to VYBE" subtitle="Enter your credentials to access your account.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
        />
        <PasswordInput
          label="Password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
        />

        <div className="flex items-center justify-between">
          <Checkbox checked={rememberMe} onChange={setRememberMe} label="Remember me" />
          <Link href="/forgot-password" className="text-xs font-medium text-violet-400 hover:underline">
            Forgot password?
          </Link>
        </div>

        {formError && (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            {formError}
          </p>
        )}
        {successMsg && (
          <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
            {successMsg}
          </p>
        )}

        <Button type="submit" loading={loading} className="w-full">
          Sign In
        </Button>

        <Divider />
        <SocialAuthButtons />

        <p className="text-center text-xs text-zinc-400">
          New to VYBE?{' '}
          <Link href="/signup" className="font-medium text-violet-400 hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
