import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { resetPasswordSchema } from '@vybe/validation';
import { Button } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';
import { MobilePasswordInput } from '@/features/authentication/components/MobilePasswordInput';
import { MobilePasswordStrength } from '@/features/authentication/components/MobilePasswordStrength';
import { authService } from '@/features/authentication/services/mobileAuthClient';

export default function MobileResetPasswordScreen() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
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
    router.push('/(auth)/password-changed');
  };

  return (
    <AuthScreenWrapper title="Reset Password" subtitle="Choose a strong new password.">
      <MobilePasswordInput label="New Password" placeholder="New password" value={password} onChangeText={setPassword} error={errors.password} />
      <MobilePasswordStrength password={password} />
      <MobilePasswordInput label="Confirm New Password" placeholder="Confirm password" value={confirmPassword} onChangeText={setConfirmPassword} error={errors.confirmPassword} />
      <Button title="Update Password" loading={loading} onPress={handleReset} />
    </AuthScreenWrapper>
  );
}
