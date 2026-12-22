export interface MessageAttachment {
  id: string;
  type: 'image' | 'video';
  url?: string;
  label: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderName: string;
  senderHandle: string;
  isOwn: boolean;
  text: string;
  timestamp: string;
  dateGroup: string;
  status: 'delivered' | 'read';
  replyToText?: string;
  reactions: string[];
  attachment?: MessageAttachment;
}

export interface Conversation {
  id: string;
  isGroup: boolean;
  title: string;
  handle?: string;
  description?: string;
  members?: { name: string; handle: string; role: 'Admin' | 'Member' }[];
  online?: boolean;
  unreadCount: number;
  isPinned: boolean;
  isArchived: boolean;
  lastMessage: string;
  lastTimestamp: string;
}

export interface MessageRequest {
  id: string;
  senderName: string;
  senderHandle: string;
  message: string;
  timestamp: string;
  status: 'Pending' | 'Accepted' | 'Declined';
}

export interface MessagingPreferences {
  notifications: boolean;
  readReceipts: boolean;
  showOnlineStatus: boolean;
  allowRequestsFrom: 'everyone' | 'followers' | 'none';
  autoDownloadMedia: boolean;
}
