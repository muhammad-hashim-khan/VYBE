import React from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@vybe/design-tokens';
import { Button } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';

export default function MobileAccountCreatedScreen() {
  const router = useRouter();
  return (
    <AuthScreenWrapper title="Account Ready" subtitle="Your simulated VYBE account is ready.">
      <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
        Note: This is a development-only mock session. No real user record was persisted.
      </Text>
      <Button title="Explore VYBE" onPress={() => router.replace('/design-system')} />
    </AuthScreenWrapper>
  );
}
