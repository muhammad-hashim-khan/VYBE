import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import type { FeedPost } from '@vybe/shared-types';
import { colors, radii, spacing, typography } from '@vybe/design-tokens';
import { Avatar, Badge, Button, Card, Input } from '@/components/ui';
import { useFeedStore } from '@/stores/useFeedStore';

export function MobilePostCard({ post }: { post: FeedPost }) {
  const {
    likedPostIds,
    savedPostIds,
    commentsByPostId,
    toggleLike,
    toggleSave,
    hidePost,
    addComment,
  } = useFeedStore();

  const [commentsOpen, setCommentsOpen] = useState(false);
  const [revealWarning, setRevealWarning] = useState(false);
  const [commentText, setCommentText] = useState('');
  const likeScale = useSharedValue(1);

  const isLiked = likedPostIds.includes(post.id);
  const isSaved = savedPostIds.includes(post.id);
  const comments = commentsByPostId[post.id] ?? [];

  const likeAnim = useAnimatedStyle(() => ({
    transform: [{ scale: likeScale.value }],
  }));

  const handleLike = () => {
    likeScale.value = withSpring(1.25, { damping: 10, stiffness: 300 }, () => {
      likeScale.value = withSpring(1);
    });
    toggleLike(post.id);
  };

  return (
    <>
      <Card>
        <View style={styles.header}>
          <View style={styles.authorRow}>
            <Avatar name={post.authorName} size={38} />
            <View>
              <Text style={styles.authorName}>{post.authorName}</Text>
              <Text style={styles.meta}>
                @{post.authorHandle} • {post.timestamp}
              </Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <Badge label={post.category} variant="accent" />
            <Pressable onPress={() => hidePost(post.id)} accessibilityLabel="Hide post">
              <Ionicons name="eye-off-outline" size={18} color={colors.text.muted} />
            </Pressable>
          </View>
        </View>

        {post.contextLabel && <Text style={styles.context}>{post.contextLabel}</Text>}

        {post.contentWarning && !revealWarning ? (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>{post.contentWarning}</Text>
            <Button title="Show" variant="secondary" onPress={() => setRevealWarning(true)} />
          </View>
        ) : (
          <>
            <Text style={styles.body}>{post.text}</Text>
            {post.mediaLabel && (
              <View style={styles.mediaPlaceholder}>
                <Text style={styles.mediaText}>{post.mediaLabel}</Text>
              </View>
            )}
          </>
        )}

        <View style={styles.actions}>
          <View style={styles.leftActions}>
            <Pressable onPress={handleLike} style={styles.actionBtn}>
              <Animated.View style={likeAnim}>
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={20}
                  color={isLiked ? colors.accent.violet : colors.text.secondary}
                />
              </Animated.View>
              <Text style={styles.actionCount}>{post.likeCount}</Text>
            </Pressable>

            <Pressable onPress={() => setCommentsOpen(true)} style={styles.actionBtn}>
              <Ionicons name="chatbubble-outline" size={19} color={colors.text.secondary} />
              <Text style={styles.actionCount}>{post.commentCount}</Text>
            </Pressable>
          </View>

          <Pressable onPress={() => toggleSave(post.id)}>
            <Ionicons
              name={isSaved ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={isSaved ? colors.accent.violet : colors.text.secondary}
            />
          </Pressable>
        </View>
      </Card>

      <Modal visible={commentsOpen} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Comments</Text>
              <Pressable onPress={() => setCommentsOpen(false)}>
                <Ionicons name="close" size={22} color={colors.text.secondary} />
              </Pressable>
            </View>
            <ScrollView style={styles.commentList}>
              {comments.map((c) => (
                <View key={c.id} style={styles.commentItem}>
                  <Text style={styles.commentAuthor}>{c.authorName}</Text>
                  <Text style={styles.commentBody}>{c.text}</Text>
                </View>
              ))}
            </ScrollView>
            <View style={styles.commentInputRow}>
              <View style={{ flex: 1 }}>
                <Input
                  placeholder="Add a comment..."
                  value={commentText}
                  onChangeText={setCommentText}
                />
              </View>
              <Button
                title="Post"
                onPress={() => {
                  addComment(post.id, commentText);
                  setCommentText('');
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  authorName: { color: colors.text.primary, fontSize: typography.fontSize.sm, fontWeight: '600' },
  meta: { color: colors.text.muted, fontSize: typography.fontSize.xs },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  context: { color: colors.accent.violetHover, fontSize: typography.fontSize.xs },
  body: { color: colors.text.primary, fontSize: typography.fontSize.sm, lineHeight: 20 },
  warningBox: {
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.semantic.warningMuted,
    gap: spacing.xs,
  },
  warningText: { color: colors.semantic.warning, fontSize: typography.fontSize.xs },
  mediaPlaceholder: {
    height: 150,
    borderRadius: radii.md,
    backgroundColor: colors.background.elevated,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  mediaText: { color: colors.text.secondary, fontSize: typography.fontSize.xs, textAlign: 'center' },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
    paddingTop: spacing.sm,
  },
  leftActions: { flexDirection: 'row', gap: spacing.lg },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionCount: { color: colors.text.secondary, fontSize: typography.fontSize.xs },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: colors.background.overlay },
  sheet: {
    backgroundColor: colors.background.elevated,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    padding: spacing.lg,
    maxHeight: '75%',
    gap: spacing.md,
  },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sheetTitle: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontWeight: '700' },
  commentList: { maxHeight: 240 },
  commentItem: {
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  commentAuthor: { color: colors.text.primary, fontSize: typography.fontSize.xs, fontWeight: '600' },
  commentBody: { color: colors.text.secondary, fontSize: typography.fontSize.sm },
  commentInputRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
});
