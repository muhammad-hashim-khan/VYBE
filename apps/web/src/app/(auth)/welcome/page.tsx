'use client';

import Link from 'next/link';
import { ShieldCheck, Sparkles, Users } from 'lucide-react';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { Button } from '@/components/ui';

export default function WelcomePage() {
  return (
    <AuthShell
      title="Welcome to VYBE"
      subtitle="A responsible social media platform built for user-controlled discovery and consent-based creation."
    >
      <div className="space-y-4">
        <div className="space-y-3 rounded-xl border border-white/10 bg-[#050507] p-4 text-sm text-zinc-300">
          <div className="flex items-center gap-3">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span>Transparent, user-tunable feed discovery</span>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 text-blue-400" />
            <span>Responsible moderation &amp; content provenance</span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="h-4 w-4 text-emerald-400" />
            <span>Consent-based collaborative video creation</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <Link href="/signup" className="w-full">
            <Button className="w-full">Get Started</Button>
          </Link>
          <Link href="/login" className="w-full">
            <Button variant="secondary" className="w-full">
              I already have an account
            </Button>
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
