export type ProjectStatus =
  | 'Draft'
  | 'Inviting Contributors'
  | 'Collecting Clips'
  | 'Consent Pending'
  | 'Under Review'
  | 'Ready for Processing'
  | 'Processing'
  | 'Awaiting Approval'
  | 'Published'
  | 'Rejected';

export type ProjectCategory =
  | 'Events'
  | 'Travel'
  | 'College Life'
  | 'Celebrations'
  | 'Memories'
  | 'Education'
  | 'Community'
  | 'Creative Projects'
  | 'Other';

export type ContributorRole = 'Owner' | 'Contributor' | 'Reviewer';
export type ConsentStatus = 'Pending' | 'Approved' | 'Withdrawn';
export type ModerationStatus = 'Pending' | 'Checking' | 'Approved' | 'Flagged' | 'Rejected';

export interface StoryForgeContributor {
  id: string;
  name: string;
  username: string;
  role: ContributorRole;
  invitationStatus: 'Accepted' | 'Pending' | 'Declined';
  submittedClipsCount: number;
  consentStatus: ConsentStatus;
}

export interface StoryForgeClip {
  id: string;
  projectId: string;
  contributorId: string;
  contributorName: string;
  contributorHandle: string;
  title: string;
  description?: string;
  duration: string;
  uploadDate: string;
  objectUrl?: string;
  consentStatus: ConsentStatus;
  consentDate?: string;
  moderationStatus: ModerationStatus;
  reviewNote?: string;
  rejectionReason?: string;
  order: number;
}

export interface StoryForgeInvitation {
  id: string;
  projectId: string;
  projectTitle: string;
  senderName: string;
  recipientHandle: string;
  message: string;
  date: string;
  direction: 'received' | 'sent';
  status: 'Pending' | 'Accepted' | 'Declined';
}

export interface StoryForgeActivity {
  id: string;
  projectId: string;
  message: string;
  timestamp: string;
}

export interface StoryForgeProject {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  visibility: 'Public' | 'Private';
  deadline: string;
  status: ProjectStatus;
  ownerName: string;
  ownerHandle: string;
  isOwnedByMe: boolean;
  maxContributors: number;
  maxClipsPerContributor: number;
  maxClipDurationSec: number;
  allowedFormats: string[];
  requireApproval: boolean;
  createdAt: string;
  updatedAt: string;
  progressPercent: number;
  transitionStyle: 'Crossfade' | 'Hard Cut' | 'Violet Pulse';
  contributors: StoryForgeContributor[];
}
