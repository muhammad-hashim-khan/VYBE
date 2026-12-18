import { Text } from 'react-native';
import { colors, spacing } from '@vybe/design-tokens';
import { SafeScreen } from '@/components/layout/SafeScreen';
import { Card } from '@/components/ui';

export default function MobileExploreScreen() {
  return (
    <SafeScreen title="Explore">
      <Card style={{ margin: spacing.md }}>
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          User-controlled topic discovery and creator recommendations will live here.
        </Text>
      </Card>
    </SafeScreen>
  );
}
