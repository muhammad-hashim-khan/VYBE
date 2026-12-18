import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '@vybe/design-tokens';

export function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={styles.avatarText}>{initials}</Text>
    </View>
  );
}

export type MobileBadgeVariant = 'default' | 'accent' | 'success' | 'warning' | 'danger';

export function Badge({
  label,
  variant = 'default',
}: {
  label: string;
  variant?: MobileBadgeVariant;
}) {
  return (
    <View style={[styles.badge, badgeBg[variant]]}>
      <Text style={[styles.badgeText, badgeText[variant]]}>{label}</Text>
    </View>
  );
}

export function Divider() {
  return <View style={styles.divider} />;
}

export function Progress({ value }: { value: number }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${clamped}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: 'rgba(124, 58, 237, 0.25)',
    borderWidth: 1,
    borderColor: colors.border.active,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  badge: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border.subtle,
    width: '100%',
  },
  progressTrack: {
    height: 8,
    width: '100%',
    borderRadius: radii.full,
    backgroundColor: colors.border.subtle,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent.violet,
    borderRadius: radii.full,
  },
});

const badgeBg = StyleSheet.create({
  default: { backgroundColor: colors.background.elevated, borderColor: colors.border.subtle },
  accent: { backgroundColor: 'rgba(124, 58, 237, 0.16)', borderColor: colors.border.active },
  success: { backgroundColor: colors.semantic.successMuted, borderColor: colors.semantic.success },
  warning: { backgroundColor: colors.semantic.warningMuted, borderColor: colors.semantic.warning },
  danger: { backgroundColor: colors.semantic.errorMuted, borderColor: colors.semantic.error },
});

const badgeText = StyleSheet.create({
  default: { color: colors.text.secondary },
  accent: { color: colors.accent.violetHover },
  success: { color: colors.semantic.success },
  warning: { color: colors.semantic.warning },
  danger: { color: colors.semantic.error },
});
