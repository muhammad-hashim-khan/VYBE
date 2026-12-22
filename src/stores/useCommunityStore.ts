'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Community,
  CommunityDiscussion,
  CommunityEvent,
  CommunityInvitation,
  CommunityPost,
  MembershipRequest,
} from '@/types/community';

const INITIAL_COMMUNITIES: Community[] = [
  {
    id: 'comm_1',
    name: 'Ethical AI Builders',
    description: 'Transparent models, provenance, and human-centered AI engineering.',
    category: 'Artificial Intelligence',
    segment: 'professional',
    visibility: 'Public',
    requireApproval: false,
    allowMemberPosts: true,
    allowComments: true,
    rules: ['Be respectful and cite sources', 'Disclose AI-generated demos', 'No spam'],
    memberCount: 6420,
    isJoined: true,
    isAdmin: true,
    accentFrom: 'from-violet-600/35',
    accentTo: 'to-blue-600/25',
    members: [
      { id: 'm1', name: 'Dr. Aria Patel', handle: 'aria_ai', role: 'Admin', joinedAt: '2026-10-01' },
      { id: 'm2', name: 'Omar K.', handle: 'dev_omar', role: 'Moderator', joinedAt: '2026-11-12' },
    ],
  },
  {
    id: 'comm_2',
    name: 'Campus Makers & Founders',
    description: 'Student builders shipping open-source tools, design systems, and research.',
    category: 'Education',
    segment: 'student',
    visibility: 'Public',
    requireApproval: false,
    allowMemberPosts: true,
    allowComments: true,
    rules: ['Support fellow students', 'Share constructive feedback'],
    memberCount: 2890,
    isJoined: false,
    isAdmin: false,
    accentFrom: 'from-emerald-600/30',
    accentTo: 'to-cyan-600/25',
    members: [
      { id: 'm3', name: 'Maya Lin', handle: 'maya_lin', role: 'Admin', joinedAt: '2026-11-05' },
    ],
  },
  {
    id: 'comm_3',
    name: 'Dark UI Craft Guild',
    description: 'Private critique group for accessibility, contrast, and motion design.',
    category: 'Design',
    segment: 'professional',
    visibility: 'Private',
    requireApproval: true,
    allowMemberPosts: true,
    allowComments: true,
    rules: ['Keep critiques private', 'Focus on accessibility'],
    memberCount: 940,
    isJoined: true,
    isAdmin: true,
    accentFrom: 'from-fuchsia-600/30',
    accentTo: 'to-violet-600/25',
    members: [
      { id: 'm4', name: 'Leo M.', handle: 'leo_design', role: 'Admin', joinedAt: '2026-09-20' },
    ],
  },
];

const INITIAL_POSTS: CommunityPost[] = [
  {
    id: 'cp_1',
    communityId: 'comm_1',
    authorName: 'Dr. Aria Patel',
    authorHandle: 'aria_ai',
    timestamp: '1h ago',
    category: 'For You',
    contentType: 'text',
    contextLabel: 'Ethical AI Builders • Announcement',
    text: 'Welcome to this week’s open benchmark thread! Share your transparency cards below.',
    likeCount: 42,
    commentCount: 1,
  },
];

const INITIAL_EVENTS: CommunityEvent[] = [
  {
    id: 'ev_1',
    communityId: 'comm_1',
    title: 'AI Provenance & Watermarking Workshop',
    description: 'Hands-on session covering content credentials and responsible disclosure.',
    date: '2027-01-18',
    time: '18:00 UTC',
    location: 'Online Community Room',
    isJoined: true,
    attendeeCount: 84,
  },
  {
    id: 'ev_2',
    communityId: 'comm_1',
    title: '2026 Year-End Ethics Review',
    description: 'Retrospective on community standards.',
    date: '2026-12-01',
    time: '17:00 UTC',
    location: 'Online',
    isPast: true,
    isJoined: false,
    attendeeCount: 120,
  },
];

const INITIAL_DISCUSSIONS: CommunityDiscussion[] = [
  {
    id: 'disc_1',
    communityId: 'comm_1',
    title: 'Best practices for disclosing synthetic audio?',
    category: 'Standards',
    description: 'Should we standardize metadata tags for AI-assisted mastering?',
    authorName: 'Sara V.',
    authorHandle: 'sara_audio',
    likes: 19,
    isPinned: true,
    repliesCount: 4,
    createdAt: '2h ago',
  },
];

const INITIAL_INVITATIONS: CommunityInvitation[] = [
  {
    id: 'cinv_1',
    communityId: 'comm_2',
    communityName: 'Campus Makers & Founders',
    senderName: 'Maya Lin',
    recipientHandle: 'you',
    direction: 'received',
    status: 'Pending',
    date: '2026-12-20',
  },
];

const INITIAL_REQUESTS: MembershipRequest[] = [
  {
    id: 'mreq_1',
    communityId: 'comm_3',
    applicantName: 'Nadia Chen',
    applicantHandle: 'nadia_lens',
    note: 'Would love to join for dark-mode photography critiques.',
    status: 'Pending',
    date: '2026-12-20',
  },
];

interface CommunityState {
  communities: Community[];
  posts: CommunityPost[];
  events: CommunityEvent[];
  discussions: CommunityDiscussion[];
  invitations: CommunityInvitation[];
  requests: MembershipRequest[];
  toggleJoin: (communityId: string) => void;
  createCommunity: (input: {
    name: string;
    description: string;
    category: string;
    segment: 'general' | 'professional' | 'student';
    visibility: 'Public' | 'Private';
    requireApproval: boolean;
    rules: string[];
  }) => string;
  updateCommunity: (communityId: string, patch: Partial<Community>) => void;
  addCommunityPost: (communityId: string, authorName: string, authorHandle: string, text: string) => void;
  respondInvitation: (id: string, accept: boolean) => void;
  cancelInvitation: (id: string) => void;
  respondRequest: (id: string, approve: boolean) => void;
  createEvent: (ev: Omit<CommunityEvent, 'id' | 'isJoined' | 'attendeeCount'>) => void;
  toggleJoinEvent: (eventId: string) => void;
  deleteEvent: (eventId: string) => void;
  createDiscussion: (d: Omit<CommunityDiscussion, 'id' | 'likes' | 'repliesCount' | 'createdAt'>) => void;
  toggleLikeDiscussion: (id: string) => void;
  togglePinDiscussion: (id: string) => void;
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set) => ({
      communities: INITIAL_COMMUNITIES,
      posts: INITIAL_POSTS,
      events: INITIAL_EVENTS,
      discussions: INITIAL_DISCUSSIONS,
      invitations: INITIAL_INVITATIONS,
      requests: INITIAL_REQUESTS,

      toggleJoin: (communityId) =>
        set((s) => ({
          communities: s.communities.map((c) =>
            c.id === communityId
              ? {
                  ...c,
                  isJoined: !c.isJoined,
                  memberCount: c.memberCount + (c.isJoined ? -1 : 1),
                }
              : c,
          ),
        })),

      createCommunity: (input) => {
        const id = `comm_${Date.now()}`;
        const newComm: Community = {
          id,
          name: input.name,
          description: input.description,
          category: input.category,
          segment: input.segment,
          visibility: input.visibility,
          requireApproval: input.requireApproval,
          allowMemberPosts: true,
          allowComments: true,
          rules: input.rules,
          memberCount: 1,
          isJoined: true,
          isAdmin: true,
          accentFrom: 'from-violet-600/35',
          accentTo: 'to-blue-600/25',
          members: [
            { id: `m_${Date.now()}`, name: 'You', handle: 'vybe_user', role: 'Admin', joinedAt: 'Just now' },
          ],
        };
        set((s) => ({ communities: [newComm, ...s.communities] }));
        return id;
      },

      updateCommunity: (communityId, patch) =>
        set((s) => ({
          communities: s.communities.map((c) => (c.id === communityId ? { ...c, ...patch } : c)),
        })),

      addCommunityPost: (communityId, authorName, authorHandle, text) =>
        set((s) => ({
          posts: [
            {
              id: `cp_${Date.now()}`,
              communityId,
              authorName,
              authorHandle,
              timestamp: 'Just now',
              category: 'For You',
              contentType: 'text',
              contextLabel: 'Community Post',
              text,
              likeCount: 0,
              commentCount: 0,
            },
            ...s.posts,
          ],
        })),

      respondInvitation: (id, accept) =>
        set((s) => ({
          invitations: s.invitations.map((inv) =>
            inv.id === id ? { ...inv, status: accept ? 'Accepted' : 'Declined' } : inv,
          ),
        })),

      cancelInvitation: (id) =>
        set((s) => ({ invitations: s.invitations.filter((i) => i.id !== id) })),

      respondRequest: (id, approve) =>
        set((s) => ({
          requests: s.requests.map((r) =>
            r.id === id ? { ...r, status: approve ? 'Approved' : 'Rejected' } : r,
          ),
        })),

      createEvent: (ev) =>
        set((s) => ({
          events: [
            { ...ev, id: `ev_${Date.now()}`, isJoined: true, attendeeCount: 1 },
            ...s.events,
          ],
        })),

      toggleJoinEvent: (eventId) =>
        set((s) => ({
          events: s.events.map((e) =>
            e.id === eventId
              ? { ...e, isJoined: !e.isJoined, attendeeCount: e.attendeeCount + (e.isJoined ? -1 : 1) }
              : e,
          ),
        })),

      deleteEvent: (eventId) =>
        set((s) => ({ events: s.events.filter((e) => e.id !== eventId) })),

      createDiscussion: (d) =>
        set((s) => ({
          discussions: [
            { ...d, id: `disc_${Date.now()}`, likes: 0, repliesCount: 0, createdAt: 'Just now' },
            ...s.discussions,
          ],
        })),

      toggleLikeDiscussion: (id) =>
        set((s) => ({
          discussions: s.discussions.map((d) =>
            d.id === id ? { ...d, isLiked: !d.isLiked, likes: d.likes + (d.isLiked ? -1 : 1) } : d,
          ),
        })),

      togglePinDiscussion: (id) =>
        set((s) => ({
          discussions: s.discussions.map((d) => (d.id === id ? { ...d, isPinned: !d.isPinned } : d)),
        })),
    }),
    { name: 'vybe-community-store' },
  ),
);
