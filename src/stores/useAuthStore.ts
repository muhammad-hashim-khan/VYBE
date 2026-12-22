'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DemoUser } from '@/types/vybe';

/**
 * FRONTEND-ONLY DEMO AUTHENTICATION STORE.
 * Must be replaced with secure server-side / Supabase Auth before production.
 */
interface AuthState {
  user: DemoUser | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  setHasHydrated: (val: boolean) => void;
  loginDemo: (identifier: string) => void;
  signupDemo: (payload: { fullName: string; username: string; email: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      hasHydrated: false,
      setHasHydrated: (val) => set({ hasHydrated: val }),
      loginDemo: (identifier) => {
        const clean = identifier.trim();
        const handle = clean.includes('@') ? clean.split('@')[0] || 'vybe_user' : clean;
        set({
          isAuthenticated: true,
          user: {
            id: 'demo_user_1',
            fullName: handle.replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            username: handle,
            email: clean.includes('@') ? clean : `${handle}@vybe.demo`,
            bio: 'Exploring intentional discovery on VYBE.',
          },
        });
      },
      signupDemo: ({ fullName, username, email }) =>
        set({
          isAuthenticated: true,
          user: {
            id: 'demo_user_1',
            fullName: fullName.trim(),
            username: username.trim(),
            email: email.trim(),
            bio: 'New VYBE creator.',
          },
        }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'vybe-demo-auth',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
