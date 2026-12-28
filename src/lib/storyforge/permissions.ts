import type { ContributorRole, RolePermissions } from '@/types/storyforge';

export const ROLE_PERMISSIONS: Record<ContributorRole, RolePermissions> = {
  Owner: {
    editProjectDetails: true,
    inviteUsers: true,
    removeUsers: true,
    assignRoles: true,
    manageConsent: true,
    accessEditor: true,
    uploadMedia: true,
    editOwnMedia: true,
    editOthersMedia: true,
    reviewMedia: true,
    approveClips: true,
    approveFinal: true,
    publishProject: true,
    archiveOrDelete: true,
    transferOwnership: true,
  },
  Editor: {
    editProjectDetails: false,
    inviteUsers: false,
    removeUsers: false,
    assignRoles: false,
    manageConsent: false,
    accessEditor: true,
    uploadMedia: true,
    editOwnMedia: true,
    editOthersMedia: true,
    reviewMedia: false,
    approveClips: false,
    approveFinal: false,
    publishProject: false,
    archiveOrDelete: false,
    transferOwnership: false,
  },
  Contributor: {
    editProjectDetails: false,
    inviteUsers: false,
    removeUsers: false,
    assignRoles: false,
    manageConsent: false,
    accessEditor: false,
    uploadMedia: true,
    editOwnMedia: true,
    editOthersMedia: false,
    reviewMedia: false,
    approveClips: false,
    approveFinal: false,
    publishProject: false,
    archiveOrDelete: false,
    transferOwnership: false,
  },
  Reviewer: {
    editProjectDetails: false,
    inviteUsers: false,
    removeUsers: false,
    assignRoles: false,
    manageConsent: false,
    accessEditor: false,
    uploadMedia: false,
    editOwnMedia: false,
    editOthersMedia: false,
    reviewMedia: true,
    approveClips: true,
    approveFinal: false,
    publishProject: false,
    archiveOrDelete: false,
    transferOwnership: false,
  },
  Viewer: {
    editProjectDetails: false,
    inviteUsers: false,
    removeUsers: false,
    assignRoles: false,
    manageConsent: false,
    accessEditor: false,
    uploadMedia: false,
    editOwnMedia: false,
    editOthersMedia: false,
    reviewMedia: false,
    approveClips: false,
    approveFinal: false,
    publishProject: false,
    archiveOrDelete: false,
    transferOwnership: false,
  },
};

export const ROLE_DESCRIPTIONS: Record<ContributorRole, string> = {
  Owner: 'Full project control, consent governance, final approval, publishing, and ownership transfer.',
  Editor: 'Full creative timeline, video, image, audio, text, and transition editing without overriding consent.',
  Contributor: 'Upload and manage own clips/photos/audio, respond to feedback, and control own consent.',
  Reviewer: 'Preview submissions, approve/reject/request revisions, and verify consent compliance.',
  Viewer: 'Read-only access to permitted project details and approved previews.',
};

export const ROLE_BADGE_CLASSES: Record<ContributorRole, string> = {
  Owner: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
  Editor: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
  Contributor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  Reviewer: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  Viewer: 'bg-zinc-500/15 text-zinc-300 border-zinc-500/30',
};

export function hasPermission(
  role: ContributorRole,
  permission: keyof RolePermissions,
  customOverrides?: Partial<RolePermissions>
): boolean {
  if (role === 'Owner') return true;
  if (customOverrides && typeof customOverrides[permission] === 'boolean') {
    return Boolean(customOverrides[permission]);
  }
  return ROLE_PERMISSIONS[role][permission];
}
