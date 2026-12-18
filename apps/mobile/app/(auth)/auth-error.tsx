import React from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@vybe/design-tokens';
import { Button } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';

export default function MobileAuthErrorScreen() {
  const router = useRouter();
  return (
    <AuthScreenWrapper title="Authentication Error" subtitle="Could not complete request.">
      <Text style={{ color: colors.semantic.error, fontSize: 14 }}>
        The session may have expired or the provider is not configured in this environment.
      </Text>
      <Button title="Return to Sign In" onPress={() => router.replace('/(auth)/login')} />
    </AuthScreenWrapper>
  );
}
