import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '@vybe/design-tokens';
import { Button } from '@/components/ui';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Ionicons name="sparkles" size={16} color={colors.accent.violetHover} />
        <Text style={styles.badgeText}>VYBE Mobile Foundation</Text>
      </View>
      <Text style={styles.title}>Responsible Social Media</Text>
      <Text style={styles.subtitle}>
        Phase 1 Unified Design System is ready. Explore the native component library below.
      </Text>
      <View style={styles.cta}>
        <Button title="Open Design System" onPress={() => router.push('/design-system')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    backgroundColor: colors.background.elevated,
    marginBottom: spacing.md,
  },
  badgeText: {
    color: colors.accent.violetHover,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  title: {
    color: colors.text.primary,
    fontSize: typography.fontSize['2xl'],
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    marginTop: spacing.sm,
    maxWidth: 320,
  },
  cta: {
    marginTop: spacing.lg,
    width: '100%',
    maxWidth: 240,
  },
});
