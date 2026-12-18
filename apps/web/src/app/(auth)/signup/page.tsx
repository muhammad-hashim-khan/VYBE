'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signupSchema } from '@vybe/validation';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { PasswordInput } from '@/features/authentication/components/PasswordInput';
import { PasswordStrengthMeter } from '@/features/authentication/components/PasswordStrengthMeter';
import { authService } from '@/features/authentication/services/webAuthClient';
import { Button, Checkbox, Input } from '@/components/ui';

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'available' | 'taken'>('idle');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [loading, setLoading] = useState(false);

  const handleUsernameBlur = async () => {
    if (username.trim().length < 3) return;
    const available = await authService.checkUsernameAvailability(username.trim());
    setUsernameStatus(available ? 'available' : 'taken');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = signupSchema.safeParse({
      fullName,
      username,
      email,
      password,
      confirmPassword,
      acceptedTerms,
    });

    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      setErrors({
        fullName: f.fullName?.[0],
        username: f.username?.[0],
        email: f.email?.[0],
        password: f.password?.[0],
        confirmPassword: f.confirmPassword?.[0],
        acceptedTerms: f.acceptedTerms?.[0],
      });
      return;
    }

    setLoading(true);
    const result = await authService.signup(parsed.data);
    setLoading(false);

    if (result.success) {
      router.push('/verify-email');
    }
  };

  return (
    <AuthShell title="Create your VYBE account" subtitle="Join a transparent, consent-first community.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="Alex Rivera"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
        />
        <div>
          <Input
            label="Username"
            placeholder="alex_creates"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setUsernameStatus('idle');
            }}
            onBlur={handleUsernameBlur}
            error={errors.username}
          />
          {usernameStatus === 'available' && (
            <p className="mt-1 text-xs text-emerald-400">Username is available</p>
          )}
          {usernameStatus === 'taken' && (
            <p className="mt-1 text-xs text-red-400">Username is reserved or taken</p>
          )}
        </div>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <PasswordInput
          label="Password"
          placeholder="Create a strong password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <PasswordStrengthMeter password={password} />
        <PasswordInput
          label="Confirm Password"
          placeholder="Re-enter password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        />

        <div className="space-y-1">
          <Checkbox
            checked={acceptedTerms}
            onChange={setAcceptedTerms}
            label="I agree to the Terms of Service and Privacy Policy"
          />
          {errors.acceptedTerms && <p className="text-xs text-red-400">{errors.acceptedTerms}</p>}
          <Link href="/terms" className="block text-xs text-violet-400 hover:underline">
            Read Terms &amp; Privacy Consent
          </Link>
        </div>

        <Button type="submit" loading={loading} className="w-full">
          Create Account
        </Button>

        <p className="text-center text-xs text-zinc-400">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-violet-400 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
