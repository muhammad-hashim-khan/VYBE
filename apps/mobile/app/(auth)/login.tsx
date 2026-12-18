import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { loginSchema } from '@vybe/validation';
import { colors } from '@vybe/design-tokens';
import { Button, Checkbox, Input } from '@/components/ui';
import { AuthScreenWrapper } from '@/features/authentication/components/AuthScreenWrapper';
import { MobilePasswordInput } from '@/features/authentication/components/MobilePasswordInput';
import { authService } from '@/features/authentication/services/mobileAuthClient';

export default function MobileLoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setErrors({});
    setFormError(null);
    const parsed = loginSchema.safeParse({ email, password, rememberMe });
    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      setErrors({ email: f.email?.[0], password: f.password?.[0] });
      return;
    }

    setLoading(true);
    const res = await authService.login(parsed.data);
    setLoading(false);

    if (!res.success) {
      setFormError(res.message);
      return;
    }
    router.replace('/design-system');
  };

  return (
    <AuthScreenWrapper title="Sign in to VYBE" subtitle="Enter your credentials to continue.">
      <Input
        label="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="you@example.com"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
      />
      <MobilePasswordInput
        label="Password"
        placeholder="••••••••"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Checkbox checked={rememberMe} onChange={setRememberMe} label="Remember me" />
        <Pressable onPress={() => router.push('/(auth)/forgot-password')}>
          <Text style={{ color: colors.accent.violetHover, fontSize: 12 }}>Forgot password?</Text>
        </Pressable>
      </View>

      {formError && <Text style={{ color: colors.semantic.error, fontSize: 12 }}>{formError}</Text>}
      <Button title="Sign In" loading={loading} onPress={handleLogin} />
      <Button
        title="Create an account"
        variant="ghost"
        onPress={() => router.push('/(auth)/signup')}
      />
    </AuthScreenWrapper>
  );
}
