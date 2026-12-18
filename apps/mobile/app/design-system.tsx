import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@vybe/design-tokens';
import { SafeScreen } from '@/components/layout/SafeScreen';
import { Avatar, Badge, Button, Card, Checkbox, Divider, Input, Progress, Switch } from '@/components/ui';

export default function MobileDesignSystemScreen() {
  const [checked, setChecked] = useState(true);
  const [switched, setSwitched] = useState(true);

  return (
    <SafeScreen title="VYBE Design System">
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Buttons</Text>
        <Card>
          <Button title="Primary Action" variant="primary" />
          <Button title="Secondary Action" variant="secondary" />
          <Button title="Ghost Action" variant="ghost" />
          <Button title="Loading..." loading />
        </Card>

        <Text style={styles.sectionTitle}>Inputs &amp; Controls</Text>
        <Card>
          <Input label="Display Name" placeholder="e.g. alex_creates" />
          <Input label="Error State" placeholder="Invalid handle" error="Handle is already taken" />
          <Checkbox checked={checked} onChange={setChecked} label="Consent required" />
          <Switch checked={switched} onChange={setSwitched} label="Reduced motion" />
        </Card>

        <Text style={styles.sectionTitle}>Badges, Avatars &amp; Progress</Text>
        <Card>
          <View style={styles.row}>
            <Avatar name="Hashim Ali" />
            <Badge label="AI Verified" variant="accent" />
            <Badge label="Approved" variant="success" />
          </View>
          <Divider />
          <Progress value={72} />
        </Card>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing['2xl'],
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
