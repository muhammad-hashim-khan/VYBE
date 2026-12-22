'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthSplitLayout } from '@/features/auth/components/AuthSplitLayout';
import { PasswordField } from '@/features/auth/components/PasswordField';
import { useAuthStore } from '@/stores/useAuthStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function SignupPage() {
  const router = useRouter();
  const signupDemo = useAuthStore((s) => s.signupDemo);

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2) return setError('Full name is required.');
    if (username.trim().length < 3) return setError('Username must be at least 3 characters.');
    if (!email.includes('@')) return setError('Enter a valid email address.');
    if (password.length < 8) return setError('Password must be at least 8 characters.');
    if (password !== confirmPassword) return setError('Passwords do not match.');
    if (!accepted) return setError('Please accept the Terms and Conditions.');

    signupDemo({ fullName, username, email });
    router.push('/focus-mode');
  };

  return (
    <AuthSplitLayout title="Create account" subtitle="Join a responsible, consent-first community.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full Name" placeholder="Alex Rivera" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <Input label="Username" placeholder="alex_creates" value={username} onChange={(e) => setUsername(e.target.value)} />
        <Input label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordField label="Password" placeholder="At least 8 characters" value={password} onChange={setPassword} showStrength />
        <PasswordField label="Confirm Password" placeholder="Re-enter password" value={confirmPassword} onChange={setConfirmPassword} />

        <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="rounded border-white/20 bg-[#050507] accent-violet-600"
          />
          I accept the Terms &amp; Conditions and Privacy Policy
        </label>

        {error && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full">
          Create Account
        </Button>

        <p className="text-center text-xs text-zinc-400">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-violet-400 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
