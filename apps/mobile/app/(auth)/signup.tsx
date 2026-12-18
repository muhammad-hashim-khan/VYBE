import React, { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { signupSchema } from '@vybe/validation';
import { colors } from '@vybe/design-tokens';
import { Button, Checkbox, Input } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';
import { MobilePasswordInput } from '@/features/authentication/components/MobilePasswordInput';
import { MobilePasswordStrength } from '@/features/authentication/components/MobilePasswordStrength';
import { authService } from '@/features/authentication/services/mobileAuthClient';

export default function MobileSignupScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setErrors({});
    const parsed = signupSchema.safeParse({
      fullName,
      username,
      email,
      password,
      confirmPassword,
      acceptedTerms,
    });
    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      setErrors({
        fullName: f.fullName?.[0],
        username: f.username?.[0],
        email: f.email?.[0],
        password: f.password?.[0],
        confirmPassword: f.confirmPassword?.[0],
        acceptedTerms: f.acceptedTerms?.[0],
      });
      return;
    }

    setLoading(true);
    await authService.signup(parsed.data);
    setLoading(false);
    router.push('/(auth)/verify-email');
  };

  return (
    <AuthScreenWrapper title="Create Account" subtitle="Join a transparent, consent-first community.">
      <Input label="Full Name" placeholder="Alex Rivera" value={fullName} onChangeText={setFullName} error={errors.fullName} />
      <Input label="Username" autoCapitalize="none" placeholder="alex_creates" value={username} onChangeText={setUsername} error={errors.username} />
      <Input label="Email" keyboardType="email-address" autoCapitalize="none" placeholder="you@example.com" value={email} onChangeText={setEmail} error={errors.email} />
      <MobilePasswordInput label="Password" placeholder="Strong password" value={password} onChangeText={setPassword} error={errors.password} />
      <MobilePasswordStrength password={password} />
      <MobilePasswordInput label="Confirm Password" placeholder="Re-enter password" value={confirmPassword} onChangeText={setConfirmPassword} error={errors.confirmPassword} />

      <Checkbox checked={acceptedTerms} onChange={setAcceptedTerms} label="Accept Terms & Privacy Policy" />
      {errors.acceptedTerms && <Text style={{ color: colors.semantic.error, fontSize: 12 }}>{errors.acceptedTerms}</Text>}
      <Pressable onPress={() => router.push('/(auth)/terms')}>
        <Text style={{ color: colors.accent.violetHover, fontSize: 12 }}>Read Terms & Privacy Consent</Text>
      </Pressable>

      <Button title="Create Account" loading={loading} onPress={handleSignup} />
    </AuthScreenWrapper>
  );
}
