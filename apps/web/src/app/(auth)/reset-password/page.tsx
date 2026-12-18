'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { resetPasswordSchema } from '@vybe/validation';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { PasswordInput } from '@/features/authentication/components/PasswordInput';
import { PasswordStrengthMeter } from '@/features/authentication/components/PasswordStrengthMeter';
import { authService } from '@/features/authentication/services/webAuthClient';
import { Button } from '@/components/ui';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      setErrors({ password: f.password?.[0], confirmPassword: f.confirmPassword?.[0] });
      return;
    }

    setLoading(true);
    await authService.resetPassword(parsed.data.password);
    setLoading(false);
    router.push('/password-changed');
  };

  return (
    <AuthShell title="Reset your password" subtitle="Choose a strong new password for your account.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordInput
          label="New Password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <PasswordStrengthMeter password={password} />
        <PasswordInput
          label="Confirm New Password"
          placeholder="Re-enter new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        />
        <Button type="submit" loading={loading} className="w-full">
          Update Password
        </Button>
      </form>
    </AuthShell>
  );
}
