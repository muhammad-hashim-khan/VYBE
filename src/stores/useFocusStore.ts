'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FocusModeId } from '@/features/focus/data/focusData';

export interface FocusPreferences {
  activeMode: FocusModeId;
  selectedModes: FocusModeId[];
  interestsByMode: Record<FocusModeId, string[]>;
  hasCompletedSetup: boolean;
  lastUpdatedAt: string | null;
}

interface FocusState extends FocusPreferences {
  hasHydrated: boolean;
  setHasHydrated: (val: boolean) => void;
  setActiveMode: (mode: FocusModeId) => void;
  toggleInterestForMode: (mode: FocusModeId, interest: string) => void;
  clearInterestsForMode: (mode: FocusModeId) => void;
  completeSetup: () => void;
}

export const useFocusStore = create<FocusState>()(
  persist(
    (set) => ({
      activeMode: 'explore',
      selectedModes: ['explore'],
      interestsByMode: {
        explore: ['Technology', 'Science', 'Photography'],
        learn: ['Artificial Intelligence', 'Programming', 'Cybersecurity'],
        create: ['UI/UX Design', 'Photography', 'Music'],
        connect: ['Technology Communities', 'Creative Communities', 'Developer Communities'],
      },
      hasCompletedSetup: false,
      lastUpdatedAt: null,
      hasHydrated: false,

      setHasHydrated: (val) => set({ hasHydrated: val }),

      setActiveMode: (mode) =>
        set((state) => ({
          activeMode: mode,
          selectedModes: state.selectedModes.includes(mode)
            ? state.selectedModes
            : [...state.selectedModes, mode],
          lastUpdatedAt: new Date().toISOString(),
        })),

      toggleInterestForMode: (mode, interest) =>
        set((state) => {
          const current = state.interestsByMode[mode] ?? [];
          const exists = current.includes(interest);
          return {
            interestsByMode: {
              ...state.interestsByMode,
              [mode]: exists
                ? current.filter((i) => i !== interest)
                : [...current, interest],
            },
            lastUpdatedAt: new Date().toISOString(),
          };
        }),

      clearInterestsForMode: (mode) =>
        set((state) => ({
          interestsByMode: {
            ...state.interestsByMode,
            [mode]: [],
          },
          lastUpdatedAt: new Date().toISOString(),
        })),

      completeSetup: () =>
        set({
          hasCompletedSetup: true,
          lastUpdatedAt: new Date().toISOString(),
        }),
    }),
    {
      name: 'vybe-focus-preferences',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
