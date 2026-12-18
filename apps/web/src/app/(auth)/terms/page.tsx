'use client';

import Link from 'next/link';
import { AuthShell } from '@/features/authentication/components/AuthShell';
import { Button } from '@/components/ui';

export default function TermsPage() {
  return (
    <AuthShell
      title="Terms & Privacy Consent"
      subtitle="Our commitment to responsible, transparent social media."
    >
      <div className="space-y-4 text-sm text-zinc-300">
        <p>
          1. <strong>User-Controlled Discovery:</strong> You control your feed ranking weights.
        </p>
        <p>
          2. <strong>Content Transparency:</strong> AI-assisted moderation and synthetic media
          labels are clearly disclosed.
        </p>
        <p>
          3. <strong>Consent-Based Collaboration:</strong> Remixes and duets require explicit
          creator approval.
        </p>
        <Link href="/signup" className="block pt-2">
          <Button className="w-full">Back to Sign Up</Button>
        </Link>
      </div>
    </AuthShell>
  );
}
