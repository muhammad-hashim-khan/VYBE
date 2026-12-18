import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing, typography } from '@vybe/design-tokens';

export interface MobilePasswordInputProps extends TextInputProps {
  label: string;
  error?: string;
}

export function MobilePasswordInput({ label, error, ...props }: MobilePasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, error ? styles.inputError : undefined]}>
        <TextInput
          secureTextEntry={!visible}
          placeholderTextColor={colors.text.muted}
          style={styles.input}
          {...props}
        />
        <Pressable
          onPress={() => setVisible((v) => !v)}
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          style={styles.eyeBtn}
        >
          <Ionicons
            name={visible ? 'eye-off-outline' : 'eye-outline'}
            size={18}
            color={colors.text.secondary}
          />
        </Pressable>
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs + 2 },
  label: { color: colors.text.secondary, fontSize: typography.fontSize.xs, fontWeight: '600' },
  inputRow: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.md,
  },
  inputError: { borderColor: colors.semantic.error },
  input: { flex: 1, color: colors.text.primary, fontSize: typography.fontSize.sm },
  eyeBtn: { padding: spacing.xs },
  error: { color: colors.semantic.error, fontSize: typography.fontSize.xs },
});
