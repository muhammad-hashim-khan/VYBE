import React, { useState } from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { forgotPasswordSchema } from '@vybe/validation';
import { colors } from '@vybe/design-tokens';
import { Button, Input } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';
import { authService } from '@/features/authentication/services/mobileAuthClient';

export default function MobileForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    setError(undefined);
    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.flatten().fieldErrors.email?.[0]);
      return;
    }
    setLoading(true);
    await authService.requestPasswordReset(parsed.data.email);
    setLoading(false);
    setSent(true);
  };

  return (
    <AuthScreenWrapper title="Forgot Password" subtitle="Receive a simulated reset link.">
      {sent ? (
        <>
          <Text style={{ color: colors.semantic.success, fontSize: 14 }}>
            Simulated reset link prepared for {email}.
          </Text>
          <Button title="Proceed to Reset Password" onPress={() => router.push('/(auth)/reset-password')} />
        </>
      ) : (
        <>
          <Input label="Email" keyboardType="email-address" autoCapitalize="none" placeholder="you@example.com" value={email} onChangeText={setEmail} error={error} />
          <Button title="Send Reset Link" loading={loading} onPress={handleSend} />
        </>
      )}
    </AuthScreenWrapper>
  );
}
