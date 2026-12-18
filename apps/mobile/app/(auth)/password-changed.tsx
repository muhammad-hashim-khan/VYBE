import React from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@vybe/design-tokens';
import { Button } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';

export default function MobilePasswordChangedScreen() {
  const router = useRouter();
  return (
    <AuthScreenWrapper title="Password Updated" subtitle="Your password has been changed (simulated).">
      <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
        You can now sign in with your new password.
      </Text>
      <Button title="Back to Sign In" onPress={() => router.replace('/(auth)/login')} />
    </AuthScreenWrapper>
  );
}
