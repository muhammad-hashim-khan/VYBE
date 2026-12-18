'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui';

export function SocialAuthButtons() {
  const [notice, setNotice] = useState<string | null>(null);

  const handleProviderClick = (provider: 'Google' | 'Apple') => {
    setNotice(`${provider} OAuth is not configured in this development build.`);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="secondary" onClick={() => handleProviderClick('Google')}>
          Google
        </Button>
        <Button type="button" variant="secondary" onClick={() => handleProviderClick('Apple')}>
          Apple
        </Button>
      </div>
      {notice && (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
          {notice}
        </p>
      )}
    </div>
  );
}
