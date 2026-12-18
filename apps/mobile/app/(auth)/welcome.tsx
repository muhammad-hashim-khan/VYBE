import React from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@vybe/design-tokens';
import { Button } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';

export default function MobileWelcomeScreen() {
  const router = useRouter();

  return (
    <AuthScreenWrapper
      title="Welcome to VYBE"
      subtitle="User-controlled discovery, responsible moderation, and consent-based creation."
    >
      <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
        Join a transparent social platform designed around creator consent and well-being.
      </Text>
      <Button title="Get Started" onPress={() => router.push('/(auth)/signup')} />
      <Button
        title="I already have an account"
        variant="secondary"
        onPress={() => router.push('/(auth)/login')}
      />
    </AuthScreenWrapper>
  );
}
