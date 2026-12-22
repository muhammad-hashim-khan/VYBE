'use client';

import React from 'react';
import { AlertTriangle, LogOut, ShieldAlert, X } from 'lucide-react';
import type { Forge } from '@/types/forge';

interface LeaveForgeModalProps {
  forge: Forge | null;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function LeaveForgeModal({ forge, open, onClose, onConfirm }: LeaveForgeModalProps) {
  if (!open || !forge) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-2xl border border-rose-500/25 bg-[#111116] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-100">Leave &ldquo;{forge.name}&rdquo;?</h2>
              <p className="text-xs text-zinc-400">No Host approval required.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5 rounded-xl border border-white/10 bg-[#0a0a0c] p-3.5 text-xs text-zinc-300">
          <div className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span>
              {forge.visibility === 'Private'
                ? 'Your access to this Private Forge, its media library, projects, and chat will be revoked immediately.'
                : 'Your active membership will end immediately and the member count will update.'}
            </span>
          </div>
          <p className="pl-5 text-zinc-400">
            Existing media you uploaded remains in the Forge with your creator attribution preserved as a former member.
          </p>
          {forge.myRole === 'Host' && forge.totalMemberCount > 1 && (
            <p className="pl-5 text-purple-300">
              Since you are the Host, ownership will automatically pass to the next Administrator or Member.
            </p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold text-zinc-300 hover:bg-white/10"
          >
            Stay in Forge
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-500"
          >
            <LogOut className="h-3.5 w-3.5" />
            Leave Forge
          </button>
        </div>
      </div>
    </div>
  );
}
