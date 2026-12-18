import React from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@vybe/design-tokens';
import { Button } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';

export default function MobileVerifyEmailScreen() {
  const router = useRouter();
  return (
    <AuthScreenWrapper title="Check your email" subtitle="Simulated verification link prepared.">
      <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
        In production, Supabase Auth will send a confirmation link to activate your account.
      </Text>
      <Button title="Continue (Simulated)" onPress={() => router.push('/(auth)/account-created')} />
    </AuthScreenWrapper>
  );
}
