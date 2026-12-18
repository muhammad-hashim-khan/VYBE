import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getPasswordStrength } from '@vybe/validation';
import { colors, spacing, typography } from '@vybe/design-tokens';

export function MobilePasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const { score, label } = getPasswordStrength(password);

  return (
    <View style={styles.container}>
      <View style={styles.bars}>
        {[1, 2, 3, 4].map((step) => (
          <View
            key={step}
            style={[
              styles.bar,
              score >= step ? { backgroundColor: colors.accent.violet } : undefined,
            ]}
          />
        ))}
      </View>
      <Text style={styles.text}>Strength: {label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  bars: { flexDirection: 'row', gap: spacing.xs },
  bar: {
    flex: 1,
    height: 4,
    borderRadius: 9999,
    backgroundColor: colors.border.subtle,
  },
  text: { color: colors.text.secondary, fontSize: typography.fontSize.xs },
});
