import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_STORIES } from '@vybe/business-logic';
import { colors, radii, spacing, typography } from '@vybe/design-tokens';
import { Avatar, Badge, Button } from '@/components/ui';
import { useFeedStore } from '@/stores/useFeedStore';

export function MobileStoriesBar() {
  const { viewedStoryIds, markStoryViewed } = useFeedStore();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeStory = activeIndex !== null ? MOCK_STORIES[activeIndex] : null;

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {MOCK_STORIES.map((story, idx) => {
          const viewed = viewedStoryIds.includes(story.id);
          return (
            <Pressable
              key={story.id}
              onPress={() => {
                setActiveIndex(idx);
                markStoryViewed(story.id);
              }}
              style={styles.item}
            >
              <View
                style={[
                  styles.ring,
                  story.isCurrentUser
                    ? styles.ringSelf
                    : viewed
                      ? styles.ringViewed
                      : styles.ringUnviewed,
                ]}
              >
                <Avatar name={story.displayName} size={48} />
                {story.isCurrentUser && (
                  <View style={styles.plusBadge}>
                    <Ionicons name="add" size={12} color={colors.text.primary} />
                  </View>
                )}
              </View>
              <Text numberOfLines={1} style={styles.name}>
                {story.displayName}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Modal visible={activeStory !== null} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          {activeStory && (
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{activeStory.displayName}</Text>
                <Pressable onPress={() => setActiveIndex(null)}>
                  <Ionicons name="close" size={22} color={colors.text.secondary} />
                </Pressable>
              </View>
              <Badge label={activeStory.category} variant="accent" />
              <Text style={styles.modalBody}>{activeStory.previewText}</Text>
              <View style={styles.modalFooter}>
                <Button
                  title="Prev"
                  variant="secondary"
                  disabled={activeIndex === 0}
                  onPress={() => setActiveIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
                />
                <Button
                  title="Next"
                  disabled={activeIndex === MOCK_STORIES.length - 1}
                  onPress={() =>
                    setActiveIndex((i) =>
                      i !== null && i < MOCK_STORIES.length - 1 ? i + 1 : i,
                    )
                  }
                />
              </View>
            </View>
          )}
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: spacing.md },
  item: { alignItems: 'center', width: 68, gap: spacing.xs },
  ring: { padding: 2, borderRadius: radii.full, borderWidth: 2 },
  ringSelf: { borderColor: colors.border.default },
  ringViewed: { borderColor: colors.text.muted },
  ringUnviewed: { borderColor: colors.accent.violet },
  plusBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.accent.violet,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { color: colors.text.secondary, fontSize: typography.fontSize.xs },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.background.overlay,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    backgroundColor: colors.background.elevated,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    padding: spacing.lg,
    gap: spacing.md,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontWeight: '700' },
  modalBody: { color: colors.text.primary, fontSize: typography.fontSize.base, lineHeight: 22 },
  modalFooter: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
});
