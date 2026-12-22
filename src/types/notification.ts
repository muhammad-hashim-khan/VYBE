export type NotificationCategory =
  | 'reactions'
  | 'comments'
  | 'followers'
  | 'invitations'
  | 'system';

export type NotificationDateGroup = 'Today' | 'Yesterday' | 'Earlier';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  actorName: string;
  actorHandle: string;
  message: string;
  preview?: string;
  targetHref: string;
  dateGroup: NotificationDateGroup;
  timestamp: string;
  isRead: boolean;
  isDismissed?: boolean;
}

export interface NotificationPreferences {
  inApp: {
    reactions: boolean;
    comments: boolean;
    mentions: boolean;
    followers: boolean;
    communityActivity: boolean;
    storyForgeActivity: boolean;
    messages: boolean;
  };
  pushEnabled: boolean;
  emailEnabled: boolean;
  muteAll: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
  hidePreviewText: boolean;
}
