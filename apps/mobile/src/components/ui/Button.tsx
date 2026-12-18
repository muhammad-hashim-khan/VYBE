import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors, radii, spacing, typography } from '@vybe/design-tokens';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type MobileButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface MobileButtonProps extends Omit<PressableProps, 'children'> {
  title: string;
  variant?: MobileButtonVariant;
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  title,
  variant = 'primary',
  loading = false,
  disabled = false,
  onPressIn,
  onPressOut,
  ...props
}: MobileButtonProps) {
  const scale = useSharedValue(1);
  const isDisabled = disabled || loading;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      disabled={isDisabled}
      onPressIn={(e) => {
        if (!isDisabled) scale.value = withSpring(0.97, { damping: 20, stiffness: 300 });
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        scale.value = withSpring(1, { damping: 20, stiffness: 300 });
        onPressOut?.(e);
      }}
      style={[
        styles.base,
        variantStyles[variant],
        isDisabled && styles.disabled,
        animatedStyle,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.text.primary} />
      ) : (
        <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>{title}</Text>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  text: {
    color: colors.text.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  ghostText: {
    color: colors.text.secondary,
  },
  disabled: {
    opacity: 0.45,
  },
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.accent.violet,
    borderColor: colors.border.active,
  },
  secondary: {
    backgroundColor: colors.background.elevated,
    borderColor: colors.border.subtle,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  danger: {
    backgroundColor: colors.semantic.error,
    borderColor: colors.semantic.error,
  },
});
