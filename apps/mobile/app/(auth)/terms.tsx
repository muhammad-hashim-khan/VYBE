import React from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@vybe/design-tokens';
import { Button } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';

export default function MobileTermsScreen() {
  const router = useRouter();
  return (
    <AuthScreenWrapper title="Terms & Privacy" subtitle="Responsible, transparent social media.">
      <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
        1. User-Controlled Discovery{'\n'}
        2. Content Transparency &amp; AI Labels{'\n'}
        3. Consent-Based Video Collaboration
      </Text>
      <Button title="Back to Sign Up" onPress={() => router.back()} />
    </AuthScreenWrapper>
  );
}
