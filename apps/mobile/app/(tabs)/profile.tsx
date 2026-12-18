import { Text } from 'react-native';
import { colors, spacing } from '@vybe/design-tokens';
import { SafeScreen } from '@/components/layout/SafeScreen';
import { Card } from '@/components/ui';

export default function MobileProfileScreen() {
  return (
    <SafeScreen title="Profile">
      <Card style={{ margin: spacing.md }}>
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          Your VYBE creator profile, saved posts, and Trust Passport will live here.
        </Text>
      </Card>
    </SafeScreen>
  );
}
