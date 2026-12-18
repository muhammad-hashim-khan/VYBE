import { Text } from 'react-native';
import { colors, spacing } from '@vybe/design-tokens';
import { SafeScreen } from '@/components/layout/SafeScreen';
import { Card } from '@/components/ui';

export default function MobileCreateScreen() {
  return (
    <SafeScreen title="Create">
      <Card style={{ margin: spacing.md }}>
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          StoryForge and consent-based collaborative video creation will live here.
        </Text>
      </Card>
    </SafeScreen>
  );
}
