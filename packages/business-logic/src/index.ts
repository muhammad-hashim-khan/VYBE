export * from './feedMockData';

import type { PostSummary } from '@vybe/shared-types';

export function isPostVisibleInFeed(post: PostSummary): boolean {
  return post.moderationStatus === 'approved';
}

export function formatCompactCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return String(count);
}
