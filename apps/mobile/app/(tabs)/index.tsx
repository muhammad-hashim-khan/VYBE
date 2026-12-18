import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@vybe/design-tokens';
import { SafeScreen } from '@/components/layout/SafeScreen';
import { Button, Card } from '@/components/ui';
import { MobileStoriesBar } from '@/features/feed/components/MobileStoriesBar';
import { MobilePostCard } from '@/features/feed/components/MobilePostCard';
import { useFeedStore } from '@/stores/useFeedStore';

export default function MobileHomeFeedScreen() {
  const {
    feedMode,
    posts,
    hiddenPostIds,
    isLoading,
    setFeedMode,
    refreshFeed,
  } = useFeedStore();

  const visiblePosts = posts
    .filter((p) => !hiddenPostIds.includes(p.id))
    .filter((p) => (feedMode === 'following' ? p.isFollowing : true));

  return (
    <SafeScreen title="VYBE • Your Feed">
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refreshFeed}
            tintColor={colors.accent.violet}
          />
        }
        contentContainerStyle={styles.scroll}
      >
        <MobileStoriesBar />

        <View style={styles.controls}>
          <View style={styles.modeRow}>
            <Button
              title="Recommended"
              variant={feedMode === 'recommended' ? 'primary' : 'secondary'}
              onPress={() => setFeedMode('recommended')}
            />
            <Button
              title="Following"
              variant={feedMode === 'following' ? 'primary' : 'secondary'}
              onPress={() => setFeedMode('following')}
            />
          </View>
        </View>

        <View style={styles.feedList}>
          {visiblePosts.length === 0 ? (
            <Card>
              <Text style={styles.emptyTitle}>You&apos;re all caught up</Text>
              <Text style={styles.emptySub}>Pull down to refresh or switch feed mode.</Text>
            </Card>
          ) : (
            visiblePosts.map((post) => <MobilePostCard key={post.id} post={post} />)
          )}
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: spacing['2xl'], gap: spacing.md },
  controls: { paddingHorizontal: spacing.md },
  modeRow: { flexDirection: 'row', gap: spacing.sm },
  feedList: { paddingHorizontal: spacing.md, gap: spacing.md },
  emptyTitle: { color: colors.text.primary, fontSize: typography.fontSize.base, fontWeight: '600' },
  emptySub: { color: colors.text.secondary, fontSize: typography.fontSize.xs },
});
