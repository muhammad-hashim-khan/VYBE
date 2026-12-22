'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  Link2,
  Search,
  Shield,
  UserMinus,
  UserPlus,
  X,
} from 'lucide-react';
import {
  CURRENT_USER,
  VYBE_DIRECTORY,
  useStoryForgeStore,
} from '@/store/storyforgeStore';
import type { Forge, ForgeRole } from '@/types/forge';

export function MembersInvitesTab({ forge }: { forge: Forge }) {
  const {
    invitations,
    sendInvitation,
    cancelInvitation,
    updateMemberRole,
    removeMember,
    transferHost,
    notify,
  } = useStoryForgeStore();

  const [query, setQuery] = useState('');
  const [inviteRole, setInviteRole] = useState<Exclude<ForgeRole, 'Host'>>('Member');
  const [copiedLink, setCopiedLink] = useState(false);

  const canManage = forge.myRole === 'Host' || forge.myRole === 'Administrator';
  const activeMembers = forge.members.filter((m) => m.status === 'active');
  const formerMembers = forge.members.filter((m) => m.status === 'left');
  const forgeInvites = invitations.filter((i) => i.forgeId === forge.id);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VYBE_DIRECTORY.filter((u) => {
      if (activeMembers.some((m) => m.handle === u.handle)) return false;
      if (!q) return true;
      return u.name.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q);
    });
  }, [query, activeMembers]);

  const handleCopyInviteLink = () => {
    const token = `https://vybe.app/storyforge/join/${forge.id}-${Math.random().toString(36).slice(2, 8)}`;
    navigator.clipboard?.writeText(token).catch(() => undefined);
    setCopiedLink(true);
    notify('Expiring invite link copied (demo)');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
      {/* Active Members & History */}
      <div className="space-y-5">
        <div className="rounded-2xl border border-white/10 bg-[#111116] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-100">
              Active Members ({activeMembers.length})
            </h3>
            <span className="text-[11px] text-zinc-500">Host: @{forge.hostHandle}</span>
          </div>

          <div className="space-y-2.5">
            {activeMembers.map((member) => {
              const isMe = member.userId === CURRENT_USER.id;
              return (
                <div
                  key={member.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0a0a0c] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9333ea]/25 text-xs font-bold text-purple-200 ring-1 ring-[#9333ea]/40">
                      {member.avatarInitials}
                    </div>
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-100">
                        {member.name}
                        {isMe && (
                          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-zinc-300">
                            You
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        @{member.handle} • Joined {member.joinedAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {member.role === 'Host' ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                        <Crown className="h-3 w-3" /> Host
                      </span>
                    ) : canManage && !isMe ? (
                      <>
                        <select
                          value={member.role}
                          onChange={(e) =>
                            updateMemberRole(
                              forge.id,
                              member.id,
                              e.target.value as Exclude<ForgeRole, 'Host'>,
                            )
                          }
                          className="h-7 rounded-lg border border-white/10 bg-[#111116] px-2 text-[11px] text-zinc-200 focus:border-[#9333ea] focus:outline-none"
                        >
                          <option value="Administrator">Administrator</option>
                          <option value="Member">Member</option>
                        </select>
                        {forge.myRole === 'Host' && (
                          <button
                            type="button"
                            onClick={() => transferHost(forge.id, member.id)}
                            title="Transfer Host Ownership"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-amber-300 hover:bg-amber-500/15"
                          >
                            <Crown className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeMember(forge.id, member.id)}
                          title="Remove Member"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-300"
                        >
                          <UserMinus className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300">
                        {member.role === 'Administrator' && <Shield className="h-3 w-3 text-purple-300" />}
                        {member.role}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Former Members History */}
        {formerMembers.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-5">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Membership History ({formerMembers.length})
            </h3>
            <div className="space-y-2">
              {formerMembers.map((fm) => (
                <div
                  key={fm.id}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-[#0a0a0c] px-3 py-2 text-xs text-zinc-400"
                >
                  <span>
                    {fm.name} (@{fm.handle})
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    Left {fm.leftAt ?? 'recently'} • Attribution kept
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Invite Users & Pending Invitations */}
      <div className="space-y-5">
        <div className="rounded-2xl border border-white/10 bg-[#111116] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-100">Invite VYBE Users</h3>
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 text-[11px] font-medium text-purple-200 hover:bg-white/10"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Link2 className="h-3.5 w-3.5" />}
              {copiedLink ? 'Copied!' : 'Copy Invite Link'}
            </button>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search creators..."
                className="h-9 w-full rounded-xl border border-white/10 bg-[#0a0a0c] pl-8 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#9333ea] focus:outline-none"
              />
            </div>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as Exclude<ForgeRole, 'Host'>)}
              className="h-9 rounded-xl border border-white/10 bg-[#0a0a0c] px-2.5 text-xs text-zinc-200 focus:border-[#9333ea] focus:outline-none"
            >
              <option value="Member">Member</option>
              <option value="Administrator">Admin</option>
            </select>
          </div>

          <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
            {searchResults.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0a0a0c] px-3 py-2"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[11px] font-bold text-zinc-200">
                    {user.initials}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-100">{user.name}</p>
                    <p className="text-[10px] text-zinc-500">
                      @{user.handle} • {user.role}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => sendInvitation(forge.id, user, inviteRole)}
                  className="inline-flex h-7 items-center gap-1 rounded-lg bg-[#9333ea] px-2.5 text-[11px] font-semibold text-white hover:bg-purple-500"
                >
                  <UserPlus className="h-3 w-3" /> Invite
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Invitations Log */}
        <div className="rounded-2xl border border-white/10 bg-[#111116] p-5 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Sent Invitations ({forgeInvites.length})
          </h3>
          {forgeInvites.length === 0 ? (
            <p className="text-xs text-zinc-500">No invitations sent for this Forge yet.</p>
          ) : (
            <div className="space-y-2">
              {forgeInvites.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0a0a0c] px-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-200">
                      {inv.name} <span className="font-normal text-zinc-500">@{inv.handle}</span>
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      {inv.role} • {inv.status} • Exp {inv.expiresAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {inv.status === 'Pending' && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(inv.inviteToken).catch(() => undefined);
                            notify('Invite token copied');
                          }}
                          title="Copy invite token"
                          className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => cancelInvitation(inv.id)}
                          title="Cancel invitation"
                          className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-rose-400"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
