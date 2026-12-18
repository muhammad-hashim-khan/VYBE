import { Text } from 'react-native';
import { colors, spacing } from '@vybe/design-tokens';
import { SafeScreen } from '@/components/layout/SafeScreen';
import { Card } from '@/components/ui';

export default function MobileMessagesScreen() {
  return (
    <SafeScreen title="Messages">
      <Card style={{ margin: spacing.md }}>
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          Direct messaging and consent-verified collaboration threads will live here.
        </Text>
      </Card>
    </SafeScreen>
  );
}
